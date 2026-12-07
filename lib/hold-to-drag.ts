export type DragPoint = {
  pointerId: number;
  clientX: number;
  clientY: number;
  timeStamp: number;
  type: string;
};

/** Touch swipes belong to the surrounding carousel. A stationary hold opts into the object. */
export function holdToDrag(element: HTMLElement, callbacks: {
  start: (point: DragPoint) => boolean;
  move: (point: DragPoint) => void;
  end: (point: DragPoint) => void;
}) {
  let pending: DragPoint | null = null;
  let active: DragPoint | null = null;
  let mouse: number | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const clearHold = () => { clearTimeout(timer); timer = undefined; pending = null; };
  const point = (touch: Touch, event: TouchEvent, type: string): DragPoint => ({
    pointerId: touch.identifier, clientX: touch.clientX, clientY: touch.clientY,
    timeStamp: event.timeStamp, type,
  });
  const cancelTouch = () => {
    clearHold();
    if (active) callbacks.end({ ...active, type: 'pointercancel' });
    active = null;
  };
  const touchStart = (event: TouchEvent) => {
    if (event.touches.length !== 1) { cancelTouch(); return; }
    clearHold();
    pending = point(event.touches[0], event, 'pointerdown');
    timer = setTimeout(() => {
      if (pending && callbacks.start(pending)) active = pending;
      clearHold();
    }, 280);
  };
  const touchMove = (event: TouchEvent) => {
    if (event.touches.length !== 1) { cancelTouch(); return; }
    const current = point(event.touches[0], event, 'pointermove');
    if (pending && Math.hypot(current.clientX - pending.clientX, current.clientY - pending.clientY) > 8) clearHold();
    if (!active || active.pointerId !== current.pointerId) return;
    // The browser may already own a vertical scroll or pinch; never fight it.
    if (!event.cancelable) { cancelTouch(); return; }
    event.preventDefault();
    event.stopPropagation();
    active = current;
    callbacks.move(current);
  };
  const touchEnd = (event: TouchEvent) => {
    clearHold();
    if (!active) return;
    const touch = Array.from(event.changedTouches).find(touch => touch.identifier === active?.pointerId);
    if (!touch) return;
    callbacks.end(point(touch, event, event.type === 'touchend' ? 'pointerup' : 'pointercancel'));
    active = null;
    // Let Embla receive the end so it releases its gesture state too.
  };
  const pointerDown = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || !event.isPrimary || event.button !== 0 || mouse !== null) return;
    if (!callbacks.start(event)) return;
    mouse = event.pointerId;
    element.setPointerCapture(mouse);
  };
  const pointerMove = (event: PointerEvent) => {
    if (event.pointerId === mouse) callbacks.move(event);
  };
  const pointerEnd = (event: PointerEvent) => {
    if (event.pointerId !== mouse) return;
    mouse = null;
    callbacks.end(event);
    if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
  };
  const contextMenu = (event: Event) => {
    if (pending || active) event.preventDefault();
  };
  element.addEventListener('touchstart', touchStart, { passive: true });
  element.addEventListener('touchmove', touchMove, { passive: false });
  element.addEventListener('touchend', touchEnd);
  element.addEventListener('touchcancel', touchEnd);
  element.addEventListener('pointerdown', pointerDown);
  element.addEventListener('pointermove', pointerMove);
  element.addEventListener('pointerup', pointerEnd);
  element.addEventListener('pointercancel', pointerEnd);
  element.addEventListener('lostpointercapture', pointerEnd);
  element.addEventListener('contextmenu', contextMenu);
  return () => {
    cancelTouch();
    element.removeEventListener('touchstart', touchStart);
    element.removeEventListener('touchmove', touchMove);
    element.removeEventListener('touchend', touchEnd);
    element.removeEventListener('touchcancel', touchEnd);
    element.removeEventListener('pointerdown', pointerDown);
    element.removeEventListener('pointermove', pointerMove);
    element.removeEventListener('pointerup', pointerEnd);
    element.removeEventListener('pointercancel', pointerEnd);
    element.removeEventListener('lostpointercapture', pointerEnd);
    element.removeEventListener('contextmenu', contextMenu);
    if (mouse !== null && element.hasPointerCapture(mouse)) element.releasePointerCapture(mouse);
  };
}
