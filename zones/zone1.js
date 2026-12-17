(() => {
  const pi = Math.PI;
  
  const view = (label, x, z, yaw = 0, pitch = 0) => ({ label, x, z, yaw, pitch });
  const art = [
  {
    "id": "first1",
    "desc": "愛與美的女神維納斯從海浪中誕生，乘著貝殼被西風之神吹送上岸，時序女神正要為她披上花袍。波提切利借用古典雕像「含羞的維納斯」的姿態，以優雅修長的線條，把神話化為文藝復興的理想之美。",
    "question": "她以手遮掩身體，卻站在畫面正中央。這個姿態是為了誰而擺？",
    "tag": "神話中的她",
    "title": "維納斯的誕生",
    "titleEn": "The Birth of Venus",
    "artist": "桑德羅・波提切利",
    "artistEn": "Sandro Botticelli",
    "year": "約1485年",
    "period": "義大利早期文藝復興",
    "medium": "畫布蛋彩（Tempera on canvas）",
    "size": "172.5 × 278.5 cm",
    "location": "義大利佛羅倫斯烏菲茲美術館（Uffizi Galleries）",
    "img": "zones/first/1.jpg",
    "pos": [
      -9.95,
      3.83
    ],
    "face": "S",
    "w": 2.65,
    "y3d": 1.85,
    "distance": 2.65
  },
  {
    "id": "first2",
    "desc": "身穿橄欖枝紋長袍的智慧女神帕拉斯，輕輕抓住半人馬的頭髮，象徵理性馴服本能與慾望。這件作品與梅迪奇家族關係密切，女神的形象也承載了贊助者的寓意。",
    "question": "女神抓住半人馬的頭髮。這幅畫裡，掌握力量的是誰？",
    "tag": "神話中的她",
    "title": "帕拉斯與半人馬",
    "titleEn": "Pallas and the Centaur",
    "artist": "桑德羅・波提切利",
    "artistEn": "Sandro Botticelli",
    "year": "約1480–1485年",
    "period": "義大利早期文藝復興",
    "medium": "畫布蛋彩",
    "size": "207 × 148 cm",
    "location": "義大利佛羅倫斯烏菲茲美術館",
    "source": "https://www.uffizi.it/en/artworks/pallas-and-the-centaur",
    "img": "zones/first/2.jpg",
    "pos": [
      -5.76,
      -1.25
    ],
    "face": "W",
    "w": 1.45,
    "y3d": 1.96,
    "distance": 3.4
  },
  {
    "id": "first3",
    "desc": "柑橘林中，維納斯站在畫面中央；右側西風之神追逐寧芙克洛里斯，使她化身為花神芙蘿拉，左側美惠三女神牽手共舞。畫中描繪了數百種花草，是文藝復興神話畫的經典。",
    "question": "花神、美惠三女神與維納斯一字排開，你的目光最先停在誰身上？",
    "tag": "神話中的她",
    "title": "春",
    "titleEn": "Primavera / Allegory of Spring",
    "artist": "桑德羅・波提切利",
    "artistEn": "Sandro Botticelli",
    "year": "約1480年",
    "period": "義大利早期文藝復興",
    "medium": "木板油性蛋彩（Tempera grassa on wood）",
    "size": "207 × 319 cm",
    "location": "佛羅倫斯烏菲茲美術館",
    "img": "zones/first/3.jpg",
    "pos": [
      -14.14,
      -2.35
    ],
    "face": "E",
    "w": 2.75,
    "y3d": 1.86,
    "distance": 3.25
  },
  {
    "id": "first4",
    "desc": "這幅祭壇畫原屬佛羅倫斯萬聖教堂。喬托讓聖母端坐寶座，以厚實的身體量感擺脫拜占庭繪畫的扁平樣式，同時依地位放大她的尺寸，使她成為信眾仰望的中心。",
    "question": "聖母遠比身旁的天使與聖人巨大。畫家如何用尺寸告訴你她的地位？",
    "tag": "宗教中的她",
    "title": "莊嚴聖母",
    "titleEn": "Ognissanti Maestà",
    "artist": "喬托・迪・邦多內",
    "artistEn": "Giotto di Bondone",
    "year": "約1300–1305年",
    "period": "義大利十四世紀初",
    "medium": "金底木板蛋彩",
    "size": "325 × 204 cm",
    "location": "義大利佛羅倫斯烏菲茲美術館",
    "source": "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-and-saints-ognissanti-maesta",
    "img": "zones/first/4.jpg",
    "pos": [
      3.04,
      -7.5
    ],
    "face": "W",
    "w": 1.52,
    "y3d": 2.3,
    "distance": 3.5
  },
  {
    "id": "first5",
    "desc": "綠色帷幕向兩側拉開，聖母抱著聖子踏雲而來，兩旁是教宗西斯篤二世與聖芭芭拉。畫面下方兩位托腮的小天使，後來成為流傳最廣的藝術圖像之一。",
    "question": "聖母抱著聖子走向你。她的目光落在你身上，還是更遠的地方？",
    "tag": "宗教中的她",
    "title": "西斯廷聖母",
    "titleEn": "The Sistine Madonna",
    "artist": "拉斐爾・聖齊奧",
    "artistEn": "Raphael Sanzio",
    "year": "1512–1513年",
    "period": "盛期文藝復興（High Renaissance）",
    "medium": "畫布油彩（Oil on canvas）",
    "size": "269.5 × 201 cm",
    "location": "德國德勒斯登歷代大師畫廊（Gemäldegalerie Alte Meister）",
    "img": "zones/first/5.jpg",
    "pos": [
      3.04,
      -3.35
    ],
    "face": "W",
    "w": 1.72,
    "y3d": 2.3,
    "distance": 3.5
  },
  {
    "id": "first6",
    "desc": "在這幅圓形畫中，天使為聖母舉起星冠，她手持羽毛筆，在書頁上寫下《聖母頌》的經文。波提切利以細緻的金線與柔和的面容，塑造出神聖又溫婉的聖母形象。",
    "question": "天使為她加冕，她低頭書寫。她是被讚頌的對象，還是書寫的人？",
    "tag": "宗教中的她",
    "title": "聖母頌",
    "titleEn": "Madonna of the Magnificat",
    "artist": "桑德羅・波提切利",
    "artistEn": "Sandro Botticelli",
    "year": "約1483年",
    "period": "義大利早期文藝復興",
    "medium": "木板蛋彩",
    "size": "直徑 118 cm",
    "location": "義大利佛羅倫斯烏菲茲美術館",
    "source": "https://www.uffizi.it/en/artworks/botticelli-madonna-of-the-magnificat",
    "img": "zones/first/6.jpg",
    "pos": [
      3.04,
      0.45
    ],
    "face": "W",
    "w": 1.85,
    "y3d": 2.3,
    "distance": 3.35
  },
  {
    "id": "first7",
    "desc": "夏娃從樹上摘下果實遞給亞當，一旁引誘她的蛇被畫成帶有女性頭部、以蜥蜴般後腿站立的生物。這件小型木板畫原是二聯畫的左翼，清楚呈現了將原罪歸於女性的傳統觀念。",
    "question": "夏娃伸手摘下果實。這幅畫讓誰為人類的墮落負責？",
    "tag": "宗教中的她",
    "title": "墮落",
    "titleEn": "The Fall / The Fall of Man",
    "artist": "雨果・凡・德・古斯",
    "artistEn": "Hugo van der Goes",
    "year": "約1467–1470年代，確切年代存在不同說法",
    "period": "早期尼德蘭繪畫（Early Netherlandish Painting）",
    "medium": "橡木板油彩（Oil on oak panel）",
    "size": "約33.8 × 23 cm",
    "location": "奧地利維也納藝術史博物館（Kunsthistorisches Museum）",
    "img": "zones/first/7.jpg",
    "pos": [
      -3.2,
      5.67
    ],
    "face": "S",
    "w": 1.15,
    "y3d": 1.78,
    "distance": 2.8
  },
  {
    "id": "first8",
    "desc": "一般認為畫中人是拉斐爾鍾愛的女子。畫家以大量篇幅描繪金白色的華麗衣袖與頭紗，頭紗在當時象徵已婚女性的身分，讓這幅肖像游移在真實女子與理想之美之間。",
    "question": "華麗的衣袖幾乎佔滿畫面。這幅肖像想讓你記住她的什麼？",
    "tag": "肖像畫中的她",
    "title": "披紗中的少女",
    "titleEn": "La Velata / Woman with a Veil",
    "artist": "拉斐爾・聖齊奧",
    "artistEn": "Raphael Sanzio",
    "year": "約1512–1515年",
    "period": "盛期文藝復興",
    "medium": "畫布油彩",
    "size": "82 × 60.5 cm",
    "location": "義大利佛羅倫斯碧提宮帕拉蒂納美術館",
    "source": "https://www.uffizi.it/en/artworks/woman-with-a-veil",
    "img": "zones/first/8.jpg",
    "pos": [
      5.58,
      -2.07
    ],
    "face": "S",
    "w": 1.26,
    "y3d": 1.78,
    "distance": 3
  },
  {
    "id": "first9",
    "desc": "畫中人被認為是米蘭公爵盧多維科・斯福爾札的情人切奇利亞・加萊拉尼。她懷中的白鼬象徵純潔，也暗指公爵本人；達文西讓人物轉身望向畫外，打破了當時側面肖像的慣例。",
    "question": "她和懷裡的銀鼠同時轉向一旁。畫框之外，誰吸引了她的目光？",
    "tag": "肖像畫中的她",
    "title": "抱銀鼠的女子",
    "titleEn": "Lady with an Ermine",
    "artist": "李奧納多・達文西",
    "artistEn": "Leonardo da Vinci",
    "year": "約1489–1490年",
    "period": "義大利文藝復興",
    "medium": "胡桃木板油彩（Oil on walnut panel）",
    "size": "約54.8 × 40.3 cm",
    "location": "波蘭克拉科夫恰爾托雷斯基博物館（Czartoryski Museum）",
    "img": "zones/covers/ermine.jpg",
    "pos": [
      12.05,
      -4.97
    ],
    "face": "S",
    "w": 1.2,
    "y3d": 1.78,
    "distance": 2.32
  },
  {
    "id": "first10",
    "desc": "一般認為畫中人是佛羅倫斯絲綢商人之妻麗莎・格拉迪尼。達文西以暈塗法柔化輪廓，使她的微笑若隱若現，並將這幅畫帶在身邊修改多年，直到晚年。",
    "question": "無論你站在哪裡，她似乎都在看你。此刻，是誰在看誰？",
    "tag": "肖像畫中的她",
    "title": "蒙娜麗莎",
    "titleEn": "La Joconde / Mona Lisa",
    "artist": "李奧納多・達文西",
    "artistEn": "Leonardo da Vinci",
    "year": "1503–1519年",
    "period": "義大利文藝復興",
    "medium": "白楊木板油彩",
    "size": "79.4 × 53.4 cm",
    "location": "法國巴黎羅浮宮",
    "source": "https://collections.louvre.fr/ark:/53355/cl010062370",
    "img": "zones/first/10.jpg",
    "pos": [
      12.02,
      0.91
    ],
    "face": "S",
    "w": 1.19,
    "y3d": 1.8,
    "distance": 3
  },
  {
    "id": "first11",
    "desc": "安圭索拉是文藝復興時期少數享有國際聲譽的女畫家，後來進入西班牙宮廷任職。她在畫中正描繪聖母與聖子，以專業畫家的身分凝視觀者，從被畫的對象成為握有畫筆的人。",
    "question": "她握著畫筆回望你。當女性成為作畫的人，觀看的位置改變了嗎？",
    "tag": "肖像畫中的她",
    "title": "畫架前的自畫像",
    "titleEn": "Self-Portrait at the Easel",
    "artist": "蘇豐尼斯巴・安圭索拉",
    "artistEn": "Sofonisba Anguissola",
    "year": "約1556年",
    "period": "義大利文藝復興晚期",
    "medium": "畫布油彩（Oil on canvas）",
    "size": "66 × 57 cm",
    "location": "波蘭蘭楚特城堡博物館（Łańcut Castle）",
    "img": "zones/first/11.jpg",
    "pos": [
      6.38,
      -9.04
    ],
    "face": "S",
    "w": 1.48,
    "y3d": 1.78,
    "distance": 3
  }
];
  // 落地乾燥花境，以共用幾何實例繪製枝條、穗粒與紙質花瓣。
  function addBotanicals(ctx){
    const T=ctx.THREE, V=(...args)=>new T.Vector3(...args);
    const parts=[[],[],[]], up=V(0,1,0);
    let seed=622;
    const rand=()=> (seed=seed*16807%2147483647)/2147483647;

    function part(k,p,axis,r,length,d,color){

      const q=new T.Quaternion().setFromUnitVectors(up,axis.clone().normalize());
      parts[k].push([new T.Matrix4().compose(p,q,V(r,length,d)),new T.Color(color).convertSRGBToLinear()]);
    }
    function stem(p,b,r,color){
      const diff=b.clone().sub(p);
      part(0,p.clone().lerp(b,.5),diff,r,diff.length(),r,color);
    }
    // 《春》下方連續花境。s 從觀眾左側向右，depth 從牆面往走道。
    const choose=a=>a[Math.floor(rand()*a.length)];
    const root=(s,depth)=>V(-14.19+depth,.032,-2.35-s);
    const height=s=>.46+.67*Math.exp(-((s+2.18)**2)/.35)+.59*Math.exp(-((s-2.65)**2)/.19)+.08*Math.sin(5*s);
    const grass=['#c39757','#8c663c','#c7a879','#755b35','#a99658'];
    const greens=['#7f8558','#6b754c','#b5ae79','#757451','#97855c'];
    const zAxis=V(0,0,1);
    const soil=new T.Mesh(new T.BoxGeometry(.666,.069,6.81),ctx.mat('#211911'));
    soil.position.set(-13.86,.035,-2.35);
    ctx.group.add(soil);
    // 枯葉與細草連成低矮的底層，前緣隨位置起伏。
    for(let i=0;i<670;i++){
      const s=rand()*6.50-3.25, d=.095+rand()*(.395+.042*Math.sin(4*s));
      const p=root(s,d);
      part(2,p,up,.092,.045+rand()*.069,.108,choose(['#51432a','#45321f','#635432','#504628']));
      const a=V((rand()-.32)*.58,.54+rand(),rand()*1.6-.8).normalize();
      const len=(.08+.14*rand())*(1.25-d);
      part(1,p.clone().addScaledVector(a,len*.74),a,.014,len,.031,choose(greens));
    }
    function sprout(s,d,h){
      const p=root(s,d),end=p.clone().add(V((rand()-.4)*.14,h,(rand()-.5)*.32));
      const mid=p.clone().lerp(end,.56);mid.z+=.07*(rand()-.5);
      stem(p,mid,.0035,choose(grass));stem(mid,end,.0027,choose(grass));
      return end;
    }
    // 燕麥、兔尾草和高穗在後排，畫框下方維持低植栽。
    for(let i=0;i<270;i++){
      const s=rand()*6.44-3.22,d=.115+.26*rand();
      const end=sprout(s,d,height(s)*(.5+.48*rand()));
      const a=V(.08,1,rand()*.72-.36).normalize();
      if(i%3===0){
        part(1,end,a,.021,.071,.022,choose(['#ead4ad','#e6c288','#fff1cf']));
      }else{
        const col=choose(grass);
        for(let k=0;k<8;k++){
          const p=end.clone().addScaledVector(a,-.016*k);
          const axis=a.clone().addScaledVector(zAxis,k%2?.48:-.48).normalize();
          part(1,p,axis,.009,.029,.01,col);
          if(k<3)stem(p,p.clone().addScaledVector(axis,.087),.0012,'#edc88b');
        }
      }
    }
    // 不規則的滿天星花雲
    for(let i=0;i<72;i++){
      const s=choose([-2.8,-1.74,-.65,.56,1.93,2.8])+.65*(rand()-.5);
      const p=sprout(s,.16+rand()*.24,height(s)*(.36+.35*rand()));
      for(let k=0;k<8;k++){
        const b=p.clone().add(V(rand()*.13-.06,rand()*.135,rand()*.22-.11));
        stem(p,b,.0017,'#a28a5a');
        part(2,b,up,.014,.012,.015,choose(['#fff1d7','#eadbbe','#e6d2ac']));
      }
    }
    // 麥稈菊以花色成片分布，花冠朝向和大小各異。
    for(const [center,n,col] of [[-2.76,10,'#d37a47'],[-2.1,12,'#f2c977'],[-1.48,9,'#ad4430'],[-.89,7,'#f8dcac'],[-.15,8,'#de9950'],[.6,11,'#c05537'],[1.31,8,'#f7dba5'],[2.13,10,'#b95132'],[2.74,13,'#e7ae61']]){
      for(let j=0;j<n;j++){
        const s=center+rand()*.69-.345, d=.27+rand()*.31;
        const p=sprout(s,d,height(s)*(.35+.5*rand())*(1.32-d));
        const normal=V(.46+rand()*.6,.26+rand(),rand()*1.4-.7).normalize();
        const u=up.clone().cross(normal).normalize(),v=normal.clone().cross(u);
        const r=.038+rand()*.045;
        for(let layer=0;layer<2;layer++) for(let k=0;k<12;k++){
          const theta=(k+layer*.5)*pi/6;
          const a=u.clone().multiplyScalar(Math.cos(theta)).addScaledVector(v,Math.sin(theta));
          const size=r*(1-.26*layer)*(.91+.16*rand());
          const b=p.clone().addScaledVector(a,size*.56).addScaledVector(normal,.009*layer);
          part(1,b,a.addScaledVector(normal,.33*layer-.1),.19*r,.54*size,.13*r,col);
        }
        part(2,p.clone().addScaledVector(normal,.019),normal,.31*r,.23*r,.31*r,choose(['#8a421c','#c07a22','#713619']));
      }
    }
    [new T.CylinderGeometry(1,1,1,6),new T.SphereGeometry(1,6,4),new T.IcosahedronGeometry(1,0)].forEach((geo,i)=>{
      const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial({emissive:0x080401}),parts[i].length);
      parts[i].forEach(([matrix,color],j)=>{mesh.setMatrixAt(j,matrix);mesh.setColorAt(j,color);});
      // 實例位置分散在花圃內，使用整座花圃的包圍球，讓其他視角可以略過它。
      geo.boundingSphere=new T.Sphere(V(-13.86,.7,-2.35),3.8);
      mesh.frustumCulled=true;
      ctx.group.add(mesh);
    });
  }
  Exhibit.zone('zone-1', {
    sub: '西元前至 16 世紀｜神話・宗教・肖像中的她',
    wallColor: '#1a252a',
    floorColor: '#79736c',
    start: 'entrance',
    walls: [
      [-14.35,-9.25,2.35,-9.25,{t:.27}],[14.35,-9.25,14.35,9.25],
      [-14.35,-9.25,-14.35,9.25],
      [-13.51,-5.77,-13.51,1.07,{t:.052,h:.075}],
      [-14.2,-5.77,-13.51,-5.77,{t:.052,h:.075}],
      [-14.2,1.07,-13.51,1.07,{t:.052,h:.075}],
      [-14.35,6.75,-12.95,6.75],[-6.45,6.75,-5.55,6.75],
      [-14.35,9.25,14.35,9.25],
      [-5.55,-5.15,-5.55,9.25], [3.25,-9.25,3.25,2.5],
      [-12.3,3.47,-7.6,3.47,{t:.6,h:3.25}],
      [-5.55,5.31,-.86,5.31,{t:.6,h:3.25}],
      [3.25,-2.43,7.94,-2.43,{t:.6,h:3.25}],
      [9.75,-5.33,14.35,-5.33,{t:.6,h:3.25}],
      [9.65,0.55,14.35,0.55,{t:.6,h:3.25}]
    ],
    portals: [[-9.7,8],[-9.7,6.75],[-13.27,4.35],[-13.27,2.55],[-6.6,4.35],[-6.6,2.55],
      [-5.55,-7.05],[-.8,7.25],[3.25,4.45],[8.79,1.45],[8.79,-7.15],[12,-9.25]],
    views: {
      entrance:view('入口',-9.95,8.57),
      myth:view('神話',-10.5,-2.35,pi/2),
      faith:view('宗教',-.6,-3.35,-pi/2,.22),
      eve:view('夏娃',-3.2,8.5,0,.12),
      portraits:view('肖像',12.05,-2.45,0,.14),
      mirror:view('鏡子',8.78,4.7,pi),
      exit:view('往第二區',12,-7.25)
    },
    mapLabels:[{x:-10,z:-4.25,text:'神話'},{x:-1,z:-5.25,text:'宗教'},{x:8.3,z:4.3,text:'肖像'}],
    mapMarks:[{x:-9.7,z:6.75,w:6.5,h:.2,color:'#264c77'},{x:-.8,z:7.35,w:.2,h:3.8,color:'#264c77'},{x:8.78,z:9.05,w:7.7,h:.2,color:'#ed9c45'}],
    art,
    build(ctx) {
      const T = ctx.THREE;
      // 第一展區導覽牌，置於維納斯展牆北面。
      const { sign, SERIF, SANS } = ctx;
      sign(3.1, 1.95, (c, W, H) => {
        c.fillStyle = '#e8e0d0'; c.fillRect(0, 0, W, H); c.fillStyle = '#1f1a14'; c.textBaseline = 'top';
        c.font = `700 120px ${SERIF}`; c.fillText('第一展區', 70, 70); c.font = `500 56px ${SERIF}`; c.fillStyle = '#5a4a36'; c.fillText('西元前至 16 世紀', 72, 220);
        c.font = `400 38px ${SANS}`; c.fillStyle = '#2b241c';
        ['神話中的她、宗教中的她、肖像畫中的她：', '從海上誕生的維納斯、懷抱聖子的聖母，', '到畫架前描繪自己的女畫家。', '十一件作品，邀你思考誰在看她，', '又是誰出資、創作，決定她的模樣。'].forEach((s, i) => c.fillText(s, 72, 310 + i * 52, W - 130));
      }, [-9.95, 1.75, 3.152], pi);

      // 只對第一展區烘焙牆面與地面光照，避免多盞即時燈穿過隔牆。
      const solid = map => new T.MeshBasicMaterial({map,toneMapped:false});
      // 共用牆僅覆蓋朝向第一展區的一側，不改動隔壁展廳。
      for(const [x,w,h,y] of [[-2.3,24.1,4.5,2.25],[12.05,4.6,1.5,3.75]]){
        const skin=new T.Mesh(new T.BoxGeometry(w,h,.008),ctx.mat('#151a1d'));
        skin.position.set(x,y,-9.093);
        ctx.group.add(skin);
      }
      const objects=ctx.group.children.slice();
      const panels=objects.filter(o=>o.isGroup && o.userData.kind==='art');
      const walls=objects.filter(o=>o.isMesh && o.geometry.type==='BoxGeometry');
      const pools=[];
      const iron=ctx.mat('#121518',{metalness:.22});
      const lens=new T.MeshBasicMaterial({color:'#ffebc7',toneMapped:false});
      const v=(x,y,z)=>new T.Vector3(x,y,z);
      function bulb(r,len,material,base,dir){
        const m=new T.Mesh(new T.CylinderGeometry(r,r,len,16),material);
        m.position.copy(base);
        m.quaternion.setFromUnitVectors(v(0,1,0),dir);
        ctx.group.add(m);
      }
      panels.forEach((panel,i)=>{
        const a=art[i], religious=i>=3 && i<=5;
        const [rim,liner,picture,halo,label]=panel.children;
        halo.visible=false;
        const power = i === 6 ? .34 : religious ? .85 : i === 0 ? .78 : .64;
        picture.material.emissiveIntensity=power;
        rim.material=ctx.mat('#cc9953',{metalness:.34,roughness:.5,emissive:'#382208',emissiveIntensity:power});
        label.material.emissiveMap=label.material.map;
        label.material.emissive.setHex(0xffffff);
        label.material.emissiveIntensity=.28;
        const normal=v(0,0,1).applyQuaternion(panel.quaternion);
        const p=panel.position;
        const base=p.clone().addScaledVector(normal,i===0?1.33:1.57);
        base.y=4.26;
        const dir=p.clone().sub(base).normalize();
        bulb(.023,.24,iron,base.clone().add(v(0,.12,0)),v(0,1,0));
        bulb(.091,.26,iron,base,dir);
        bulb(.074,.009,lens,base.clone().addScaledVector(dir,.132),dir);
        pools.push({p,normal,w:a.w,h:a.h,faith:religious,power,spring:i===2});
      });
      // 在以公尺為單位的畫布上疊出有柔邊的橢圓光斑。
      function pool(c,x,y,rx,ry,stops){
        c.save(); c.translate(x,y); c.scale(rx,ry);
        const g=c.createRadialGradient(0,0,0,0,0,1);
        stops.forEach(([t,col])=>g.addColorStop(t,col));
        c.fillStyle=g; c.fillRect(-1,-1,2,2); c.restore();
      }
      const shade=[[0,'rgba(0,0,0,.48)'],[1,'rgba(0,0,0,0)']];
      for(const wall of walls){
        const {width:w,height:h}=wall.geometry.parameters;
        wall.updateMatrix();
        const inverse=wall.matrix.clone().invert();
        const near=pools.map(l=>({...l,local:l.p.clone().applyMatrix4(inverse)}))
          .filter(l=>Math.abs(l.local.x)<w/2 && Math.abs(l.local.z)<.4 &&
            l.normal.dot(v(0,0,1).applyQuaternion(wall.quaternion))*l.local.z>0.025);
        const mats=Array(6).fill(wall.material);
        for(const face of [1,-1]){
          const lights=near.filter(l=>l.local.z*face>0);
          const tex=ctx.texture(Math.ceil(w*50),Math.ceil(h*50),(c,W,H)=>{
            c.scale(W/w,H/h);
            const bg=c.createLinearGradient(0,0,0,h);
            [[0,'#10151b'],[.28,'#222f35'],[.82,'#19262c'],[1,'#0d1419']].forEach(([f,k])=>bg.addColorStop(f,k));
            c.fillStyle=bg;c.fillRect(0,0,w,h);
            for(const l of lights){
              const x=w/2+face*l.local.x, top=h-l.p.y-l.h/2;
              c.globalAlpha=Math.min(1,l.power*1.26);
              const tint=l.faith?'255,231,186':'247,204,150';
              const cone=[[0,'rgba('+tint+',.64)'],[.48,'rgba('+tint+',.38)'],[.74,'rgba('+tint+',.09)'],[1,'rgba('+tint+',0)']];
              pool(c,x,top+.47,l.w*.65+.59,l.h*.71+.96,cone);
              pool(c,x,top+.05,l.w*.42+.34,1.18,[[0,'#ffe6b063'],[1,'#ffe6b000']]);
              c.globalAlpha=1;
              c.save(); c.shadowColor='#020608'; c.shadowBlur=10;c.shadowOffsetY=6;
              c.fillStyle='#101312';c.fillRect(x-l.w/2-.1,top-.09,l.w+.2,l.h+.2);c.restore();
              if(l.spring){
                for(const side of [-1,1])pool(c,x+side*2.35,h-.56,1.58,1.32,[[0,'#d7ac725c'],[1,'#d7ac7200']]);
                pool(c,x,h,3.6,.55,shade);
              }
            }
          });
          mats[face===1?4:5]=solid(tex);
        }
        wall.material=mats;
      }
      for(const plane of objects.filter(o=>o.isMesh && o.geometry.type==='PlaneGeometry')){
        if(plane.userData.kind==='floor'){
          const {width:w,height:h}=plane.geometry.parameters;
          const tex=ctx.texture(Math.ceil(w*55),Math.ceil(h*55),(c,W,H)=>{
            c.scale(W/w,H/h); c.translate(w/2-plane.position.x,h/2-plane.position.z);
            c.fillStyle='#79736c';c.fillRect(-16,-10,32,22);
            for(const l of pools){
              const p=l.p.clone().addScaledVector(l.normal,.78);
              c.globalAlpha=l.power;
              pool(c,p.x,p.z,2.1,2.1,[[0,'#ffdda780'],[1,'#ffdda700']]);
            }
            c.globalAlpha=1;
            for(const wall of walls){
              if(wall.position.y>wall.geometry.parameters.height/2+.01)continue;
              const {width:a,depth:b}=wall.geometry.parameters;
              c.save();c.translate(wall.position.x,wall.position.z);c.rotate(-wall.rotation.y);
              c.shadowBlur=22;c.shadowColor='#141219';c.fillStyle='#262329';
              c.fillRect(-a/2,-b/2,a,b);c.restore();
            }
          });
          plane.material=solid(tex);
        }else if(plane.position.y>4){
          if(plane.material.isMeshBasicMaterial) plane.visible=false;
          else plane.material=ctx.mat('#22252a');
        }
      }
      addBotanicals(ctx);
      // 自畫像旁的走道盡頭，向左進入第二展區。
      const dark = (txt, size) => (c, W, H) => { c.fillStyle = '#1f1a14'; c.fillRect(0, 0, W, H); c.fillStyle = '#e9c98a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${size}px ${SERIF}`; c.fillText(txt, W / 2, H / 2 + 4); };
      sign(1.7, .42, dark('← 往展區二', 64), [14.18, 2.7, -7.35], -pi/2);
      sign(1.66, .42, dark('← 第一區入口', 56), [-5.72, 1.7, 8], -pi/2);
      // Only the outer walls block movement. Each curtain hangs in two gathered panels.
      function drape(x,z,angle,span){
        const frame=new T.Group();
        frame.position.set(x,0,z);
        frame.rotation.y=angle;
        const cloth=ctx.mat('#100f15',{side:T.DoubleSide,roughness:1});
        for (const side of [-1,1]){
          const geo=new T.PlaneGeometry(1,1,80,16);
          const pos=geo.attributes.position;
          for(let i=0;i<pos.count;i++){
            const u=pos.getX(i)+.5, v=.5-pos.getY(i);
            const gather=.42+.64*Math.sin(v*2.18);
            const width=span/2-gather;
            const fold=Math.sin(u*10*pi);
            pos.setXYZ(i,side*(span/2-width*u),3.85-v*(3.74+.035*fold),.1*fold+.08*Math.sin(v*pi));
          }
          geo.computeVertexNormals();
          frame.add(new T.Mesh(geo,cloth));
        }
        ctx.group.add(frame);
      }
      drape(-9.7,6.75,0,6.5);
      drape(-.8,7.37,pi/2,3.75);
      const mirror=new T.Reflector(new T.PlaneGeometry(7.7,2.85),{
        color:0xc7bfb5, textureWidth:768, textureHeight:512,
      });
      mirror.rotation.y=pi;
      mirror.position.set(8.78,1.55,9.07);
      ctx.group.add(mirror);
      // 俯瞰及展牆背面不需要再渲染整個鏡中場景。
      mirror.visible=false;
      ctx.onFrame(()=>{
        const p=ctx.camera.position;
        mirror.visible=p.y<4.5 && p.x>ctx.zone.ox+2 && p.z>ctx.zone.oz-10;
      });
    },
  });
})();
