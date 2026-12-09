const printButton = document.querySelector('#print');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());

const viewer = document.querySelector('#image-viewer');
const preview = document.querySelector('#preview-image');
const imageTitle = document.querySelector('#image-title');
const original = document.querySelector('#open-original');

if (typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.figure-link')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const image = link.querySelector('img');
      preview.src = link.href;
      preview.alt = image.alt;
      imageTitle.textContent = image.alt;
      original.href = link.href;
      viewer.showModal();
      viewer.querySelector('button').focus();
    });
  }
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
}

const navigation = document.querySelectorAll('.contents a');
function markCurrentSection() {
  for (const link of navigation) {
    if (link.hash === (location.hash || '#overview')) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}
window.addEventListener('hashchange', markCurrentSection);
markCurrentSection();
