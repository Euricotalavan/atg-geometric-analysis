// R671 actual one-C rank-two short-closed aggregate mode envelope.
// Exact multiplicity/load/signed plane and C contact/Jordan mask, not words.
const ty=[];for(let p=0;p<=3;p++)for(let e=0;e<=3-p;e++)ty.push([p,e,3-p-e]);
const PA=[0,0,1],PB=[1,2,2],dot3=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const bit=m=>m.reduce((s,x,i)=>s|((x&1)<<i),0),pc=x=>x.toString(2).replace(/0/g,"").length,gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function norm(a,b){let v=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],g=v.reduce(gcd,0);if(!g)return null;let s=v.find(x=>x!==0)>0?1:-1;return v.map(x=>s*x/g)}
const sg=(a,b)=>(a+1)%3===b?1:-1;
function modes(m,eta){
 const lab=m.flatMap((x,i)=>Array(x).fill(i)),res=new Map;
 for(let mask=0;mask<8;mask++){
  let at=[[],[],[]],B=[0,0,0],first=[];
  for(let j=0;j<3;j++){
   let u=PA[j],v=PB[j],c=lab[j];if(mask>>j&1)[u,v]=[v,u];first.push([u,v,c]);let di=3-u-v,s=(c?1:-1)*sg(u,v);B[c]+=sg(u,v);at[u].push([2*c,di,s]);at[v].push([2*c+1,di,s])
  }
  for(let color=0;color<8;color++){
   let f=[-1,-1,-1],ok=true;
   for(let [u,v,c] of first){let z=color>>u&1;if(((z^(color>>v&1))!==(eta>>c&1))||(f[c]>=0&&f[c]!==z))ok=false;f[c]=z}
   if(!ok)continue;
   let v=m.map((x,i)=>f[i]===0?x:0);
   for(let d of [1,-1]){
    let I=Array.from({length:2},()=>Array(6).fill(0)),self=[0,0],mu=0,N=Array.from({length:2},()=>Array(6).fill(0));
    for(let [a,b] of at){
     let [r,x,s]=a,[q,y,t]=b,z=sg(x,y)*s*t*d;
     if(r===q){if(r>=4)self[r-4]++;continue}
     if(r>=4&&q>=4)mu++;
     if(r>=4){I[r-4][q]+=z;N[r-4][q]++}
     if(q>=4){I[q-4][r]-=z;N[q-4][r]++;}
    }
    let o={B,v,I,self,mu,N};res.set(JSON.stringify(o),o)
   }
  }
 }
 return [...res.values()]
}
const all=Array.from({length:8},(_,eta)=>ty.map(m=>modes(m,eta)));
const col=new Map,norms=new Map;
for(let x of all[0])for(let a of x)col.set(a.B.join(","),a.B);
for(let a of col.values())for(let b of col.values()){let c=norm(a,b);if(c)norms.set(c.join(","),c)}
const NN=[...norms.values()].sort((a,b)=>a.join(",").localeCompare(b.join(",")));
const sumI=(a,b)=>a.map((u,i)=>u.map((x,j)=>x+b[i][j]));
const zero=()=>Array.from({length:2},()=>Array(6).fill(0)),nested=(a,b)=>(a&b)===a||(a&b)===b;
function tips(z,odd,eps){
 if(z[0]||z[4]||z[5])return[];
 let out=[];
 for(let m=1;m<16;m++){
  let n=pc(m);if(odd?(n%2!==1):(n%2!==0))continue;
  let p0=m&1,p1=m>>1&1,e0=m>>2&1,e1=m>>3&1;
  for(let d of [-1,1])if(z[1]===d*(p1-p0)&&z[2]===d*e0&&z[3]===-d*e1)out.push([m,d,d*(eps*(p1-p0)+e0+e1)])
 }return out
}
function treeTest(masks,dirs,N,figure){
 let d=masks.length,par=Array(d).fill(-1);
 function test(){
  let ancestors=Array(d).fill(0);
  for(let i=0;i<d;i++){let u=i,m=0;while(u!==-1){if(m>>u&1)return false;m|=1<<u;u=par[u]}ancestors[i]=m;}
  for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){
   if(ancestors[i]>>j&1){if((masks[i]&masks[j])!==masks[i])return false}
   else if(ancestors[j]>>i&1){if((masks[i]&masks[j])!==masks[j])return false}
   else if(masks[i]&masks[j])return false
  }
  if(figure){
   let nested=!!((ancestors[0]&2)||(ancestors[1]&1));
   if(nested!==(dirs[0]===dirs[1]))return false;
   if(!!(ancestors[0]&4)!==!!(ancestors[1]&4))return false;
  }
  function zone(t){if(t<0)return -1;let u=-1;for(let i=0;i<d;i++)if(masks[i]>>t&1&&(u<0||(ancestors[i]>>u&1)))u=i;return u}
  let from=[-1,zone(0),-1,zone(3)],to=[-1,zone(1),zone(2),-1];
  for(let r=0;r<4;r++){
   let n=N.map(x=>x[r]),len=n.reduce((a,b)=>a+b,0),memo=new Set;
   function walk(u,k){if(!k)return u===to[r];let key=u+":"+n.join("");if(memo.has(key))return false;memo.add(key);
    for(let i=0;i<d;i++)if(n[i]&&(u===i||u===par[i])){
     n[i]--;let ok=walk(u===i?par[i]:i,k-1);n[i]++;if(ok)return true
    }return false
   }
   if(!walk(from[r],len))return false
  }return true
 }
 function rec(i){if(i===d)return test();for(let j=-1;j<d;j++)if(i!==j){par[i]=j;if(rec(i+1))return true}return false}
 return rec(0)
}
function maskTest(C,tot,eps){
 let N=C.reduce((a,x)=>sumI(a,x.N),zero());
 if(C.every(x=>x.self[0]===0&&x.self[1]===0)&&C.every(x=>!x.mu)){
  for(let [a,d,L] of tips(tot[0],false,eps))for(let [b,e,M] of tips(tot[1],false,eps))if(L===M&&nested(a,b)&&treeTest([a,b],[d,e],N,false))return true;
  return false
 }
 if(C.length!==3)return false;
 let k=C.findIndex(x=>x.self[0]||x.self[1]);if(k<0||C.some(x=>x.mu))return false;
 let s=C[k].self[0]?0:1,j=1-s;
 let others=C.filter((x,i)=>i!==k);
 for(let [a,d,L] of tips(others[0].I[s],true,eps))
 for(let [b,e,M] of tips(others[1].I[s],true,eps)){
  if((a&b)?(!nested(a,b)||d!==e):(d===e))continue;
  for(let [u,f,M2] of tips(tot[j],false,eps)){
   if(L+M!==M2)continue;
   let inS=(a&u)===a&&(b&u)===b;
   let outS=(!(a&u)||(a&u)===u)&&(!(b&u)||(b&u)===u);
   if((inS||outS)&&treeTest([a,b,u],[d,e,f],[others[0].N[s],others[1].N[s],N[j]],true))return true
  }
 }return false
}
const stats=new Map,rows=[];
function inc(k,n=1){stats.set(k,(stats.get(k)||0)+n)}
let n=Array(10).fill(0);
function main(){
 let L=[0,0,0],occ=[],sup=[1,2,4],bits=new Set;
 for(let i=0;i<10;i++)for(let k=0;k<n[i];k++){occ.push(i);let a=ty[i],q=a.reduce((x,y,j)=>x|((y>0)<<j),0);for(let j=0;j<3;j++){L[j]+=a[j];if(q>>j&1)sup[j]|=q}bits.add(bit(a))}
 if(L[0]===0||L[1]===0||(L[2]!==2&&L[2]!==4)||bits.size!==2)return;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(sup[i]>>j&1)sup[i]|=sup[j];
 if(sup.some(x=>x!==7))return;
 let C=occ.filter(i=>ty[i][2]),other=occ.filter(i=>!ty[i][2]);
 if((L[2]===2&&C.length!==2)||(L[2]===4&&C.length<3))return;
 let ker=[1,2,3,4,5,6,7].find(k=>[...bits].every(b=>(pc(k&b)&1)===0));
 let Q=L.map(x=>Math.ceil(x/2)),E=Math.floor(L[1]/2),flags=[0,0],numNormals=[0,0];
 inc("domain-"+L[2]);
 for(let [h,eta] of [0,ker].entries()){
  for(let normal of NN){
   if(bit(normal)!==ker)continue;
   let D=ty.map((_,i)=>all[eta][i].filter(a=>!dot3(normal,a.B)));
   if(occ.some(i=>!D[i].length))continue;
   let S=new Set([0]);for(let i of other){let F=new Set;for(let u of S)for(let a of D[i]){let x=(u>>5)+a.v[0],y=(u&31)+a.v[1];if(x<=Q[0]&&y<=Q[1])F.add(x*32+y)}S=F}
   if(!S.size)continue;
   let f=0,Ch=[];
   function visit(k,v,I){
    if(f===3)return;
    if(k===C.length){if(v[2]!==Q[2])return;
     let x=Q[0]-v[0],ys=[Q[1]-v[1],E-v[1]];if(x<0||!ys.some(y=>y>=0&&S.has(x*32+y)))return;
     f|=1;if(I[0][0]||I[1][0]||I[0][5])return;
     if(maskTest(Ch,I,1)||maskTest(Ch,I,-1))f|=2;return
    }
    for(let a of D[C[k]]){
     if(a.mu&&C.length===3)continue;
     let V=v.map((x,i)=>x+a.v[i]);if(V.some((x,i)=>x>Q[i]))continue;
     Ch.push(a);visit(k+1,V,sumI(I,a.I));Ch.pop();
    }
   }
   visit(0,[0,0,0],zero());
   if(f&1){flags[h]|=1;numNormals[h]++}
   if(f&2)flags[h]|=2;
  }
 }
 let key=[L.join(","),[...bits].sort().join(""),C.length,n.join("")].join(":");
 rows.push([key,flags,numNormals]);
 for(let h=0;h<2;h++){if(flags[h]&1)inc("colored-"+L[2]+"-"+h);if(flags[h]&2)inc("mask-"+L[2]+"-"+h)}
 if(flags.some(x=>x&1))inc("colored-"+L[2]+"-any");if(flags.some(x=>x&2))inc("mask-"+L[2]+"-any");
}
function en(i,r){if(i===9){n[i]=r;main();return}for(let j=0;j<=r;j++){n[i]=j;en(i+1,r-j)}}
en(0,8);
console.log(JSON.stringify({columns:col.size,normals:NN.length,totals:[...stats].sort((a,b)=>a[0].localeCompare(b[0]))}));
for(let x of rows.sort((a,b)=>a[0].localeCompare(b[0])))console.log(JSON.stringify(x));