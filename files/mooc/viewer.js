(() => {
  const viewer = document.getElementById('mooc');
  if (!viewer) return;
  const track = viewer.querySelector('.ps-track');
  const nav = viewer.querySelector('.ps-nav');
  const [previous, next, expand] = nav.querySelectorAll('button');
  const counter = nav.querySelector('span');
  const slides = Array.from(track.querySelectorAll('img'));
  const captions = [
    'Who uses each course activity? A network of learners and activities by Yingxuan Wang.',
    'Activity 8 led by actions, Activity 1 by learners. Activity 21 ranked third and 27th respectively.',
    '411,749 actions connected 178,443 distinct learner and activity pairs.',
    'Among Activities 1, 8 and 21, repeat rates ranged from 47.3% to 85.6%.',
    'Activity 21 shared 2,510 learners with 7. Its highest Jaccard similarity was 92.3% with 51.',
    '15,116 action IDs lacked labels and 79 IDs had conflicting labels.',
    'Check required steps, prerequisites and assessments before interpreting repeat actions.',
    'Methods. Count unique learners per activity, repeat participants and shared learners divided by the union.'
  ];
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
  dialog.className = 'mooc-large';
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

