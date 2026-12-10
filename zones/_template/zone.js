/* =====================================================================
   展區範本：複製整個 _template 資料夾，改名成你的展區（例如 zones/zone1），
   再照 README.md「新增一個展區」的步驟接上。

   座標是「你這個展區自己的座標」：展區中心是 (0,0)，單位公尺，北方是 -z、東方是 +x。
   以展區一（layout.js 裡 size: [12, 10]）為例：東西 -6～6、南北 -5～5。
   ===================================================================== */
(function () {
const PI = Math.PI;
const IMG = 'zones/zone1/img/';   // ← 改成你的資料夾

Exhibit.zone('zone-1', {          // ← 要和 layout.js 裡的 id 一樣
  sub: '展區副標題',               // 顯示在名稱下方
  height: 4.5,                    // 牆高（公尺）
  wallColor: '#3b2f4a',           // 牆的顏色
  // floorColor: '#5a5048',       // 不寫就是木地板
  start: 'center',                // 一進來站在哪個視角

  /* 牆：[x1, z1, x2, z2, 選項]
     選項：h 高度、y0 離地高度（門上方的橫樑用）、t 厚度、color 顏色、map:'dash' 在小地圖畫虛線
     注意：和隔壁展區「共用的那面牆」只要一邊蓋就好。
     展區一的東牆（x = 6）就是展區二的西牆，已經由展區二蓋好，門也留好了，所以這裡不用蓋。 */
  walls: [
    [-6.15, -5, 6, -5],   // 北牆
    [-6.15, 5, 6, 5],     // 南牆
    [-6, -5, -6, 5]       // 西牆
  ],

  /* 走路時可以穿過的開口（門的中心點）。這裡是通往展區二的門 */
  portals: [[6, 2]],

  /* 視角：label 會變成右上角的按鈕；yaw 0＝面向北，π/2＝面向西，-π/2＝面向東，π＝面向南 */
  views: {
    center: { label: '展廳中央', x: 0, z: 0, yaw: 0, pitch: 0 }
  },

  /* 畫作：
     pos  ：掛的位置 [x, z]，離牆面往內約 0.2（例：西牆 x=-6 → 寫 -5.8）
     face ：畫面朝向 E 朝東 / W 朝西 / N 朝北 / S 朝南（掛在西牆的畫朝東 → 'E'）
     w    ：畫面寬度（公尺），高度會依圖片比例自動算
     tag / tagSub / color：說明牌與小地圖上的分類標籤與顏色（可省略） */
  art: [
    { id: 'example', img: IMG + 'example.jpg', pos: [0, -4.8], face: 'S', w: 2,
      tag: '分類', tagSub: '年代', color: '#8f2436',
      title: '作品名稱', titleEn: 'English Title', artist: '畫家', artistEn: 'Artist Name',
      year: '1700', medium: '油彩、畫布', size: '100 × 80 cm', location: '收藏地點',
      desc: '一兩句作品介紹。' }
  ],

  /* 小地圖上的文字與標記（座標同上） */
  mapLabels: [{ x: 6.4, z: 2.3, text: '展區二', anchor: 'start' }],
  mapMarks: [],

  /* 牆上文字牌、裝置等其他東西寫在這裡（不需要可以整段刪掉） */
  build(ctx) {
    // 文字牌：ctx.sign(寬, 高, 畫法, [x, y, z], 轉向)；轉向 0＝朝南、PI＝朝北、PI/2＝朝東、-PI/2＝朝西
    ctx.sign(3, 1.2, (c, W, H) => {
      c.fillStyle = '#e8e0d0'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#1f1a14'; c.font = `700 120px ${ctx.SERIF}`; c.textBaseline = 'middle';
      c.fillText('展區一', 60, H / 2);
    }, [-5.84, 1.8, 0], PI / 2);

    // 可點擊的物件：ctx.clickable(物件, { tip: '滑過時的文字', onClick() { ... } })
    // 每一格畫面都要做的事：ctx.onFrame((時間, 間隔秒數) => { ... })
    // 其他可用：ctx.THREE、ctx.group（把 3D 物件 add 進來）、ctx.mat(顏色)、ctx.texture(寬,高,畫法)、ctx.goView('center')、ctx.toast('文字')
  }
});
})();
