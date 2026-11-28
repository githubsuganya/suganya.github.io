const pizzaDialog = document.querySelector('.pizza-lightbox');

if (typeof pizzaDialog.showModal === 'function') {
  const boards = [...document.querySelectorAll('.pizza-figure a')];
  const stage = pizzaDialog.querySelector('.pizza-lightbox-stage');
  const status = pizzaDialog.querySelector('.pizza-lightbox-status');
  const zoom = pizzaDialog.querySelector('[data-gallery-action="zoom"]');
  const close = pizzaDialog.querySelector('[data-gallery-action="close"]');
  const boardImage = new Image();
  stage.append(boardImage);

  let activeIndex = 0;
  let opener;

  function setActualSize(actualSize) {
    stage.classList.toggle('is-actual-size', actualSize);
    zoom.setAttribute('aria-pressed', String(actualSize));
    stage.scrollTo(0, 0);
  }

  function showBoard(index) {
    activeIndex = (index + boards.length) % boards.length;
    const link = boards[activeIndex];
    setActualSize(false);
    stage.classList.toggle('has-white-background', link.hasAttribute('data-white-background'));
    boardImage.alt = link.querySelector('img').alt;
    boardImage.src = link.href;
    status.textContent = `${activeIndex + 1} of ${boards.length}`;
  }

  boards.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showBoard(index);
      pizzaDialog.showModal();
    });
  });

  pizzaDialog.querySelector('[data-gallery-action="previous"]').addEventListener('click', () => showBoard(activeIndex - 1));
  pizzaDialog.querySelector('[data-gallery-action="next"]').addEventListener('click', () => showBoard(activeIndex + 1));
  zoom.addEventListener('click', () => setActualSize(zoom.getAttribute('aria-pressed') === 'false'));
  close.addEventListener('click', () => pizzaDialog.close());

  pizzaDialog.addEventListener('click', event => {
    if (event.target === pizzaDialog) pizzaDialog.close();
  });

  pizzaDialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || stage.classList.contains('is-actual-size')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showBoard(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  pizzaDialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}
