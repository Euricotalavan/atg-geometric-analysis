# Two real compression rims in 0120324516746357:98 are disjoint and their marked torus families overlap once

Use the actual genus-two filling null trace with temporal word \(0120324516746357\) and rotation mask \(98\), or its simultaneous mirror, from [the genuine eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). There are two specified genuine disjoint nonseparating original compression rims \(\delta_0,\delta_1\) with independent integral homology. Compression on either one kills the actual trace before lower filling; each supplies a genuinely infinite marked lower torus-filling family. Their intersection is exactly one whole marked handlebody, at the primitive slopes computed below. Every actual opposite pair in which each side belongs to at least one of these two families is weakly reducible. This does not prove the two families exhaust the complete trace-killing roster.

## 1. The two actual cuts and their exact lower markings

Use the genuine original surface and trace words \(\mathsf{abACBDcd}\) and \(\mathsf{cdbACBDcaCACBDabcd}\) in the true rooted \(a,b,c,d\) basis. The old signed strip path of \(\delta_0\) is
\[
                      (0,\bar7,\bar6,\bar5,2),
\]
where bars mean reverse traversal. Its true cyclic word is \(\mathsf{Ad}\). The actual rim \(\delta_1\) from [the five additional infinite branches](poincare-r03-five-further-actual-eight-crossing-charts-have-explicit-infinite-torus-filling-branches.md) has old path \((1,5,11,\bar8)\) and true cyclic word \(\mathsf{ACBD}\). Each closes with distinct vertices, and its rooted word has primitive nonzero integral homology, so each underlying rounded circle is simple and nonseparating. The two words represent independent homology vectors \((-1,0,0,1)\) and \((-1,-1,-1,-1)\) respectively.

They share only original strip 5. Choose first-before-second at its forward dart and reverse that local order at the inverse dart, on the same strip. The true crossing orders then have no alternating pair of chord endpoints at any crossing disk. Therefore the rounded circles can be drawn disjointly on the same actual \(\Sigma\), using their original strip lanes. Independence also means that their union does not separate \(\Sigma\): if two disjoint individually nonseparating circles disconnect an orientable surface, a complementary component has the two circles as its boundary, with oppositely or coherently signed classes summing to zero. Thus they give the actual surface marking of a nonseparating two-curve co-system.

Attach a genuine lower compressing \(2\)-handle along \(\delta_0\) to make \(C_0\). On its true word quotient \(a=d\). The actual surviving face is \(\mathsf{dbDCBDcd}=[db,DC]\); the actual traced word is \(\mathsf{cdbDCBDcdC}\), conjugate to that face. Set \(t_0=d,U_0=db,V_0=DC\): in the free three-letter ambient group their inverse expressions are \(d=t_0,b=t_0^{-1}U_0,c=V_0^{-1}t_0^{-1}\). This is the genuine \(\mathbb Z*\mathbb Z^2\) topological group of \(C_0\). For \(C_1\), the cut on the actual \(\delta_1\), the already checked relation is \([U_1,V_1]\), with \(t_1=c,U_1=CB,V_1=D\); the actual trace is that relation. In each exact topological compressionbody \(C_i\), the subgroup \(\langle U_i,V_i\rangle\) is the entire actual negative torus group after a simultaneous stem conjugacy, by the free-product and primitive-summand argument in the cited five-branch theorem. Thus its primitive slope quotients are precisely the genuine whole fillings in this named family.

## 2. One exact overlap and original opposite weak pairs

In \(C_0\) the remaining marked \(\delta_1\) has word \(\mathsf{DCBD}=V_0U_0^{-1}\); the true lower slope is \((-1,1)\) in \((U_0,V_0)\). In \(C_1\) the remaining marked \(\delta_0\) has word \(\mathsf{dbcd}=V_1^{-1}U_1^{-1}V_1^{-1}=U_1^{-1}V_1^{-2}\); its true slope is \((-1,-2)\). Both are primitive. In either family the only lower solid-torus meridian line killing that primitive slope is its own line: the lower group maps to the actual solid torus's infinite cyclic group as the primitive quotient. This proves there is exactly one candidate overlap, and both prescribed fillings are the overlap: each is boundary-marked and kills both original rims. Equivalently they both fill the actual two-rim co-system, whose dual compression caps the one resulting sphere, yielding a genuine whole marked handlebody and its unique disk-kernel marking. There is no identification of unrelated lower slope families through homology alone.

Every actual opposite pair with one branch choice for each side therefore has genuine disjoint opposite original disks, using the two disjoint physical rims if the branch choices differ and a small parallel push of the same rim if not. In particular such a pair cannot be strongly irreducible; the conclusion does not exclude other handlebodies killing the trace on either side.

## 3. Exact local check

The local compiler re-registers the two circuits in the actual original crossing marks. It checks the physical shared-strip lane order, the true post-cut face and trace words, and the two actual lower torus word comparisons.

~~~js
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


const w="0120324516746357",n=16,mask=98,Q=register(w,mask),P=[[0,-8,-7,-6,2],[1,5,11,-9]],edge0=d=>d%2?((d-1)/2+15)%16:d/2;
const iv=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase(),iw=w=>[...w].reverse().map(iv).join(""),red=w=>[...w].reduce((a,c)=>a.at(-1)===iv(c)?a.slice(0,-1):a+c,"");
const cyc=w=>{w=red(w);while(w.length>=2&&w[0]===iv(w.at(-1)))w=w.slice(1,-1);return w;};
const put=(w,M)=>red([...w].map(c=>c===c.toLowerCase()?M[c]:iw(M[c.toLowerCase()])).join(""));
function circuit(P){let A=new Set(),B=new Set(),q="",last,start;for(let k of P){let j=k<0?-k-1:k,[a,b]=[w[j],w[(j+1)%n]];if(k<0)[a,b]=[b,a];if(A.has(j)||B.has(a)||last!==undefined&&last!==a)throw Error("real circuit");
start??=a;last=b;A.add(j);B.add(a);q+=k<0?iw(Q.old[j]):Q.old[j];}if(last!==start)throw Error("not closed");return{edges:[...A],word:cyc(q)};}
const [x,y]=P.map(circuit);if(x.word!=="Ad"||y.word!=="ACBD")throw Error("signed rims");
const sh=x.edges.filter(i=>y.edges.includes(i));if(sh.join()!=="5")throw Error("actual share");
for(let v=0;v<8;v++){const p=2*w.indexOf(v),q=2*w.lastIndexOf(v),r=mask>>v&1?[p,q+1,p+1,q]:[p,q,p+1,q+1];const A=r.map(d=>{let j=edge0(d),a=x.edges.includes(j),b=y.edges.includes(j);
return a&&b?d%2?"ba":"ab":a?"a":b?"b":"";}).join("");if(A==="abab"||A==="baba")throw Error("not a real disjoint lane");}
const M={a:"d",b:"b",c:"c",d:"d"},N={a:"CBD",b:"b",c:"c",d:"d"};
if(Q.words.map(w=>put(w,M)).join("|")!=="dbDCBDcd|cdbDCBDcdC"||Q.words.map(w=>put(w,N)).join("|")!=="CBDbcd|CBDbcd")throw Error("old compression groups");
if(put(y.word,M)!=="DCBD"||put(x.word,N)!=="dbcd")throw Error("true mutual lower slope");
if(put("vU",{v:"DC",u:"db"})!=="DCBD"||put("VUV",{v:"D",u:"CB"})!=="dbcd")throw Error("physical torus word in first or second axes");
console.log("two true disjoint independent compression rims, both physical cut relators and both lower slope substitutions verified");

~~~
