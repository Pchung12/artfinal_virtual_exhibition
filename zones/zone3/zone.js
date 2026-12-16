// 作品依手繪平面編號，圖檔來自組內簡報第 22、24、23、27、26、25 頁。
(()=>{
 const pi=Math.PI;
 const works=[
 ['奧林匹亞','愛德華・馬奈','1863','130.5 × 190','巴黎奧塞美術館',[.25,0],'E',2.9,'她直視畫外時，你站在誰的位置？'],
 ['包廂中','瑪麗・卡薩特','1878','81.28 × 66.04','波士頓美術館',[3.68,-9.79],'S',1.79,'她用望遠鏡看著舞台，誰又在看她？'],
 ['在希律王前跳舞的莎樂美','古斯塔夫・牟侯','1876','144 × 103.5','加州大學洛杉磯分校哈默博物館',[3.68,9.79],'N',1.66,'光線如何引導你看向舞者？'],
 ['藍房間','蘇珊・瓦拉東','1923','90 × 116','巴黎龐畢度中心',[-.25,0],'W',2.7,'同樣是斜倚的姿態，和牆的另一面有何不同？'],
 ['亞維農的少女','巴勃羅・畢卡索','1907','243.9 × 233.7','紐約現代藝術博物館',[-3.75,-9.79],'S',2.19,'畫中交錯的視線，讓你感覺自己站在哪裡？'],
 ['艾蒂兒肖像一號','古斯塔夫・克林姆','1907','138 × 138','紐約新畫廊',[-3.75,9.79],'N',2.18,'金色圖案裡，人物和背景的界線在哪裡？']
 ];
 const art=works.map(([title,artist,year,size,location,pos,face,w,question],i)=>({
   id:'third'+(i+1),img:'zones/zone3/'+(i+1)+'.png',tag:'展區三　0'+(i+1),title,artist,year,size:size+' cm',location,pos,face,w,question,
   distance:3.7,y3d:1.8,medium:i===5?'布面油畫、銀箔、金箔':'布面油畫',
   source:i===5?'https://www.neuegalerie.org/womaningold':undefined
 }));
 const view=(label,x,z,yaw)=>({label,x,z,yaw});
 Exhibit.zone('zone-3',{
   sub:'觀看與被觀看',wallColor:'#310f18',floorColor:'#ae9e89',art,start:'entrance',
   walls:[
     // 第二區的綠牆延伸至全館 x = -6.15，兩端在此接齊，避免同一平面重疊閃爍。
     [-8.35,-10,8.20,-10],[-8.35,10,8.20,10],
     [8.18,-7.8,8.18,10,{t:.023}],[8.18,-10,8.18,-7.8,{t:.023,h:1.5,y0:3}],
     [-8.18,-10,-8.18,4.1,{t:.023}],[-8.18,7.25,-8.18,10,{t:.023}],
     [-8.18,4.1,-8.18,7.25,{t:.023,h:1.5,y0:3}],
     [0,-4.65,0,4.65,{t:.38,h:3.54}],
     [7.59,.71,7.59,4.07,{t:.5,h:.36,color:'#292021',map:'none'}]
   ],
   portals:[[8.35,-8.84],[-8.35,5.67],[0,-6.7],[0,6.7],[6.45,0],[6.45,4.7]],
   views:{
     entrance:view('入口',6.75,-8.84,2.34),
     north:view('包廂中',3.68,-6.1,0),
     bench:view('長凳',2.72,1.14,-1.84),
     guide:view('導覽螢幕',-4.18,-1.87,pi/2),
     exit:view('往第四區',-4.6,5.67,pi/2)
   },
   mapMarks:[{x:7.59,z:2.39,w:.58,h:3.36,color:'#b78a55'},{x:-8.13,z:-1.87,w:.16,h:3.1,color:'#94c9db'}],
   build(ctx){
     const {THREE:T,group,sign,SERIF,SANS}=ctx;
     const box=(x,y,z,w,h,d,color)=>{
       const m=new T.Mesh(new T.BoxGeometry(w,h,d),ctx.mat(color));
       m.position.set(x,y,z);group.add(m);return m;
     };
     // 實木長凳，底座略內縮。
     for(let n=0;n<4;n++)box(7.32+.18*n,.413,2.39,.17,.105,3.55,n%2?'#96572d':'#a7683e');
     for(const z of [.68,4.1])box(7.59,.21,z,.65,.41,.085,'#352827');
     // 接地陰影，讓座椅、隔牆與地板的邊界容易辨識。
     for(const [x,z,w,d] of [[7.59,2.39,1.42,4.32],[0,0,1.24,10.18]]){
       const map=ctx.texture(128,512,(c,W,H)=>{
         c.shadowBlur=21;c.shadowColor='#160e09';c.fillStyle='#160e09';
         c.fillRect(38,48,W-76,H-96);
       });
       const shadow=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,opacity:.48,depthWrite:false}));
       shadow.rotation.x=-pi/2;shadow.position.set(x,.006,z);group.add(shadow);
     }
     const dark=(txt,size)=>(c,W,H)=>{
       c.fillStyle='#1f1a14';c.fillRect(0,0,W,H);c.fillStyle='#e9c98a';
       c.textAlign='center';c.textBaseline='middle';c.font='700 '+size+'px '+SERIF;c.fillText(txt,W/2,H/2+4);
     };
     sign(1.7,.42,dark('往展區四 ↑',64),[-8.15,3.45,5.67],pi/2);
     sign(1.7,.42,dark('回展區二 ↑',64),[8.14,3.45,-8.84],-pi/2);
     sign(3.1,1.95,(c,W,H)=>{
       c.fillStyle='#e8e0d0'; c.fillRect(0,0,W,H); c.textBaseline='top';
       c.fillStyle='#1f1a14'; c.font='700 120px '+SERIF;c.fillText('展區三',70,70);
       c.fillStyle='#5a4a36'; c.font='500 56px '+SERIF;c.fillText('觀看與被觀看',72,220);
       c.fillStyle='#2b241c';c.font='400 38px '+SANS;
       ['從舞台到包廂，從臥室到肖像，','她們有時凝視遠方，有時回望著你。','繞過中央展牆，比較兩幅斜倚的人像。','她們的姿態、衣著與目光，','如何改變你觀看的方式？'].forEach((s,i)=>c.fillText(s,72,310+i*52));
     },[8.14,1.83,2.39],-pi/2);
     box(-8.11,1.73,-1.87,.105,1.91,3.32,'#111415');
     let page=0;
     const screen=sign(3.2,1.8,()=>{},[-8.045,1.73,-1.87],pi/2);
     const map=screen.material.map;
     screen.material=new T.MeshBasicMaterial({map,toneMapped:false});
     function draw(){
       const {cv,c}=map.userData,W=cv.width,H=cv.height,a=art[page];
       c.fillStyle='#112429';c.fillRect(0,0,W,H);
       c.fillStyle='#e4bd7a';c.font='500 30px '+SANS;
       c.fillText('展區三    /    觀展提問',60,80); c.fillText('0'+(page+1)+'    /    06',755,80);
       c.fillStyle='#f6ecda'; c.font='700 65px '+SERIF;c.fillText(a.title,58,207,W-112);
       c.font='34px '+SANS;c.fillText(a.question,60,310,W-110);
       c.fillStyle='#e4bd7a'; c.font='30px '+SANS;c.fillText('點擊螢幕看下一件   →',60,467);
       for(let j=0;j<6;j++){c.fillStyle=j===page?'#e4bd7a':'#456268';c.fillRect(60+j*141,392,128,5)}
       map.needsUpdate=true;
     }
     draw();ctx.clickable(screen,{tip:'下一件作品的觀展提問',onClick(){page=(page+1)%art.length;draw()}});
   }
 });
})();
