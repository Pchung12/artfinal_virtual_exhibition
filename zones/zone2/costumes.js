/* =====================================================================
   展區二：時代試衣鏡的畫面（人像與各時代服裝）
   人形畫在 300×560 的座標裡：頭在 (150,70)、肩膀約 y=130、腰約 y=232、腳底 y=545。
   每套服裝 = COST['時代_性別'] 的 back / body / neck / top 四層，依序疊上去。
   ===================================================================== */
window.Zone2Mirror = (function () {
'use strict';
const PI = Math.PI, SERIF = Exhibit.SERIF, SANS = Exhibit.SANS;
const ease = t => t < .5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;

const ERA = {
  modern:  { name: '現代',   range: '今天的你',            bg: ['#1d2228', '#3a434d'], ink: '#e9edf1', col: '#5d6b78' },
  baroque: { name: '巴洛克', range: '17 世紀',              bg: ['#230a0f', '#5a1d26'], ink: '#f1dba8', col: '#8f2436' },
  rococo:  { name: '洛可可', range: '18 世紀',              bg: ['#f8e4eb', '#d4e6f1'], ink: '#7a2e4a', col: '#d27f9b' },
  neo:     { name: '新古典', range: '18 世紀末 – 19 世紀初', bg: ['#e8edf1', '#a6b7c7'], ink: '#1e2b48', col: '#4f74a3' }
};
const COSTUME = {
  modern:  { h: '現代：你原本的樣子', f: ['選一個時代，看看自己穿上 17 到 19 世紀初的服裝。'], m: ['選一個時代，看看自己穿上 17 到 19 世紀初的服裝。'], r: '' },
  baroque: { h: '巴洛克（17 世紀）', f: ['深色絲絨與緞面，厚重華麗', '寬大的白色蕾絲平領', '蓬鬆的分段袖與蕾絲袖口', '珍珠項鍊、垂在兩側的捲髮'], m: ['緊身短上衣與斜掛的飾帶', '寬蕾絲平領、蕾絲袖口', '寬鬆及膝褲與翻口皮長靴', '插羽毛的寬邊帽、披肩長捲髮'], r: '對照展間：魯本斯〈帕里斯的評判〉、維梅爾〈倒牛奶的女僕〉' },
  rococo:  { h: '洛可可（18 世紀）', f: ['粉彩絲綢，綴滿玫瑰與緞帶', '裙撐（panniers）把裙子往兩側撐開', '胸前一排由大到小的蝴蝶結', '手肘層層垂墜的蕾絲袖', '撲粉的淺色捲髮'], m: ['粉彩刺繡長外套，下擺張開', '長背心與蕾絲領巾', '及膝絲綢褲、白長襪與紅跟鞋', '撲粉假髮與三角帽'], r: '對照展間：布雪〈龐巴度夫人〉的玫瑰綢緞禮服、福拉哥納爾〈鞦韆〉的粉紅裙' },
  neo:     { h: '新古典（18 世紀末 – 19 世紀初）', f: ['仿古希臘、羅馬的白色細棉長裙', '緊貼胸線下方的高腰線', '短泡袖與長手套', '紅色喀什米爾披肩', '希臘式盤髮與金色髮帶'], m: ['前短後長的燕尾外套', '高翻領與白色領巾', '淺色緊身長褲', '黑色長筒靴', '短而蓬鬆的「提圖斯」髮型'], r: '對照展間：大衛〈荷拉斯兄弟之誓〉帶動的「回到古代」風潮' }
};

/* 鏡子目前的狀態：時代、性別、換裝動畫進度、臉部照片 */
const state = { era: 'modern', g: 'f', prev: null, p: 1, t0: 0, face: null, zoom: 1.5, ox: 0, oy: 0 };

const SK = '#eac3a4', SK2 = '#d6a385';
const P = (c, d, f, s, lw) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1.5; c.stroke(p); } return p; };
const E2 = (c, x, y, rx, ry, f, r = 0, s) => { c.beginPath(); c.ellipse(x, y, rx, ry, r, 0, PI * 2); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = 1; c.stroke(); } };
const L = (c, pts, w, col) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
const both = (c, fn) => { fn(); c.save(); c.translate(300, 0); c.scale(-1, 1); fn(); c.restore(); };
const lg = (c, x0, x1, st) => { const g = c.createLinearGradient(x0, 0, x1, 0); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; };
const bow = (c, x, y, s, col) => { P(c, `M${x} ${y}L${x - 2 * s} ${y - .8 * s}L${x - 2 * s} ${y + .8 * s}Z`, col); P(c, `M${x} ${y}L${x + 2 * s} ${y - .8 * s}L${x + 2 * s} ${y + .8 * s}Z`, col); E2(c, x, y, s * .45, s * .45, col, 0, 'rgba(0,0,0,.2)'); };
const qpts = (x0, y0, cx, cy, x1, y1, n) => { const a = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; a.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]); } return a; };

function modernBody(c, shirt) {
  both(c, () => { P(c, 'M112 268L150 268L150 300L146 520L120 520L113 300Z', '#3e5f8a'); P(c, 'M116 514L148 514L150 530Q150 538 142 538L108 538Q104 530 116 514Z', '#f1f1f1'); P(c, 'M106 534L151 534L151 540L106 540Z', '#9aa0a6');
    L(c, [103, 184, 99, 224, 98, 296], 15, SK); E2(c, 98, 308, 8.5, 11, SK); });
  L(c, [150, 300, 150, 515], 1, '#2f4b70');
  P(c, 'M138 118Q150 126 162 118L196 130Q203 135 205 152L208 188L188 192L186 176L190 282L110 282L114 176L112 192L92 188L95 152Q97 135 104 130Z', lg(c, 92, 208, [shirt, shirt, '#ffffff55', shirt]), 'rgba(0,0,0,.12)', 1);
}

const COST = {
  modern_f: { back(c) { P(c, 'M121 66Q118 32 150 32Q183 32 179 66L187 152Q168 160 160 140L140 140Q132 160 113 152Z', '#2b1f1a'); }, body(c) { modernBody(c, '#e2bfb7'); }, top(c) { P(c, 'M124 74Q122 38 150 38Q178 38 176 74Q170 54 156 50Q140 58 124 74Z', '#2b1f1a'); } },
  modern_m: { body(c) { modernBody(c, '#c3cfd8'); }, top(c) { P(c, 'M123 72Q120 35 150 34Q181 35 177 72Q172 52 162 48Q150 56 134 50Q126 56 123 72Z', '#2b211c'); } },
  baroque_f: {
    back(c) { E2(c, 150, 50, 16, 12, '#3a2518'); },
    body(c) {
      P(c, 'M120 232C94 300 66 420 34 545L266 545C234 420 206 300 180 232Z', lg(c, 34, 266, ['#3a0c16', '#7a1f30', '#a63a4e', '#7a1f30', '#3a0c16']));
      c.globalAlpha = .28; [[128, 250, 88, 540], [138, 250, 122, 540], [162, 250, 178, 540], [172, 250, 212, 540]].forEach(f => L(c, f, 2, '#1a0408')); c.globalAlpha = 1;
      const pan = 'M143 244L157 244L194 545L106 545Z'; P(c, pan, '#caa35e');
      c.save(); c.clip(new Path2D(pan)); for (let y = 256; y < 545; y += 16) for (let x = 100 + (y % 32 ? 8 : 0); x < 200; x += 16) E2(c, x, y, 3, 4, '#a88340'); c.restore();
      P(c, 'M34 536L266 536L266 545L34 545Z', '#caa35e');
      P(c, 'M104 130Q150 142 196 130L186 172L180 234L150 262L120 234L114 172Z', '#7a1f30');
      P(c, 'M137 156L163 156L158 232L150 254L142 232Z', '#d6b46c');
      for (let y = 166; y < 238; y += 12) L(c, [143, y, 157, y + 6], 1.2, '#8a6a2c');
      both(c, () => { E2(c, 104, 174, 21, 40, '#8e2738', .12); c.globalAlpha = .6; L(c, [96, 146, 93, 200], 3, '#ecd9b8'); L(c, [107, 140, 106, 208], 3, '#ecd9b8'); c.globalAlpha = 1;
        L(c, [101, 206, 97, 266], 19, '#7a1f30'); E2(c, 97, 288, 8.5, 11, SK); E2(c, 97, 272, 16, 9, '#f5f0e6', 0, '#cfc6b4'); });
    },
    neck(c) { E2(c, 150, 150, 60, 30, '#f6f1e6'); for (let a = 0; a <= PI; a += PI / 14) E2(c, 150 + 60 * Math.cos(a), 150 + 30 * Math.sin(a), 5, 5, '#f6f1e6', 0, '#d8cfbd');
      for (let x = 110; x < 192; x += 10) for (let y = 136; y < 174; y += 10) if (((x - 150) / 56) ** 2 + ((y - 150) / 26) ** 2 < 1) E2(c, x, y, 1.6, 1.6, '#ddd3c0');
      for (let a = .25; a < PI - .2; a += .16) E2(c, 150 + 34 * Math.cos(a), 130 + 14 * Math.sin(a), 2.7, 2.7, '#fdfaf2', 0, '#b9b2a5'); },
    top(c) { P(c, 'M124 76Q120 37 150 37Q180 37 176 76Q170 47 150 46Q130 47 124 76Z', '#3a2518'); L(c, [150, 39, 150, 47], 1.2, '#1e1209');
      both(c, () => { E2(c, 121, 74, 7, 8, '#3a2518'); E2(c, 119, 87, 7, 8, '#47301f'); E2(c, 121, 99, 6, 7, '#3a2518'); E2(c, 122, 111, 5, 6, '#47301f'); });
      [[136, 44], [142, 41], [148, 40]].forEach(([x, y]) => E2(c, x, y, 2.6, 2.6, '#fdfaf2', 0, '#b9b2a5')); }
  },
  baroque_m: {
    back(c) { P(c, 'M120 62Q116 30 150 30Q186 30 180 62L190 140Q172 152 162 132L138 132Q128 152 110 140Z', '#5a3a22'); },
    body(c) {
      P(c, 'M112 250L188 250Q198 330 192 392L156 392L150 300L144 392L108 392Q102 330 112 250Z', '#2c2230');
      both(c, () => { E2(c, 118, 382, 5, 3, '#b3343a'); E2(c, 128, 382, 5, 3, '#b3343a'); });
      both(c, () => { P(c, 'M116 420L146 420L146 528L118 528Z', '#5e3d22'); P(c, 'M110 522L150 522Q156 524 156 534L156 540L106 540Q104 528 110 522Z', '#4f321a');
        P(c, 'M100 388L160 388L152 434L110 434Z', '#83593a'); for (let x = 102; x <= 158; x += 8) E2(c, x, 386, 5, 5, '#f4efe4', 0, '#d5ccbb'); });
      both(c, () => { L(c, [108, 142, 100, 222, 98, 282], 26, '#3b1d2a'); c.globalAlpha = .7; L(c, [100, 152, 96, 200], 2.5, '#efe6d6'); L(c, [111, 152, 105, 206], 2.5, '#efe6d6'); c.globalAlpha = 1;
        E2(c, 98, 304, 8.5, 11, SK); E2(c, 98, 290, 14, 8, '#f4efe4', 0, '#d5ccbb'); });
      P(c, 'M104 130Q150 142 196 130L190 170L184 250L198 274L150 282L102 274L116 250L110 170Z', '#3b1d2a');
      for (let y = 150; y <= 262; y += 14) E2(c, 150, y, 2.6, 2.6, '#d8b45c');
      L(c, [116, 250, 184, 250], 2, '#d8b45c');
      P(c, 'M178 130L198 146L124 272L104 258Z', '#d0893a'); E2(c, 110, 266, 12, 8, '#d0893a', -.4); P(c, 'M108 270L98 322L110 320L116 276Z', '#b8762e');
    },
    neck(c) { P(c, 'M98 134Q150 118 202 134L206 166Q150 180 94 166Z', '#f4efe4'); qpts(94, 166, 150, 180, 206, 166, 14).forEach(([x, y]) => E2(c, x, y, 5, 5, '#f4efe4', 0, '#d5ccbb'));
      for (let x = 106; x < 196; x += 10) for (let y = 140; y < 166; y += 9) E2(c, x, y, 1.5, 1.5, '#dcd3c1'); },
    top(c) { both(c, () => P(c, 'M124 60Q110 80 117 110Q111 124 121 136Q131 110 129 80Z', '#5a3a22'));
      P(c, 'M126 42Q124 12 150 10Q176 12 174 42Z', '#1d1a1e'); L(c, [127, 36, 173, 36], 4, '#b08a3e'); E2(c, 150, 46, 60, 12, '#1d1a1e', -.06);
      P(c, 'M132 36C100 14 78 38 88 66C96 48 110 40 136 42Z', '#f3eee4'); P(c, 'M134 38C112 26 98 40 100 56C108 46 118 42 138 42Z', '#b3343a'); }
  },
  rococo_f: {
    body(c) {
      P(c, 'M110 126Q150 118 190 126L188 152Q150 162 112 152Z', SK);
      P(c, 'M124 226C126 240 62 252 30 296C20 330 22 440 24 545L276 545C278 440 280 330 270 296C238 252 174 240 176 226Z', lg(c, 24, 276, ['#c47189', '#eaa4b6', '#f8c8d4', '#eaa4b6', '#c47189']));
      const pet = 'M146 238L154 238L214 545L86 545Z'; P(c, pet, '#fbf0e4');
      c.save(); c.clip(new Path2D(pet)); for (const y of [380, 420, 460, 500, 540]) for (let x = 60; x < 240; x += 18) { c.beginPath(); c.arc(x, y, 9, 0, PI); c.strokeStyle = '#e5c8b2'; c.lineWidth = 2; c.stroke(); } c.restore();
      for (let t = 0; t <= 1.001; t += .05) { E2(c, 146 - 60 * t, 238 + 307 * t, 6, 6, '#f8cfda'); E2(c, 154 + 60 * t, 238 + 307 * t, 6, 6, '#f8cfda'); }
      [[60, 360], [48, 450], [70, 520], [100, 300], [232, 340], [250, 430], [226, 505], [204, 300], [40, 330], [262, 320]].forEach(([x, y]) => { E2(c, x + 5, y + 4, 5, 3, '#7da07a', .5); E2(c, x, y, 5, 5, '#d6587a'); E2(c, x, y, 2, 2, '#f6aec0'); });
      P(c, 'M108 140Q150 150 192 140L184 176L176 226L150 252L124 226L116 176Z', '#eaa4b6');
      for (let x = 114; x <= 186; x += 6) E2(c, x, 146 + (1 - ((x - 150) / 40) ** 2) * 6, 3.6, 3.6, '#fdf8f2');
      P(c, 'M134 156L166 156L157 236L150 248L143 236Z', '#f9dde4');
      [[170, 11], [190, 9.5], [209, 8], [226, 6.5]].forEach(([y, s]) => bow(c, 150, y, s, '#d4648a'));
      both(c, () => { L(c, [110, 146, 104, 206], 22, '#eaa4b6'); L(c, [103, 218, 78, 262], 13, SK); E2(c, 74, 270, 8.5, 10, SK);
        E2(c, 104, 212, 16, 10, '#fdf8f2', 0, '#e1d6c8'); E2(c, 102, 224, 14, 9, '#f4ece2', 0, '#e1d6c8'); E2(c, 100, 235, 11, 8, '#fdf8f2', 0, '#e1d6c8'); });
    },
    neck(c) { L(c, [139, 110, 161, 110], 5, '#d4648a'); bow(c, 150, 112, 4, '#d4648a'); },
    top(c) { P(c, 'M122 78Q114 28 150 24Q186 28 178 78Q172 48 150 46Q128 48 122 78Z', '#ebe6e1');
      [128, 139, 150, 161, 172].forEach(x => E2(c, x, 31 + Math.abs(x - 150) * .3, 6, 5, '#f5f2ee', 0, '#cfc8c0'));
      both(c, () => { E2(c, 121, 64, 8, 5.5, '#f5f2ee', 0, '#cfc8c0'); E2(c, 121, 76, 8, 5.5, '#f5f2ee', 0, '#cfc8c0'); });
      E2(c, 134, 28, 4.5, 4.5, '#e17d9c'); E2(c, 141, 24, 3.5, 3.5, '#f2b6c7'); E2(c, 128, 24, 3, 2, '#7da07a', .6); }
  },
  rococo_m: {
    body(c) { const coat = '#9dbbd8';
      both(c, () => { P(c, 'M120 396L146 396L144 520L122 520Z', '#f3f0ea'); P(c, 'M114 516L148 516Q154 518 154 530L154 538L110 538Q108 524 114 516Z', '#1c1b1f');
        P(c, 'M110 528L119 528L119 540L110 540Z', '#c0313b'); P(c, 'M127 515L139 515L139 524L127 524Z', '#d9dde2'); });
      P(c, 'M114 270L186 270Q194 340 188 402L156 402L150 312L144 402L112 402Q106 340 114 270Z', coat);
      both(c, () => { L(c, [114, 398, 146, 398], 4, '#d8b45c'); });
      P(c, 'M110 232Q94 330 72 414L128 418L140 292L160 292L172 418L228 414Q206 330 190 232Z', lg(c, 72, 228, ['#7c9cbc', coat, '#bdd3e7', coat, '#7c9cbc']), '#d8b45c', 3);
      P(c, 'M128 136L172 136L178 300L160 324L150 312L140 324L122 300Z', '#f3e8cf');
      for (let y = 150; y < 300; y += 14) { E2(c, 138, y, 2.2, 2.2, '#e4a0b2'); E2(c, 162, y + 7, 2.2, 2.2, '#9cc0a0'); E2(c, 150, y, 2.3, 2.3, '#c9a35c'); }
      both(c, () => { P(c, 'M104 130Q120 130 132 138L126 300L112 304Q100 240 108 170Z', coat); L(c, [132, 138, 126, 300], 3, '#d8b45c'); P(c, 'M86 300Q100 292 120 296L118 312Q104 306 88 314Z', coat, '#d8b45c', 2); });
      both(c, () => { L(c, [108, 142, 100, 222, 98, 278], 24, coat); E2(c, 98, 312, 8.5, 11, SK); E2(c, 98, 298, 13, 8, '#fbf8f2', 0, '#ddd5c7'); P(c, 'M82 258L114 254L117 292L80 294Z', '#c6d9ea', '#d8b45c', 2.5); });
    },
    neck(c) { P(c, 'M138 104L162 104L162 118L138 118Z', '#fbf8f2'); P(c, 'M140 114L160 114Q174 148 150 178Q126 148 140 114Z', '#fbf8f2', '#ddd5c7', 1);
      for (let y = 126; y < 170; y += 10) { c.beginPath(); c.arc(150, y, 10 - (y - 126) / 8, 0, PI); c.strokeStyle = '#ddd5c7'; c.lineWidth = 1; c.stroke(); } },
    top(c) { P(c, 'M122 76Q118 32 150 30Q182 32 178 76Q172 52 150 50Q128 52 122 76Z', '#ece8e3');
      both(c, () => { E2(c, 120, 74, 9, 6, '#f5f2ee', 0, '#cfc8c0'); E2(c, 121, 88, 9, 6, '#f5f2ee', 0, '#cfc8c0'); });
      P(c, 'M118 38Q150 4 182 38Z', '#1c1b1e'); P(c, 'M96 46Q150 14 204 46Q176 40 150 60Q124 40 96 46Z', '#1c1b1e', '#d8b45c', 2.5); }
  },
  neo_f: {
    back(c) { E2(c, 150, 44, 15, 12, '#4a2e1c'); P(c, 'M96 214Q150 340 204 214L214 236Q150 372 86 236Z', '#a3262a'); },
    body(c) {
      P(c, 'M114 124Q150 116 186 124L188 150Q150 164 112 150Z', SK);
      P(c, 'M118 178C112 260 98 420 86 545L214 545C202 420 188 260 182 178Z', lg(c, 86, 214, ['#d6d2c9', '#f7f5f0', '#ffffff', '#f7f5f0', '#d6d2c9']));
      c.globalAlpha = .4; [[132, 192, 114, 540], [142, 192, 134, 540], [158, 192, 166, 540], [168, 192, 186, 540]].forEach(f => L(c, f, 1.5, '#c4beb3')); c.globalAlpha = 1;
      L(c, [89, 530, 211, 530], 3, '#c9a35c');
      P(c, 'M112 150Q150 164 188 150L190 180L110 180Z', '#f7f5f0');
      P(c, 'M110 172L190 172L190 182L110 182Z', '#6f93c4'); bow(c, 150, 177, 5, '#5a7fb2');
      both(c, () => { P(c, 'M80 216L104 222L96 420L70 414Z', '#a3262a'); L(c, [82, 218, 72, 412], 2, '#d6b25e'); L(c, [101, 222, 93, 418], 2, '#d6b25e');
        for (let x = 71; x <= 95; x += 3) L(c, [x, 416, x - 1, 430], 1.2, '#a3262a');
        L(c, [108, 150, 102, 210], 13, SK); L(c, [102, 196, 99, 222, 98, 296], 13.5, '#f1eadb'); E2(c, 98, 306, 8, 10.5, '#f1eadb');
        E2(c, 108, 144, 16, 13, '#f7f5f0', 0, '#ddd8cd'); L(c, [100, 138, 104, 152], 1, '#ddd8cd'); L(c, [110, 134, 110, 154], 1, '#ddd8cd'); });
    },
    neck(c) { c.beginPath(); c.arc(150, 118, 16, .35, PI - .35); c.strokeStyle = '#c9a35c'; c.lineWidth = 1.4; c.stroke(); E2(c, 150, 134, 3.2, 4, '#efe2cc', 0, '#c9a35c'); },
    top(c) { P(c, 'M124 72Q122 38 150 36Q178 38 176 72Q166 52 150 52Q134 52 124 72Z', '#4a2e1c');
      for (let x = 130; x <= 170; x += 8) E2(c, x, 50 + ((x - 150) / 20) ** 2 * 6, 4.5, 4, '#5a3826');
      both(c, () => { E2(c, 124, 64, 5, 6, '#5a3826'); E2(c, 125, 75, 4.5, 5, '#5a3826'); });
      c.beginPath(); c.moveTo(124, 56); c.quadraticCurveTo(150, 34, 176, 56); c.strokeStyle = '#d4af37'; c.lineWidth = 4; c.stroke(); }
  },
  neo_m: {
    body(c) { const navy = '#1f2c4a';
      both(c, () => P(c, 'M106 240L132 246L126 412L102 404Z', navy));
      P(c, 'M114 250L186 250Q192 320 188 388L156 388L150 300L144 388L112 388Q108 320 114 250Z', '#e6d7b4');
      both(c, () => { P(c, 'M114 378L132 390L148 378L146 528L118 528Z', '#141414'); L(c, [124, 396, 122, 520], 3, '#3a3a3a');
        P(c, 'M129 388L136 388L134 404L131 404Z', '#c9a35c'); P(c, 'M112 522L150 522Q156 524 156 534L156 540L108 540Q106 528 112 522Z', '#141414'); });
      P(c, 'M124 136L176 136L178 258L122 258Z', '#f1ead8'); for (let y = 150; y < 255; y += 16) E2(c, 150, y, 2, 2, '#bfae86');
      both(c, () => { P(c, 'M104 130Q120 128 138 148L134 238L116 246Q104 200 108 160Z', navy); P(c, 'M126 126L142 150L136 196L122 166Z', '#2c3d63'); [182, 206, 230].forEach(y => E2(c, 128, y, 2.8, 2.8, '#d4af37')); });
      both(c, () => { L(c, [108, 140, 100, 222, 98, 292], 22, navy); E2(c, 98, 308, 8.5, 11, SK); E2(c, 98, 297, 9, 4, '#f4f0e6'); });
    },
    neck(c) { both(c, () => P(c, 'M124 128L128 98L140 104L140 128Z', '#1f2c4a')); P(c, 'M134 104Q150 110 166 104L168 132Q150 140 132 132Z', '#fbf8f2'); P(c, 'M144 128L156 128L153 152L147 152Z', '#efe9dc'); },
    top(c) { P(c, 'M122 80Q116 36 150 33Q184 36 178 80Q176 58 168 50Q160 62 150 52Q140 62 132 52Q124 60 122 80Z', '#4a3020'); both(c, () => P(c, 'M122 70L127 70L127 92L123 90Z', '#4a3020')); }
  }
};

function head(c) {
  E2(c, 123, 74, 4.5, 7, SK2); E2(c, 177, 74, 4.5, 7, SK2);
  const f = state.face;
  if (f && f.ready()) {
    c.save(); c.beginPath(); c.ellipse(150, 70, 25, 31, 0, 0, PI * 2); c.clip(); c.fillStyle = SK; c.fill();
    const sw = f.w(), sh = f.h(), k = Math.max(50 / sw, 62 / sh) * state.zoom, dw = sw * k, dh = sh * k;
    if (f.mirror) { c.translate(300, 0); c.scale(-1, 1); }
    c.drawImage(f.el, 150 - dw / 2 + (f.mirror ? -state.ox : state.ox), 70 - dh / 2 + state.oy, dw, dh); c.restore(); return;
  }
  E2(c, 150, 70, 25, 31, SK);
  const g = c.createRadialGradient(142, 60, 4, 150, 72, 32); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(150,90,60,.18)'); E2(c, 150, 70, 25, 31, g);
  E2(c, 141, 74, 2.4, 3, '#3b2a24'); E2(c, 159, 74, 2.4, 3, '#3b2a24');
  E2(c, 137, 85, 5, 3, 'rgba(230,120,120,.25)'); E2(c, 163, 85, 5, 3, 'rgba(230,120,120,.25)');
  c.beginPath(); c.arc(150, 88, 5, .2, PI - .2); c.strokeStyle = '#b5606a'; c.lineWidth = 1.6; c.stroke();
}
function figure(c, era, g) {
  const k = COST[era + '_' + g]; c.lineJoin = 'round'; c.lineCap = 'round';
  k.back && k.back(c);
  P(c, 'M139 90L161 90L163 130L137 130Z', SK); P(c, 'M139 96L161 96L161 104Q150 110 139 104Z', 'rgba(150,90,60,.18)');
  k.body(c); k.neck && k.neck(c); head(c); k.top && k.top(c);
}
function decor(c, W, H, era) {
  c.save();
  if (era === 'baroque') { c.globalAlpha = .09; c.fillStyle = '#c9a35c'; for (let y = 40; y < H; y += 70) for (let x = (y / 70 % 2) * 35; x < W + 35; x += 70) { for (let a = 0; a < 4; a++) { c.beginPath(); c.arc(x + Math.cos(a * PI / 2) * 10, y + Math.sin(a * PI / 2) * 10, 9, 0, 7); c.fill(); } } }
  else if (era === 'rococo') { c.strokeStyle = 'rgba(212,100,138,.35)'; c.lineWidth = W * .006; for (let i = 0; i < 5; i++) { const x0 = i * W / 5; c.beginPath(); c.arc(x0 + W / 10, H * .15, W / 10, 0, PI); c.stroke(); c.fillStyle = 'rgba(214,88,122,.45)'; c.beginPath(); c.arc(x0, H * .15, W * .012, 0, 7); c.fill(); } }
  else if (era === 'neo') { c.fillStyle = 'rgba(30,43,72,.12)'; [W * .06, W * .94 - W * .08].forEach(x => { c.fillRect(x, H * .2, W * .08, H * .72); c.fillRect(x - W * .015, H * .19, W * .11, H * .02); });
    c.strokeStyle = 'rgba(30,43,72,.25)'; c.lineWidth = W * .006; const s = W * .04, y = H * .975; c.beginPath(); for (let x = 0; x < W; x += s * 2) { c.moveTo(x, y); c.lineTo(x, y - s); c.lineTo(x + s * 1.4, y - s); c.lineTo(x + s * 1.4, y - s * .4); c.lineTo(x + s * .7, y - s * .4); } c.stroke(); }
  else { c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 1; for (let x = 0; x < W; x += W / 12) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } }
  c.restore();
}
function scene2d(c, W, H, st) {
  const E = ERA[st.era], gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, E.bg[0]); gr.addColorStop(1, E.bg[1]); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  decor(c, W, H, st.era);
  c.fillStyle = E.ink; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.font = `700 ${W * .1}px ${SERIF}`; c.fillText(E.name, W / 2, H * .1);
  c.globalAlpha = .8; c.font = `500 ${W * .04}px ${SANS}`; c.fillText(E.range, W / 2, H * .138); c.globalAlpha = 1;
  const s = Math.min(W * .84 / 300, H * .74 / 560), ox = W / 2 - 150 * s, oy = H * .955 - 545 * s;
  c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(W / 2, oy + 541 * s, 130 * s, 12 * s, 0, 0, 7); c.fill();
  c.save(); c.translate(ox, oy); c.scale(s, s); figure(c, st.era, st.g); c.restore();
}
/** 把鏡子畫面畫到任一個 canvas（3D 螢幕和大視窗共用）。 */
function draw(c, W, H) {
  const cur = { era: state.era, g: state.g };
  if (state.p < 1 && state.prev) {
    const e = ease(state.p), y = H * e; scene2d(c, W, H, state.prev); c.save(); c.beginPath(); c.rect(0, 0, W, y); c.clip(); scene2d(c, W, H, cur); c.restore();
    const g = c.createLinearGradient(0, y - 30, 0, y + 30); g.addColorStop(0, 'rgba(255,225,150,0)'); g.addColorStop(.5, 'rgba(255,235,180,.9)'); g.addColorStop(1, 'rgba(255,225,150,0)'); c.fillStyle = g; c.fillRect(0, y - 30, W, 60);
    for (let i = 0; i < 14; i++) { const x = (i * 97 + state.t0) % W, yy = y + Math.sin(i * 1.7 + e * 9) * 22; c.fillStyle = 'rgba(255,246,214,.9)'; c.beginPath(); c.arc(x, yy, W * .006, 0, 7); c.fill(); }
  } else scene2d(c, W, H, cur);
  const sh = c.createLinearGradient(0, 0, W, H); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(.42, 'rgba(255,255,255,.07)'); sh.addColorStop(.5, 'rgba(255,255,255,0)'); c.fillStyle = sh; c.fillRect(0, 0, W, H);
}
/** 人形座標 1 單位 = 畫面上幾 px（拖曳調整臉部位置時用）。 */
const unit = (W, H) => Math.min(W * .84 / 300, H * .74 / 560);

return { ERA, COSTUME, state, draw, unit };
})();
