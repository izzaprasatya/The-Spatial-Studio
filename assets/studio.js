(()=>{
const c=document.getElementById('topo'),ro=document.querySelector('.ro');if(!c)return;
const x=c.getContext('2d'),G=16,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dim=parseFloat(c.dataset.dim||1);
let W,H,cols,rows,f,mx=-999,my=-999,t=0;
// marching-squares edge table: corners a(tl) b(tr) c(br) d(bl); edges 0 top,1 right,2 bottom,3 left
const T=[[],[[3,2]],[[2,1]],[[3,1]],[[0,1]],[[0,3],[2,1]],[[0,2]],[[0,3]],[[0,3]],[[0,2]],[[0,1],[3,2]],[[0,1]],[[3,1]],[[2,1]],[[3,2]],[]];
function size(){W=c.width=innerWidth;H=c.height=innerHeight;cols=Math.ceil(W/G)+1;rows=Math.ceil(H/G)+1;f=new Float32Array(cols*rows)}
function field(){for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const X=i*G/520,Y=j*G/520,px=i*G-mx,py=j*G-my;
f[j*cols+i]=Math.sin(X*1.3+t)+.8*Math.sin(Y*1.7-t*.7+X*.5)+.6*Math.cos((X+Y)*.9+t*.5)+2.4*Math.exp(-(px*px+py*py)/70000)}}
function draw(){x.clearRect(0,0,W,H);field();
for(let k=-6;k<=9;k++){const L=k*.4,idx=k%5===0;x.beginPath();
for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
const a=f[j*cols+i],b=f[j*cols+i+1],cc=f[(j+1)*cols+i+1],d=f[(j+1)*cols+i];
const s=(a>L?8:0)|(b>L?4:0)|(cc>L?2:0)|(d>L?1:0);if(!T[s].length)continue;
const x0=i*G,y0=j*G,P=e=>e===0?[x0+G*(L-a)/(b-a),y0]:e===1?[x0+G,y0+G*(L-b)/(cc-b)]:e===2?[x0+G*(L-d)/(cc-d),y0+G]:[x0,y0+G*(L-a)/(d-a)];
for(const[p,q]of T[s]){const m=P(p),n=P(q);x.moveTo(m[0],m[1]);x.lineTo(n[0],n[1])}}
x.strokeStyle=`rgba(185,210,160,${(idx?.34:.14)*dim})`;x.lineWidth=idx?1.2:.8;x.stroke()}}
function loop(){t+=.0035;draw();requestAnimationFrame(loop)}
size();addEventListener('resize',()=>{size();draw()});
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(ro){const lon=106.60+mx/W*.40,lat=6.10+my/H*.30;ro.textContent=lat.toFixed(4)+'°S  '+lon.toFixed(4)+'°E · WGS 84'}});
rm?draw():loop();
})();
