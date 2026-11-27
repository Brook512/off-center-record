/* Classic script shared by the local performance UI. The audition desk owns
   fresh(), settle(state, slot), defs and the per-slot payout table. */
window.ShowRules = (() => {
  'use strict';

  const targets = Object.freeze([18, 28, 37]);
  const turnsPerSide = 8;
  const devices = Object.freeze({
    delay: {name: '延迟踏板', slot: 'trigger', description: '上一转押空、本转押中时，热度 +2。'},
    cross: {name: '跨槽唱针', slot: 'trigger', description: '连续两转押中不同声道，后一次热度 +2。'},
    boost: {name: '过载前级', slot: 'amp', description: '触发位本转发动，且命中键押足 2 分，额外热度 +4。'},
    echo: {name: '采样回授器', slot: 'amp', description: '触发位发动时录入一份采样。下次押中回放，热度 +2；该家族已开共鸣则 +4。先回放再录入，押空保留，换面或卸下清空。'}
  });
  const has = (dict, key) => Object.prototype.hasOwnProperty.call(dict, key);
  const noStake = state => state.bets.every(amount => amount === 0);

  function create() {
    const state = fresh();
    state.mode = 'show';
    state.device = null;
    state.show = {phase: 'opening', side: 1, turn: 0, runTurns: 0, reason: '',
      trigger: null, amp: null, bonusFamily:null,bonusUsed:false,lastNatural:null,sample: false, lifetimeHeat: 0};
    return state;
  }

  function start(state, id) {
    if (state.show.phase !== 'opening' || !has(devices, id) || devices[id].slot !== 'trigger') return false;
    state.show.trigger = id;
    if (!state.ownedDev.includes(id)) state.ownedDev.push(id);
    state.show.phase = 'playing';
    return true;
  }

  function canEdit(state) {
    return ['opening', 'playing', 'intermission'].includes(state.show.phase) && noStake(state);
  }

  function canShop(state) {
    return canEdit(state) && (state.show.phase === 'intermission' || state.show.runTurns === 0);
  }

  function canSpin(state) {
    return state.show.phase==='playing' && (state.show.runTurns>0 ||
      (state.show.trigger && !state.gift && Object.values(counts(state.slots)).some(n=>n>=3)));
  }

  function buySymbol(state,id) {
    if (!canShop(state) || !has(defs,id) || state.owned.includes(id)) return false;
    const family=defs[id][1];
    if (state.gift && state.show.runTurns===0) state.gift--;
    else if (state.show.bonusFamily===family) state.show.bonusFamily=null;
    else if (state.show.phase==='intermission' && state.coupons>0){
      state.coupons--;
      if (state.show.side===2 && !state.show.bonusUsed){
        state.show.bonusUsed=true;
        if(Object.keys(defs).some(other=>other!==id && defs[other][1]===family && !state.owned.includes(other))){
          state.show.bonusFamily=family;
        }
      }
    }else return false;
    state.owned.push(id);
    return true;
  }
  function validTarget(state,id,index){
    return canEdit(state) && Number.isInteger(index) && index>=0 && index<state.slots.length &&
      has(defs,id) && !state.slots.includes(id);
  }
  function install(state,id,index) {
    if(!validTarget(state,id,index) || !state.owned.includes(id))return false;
    state.slots[index]=id;
    if(counts(state.slots).n<4)state.show.lastNatural=null;
    return true;
  }
  function buyAndInstall(state,id,index){
    if(!validTarget(state,id,index) || (!state.owned.includes(id) && !buySymbol(state,id)))return false;
    return install(state,id,index);
  }

  function equip(state, id) {
    if (!canEdit(state) || !has(devices, id)) return false;
    const slot = devices[id].slot;
    if (state.show[slot] === id) return false;
    if (!state.ownedDev.includes(id)) {
      if (state.show.phase !== 'intermission' || state.coupons < 1) return false;
      state.coupons--;
      state.ownedDev.push(id);
    }
    if (slot === 'amp') state.show.sample = false;
    state.show[slot] = id;
    return true;
  }

  function unequip(state, slot) {
    if (!canEdit(state) || !['trigger', 'amp'].includes(slot) || !state.show[slot]) return false;
    state.show[slot] = null;
    if (slot === 'amp') state.show.sample = false;
    return true;
  }

  function next(state) {
    const show = state.show;
    if (show.phase !== 'intermission') return false;
    state.wallet += 10;
    state.heat = 0;
    state.phrase = 0;
    state.nature = 0;
    state.round = 0;
    state.prevHit = null;
    state.prevSlot = null;
    state.last = null;
    show.turn = 0;
    show.side++;
    show.lastNatural=null;show.bonusFamily=null;
    show.sample = false;
    show.reason = '';
    show.phase = 'playing';
    return true;
  }

  function deviceEvents(show, previousHit, previousSlot, result) {
    const events = [];
    const event = (id, kind, heat, text) => events.push({id, slot: devices[id].slot, kind, heat, text});
    if (!result.hit) return events;
    const triggerFired = (show.trigger === 'delay' && previousHit === false) ||
      (show.trigger === 'cross' && previousHit === true && previousSlot !== result.slot);
    if (triggerFired) event(show.trigger, 'trigger', 2, devices[show.trigger].name + '发动，热度 +2');

    if (show.amp === 'boost' && triggerFired && result.stake >= 2) {
      event('boost', 'amplify', 4, '过载前级放大重押，热度 +4');
    }
    if (show.amp === 'echo') {
      if (show.sample) {
        const heat = result.level >= 3 ? 4 : 2;
        event('echo', 'playback', heat, '采样回授器回放，热度 +' + heat);
        show.sample = false;
      }
      if (triggerFired) {
        event('echo', 'record', 0, '采样回授器已录入，下次押中回放');
        show.sample = true;
      }
    }
    return events;
  }

  function advancePhase(state, result) {
    const show = state.show;
    result.rewardCoupons = 0;
    if (state.heat >= targets[show.side - 1]) {
      show.reason = '热度达标';
      if (show.side === targets.length) show.phase = 'won';
      else {
        show.phase = 'intermission';
        state.breaks++;
        state.coupons += 1;
        result.rewardCoupons = 1;
      }
    } else if (state.wallet === 0) {
      show.phase = 'lost';
      show.reason = '余额已用尽';
    } else if (show.turn >= turnsPerSide) {
      show.phase = 'lost';
      show.reason = '八转用尽，热度未达标';
    }
    result.phase = show.phase;
  }

  function resolve(state, slot) {
    const show = state.show;
    if (!canSpin(state) || !Number.isInteger(slot) || slot < 0 || slot >= state.slots.length) return null;
    if (!state.bets.every(bet => Number.isInteger(bet) && bet >= 0)) return null;
    const stake = state.bets.reduce((amount, bet) => amount + bet, 0);
    if (stake < 1 || stake > 3 || state.wallet < 0) return null;
    const previousHit = state.prevHit;
    const previousSlot = state.prevSlot;
    const heatBefore = state.heat;
    // The audition device resolver must stay dormant. It remains available
    // to the A/B desk, whose state does not use this wrapper.
    state.device = null;
    const result = settle(state, slot);
    result.previousNatural = show.lastNatural;
    if (result.hit){
      const natural=result.family==='n' && result.level>=4;
      if(natural && show.lastNatural && show.lastNatural!==result.id){
        result.famHeat+=3;
        result.famText+=' · 自然连奏 +3 热度';
        state.heat+=3;
      }
      show.lastNatural=natural ? result.id : null;
    }
    const events = deviceEvents(show, previousHit, previousSlot, result);
    result.triggerId = show.trigger;
    result.ampId = show.amp;
    result.deviceEvents = events;
    result.triggerHeat = events.reduce((n, e) => n + (e.slot === 'trigger' ? e.heat : 0), 0);
    result.ampHeat = events.reduce((n, e) => n + (e.slot === 'amp' ? e.heat : 0), 0);
    result.devHeat = result.triggerHeat + result.ampHeat;
    result.devText = events.length ? events.map(e => e.text).join('；') : '本转设备未触发';
    state.heat += result.devHeat;
    show.turn++;
    show.runTurns++;
    result.side = show.side;
    result.turn = show.turn;
    result.totalHeat = state.heat - heatBefore;
    show.lifetimeHeat += result.totalHeat;
    advancePhase(state, result);
    return result;
  }

  return Object.freeze({targets, turnsPerSide, devices, create, start, canEdit, canShop,
    canSpin, buySymbol, install, buyAndInstall, equip, unequip, next, resolve});
})();
