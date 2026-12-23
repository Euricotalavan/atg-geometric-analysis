# Exact rank-two and six actual one-hit replay for 0120324516537467:98

This standalone exact integer replay checks the attached marked classification. Its physical part recompiles the original signed ribbon pairings from the actual rooted primal and dual face trees; signed strip index k denotes forward and -k-1 denotes reverse. Its noncommutative part checks only finite coefficient identities, not a discrete search assumption.

~~~js

const VS="xyzwmnrstu",zero="0000000000",K=c=>c?new Map([[zero,BigInt(c)]]):new Map(),vr=j=>new Map([[zero.slice(0,j)+"1"+zero.slice(j+1),1n]]),add=(p,q)=>{const r=new Map(p);for(const [v,a]of q){const b=(r.get(v)||0n)+a;if(b)r.set(v,b);else r.delete(v);}return r;},scale=(a,p)=>a?new Map([...p].map(([k,b])=>[k,BigInt(a)*b])):K(0),neg=p=>scale(-1,p),sub=(a,b)=>add(a,neg(b));const mul=(a,b)=>{let R=new Map;for(const [x,u]of a)for(const [y,v]of b){const m=[...x].map((z,j)=>+z+(+y[j])).join(""),s=(R.get(m)||0n)+u*v;if(s)R.set(m,s);else R.delete(m);}return R;};const sum=(...x)=>x.reduce(add,K(0)),prod=(...x)=>x.reduce(mul,K(1)),power=(x,n)=>Array.from({length:n},()=>x).reduce(mul,K(1));
const collect=(p,vs)=>sum(...[...p].map(([k,c])=>prod(K(c),...[...k].map((d,i)=>power(vs[i]||vr(i),+d))))),pr=p=>[...p].sort().map(([w,c])=>[String(c),[...w].map((n,i)=>+n?VS[i]+(+n>1?"^"+n:""):"").filter(Boolean).join("")].join("*")).join(" + ")||"0";
function MAdd(a,b){const r=new Map(a);for(const [w,p]of b){const q=add(r.get(w)||K(0),p);if(q.size)r.set(w,q);else r.delete(w);}return r;}
function MMul(a,b){const r=new Map;for(const [w,p]of a)for(const [z,q]of b)if(w.length+z.length<=4){const s=add(r.get(w+z)||K(0),mul(p,q));if(s.size)r.set(w+z,s);else r.delete(w+z);}return r;}
const MScale=(c,a)=>c?new Map([...a].map(([m,z])=>[m,scale(c,z)])):new Map();
function exp(L){let P=new Map([["",K(1)]]),r=new Map();const scales=[384,192,48,8,1];for(let i=0;i<=4;i++){r=MAdd(r,MScale(scales[i],P));P=MMul(P,L);}return r;}
function ell(x,y,u=K(0)){return new Map([["X",scale(2,x)],["Y",scale(2,y)],["XY",u],["YX",neg(u)]]);}
const rel=(L,s)=>[...s].map(c=>exp(MScale(c===c.toLowerCase()?1:-1,L[c.toLowerCase()]))).reduce(MMul),normalize=(R,w,s,a=1)=>new Map([...(R.get(w)||K(0))].map(([k,c])=>{const d=384n**BigInt(s.length);if((BigInt(a)*c)%d)throw Error("not integral "+w);return[k,BigInt(a)*c/d]}).filter(([,c])=>c));
const mass=(L,S)=>S.map(s=>{const r=rel(L,s);return ["XY","XXY","XYY","XXXY","XYXY","YYYX"].map((w,i)=>normalize(r,w,s,[1,6,-6,24,12,-24][i]));});

function register(KEY,mask){
const n=8,N=2*n,D=2*N;
const flip=Array.from({length:D},(_,d)=>(d+(d%2?D-3:3))%D);
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
function lower(w,start,sign){
  const seen=Array(n).fill(-1);let k=0;
  for(let i=0;i<N;i++){
    const x=w[(start+i*sign+N)%N];
    if(seen[x]===-1)seen[x]=k++;
    if(seen[x]!==w[i])return seen[x]<w[i];
  }return false;
}
const red=a=>{let b=[];for(const x of a)if(b.at(-1)===-x)b.pop();else b.push(x);return b;};
const inv=a=>a.slice().reverse().map(x=>-x);
function forest(n){let a=Array.from({length:n},(_,i)=>i);
  const r=i=>a[i]===i?i:a[i]=r(a[i]);
  return (i,j)=>{i=r(i);j=r(j);if(i===j)return false;a[i]=j;return true;};
}
function compile(W,f,face){
  const join=forest(n),T=[];
  for(let i=0;i<N;i++)if(join(W[i],W[(i+1)%N]))T.push(i);
  const dual=forest(f.length),S=[],A=Array.from({length:f.length},()=>[]);
  for(let i=0;i<N;i++)if(!T.includes(i)){
    const a=face[2*i],b=face[flip[2*i]];
    if(dual(a,b)){S.push(i);A[a].push([b,i]);A[b].push([a,i]);}
  }
  if(T.length!==7||S.length!==5)throw Error("tree counts");
  let old=Array.from({length:N},(_,i)=>T.includes(i)?[]:[i+1]);
  let R=f.map(p=>red(p.flatMap(d=>d%2?inv(old[edge(d)]):old[edge(d)])));
  let trace=red(old.flat());
  function visit(i,prev){
    for(const [j,s] of A[i])if(j!==prev){
      visit(j,i);
      const key=s+1,Q=R[j],k=Q.findIndex(x=>Math.abs(x)===key);
      if(k<0||Q.filter(x=>Math.abs(x)===key).length!==1)throw Error("literal leaf");
      let v=Q.slice(k+1).concat(Q.slice(0,k));if(Q[k]>0)v=inv(v);
      const change=w=>red(w.flatMap(x=>x===key?v:x===-key?inv(v):[x]));
      R=R.map(change);trace=change(trace);old=old.map(change);
    }
  }
  visit(0,-1);
  const B=Array.from({length:N},(_,i)=>i).filter(i=>!T.includes(i)&&!S.includes(i));
  function print(w){return w.map(x=>{
    const a="abcd"[B.indexOf(Math.abs(x)-1)];if(!a)throw Error("old tree image");
    return x>0?a:a.toUpperCase();
  }).join("");}
  if(B.length!==4||R.slice(1).some(x=>x.length)||R[0].length!==8)throw Error("remaining complex");
  const words=[R[0],trace].map(print);
  for(const w of words)for(const a of "abcd")
    if([...w].filter(c=>c===a).length!==[...w].filter(c=>c===a.toUpperCase()).length)
      throw Error("not balanced");
  return {T,S,B,words,old:old.map(print)};
}

const w=[...KEY].map(Number),rot=[],F=new Array(D).fill(-1),f=[];
for(let j=0;j<n;j++){const p=2*w.indexOf(j),q=2*w.lastIndexOf(j),u=(mask>>j&1)?q+1:q,v=2*q+1-u;
rot[p]=u;rot[u]=p+1;rot[p+1]=v;rot[v]=p;}
for(let d=0;d<D;d++)if(F[d]<0){
 let s=d,p=[];do{F[s]=f.length;p.push(s);s=rot[flip[s]];}while(s!==d);f.push(p);}
if(f.length!==6||f.some(p=>p.length<3))throw Error("actual faces");
return compile(w,f,F);
}


const o=K(0),e=K(1),[x,y,z,w,m,n,r,s,t,u]=[0,1,2,3,4,5,6,7,8,9].map(vr);
const W=["dbaDCAcB","BDCAcaCbcd"];
const eq=(a,b)=>{if(sub(a,b).size)throw Error(pr(a)+" != "+pr(b));};
const wedge=[["ab",0,0],["ac",-1,-1],["ad",-1,0],["bc",0,1],["bd",-1,1],["cd",0,0]];
for(const [ij,a,b]of wedge){
 const L=Object.fromEntries([..."abcd"].map(c=>[c,ell(c===ij[0]?e:o,c===ij[1]?e:o)]));
 mass(L,W).forEach((row,i)=>eq(row[0],K(i?b:a)));
}
const z0=neg(add(x,y)),w0=neg(sum(x,scale(2,y))),L={a:ell(e,o),b:ell(o,e),c:ell(x,y,m),d:ell(z,w,n)};
const d2=mass(L,W).map(row=>row.slice(0,3).map(p=>collect(p,[x,y,z0,w0])));
const d3=[
 [sum(neg(n),neg(m),y,neg(power(y,2)),x),sum(neg(n),y,neg(power(y,2)),x,neg(mul(x,y)))],
 [sum(neg(m),y,neg(power(y,2)),neg(mul(x,y))),sum(n,m,y,neg(power(y,2)),scale(-2,mul(x,y)),neg(power(x,2)))]
];
d2.forEach((v,i)=>{eq(v[0],o);for(let j=1;j<=2;j++)eq(v[j],scale(3,d3[i][j-1]));});
const bad={a:ell(e,K(-1),m),b:ell(K(-2),K(-3),n),c:ell(e,o),d:ell(o,e)};
const br=[[add(K(3),m),sum(K(9),n,m)],[sum(K(-3),neg(n),m),sum(K(-6),neg(n))]];
mass(bad,W).forEach((row,i)=>{eq(row[0],o);for(let j=1;j<=2;j++)eq(row[j],scale(3,br[i][j-1]));});
function EL(x,y,m,r,s){return MAdd(ell(x,y,m),new Map([["XXY",r],["XYX",scale(-2,r)],["YXX",r],["XYY",neg(s)],["YXY",scale(2,s)],["YYX",neg(s)]]));}
const bad4={a:EL(e,K(-1),K(-3),r,s),b:EL(K(-2),K(-3),K(-6),t,u),c:ell(e,o),d:ell(o,e)};
const v4=[
 [sum(K(26),scale(12,r)),sum(K(52),scale(12,t),scale(12,s),scale(12,r)),sum(K(-34),scale(12,u),scale(12,s))],
 [sum(K(-22),scale(-12,t),scale(12,r)),sum(K(-58),scale(-12,u),scale(-12,t),scale(12,s)),sum(K(-12),scale(-12,u))]
];
mass(bad4,W).forEach((v,i)=>{v.slice(0,3).forEach(a=>eq(a,o));for(let j=3;j<=5;j++)eq(v[j],v4[i][j-3]);});
if(52-48+46-26!==24)throw Error("quartic residue");

const iv=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase(),iw=w=>[...w].reverse().map(iv).join(""),red=w=>[...w].reduce((a,c)=>a.at(-1)===iv(c)?a.slice(0,-1):a+c,"");
const put=(w,M)=>red([...w].map(c=>c===c.toLowerCase()?M[c]:iw(M[c.toLowerCase()])).join(""));
const ab=s=>[...s].reduce(([x,y],c)=>[x+(c==="p")-(c==="P"),y+(c==="q")-(c==="Q")],[0,0]);
function pref(s,M,A){
 let p=[0,0],R=Object.fromEntries([...A].map(c=>[c,[0,0]]));
 for(const c0 of s){const c=c0.toLowerCase(),a=c===c0?1:-1,v=ab(M[c]);
  if(a>0)p=p.map((x,i)=>x+v[i]);if(A.includes(c))R[c]=R[c].map((v,i)=>v+a*p[i]);if(a<0)p=p.map((x,i)=>x-v[i]);}
 return Object.values(R);
}
const models=[{a:"p",b:"q",c:"",d:""},{a:"p",b:"q",c:"p",d:"PQ"},{a:"p",b:"q",c:"q",d:"QPQ"},{a:"",b:"",c:"p",d:"q"}];
for(let i=0;i<4;i++){
 const M=models[i],A=i===3?"ab":"cd",l=W.map(v=>pref(v,M,A));
 if(W.some(v=>put(v,M)))throw Error("literal baseline");
 const expect=i===3?[[[1,1],[0,1]],[[1,0],[-1,-1]]]:[[[-1,0],[-1,-1]],[[-1,1],[0,1]]];
 if(JSON.stringify(l)!==JSON.stringify(expect))throw Error("signed prefix forms");
}
const key="0120324516537467",mask=98,chart=register(key,mask);
if(chart.T.join()!=="0,1,3,5,6,8,11"||chart.S.join()!=="2,4,7,9,15"||chart.B.join()!=="10,12,13,14"||
   chart.words.join("|")!==W.join("|")||chart.old.join("|")!=="||B||DCAc|||a||CA|a||b|c|d|")throw Error("true original rooted words");
const ro=Array.from({length:8},(_,i)=>{const a=2*key.indexOf(i),b=2*key.lastIndexOf(i);return mask>>i&1?[a,b+1,a+1,b]:[a,b,a+1,b+1];});
const flip=d=>(d+(d%2?29:3))%32,j=d=>d%2?((d-1)/2+15)%16:d/2;
function circuit(P){
 const l=P.map(k=>k<0?flip(2*(-k-1)):2*k), seen=new Set();
 for(let i=0;i<l.length;i++){
   const a=ro.findIndex(r=>r.includes(l[i])),b=ro.findIndex(r=>r.includes(flip(l[i])));
   if(seen.has(a)||b!==ro.findIndex(r=>r.includes(l[(i+1)%l.length])))throw Error("actual simple old circuit");
   seen.add(a);
 }
 return {l,word:red(l.map(d=>d%2?iw(chart.old[j(d)]):chart.old[j(d)]).join("")),darts:new Set(l.flatMap(d=>[d,flip(d)]))};
}
const rows=[
 [0,1,[7,8,9],"aCA",[12,13,14],"bcd",6,-1],
 [0,2,[0,-8,-10,14,15],"cd",[1,-5,11,12,13,-9],"Cacdbc",7,1],
 [0,3,[7,8,9],"aCA",[0,1,2],"B",1,1],
 [1,2,[12,13,14],"bcd",[0,8,9,10,4,2],"CDCAcB",6,1],
 [1,3,[2,3,4],"BDCAc",[6,10,11,12],"ab",3,1],
 [2,3,[0,8,9,10,4,2],"CDCAcB",[1,5,6,7],"a",5,1]
];
function det(A){if(A.length===1)return A[0][0];return A[0].reduce((x,y,j)=>x+(-1)**j*y*det(A.slice(1).map(a=>a.filter((_,i)=>i!==j))),0);}
const H=models.map(M=>[0,1].map(k=>[..."abcd"].map(c=>ab(M[c])[k])));
for(const [i,i1,P,p,Q,q,v,k] of rows){
 const A=circuit(P),B=circuit(Q);
 if(A.word!==p||B.word!==q||put(p,models[i])||put(q,models[i1])||[...A.darts].some(d=>B.darts.has(d)))throw Error("actual paired disjoint strips and word deaths");
 const hit=ro.map((a,i)=>[i,a.map(d=>A.darts.has(d)?"a":B.darts.has(d)?"b":"").join("")]).filter(([i,w])=>w==="abab"||w==="baba");
 if(hit.map(([i])=>i).join()!==String(v)||det(H[i].concat(H[i1]))!==k)throw Error("actual one-hit and stacked determinant");
}
console.log("other mask 98: exact quartic exclusion, four genuine target words, six actual disjoint-strip one-hits, all determinants units");

~~~