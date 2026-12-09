(() => {
  const key='network-lab-appearance-v1';
  const defaults={theme:'graphite',wall:'radiant-forest.webp',opacity:28,dim:88,blur:0,enabled:true,position:'center'};
  let state={...defaults};
  try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
  const apply=()=>{
    const scheme=state.theme==='lavender'?'default':'slate';
    document.documentElement.setAttribute('data-md-color-scheme',scheme);
    let bg=document.querySelector('.wallpaper-bg');
    if(!bg){bg=document.createElement('div');bg.className='wallpaper-bg';document.body.prepend(bg)}
    const scriptUrl = document.querySelector('script[src*="appearance.js"]')?.src || location.href;
    const siteRoot = new URL('../', scriptUrl);
    bg.style.backgroundImage=state.enabled?(state.upload?`url("${state.upload}")`:`url("${new URL(`assets/images/${state.wall}`,siteRoot)}")`):'';
    bg.style.backgroundPosition=state.position;
    bg.style.opacity=state.enabled?state.opacity/100:0;
    bg.style.filter=`blur(${state.blur}px)`;
    bg.style.setProperty('--wall-dim',state.dim/100);
    document.documentElement.style.setProperty('--nl-accent',state.accent||'#a78bfa');
    document.querySelectorAll('.md-container').forEach(el=>el.style.backgroundColor=state.theme==='lavender'?'rgba(245,243,249,.92)':`rgba(23,23,29,${state.dim/100})`);
  };
  const buildPanel=()=>{
    const panel=document.createElement('section');panel.className='appearance-panel';panel.hidden=true;
    panel.innerHTML=`<h3>Внешний вид</h3><label>Тема<select data-k="theme"><option value="graphite">Graphite · тёмная</option><option value="lavender">Lavender · светлая</option></select></label><label>Фоновое изображение<select data-k="wall"><option value="radiant-forest.webp">Туманный лес</option><option value="river-valley.webp">Речная долина</option><option value="dire-volcanic.webp">Вулканическая пустошь</option><option value="moonlit-ruins.webp">Лунные руины</option><option value="lavender-mountains.webp">Лавандовые горы</option><option value="misty-coast.webp">Туманный берег</option></select></label><label>Своя картинка<input type="file" accept="image/*" data-upload></label><label>Прозрачность обоев <input type="range" min="0" max="100" data-k="opacity"></label><label>Затемнение <input type="range" min="0" max="100" data-k="dim"></label><label>Размытие <input type="range" min="0" max="20" data-k="blur"></label><label>Положение<select data-k="position"><option>center</option><option>top</option><option>bottom</option><option>left</option><option>right</option></select></label><label><input type="checkbox" data-k="enabled"> Показывать фон</label>`;
    document.body.append(panel);
    panel.querySelectorAll('[data-k]').forEach(el=>{el.value=state[el.dataset.k];if(el.type==='checkbox')el.checked=!!state[el.dataset.k];el.addEventListener('input',()=>{state[el.dataset.k]=el.type==='checkbox'?el.checked:el.value;localStorage.setItem(key,JSON.stringify(state));apply()})});
    panel.querySelector('[data-upload]').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{state.upload=reader.result;state.enabled=true;localStorage.setItem(key,JSON.stringify(state));apply()};reader.readAsDataURL(file)});
    return panel;
  };
  let panel;const addButton=()=>{if(document.querySelector('.appearance-button'))return;const host=document.querySelector('.md-header__inner');if(!host)return;const b=document.createElement('button');b.className='md-header__button md-icon appearance-button';b.type='button';b.title='Настройки внешнего вида';b.textContent='◐';b.onclick=()=>{panel=panel||buildPanel();panel.hidden=!panel.hidden};host.append(b)};
  apply();addButton();new MutationObserver(addButton).observe(document.documentElement,{childList:true,subtree:true});
})();

