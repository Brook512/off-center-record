import { CLASSIC_ALBUMS } from './classic-albums.js';

export const DEFAULT_ALBUM = 'canon-in-d';
export const resolveAlbum = id => CLASSIC_ALBUMS.find(album => album.id === id) || CLASSIC_ALBUMS[0];

// Theme identity is deliberately separate from the score's actual songId.
export function applyAlbumTheme(stage, id) {
  const album = resolveAlbum(id);
  stage.dataset.albumTheme = album.id;
  const values = {
    '--album-room': `url("${album.scene}")`,
    '--album-cover': `url("${album.cover}")`,
    '--album-front': `url("${album.cardFront}")`,
    '--album-back': `url("${album.cardBack}")`,
    '--album-front-size': album.cardFrontFrame.backgroundSize,
    '--album-front-position': album.cardFrontFrame.backgroundPosition,
    '--album-back-size': album.cardBackFrame.backgroundSize,
    '--album-back-position': album.cardBackFrame.backgroundPosition,
    '--album-accent': album.accent,
    '--album-dark': album.palette.dark,
  };
  for (const [key, value] of Object.entries(values)) stage.style.setProperty(key, value);
  return album;
}
