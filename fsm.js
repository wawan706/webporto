const fsmViews = new WeakMap();
const fsmContainerOwners = new WeakMap();
const fsmRuntime = new WeakMap();
let fsmMarkerSequence = 0;

/* Escape label SVG, misalnya escapeFsmText(state.label). */
const escapeFsmText = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
})[char]);

/* Periksa definisi state dan transisi, misalnya validateFsm(machine). */
const validateFsm = (machine) => {
  if (!machine || typeof machine !== 'object') throw new TypeError('Definisi FSM harus berupa objek.');
  if (!Array.isArray(machine.states) || machine.states.length === 0) throw new TypeError('FSM harus memiliki minimal satu state.');
  if (!Array.isArray(machine.transitions)) throw new TypeError('FSM harus memiliki array transitions.');

  const states = new Map();
  machine.states.forEach((state) => {
    if (!state || typeof state.id !== 'string' || !state.id.trim()) throw new TypeError('Setiap state harus memiliki id berupa teks.');
    if (states.has(state.id)) throw new Error(`ID state ganda: ${state.id}`);
    if (typeof state.label !== 'string') throw new TypeError(`Label state "${state.id}" harus berupa teks.`);
    if (!Number.isFinite(state.x) || !Number.isFinite(state.y)) throw new TypeError(`Koordinat state "${state.id}" harus berupa angka.`);
    states.set(state.id, state);
  });

  if (!states.has(machine.start)) throw new Error(`State awal tidak ditemukan: ${machine.start}`);

  const finals = machine.finals === undefined ? [] : machine.finals;
  if (!Array.isArray(finals)) throw new TypeError('machine.finals harus berupa array state ID.');
  finals.forEach((id) => {
    if (!states.has(id)) throw new Error(`State akhir tidak ditemukan: ${id}`);
  });

  const events = new Set();
  machine.transitions.forEach((transition) => {
    if (!transition || !states.has(transition.from) || !states.has(transition.to)) {
      throw new Error('Setiap transisi harus merujuk state asal dan tujuan yang terdaftar.');
    }
    if (typeof transition.label !== 'string' || !transition.label.trim()) {
      throw new TypeError('Label transisi harus berupa teks yang tidak kosong.');
    }
    const key = `${transition.from}\u0000${transition.label}`;
    if (events.has(key)) throw new Error(`Transisi tidak deterministik dari "${transition.from}" untuk event "${transition.label}".`);
    events.add(key);
    if (transition.from !== transition.to) {
      const source = states.get(transition.from);
      const target = states.get(transition.to);
      if (source.x === target.x && source.y === target.y) {
        throw new Error(`State "${transition.from}" dan "${transition.to}" tidak boleh bertumpuk.`);
      }
    }
  });

  return { states, finals };
};

/* Perbarui sorotan semua diagram untuk mesin, misalnya updateFsmViews(machine, 'q1', 2). */
const updateFsmViews = (machine, current, activeTransition) => {
  fsmRuntime.set(machine, { current, activeTransition });
  const views = fsmViews.get(machine);
  if (!views) return;

  views.forEach((container) => {
    container.querySelectorAll('[data-state]').forEach((group) => {
      const active = group.getAttribute('data-state') === current;
      group.classList.toggle('on', active);
      const circle = group.querySelector('.st');
      if (circle) circle.classList.toggle('on', active);
    });
    container.querySelectorAll('[data-transition]').forEach((group) => {
      group.classList.toggle('on', Number(group.getAttribute('data-transition')) === activeTransition);
    });
  });
};

/* Gambar FSM dari koordinat manual, misalnya renderFsm('demo-fsm', machine). */
function renderFsm(containerId, machine) {
  if (typeof containerId !== 'string' || !containerId.trim()) throw new TypeError('containerId harus berupa ID elemen.');
  const container = document.getElementById(containerId);
  if (!container) throw new Error(`Elemen FSM tidak ditemukan: #${containerId}`);
  const { states, finals } = validateFsm(machine);
  const padding = 76;
  const radius = 26;
  const xValues = machine.states.map((state) => state.x);
  const yValues = machine.states.map((state) => state.y);
  const minX = Math.min(...xValues) - padding;
  const minY = Math.min(...yValues) - padding;
  const width = Math.max(...xValues) - Math.min(...xValues) + padding * 2;
  const height = Math.max(...yValues) - Math.min(...yValues) + padding * 2;
  const markerId = `fsm-arrow-${++fsmMarkerSequence}`;
  const transitionMarkup = machine.transitions.map((transition, index) => {
    const from = states.get(transition.from);
    const to = states.get(transition.to);
    const label = escapeFsmText(transition.label);

    if (transition.from === transition.to) {
      const loopIndex = machine.transitions.slice(0, index)
        .filter((item) => item.from === transition.from && item.to === transition.to).length;
      const lift = radius + 38 + loopIndex * 18;
      const startX = from.x + radius * .68;
      const startY = from.y - radius * .72;
      const endX = from.x - radius * .68;
      const endY = from.y - radius * .72;
      const controlX = radius + 24 + loopIndex * 18;
      const path = `M${startX} ${startY} C${from.x + controlX} ${from.y - lift - 28}, ${from.x - controlX} ${from.y - lift - 28}, ${endX} ${endY}`;
      return `<g class="fsm-transition" data-transition="${index}"><path class="line" d="${path}" marker-end="url(#${markerId})"/><text x="${from.x}" y="${from.y - lift}">${label}</text></g>`;
    }

    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.hypot(dx, dy);
    const ux = dx / distance;
    const uy = dy / distance;
    const startX = from.x + ux * radius;
    const startY = from.y + uy * radius;
    const endX = to.x - ux * radius;
    const endY = to.y - uy * radius;
    const reverse = machine.transitions.some((item) => item.from === transition.to && item.to === transition.from);
    const siblings = machine.transitions.filter((item) => item.from === transition.from && item.to === transition.to);
    const siblingIndex = siblings.indexOf(transition);
    const laneOffset = (siblingIndex - (siblings.length - 1) / 2) * 40;
    const hasCurve = Number.isFinite(transition.curve);
    const curveOffset = hasCurve ? transition.curve : (reverse ? 34 : 0) + laneOffset;
    const curved = reverse || siblings.length > 1 || hasCurve;
    let path;
    let labelX;
    let labelY;

    if (curved) {
      const normalX = -uy;
      const normalY = ux;
      const controlX = (startX + endX) / 2 + normalX * curveOffset;
      const controlY = (startY + endY) / 2 + normalY * curveOffset;
      path = `M${startX} ${startY} Q${controlX} ${controlY} ${endX} ${endY}`;
      labelX = (startX + 2 * controlX + endX) / 4;
      labelY = (startY + 2 * controlY + endY) / 4 - 7;
    } else {
      path = `M${startX} ${startY} L${endX} ${endY}`;
      labelX = (startX + endX) / 2;
      labelY = (startY + endY) / 2 - 8;
    }

    return `<g class="fsm-transition" data-transition="${index}"><path class="line" d="${path}" marker-end="url(#${markerId})"/><text x="${labelX}" y="${labelY}" text-anchor="middle">${label}</text></g>`;
  }).join('');

  const startState = states.get(machine.start);
  const startArrow = `<path class="line" d="M${startState.x - radius - 38} ${startState.y} L${startState.x - radius} ${startState.y}" marker-end="url(#${markerId})"/>`;
  const stateMarkup = machine.states.map((state) => {
    const id = escapeFsmText(state.id);
    const label = escapeFsmText(state.label);
    const active = state.id === (fsmRuntime.get(machine) || {}).current;
    const finalRing = finals.includes(state.id)
      ? `<circle class="line" cx="${state.x}" cy="${state.y}" r="${radius - 6}"/>`
      : '';
    return `<g class="fsm-state${active ? ' on' : ''}" data-state="${id}"><circle class="box st${active ? ' on' : ''}" cx="${state.x}" cy="${state.y}" r="${radius}"/>${finalRing}<text x="${state.x}" y="${state.y + 5}" text-anchor="middle">${id}</text><text x="${state.x}" y="${state.y + radius + 19}" text-anchor="middle">${label}</text></g>`;
  }).join('');

  container.innerHTML = `<figure class="fig fsm-figure"><svg class="fsm-diagram" viewBox="${minX} ${minY} ${width} ${height}" role="img" aria-label="Diagram mesin state"><defs><marker id="${markerId}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--muted)"/></marker></defs>${startArrow}${transitionMarkup}${stateMarkup}</svg></figure>`;

  const previous = fsmContainerOwners.get(container);
  if (previous) {
    const previousViews = fsmViews.get(previous);
    if (previousViews) previousViews.delete(container);
  }
  fsmContainerOwners.set(container, machine);
  if (!fsmViews.has(machine)) fsmViews.set(machine, new Set());
  fsmViews.get(machine).add(container);
  const runtime = fsmRuntime.get(machine) || { current: machine.start, activeTransition: null };
  updateFsmViews(machine, runtime.current, runtime.activeTransition);
  return container;
}

/* Buat kendali FSM, misalnya const runner = createFsmRunner(machine, { onChange }); runner.fire('koin'). */
function createFsmRunner(machine, options = {}) {
  validateFsm(machine);
  if (!options || typeof options !== 'object') throw new TypeError('Opsi runner harus berupa objek.');
  const onChange = options.onChange;
  if (onChange !== undefined && typeof onChange !== 'function') throw new TypeError('onChange harus berupa fungsi.');

  let current = machine.start;
  let activeTransition = null;
  const history = [];
  updateFsmViews(machine, current, activeTransition);

  /* Beri tahu pemakai runner, misalnya notify({ ok, from, to, event }). */
  const notify = (change) => {
    if (onChange) {
      onChange({
        ...change,
        current,
        history: history.map((step) => ({ ...step })),
      });
    }
  };

  return {
    /* Jalankan satu event, misalnya runner.fire('koin'). */
    fire(event) {
      if (typeof event !== 'string') throw new TypeError('Event FSM harus berupa teks.');
      const from = current;
      const index = machine.transitions.findIndex((transition) =>
        transition.from === current && transition.label === event);
      const transition = index < 0 ? null : machine.transitions[index];
      const to = transition ? transition.to : from;

      if (transition) {
        current = to;
        activeTransition = index;
        history.push({ event, from, to });
      } else {
        activeTransition = null;
      }

      updateFsmViews(machine, current, activeTransition);
      const result = { ok: Boolean(transition), from, to };
      notify({ ...result, event });
      return result;
    },
    /* Kembali ke state awal, misalnya runner.reset(). */
    reset() {
      const from = current;
      current = machine.start;
      activeTransition = null;
      history.length = 0;
      updateFsmViews(machine, current, activeTransition);
      notify({ ok: true, from, to: current, event: null });
      return current;
    },
    /* Baca state aktif, misalnya const state = runner.current. */
    get current() {
      return current;
    },
    /* Baca salinan riwayat, misalnya const steps = runner.history. */
    get history() {
      return history.map((step) => ({ ...step }));
    },
  };
}