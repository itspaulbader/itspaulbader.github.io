/* Reusable portfolio viewer. Query parameters are restricted to known scenes. */
const viewerParams = new URLSearchParams(window.location.search);
const viewerOptions = {
  embed: viewerParams.get('embed') === '1',
  controls: viewerParams.get('controls') !== '0',
  fixedScreen: (viewerParams.has('screen') || viewerParams.get('embed') === '1') && viewerParams.get('interactive') !== '1',
};

const viewerScenes = [
  { key: 'start', label: 'Start', before: 'orig-idle', after: 'imp-idle' },
  { key: 'review', label: 'Review items', before: 'orig-item', after: 'imp-scanning' },
  { key: 'bags', label: 'Choose bags', before: 'orig-bag', after: 'imp-bag-inline' },
  { key: 'account', label: 'Account choices', before: 'orig-account', after: 'imp-account' },
  { key: 'payment', label: 'Payment', before: 'orig-payment-method', after: 'imp-payment' },
  { key: 'release', label: 'Release items', before: 'orig-processing', after: 'imp-release' },
  { key: 'finish', label: 'Purchase complete', before: 'orig-tak', after: 'imp-success' },
  { key: 'tax-free', label: 'Tax-free documents', before: 'orig-vat-refund', after: 'imp-vat-refund' },
  { key: 'assistance', label: 'Staff assistance', before: 'orig-vat-staff', after: 'imp-vat-staff' },
  { key: 'language', label: 'Language', before: 'orig-language', after: 'imp-idle', detail: 'language' },
  { key: 'member-phone', label: 'Member · Phone', before: 'orig-receipt', after: 'imp-account', detail: 'member-phone' },
  { key: 'member-qr', label: 'Member · QR', before: 'orig-receipt', after: 'imp-account', detail: 'member-qr' },
  { key: 'member-email', label: 'Member · Email', before: 'orig-receipt', after: 'imp-account', detail: 'member-email' },
  { key: 'guest-phone', label: 'Guest · Phone', before: 'orig-receipt-noacc', after: 'imp-account', detail: 'guest-phone' },
  { key: 'guest-email', label: 'Guest · Email', before: 'orig-receipt-noacc', after: 'imp-account', detail: 'guest-email' },
  { key: 'join-phone', label: 'Join · Phone', before: 'orig-create-account', after: 'imp-account', detail: 'join-phone' },
  { key: 'join-email', label: 'Join · Email', before: 'orig-create-account', after: 'imp-account', detail: 'join-email' },
  { key: 'basket', label: 'Original · Basket', before: 'orig-basket', after: 'imp-scanning' },
  { key: 'create-example', label: 'Original · Form example', before: 'orig-create-account-dummy', after: 'imp-account', detail: 'join-phone' },
  { key: 'create-error', label: 'Original · Form error', before: 'orig-create-error', after: 'imp-account', detail: 'join-phone' },
  { key: 'printing', label: 'Original · Printing', before: 'orig-printing', after: 'imp-release' },
];
let activeViewerScene = 'start';
let openingViewerScene = false;

function findViewerScene(key) {
  return viewerScenes.find(scene => scene.key === key)
    || viewerScenes.find(scene => scene.before === key || scene.after === key)
    || viewerScenes[0];
}

function currentViewerScene() {
  const visible = document.querySelector('.screen.visible')?.id;
  if (currentTab === 'redesign') {
    if (!document.getElementById('rd-language-overlay').hidden) return 'language';
    if (visible === 'imp-account') {
      if (!document.getElementById('rd-receipt-entry').hidden) {
        return pendingReceiptMethod === 'Join MMBRS' ? 'join-email' : pendingReceiptMethod?.startsWith('Member') ? 'member-email' : 'guest-email';
      }
      if (!document.getElementById('rd-account-member').hidden) return document.getElementById('rd-qr-method').hidden ? 'member-phone' : 'member-qr';
      if (!document.getElementById('rd-account-guest').hidden) return 'guest-phone';
      if (!document.getElementById('rd-account-join').hidden) return 'join-phone';
    }
  } else if (visible === 'orig-receipt' || visible === 'orig-receipt-noacc') {
    const selected = document.querySelector(`#${visible} .orig-receipt-tab.active`)?.dataset.tab || 'qr';
    const method = selected.startsWith('email') ? 'email' : selected.startsWith('phone') ? 'phone' : 'qr';
    return `${visible === 'orig-receipt' ? 'member' : 'guest'}-${method}`;
  }
  const active = findViewerScene(activeViewerScene);
  const side = currentTab === 'original' ? 'before' : 'after';
  if (active[side] === visible && !active.detail) return active.key;
  return viewerScenes.find(scene => scene[side] === visible && !scene.detail)?.key
    || viewerScenes.find(scene => scene[side] === visible)?.key || 'start';
}

function openViewerScene(key, variant = currentTab) {
  const scene = findViewerScene(key);
  openingViewerScene = true;
  activeViewerScene = scene.key;
  document.getElementById('rd-language-overlay').hidden = true;
  currentTab = variant === 'original' ? 'original' : 'redesign';
  if (currentTab === 'redesign' && ['review', 'bags', 'account', 'payment', 'release'].includes(scene.key)) ensureRedesignCart();
  goTo(scene[currentTab === 'original' ? 'before' : 'after']);
  if (currentTab === 'redesign' && scene.detail) {
    if (scene.detail === 'language') openRedesignLanguage();
    else {
      const [path, method] = scene.detail.split('-');
      openRedesignAccountPath(path);
      if (method === 'qr') identifyRedesignMember();
      if (method === 'email') openRedesignReceiptEntry(path === 'join' ? 'Join MMBRS' : path === 'member' ? 'Member email' : 'Email receipt');
    }
  }
  if (currentTab === 'original' && scene.detail?.startsWith('member-')) {
    const method = scene.detail.split('-')[1];
    setReceiptTabIn(document.querySelector('#orig-receipt .orig-receipt'), method);
  }
  if (currentTab === 'original' && scene.detail?.startsWith('guest-')) {
    setReceiptTabIn(document.querySelector('#orig-receipt-noacc .orig-receipt'), `${scene.detail.split('-')[1]}2`);
  }
  openingViewerScene = false;
  syncViewerControls();
  renderAnnotations();
  document.getElementById('viewer-menu').open = false;
  document.getElementById('viewer-copy-link').textContent = 'Copy link to this screen';
}

function selectViewerVariant(variant) {
  const key = viewerOptions.fixedScreen ? activeViewerScene : currentViewerScene();
  openViewerScene(key, variant);
}

function syncViewerControls() {
  if (!openingViewerScene && !viewerOptions.fixedScreen) activeViewerScene = currentViewerScene();
  const selector = document.getElementById('viewer-screen');
  if (selector) selector.value = activeViewerScene;
  document.querySelectorAll('.tab-btn[data-variant]').forEach(button => {
    const selected = button.dataset.variant === currentTab;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelectorAll('.screen').forEach(screen => {
    screen.inert = viewerOptions.fixedScreen || !screen.classList.contains('visible');
  });
  document.getElementById('rd-language-overlay').inert = viewerOptions.fixedScreen;
}

function fitViewer() {
  const stage = document.getElementById('viewer-stage');
  const width = stage.getBoundingClientRect().width;
  if (width > 0) stage.style.setProperty('--viewer-scale', String(width / 1024));
  positionRedesignAnnotationAnchors();
}

async function copyViewerLink() {
  const url = new URL(window.location.href);
  url.pathname = '/prototypes/bershka/index.html';
  url.search = '';
  url.searchParams.set('interactive', '1');
  url.hash = '';
  url.searchParams.set('screen', viewerOptions.fixedScreen ? activeViewerScene : currentViewerScene());
  url.searchParams.set('view', currentTab === 'original' ? 'before' : 'after');
  if (issuesVisible) url.searchParams.set('annotations', '1');
  const button = document.getElementById('viewer-copy-link');
  try {
    await navigator.clipboard.writeText(url.toString());
    button.textContent = 'Link copied';
  } catch {
    window.prompt('Copy this screen link', url.toString());
  }
}

function initializeViewer() {
  document.body.dataset.embed = String(viewerOptions.embed);
  document.body.dataset.fixedScreen = String(viewerOptions.fixedScreen);
  document.getElementById('viewer-controls').hidden = !viewerOptions.controls;
  const selector = document.getElementById('viewer-screen');
  selector.innerHTML = viewerScenes.map(scene => `<option value="${scene.key}">${scene.label}</option>`).join('');
  issuesVisible = viewerParams.get('annotations') === '1';
  document.getElementById('issues-toggle').setAttribute('aria-pressed', String(issuesVisible));
  const requestedScreen = viewerParams.get('screen') || 'start';
  const before = ['before', 'original'].includes(viewerParams.get('view')) || (!viewerParams.has('view') && requestedScreen.startsWith('orig-'));
  openViewerScene(requestedScreen, before ? 'original' : 'redesign');
  fitViewer();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fitViewer).observe(document.getElementById('viewer-stage'));
  window.addEventListener('resize', fitViewer);
  document.addEventListener('click', event => {
    if (!event.target.closest('#viewer-menu')) document.getElementById('viewer-menu').open = false;
  });
  document.addEventListener('keydown', event => {
    const menu = document.getElementById('viewer-menu');
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}

// Public entry points used by the kiosk HTML and its inline event handlers.
Object.assign(window, { selectViewerVariant, copyViewerLink, initializeViewer });
