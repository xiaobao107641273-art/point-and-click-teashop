// The inventory: what Wren carries, what each thing is for, and how it is
// drawn in the strip. Items are plain data; the world decides when they
// appear, change or are spent.
export const ITEMS = {
  crank: {
    id: 'crank', name: 'Brass Crank', verb: 'Take',
    blurb: 'A brass winding crank. It fits the wall clock.',
    draw(ctx, x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = '#8a6d1f';
      ctx.lineWidth = s * 0.14;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 0.55, -s * 0.5); ctx.stroke();
      ctx.fillStyle = '#c9a227';
      ctx.beginPath(); ctx.arc(s * 0.55, -s * 0.5, s * 0.16, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, s * 0.14, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  gear: {
    id: 'gear', name: 'Clock Gear', verb: 'Take',
    blurb: 'A gear the clock coughed out. It looks kettle-sized.',
    draw(ctx, x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = '#c9a227';
      ctx.strokeStyle = '#8a6d1f';
      ctx.lineWidth = s * 0.08;
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        ctx.save();
        ctx.rotate(a);
        ctx.fillRect(-s * 0.07, -s * 0.62, s * 0.14, s * 0.22);
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f7ead2';
      ctx.beginPath(); ctx.arc(0, 0, s * 0.14, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  kettleBroken: {
    id: 'kettleBroken', name: 'Broken Kettle', verb: 'Take',
    blurb: 'The brass kettle. Its side is split and the spout droops.',
    draw(ctx, x, y, s) {
      drawKettle(ctx, x, y, s, true);
    },
  },
  kettle: {
    id: 'kettle', name: 'Brass Kettle', verb: 'Take',
    blurb: 'The brass kettle, mended with the clock gear. Ready for water.',
    draw(ctx, x, y, s) {
      drawKettle(ctx, x, y, s, false);
    },
  },
  kettleFilled: {
    id: 'kettleFilled', name: 'Kettle of Water', verb: 'Take',
    blurb: 'The kettle, full of cold well water. It sloshes.',
    draw(ctx, x, y, s) {
      drawKettle(ctx, x, y, s, false);
      ctx.fillStyle = '#7fc4d6';
      ctx.beginPath(); ctx.arc(x, y - s * 0.42, s * 0.2, 0, Math.PI * 2); ctx.fill();
    },
  },
  moonmint: {
    id: 'moonmint', name: 'Moonmint', verb: 'Take',
    blurb: 'Moonmint. Its leaves glow faintly blue, like a small moon.',
    draw(ctx, x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = '#54703a';
      ctx.lineWidth = s * 0.1;
      ctx.beginPath(); ctx.moveTo(0, s * 0.5); ctx.quadraticCurveTo(0, 0, 0, -s * 0.3); ctx.stroke();
      ctx.fillStyle = '#9fd0e8';
      for (const [dx, dy, r] of [[-0.32, -0.1, 0.42], [0.3, -0.05, 0.4], [0, -0.42, 0.46]]) {
        ctx.beginPath();
        ctx.ellipse(dx * s, dy * s, r * s, r * s * 0.55, dx * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.arc(-s * 0.15, -s * 0.25, s * 0.07, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  smoker: {
    id: 'smoker', name: 'Bee Smoker', verb: 'Take',
    blurb: 'A tin bee smoker. A puff of smoke makes bees sleepy and polite.',
    draw(ctx, x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = '#9aa4a8';
      ctx.beginPath(); ctx.ellipse(0, s * 0.12, s * 0.34, s * 0.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6e7a7e';
      ctx.beginPath(); ctx.moveTo(-s * 0.2, -s * 0.2); ctx.lineTo(s * 0.2, -s * 0.2); ctx.lineTo(s * 0.34, -s * 0.55); ctx.lineTo(-s * 0.1, -s * 0.55); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#4a5458';
      ctx.lineWidth = s * 0.08;
      ctx.beginPath(); ctx.moveTo(s * 0.3, -s * 0.1); ctx.lineTo(s * 0.55, s * 0.25); ctx.stroke();
      ctx.restore();
    },
  },
  honey: {
    id: 'honey', name: 'Honey Jar', verb: 'Take',
    blurb: 'A jar of garden honey, still warm from the hive.',
    draw(ctx, x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.moveTo(-s * 0.32, -s * 0.2);
      ctx.quadraticCurveTo(-s * 0.42, s * 0.3, -s * 0.2, s * 0.45);
      ctx.lineTo(s * 0.2, s * 0.45);
      ctx.quadraticCurveTo(s * 0.42, s * 0.3, s * 0.32, -s * 0.2);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#c97e2e';
      ctx.fillRect(-s * 0.3, -s * 0.42, s * 0.6, s * 0.24);
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath(); ctx.ellipse(-s * 0.14, s * 0.1, s * 0.07, s * 0.18, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    },
  },
  tea: {
    id: 'tea', name: 'Dawnlight Tea', verb: 'Serve',
    blurb: 'A cup of Dawnlight Tea. It glows like the first minute of morning.',
    draw(ctx, x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = '#fff6e3';
      ctx.beginPath();
      ctx.moveTo(-s * 0.34, -s * 0.2);
      ctx.quadraticCurveTo(-s * 0.3, s * 0.35, 0, s * 0.4);
      ctx.quadraticCurveTo(s * 0.3, s * 0.35, s * 0.34, -s * 0.2);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#c9a227';
      ctx.lineWidth = s * 0.08;
      ctx.beginPath(); ctx.arc(s * 0.38, s * 0.05, s * 0.16, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.fillStyle = '#ffd977';
      ctx.beginPath(); ctx.ellipse(0, -s * 0.2, s * 0.3, s * 0.08, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 220, 130, 0.9)';
      ctx.lineWidth = s * 0.06;
      ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.3); ctx.quadraticCurveTo(-s * 0.18, -s * 0.5, -s * 0.06, -s * 0.58); ctx.stroke();
      ctx.restore();
    },
  },
};

function drawKettle(ctx, x, y, s, broken) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = broken ? '#a8873a' : '#c9a227';
  ctx.beginPath();
  ctx.moveTo(-s * 0.34, -s * 0.1);
  ctx.quadraticCurveTo(-s * 0.42, s * 0.3, -s * 0.1, s * 0.42);
  ctx.lineTo(s * 0.28, s * 0.42);
  ctx.quadraticCurveTo(s * 0.44, s * 0.2, s * 0.3, -s * 0.1);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = s * 0.08;
  ctx.beginPath(); ctx.moveTo(-s * 0.34, -s * 0.1); ctx.lineTo(-s * 0.58, -s * 0.42); ctx.stroke();
  ctx.beginPath(); ctx.arc(s * 0.36, s * 0.05, s * 0.18, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -s * 0.14, s * 0.2, Math.PI, 0); ctx.stroke();
  if (broken) {
    ctx.strokeStyle = '#3a2a1e';
    ctx.lineWidth = s * 0.07;
    ctx.beginPath(); ctx.moveTo(-s * 0.1, s * 0.05); ctx.lineTo(s * 0.05, s * 0.2); ctx.lineTo(-s * 0.02, s * 0.35); ctx.stroke();
  }
  ctx.restore();
}

/** The inventory strip: an ordered list of item ids, a selected one, and the model around them. */
export class Inventory {
  constructor() {
    this.items = [];
    this.selected = null;
  }
  has(id) { return this.items.includes(id); }
  add(id) {
    if (!this.has(id)) this.items.push(id);
  }
  remove(id) {
    this.items = this.items.filter((i) => i !== id);
    if (this.selected === id) this.selected = null;
  }
  /** Swap one item for another in place (the kettle mends, then fills). */
  replace(oldId, newId) {
    const at = this.items.indexOf(oldId);
    if (at === -1) { this.add(newId); return; }
    this.items[at] = newId;
    if (this.selected === oldId) this.selected = newId;
  }
  get count() { return this.items.length; }
}
