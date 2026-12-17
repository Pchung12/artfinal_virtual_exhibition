/* =====================================================================
   展區二：巴洛克・洛可可・新古典
   座標是「展區二自己的座標」：中心 (0,0)，東西 -6～6、南北 -10～10（公尺），
   北方是 -z。整個展區放在展場哪裡由 layout.js 決定。
   動線：從南牆東段的門（展區一）進來 → 主展廳 → 穿過隔牆開口到北側互動區 → 西北角出口往展區三。
   ===================================================================== */
(function () {
const PI = Math.PI;
const M2 = window.Zone2Mirror, ERA = M2.ERA, MS = M2.state;
const era = k => ({ costumeEra: k, tag: ERA[k].name, tagSub: ERA[k].range, color: ERA[k].col });
const IMG = 'zones/zone2/img/';

Exhibit.zone('zone-2', {
  sub: '17 至 19 世紀前期｜巴洛克・洛可可・新古典',
  height: 4.5,
  wallColor: '#22382f',
  start: 'hall',

  /* 牆：[x1, z1, x2, z2, 選項]。選項 h 高度、y0 離地高度、t 厚度、color 顏色、map:'dash' 小地圖畫虛線 */
  walls: [
    [-6.15, -10, 6.15, -10],               // 北牆
    [-6.15, 10, 1.4, 10, {backColor:'#efece4'}],                 // 南牆
    [6, -10, 6, 10],                       // 東牆
    [-6, -7.8, -6, 5.6],                   // 西牆（中段）
    [-6, 8.4, -6, 10],                     // 西牆（南端）
    [-6, 5.6, -6, 8.4],
    [1.4, 10, 6, 10, { backColor:'#efece4', h: 1.5, y0: 3 }], // 展區一入口上方
    [-6, -10, -6, -7.8, { h: 1.5, y0: 3 }],// 往展區三出口上方
    // 兩側沿用展廳全高。門楣自 3 公尺起，保留中央 3.2 公尺寬的通道。
    [-6, -5.5, -1.6, -5.5, { t: .16, color: '#d9d0bf' }],
    [1.6, -5.5, 6, -5.5, { t: .16, color: '#d9d0bf' }],
    [-1.6, -5.5, 1.6, -5.5, { y0: 3, h: 1.5, t: .16, color: '#d9d0bf' }]
  ],
  /* 走路時可以穿過的開口（點到隔牆另一邊時會從這裡繞） */
  portals: [[0, -5.5]],

  /* 預設全景、入口與試衣鏡的位置。yaw 0＝面向北，π/2＝面向西，-π/2＝面向東 */
  views: {
    hall:     { label: '展廳中央', x: 0, z: 2.5, yaw: 0, pitch: -.03 },
    entrance: { label: '入口', x: 3.7, z: 9, yaw: 0, pitch: -.02 },
    mirror:   { label: '互動區', x: 2.5, z: -6.3, yaw: 0, get pitch() { return innerWidth/innerHeight < .85 ? .14 : .085; } }
  },

  /* 畫作：pos＝掛的位置 [x, z]（牆面往內約 0.2 公尺），face＝畫面朝向（E 朝東、W 朝西、N 朝北、S 朝南），w＝畫框內寬（公尺） */
  art: [
    { id: 'paris', img: IMG + 'paris.jpg', pos: [5.8, 5.2], face: 'W', w: 3.8, ...era('baroque'),
      title: '帕里斯的評判', titleEn: 'The Judgement of Paris', artist: '彼得・保羅・魯本斯', artistEn: 'Peter Paul Rubens', year: '1638', period: '巴洛克（法蘭德斯）', medium: '布面油畫', size: '199 × 381 cm', location: '馬德里普拉多美術館',
      desc: '特洛伊王子帕里斯要把金蘋果判給最美的女神。魯本斯以豐腴的肉體、溫暖的光與流動的構圖，展現巴洛克的戲劇性與感官之美。' },
    { id: 'milkmaid', img: IMG + 'milkmaid.jpg', pos: [0, 9.8], face: 'N', w: 1.3, ...era('baroque'),
      title: '倒牛奶的女僕', titleEn: 'The Milkmaid', artist: '約翰尼斯・維梅爾', artistEn: 'Johannes Vermeer', year: '約1657–1660', period: '荷蘭黃金時代', medium: '布面油畫', size: '45.5 × 41 cm', location: '阿姆斯特丹國家博物館',
      desc: '光線從左側窗戶灑入，女僕專注地倒著牛奶。維梅爾把日常勞動畫得安靜而莊重，是荷蘭黃金時代風俗畫的代表。' },
    { id: 'swing', img: IMG + 'swing.jpg', pos: [-5.8, 3.2], face: 'E', w: 1.3, ...era('rococo'),
      title: '鞦韆', titleEn: 'The Swing', artist: '讓-歐諾黑・福拉哥納爾', artistEn: 'Jean-Honoré Fragonard', year: '約1767–1768', period: '洛可可', medium: '布面油畫', size: '81 × 64.2 cm', location: '倫敦華勒斯典藏館',
      desc: '粉紅裙的少女在林間盪鞦韆，鞋子飛向空中。畫面輕盈、甜美又帶點調情意味，是洛可可最具代表性的作品之一。' },
    { id: 'pompadour', img: IMG + 'pompadour.jpg', pos: [-5.8, .2], face: 'E', w: 1.6, ...era('rococo'),
      title: '龐巴度夫人', titleEn: 'Madame de Pompadour', artist: '法蘭索瓦・布雪', artistEn: 'François Boucher', year: '1756', period: '洛可可', medium: '布面油畫', size: '201 × 157 cm', location: '慕尼黑老繪畫陳列館',
      desc: '路易十五的寵姬、也是藝術贊助者的龐巴度夫人，穿著綴滿玫瑰的綠色綢緞禮服、手持書本，展現她的品味與學識。' },
    { id: 'horatii', img: IMG + 'horatii.jpg', pos: [5.8, -2.4], face: 'W', w: 4.2, ...era('neo'),
      title: '荷拉斯兄弟之誓', titleEn: 'Oath of the Horatii', artist: '賈克-路易・大衛', artistEn: 'Jacques-Louis David', year: '1784', period: '新古典主義', medium: '布面油畫', size: '330 × 425 cm', location: '巴黎羅浮宮',
      desc: '三兄弟向父親舉手宣誓為羅馬而戰。構圖嚴謹、線條清晰，以英雄主義與公民美德取代洛可可的享樂，是新古典主義的宣言。' },
    { id: 'odalisque', img: IMG + 'odalisque.jpg', pos: [-5.8, -3.2], face: 'E', w: 2.5, ...era('neo'),
      title: '大宮女', titleEn: 'Grande Odalisque', artist: '安格爾', artistEn: 'Jean-Auguste-Dominique Ingres', year: '1814', period: '新古典主義', medium: '布面油畫', size: '91 × 162 cm', location: '巴黎羅浮宮',
      desc: '安格爾以刻意拉長的背脊與光滑冷靜的筆觸描繪宮女，兼具新古典的線條之美與浪漫主義的異國想像。' }
  ],

  mapLabels: [
    { x: 4.7, z: 9.4, text: '展區一', anchor: 'end' },
    { x: -6.5, z: -8.6, text: '展區三', anchor: 'end' },
    { x: 0, z: -7.6, text: '互動區' }
  ],
  mapMarks: [{ x: 2.5, z: -9.7, w: 1.2, h: .5 }],
  fontText: '展區二巴洛克洛可可新古典從的戲劇光影，到粉彩輕盈再理性秩序——六件作品看見十七至十九世紀初歐洲品味轉變互動區時代試衣鏡站上腳印選擇換上當服裝往展區一三在這裡點選鏡面試穿不同側展牌現代今天你世紀末–·←→↑',

  build(ctx) {
    const { THREE, group, sign, SERIF, SANS } = ctx;
    const dark = (txt, size) => (c, W, H) => { c.fillStyle = '#1f1a14'; c.fillRect(0, 0, W, H); c.fillStyle = '#e9c98a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${size}px ${SERIF}`; c.fillText(txt, W / 2, H / 2 + 4); };

    /* 展區介紹：一進門（展區一入口）的右手邊，南牆、〈倒牛奶的女僕〉旁 */
    sign(3.1, 1.95, (c, W, H) => {
      c.fillStyle = '#e8e0d0'; c.fillRect(0, 0, W, H); c.fillStyle = '#1f1a14'; c.textBaseline = 'top';
      c.font = `700 120px ${SERIF}`; c.fillText('第二展區', 70, 70); c.font = `500 56px ${SERIF}`; c.fillStyle = '#5a4a36'; c.fillText('17 至 19 世紀前期', 72, 220);
      c.font = `400 38px ${SANS}`; c.fillStyle = '#2b241c';
      ['巴洛克、洛可可到新古典，畫中的她', '是女神、女僕、宮廷寵姬，也是異國宮女。', '這些形象滿足了誰的想像？', '又是誰出資、收藏，決定她的模樣？', '六件作品，看見凝視如何隨品味改變。'].forEach((s, i) => c.fillText(s, 72, 310 + i * 52, W - 130));
    }, [-3.7, 1.75, 9.84], PI);

    /* 時代軸（隔牆右段，面向主展廳） */
    sign(3.6, 1.1, (c, W, H) => {
      c.fillStyle = '#e8e0d0'; c.fillRect(0, 0, W, H); c.strokeStyle = '#8a7a62'; c.lineWidth = 4; c.beginPath(); c.moveTo(200, 150); c.lineTo(W - 200, 150); c.stroke();
      ['baroque', 'rococo', 'neo'].forEach((k, i) => { const x = 200 + i * (W - 400) / 2; c.fillStyle = ERA[k].col; c.beginPath(); c.arc(x, 150, 26, 0, 7); c.fill();
        c.fillStyle = '#1f1a14'; c.textAlign = 'center'; c.font = `700 60px ${SERIF}`; c.fillText(ERA[k].name, x, 250); c.font = `400 30px ${SANS}`; c.fillStyle = '#5a4a36'; c.fillText(ERA[k].range, x, 300); });
    }, [3.8, 1.8, -5.41], 0);

    sign(2.6, .48, dark('互動區・時代試衣鏡 ↑', 70), [0, 3.55, -5.405], 0);
    sign(1.5, .42, dark('展區一', 64), [3.7, 3.4, 9.84], PI);
    sign(1.7, .42, dark('← 往展區三', 64), [-3.9, 2.7, -9.84], 0);

    /* ---------- 互動裝置：時代試衣鏡（北牆） ---------- */
    const mx = 2.5, gold = ctx.gold;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.38, 2.17, .1), gold); frame.position.set(mx, 1.5, -9.8); group.add(frame);
    const crest = new THREE.Mesh(new THREE.CircleGeometry(.42, 32, 0, PI), gold); crest.position.set(mx, 2.585, -9.79); group.add(crest);
    const gem = new THREE.Mesh(new THREE.SphereGeometry(.07, 16, 12), ctx.mat('#d94b6a', { roughness: .3, metalness: .2 })); gem.position.set(mx, 2.75, -9.72); group.add(gem);
    const tex = ctx.texture(512, 880, (c, W, H) => M2.draw(c, W, H)); tex.minFilter = THREE.LinearFilter;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.89), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); screen.position.set(mx, 1.5, -9.74); group.add(screen);
    ctx.clickable(screen, { tip: '時代試衣鏡・點擊換裝', onClick: () => ctx.isAt('mirror') ? openMirror() : ctx.goView('mirror', openMirror) });

    const btns = ['modern', 'baroque', 'rococo', 'neo'].map((e, i) => {
      const t = ctx.texture(300, 150, () => {}); const side = ctx.mat('#2a231c');
      const b = new THREE.Mesh(new THREE.BoxGeometry(.56, .28, .04), [side, side, side, side, new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), side]);
      b.position.set(mx + 1.08, 2.0 - i * .36, -9.82); group.add(b);
      ctx.clickable(b, { tip: '換成' + ERA[e].name, onClick: () => setEra(e, true) });
      return { e, t };
    });
    function drawBtns() {
      btns.forEach(({e,t})=>{
        const c=t.userData.c,on=MS.era===e;
        c.fillStyle=on?'#dfc397':'#1a211f';c.fillRect(0,0,300,150);
        c.strokeStyle=on?'#7b582e':'#b09767';c.lineWidth=3;c.strokeRect(6,6,288,138);
        c.fillStyle=on?'#24180e':'#f3e4ca';c.textAlign='center';c.textBaseline='middle';
        c.font='700 54px '+SERIF;c.fillText(ERA[e].name,150,78);
        t.needsUpdate=true;
      });
    }

    sign(2.6, .62, (c, W) => { c.fillStyle = '#1f1a14'; c.fillRect(0, 0, W, 186); c.textAlign = 'center'; c.fillStyle = '#e9c98a'; c.font = `700 84px ${SERIF}`; c.fillText('時代試衣鏡', W / 2, 96); c.fillStyle = '#cdbf9f'; c.font = `400 38px ${SANS}`; c.fillText('點選鏡面，試穿不同時代的服裝', W / 2, 160); }, [mx, 3.35, -9.84], 0);
    const fp = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshStandardMaterial({ transparent: true, roughness: .9, map: ctx.texture(400, 400, (c, W) => {
      c.strokeStyle = 'rgba(233,201,138,.9)'; c.lineWidth = 8; c.beginPath(); c.arc(200, 200, 180, 0, 7); c.stroke();
      c.fillStyle = 'rgba(233,201,138,.9)'; [160, 240].forEach(x => { c.beginPath(); c.ellipse(x, 175, 26, 52, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x, 255, 20, 22, 0, 0, 7); c.fill(); });
      c.textAlign = 'center'; c.font = `700 40px ${SANS}`; c.fillText('站在這裡', 200, 330); }) }));
    fp.rotation.x = -PI / 2; fp.position.set(mx, .012, -8.55); group.add(fp);
    const sp = new THREE.SpotLight(0xfff0da, 1.2, 10, .5, .6, 1); sp.position.set(mx, 4.4, -7); sp.target.position.set(mx, 0, -8.6); group.add(sp, sp.target);
    const pl = new THREE.PointLight(0xffe2b8, .5, 9, 1); pl.position.set(0, 3.6, -7.7); group.add(pl);

    /* ---------- 試衣鏡大視窗 ---------- */
    document.body.insertAdjacentHTML('beforeend', `
<div id="mp" class="modal" hidden role="dialog" aria-label="時代試衣鏡">
  <div class="mbox">
    <button class="x" id="mx" aria-label="關閉">×</button>
    <div class="mframe"><canvas id="mc" width="600" height="1032" aria-label="時代試衣鏡"></canvas></div>
    <div class="mside">
      <h2>時代試衣鏡</h2>
      <p class="lead">換上不同服裝，看看衣著如何改變你對同一個人的想像。</p>
      <div class="seg" id="eras"><button data-era="modern">現代</button><button data-era="baroque">巴洛克</button><button data-era="rococo">洛可可</button><button data-era="neo">新古典</button></div>
      <div class="seg sm" id="gen"><button data-g="f">女裝</button><button data-g="m">男裝</button></div>
      <div id="info"><h3 id="ih"></h3><ul id="il"></ul><p id="ir" class="ref"></p></div>
      <div class="face">
        <p class="lab">把自己放進鏡子裡</p>
        <label class="btn">上傳臉部照片<input type="file" accept="image/*" id="ff" hidden></label>
        <button id="fcam">開啟鏡頭</button><button id="fclr" hidden>移除臉部</button>
        <label id="fz" hidden>臉部大小 <input type="range" id="fzr" min="0.6" max="8" step="0.05" value="1.5"></label>
        <p class="note" id="fnote">請用正面近照，在鏡中拖曳對準五官。照片只在本機處理，關閉試衣鏡會停止攝影。</p>
      </div>
    </div>
  </div>
</div>`);
    const $ = s => document.querySelector(s), mp = $('#mp'), mc = $('#mc'), mctx = mc.getContext('2d');
    let touched = false, lastCycle = performance.now(), cycle = 0, stream = null;
    function redraw() { M2.draw(tex.userData.c, 512, 880); tex.needsUpdate = true; ctx.invalidate(); if (!mp.hidden) M2.draw(mctx, mc.width, mc.height); }
    function change(k, v, user) { if (user) touched = true; if (MS[k] === v) return; MS.prev = { era: MS.era, g: MS.g }; MS[k] = v; MS.t0 = performance.now(); MS.p = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0; drawBtns(); sync(); if (MS.p===1) redraw(); }
    function setEra(e, user) { change('era', e, user); }
    function sync() {
      document.querySelectorAll('#eras button').forEach(b => b.classList.toggle('on', b.dataset.era === MS.era));
      document.querySelectorAll('#gen button').forEach(b => b.classList.toggle('on', b.dataset.g === MS.g));
      const C = M2.COSTUME[MS.era]; $('#ih').textContent = C.h; $('#il').innerHTML = C[MS.g].map(s => `<li>${s}</li>`).join(''); $('#ir').textContent = C.r;
      mc.setAttribute('aria-label', ERA[MS.era].name + (MS.g === 'f' ? '女裝' : '男裝') + '換裝人偶');
      $('#fz').hidden = $('#fclr').hidden = !MS.face;
    }
    ctx.zone.openMirror = openMirror;
    function openMirror() { touched = true; $('.mbox').scrollTop = 0; $('#toast').style.opacity=0; $('#card').hidden = true; mp.hidden = false; sync(); M2.draw(mctx, mc.width, mc.height); $('#mx').focus({preventScroll:true}); }
    /* 沒人操作時自動輪播各時代 */
    ctx.onFrame(now => {
      if (!ctx.isActive() && mp.hidden) { lastCycle = now; return; }
      if (!touched && !matchMedia('(prefers-reduced-motion: reduce)').matches && MS.p >= 1 && now - lastCycle > 6500) { lastCycle = now; cycle++; const nx = ['modern', 'baroque', 'rococo', 'neo'][cycle % 4]; MS.prev = { era: MS.era, g: MS.g }; if (nx === 'modern') MS.g = MS.g === 'f' ? 'm' : 'f'; MS.era = nx; MS.t0 = now; MS.p = 0; drawBtns(); sync(); }
      if (MS.p < 1) { MS.p = Math.min(1, Math.max(0,now - MS.t0) / 800); redraw(); } else if (MS.face && MS.face.live) redraw();
    });
    function clearFace() { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } MS.face = null; $('#fcam').textContent = '開啟鏡頭'; sync(); redraw(); }
    $('#ff').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; if (stream) clearFace(); const im = new Image();
      im.onerror = () => { URL.revokeObjectURL(im.src); $('#fnote').textContent = '無法讀取這張圖片，請改用 JPG 或 PNG。'; };
      im.onload = () => { URL.revokeObjectURL(im.src); MS.face = { el: im, w: () => im.naturalWidth, h: () => im.naturalHeight, ready: () => true }; MS.ox = MS.oy = 0; touched = true; sync(); redraw(); }; im.src = URL.createObjectURL(f); e.target.value = ''; });
    $('#fcam').addEventListener('click', async () => {
      if (stream) { clearFace(); return; }
      try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }); if(mp.hidden){clearFace();return} const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.srcObject = stream; await v.play(); if(mp.hidden || !stream){clearFace();return}
        MS.face = { el: v, live: true, mirror: true, w: () => v.videoWidth || 640, h: () => v.videoHeight || 480, ready: () => v.readyState >= 2 }; MS.ox = MS.oy = 0; MS.zoom = 1.5; $('#fzr').value = 1.5; touched = true; $('#fcam').textContent = '關閉鏡頭'; sync(); }
      catch (err) { if(stream) clearFace(); $('#fnote').textContent = '這個環境無法使用鏡頭（瀏覽器或頁面不允許）。可以改用「上傳臉部照片」。'; }
    });
    $('#fclr').addEventListener('click', clearFace);
    $('#fzr').addEventListener('input', e => { MS.zoom = +e.target.value; redraw(); });
    $('#eras').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setEra(b.dataset.era, true); });
    $('#gen').addEventListener('click', e => { const b = e.target.closest('button'); if (b) change('g', b.dataset.g, true); });
    let drag = null;
    mc.addEventListener('pointerdown', e => { if (!MS.face) return; drag = { x: e.clientX, y: e.clientY }; mc.setPointerCapture(e.pointerId); });
    mc.addEventListener('pointermove', e => { if (!drag) return; const k = mc.clientWidth / mc.width * M2.unit(mc.width, mc.height); MS.ox += (e.clientX - drag.x) / k; MS.oy += (e.clientY - drag.y) / k; drag = { x: e.clientX, y: e.clientY }; redraw(); });
    mc.addEventListener('pointerup', () => { drag = null; });
    new MutationObserver(()=>{if(mp.hidden && stream) clearFace()}).observe(mp,{attributes:true,attributeFilter:['hidden']});
    addEventListener('pagehide',()=>{if(stream)clearFace()});
    $('#mx').addEventListener('click', () => { mp.hidden = true; });
    mp.addEventListener('click', e => { if (e.target === mp) mp.hidden = true; });
    drawBtns(); sync(); redraw();
  }
});
})();
