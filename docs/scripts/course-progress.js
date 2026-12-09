(() => {
  const script = document.querySelector('script[src*="course-progress.js"]');
  if (!script) return;
  const key = 'network-lab-course-progress-v1';
  let done = {};
  try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch {}
  let renderedPath = '';
  let renderedContent = null;

  const renderDashboard = () => {
    const dashboard = document.querySelector('[data-course-progress]');
    if (!dashboard) return;
    const total = Object.keys(done).filter(k => done[k]).length;
    dashboard.innerHTML = `<strong>Ваш прогресс: ${total} уроков отмечено</strong><span>Он хранится в localStorage этого браузера.</span>`;
  };

  const render = () => {
    if (!location.pathname.includes('/course/')) {
      renderedContent = null;
      renderedPath = location.pathname;
      return;
    }
    const content = document.querySelector('.md-content');
    if (!content) return;
    renderDashboard();
    const path = location.pathname;
    if (path === renderedPath && content === renderedContent) return;
    renderedPath = path;
    renderedContent = content;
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
  new MutationObserver(render).observe(document.body, {childList:true, subtree:true});
  addEventListener('storage', () => {
    try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch { done = {}; }
    const id = location.pathname.replace(/\/$/, '').split('/').slice(-1)[0];
    const checkbox = document.querySelector('.md-content .course-progress input');
    if (checkbox) checkbox.checked = !!done[id];
    renderDashboard();
  });
})();
