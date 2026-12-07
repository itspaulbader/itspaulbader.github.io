export type GlobeView = { width: number; height: number; latitude: number; longitude: number };
export type GlobeRenderer = { canvas: HTMLCanvasElement; draw: (view: GlobeView) => void; dispose: () => void };

export function globeGeometry(width: number, height: number) {
  const radius = Math.max(width * .96, height * .84);
  return { radius, cx: width * .5, cy: radius + 22 };
}

// Render the existing NASA texture on a sphere. The GPU handles continuous dragging;
// a lower-resolution canvas renderer preserves the interaction without WebGL.
export function createGlobeRenderer(image: HTMLImageElement): GlobeRenderer {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) return createCanvasRenderer(image);
  const shaders: WebGLShader[] = [];
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  const dispose = () => {
    shaders.forEach(shader => gl.deleteShader(shader));
    gl.deleteBuffer(buffer); gl.deleteTexture(texture); gl.deleteProgram(program);
  };
  try {
    if (!program || !buffer || !texture) throw new Error('Globe renderer unavailable');
    const compile = (type: number, code: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Globe shader unavailable');
      shaders.push(shader); gl.shaderSource(shader, code); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Globe shader unsupported');
      gl.attachShader(program, shader);
    };
    compile(gl.VERTEX_SHADER, `
      attribute vec2 position;
      void main() { gl_Position = vec4(position, 0.0, 1.0); }
    `);
    compile(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform vec2 size;
      uniform vec3 geometry;
      uniform vec2 orientation;
      uniform sampler2D earth;
      void main() {
        vec2 pixel = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
        vec2 p = vec2(pixel.x - geometry.x, geometry.y - pixel.y) / geometry.z;
        float distance = dot(p, p);
        if (distance >= 1.0) { gl_FragColor = vec4(0.0); return; }
        float z = sqrt(1.0 - distance);
        float s = sin(orientation.x), c = cos(orientation.x);
        float latitude = asin(clamp(p.y * c + z * s, -1.0, 1.0));
        float longitude = orientation.y + atan(p.x, z * c - p.y * s);
        vec2 uv = vec2(fract(longitude / 6.28318530718 + .5), clamp(.5 - latitude / 3.14159265359, 0.0, 1.0));
        vec3 surface = texture2D(earth, uv).rgb;
        float light = .75 + .25 * max(0.0, dot(vec3(p, z), vec3(-.3, .35, .88)));
        float atmosphere = pow(1.0 - z, 5.0) * .65;
        vec3 color = mix(surface * light, vec3(.663, .808, .886), atmosphere);
        gl_FragColor = vec4(color, clamp((1.0 - distance) * geometry.z, 0.0, 1.0));
      }
    `);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Globe program unsupported');
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const size = gl.getUniformLocation(program, 'size');
    const geometry = gl.getUniformLocation(program, 'geometry');
    const orientation = gl.getUniformLocation(program, 'orientation');
    gl.uniform1i(gl.getUniformLocation(program, 'earth'), 0);
    return { canvas, dispose, draw(view) {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(view.width * scale), height = Math.round(view.height * scale);
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      const sphere = globeGeometry(view.width, view.height);
      gl.viewport(0, 0, width, height);
      gl.uniform2f(size, width, height);
      gl.uniform3f(geometry, sphere.cx * scale, sphere.cy * scale, sphere.radius * scale);
      gl.uniform2f(orientation, view.latitude, view.longitude);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    } };
  } catch {
    dispose();
    return createCanvasRenderer(image);
  }
}

function createCanvasRenderer(image: HTMLImageElement): GlobeRenderer {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const source = document.createElement('canvas');
  source.width = image.width; source.height = image.height;
  const sourceContext = source.getContext('2d', { willReadFrequently: true });
  if (!context || !sourceContext) return { canvas, draw() {}, dispose() {} };
  sourceContext.drawImage(image, 0, 0);
  const pixels = sourceContext.getImageData(0, 0, source.width, source.height).data;
  const atmosphereColor = [169, 206, 226];
  return { canvas, dispose() {}, draw(view) {
    const scale = Math.min(1, 380 / view.width);
    canvas.width = Math.round(view.width * scale); canvas.height = Math.round(view.height * scale);
    const { radius, cx, cy } = globeGeometry(view.width, view.height);
    const output = context.createImageData(canvas.width, canvas.height);
    const sinLat = Math.sin(view.latitude), cosLat = Math.cos(view.latitude);
    for (let py = 0; py < canvas.height; py++) {
      const y = -(py / scale - cy) / radius;
      for (let px = 0; px < canvas.width; px++) {
        const x = (px / scale - cx) / radius, distance = x*x + y*y;
        if (distance >= 1) continue;
        const z = Math.sqrt(1 - distance);
        const lat = Math.asin(Math.max(-1, Math.min(1, y*cosLat + z*sinLat)));
        const lon = view.longitude + Math.atan2(x, z*cosLat - y*sinLat);
        const u = ((lon / (2*Math.PI) + .5) % 1 + 1) % 1;
        const v = Math.max(0, Math.min(1, .5 - lat / Math.PI));
        const from = (Math.min(source.height-1, Math.floor(v*source.height))*source.width + Math.floor(u*source.width))*4;
        const to = (py*canvas.width + px)*4;
        const light = .75 + .25*Math.max(0, -.3*x + .35*y + .88*z);
        const atmosphere = Math.pow(1-z, 5)*.65;
        for (let c=0;c<3;c++) output.data[to+c] = pixels[from+c]*light*(1-atmosphere) + atmosphereColor[c]*atmosphere;
        output.data[to+3] = Math.min(255, (1-distance)*radius*scale*255);
      }
    }
    context.putImageData(output, 0, 0);
  } };
}
