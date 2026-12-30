function opts(pos,row,a){
let place=[0,pos,...[1,2,3].filter(z=>z!==pos)],names="ABCD",off=[0,8,16,18],last=[7,15,17,19],phase=x=>place[names.indexOf(x[0])],R=row.rim,A=R.filter(x=>!x.endsWith("0")).map(phase),N=R.filter(x=>x.endsWith("0")),out=[];
for(let endpoint of N){let j=phase(endpoint),mate=(j+3)%4,ri=R.indexOf(endpoint),p=A.indexOf(phase(R[(ri-1+8)%8]));if(R[(ri-1+8)%8].endsWith("0")){for(let k=1;k<8;k++){let x=R[(ri-k+8)%8];if(!x.endsWith("0")){p=A.indexOf(phase(x));break}}}
let label=[off[names.indexOf(endpoint[0])],last[place.indexOf(mate)]].sort((u,v)=>u-v).join(":"),want=Object.hasOwn(row.R,label)?1:3,W=[];
for(let dir of [-1,1]){let q=p,w=[];for(let L=0;L<=8;L++){
if((L>0||dir===-1)&&!(L>0&&w.at(-1)===mate)){
let pre=A[q],nxt=A[(q+1)%4],free=pre===mate||nxt===mate,centralDirection=mate===nxt?1:-1;
let n=A.map(x=>w.filter(y=>y===x).length),inc=[];
for(let i=0;i<4;i++){let m=n[A.indexOf(i)],is=free&&i===mate,r=-dir*m;if(is)r=-(L>0?dir:centralDirection)*(m+1);inc.push(m+(i===mate&&!free?1:0)+Math.abs(r-a))}
if(inc.every((x,i)=>x===(i===mate?want:2)))W.push({dir:L?dir:0,W:w.slice(),free,inc,mate,j,L,hi:q})}
if(dir===1){q=(q+1)%4;w.push(A[q])}else{w.push(A[q]);q=(q+3)%4}
}}
out.push({j,m:mate,want,opts:W})}return out}
function solve(pos,row,cand){
let place=[0,pos,...[1,2,3].filter(z=>z!==pos)],nm="ABCD",ph=x=>place[nm.indexOf(x[0])],order=cand.slice().sort((x,y)=>x.opts.length-y.opts.length),ports=[[],[],[],[]],chords=[],trace=[],found=null;
function boundary(){let out=[];for(let x of row.rim){let j=ph(x);if(x.endsWith("0"))out.push("g"+j);else {for(let p of ports[j])out.push(p+"L");out.push("p"+j);for(let p of ports[j].slice().reverse())out.push(p+"R")}}return out}
function safe(a,b){let R=boundary(),p=R.indexOf(a),q=R.indexOf(b);if(p<0||q<0||p===q)throw Error("port");if(p>q)[p,q]=[q,p];for(let [u,v]of chords){let i=R.indexOf(u),j=R.indexOf(v);if(i<0||j<0||new Set([p,q,i,j]).size!==4)throw Error("distinct");if((p<i&&i<q)!==(p<j&&j<q))return false}return true}
function next(k){if(found)return;if(k===order.length){found=trace.slice();return}let t=order[k];for(let opt of t.opts)walk(k,opt,0,"g"+t.j,[])}
function walk(k,opt,i,u,log){if(found)return;if(i===opt.W.length){let v="p"+opt.mate;if(!safe(u,v))return;chords.push([u,v]);trace.push({j:opt.j,W:opt.W,dir:opt.dir,free:opt.free,log});next(k+1);trace.pop();chords.pop();return}
let a=opt.W[i],slot="x"+opt.j+"-"+i,enter=slot+(opt.dir===1?"L":"R"),exit=slot+(opt.dir===1?"R":"L");
for(let g=0;g<=ports[a].length;g++){ports[a].splice(g,0,slot);if(safe(u,enter)){chords.push([u,enter]);walk(k,opt,i+1,exit,[...log,g]);chords.pop()}ports[a].splice(g,1);if(found)break}}
next(0);return found}
function compact(c){return c.map(x=>({j:x.j,m:x.m,want:x.want,o:x.opts.map(z=>[z.dir*z.L,z.free?1:0])}))}
let test={pos:1,rim:["B0","A8","C0","B8","D0","C2","A0","D2"],R:{}};
const ctl=!!solve(1,test,opts(1,test,2));if(!ctl)throw Error("positive control");
return {ctl,charts:S.map((s,j)=>({j,rows:s.occ.map(([pos,i])=>{let row=EXT.find(r=>r.pos===pos).rows[i];return{pos,k:i,q:[-2,2].map(a=>{let c=opts(pos,row,a);return{a,c:compact(c),found:!!solve(pos,row,c)}})}})}))};