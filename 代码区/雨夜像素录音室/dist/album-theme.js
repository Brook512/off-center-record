import { CLASSIC_ALBUMS } from './classic-albums.js';

/** 纸艺工作台：不套专辑主题，底图与前景回到皮肤默认的纸艺素材。
 *  材料包的数据图（控制图 / 深度图 / 玻璃遮罩 / 流场图 / 灯位图）对应的就是这一张底图，
 *  所以只有选这个主题时，数据图驱动的动态层才会启用。 */
export const PAPER_THEME = Object.freeze({
  id: 'rain-night-walk',
  title: '雨夜行记',
  name: '雨夜行记',
  composer: '原创',
  emotion: '雨夜 · 纸艺工作台',
  emotions: ['雨夜', '纸艺', '工作台'],
  cover: './assets/menus-v1/album-rain-v1.png',
  scene: './assets/paper-c-v1/scene-room.png',
  paper: true,
  accent: '#DE6520',
  palette: { dark: '#1c2233', mid: '#3d4a66', light: '#f0d49a', accent: '#DE6520' },
});

export const THEMES = Object.freeze([PAPER_THEME, ...CLASSIC_ALBUMS]);

export const DEFAULT_ALBUM = 'canon-in-d';

export const resolveAlbum = id => THEMES.find(album => album.id === id) || THEMES.find(album => album.id === DEFAULT_ALBUM);

const ALBUM_VARIABLES = ['--album-room', '--album-cover', '--album-front', '--album-back', '--album-front-size', '--album-front-position', '--album-back-size', '--album-back-position', '--album-accent', '--album-dark'];

// Theme identity is deliberately separate from the score's actual songId.
export function applyAlbumTheme(stage, id) {
  const album = resolveAlbum(id);
  if (album.paper) {
    delete stage.dataset.albumTheme;
    for (const key of ALBUM_VARIABLES) stage.style.removeProperty(key);
    return album;
  }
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
