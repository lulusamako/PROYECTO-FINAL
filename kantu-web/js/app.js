// ============================================================
// KANTU — Lógica principal de la aplicación
// HTML + CSS + JavaScript puro, sin dependencias
// ============================================================

const App = (() => {

  // ── Estado ────────────────────────────────────────────────
  let state = {
    pictograms:   [...DEFAULT_PICTOGRAMS],
    boardItems:   [],
    savedBoards:  [],
    activeCategory: 'all',
    searchQuery:  '',
    config: {
      voiceSpeed: 1.0,
      voiceLang:  'es-BO',
      adminPin:   '1234',
    },
    adminUnlocked: false,
    isPlaying:    false,
    pinBuffer:    '',
    newPicImageDataUrl: '',
    newPicCategory: 'custom',
  };

  // ── Persistencia (localStorage) ───────────────────────────
  function save() {
    const toSave = {
      customPics:  state.pictograms.filter(p => p.custom),
      savedBoards: state.savedBoards,
      config:      state.config,
    };
    localStorage.setItem('kantu-data', JSON.stringify(toSave));
  }

  function load() {
    try {
      const raw = localStorage.getItem('kantu-data');
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.customPics)  state.pictograms = [...DEFAULT_PICTOGRAMS, ...data.customPics];
      if (data.savedBoards) state.savedBoards = data.savedBoards;
      if (data.config)      state.config = { ...state.config, ...data.config };
    } catch(e) {}
  }

  // ── Utilidades DOM ────────────────────────────────────────
  const $ = id => document.getElementById(id);
  function show(el) { if(el) el.hidden = false; }
  function hide(el) { if(el) el.hidden = true;  }

  let toastTimer;
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
  }

  // ── SPLASH ────────────────────────────────────────────────
  function initSplash() {
    setTimeout(() => $('kantu-img').classList.add('show'), 100);
    setTimeout(() => $('splash-bubble').classList.add('show'), 500);
    setTimeout(() => $('splash-name').classList.add('show'), 900);
    setTimeout(() => {
      $('screen-splash').classList.remove('active');
      $('screen-app').classList.add('active');
      initApp();
    }, 2800);
  }

  // ── INICIO DE LA APP ──────────────────────────────────────
  function initApp() {
    renderCategories();
    renderGrid();
    renderSpeedButtons();
    renderSavedBoards();
    renderCustomPics();
  }

  // ── CATEGORÍAS ────────────────────────────────────────────
  function renderCategories() {
    const counts = {};
    state.pictograms.forEach(p => counts[p.category] = (counts[p.category]||0)+1);

    const container = $('cat-filter');
    container.innerHTML = CATEGORIES
      .filter(c => c.id === 'all' || (counts[c.id]||0) > 0)
      .map(c => {
        const n = c.id === 'all' ? state.pictograms.length : (counts[c.id]||0);
        return `<button
          class="cat-chip ${state.activeCategory === c.id ? 'active' : ''}"
          onclick="App.setCategory('${c.id}')"
          role="tab"
          aria-selected="${state.activeCategory === c.id}"
        >${c.emoji} ${c.label}</button>`;
      }).join('');
  }

  function setCategory(id) {
    state.activeCategory = id;
    renderCategories();
    renderGrid();
  }

  // ── BUSCADOR ──────────────────────────────────────────────
  function filterPics() {
    const val = $('search-input').value;
    state.searchQuery = val;
    val ? show($('search-clear')) : hide($('search-clear'));
    renderGrid();
  }

  function clearSearch() {
    $('search-input').value = '';
    state.searchQuery = '';
    hide($('search-clear'));
    renderGrid();
  }

  // ── GRID DE PICTOGRAMAS ───────────────────────────────────
  function getFiltered() {
    let pics = [...state.pictograms];
    if (state.activeCategory !== 'all') {
      pics = pics.filter(p => p.category === state.activeCategory);
    }
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase();
      pics = pics.filter(p => p.label.toLowerCase().includes(q));
    }
    return pics.sort((a,b) => (a.order||99)-(b.order||99));
  }

  function renderGrid() {
    const pics = getFiltered();
    const grid = $('pic-grid');
    const empty = $('empty-state');

    if (pics.length === 0) {
      grid.innerHTML = '';
      show(empty);
      return;
    }
    hide(empty);

    grid.innerHTML = pics.map(p => `
      <button
        class="pic-card"
        onclick="App.picTap('${p.id}')"
        role="listitem"
        aria-label="${p.label}"
      >
        <img
          src="${p.image}"
          alt="${p.label}"
          loading="lazy"
          onerror="this.style.display='none';this.nextSibling.style.display='flex'"
        />
        <div style="display:none;width:72px;height:72px;align-items:center;justify-content:center;font-size:32px">🖼️</div>
        <div class="pic-label">${p.label}</div>
      </button>
    `).join('');
  }

  // ── TAP EN PICTOGRAMA ─────────────────────────────────────
  function picTap(id) {
    const pic = state.pictograms.find(p => p.id === id);
    if (!pic) return;

    // Animación flash
    const cards = document.querySelectorAll('.pic-card');
    cards.forEach(c => {
      if (c.getAttribute('aria-label') === pic.label) {
        c.classList.add('flash');
        setTimeout(() => c.classList.remove('flash'), 350);
      }
    });

    // Añadir a pizarra
    addToBoard(pic);

    // Reproducir audio
    speak(pic.tts || pic.label);
  }

  // ── PIZARRA ───────────────────────────────────────────────
  function addToBoard(pic) {
    state.boardItems.push({
      uid: Date.now() + Math.random(),
      id: pic.id, label: pic.label, image: pic.image,
    });
    renderBoard();
  }

  function renderBoard() {
    const empty    = $('board-empty');
    const strip    = $('board-strip');
    const controls = $('board-controls');
    const badge    = $('board-badge');

    if (state.boardItems.length === 0) {
      show(empty); strip.innerHTML = ''; hide(controls); hide(badge);
      return;
    }
    hide(empty);
    show(controls);
    badge.textContent = state.boardItems.length;
    show(badge);

    strip.innerHTML = state.boardItems.map((item, i) => `
      <div class="board-item">
        <span class="order-num">${i+1}</span>
        <img src="${item.image}" alt="${item.label}"
          onerror="this.style.display='none'" />
        <span class="item-label">${item.label}</span>
        <button class="item-remove" onclick="App.removeFromBoard(${item.uid})" aria-label="Quitar ${item.label}">×</button>
      </div>
    `).join('');

    // Auto-scroll al final
    setTimeout(() => strip.scrollLeft = strip.scrollWidth, 50);
  }

  function removeFromBoard(uid) {
    state.boardItems = state.boardItems.filter(i => i.uid !== uid);
    renderBoard();
  }

  function clearBoard() {
    if (state.boardItems.length === 0) return;
    if (!confirm('¿Deseas borrar todos los pictogramas de la pizarra?')) return;
    state.boardItems = [];
    renderBoard();
  }

  function toggleBoard() {
    const wrap = $('board-wrap');
    wrap.style.display = wrap.style.display === 'none' ? '' : 'none';
  }

  // ── AUDIO / TTS ───────────────────────────────────────────
  function speak(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang  = state.config.voiceLang;
    utt.rate  = state.config.voiceSpeed;
    window.speechSynthesis.speak(utt);
  }

  function playSentence() {
    if (state.boardItems.length === 0) return;
    const btn   = $('play-btn');
    const label = $('play-label');
    const icon  = $('play-icon');

    if (state.isPlaying) {
      window.speechSynthesis && window.speechSynthesis.cancel();
      state.isPlaying = false;
      btn.classList.remove('playing');
      icon.textContent  = '🔊';
      label.textContent = 'Reproducir frase';
      return;
    }

    state.isPlaying = true;
    btn.classList.add('playing');
    icon.textContent  = '⏹';
    label.textContent = 'Detener';

    const sentence = state.boardItems.map(i => i.label).join(', ');
    if (window.speechSynthesis) {
      const utt = new SpeechSynthesisUtterance(sentence);
      utt.lang = state.config.voiceLang;
      utt.rate = state.config.voiceSpeed;
      utt.onend = utt.onerror = () => {
        state.isPlaying = false;
        btn.classList.remove('playing');
        icon.textContent  = '🔊';
        label.textContent = 'Reproducir frase';
      };
      window.speechSynthesis.speak(utt);
    } else {
      setTimeout(() => {
        state.isPlaying = false;
        btn.classList.remove('playing');
        icon.textContent  = '🔊';
        label.textContent = 'Reproducir frase';
      }, 2000);
    }
  }

  // ── TABLEROS GUARDADOS ────────────────────────────────────
  function promptSaveBoard() {
    if (state.boardItems.length === 0) { toast('La pizarra está vacía'); return; }
    show($('save-board-modal'));
    $('board-name-input').value = '';
    $('board-name-input').focus();
  }

  function saveBoard() {
    const name = $('board-name-input').value.trim()
      || `Tablero ${state.savedBoards.length + 1}`;
    state.savedBoards.unshift({
      id: Date.now().toString(),
      name,
      items: [...state.boardItems],
      date: new Date().toLocaleDateString('es-BO', { day:'2-digit', month:'short', year:'numeric' }),
    });
    save();
    closeModal('save-board-modal');
    renderSavedBoards();
    toast(`✅ "${name}" guardado`);
  }

  function renderSavedBoards() {
    const list  = $('saved-boards-list');
    const empty = $('saved-empty');
    if (state.savedBoards.length === 0) {
      list.innerHTML = ''; show(empty); return;
    }
    hide(empty);
    list.innerHTML = state.savedBoards.map(b => `
      <div class="saved-card">
        <div class="saved-card-main" onclick="App.loadBoard('${b.id}')">
          <div class="saved-card-icon">📋</div>
          <div class="saved-card-info">
            <div class="saved-card-name">${b.name}</div>
            <div class="saved-card-meta">${b.items.length} pictogramas · ${b.date}</div>
            <div class="saved-card-preview">${b.items.map(i=>i.label).join(' · ')}</div>
          </div>
          <span style="font-size:22px;color:#59C8B9">▶</span>
        </div>
        <button class="saved-card-del" onclick="App.deleteBoard('${b.id}')" aria-label="Eliminar tablero">🗑</button>
      </div>
    `).join('');
  }

  function loadBoard(id) {
    const board = state.savedBoards.find(b => b.id === id);
    if (!board) return;
    if (!confirm(`¿Cargar "${board.name}"? Reemplazará la pizarra actual.`)) return;
    state.boardItems = board.items.map(i => ({...i, uid: Date.now()+Math.random()}));
    renderBoard();
    switchTab('pictogramas', document.querySelector('[data-tab="pictogramas"]'));
    toast(`Tablero "${board.name}" cargado`);
  }

  function deleteBoard(id) {
    const board = state.savedBoards.find(b => b.id === id);
    if (!board || !confirm(`¿Eliminar "${board.name}"?`)) return;
    state.savedBoards = state.savedBoards.filter(b => b.id !== id);
    save();
    renderSavedBoards();
  }

  // ── NAVEGACIÓN ────────────────────────────────────────────
  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    $('tab-' + tabId).classList.add('active');
    if (btn) btn.classList.add('active');

    if (tabId === 'tableros') renderSavedBoards();
    if (tabId === 'ajustes' && !state.adminUnlocked) {
      hide($('admin-panel')); show($('pin-gate'));
    }
  }

  // ── PIN ────────────────────────────────────────────────────
  function renderDots() {
    for (let i = 0; i < 4; i++) {
      const d = $(`dot-${i}`);
      d.classList.toggle('filled', i < state.pinBuffer.length);
      d.classList.remove('error');
    }
  }

  function pinDigit(d) {
    if (state.pinBuffer.length >= 4) return;
    state.pinBuffer += d;
    renderDots();
    if (state.pinBuffer.length === 4) {
      setTimeout(() => {
        if (state.pinBuffer === state.config.adminPin) {
          state.adminUnlocked = true;
          state.pinBuffer = '';
          renderDots();
          hide($('pin-error'));
          hide($('pin-gate'));
          show($('admin-panel'));
        } else {
          for (let i = 0; i < 4; i++) $(`dot-${i}`).classList.add('error');
          show($('pin-error'));
          setTimeout(() => {
            state.pinBuffer = '';
            renderDots();
            hide($('pin-error'));
          }, 1000);
        }
      }, 300);
    }
  }

  function pinDelete() {
    state.pinBuffer = state.pinBuffer.slice(0,-1);
    renderDots();
  }

  function lockAdmin() {
    state.adminUnlocked = false;
    state.pinBuffer = '';
    renderDots();
    hide($('admin-panel'));
    show($('pin-gate'));
  }

  function changePin() {
    const np = $('new-pin').value.trim();
    const cp = $('confirm-pin').value.trim();
    if (!/^\d{4}$/.test(np)) { alert('El PIN debe ser exactamente 4 dígitos.'); return; }
    if (np !== cp) { alert('Los PINs no coinciden.'); return; }
    state.config.adminPin = np;
    save();
    $('new-pin').value = ''; $('confirm-pin').value = '';
    toast('✅ PIN cambiado correctamente');
  }

  // ── VELOCIDAD DE VOZ ──────────────────────────────────────
  function renderSpeedButtons() {
    const speeds = [0.5, 0.75, 1.0, 1.25, 1.5];
    $('speed-btns').innerHTML = speeds.map(s => `
      <button class="speed-btn ${state.config.voiceSpeed === s ? 'active' : ''}"
        onclick="App.setSpeed(${s})">${s}x</button>
    `).join('');
  }

  function setSpeed(s) {
    state.config.voiceSpeed = s;
    save();
    renderSpeedButtons();
    speak('Velocidad de voz actualizada');
  }

  // ── PICTOGRAMAS PERSONALIZADOS ────────────────────────────
  function showAddPicModal() {
    state.newPicImageDataUrl = '';
    state.newPicCategory = 'custom';
    $('new-label').value = '';
    $('new-tts').value = '';
    $('img-preview').hidden = true;
    $('img-preview').src = '';
    show($('img-placeholder'));

    // Renderizar selector de categoría
    $('cat-picker').innerHTML = CATEGORIES
      .filter(c => c.id !== 'all')
      .map(c => `<button class="cat-pick-chip ${c.id === 'custom' ? 'active' : ''}"
        onclick="App.selectPicCat('${c.id}', this)">${c.emoji} ${c.label}</button>`)
      .join('');

    show($('add-pic-modal'));
  }

  function selectPicCat(id, btn) {
    state.newPicCategory = id;
    document.querySelectorAll('.cat-pick-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  function previewImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      state.newPicImageDataUrl = e.target.result;
      const img = $('img-preview');
      img.src = e.target.result;
      img.hidden = false;
      hide($('img-placeholder'));
    };
    reader.readAsDataURL(file);
  }

  function addCustomPic() {
    const label = $('new-label').value.trim();
    if (!label) { alert('Por favor ingresa un nombre.'); return; }
    if (!state.newPicImageDataUrl) { alert('Por favor selecciona una imagen.'); return; }

    const newPic = {
      id:       'custom_' + Date.now(),
      label,
      image:    state.newPicImageDataUrl,
      tts:      $('new-tts').value.trim() || label,
      category: state.newPicCategory,
      order:    999,
      custom:   true,
    };
    state.pictograms.push(newPic);
    save();
    closeModal('add-pic-modal');
    renderGrid();
    renderCategories();
    renderCustomPics();
    toast(`✅ "${label}" añadido`);
  }

  function renderCustomPics() {
    const custom = state.pictograms.filter(p => p.custom);
    const list   = $('custom-pics-list');
    if (!list) return;
    list.innerHTML = custom.length === 0
      ? '<p style="font-size:13px;color:#99A1AF;text-align:center;padding:12px">Sin pictogramas personalizados aún</p>'
      : custom.map(p => `
        <div class="custom-pic-row">
          <img src="${p.image}" alt="${p.label}" />
          <div class="custom-pic-info">
            <div class="custom-pic-name">${p.label}</div>
            <div class="custom-pic-cat">${CATEGORIES.find(c=>c.id===p.category)?.label||p.category}</div>
          </div>
          <button class="del-btn" onclick="App.deleteCustomPic('${p.id}')" aria-label="Eliminar ${p.label}">🗑</button>
        </div>`).join('');
  }

  function deleteCustomPic(id) {
    const pic = state.pictograms.find(p => p.id === id);
    if (!pic || !confirm(`¿Eliminar "${pic.label}"?`)) return;
    state.pictograms = state.pictograms.filter(p => p.id !== id);
    save();
    renderGrid();
    renderCategories();
    renderCustomPics();
  }

  // ── MODALES ───────────────────────────────────────────────
  function closeModal(id) { hide($(id)); }

  // ── INIT ──────────────────────────────────────────────────
  function init() {
    load();
    initSplash();
  }

  // API pública
  return {
    init,
    setCategory, filterPics, clearSearch,
    picTap, removeFromBoard, clearBoard, toggleBoard,
    playSentence, promptSaveBoard, saveBoard, loadBoard, deleteBoard,
    switchTab,
    pinDigit, pinDelete, lockAdmin, changePin,
    setSpeed,
    showAddPicModal, selectPicCat, previewImage, addCustomPic, deleteCustomPic,
    closeModal,
  };
})();

// Arrancar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => App.init());
