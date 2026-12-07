// Each pose is [horizontal center, bottom edge above card bottom, rotation, lower crop].
const desktopPoses = {
  carry: [79, 26, -6, 0], scan: [73, 20, 2, 0], hover: [15, 17, -4, 0],
  inside: [7, 3.3, 0, 47], lift: [16, 23, -5, 0], away: [-20, 26, -8, 0]
};
const phonePoses = {
  carry: [80, 38, -6, 0], scan: [73.5, 31, 2, 0], hover: [16, 32, -4, 0],
  inside: [1, 9.5, 0, 52], lift: [18, 35, -5, 0], away: [-26, 38, -8, 0]
};
type Keyframe = [number, keyof typeof desktopPoses];
const startup: Keyframe[] = [[0,'carry'],[2,'carry'],[3,'scan'],[5,'scan'],[6,'carry'],[7,'carry'],
  [8,'scan'],[10,'scan'],[12,'carry'],[14,'carry'],[17,'hover'],[19,'inside'],[24,'inside']];
const collection: Keyframe[] = [[0,'inside'],[4,'inside'],[6,'lift'],[10,'lift'],[14,'away'],[19.9,'away'],
  [20,'inside'],[34,'inside'],[36,'lift'],[38,'away'],[40,'away']];

export function paintGarment(card: HTMLElement, garment: HTMLImageElement, id: string, step: number) {
  const atExit = id === 'tags' && ((step >= 14 && step < 20) || step >= 38);
  card.dataset.exit = String(atExit);
  if (id !== 'start' && id !== 'tags') return;
  if (atExit) {
    card.style.setProperty('--alarm', step < 20 ? String(.5 + .4 * Math.cos((step - 14) * Math.PI)) : '0');
    return;
  }
  const poses = card.clientWidth <= 600 ? phonePoses : desktopPoses;
  const keys = id === 'start' ? startup : collection;
  const next = keys.findIndex(([t]) => t > step);
  if (next < 1) return;
  const [end, to] = keys[next];
  const [begin, from] = keys[next - 1];
  const t = (step - begin) / (end - begin);
  const ease = t * t * (3 - 2*t);
  const [x,y,angle,crop] = poses[from].map((v,i) => v + (poses[to][i]-v)*ease);
  // Lift the garment in an arc as it crosses from the reader to the tray.
  const arc = from === 'carry' && to === 'hover' ? 6 * Math.sin(Math.PI*t) : 0;
  garment.style.left = x + '%';
  garment.style.bottom = (y + arc) + 'cqw';
  garment.style.transform = 'translateX(-50%) rotate(' + angle + 'deg)';
  garment.style.clipPath = 'inset(0 0 ' + crop + '%)';
}
