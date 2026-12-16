/* 各展區共用首頁。順序取自 layout.js，空白封面不借用其他區的圖。 */
window.mountExhibitionCover = function ({zones, enter, openArt, mirror, showMap}) {
  const picks = {
    'zone-1': {
      title: '抱銀鼠的女子', artist: '李奧納多・達文西', artId: 'first9', img: 'zones/first/9.jpg',
      prompt: '她和懷裡的銀鼠同時轉向一旁。\n畫框之外，誰吸引了她的目光？'
    },
    'zone-2': {
      title: '鞦韆', artist: '福拉哥納爾', img: 'zones/zone2/img/swing.jpg', artId: 'swing',
      prompt: '她盪向光裡，一隻鞋飛向空中。\n藏在暗處的人，正從哪裡看她？'
    },
    'zone-3': {
      title: '艾蒂兒肖像一號', artId: 'third6', artist: '克林姆', img: 'zones/covers/adele.jpg',
      prompt: '金色紋樣從衣裙延伸到背景。\n你先看見滿幅的金色，還是她的眼神？'
    },
    'zone-4': null
  };
  const $ = sel => document.querySelector(sel);
  const cover = $('#cover'), hero = $('#hero'), caption = $('#caption');
  const preview = $('#coverPreview');
  const pad = n => String(n).padStart(2,'0');
  let current = 0;
  $('#total').textContent = pad(zones.length);
  function show(index) {
    current = (index + zones.length) % zones.length;
    const z = zones[current], a = picks[z.id];
    cover.dataset.zone = z.id;
    $('#coverZone').textContent = z.name;
    $('#coverPeriod').textContent = z.period || '';
    $('#count').textContent = pad(current+1);
    $('#question').textContent = a?.prompt || '';
    $('#coming').hidden = z.ready;
    $('#enter').hidden = !z.ready;
    $('#viewCover').hidden = !!z.ready || !a;
    $('#try').hidden = z.id !== 'zone-2' || !z.ready;
    hero.hidden = caption.hidden = !a;
    caption.textContent = a ? a.artist + '〈' + a.title + '〉' : '';
    hero.alt = a ? a.title + '（局部）' : '';
    if (a) {
      hero.src = Exhibit.asset(a.img);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        hero.animate([{opacity:.35},{opacity:1}],{duration:300});
    } else hero.removeAttribute('src');
  }
  function inspect() {
    const a = picks[zones[current].id];
    if (!a) return;
    if (a.artId && openArt(a.artId)) return;
    $('#previewWork').src = Exhibit.asset(a.img);
    $('#previewWork').alt = a.title;
    $('#previewLabel').textContent = caption.textContent;
    preview.showModal();
  }
  $('#previewClose').onclick = () => preview.close();
  preview.onclick = e => { if(e.target === preview) preview.close(); };
  $('#prevSlide').onclick = () => show(current-1);
  $('#nextSlide').onclick = () => show(current+1);
  $('#caption').onclick = $('#viewCover').onclick = inspect;
  $('#enter').onclick = () => enter(zones[current]);
  $('#try').onclick = mirror;
  $('#overview').onclick = showMap;
  document.addEventListener('keydown',e=>{
    if(cover.hidden || document.querySelector('dialog[open]') || e.altKey || e.metaKey || e.ctrlKey) return;
    if(e.key==='ArrowLeft' || e.key==='ArrowRight'){
      e.preventDefault();
      show(current+(e.key==='ArrowLeft'?-1:1));
    }
  });
  let start;
  cover.addEventListener('touchstart',e=>{
    start = e.touches.length===1 ? e.touches[0] : null;
  },{passive:true});
  cover.addEventListener('touchend',e=>{
    if(!start) return;
    const p=e.changedTouches[0],dx=p.clientX-start.clientX,dy=p.clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) show(current+(dx<0?1:-1));
  },{passive:true});
  show(0);
  return id => {
    const i = zones.findIndex(z => z.id===id);
    if(i>=0) show(i);
  };
};
