(() => {
  const viewer = document.getElementById('vr');
  if (!viewer) return;
  const track = viewer.querySelector('.ps-track');
  const nav = viewer.querySelector('.ps-nav');
  const [previous, next, expand] = nav.querySelectorAll('button');
  const counter = nav.querySelector('span');
  const slides = Array.from(track.querySelectorAll('img'));
  const captions = ["VR History Explorer by Yiran Ma, Jiayue Li, Zhuoer Chen and Yingxuan Wang.","Design problem, learners, two puzzles and classroom use.","Observe an object, interpret its purpose and check a source.","Attention, access and guessing can complicate learning in VR.","Each clue should support an explanation of how people used the site.","Designed for Chinese high school history classes in grades 9–12.","The guide invites another look after a wrong answer.","Beijing Ancient Observatory and the Great Wall.","A learner reconsiders a first guess and identifies the rooftop instruments.","The Great Wall puzzle uses map pieces and a watchtower.","Video chapters begin at 00:06, 00:58 and 01:44.","The QR code returns to this project page.","The proposed lesson allows 23 minutes for exploration, 12 for creation and 10 for discussion.","Students support a claim and identify what the evidence cannot establish.","Project credits and research by Makransky and colleagues and by Roussou.","Which clue would you ask a student to explain?"];
  slides.forEach((slide,i) => { slide.alt += '. ' + captions[i]; });
  let current = 0;
  function update(index) {
    current = index;
    counter.textContent = (index + 1) + ' / ' + slides.length;
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    if (slides[index + 1]) slides[index + 1].loading = 'eager';
  }
  function go(index) {
    update(Math.max(0, Math.min(index, slides.length - 1)));
    track.scrollLeft = current * track.clientWidth;
  }
  track.addEventListener('scroll', () => {
    if (!track.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== current && slides[index]) update(index);
  });
  previous.onclick = () => go(current - 1);
  next.onclick = () => go(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const keys = {ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1};
    if (Object.hasOwn(keys,event.key)) {
      event.preventDefault();
      go(keys[event.key]);
    }
  });
  const dialog = document.createElement('dialog');
  dialog.className = 'vr-large';
  dialog.setAttribute('aria-label','Expanded presentation');
  const anchor = document.createComment('Presentation location');
  viewer.before(anchor);
  document.body.append(dialog);
  expand.hidden = !dialog.showModal;
  expand.onclick = () => {
    if (dialog.open) return dialog.close();
    dialog.append(viewer);
    dialog.showModal();
    expand.textContent = 'Close';
    expand.setAttribute('aria-expanded','true');
    go(current);
    expand.focus({preventScroll:true});
  };
  dialog.onclose = () => {
    anchor.after(viewer);
    expand.textContent = 'Expand';
    expand.setAttribute('aria-expanded','false');
    go(current);
    expand.focus({preventScroll:true});
  };
  if (window.ResizeObserver) new ResizeObserver(() => go(current)).observe(track);
  nav.hidden = false;
  go(0);
})();

