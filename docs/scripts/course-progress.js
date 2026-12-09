(() => {
  const script = document.querySelector('script[src*="course-progress.js"]');
  if (!script || !location.pathname.includes('/course/')) return;
  const key = 'network-lab-course-progress-v1';
  let done = {};
  try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch {}
  const content = document.querySelector('.md-content');
  if (!content) return;
  let renderedPath = '';

  const renderDashboard = () => {
    const dashboard = document.querySelector('[data-course-progress]');
    if (!dashboard) return;
    const total = Object.keys(done).filter(k => done[k]).length;
    dashboard.innerHTML = `<strong>Ваш прогресс: ${total} уроков отмечено</strong><span>Он хранится в localStorage этого браузера.</span>`;
  };

  const render = () => {
    renderDashboard();
    const path = location.pathname;
    if (path === renderedPath) return;
    renderedPath = path;
    const id = path.replace(/\/$/, '').split('/').slice(-1)[0];
    const old = content.querySelector('.course-progress');
    if (old) old.remove();
    if (id === 'index' || ['course', 'internet', 'remnawave', 'termius'].includes(id)) return;
    const bar = document.createElement('section');
    bar.className = 'course-progress';
    bar.innerHTML = `<label><input type="checkbox" ${done[id] ? 'checked' : ''}><span>Урок пройден</span></label><small></small>`;
    const update = () => {
      const total = Object.keys(done).filter(k => done[k]).length;
      bar.querySelector('small').textContent = `Отмечено уроков: ${total}. Отметки сохраняются только в этом браузере.`;
    };
    bar.querySelector('input').addEventListener('change', e => {
      done[id] = e.target.checked;
      localStorage.setItem(key, JSON.stringify(done));
      update();
      renderDashboard();
    });
    update();
    content.prepend(bar);
  };

  render();
  new MutationObserver(render).observe(content, {childList:true, subtree:true});
  addEventListener('storage', () => {
    try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch { done = {}; }
    const id = location.pathname.replace(/\/$/, '').split('/').slice(-1)[0];
    const checkbox = content.querySelector('.course-progress input');
    if (checkbox) checkbox.checked = !!done[id];
    renderDashboard();
  });
})();
