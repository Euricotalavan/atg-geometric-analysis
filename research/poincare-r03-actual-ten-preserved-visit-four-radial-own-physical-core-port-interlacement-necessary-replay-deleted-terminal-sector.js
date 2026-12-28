// Exact necessary P10 four radial own core at width four, actual two nonown points.
// Input pairs of literal P indices; enumerate all eligible core rotations and true tip paths.
const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
function pp(a){let out=[];for(let i=0;i<a.length;i++){const r=a.filter((_,j)=>i!==j),u=r[0];for(let k=1;k<4;k++){const t=r.filter((_,j)=>j!==0&&j!==k);out.push([[u,r[k]],t])}}return out}
const E=pp([0,2,4,6,8]),O=pp([1,3,5,7,9]);if(E.length!==15||O.length!==15)throw Error("roster");
const sum=x=>x.reduce((a,b)=>a+b,0);let counts={placements:0,evenChord:0,interlace:0,rotation:0,sphere:0,outer:0,coreBudget:0,roles:0,tipBudget:0,meet:0};let keep=[],pre=[];
for(const pa of E)for(const pb of O){
 const p=[...pa,...pb].sort((a,b)=>a[0]-b[0]),own=p.flat().sort((a,b)=>a-b),miss=Array.from({length:10},(_,i)=>i).filter(i=>!own.includes(i)),r=p.map(a=>a.map(x=>own.indexOf(x)));counts.placements++;
 let deg=r.map(([a,b],i)=>sum(r.map(([c,d],j)=>i!==j&&((a<c&&c<b)!==(a<d&&d<b))?1:0)));
 if(deg.some(x=>x%2))continue;counts.evenChord++;if(!sum(deg))continue;counts.interlace++;
 const gap=miss.map(x=>own.filter(y=>y<x).length);
 for(let mask=0;mask<16;mask++){
  counts.rotation++;const succ=new Map(),outerIn=[];
  for(let j=0;j<4;j++){
   const [a,b]=r[j],x=2*a+1,y=2*b+1,z=2*(a+1),w=2*(b+1);let cyc=(mask>>j&1)?[x,w,z,y]:[x,y,z,w];
   const rem=t=>t===1||t===16;for(let u=0;u<4;u++)if(rem(cyc[u])){let t=(u+3)%4;while(rem(cyc[t]))t=(t+3)%4;outerIn.push(cyc[t]^1)}
   const c=cyc.filter(x=>!rem(x));for(let i=0;i<c.length;i++)succ.set(c[i],c[(i+1)%c.length]);
  }
  let f=Array(18).fill(-1),faces=[];for(let d=2;d<=15;d++)if(f[d]<0){let t=d,v=[];do{if(f[t]>=0)throw Error("orbit");f[t]=faces.length;v.push(t);t=succ.get(t^1)}while(t!==d);faces.push(v)}
  if(faces.length!==5)continue;counts.sphere++;if(outerIn.length!==2||f[outerIn[0]]!==f[outerIn[1]])continue;counts.outer++;
  const ext=f[outerIn[0]],q=faces.map(v=>v.length);
  const min=q.map((x,i)=>i===ext?0:[0,1,2,3,4].find(j=>x+3*j-4>=0&&(x+3*j)%2===0));
  if(min.some(x=>x==null)||sum(min)>4)continue;counts.coreBudget++;
  const edges=gap.map(g=>g===0||g===8?[ext,ext]:[f[2*g],f[2*g+1]]);
  function traces(role,roles){
   let ix=[0,1].filter(i=>roles[i]===role),ord=ix.length===2?[ix,ix.slice().reverse()]:[ix],out=[];
   for(const order of ord)for(const st of (role===0?[0,1,2,3,4]:[ext])){
    let alg=[{st,end:st,mask:1<<st}];for(const i of order){let e=edges[i];let nxt=[];for(const w of alg){if(w.end===e[0])nxt.push({st:w.st,end:e[1],mask:w.mask|(1<<e[1])});if(e[0]!==e[1]&&w.end===e[1])nxt.push({st:w.st,end:e[0],mask:w.mask|(1<<e[0])})}alg=nxt}out.push(...alg)
   }return out;
  }
  for(let u=0;u<3;u++)for(let v=0;v<3;v++){
   const roles=[u,v],T=[0,1,2].map(j=>traces(j,roles));counts.roles++;
   for(const pj of T[0])for(const e0 of T[1])for(const e1 of T[2]){
    let j=Array(5).fill(0);for(const z of [pj.st,pj.end,e0.end,e1.end])j[z]++;
    const X=q.map((x,i)=>i===ext?0:x+3*j[i]-4);if(X.some(x=>x<0||x%2)||sum(X)>6)continue;counts.tipBudget++;pre.push({p,mask,q,ext,gap,roles,j,deg,pj,e0,e1,faces});
    if(!(pj.mask&e0.mask)||!(pj.mask&e1.mask))continue;counts.meet++;
    
    keep.push({p,mask,q,ext,gap,roles,j,deg});
   }
  }
 }
}
let keys=new Set(keep.map(x=>JSON.stringify(x.p))),types={};for(const x of keep){let t=x.deg.filter(d=>d>0).length;types[t]=(types[t]||0)+1}
console.log(JSON.stringify({counts,keys:keys.size,types,pre,first:keep.slice(0,8)}));