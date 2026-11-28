const selectedWork = document.getElementById('selected-work');
const filters = [...selectedWork.querySelectorAll('.filter')];
const projects = [...selectedWork.querySelectorAll('.project')];
const projectDialog = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalSummary = document.getElementById('modalSummary');
const modalLink = document.getElementById('modalLink');
let opener;

for (const filter of filters) {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    for (const button of filters) {
      button.classList.toggle('active', button === filter);
      button.setAttribute('aria-pressed', String(button === filter));
    }
    for (const project of projects) {
      project.hidden = category !== 'all' && project.dataset.category !== category;
    }
  });
}

for (const project of projects) {
  project.addEventListener('click', () => {
    opener = project.querySelector('.project-action');
    modalTitle.textContent = project.dataset.title;
    modalMeta.textContent = project.dataset.meta;
    modalSummary.textContent = project.dataset.summary;
    modalLink.href = project.dataset.behance;
    projectDialog.showModal();
  });
}

document.getElementById('modalClose').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('close', () => opener.focus({ preventScroll: true }));
projectDialog.addEventListener('click', event => {
  if (event.target !== projectDialog) return;
  const bounds = projectDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
    projectDialog.close();
  }
});
