(() => {
  const scriptUrl = document.querySelector('script[src*="glossary.js"]')?.src || location.href;
  const siteRoot = new URL('../', scriptUrl);
  const dataUrl = new URL('assets/glossary.json', siteRoot);
  let terms = {};
  let dialog;
  let tooltip;
  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ensureUI = () => {
    if (!tooltip) {
      tooltip = document.createElement('div'); tooltip.className = 'glossary-tooltip'; tooltip.setAttribute('role','tooltip'); document.body.append(tooltip);
      dialog = document.createElement('dialog'); dialog.className = 'glossary-dialog'; dialog.innerHTML = '<button class="glossary-close" aria-label="Закрыть">×</button><div class="glossary-dialog-content"></div>'; document.body.append(dialog);
      dialog.querySelector('.glossary-close').onclick=()=>dialog.close();
      dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    }
  };
  const showTooltip=(el,term)=>{ensureUI();tooltip.innerHTML=`<b>${escapeHtml(term.title)}</b><span>${escapeHtml(term.simple)}</span>`;tooltip.hidden=false;const r=el.getBoundingClientRect();const left=Math.max(12,Math.min(innerWidth-300,r.left));tooltip.style.left=`${left}px`;tooltip.style.top=`${Math.max(12,r.bottom+8)}px`};
  const hideTooltip=()=>{if(tooltip)tooltip.hidden=true};
  const openTerm=term=>{ensureUI();const details=new URL(`glossary/${encodeURIComponent(term.slug)}/`,siteRoot);dialog.querySelector('.glossary-dialog-content').innerHTML=`<div class="glossary-modal-kicker">GLOSSARY</div><h2>${escapeHtml(term.title)}</h2><p>${escapeHtml(term.simple)}</p><a class="glossary-more" href="${details.href}">Подробнее <span>→</span></a>`;dialog.showModal()};
  const bind=()=>document.querySelectorAll('a.glossary-term[data-glossary]').forEach(el=>{if(el.dataset.glossaryBound)return;el.dataset.glossaryBound='1';const term=terms[el.dataset.glossary];if(!term)return;el.addEventListener('mouseenter',()=>showTooltip(el,term));el.addEventListener('mouseleave',hideTooltip);el.addEventListener('focus',()=>showTooltip(el,term));el.addEventListener('blur',hideTooltip);el.addEventListener('click',e=>{e.preventDefault();hideTooltip();openTerm({...term,slug:el.dataset.glossary})})});
  const externalLinks=()=>document.querySelectorAll('a[href^="http"]:not([href^="'+location.origin+'"])').forEach(a=>{if(a.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}});
  fetch(dataUrl).then(r=>{if(!r.ok)throw new Error(`Glossary data HTTP ${r.status}`);return r.json()}).then(data=>{terms=data.terms;bind();externalLinks();new MutationObserver(()=>{bind();externalLinks()}).observe(document.querySelector('.md-content')||document.body,{childList:true,subtree:true})}).catch(err=>console.error('Glossary could not load:',err));
})();
