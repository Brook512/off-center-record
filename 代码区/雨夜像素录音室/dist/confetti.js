/** 纸屑爆开：重力 + 空气阻力 + 终端速度 + 寿命，落到桌面高度停住并淡出。
 *  物理量与噪声参数来自材料包 fx.confetti；初速方向与大小用哈希扰动，不使用运行时随机数。
 *  正反面明暗不同（翻转时亮度变化），靠近主灯时被染暖。 */

/** 确定性哈希：同一 (seed, slot, channel) 永远得到同一个 0..1 */
export function slotHash(seed, slot, channel) {
  let value = (Math.imul(seed | 0, 374761393) + Math.imul(slot | 0, 668265263) + Math.imul(channel | 0, 2147483647)) | 0;
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  value ^= value >>> 16;
  return (value >>> 0) / 4294967296;
}

const STEP = 1 / 120;

export class Confetti {
  constructor(stage, fx, options = {}) {
    this.stage = stage;
    this.physics = fx.physics;
    this.noise = fx.noise;
    this.look = fx.look;
    this.budget = fx.budget;
    this.designWidth = options.designWidth ?? 1672;
    this.designHeight = options.designHeight ?? 941;
    this.pixelsPerMeter = options.pixelsPerMeter ?? 120;
    this.deskY = options.deskY ?? this.designHeight;
    this.lampPos = options.lampPos ?? null;
    this.lampColor = options.lampColor ?? [1, 0.65, 0.24];
    this.palette = options.palette ?? ['#f0d49a', '#e58b6a', '#8fb8d8', '#c9a0dc', '#f4e9d8'];
    this.particles = [];
    this.accumulator = 0;
    this.time = 0;
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'confetti';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:8;pointer-events:none;';
    stage.append(this.canvas);
    this.context = this.canvas.getContext('2d');
    this.resize();
  }

  resize() {
    const rect = this.stage.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(2, Math.round(rect.width * ratio));
    this.canvas.height = Math.max(2, Math.round(rect.height * ratio));
  }

  /** 在设计坐标 (x, y) 爆开；strength 0..1 决定初速度 */
  burst(x, y, strength = 1) {
    const seed = this.noise.seed ?? 23;
    const jitter = this.noise.velocityJitter ?? 0.35;
    const count = Math.min(this.budget.maxParticles ?? 12, Math.max(1, Math.round((this.budget.maxParticles ?? 12) * Math.min(1, Math.max(0.2, strength)))));
    const [lifeLow, lifeHigh] = this.physics.lifeSec ?? [0.4, 0.8];
    for (let slot = 0; slot < count; slot++) {
      const angle = -Math.PI / 2 + (slotHash(seed, slot, 1) - 0.5) * Math.PI * (1 + jitter);
      const speed = this.physics.terminalSpeed * (1.2 + slotHash(seed, slot, 2) * 1.4) * (0.5 + strength * 0.5);
      this.particles.push({
        slot,
        x,
        y,
        vx: Math.cos(angle) * speed * this.pixelsPerMeter,
        vy: Math.sin(angle) * speed * this.pixelsPerMeter,
        spin: this.physics.spin * (0.6 + slotHash(seed, slot, 3) * 0.8),
        flipPhase: slotHash(seed, slot, 4) * Math.PI * 2,
        life: lifeLow + slotHash(seed, slot, 5) * (lifeHigh - lifeLow),
        maxLife: 0,
        size: 7 + slotHash(seed, slot, 6) * 7,
        color: this.palette[slot % this.palette.length],
        resting: false,
      });
      this.particles.at(-1).maxLife = this.particles.at(-1).life;
    }
    return this.particles.length;
  }

  update(delta) {
    this.accumulator += Math.min(delta, 0.1);
    while (this.accumulator >= STEP) {
      this.step(STEP);
      this.accumulator -= STEP;
    }
    this.draw();
  }

  step(dt) {
    const gravity = this.physics.gravity * this.pixelsPerMeter;
    const drag = this.physics.drag;
    const terminal = this.physics.terminalSpeed * this.pixelsPerMeter;
    this.time += dt;
    for (const particle of this.particles) {
      if (!particle.resting) {
        particle.vy += gravity * dt;
        particle.vx -= particle.vx * drag * dt;
        particle.vy -= particle.vy * drag * dt;
        const speed = Math.hypot(particle.vx, particle.vy);
        if (speed > terminal) {
          particle.vx *= terminal / speed;
          particle.vy *= terminal / speed;
        }
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.flipPhase += particle.spin * dt;
        if (this.physics.deskRest && particle.y >= this.deskY) {
          particle.y = this.deskY;
          particle.vx = 0;
          particle.vy = 0;
          particle.resting = true;
        }
      }
      particle.life -= dt;
    }
    this.particles = this.particles.filter(particle => particle.life > 0);
  }

  draw() {
    const context = this.context;
    const scaleX = this.canvas.width / this.designWidth, scaleY = this.canvas.height / this.designHeight;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (!this.particles.length) return;
    context.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    for (const particle of this.particles) {
      const facing = 0.55 + 0.45 * Math.cos(particle.flipPhase);
      const fade = Math.max(0, Math.min(1, particle.life / (particle.maxLife * 0.4)));
      let warm = 0;
      if (this.look.lampTint && this.lampPos) {
        const distance = Math.hypot(particle.x - this.lampPos[0], particle.y - this.lampPos[1]);
        warm = 1 / (1 + distance * distance / 120000);
      }
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.flipPhase * 0.35);
      context.globalAlpha = fade;
      context.fillStyle = particle.color;
      context.fillRect(-particle.size / 2, -particle.size * 0.35, particle.size, particle.size * 0.7);
      context.globalAlpha = fade * (0.55 - facing * 0.45);
      context.fillStyle = 'rgba(10,12,20,1)';
      context.fillRect(-particle.size / 2, -particle.size * 0.35, particle.size, particle.size * 0.7);
      if (warm > 0.02) {
        context.globalAlpha = fade * warm * 0.6;
        context.fillStyle = 'rgb(' + Math.round(this.lampColor[0] * 255) + ',' + Math.round(this.lampColor[1] * 255) + ',' + Math.round(this.lampColor[2] * 255) + ')';
        context.fillRect(-particle.size / 2, -particle.size * 0.35, particle.size, particle.size * 0.7);
      }
      context.restore();
    }
  }

  get activeCount() { return this.particles.length; }

  dispose() { this.canvas.remove(); this.particles = []; }
}
