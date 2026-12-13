/** 卡牌悬浮与倾斜：弹簧阻尼驱动抬起与倾角，噪声避免完全静止。
 *  物理量与噪声参数来自材料包 fx.card-hover，不写死。
 *  抬起时接触阴影半径变大、强度降低；边缘高光随倾角移动。 */

/** 带种子的 2D simplex 噪声，返回约 -1..1 */
export function makeSimplex(seed) {
  const table = new Uint8Array(256);
  for (let index = 0; index < 256; index++) table[index] = index;
  let state = (Number(seed) || 0) >>> 0;
  for (let index = 255; index > 0; index--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const swap = state % (index + 1);
    const held = table[index];
    table[index] = table[swap];
    table[swap] = held;
  }
  const perm = new Uint8Array(512);
  for (let index = 0; index < 512; index++) perm[index] = table[index & 255];
  const gradients = [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
  const f2 = 0.5 * (Math.sqrt(3) - 1), g2 = (3 - Math.sqrt(3)) / 6;
  return (x, y) => {
    const skew = (x + y) * f2;
    const i = Math.floor(x + skew), j = Math.floor(y + skew);
    const unskew = (i + j) * g2;
    const x0 = x - (i - unskew), y0 = y - (j - unskew);
    const i1 = x0 > y0 ? 1 : 0, j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + g2, y1 = y0 - j1 + g2;
    const x2 = x0 - 1 + 2 * g2, y2 = y0 - 1 + 2 * g2;
    const ii = i & 255, jj = j & 255;
    let total = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 > 0) { const g = gradients[perm[ii + perm[jj]] & 7]; t0 *= t0; total += t0 * t0 * (g[0] * x0 + g[1] * y0); }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 > 0) { const g = gradients[perm[ii + i1 + perm[jj + j1]] & 7]; t1 *= t1; total += t1 * t1 * (g[0] * x1 + g[1] * y1); }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 > 0) { const g = gradients[perm[ii + 1 + perm[jj + 1]] & 7]; t2 *= t2; total += t2 * t2 * (g[0] * x2 + g[1] * y2); }
    return 70 * total;
  };
}

const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const STEP = 1 / 120;

export class CardHover {
  constructor(root, fx) {
    this.root = root;
    this.physics = fx.physics;
    this.noise = fx.noise;
    this.look = fx.look;
    this.maxTilt = 12;
    this.liftPx = 14;
    this.cards = new Map();
    this.pointer = { x: 0, y: 0, vx: 0, vy: 0, active: false };
    this.simplex = makeSimplex(this.noise.seed ?? 11);
    this.time = 0;
    this.accumulator = 0;
    this.reducedMotion = false;
    this.move = event => {
      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      this.pointer.vx = x - this.pointer.x;
      this.pointer.vy = y - this.pointer.y;
      this.pointer.x = x;
      this.pointer.y = y;
      this.pointer.active = true;
    };
    this.leave = () => { this.pointer.active = false; };
    root.addEventListener('pointermove', this.move);
    root.addEventListener('pointerleave', this.leave);
  }

  attach(element, index = 0) {
    element.classList.add('card-hover');
    this.cards.set(element, { element, index, lift: 0, liftV: 0, tiltX: 0, tiltXV: 0, tiltY: 0, tiltYV: 0 });
    return this;
  }

  detach(element) {
    element.classList.remove('card-hover');
    element.style.transform = '';
    this.cards.delete(element);
  }

  setReducedMotion(value) { this.reducedMotion = Boolean(value); }

  /** 固定步长积分，保证同一输入序列得到同一结果 */
  update(delta) {
    this.accumulator += Math.min(delta, 0.1);
    while (this.accumulator >= STEP) {
      this.step(STEP);
      this.accumulator -= STEP;
    }
    this.apply();
  }

  step(dt) {
    const { stiffness, dampingRatio, mass } = this.physics;
    const damping = 2 * dampingRatio * Math.sqrt(stiffness * mass);
    const rootRect = this.root.getBoundingClientRect();
    this.time += dt;
    for (const card of this.cards.values()) {
      const rect = card.element.getBoundingClientRect();
      const left = rect.left - rootRect.left, top = rect.top - rootRect.top;
      const inside = this.pointer.active
        && this.pointer.x >= left && this.pointer.x <= left + rect.width
        && this.pointer.y >= top && this.pointer.y <= top + rect.height;
      const targetLift = inside && !this.reducedMotion ? 1 : 0;
      card.liftV += ((-stiffness * (card.lift - targetLift) - damping * card.liftV) / mass) * dt;
      card.lift += card.liftV * dt;
      const centerX = left + rect.width / 2, centerY = top + rect.height / 2;
      const nx = clamp((this.pointer.x - centerX) / (rect.width / 2), -1, 1);
      const ny = clamp((this.pointer.y - centerY) / (rect.height / 2), -1, 1);
      const inertia = this.physics.inertia ? 0.6 : 0;
      const targetTiltY = inside ? nx * this.maxTilt + this.pointer.vx * inertia : 0;
      const targetTiltX = inside ? -ny * this.maxTilt - this.pointer.vy * inertia : 0;
      card.tiltYV += ((-stiffness * (card.tiltY - targetTiltY) - damping * card.tiltYV) / mass) * dt;
      card.tiltY += card.tiltYV * dt;
      card.tiltXV += ((-stiffness * (card.tiltX - targetTiltX) - damping * card.tiltXV) / mass) * dt;
      card.tiltX += card.tiltXV * dt;
    }
    this.pointer.vx *= 0.6;
    this.pointer.vy *= 0.6;
  }

  apply() {
    const amplitude = this.noise.ampDeg ?? 0.3;
    const frequency = this.noise.freqHz ?? 0.2;
    for (const card of this.cards.values()) {
      const wobble = this.simplex(this.time * frequency, card.index * 7.31) * amplitude;
      const tiltX = card.tiltX + wobble, tiltY = card.tiltY + wobble * 0.6;
      const lift = clamp(card.lift, -0.2, 1.4);
      card.element.style.transform = 'translate3d(0,' + (-lift * this.liftPx).toFixed(2) + 'px,0)'
        + ' rotateX(' + tiltX.toFixed(2) + 'deg) rotateY(' + tiltY.toFixed(2) + 'deg)';
      card.element.style.setProperty('--card-lift', lift.toFixed(3));
      card.element.style.setProperty('--card-highlight-x', (50 + tiltY * 2.4).toFixed(1) + '%');
      card.element.style.setProperty('--card-highlight-y', (50 - tiltX * 2.4).toFixed(1) + '%');
    }
  }

  dispose() {
    this.root.removeEventListener('pointermove', this.move);
    this.root.removeEventListener('pointerleave', this.leave);
    for (const element of [...this.cards.keys()]) this.detach(element);
  }
}
