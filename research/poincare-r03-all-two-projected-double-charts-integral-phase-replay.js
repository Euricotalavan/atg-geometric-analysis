"use strict";
// Input is the unchanged exact all-shapes modulo-two runner source.
let initial;
new Function("console",source)({log:x=>{if(initial)throw Error("multiple old outputs");initial=JSON.parse(x);}});
if(initial.totals.join()!=="138,54")throw Error("unexpected original menu");
const all=new Function(source.split("const totals=")[0]+"return rows.filter(r=>r.ranks.includes(5-r.b));")();
const expected=[[1,3],[-1,0],[1,0],[1,3],[-1,3],[1,0],[1,3],[1,0],[1,0],[1,3],[1,3],[1,0],[1,0],[1,3],[1,0],[1,3],[-1,0],[1,3],[1,0],[-1,3],[1,0],[1,3],[1,3],[-1,0],[1,3],[1,0],[-1,3],[1,0],[1,3],[1,0],[1,0],[1,3],[1,3],[1,0],[1,99],[1,99],[-1,99],[-1,99],[1,0],[-1,-3],[1,3],[-1,0],[1,-3],[-1,0],[-1,3],[1,0],[-1,99],[-1,99],[1,99],[1,99],[1,0],[1,0],[1,0],[1,0]];
function assert(x,msg){if(!x)throw Error(msg)}

const parameters=[3,0,0,3,3,0,-3,0,0,3,-3,0,0,3,0,0,0,0];
const signs=[1,1,1,1,1,1,-1,1,-1,1,1,-1,1,-1,1,1,1,1];
const inv=w=>[...w].reverse().map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join("");
const power=(a,k)=>k>=0?a.repeat(k):inv(a).repeat(-k);
const sub=(w,x,v)=>[...w].map(c=>c===x?v:c===inv(x)?inv(v):c).join("");
function literal(R,u){
 const k=R.ord.indexOf("3")<R.ord.indexOf("2")?3:0;
 let d="g"+power("a",u)+"hkl"+power("a",(R.sign==="co"?1:-1)*(u+k));
 for(const {x,v} of R.eliminate)d=sub(d,x,v);
 return d.replace(/[p-z]/gi,"");
}
const list=(w,B)=>[...w].map(x=>{let i=B.indexOf(x.toLowerCase());assert(i>=0,"uneliminated letter");return [i,x===x.toLowerCase()?1:-1]});
function magnus(word,n){
 let M=Array.from({length:n},()=>Array(n).fill(0n)),c=Array(n).fill(0n);
 for(let [i,s] of word){s=BigInt(s);for(let j=0;j<n;j++)M[j][i]+=c[j]*s;if(s===-1n)M[i][i]++;c[i]+=s;}
 return {M,c};
}
function orientation(word,n){
 let {M,c}=magnus(word,n);if(c.some(b=>b%2n))return null;
 let A=M.map((r,i)=>r.concat(r[i]).map(v=>Number((v%2n+2n)%2n))),j;
 for(let i=0;i<n;i++){for(j=i;j<n&&!A[j][i];j++);if(j===n)return null;[A[i],A[j]]=[A[j],A[i]];
  for(j=0;j<n;j++)if(j!==i&&A[j][i])A[j]=A[j].map((x,k)=>x^A[i][k]);}
 return A.map(r=>r[n]);
}
const pf=M=>{if(!M.length)return 1n;let s=0n;
 for(let j=1;j<M.length;j++)if(M[0][j])s+=BigInt((-1)**(j+1))*M[0][j]*
 pf(M.slice(1).filter((_,i)=>i+1!==j).map(r=>r.slice(1).filter((_,i)=>i+1!==j)));
 return s;};
function cover(word,ori,p){
 const start=p,t=ori.indexOf(1)*2,W=[];
 for(let [i,s] of word){if(s<0)p^=ori[i];let g=2*i+p;if(g!==t)W.push([g<t?g:g-1,s]);if(s>0)p^=ori[i];}
 assert(p===start,"old lift did not close");return W;
}
function intPf(word,ori,n){
 const z=cover(word,ori,0),o=cover(word,ori,1),g=2*n-1,cz=magnus(z,g).c,co=magnus(o,g).c;
 assert(cz.every((x,i)=>x===co[i]),"unequal old lift homology");
 let {M,c}=magnus(z.concat(o.slice().reverse().map(([i,s])=>[i,-s])),g);
 assert(c.every(x=>x===0n)&&M.every((r,i)=>r.every((x,j)=>x===-M[j][i])),"ratio not skew");
 M=M.map((a,i)=>a.concat(cz[i]));M.push(cz.map(x=>-x).concat(0n));return pf(M);
}

const str=w=>w.map(x=>x<0?"ABCDE"[-x-1]:"abcde"[x-1]).join("");
const invn=w=>[...w].reverse().map(x=>-x),red=w=>{let a=[];for(let x of w){if(a.at(-1)===-x)a.pop();else a.push(x)}return a},cyc=w=>{let a=red(w);while(a.length>1&&a[0]===-a.at(-1)){a=a.slice(1,-1)}return a};
const subn=(w,x,s)=>red(w.flatMap(z=>z===x?s:z===-x?invn(s):[z]));
const pown=(x,k)=>Array(Math.abs(k)).fill(k>=0?x:-x);
function elim(H,V=[],mods=[],count=6){
 if(!H.length)return {V,mods};
 for(let i=0;i<H.length;i++){let w=cyc(H[i]);for(let x of V.filter(a=>a!==1)){let k=w.findIndex(z=>Math.abs(z)===x);if(k<0||w.slice(k+1).some(z=>Math.abs(z)===x))continue;
 const s0=invn(w.slice(0,k)).concat([count],invn(w.slice(k+1))),s=w[k]<0?invn(s0):s0;
 let q=elim(H.filter((_,j)=>j!==i).map(w=>subn(w,x,s)),V.filter(y=>y!==x),mods.map(w=>subn(w,x,s)),count+1);if(q)return q;
 }}return null;
}
function original(row,u){const d=[...row.one,...pown(1,u),...row.two,...pown(1,row.coh?u+row.del:-u-row.del)];const E=elim(row.rel,[1,2,3,4,5],[d,row.j]);assert(E,"no literal cuff elimination");return {B:str(E.V),d:str(E.mods[0].filter(x=>Math.abs(x)<=5)),j:str(E.mods[1].filter(x=>Math.abs(x)<=5))}}
function check(W,ori,n){
 if(!ori.includes(1)){let {M,c}=magnus(W,n);return {pf:String(pf(M)),diff:c.map(String)}}
 let z=cover(W,ori,0),o=cover(W,ori,1),g=2*n-1,cz=magnus(z,g).c,co=magnus(o,g).c;
 let {M,c}=magnus(z.concat(o.slice().reverse().map(([i,s])=>[i,-s])),g);
 let diff=cz.map((a,i)=>a-co[i]); if(diff.some(x=>x))return {diff:diff.map(String)};
 assert(c.every(x=>x===0n)&&M.every((r,i)=>r.every((x,j)=>x===-M[j][i])),"ratio not skew");
 M=M.map((a,i)=>a.concat(cz[i]));M.push(cz.map(x=>-x).concat(0n));return {pf:String(pf(M)),diff:diff.map(String)};
}

assert(all.length===54&&expected.length===54,"missing chart");
let excluded=0,marked=0;
let rows=all.map((R,i)=>{
 let [sgn,offset]=expected[i],valid=[],checks=0;
 for(let r=0;r<4;r++){
  const O=original(R,r),n=O.B.length,ori=orientation(list(O.d,O.B),n);
  assert((ori!==null)===(R.ranks[r%2?0:1]===n),"disagrees with mod2 rank");
  if(!ori)continue;
  const orientable=ori.every(x=>x===0);
  assert(orientable===(offset===99)&&ori[0]===0,"unexpected original orientation");
  // On u=r+4t every lifted a run stays on a fixed sheet. Entries in the
  // first-degree term are affine in t, in the second degree at most quadratic.
  // Thus the bordered Pfaffian has degree at most 2n−1; the direct Pfaffian
  // has degree at most n. The 2n distinct integer checks prove the identities.
  for(let t=0;t<2*n;t++){
   const u=r+4*t,W=original(R,u);
   assert(W.B===O.B,"changed visible basis");
   const F=check(list(W.d,W.B),ori,n);
   assert(F.diff.every(x=>x==="0"),"nonmatching old homology");
   const p=BigInt(sgn)*(orientable?3n:BigInt(u+offset)**2n);
   assert(BigInt(F.pf)===p,"Pfaffian polynomial disagrees");
  }
  checks++;
  if(!orientable)for(const u of [-offset-1,-offset+1])if((u-r)%4===0)valid.push(u);
 }
 assert(checks===(offset===99?4:2),"unexpected parity classes");
 if(offset===99){assert(valid.length===0,"orientable obstruction");excluded++;}
 else assert(valid.length===2&&valid.every(x=>x%3!==0),"wrong phase recipients");
 marked+=valid.length;
 return {i,coherent:R.coh,x:R.x,y:R.y,rot:R.mask,order:R.order.join(""),old:R.c.c,
     j:R.j,hidden:R.b,offset:offset===99?null:offset,sign:sgn,phases:valid};
});
assert(excluded===8&&marked===92,"wrong final menu");
console.log(JSON.stringify({oldSlots:54,excluded,remaining:54-excluded,marked,rows}));
