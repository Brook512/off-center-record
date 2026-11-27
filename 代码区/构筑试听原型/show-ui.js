(function () {
  'use strict';

  const sockets = { trigger: '触发位', amp: '增幅位' };
  const phases = {
    opening: '开演准备', playing: '正在演出', intermission: '换面间歇',
    won: '全场达标', lost: '演出结束'
  };
  const faces = ['A', 'B', 'C'];

  // One tiny equipment faceplate is shared by the live rack and its shop listing.
  const signals = {
    delay: 'M3 11h3V5h3v6h2V7h2v4h2V9h2v2h4',
    cross: 'M3 5h4l9 8h5M3 13h4l9-8h5',
    boost: 'M3 13h4v-3h4V7h4V4h5',
    echo: 'M3 10h3l2-6 3 9 2-5 2 3 2-2h4'
  };

  function icon(id) {
    return '<svg class="sr-icon" aria-hidden="true" viewBox="0 0 24 18">' +
      '<path d="' + signals[id] + '" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  }

  function button(action, label, id, disabled, primary) {
    return '<button type="button" class="sr-btn' + (primary ? ' sr-primary' : '') +
      '" data-show="' + action + '"' + (id ? ' data-id="' + id + '"' : '') +
      (disabled ? ' disabled' : '') + '>' + label + '</button>';
  }

  function bar(s, busy, rules) {
    const { phase, side, turn } = s.show;
    const target = rules.targets[side - 1];
    const remaining = Math.max(0, rules.turnsPerSide - turn);
    const done = phase === 'won' || phase === 'lost';
    const title = '<div class="sr-state"><span class="sr-side">SIDE ' + faces[side - 1] +
      '</span><strong>' + phases[phase] + '</strong></div>';
    const meter = '<div class="sr-target"><div class="sr-line"><span>本面热度目标</span><b>' +
      s.heat + '<small> / ' + target + '</small></b></div><progress value="' +
      Math.min(s.heat, target) + '" max="' + target + '" aria-label="本面达标进度"></progress></div>';
    const turns = '<div class="sr-turns"><span>本面剩余</span><b>' + remaining +
      '<small> / ' + rules.turnsPerSide + ' 转</small></b></div>';
    let action = '';
    if (phase === 'intermission') {
      action = '<div class="sr-bar-actions"><a class="sr-btn" href="#showDecision">查看换面选择</a>' +
        button('next', '进入 ' + faces[side] + ' 面 →', '', busy, true) + '</div>';
    } else if (done) {
      action = button('restart', '重新开演', '', busy, true);
    }
    const note = phase === 'opening' ? '先选一件免费起步设备' :
      phase === 'intermission' ? '当前余券 ' + s.coupons + ' 张 · 换面钱包 +10 分' :
      phase === 'lost' ? s.show.reason :
      phase === 'won' ? '三面演出全部完成' : '';
    return '<div class="sr-bar" data-phase="' + phase + '">' + title + meter + turns +
      (note || action ? '<div class="sr-status">' + (note ? '<span>' + note + '</span>' : '') + action + '</div>' : '') + '</div>';
  }

  function deviceStatus(s, id) {
    if (id === 'delay') return s.prevHit === false ? '待追回 · 下次押中发动' : '等待押空';
    if (id === 'cross') return s.prevHit === true ? '上次 ' + (s.prevSlot + 1) + ' 号 · 换道押中发动' : '等待首次押中';
    if (id === 'echo') return s.show.sample ? '已有采样 · 下次押中回放' : '等待触发位录入';
    if (id === 'boost') return '命中键押 2+ 分且触发位发动时放大';
    return '';
  }

  function rack(s, busy, rules) {
    const opening = s.show.phase === 'opening';
    const events = s.last ? s.last.deviceEvents || [] : [];
    const panels = Object.keys(sockets).map(function (slot) {
      const id = s.show[slot];
      const device = rules.devices[id];
      const fired = events.filter(event => event.id === id);
      const heat = fired.reduce((total, event) => total + event.heat, 0);
      const readiness = deviceStatus(s, id);
      const status = device ? '<span class="sr-signal">' +
        (heat ? '<em>本转 +' + heat + ' 热度</em>' : '') + readiness + '</span>' : '';
      const mark = device ? icon(id) : '<span aria-hidden="true" class="sr-empty-jack"></span>';
      const name = device ? device.name : '空槽';
      return '<div class="sr-socket' + (device ? ' sr-installed' : '') + (fired.length ? ' sr-live' : '') +
        '"><span class="sr-socket-icon">' + mark + '</span><div><small>' + sockets[slot] +
        '</small><b>' + name + '</b></div>' + status + '</div>';
    }).join('');
    const choose = opening ? '<div class="sr-opening"><strong>免费起步设备 · 二选一</strong><div>' +
      ['delay', 'cross'].map(function (id) {
        const d = rules.devices[id];
        return button('start', icon(id) + '<span><b>' + d.name + '</b><small>' +
          d.description + '</small></span>', id, busy, false);
      }).join('') + '</div></div>' : '';
    return '<div class="sr-rack"><span class="sr-rack-label">设备架</span>' + panels + '</div>' + choose +
      (s.show.phase === 'intermission' ? decision(s, busy, rules) : '');
  }

  const choices = new WeakMap();
  let shopState = null;
  let shopBusy = false;

  function picker(key, caption, entries, selected) {
    const options = entries.map(([value, name]) =>
      '<option value="' + value + '"' + (String(value) === String(selected) ? ' selected' : '') +
      '>' + name + '</option>').join('');
    return '<label class="sr-picker"><span>' + caption + '</span><select aria-label="' + caption + '" data-choice="' +
      key + '">' + options + '</select></label>';
  }

  function decision(s, busy, rules) {
    const data = window.vinylLab.rules;
    const symbols = data.defs;
    const totals = data.counts(s.slots);
    const recent = s.history.filter(turn => turn.side === s.show.side).slice(0, 6);
    const recentLabel = '本面最近 ' + recent.length + ' 转';
    const familyNames = { n: '自然', m: '音符', r: '摇滚' };
    const families = Object.keys(familyNames).filter(k =>
      Object.keys(symbols).some(id => symbols[id][1] === k && !s.slots.includes(id)) && totals[k] < 6
    ).sort((a, b) => totals[b] - totals[a]);
    let c = choices.get(s);
    if (!c || c.side !== s.show.side) {
      c = { side: s.show.side, previousSlots: s.slots.slice(), lastAmp: s.show.amp };
      choices.set(s, c);
    }
    const changedSlot = s.slots.findIndex((id, index) => id !== c.previousSlots[index]);
    if (changedSlot !== -1) {
      c.receipt = (changedSlot + 1) + ' 号已装入' + symbols[s.slots[changedSlot]][0] +
        '，' + symbols[c.previousSlots[changedSlot]][0] + '回到收藏。';
      c.previousSlots = s.slots.slice();
    } else if (c.lastAmp !== s.show.amp) {
      c.receipt = s.show.amp ? '增幅位已接入' + rules.devices[s.show.amp].name + '。' : '增幅位已卸下。';
    }
    c.lastAmp = s.show.amp;
    if (!families.includes(c.family)) c.family = families[0];
    const family = c.family;
    let track = '<p>六槽已满，本次可在完整唱片架调整。</p>';
    if (family) {
      const available = Object.keys(symbols).filter(id => symbols[id][1] === family && !s.slots.includes(id));
      const slotIds = s.slots.map((id, i) => symbols[id][1] !== family ? i : -1).filter(i => i !== -1);
      if (!available.includes(c.symbol)) c.symbol = available.find(id => !s.owned.includes(id)) || available[0];
      if (!slotIds.includes(+c.slot)) c.slot = slotIds[0];
      const index = +c.slot;
      const id = c.symbol;
      const old = s.slots[index];
      const oldFamily = symbols[old][1];
      const hits = recent.filter(turn => turn.hit && turn.family === family).length;
      const current = totals[family];
      const from = data.tier(totals[oldFamily]);
      const to = data.tier(totals[oldFamily] - 1);
      const owned = s.owned.includes(id);
      const cost = symbolPrice(s, id, family);
      const others = available.filter(v => v !== id && !s.owned.includes(v));
      let packNote = '';
      if (s.show.side === 2 && !s.show.bonusFamily && !s.show.bonusUsed && cost === 1) {
        packNote = others.length ? '用券后，本族还有 ' + others.length + ' 张可免费再选其一。' :
          '本族将全部收藏，没有额外同族片可领。';
      }
      const selects = picker('family', '家族', families.map(k => [k, familyNames[k] + ' · 当前 ' + totals[k] + ' 件']), family) +
        picker('symbol', '装入唱片', available.map(v => [v, symbols[v][0] + (s.owned.includes(v) ? '（已藏）' : '')]), id) +
        '<button type="button" class="sr-listen" data-show="listen" data-id="' + id +
        '" aria-label="试听' + symbols[id][0] + '的音色"' + (muted ? ' disabled' : '') + '>' +
        (muted ? '声音已关' : '♫ 试听' + symbols[id][0]) + '</button>' +
        picker('slot', '替换声道', slotIds.map(i => [i, (i + 1) + ' 号 · ' + symbols[s.slots[i]][0]]), index);
      const lost = familyNames[oldFamily] + ' ' + totals[oldFamily] + '→' + (totals[oldFamily] - 1) +
        (from !== to ? (to ? '，降为 ' + to + ' 件共鸣' : '，失去 ' + from + ' 件共鸣') :
          to ? '，仍是 ' + to + ' 件共鸣' : '，无共鸣');
      const disabled = busy || cost > s.coupons;
      const label = owned ? '免费装入' : cost === 0 ? '免费领片并装入' : '1 券 · 买片并装入';
      track = '<div class="sr-pickers">' + selects + '</div>' +
        '<p class="sr-sound-note">同族片各有图案和音色，共用同一套共鸣。装进同一声道，概率和倍率相同。</p>' +
        '<div class="sr-big">' + familyNames[family] + ' <strong>' + current + ' → ' + (current + 1) + '</strong></div>' +
        '<p class="sr-effect">' + familyBenefit(family, current, data.weights[index]) + '</p>' +
        (family === 'n' && current >= 3 ? '<p class="sr-example">例如先押中' +
          symbols[s.slots.find(v => symbols[v][1] === 'n')][0] + '，中途押空，再押中' + symbols[id][0] +
          '，这次连奏 +3 热度。再中同一张只返分，仍记着它。按键先后不影响连奏。</p>' : '') +
        '<p class="sr-evidence">' + recentLabel + ' · 实际押中' + familyNames[family] + ' ' + hits + ' 次</p>' +
        '<p class="sr-cost">' + (index + 1) + ' 号落点 ' + data.weights[index] + '/12 · ×' + data.mult[index] +
        '。' + symbols[old][0] + '回收藏。' + lost + '。' + packNote + '</p>' +
        '<button class="sr-commit" type="button" data-show="install-offer" data-id="' + id +
        '" data-slot="' + index + '"' + (disabled ? ' disabled' : '') + '>' + label + '</button>';
    }
    const amps = Object.entries(rules.devices).filter(([, d]) => d.slot === 'amp');
    const currentAmp = s.show.amp;
    if (!amps.some(([id]) => id === c.amp) || (c.amp === currentAmp && c.previousAmp !== currentAmp)) {
      c.amp = (amps.find(([id]) => id !== currentAmp) || amps[0])[0];
    }
    c.previousAmp = currentAmp;
    const amp = rules.devices[c.amp];
    const already = currentAmp === c.amp;
    const owned = s.ownedDev.includes(c.amp);
    const cost = owned ? 0 : 1;
    const trigger = rules.devices[s.show.trigger];
    const slotCost = currentAmp && !already ? '换下' + rules.devices[currentAmp].name + '，回到收藏。' :
      already ? '这台设备已在增幅位。' : '占用空增幅位。';
    const ampDescription = amp.description;
    const triggered = recent.filter(turn => turn.deviceEvents.some(event => event.kind === 'trigger'));
    const heavy = triggered.filter(turn => turn.stake >= 2).length;
    const ampPicker = '<div class="sr-amp-picks" role="group" aria-label="比较增幅设备">' +
      amps.map(([id, d]) => '<button type="button" data-amp-preview="' + id +
        '" aria-pressed="' + (c.amp === id) + '">' + icon(id) + '<span><strong>' +
        d.name + '</strong><small>' + (id === 'boost' ? '触发当转，单键重押' : '触发后，下次命中') +
        '</small></span></button>').join('') + '</div>';
    const equipment = ampPicker +
      '<div class="sr-big sr-amp-name">' + amp.name + '</div>' +
      '<p class="sr-effect">' + ampDescription + '</p><p class="sr-evidence">' + recentLabel +
      ' · 触发位发动 ' + triggered.length + ' 次' + (c.amp === 'boost' ?
        '，其中命中键押足 2 分 ' + heavy + ' 次' : '。已录的采样可由任意已押中的键回放，分押也能触发。') +
      '</p><p class="sr-cost">' + slotCost +
      (trigger ? '触发来自' + trigger.name + '。' : '触发位为空，须装入触发设备。') + '</p>' +
      '<button type="button" class="sr-commit" data-show="equip" data-id="' + c.amp + '"' +
      (already || cost > s.coupons || busy ? ' disabled' : '') + '>' +
      (already ? '已装入' : owned ? '免费装入' : '1 券 · 买设备并装入') + '</button>';
    const paths = '<div class="sr-paths"><article><h3>换一张家族片</h3>' +
      track + '</article><article><h3>接入第二格设备</h3>' + equipment + '</article></div>';
    const finishedPurchase = Boolean(c.receipt && !s.coupons && !s.show.bonusFamily);
    const activeFamilies = Object.keys(familyNames).filter(k => data.tier(totals[k]))
      .map(k => familyNames[k] + ' ' + totals[k] + ' 件').join('、') || '无家族共鸣';
    const fittedGear = [s.show.trigger, s.show.amp].filter(Boolean).map(id => rules.devices[id].name).join(' ＋ ') || '空架';
    const receipt = c.receipt ? '<div class="sr-receipt" role="status"><strong>已装好</strong> ' +
      c.receipt + '<div>当前唱盘 · ' + activeFamilies + '　｜　设备 · ' + fittedGear + '</div></div>' : '';
    return '<section class="sr-decision" id="showDecision" aria-label="换面构筑选择"><div class="sr-decision-head"><div>' +
      '<small>SIDE ' + faces[s.show.side - 1] + ' → ' + faces[s.show.side] + '</small><h2>' + faces[s.show.side] +
      ' 面准备</h2></div><dl><div><dt>下张目标</dt><dd>' + rules.targets[s.show.side] +
      ' <small>热度</small></dd></div><div><dt>钱包</dt><dd>' + s.wallet +
      ' <small>进场 +10</small></dd></div><div><dt>可用试片券</dt><dd>' + s.coupons +
      ' <small>张</small></dd></div></dl></div>' +
      '<p class="sr-reset-note">换面保留唱片和设备，热度、乐句和连奏从零开始。</p>' +
      receipt + (finishedPurchase ?
        '<details class="sr-more"' + (c.expanded ? ' open' : '') + '><summary>查看其他配置或免费换装</summary>' + paths + '</details>' : paths) +
      '<div class="sr-decision-tail"><span>' + (finishedPurchase ? '本次采购已完成，可以带着当前配置进入下一面。' : ticketNote(s)) +
      '</span>' + button('next', '继续演出 → ' + faces[s.show.side] + ' 面', '', busy, false) + '</div></section>';
  }

  function symbolPrice(s, id, family) {
    return s.owned.includes(id) || s.show.bonusFamily === family ? 0 : 1;
  }

  function ticketNote(s) {
    if (s.show.bonusFamily) {
      const family = { n: '自然', m: '音符', r: '摇滚' }[s.show.bonusFamily];
      return '本次间歇还有一张免费' + family + '片可选，进入下一面失效。';
    }
    if (s.show.side === 2 && s.show.bonusUsed) return '同族加选已结束；收藏的片可免费换装。';
    return s.show.side === 2 ? '本次首次用券买片，若同族尚有未藏片可再免费选一张。' :
      '买一张新片或一台新设备各用 1 券，也可留券进入下一面。';
  }

  function familyBenefit(family, count, weight) {
    const transitions = {
      n: ['每两次自然押中返 1 分。', '每次押中自然，钱包返 1 分。唱针先后停在两张不同且已押的自然片上，后一次再加 3 热度。押中其他家族会中断。'],
      m: ['每次押中音符得 2 段乐句。每满 3 段加 4 热度，余段保留。', '每次押中音符由 2 段变成 3 段（基础 1 ＋ 共鸣 2），当转一定奏满一乐句，在派彩热度之外再加 4 热度。'],
      r: ['摇滚键押足 2 分并命中，加 2 热度。', '摇滚键押足 2 分并命中，额外热度由 2 升至 4。']
    };
    if (count === 2 || count === 3) return transitions[family][count - 2];
    return '新增 ' + weight + '/12 的该家族落点权重；' + (count >= 4 ? '保留四件档效果。' : '满三件开启家族共鸣。');
  }

  function shop(s, busy, rules) {
    const edit = !busy && rules.canEdit(s);
    const buying = !busy && rules.canShop(s);
    const offers = Object.entries(rules.devices).map(function ([id, d]) {
      const loaded = s.show[d.slot];
      const installed = loaded === id;
      const owned = s.ownedDev.includes(id);
      const replaced = loaded && !installed ? rules.devices[loaded].name : '';
      const label = installed ? '卸下' : owned ? (replaced ? '替换装入' : '装入') : '1 券 · ' + (replaced ? '购买替换' : '购买装入');
      const disabled = installed || owned ? !edit : !buying || s.coupons < 1;
      return '<article class="sr-offer' + (installed ? ' sr-current' : '') + '"><div class="sr-offer-head">' +
        icon(id) + '<strong>' + d.name + '</strong><small>' + sockets[d.slot] + '</small></div>' +
        '<p>' + d.description + '</p><div class="sr-offer-foot"><span>' +
        (installed ? '已装入' : replaced ? '换下' + replaced : owned ? '已收藏' : '未收藏') + '</span>' +
        button(installed ? 'unequip' : 'equip', label, installed ? d.slot : id, disabled, false) + '</div></article>';
    }).join('');
    const phase = s.show.phase;
    const hint = phase === 'opening' ? '起步设备在上方免费二选一。' :
      phase === 'intermission' ? '换下的设备留在收藏，可免费装回。' :
      phase === 'playing' ? '间歇可采购。无押分时可更换已收藏设备。' : '';
    return '<section class="sr-shop"><div class="sr-shop-title"><h3>设备补给</h3><b>试片券 ' +
      s.coupons + '</b></div>' + (hint ? '<p class="sr-shop-hint">' + hint + '</p>' : '') +
      '<div class="sr-offers">' + offers + '</div></section>';
  }

  window.renderShowUI = function (s, busy) {
    shopState = s;
    shopBusy = busy;
    const rules = window.ShowRules;
    for (const [id, render] of [['showBar', bar], ['showRack', rack], ['gearShop', shop]]) {
      const mount = document.getElementById(id);
      if (!mount) continue;
      const html = s && s.show && rules ? render(s, busy, rules) : '';
      if (mount._renderedShow !== html) {
        mount.innerHTML = html;
        mount._renderedShow = html;
      }
    }
  };

  document.addEventListener('change', function (event) {
    const key = event.target.dataset.choice;
    if (!key || !shopState || shopState.show.phase !== 'intermission') return;
    choices.get(shopState)[key] = event.target.value;
    window.renderShowUI(shopState, shopBusy);
    const updated = document.querySelector('#showDecision [data-choice="' + key + '"]');
    if (updated) updated.focus({ preventScroll: true });
  });
  document.addEventListener('click', function (event) {
    if (event.target.closest('.sr-more > summary') && shopState) {
      choices.get(shopState).expanded = !event.target.closest('details').open;
    }
    const preview = event.target.closest('[data-amp-preview]');
    if (!preview || !shopState || shopState.show.phase !== 'intermission') return;
    const id = preview.dataset.ampPreview;
    choices.get(shopState).amp = id;
    window.renderShowUI(shopState, shopBusy);
    document.querySelector('[data-amp-preview="' + id + '"]').focus({preventScroll: true});
  });
})();
