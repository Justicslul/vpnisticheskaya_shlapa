(() => {
  const key = 'network-lab-appearance-v2';
  const defaults = {
    theme: 'graphite',
    darkWall: 'graphite-purple-sunset.webp',
    lightWall: 'lavender-light-coast.webp',
    uploads: {},
    opacity: 65,
    dimGraphite: 38,
    dimLavender: 0,
    cardOpacity: 90,
    navOpacity: 95,
    position: 'center',
    enabled: true,
    accent: '#a78bfa'
  };

  let state = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    state = { ...state, ...saved, uploads: { ...defaults.uploads, ...(saved.uploads || {}) } };
    if (saved.upload && !saved.uploads) {
      state.uploads[saved.theme === 'lavender' ? 'lavender' : 'graphite'] = saved.upload;
    }
    state.opacity = Math.max(65, Math.min(100, Number(state.opacity) || defaults.opacity));
    state.dimGraphite = Math.min(38, Number(saved.dimGraphite ?? Math.min(Number(saved.dim ?? defaults.dimGraphite), 38)));
    state.dimLavender = Math.min(35, Number(saved.dimLavender ?? defaults.dimLavender));
    state.cardOpacity = Math.max(75, Math.min(90, Number(state.cardOpacity) || defaults.cardOpacity));
    state.navOpacity = Math.max(70, Math.min(95, Number(state.navOpacity) || defaults.navOpacity));
  } catch {
    state = { ...defaults };
  }

  const themeKey = () => state.theme === 'lavender' ? 'lavender' : 'graphite';
  const save = () => localStorage.setItem(key, JSON.stringify(state));
  const options = [
    ['graphite-purple-sunset.webp', 'Фиолетовый закат'],
    ['lavender-light-coast.webp', 'Светлое побережье'],
    ['radiant-forest.webp', 'Туманный лес'],
    ['river-valley.webp', 'Речная долина'],
    ['dire-volcanic.webp', 'Вулканическая пустошь'],
    ['moonlit-ruins.webp', 'Лунные руины'],
    ['lavender-mountains.webp', 'Лавандовые горы'],
    ['misty-coast.webp', 'Туманный берег']
  ];
  const optionMarkup = (selected) => options.map(([value, label]) =>
    `<option value="${value}"${selected === value ? ' selected' : ''}>${label}</option>`
  ).join('');

  let panel;
  const refreshPanel = () => {
    if (!panel) return;
    panel.querySelector('[data-k="theme"]').value = state.theme;
    panel.querySelector('[data-k="darkWall"]').value = state.darkWall;
    panel.querySelector('[data-k="lightWall"]').value = state.lightWall;
    panel.querySelector('[data-k="opacity"]').value = state.opacity;
    panel.querySelector('[data-k="dimGraphite"]').value = state.dimGraphite;
    panel.querySelector('[data-k="dimLavender"]').value = state.dimLavender;
    panel.querySelector('[data-k="cardOpacity"]').value = state.cardOpacity;
    panel.querySelector('[data-k="navOpacity"]').value = state.navOpacity;
    panel.querySelector('[data-k="position"]').value = state.position;
    panel.querySelector('[data-k="enabled"]').checked = !!state.enabled;
  };

  const apply = () => {
    const root = document.documentElement;
    const body = document.body;
    const dark = state.theme !== 'lavender';
    const scheme = dark ? 'slate' : 'default';
    if (body.getAttribute('data-md-color-scheme') !== scheme) {
      body.setAttribute('data-md-color-scheme', scheme);
    }

    let bg = document.querySelector('.wallpaper-bg');
    if (!bg) {
      bg = document.createElement('div');
      bg.className = 'wallpaper-bg';
      document.body.prepend(bg);
    }

    const scriptUrl = document.querySelector('script[src*="appearance.js"]')?.src || location.href;
    const siteRoot = new URL('../', scriptUrl);
    const wall = dark ? state.darkWall : state.lightWall;
    const upload = state.uploads[themeKey()];
    bg.style.backgroundImage = state.enabled
      ? `url("${upload || new URL(`assets/images/${wall}`, siteRoot)}")`
      : 'none';
    bg.style.backgroundPosition = state.position;
    bg.style.backgroundSize = 'cover';
    bg.style.opacity = state.enabled ? Number(state.opacity) / 100 : 0;
    bg.style.filter = 'none';
    bg.style.setProperty('--wall-dim', `${Number(dark ? state.dimGraphite : state.dimLavender) / 100}`);

    root.style.setProperty('--nl-page-overlay', dark ? 'rgba(23,23,29,.22)' : 'rgba(247,246,251,.62)');
    root.style.setProperty('--nl-top-opacity', Number(state.navOpacity) / 100);
    root.style.setProperty('--nl-card-opacity', Number(state.cardOpacity) / 100);
    root.style.setProperty('--nl-accent', state.accent || '#a78bfa');
    save();
    refreshPanel();
  };

  const buildPanel = () => {
    const node = document.createElement('section');
    node.className = 'appearance-panel';
    node.hidden = true;
    node.innerHTML = `
      <h3>Внешний вид</h3>
      <label>Тема<select data-k="theme"><option value="graphite">Graphite · тёмная</option><option value="lavender">Lavender · светлая</option></select></label>
      <label>Фон Graphite<select data-k="darkWall">${optionMarkup(state.darkWall)}</select></label>
      <label>Фон Lavender<select data-k="lightWall">${optionMarkup(state.lightWall)}</select></label>
      <label>Прозрачность изображения <input type="range" min="65" max="100" data-k="opacity"></label>
      <label>Затемнение Graphite <input type="range" min="0" max="38" data-k="dimGraphite"></label>
      <label>Затемнение Lavender <input type="range" min="0" max="35" data-k="dimLavender"></label>
      <label>Прозрачность карточек <input type="range" min="75" max="90" data-k="cardOpacity"></label>
      <label>Прозрачность навигации <input type="range" min="70" max="95" data-k="navOpacity"></label>
      <label>Положение фона<select data-k="position"><option value="center">По центру</option><option value="top">Сверху</option><option value="bottom">Снизу</option><option value="left">Слева</option><option value="right">Справа</option></select></label>
      <label>Своя картинка для текущей темы<input type="file" accept="image/*" data-upload></label>
      <label><input type="checkbox" data-k="enabled"> Показывать фон</label>`;

    node.querySelectorAll('[data-k]').forEach((el) => {
      const update = () => {
        state[el.dataset.k] = el.type === 'checkbox' ? el.checked : el.value;
        if (el.dataset.k === 'theme') state.theme = el.value;
        save();
        apply();
      };
      el.addEventListener('input', update);
      el.addEventListener('change', update);
    });
    node.querySelector('[data-upload]').addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.uploads[themeKey()] = reader.result;
        state.enabled = true;
        save();
        apply();
      };
      reader.readAsDataURL(file);
    });
    document.body.append(node);
    refreshPanel();
    return node;
  };

  const addButton = () => {
    if (document.querySelector('.appearance-button')) return;
    const host = document.querySelector('.md-header__inner');
    if (!host) return;
    const button = document.createElement('button');
    button.className = 'md-header__button md-icon appearance-button';
    button.type = 'button';
    button.title = 'Настройки внешнего вида';
    button.textContent = '◐';
    button.onclick = () => {
      panel = panel || buildPanel();
      panel.hidden = !panel.hidden;
    };
    host.append(button);
  };

  apply();
  addButton();
  new MutationObserver(addButton).observe(document.documentElement, { childList: true, subtree: true });
  new MutationObserver(() => {
    const selected = document.body.getAttribute('data-md-color-scheme') === 'default' ? 'lavender' : 'graphite';
    if (selected !== state.theme) {
      state.theme = selected;
      apply();
    }
  }).observe(document.body, { attributes: true, attributeFilter: ['data-md-color-scheme'] });
})();
