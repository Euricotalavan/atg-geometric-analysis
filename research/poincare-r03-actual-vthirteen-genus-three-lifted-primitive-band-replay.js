"use strict";
// Each incidence has a before/after partner across a scar. The real upstairs
// cut ball restores just the x-tree handle, so only its true paired intervals
// connect the two lifted copies of the sphere's complementary faces.
const inv=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const rev=s=>[...s].reverse().map(inv).join("");
const sg=(w,x)=>[...w].reduce((s,y)=>s+(y===x?1:y===inv(x)?-1:0),0);
function red(w){let a=[];for(const x of w)if(a.at(-1)===inv(x))a.pop();else a.push(x);while(a.length>1&&a[0]===inv(a.at(-1)))a=a.slice(1,-1);return a.join("");}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(z=>[x,...z])):[[]]}
function go(w){
 const n=w.length,scar=Object.fromEntries([..."xXyY"].map(x=>[x,[]]));const mate=[],edge=[],rot=[];
 const idx=[sg(w,"y")&1,sg(w,"x")&1];if(idx[0]!==1||idx[1]!==0)throw Error("adapted");
 const pre=[0];for(const x of w)pre.push((pre.at(-1)+Number(x.toLowerCase()==="x"))%2);
 function lift(k,j){let a=[];j=(j+pre[k])%2;for(let i=0;i<n;i++){const x=w[(k+i)%n];
 if(x==="y"){a.push(j?"r":"q");}else if(x==="Y"){a.push(j?"R":"Q");}
 else if(j&&x==="x")a.push("p");else if(!j&&x==="X")a.push("P");
 if(x.toLowerCase()==="x")j=1-j;
 }return a.join("");} // Keep its actual base until after the oriented product.
 for(let k=0;k<n;k++){const x=w[k];scar[x].push(2*k);scar[inv(x)].push(2*k+1);mate.push(2*k+1,2*k);const j=(k+1)%n;edge[2*k+1]=2*j;edge[2*j]=2*k+1;}
 const P=[..."xy"].map(x=>{const[a,...zz]=scar[x];return perms(zz).map(p=>[a,...p]);});
 let tries=0,sphere=0;const out=[];
 function f(d){if(d===2){let nf=0,F=Array(2*n).fill(-1);++tries;
 for(let i=0;i<2*n;i++){if(F[i]>=0)continue;let j=i;while(F[j]<0){F[j]=nf;j=rot[edge[j]]}++nf}
 if(nf!==n-2)return;++sphere;
 const p=Array.from({length:2*nf},(_,i)=>i);
 function find(x){if(p[x]===x)return x;return p[x]=find(p[x])}
 function join(x,y){x=find(x);y=find(y);if(x!==y)p[y]=x}
 for(const a of scar.x){const x=F[edge[a]],y=F[edge[mate[a]]];join(x,nf+y);}
 function endpoint(j,k,l){const s=(j+pre[k])%2,d=2*k;return find(s*nf+F[(l^s)?d:edge[d]]);}
 let hit=[];
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  if(i===j||endpoint(0,a,i)!==endpoint(1,b,j))continue;
  const U=lift(a,0),V=lift(b,1),W=red(U+rev(V));
  const cand=w=>[..."pqr"].filter(x=>[...w].filter(c=>c.toLowerCase()===x).length===1);
  if(cand(W).length)hit.push({a,b,i,j,U,V,W,yes:cand(W)});
 }
 out.push({rotation:rot.slice(),faces:F,hit});return;}
 for(const o of P[d]){for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];rot[a]=b;if(d===0)rot[mate[a]]=mate[b];else rot[mate[b]]=mate[a];}f(d+1);}}
 f(0);return {tries,sphere,out};}

const words=["XXyyXYXXyyxYY","XXyXYYXXyyxYY","XXYYXyXXYYxyy","XXYXyyXXYYxyy"];
function run(){return words.map(w=>{
 const A=go(w);
 if(A.tries!==86400||A.sphere!==2)throw Error("unexpected real rotation census "+w);
 return {w,tries:A.tries,sphere:A.sphere,states:A.out.map(o=>{
  const G=o.hit.filter(h=>h.yes.length);
  if(G.length!==19)throw Error("unexpected opposite-side band census "+w);
  // These count indexed endpoints and sides, not isotopy classes of bands.
  return {actual:G.length,witness:G[0]};
 })};
});}
module.exports={run};

