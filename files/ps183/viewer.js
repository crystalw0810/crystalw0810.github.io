(() => {
  const viewer = document.getElementById('ps183');
  if (!viewer) return;
  const track = viewer.querySelector('.ps-track');
  const nav = viewer.querySelector('.ps-nav');
  const [previous, next, expand] = nav.querySelectorAll('button');
  const counter = nav.querySelector('span');
  const slides = Array.from(track.querySelectorAll('img'));
  const captions = [
    'Who took the test? Grades 3–5 at P.S. 183, Manhattan. Original study by Shiyao Wei and Yingxuan Wang.',
    'ELA participation differed by 27.4 percentage points, compared with a 5.6-point proficiency gap.',
    'In ELA, 155 of 172 test takers at P.S. 183 and 3,266 of 3,865 district test takers met the standard.',
    'Grade 5 had the lowest ELA proficiency at P.S. 183, with 44 of 57 students proficient.',
    'The ELA proficiency gap fell from 14.1 percentage points in 2019 to 5.6 in 2021.',
    'The school led District 2 in math proficiency by 7.8 percentage points in 2021.',
    'All six economically disadvantaged third graders who took ELA met the standard. Nine others did not take the test.',
    'Missing results prevent a grade 5 economic comparison or grade 3 language comparison.',
    'Eight of 17 English learners took the ELA exam in grades 3–5.',
    'ELA participation varied by race and ethnicity. Group sizes ranged from 6 to 151.',
    'Under one hypothetical scenario, the district leads by 1.7 percentage points.',
    'Classroom assessments, work samples and attendance records could guide reading support.',
    'Sources and methods. NYC assessment results for 2016–2019 and New York State results for 2021.'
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
  dialog.className = 'ps183-large';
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
