// Keep a mouse drag that starts on a heading within that heading.
// The browser still handles word selection, keyboard selection and copying.
export function containHeadingSelection(root: HTMLElement) {
  let heading: HTMLElement | null = null;

  const start = (event: MouseEvent) => {
    heading = null;
    if (event.button !== 0 || event.shiftKey || !(event.target instanceof HTMLElement)) return;
    if (event.target.closest('button, a, [contenteditable]')) return;

    const target = event.target.closest<HTMLElement>('h1, h2, h3');
    if (target && root.contains(target)) heading = target;
  };

  const limit = () => {
    const selection = document.getSelection();
    if (!heading || !selection?.anchorNode || !selection.focusNode) return;
    if (!heading.contains(selection.anchorNode) || heading.contains(selection.focusNode)) return;

    const position = heading.compareDocumentPosition(selection.focusNode);
    const before = Boolean(position & Node.DOCUMENT_POSITION_PRECEDING);
    selection.setBaseAndExtent(
      selection.anchorNode,
      selection.anchorOffset,
      heading,
      before ? 0 : heading.childNodes.length,
    );
  };

  const finish = () => {
    limit();
    heading = null;
  };

  root.addEventListener('mousedown', start);
  document.addEventListener('selectionchange', limit);
  window.addEventListener('mouseup', finish);
  window.addEventListener('blur', finish);

  return () => {
    root.removeEventListener('mousedown', start);
    document.removeEventListener('selectionchange', limit);
    window.removeEventListener('mouseup', finish);
    window.removeEventListener('blur', finish);
  };
}
