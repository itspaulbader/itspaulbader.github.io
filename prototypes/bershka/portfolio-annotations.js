// A presentation bridge: the kiosk remains the source of its live annotation content.
(() => {
  if (window.parent === window || new URLSearchParams(location.search).get('portfolio') !== '1') return;
  document.documentElement.classList.add('portfolio-annotations');
  const layer = document.getElementById('annotation-layer');
  if (!layer) return;
  let frame = 0, previous = '';
  const publish = () => {
    frame = 0;
    const bounds = layer.getBoundingClientRect();
    const pins = Array.from(layer.querySelectorAll('.ux-pin')).map(pin => ({
      number: pin.querySelector('.annotation-marker-number')?.textContent || '',
      title: pin.querySelector('.ux-popover > strong')?.textContent || '',
      body: pin.querySelector('.ux-popover > span')?.textContent || '',
      category: pin.querySelector('.ux-category-chip')?.textContent || '',
      importance: pin.querySelector('.ux-severity-chip')?.textContent || '',
      severity: ['critical', 'warning', 'minor', 'improvement'].find(value => pin.classList.contains(value)) || 'critical',
      accent: getComputedStyle(pin).getPropertyValue('--pin-accent').trim(),
      tint: getComputedStyle(pin).getPropertyValue('--pin-tint').trim(),
      border: getComputedStyle(pin).getPropertyValue('--pin-border').trim(),
      x: (bounds.left + parseFloat(pin.style.left) / 100 * bounds.width) / innerWidth * 100,
      y: (bounds.top + parseFloat(pin.style.top) / 100 * bounds.height) / innerHeight * 100,
    }));
    const payload = { type: 'portfolio:kiosk-annotations', scene: document.querySelector('.screen.visible')?.id || '', pins };
    const serialized = JSON.stringify(payload);
    if (serialized !== previous) { parent.postMessage(payload, location.origin); previous = serialized; }
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(publish); };
  new MutationObserver(schedule).observe(layer, { childList: true, subtree: true, attributes: true });
  new ResizeObserver(schedule).observe(document.body);
  window.addEventListener('resize', schedule);
  schedule();
})();

// Signal usable content; answer parent requests too, so cached frames cannot miss the handshake.
if (window.parent !== window && new URLSearchParams(location.search).get('portfolio') === '1') {
  let ready = false;
  const announce = () => { if (ready) parent.postMessage({ type: 'portfolio:kiosk-ready' }, location.origin); };
  window.addEventListener('message', event => {
    if (event.source === parent && event.origin === location.origin && event.data?.type === 'portfolio:kiosk-status') announce();
  });
  requestAnimationFrame(() => {
    const pictures = Array.from(document.querySelectorAll('.screen.visible img'));
    Promise.race([Promise.allSettled(pictures.map(image => image.decode())), new Promise(resolve => setTimeout(resolve, 700))]).then(() => {
      ready = true;
      announce();
    });
  });
}

// Each presentation has its own route; seeking resumes that route without reloading.
(() => {
  const params = new URLSearchParams(location.search);
  if (parent === window || params.get('portfolio') !== '1' || params.has('card-demo')) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const isScreen = id => document.querySelector('.screen.visible')?.id === id;
  const show = id => { closeBagModal(); if (id.startsWith('imp-') && id !== 'imp-idle') ensureRedesignCart(); goTo(id); };
  const state = (id, enter = () => show(id), match = () => isScreen(id), duration = 4500) => ({enter, match, duration});
  const guest = () => !document.getElementById('rd-account-guest').hidden;
  const bagPhoto = () => !document.getElementById('orig-bag-modal-overlay').classList.contains('hidden');
  const bagSelected = () => Number(document.getElementById('rd-bag-small-count').textContent) > 0;
  const routes = {
    'before:start':[state('orig-idle'),state('orig-account')],
    'after:start':[state('imp-idle'),state('imp-scanning')],
    'before:review':[state('orig-item'),state('orig-basket')],
    'after:review':[state('imp-scanning')],
    'before:bags':[
      state('orig-bag',()=>show('orig-bag'),()=>isScreen('orig-bag')&&!bagPhoto()),
      state('orig-bag',()=>{show('orig-bag');openBagModal();},()=>isScreen('orig-bag')&&bagPhoto()),
      state('orig-bag',()=>show('orig-bag'),()=>isScreen('orig-bag')&&!bagPhoto())],
    'after:bags':[
      state('imp-bag-inline',()=>{show('imp-bag-inline');['small','medium','large'].forEach(size=>changeRedesignBagQty(size,-99));},()=>isScreen('imp-bag-inline')&&!bagSelected()),
      state('imp-bag-inline',()=>{show('imp-bag-inline');['small','medium','large'].forEach(size=>changeRedesignBagQty(size,-99));changeRedesignBagQty('small',1);},()=>isScreen('imp-bag-inline')&&bagSelected()),
      state('imp-account')],
    'before:account':[state('orig-account'),state('orig-receipt-noacc')],
    'after:account':[
      state('imp-account',()=>show('imp-account'),()=>isScreen('imp-account')&&!guest()),
      state('imp-account',()=>{show('imp-account');openRedesignAccountPath('guest');},()=>isScreen('imp-account')&&guest()),
      state('imp-payment',()=>selectRedesignReceipt('Printed receipt'))],
    'before:payment':[state('orig-payment-method'),state('orig-processing'),state('orig-printing')],
    'after:payment':[state('imp-payment'),state('imp-release',undefined,undefined,6000)],
    'before:release':[state('orig-processing'),state('orig-printing'),state('orig-vat-refund'),state('orig-tak')],
    'after:release':[state('imp-release',undefined,undefined,6000),state('imp-success')],
    'before:tax-free':[state('orig-vat-refund'),state('orig-vat-staff')],
    'after:tax-free':[state('imp-vat-refund',()=>openRedesignTaxFree('imp-scanning')),state('imp-scanning')],
  };
  const originalJourneys = [
    [state('orig-idle'),state('orig-account'),state('orig-receipt-noacc'),state('orig-item')],
    [state('orig-idle'),state('orig-account'),state('orig-receipt'),state('orig-item')],
    [state('orig-idle'),state('orig-account'),state('orig-create-account'),state('orig-create-account-dummy'),state('orig-create-error'),state('orig-create-account')]
  ];
  const isOriginalJourney = params.get('demo') === 'original-journey' && params.get('view') === 'before';
  const joinRedesign = [
    state('imp-account',()=>{show('imp-account');closeRedesignAccountPath();},()=>isScreen('imp-account')&&!document.getElementById('rd-account-start').hidden),
    state('imp-account',()=>{show('imp-account');openRedesignAccountPath('join');},()=>isScreen('imp-account')&&!document.getElementById('rd-account-join').hidden&&document.getElementById('rd-receipt-entry').hidden),
    state('imp-account',()=>{show('imp-account');openRedesignAccountPath('join');openRedesignReceiptEntry('Join MMBRS');},()=>isScreen('imp-account')&&!document.getElementById('rd-receipt-entry').hidden)
  ];
  let steps = params.get('demo') === 'tags-stuck' ? [state('orig-printing')] : params.get('demo') === 'join-redesign' ? joinRedesign : params.get('demo') === 'join-error' ? originalJourneys[2].slice(2) : isOriginalJourney ? originalJourneys[0] : params.get('demo') === 'tax-free' && params.get('view') === 'after'
    ? [state('imp-scanning'),state('imp-vat-refund',()=>openRedesignTaxFree('imp-scanning')),state('imp-scanning')]
    : routes[params.get('view')+':'+params.get('screen')];
  if (!steps?.length) return;
  let index = 0, timer, visible = false, stopped = params.get('loop') === '0', tick = 0;
  let awaitingTray = isOriginalJourney || params.get('demo') === 'tray-redesign';
  const allowed = () => !awaitingTray && visible && !stopped && !document.hidden && !motion.matches && steps.length > 1;
  let duration = steps[0].duration;
  const publish = () => parent.postMessage({type:'portfolio:kiosk-demo',index,playing:allowed(),duration,tick},location.origin);
  const schedule = (delay = steps[index].duration) => {
    duration = typeof delay === 'number' ? delay : steps[index].duration;
    clearTimeout(timer); tick++; publish();
    if (allowed()) timer = setTimeout(()=>seek((index+1)%steps.length),duration);
  };
  const seek = next => {
    if (!Number.isInteger(next) || next < 0 || next >= steps.length) return;
    clearTimeout(timer); awaitingTray=false; index=next; stopped=false; steps[index].enter(); schedule();
  };
  const stop = () => { stopped=true; schedule(); };
  document.addEventListener('pointerdown',stop,{passive:true});
  document.addEventListener('keydown',stop);
  // Real interaction can change a screen or a sub-state; keep the external rail truthful.
  new MutationObserver(()=>{
    if (!steps[index].match()) {
      const next=steps.findIndex(step=>step.match());
      if(next>=0 && next!==index){index=next;schedule();}
    }
  }).observe(document.getElementById('viewer-stage') || document.body,{subtree:true,attributes:true,attributeFilter:['class','hidden'],childList:true});
  window.addEventListener('message',e=>{
    if(e.source!==parent || e.origin!==location.origin)return;
    if(e.data?.type==='portfolio:kiosk-visibility'){visible=e.data.visible===true;schedule();}
    if(e.data?.type==='portfolio:kiosk-status')publish();
    if(e.data?.type==='portfolio:kiosk-seek')seek(e.data.index);
    if(e.data?.type==='portfolio:kiosk-detect' && (isOriginalJourney || params.get('demo')==='tray-redesign')){awaitingTray=false;index=0;stopped=false;steps[0].enter();if(motion.matches || !visible)seek(1);else schedule(1200);}
    if(e.data?.type==='portfolio:kiosk-branch' && isOriginalJourney && Number.isInteger(e.data.index) && originalJourneys[e.data.index]){steps=originalJourneys[e.data.index];seek(2);}
    if(e.data?.type==='portfolio:kiosk-pause')stop();
    if(e.data?.type==='portfolio:kiosk-resume'){awaitingTray=false;stopped=false;schedule();}
  });
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',schedule);
  if (['join-error','join-redesign','tags-stuck'].includes(params.get('demo'))) steps[0].enter();
  schedule();
})();

// Compact card recordings: real controls, visible taps, and a deterministic reset.
(() => {
  const kind = new URLSearchParams(location.search).get('card-demo');
  if (!['bags','join','tax'].includes(kind) || parent === window) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const dot = document.createElement('div');
  dot.className = 'portfolio-card-tap';
  dot.setAttribute('aria-hidden','true'); document.body.append(dot);
  const timers = new Set();
  let playing = false;
  const later = (fn, ms) => {const id=setTimeout(()=>{timers.delete(id);fn();},ms);timers.add(id);};
  const reset = () => {closeBagModal();goTo(kind === 'bags' ? 'orig-bag' : kind === 'join' ? 'orig-create-account-dummy' : 'orig-vat-refund');};
  const tap = selector => {
    const control = document.querySelector(selector);
    if (!control) return;
    const r=control.getBoundingClientRect();
    dot.style.left=(r.left+r.width/2)+'px'; dot.style.top=(r.top+r.height/2)+'px';
    dot.classList.remove('tapping'); void dot.offsetWidth; dot.classList.add('tapping');
    later(()=>control.click(),260);
    later(()=>dot.classList.remove('tapping'),900);
  };
  const cycle = () => {
    reset();
    later(()=>tap(kind === 'bags' ? '#orig-bag .orig-bag-icon' : kind === 'join' ? '#orig-create-account-dummy .orig-receipt-continue' : '#orig-vat-refund .yes'),1500);
    if(kind !== 'tax') later(()=>tap(kind === 'bags' ? '.orig-bag-modal-close' : '.orig-create-error-ok'),4500);
    later(cycle,8000);
  };
  const stop = () => {timers.forEach(clearTimeout);timers.clear();dot.classList.remove('tapping');};
  const sync = () => {stop();if(playing && !motion.matches && !document.hidden)cycle();};
  window.addEventListener('message',e=>{
    if(e.origin!==location.origin || e.source!==parent || e.data?.type!=='portfolio:card-play')return;
    playing=e.data.playing===true;sync();
  });
  document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
  reset();
})();

// Begin at the welcome screen; placing the garment starts the real item review.
(() => {
  const params = new URLSearchParams(location.search);
  if (params.get('card-demo') !== 'start-story') return;
  const before = params.get('view') === 'before';
  let previous = '';
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== parent || event.data?.type !== 'portfolio:start-scene') return;
    const step = event.data.step;
    if (!Number.isInteger(step) || step < 0 || step >= 24) return;
    const screen = before ? 'orig-idle' : step < 19 ? 'imp-idle' : 'imp-scanning';
    if (previous === screen) return;
    previous = screen;
    if (screen === 'imp-scanning') ensureRedesignCart();
    goTo(screen);
  });
})();

// The bag card owns its timeline; no separate timers continue while paused.
(() => {
 const params=new URLSearchParams(location.search);
 if(params.get('card-demo')!=='bag-story')return;
 const before=params.get('view')==='before';
 let last=-1;
 const dot=document.createElement('div');dot.className='portfolio-card-tap';dot.setAttribute('aria-hidden','true');document.body.append(dot);
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin || event.source!==parent || event.data?.type!=='portfolio:bag-scene')return;
  const step=event.data.step;
  if(!Number.isInteger(step)||step<0||step>31)return;
  const phase=before?(step<4?0:step<8?1:step<16?2:3):(step<24?0:1);
  if(phase!==last){
   closeBagModal();
   if(before){goTo('orig-bag');if(phase===1)openBagModal();if(phase===3)changeBagQty('bag',1);}
   else{goTo('imp-bag-inline');['small','medium','large'].forEach(size=>changeRedesignBagQty(size,-99));if(phase)changeRedesignBagQty('small',1);}
   last=phase;
  }
  const tapping=before?(step===3||step===7||step===15):(step===23);
  const target=document.querySelector(before?(step===7?'.orig-bag-modal-close':step===15?'#bag-stepper-bag button:last-child':'#orig-bag .orig-bag-icon'):'#imp-bag-inline [aria-label="Add one small bag"]');
  if(tapping&&target){const r=target.getBoundingClientRect();dot.style.left=(r.left+r.width/2)+'px';dot.style.top=(r.top+r.height/2)+'px';}
  dot.classList.toggle('tapping',tapping);
 });
})();

// Membership, tax and release stories follow the parent Motion clock exclusively.
(() => {
 const params=new URLSearchParams(location.search);
 const kind=params.get('card-demo');
 if(!['join-story','tax-story','tags-story'].includes(kind)||parent===window)return;
 const before=params.get('view')==='before';
 const dot=document.createElement('div');dot.className='portfolio-card-tap';dot.setAttribute('aria-hidden','true');document.body.append(dot);
 let last=-1;
 const show=id=>{closeBagModal();if(id.startsWith('imp-'))ensureRedesignCart();goTo(id);if(typeof clearReleaseTimers==='function')clearReleaseTimers();};
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==parent||event.data?.type!=='portfolio:detail-scene')return;
  const step=event.data.step;if(!Number.isInteger(step)||step<0||step>39)return;
  const phase=step<4?0:step<8?1:step<14?2:step<20?3:step<26?4:step<34?5:6;
  if(phase!==last){
   if(kind==='join-story'){
    if(before)show(phase===1||phase===2?'orig-create-error':'orig-create-account-dummy');
    else {show('imp-account');closeRedesignAccountPath();if(phase===5)openRedesignAccountPath('join');if(phase===6){openRedesignAccountPath('join');document.getElementById('rd-join-phone-input').value='20584713';continueRedesignJoin();}}
   }else if(kind==='tax-story'){
    if(before)show(phase===0?'orig-printing':phase===1?'orig-vat-refund':'orig-vat-staff');
    else if(phase===5)openRedesignTaxFree('imp-scanning');else show('imp-scanning');
   }else{
    if(before)show('orig-printing');
    else show('imp-release');
   }
   last=phase;
  }
  if(kind==='tags-story'&&!before){
   const rows=[...document.querySelectorAll('#rd-release-items .rd-release-item')];
   const count=Math.floor(rows.length * Math.max(0, Math.min(1,(step-25)/9)));
   rows.forEach((row,i)=>{row.classList.toggle('ready',i<count);row.querySelector('.rd-release-state').textContent=i<count?'Ready':'Removing alarm';});
   document.getElementById('rd-release-meter').value=count;
   document.getElementById('rd-release-status').textContent=count===rows.length?'All alarms removed · Ready to collect':`Removing alarms · ${count} of ${rows.length} ready`;
   document.getElementById('rd-release-heading').innerHTML=count===rows.length?'Take your<br>items.':'Leave items<br>in the tray.';
   document.getElementById('rd-release-kicker').textContent=count===rows.length?'You’re all set':'Please wait';
   document.getElementById('rd-release-finish').disabled=count!==rows.length;
  }
  const selector=kind==='join-story'?(before?(step===3?'#orig-create-account-dummy .orig-receipt-continue':step===13?'.orig-create-error-ok':null):step===33?'#rd-account-join .rd-primary':null):kind==='tax-story'&&before&&step===7?'#orig-vat-refund .yes':null;
  const target=selector&&document.querySelector(selector);
  if(target){const r=target.getBoundingClientRect();dot.style.left=(r.left+r.width/2)+'px';dot.style.top=(r.top+r.height/2)+'px';}
  dot.classList.toggle('tapping',Boolean(target));
 });
})();
