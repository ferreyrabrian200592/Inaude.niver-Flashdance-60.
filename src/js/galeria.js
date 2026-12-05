import { isAlbumConfigured, listAlbumItems } from './album.js';

const renderGallery = () => {
  const grid = document.querySelector('[data-gallery-grid]');
  const status = document.querySelector('[data-gallery-status]');
  if (!(grid instanceof HTMLElement) || !(status instanceof HTMLElement)) return;

  let galleryItems = [];

  const render = () => {
    grid.replaceChildren();
    galleryItems.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'gallery-card';
      const media = document.createElement('img');
      media.className = 'gallery-card__media';
      media.src = item.url;
      media.alt = item.author ? `Lembrança compartilhada por ${item.author}` : 'Lembrança compartilhada';
      media.loading = 'lazy';
      card.append(media);

      const meta = document.createElement('div');
      meta.className = 'gallery-card__meta';
      const type = document.createElement('span');
      type.textContent = 'Foto';
      if (item.author) {
        const author = document.createElement('span');
        author.textContent = item.author;
        meta.append(author);
      }
      meta.append(type);
      card.append(meta);
      grid.append(card);
    });

    if (!galleryItems.length) {
      status.textContent = 'O álbum está esperando pelas primeiras fotos da festa.';
    } else {
      status.textContent = `${galleryItems.length} lembrança(s) compartilhada(s) por todos.`;
    }
  };

  if (!isAlbumConfigured) {
    status.textContent = 'O álbum compartilhado ainda não está configurado. Nenhuma foto de exemplo será exibida.';
    return;
  }

  status.textContent = 'Carregando as lembranças compartilhadas…';
  listAlbumItems()
    .then((items) => {
      galleryItems = items;
      render();
    })
    .catch((error) => {
      status.textContent = `Não foi possível carregar o álbum. ${error instanceof Error ? error.message : 'Tente novamente mais tarde.'}`;
      status.dataset.state = 'error';
    });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderGallery, { once: true });
} else {
  renderGallery();
}
