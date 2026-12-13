// 지질 시대 짝 맞추기 — 카드판 그리기(진행자 화면·조 화면 공통)
import { KINDS, N, TOTAL, kindOf, cardInner, cardLabel } from './cards.js';

// 방 자료(room)에서 지금 판 위에 놓인 카드(열렸고 아직 아무 조도 가져가지 않은 카드)를 열린 차례대로 구합니다.
export function openCards(room) {
  const round = room?.state?.round || 0, deck = room?.deck, owned = room?.owned || {};
  const out = [];
  if (!deck) return out;
  for (let i = 0; i < round; i++) for (const kd of KINDS) {
    const id = deck[kd.key]?.[i];
    if (id !== undefined && owned['c' + id] == null) out.push({ id, round: i + 1 });
  }
  return out;
}

export class Board {
  // el: 판을 넣을 요소, opts.onPick(id), opts.onZoom(id), opts.big(진행자 화면)
  constructor(el, opts = {}) {
    this.el = el; this.opts = opts; this.cards = new Map();
    el.classList.add('board');
    if (opts.wide) el.classList.add('wide');   // 진행자 화면(TV): 특징·사진 카드를 두 줄로 놓아 한 화면에 더 많이
    this.cols = KINDS.map((kd, k) => {
      const c = document.createElement('div'); c.className = `col c${k}`;
      c.innerHTML = `<h3>${kd.ko}</h3><div class="empty">아직 없음</div><div class="stack"></div>`;
      el.append(c); return c;
    });
  }
  make(id) {
    const k = kindOf(id);
    const el = document.createElement(this.opts.onPick ? 'button' : 'div');
    if (this.opts.onPick) { el.type = 'button'; el.addEventListener('click', () => this.opts.onPick(id)); }
    el.className = `card k${k}`;
    el.setAttribute('aria-label', cardLabel(id));
    el.innerHTML = cardInner(id);
    if (k === 3) {
      const img = el.querySelector('img');
      const bad = () => el.classList.add('noimg');
      img.addEventListener('error', bad);
      if (img.complete && !img.naturalWidth) bad();
    }
    const w = document.createElement('div'); w.className = 'cw'; w.dataset.id = id; w.append(el); w.card = el;
    if ((k === 2 || k === 3) && this.opts.onZoom) {
      const z = document.createElement('button');
      z.type = 'button'; z.className = 'zoom'; z.textContent = '크게'; z.setAttribute('aria-label', '크게 보기');
      z.addEventListener('click', () => this.opts.onZoom(id));
      w.append(z);
    }
    const tag = document.createElement('span'); tag.className = 'newtag'; tag.textContent = 'NEW'; tag.hidden = true;
    w.append(tag);
    return w;
  }
  // list: openCards() 결과, latest: 가장 최근 회차, sel: 골라 둔 카드 번호 배열, canPick: 누를 수 있는지
  update(list, { latest = 0, sel = [], canPick = false } = {}) {
    const keep = new Set(list.map(c => c.id));
    for (const [id, el] of this.cards) if (!keep.has(id)) { el.remove(); this.cards.delete(id); }
    const selSet = new Set(sel);
    for (const { id, round } of list) {
      let el = this.cards.get(id);
      if (!el) { el = this.make(id); this.cards.set(id, el); }
      const col = this.cols[kindOf(id)].querySelector('.stack');
      col.append(el);                       // 열린 차례대로(이미 있으면 제자리 유지)
      const isNew = round === latest, c = el.card;
      c.classList.toggle('new', isNew);
      el.querySelector('.newtag').hidden = !isNew;
      c.classList.toggle('sel', selSet.has(id));
      if (c.tagName === 'BUTTON') { c.disabled = !canPick; c.setAttribute('aria-pressed', selSet.has(id)); }
    }
    this.cols.forEach(c => { c.querySelector('.empty').hidden = c.querySelectorAll('.cw').length > 0; });
  }
}

// 크게 보기 팝업
export function zoomDialog() {
  const d = document.createElement('dialog');
  d.className = 'ov'; d.setAttribute('aria-label', '카드 크게 보기');
  d.innerHTML = `<div class="box zoombox"><div class="zc"></div><div class="row"><button type="button" class="btn ghost x">닫기 ✕</button></div></div>`;
  document.body.append(d);
  const close = () => d.close();
  d.querySelector('.x').addEventListener('click', close);
  d.addEventListener('click', e => { if (e.target === d) close(); });
  d.addEventListener('cancel', e => { e.preventDefault(); close(); });
  return id => {
    const k = kindOf(id);
    d.querySelector('.zc').innerHTML = `<div class="card k${k}">${cardInner(id, true)}</div>`;
    const img = d.querySelector('img');
    if (img) { const bad = () => img.parentElement.classList.add('noimg'); img.addEventListener('error', bad); if (img.complete && !img.naturalWidth) bad(); }
    d.showModal(); d.querySelector('.x').focus();
  };
}
export { N, TOTAL };

// 조 목록(번호 차례로 고정)과 조 색: 진행자 화면과 조 화면에서 같은 색으로 보입니다.
export const TEAM_COLORS = ['#e8590c', '#2f9e44', '#1c7ed6', '#ae3ec9', '#f08c00', '#0c8599', '#c2255c', '#5f3dc4', '#66a80f', '#1864ab', '#a61e4d', '#495057'];
// 12조까지는 정해 둔 색, 그 뒤는 색상환을 황금각(137.5°)씩 돌려 서로 다른 색을 만듦
export const teamColor = i => i < TEAM_COLORS.length ? TEAM_COLORS[i] : `hsl(${Math.round((i * 137.5) % 360)},62%,40%)`;
export function teamList(room) {
  const t = room?.teams || {};
  return Object.keys(t).filter(u => t[u]?.name).sort((a, b) => (t[a].joined || 0) - (t[b].joined || 0) || (a < b ? -1 : 1))
    .map((u, i) => ({ uid: u, ...t[u], color: teamColor(i) }));
}
export const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
