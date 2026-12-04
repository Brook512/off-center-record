/** Complete bounded content for the five-section playtest. */
export const BUILD_VERSION = 'rainy-playtest-1.0.0';
export const SONG = Object.freeze({ id: 'rain-night-walk', title: '雨夜行记', bpm: 120, key: 'C MINOR', sections: 5, beatsPerSection: 16, secondsPerSection: 8, description: '五段原创旋律 · 每段两个八拍 · 主旋律固定，伴奏由你决定' });
export const INSTRUMENTS = Object.freeze([
  { id: 'drums', name: '鼓组', desc: '稳拍、切分、半拍与过门；塑造节奏骨架。', color: '#ffb447' },
  { id: 'bass', name: '贝斯', desc: '长根音、行进、反拍与回应；衔接低频和鼓点。', color: '#69e7d4' },
  { id: 'keys', name: '电钢琴', desc: '长和弦、琶音、问答与短奏；拓展和声与留白。', color: '#cc9ae5' },
]);
export const SPECIALIZATIONS = Object.freeze([
  { id: 'space', name: '留白专精', shortName: '留白', bonusName: '专精·留白', maxBonus: 12, desc: '第4—5段，伴奏起音落在主旋律空隙的比例越高，加分越多；每段最多 +12。' },
  { id: 'sync', name: '切分专精', shortName: '切分', bonusName: '专精·切分', maxBonus: 12, desc: '第4—5段，伴奏起音落在非正拍的比例越高，加分越多；每段最多 +12。' },
].map(Object.freeze));
export const CARDS = Object.freeze([
  { key: 'drums-steady', name: '雨滴四拍', instrument: 'drums', role: 'drums', pattern: 0, desc: '底鼓和军鼓交替落在正拍，踩镲保持均匀脉搏。', tags: ['稳拍', '重音'] },
  { key: 'drums-sync', name: '后拍夜行', instrument: 'drums', role: 'drums', pattern: 1, desc: '底鼓提前、轻拍错开，让低音之间产生摇摆。', tags: ['切分', '推动'] },
  { key: 'drums-half', name: '半拍呼吸', instrument: 'drums', role: 'drums', pattern: 2, desc: '军鼓减半，留出更长空隙，给回应乐句让路。', tags: ['半拍', '留白'] },
  { key: 'drums-fill', name: '雨棚过门', instrument: 'drums', role: 'drums', pattern: 3, desc: '前半克制，后半通鼓与军鼓连奏，抬起段落尾部。', tags: ['过门', '展开'] },
  { key: 'bass-roots', name: '长音地基', instrument: 'bass', role: 'bass', pattern: 0, desc: '每小节奏出持续根音，与正拍底鼓一起托住旋律。', tags: ['长音', '稳拍'] },
  { key: 'bass-walking', name: '街灯漫步', instrument: 'bass', role: 'bass', pattern: 1, desc: '低音沿和弦音阶连续行进，让平稳鼓点也有流动感。', tags: ['行进', '展开'] },
  { key: 'bass-offbeat', name: '错拍低音', instrument: 'bass', role: 'bass', pattern: 2, desc: '短促低音落在反拍，在鼓点之间插入弹性的脉冲。', tags: ['反拍', '切分'] },
  { key: 'bass-answer', name: '低声回应', instrument: 'bass', role: 'bass', pattern: 3, desc: '句尾上行再回落，用短小旋律回答固定主旋律。', tags: ['回应', '留白'] },
  { key: 'keys-chords', name: '窗边长和弦', instrument: 'keys', role: 'keys', pattern: 0, desc: '整块和弦缓缓延伸，给鼓与贝斯提供温暖的和声空间。', tags: ['和声', '长音'] },
  { key: 'keys-arp', name: '玻璃琶音', instrument: 'keys', role: 'keys', pattern: 1, desc: '和弦拆成细密流动的音符，适合把稀疏节奏推向高潮。', tags: ['琶音', '展开'] },
  { key: 'keys-answer', name: '留白问答', instrument: 'keys', role: 'keys', pattern: 2, desc: '只在主旋律的空隙轻声回应，保留清晰的呼吸。', tags: ['回应', '留白'] },
  { key: 'keys-stabs', name: '霓虹短奏', instrument: 'keys', role: 'keys', pattern: 3, desc: '短和弦切入反拍，与低音和鼓组成跳跃的切分层次。', tags: ['切分', '短奏'] },
].map((card) => Object.freeze({ ...card, tags: Object.freeze(card.tags) })));
export const SEGMENTS = Object.freeze([
  { id: 1, title: '雨滴初落', description: '先立住节奏与低频，听清主旋律。', focus: 'foundation' },
  { id: 2, title: '沿街漫步', description: '试试错开正拍，让音乐迈开脚步。', focus: 'offbeat' },
  { id: 3, title: '窗前回应', description: '给旋律留空隙，再用伴奏轻轻回答。', focus: 'space' },
  { id: 4, title: '霓虹渐亮', description: '用流动音符或尾部过门增加起伏。', focus: 'motion' },
  { id: 5, title: '雨后归途', description: '用长音与呼吸，让五段音乐落定。', focus: 'sustain' },
]);
