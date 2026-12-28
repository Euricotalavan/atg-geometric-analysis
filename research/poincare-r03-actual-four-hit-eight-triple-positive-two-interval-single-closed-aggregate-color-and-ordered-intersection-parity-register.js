// R669 actual t8 E-positive one-C aggregate marked parity/color envelope.
// Each column composition counts one real true target visit fiber.
const t=8, ty=[];
for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)ty.push([a,b,3-a-b]);
const bits=x=>((x&1)|((x>>1)&1)<<1|((x>>2)&1)<<2);
const dot=(a,b)=>((a&b).toString(2).split('1').length-1)&1;
const P=[[0,1],[0,2],[1,2]],L=13,pack=(a,b,c,h)=>(((a*L+b)*L+c)<<3)|h;
const unpack=x=>{let h=x&7,u=x>>3,c=u%L;u=Math.floor(u/L);let b=u%L,a=Math.floor(u/L);return[a,b,c,h]};
const modes=Array.from({length:8},(_,eta)=>ty.map(m=>{
 let lab=m.flatMap((v,r)=>Array(v).fill(r));let ret=new Set;
 for(let z=0;z<8;z++){
  if(P.some(([a,b],j)=>(((z>>a)^(z>>b))&1)!==(eta>>lab[j]&1)))continue;
  for(let mask=0;mask<8;mask++){
   let color=[-1,-1,-1],roles=[[],[],[]],ok=true;
   for(let j=0;j<3;j++){
    let [a,b]=P[j],r=lab[j];if(mask>>j&1)[a,b]=[b,a];
    let s=z>>a&1;if(color[r]>=0&&color[r]!==s)ok=false;color[r]=s;
    roles[a].push(2*r);roles[b].push(2*r+1)
   }
   if(!ok)continue;let h=0;
   for(let [u,v] of roles){if(u>v)[u,v]=[v,u];if(u===0&&v===4)h^=1;if(u===0&&v===5)h^=2;if(u===4&&v===5)h^=4}
   ret.add(pack(...m.map((v,r)=>color[r]===0?v:0),h));
  }
 }
 return [...ret].map(unpack)
}));
const sub=[], n=Array(10).fill(0);
function enumerate(i,rest){
 if(i===9){n[i]=rest;sub.push(n.slice());return}
 for(let k=0;k<=rest;k++){n[i]=k;enumerate(i+1,rest-k)}
}
enumerate(0,t);
const stats=new Map(),bylen=new Map();
function add(M,k,v){M.set(k,(M.get(k)||0)+v)}
for(let n of sub){
 let lengths=[0,0,0],reach=[1,2,4],cols=[];
 for(let i=0;i<10;i++)if(n[i]){
  let m=ty[i];for(let a=0;a<3;a++)lengths[a]+=n[i]*m[a];
  let sup=m.reduce((s,x,j)=>s|((x>0)<<j),0);for(let a=0;a<3;a++)if(sup>>a&1)reach[a]|=sup;
  cols.push(m.reduce((s,x,j)=>s|((x&1)<<j),0))
 }
 if(!lengths[0]||!lengths[1]||lengths[2]<2||lengths[2]%2)continue;
 if(lengths[2]===2&&ty.some((m,i)=>m[2]>1&&n[i]))continue; // actual C2 two distinct targets
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(reach[a]>>b&1)reach[a]|=reach[b];
 if(reach.some(x=>x!==7))continue;
 let ks=[];for(let e=0;e<8;e++)if(cols.every(c=>!dot(c,e)))ks.push(e);
 let rank=3-Math.log2(ks.length);add(stats,'profiles-r'+rank,1);
 let row=[0,0,0,0,0,0],any=false;
 const Q=lengths.map(v=>Math.ceil(v/2)),floorE=Math.floor(lengths[1]/2);
 for(let eta of ks){
  let D=new Set([0]);for(let i=0;i<10;i++)for(let k=0;k<n[i];k++){
   let X=new Set;for(let v of D){let [a,b,c,h]=unpack(v);for(let [A,B,C,H] of modes[eta][i])if(a+A<=Q[0]&&b+B<=Q[1]&&c+C<=Q[2])X.add(pack(a+A,b+B,c+C,h^H))}D=X;
   if(!D.size)break;
  }
  let color=0,par=0;
  for(let b of [...new Set([Q[1],floorE])])for(let h=0;h<8;h++)if(D.has(pack(Q[0],b,Q[2],h))){color=1;if(!h)par=1}
  add(stats,'mode-r'+rank+'-eta'+eta,1);
  if(color){add(stats,'color-r'+rank+'-eta'+eta,1);row[eta?1:0]=1}
  if(par){add(stats,'parity-r'+rank+'-eta'+eta,1);row[eta?3:2]=1;any=true}
 }
 add(stats,'profiles-color-r'+rank,+(row[0]||row[1]));add(stats,'profiles-parity-r'+rank,+any)
 add(stats,'profiles-homo-r'+rank,row[2]);add(stats,'profiles-hetero-r'+rank,row[3]);add(stats,'profiles-both-r'+rank,+(row[2]&&row[3]));
 let key=lengths.join(",")+":r"+rank;let a=bylen.get(key)||[0,0,0,0,0];a[0]++;a[1]+=+(row[0]||row[1]);a[2]+=+any;a[3]+=row[2];a[4]+=row[3];bylen.set(key,a)
}
let sorted=[...stats].sort((a,b)=>a[0].localeCompare(b[0]));
console.log(JSON.stringify({types:ty,domain:sub.length,totals:sorted}));for(let [k,v] of [...bylen].sort((a,b)=>a[0].localeCompare(b[0])))console.log(k+" "+v.join(","));
