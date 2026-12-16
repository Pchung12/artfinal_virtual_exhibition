(()=>{
const P=Math.PI, gold='#bc8b53', oak='#613929';
function gate(x,z,r,w,h,angle=0){
 const a=Math.sin(angle),b=Math.cos(angle);
 function bar(l,u,y,height){return [x+b*l,z+a*l,x+b*u,z+a*u,{t:.18,h:height,y0:y,color:gold}]}
 return [bar(-r-w,-r,0,h),bar(r,r+w,0,h),bar(-r-w,r+w,h,w)]
}
function room(n,sub,wallColor,walls,portals,views,question,eng){
 Exhibit.zone('zone-'+n,{sub,wallColor,walls,portals,views,start:'start',art:[],build(ctx){
 const T=ctx.THREE;
 function box(x,y,z,w,h,d,color){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),ctx.mat(color));m.position.set(x,y,z);ctx.group.add(m)}
 function panel(x,z,rot,w,h,i){
 ctx.sign(w,h,(c,W,H)=>{
 c.fillStyle=i%2?'#f1e4cc':'#263e40';c.fillRect(0,0,W,H);
 c.save();c.scale(W,H);
 c.fillStyle=['#c06342','#dbad63','#78948e'][i%3];c.beginPath();c.arc(.48,.41,.32,0,7);c.fill();
 c.fillStyle=i%2?'#253f42':'#e4dcc0';c.fillRect(.15+i%3*.12,.42,.28,.58);
 c.strokeStyle='#f8dba3';c.lineWidth=.009;
 for(let k=0;k<6;k++){c.beginPath();c.arc(.83,.77,.18+k*.034,P,2*P);c.stroke()}
 c.restore();c.strokeStyle='#b28750';c.lineWidth=14;c.strokeRect(0,0,W,H)
 },[x,1.85,z],rot)}
 const depth=n===4?19.25:5;
 ctx.sign(4.5,2.4,(c,W,H)=>{
 c.fillStyle='#faf2df';c.fillRect(0,0,W,H);c.textAlign='center';
 c.fillStyle='#966234';c.font='38px Georgia';c.fillText('0'+n+'     /     '+eng,W/2,145);
 c.fillRect(W/2-45,212,90,4);c.fillStyle='#233d39';c.font='700 152px '+ctx.SERIF;c.fillText(sub.split('｜')[0],W/2,415);
 c.font='52px '+ctx.SERIF;c.fillText(question,W/2,565)
 },[0,1.92,-depth+.19],0);
 for(let s of [-1,1])panel(s*4,-depth+.2,0,1.65,2.35,n+(s+1)/2);
 for(let j=0;j< (n===4?5:3);j++)panel(-8.8,-depth+3.85+j*7.7,P/2,1.8,2.3,j+n);
 for(let j=-1;j<=1;j++)panel(j*5.2,depth-.2,P,2,2.35,n+j);
 if(n===1){for(let x of [-1.05,1.05])box(x,.012,0,.035,.01,9.6,gold)}
 if(n===4){
 for(let i=0;i<8;i++){let a=i*P/4;
 const m=new T.Mesh(new T.RingGeometry(3.5,3.55,36,1,a,.68),ctx.mat(gold));m.rotation.x=-P/2;m.position.y=.012;ctx.group.add(m)}
 for(let s of [-1,1])for(let j=0;j<3;j++)box(s*(3.4+j*.58),1.3+j*.45,-5,.105,2.6+j*.9,.13,gold);
 for(let j=0;j<3;j++)panel(8.8,1+j*7.4,-P/2,2,2.4,j)}
 ctx.sign(2.2,.48,(c,W,H)=>{c.fillStyle=oak;c.fillRect(0,0,W,H);c.fillStyle='#fff1ce';c.textAlign='center';c.font='48px '+ctx.SERIF;c.fillText(n===1?'02　凝視　→':n===3?'←　04　展開':'04　自由觀看',W/2,90)},[n===1?3.5:n===3?-3.5:0,3.65,-depth+.2],0)
 }})
}
const v=(label,x,z,yaw=0)=>({label,x,z,yaw,pitch:0});
room(4,'展開｜自由選擇視角','#a5b5a8',[
 [-9,-19.25,9,-19.25],[-9,19.25,9,19.25],[-9,-19.25,-9,19.25],
 [9,-19.25,9,-5.15,{t:.27}],[9,-2,9,.75,{t:.27}],[8.83,.75,8.83,19.25,{t:.02}],
 [9,-5.15,9,-2,{t:.27,h:1.5,y0:3}]
],[[9,-3.58]],{start:v('開放展廳',0,5),end:v('回望',0,-8,P)},'如果由妳構圖，會留下什麼？','BEYOND');
})();
