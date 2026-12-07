/** Let a local interactive preview share its containing carousel's wheel gestures. */
export function bridgeIframeCarouselWheel(iframe: HTMLIFrameElement) {
  const viewport = iframe.closest<HTMLElement>('[data-slot="carousel-content"]');
  if (!viewport) return () => {};

  let detach = () => {};
  const connect = () => {
    detach();
    // Only our same-origin kiosk can be connected; standalone inspectors stay native.
    let document: Document | null;
    try { document = iframe.contentDocument; } catch { return; }
    if (!document) return;
    const forward = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      // Cancel in the source document: cancelling the forwarded event alone cannot
      // stop the browser's history swipe, particularly at either carousel boundary.
      event.preventDefault();
      viewport.dispatchEvent(new WheelEvent('wheel', {
        bubbles: true, cancelable: true, composed: true,
        deltaX: event.deltaX, deltaY: event.deltaY, deltaZ: event.deltaZ,
        deltaMode: event.deltaMode, clientX: event.clientX, clientY: event.clientY,
        shiftKey: event.shiftKey, altKey: event.altKey, metaKey: event.metaKey,
      }));
    };
    document.addEventListener('wheel', forward, { passive: false, capture: true });
    detach = () => document?.removeEventListener('wheel', forward, { capture: true });
  };
  iframe.addEventListener('load', connect);
  connect();
  return () => { detach(); iframe.removeEventListener('load', connect); };
}
