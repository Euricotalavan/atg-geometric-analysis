# An executable scar register extracts six generators and the marked cusp words

For an actual one-cusp or two-cusp opposite exterior, use the marked overlap and old disk cuts of the [geometric scar-word theorem](poincare-r03-an-actual-opposite-two-cusp-scar-diagram-gives-six-generators-and-all-genuine-peripheral-words.md). The finite algorithm below implements its six-generator, five-relator presentation and the true old cusp words. Besides its finite surface and trace checks it verifies that the reported meridians are an integral homology basis and the reported preferred longitudes are homologically zero. The code was replayed on a synthetic four-boundary triangulation and on deliberately corrupted inputs. **No actual standard-bridge near-and-far polygon instance, evaluated group words, or dense-slope list is computed here.**

## 1. Exact physical input and what the checks certify

Use the common genuine old level with the actual cuff collars deleted, and one common base vertex off all actual disk rims. The finite input object is:

- \(\texttt{V}\): number of vertices, labelled \(\texttt{0},\ldots,\texttt{V-1}\). \(\texttt{T}\): oriented triangles, with their true common vertices identified, in the corresponding *abstract simplicial complex* (subdivide an earlier polygonal or generalized triangulation if necessary). \(\texttt{root}\): common base vertex. All vertices avoid the old cut circles, and edges meet them transversely at their sorted actual contacts.
- \(\texttt{tracesA},\texttt{tracesB}\): edge dictionaries indexed by \(\texttt{"u,v"}\) with \(u<v\). Each word is the signed sequence in the current three actual disk labels \(1,2,3\) of that bank when the edge runs \(u\to v\). Reversing the edge reverses the sequence and signs. Actual signs come from the chosen coorientation of the disk scars; in a transverse rational polygon they are literal oriented crossing signs with that coorientation. The word records come from the old complete disk cuts, not from a chosen abelianization.
- \(\texttt{cusps}\): one record for each actual cuff. Each has its distinct \(\texttt{name}\), \(\texttt{minus}\) and \(\texttt{plus}\) lip vertices on the **two** true boundary circles of that removed collar, and \(\texttt{Acut},\texttt{Bcut}\) in their respective signed local labels. These words trace the actual grooved semicircles flattened in the two bank collars: the A trace goes minus to plus, and the B trace goes plus to minus. \(\texttt{meridianSign}\) corrects the resulting orientation to the desired true meridian; \(\texttt{longitudeSign}\) corrects the boundary orientation of the minus lip to the actual signed preferred parallel. Both take values \(\pm1\). These orientation and path flags are supplied geometric input. In the actual two-cusp chart preference and mutual linking zero follow from the [actual framed lane proof](poincare-r03-two-independent-actual-lane-twists-realize-every-opposite-phase-and-lower-figure-eight-fill.md#2-three-preferred-slopes-and-all-genuine-partial-parents).

The algorithm checks oriented edge incidence, connected manifold vertex links, closed boundary cycles, and exactly the labelled cusp pairing. A boundary-rooted dual spanning tree deletes each triangle with its true free parent edge, from root to leaves. Indeed any noninitial parent edge has its other triangle already removed, and was not that other triangle's removed edge. This is an elementary collapse of the actual surface complex to a connected graph; the graph maximal tree then gives exactly five based free loops when its rank is five. The individual vertex edge paths use this same tree. For each real triangle its two words are checked to be trivial in the two free disk-cut groups. This validates consistency on the actual triangular cells and not only on homology.

Van Kampen identifies the two actual group maps on the five genuine graph generators. Read the A and B words, and append the inverse B word to the A word, with B generator labels shifted by three. For each cusp the word \(m\) consists of the based A semicircle then based B semicircle, using the access from the same root to each lip. The word \(l\) is the actual based minus-lip circle in A. These give the underlying orientation choices in the geometric scar theorem; invert only when the corresponding input sign requests it. Attaching any genuine lane slope \(p\mu+q\lambda\) then means appending the actual word \(m^p l^q\) as a relator, not a relabelling of the lower figure-eight cusp.

The homology checks use the exponent vectors of the five true relators as rows of a matrix with six columns. Rank \(6-m\), where \(m\) is the number of actual cusps, is verified by integral minors. Appending the \(m\) reported meridians gives a lattice of index one if and only if the maximal minors have gcd one. In that case the reported meridians give a surjection \(\mathbb Z^m\to H_1\) of groups of equal rank, hence an isomorphism (its kernel is torsion-free of rank zero). The relation lattice is consequently saturated, so testing each preferred longitude against the rational row rank is an integral test that it is zero in \(H_1\). All arithmetic is exact. These checks reject some erroneous diagrams; they do **not** authenticate the physical provenance of an arbitrary self-consistent trace or turn a nonmarked triangulation into this actual chart.

## 2. Standalone extractor and a synthetic replay

Use the first block, then call \(\texttt{extract}\) with a marked input object. The second block checks a model of a torus with four deleted squares with chosen synthetic free words, and checks rejection of four different errors. It is a code validation, not a topology example of the supplied opposite chart.

~~~js
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const inv=w=>Array.from(w).reverse().map(x=>-x);
const reduceParts=parts=>{const a=[];for(const p of parts)for(const x of p)
  a.at(-1)===-x?a.pop():a.push(x);return a;};
const red=(...p)=>reduceParts(p);
const key=(i,j)=>i<j?i+","+j:j+","+i;
const add=(map,k,x)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(x);};
function triangulation(V,T,root){
 const vertex=i=>Number.isInteger(i)&&i>=0&&i<V;
 check(Number.isInteger(V)&&V>0&&vertex(root),"bad vertices/root");
 check(Array.isArray(T)&&T.length>0,"empty triangles");
 const E=new Map(), L=Array.from({length:V},()=>new Map()), faces=new Set();
 for(const [f,t] of T.entries()){
   check(Array.isArray(t)&&t.length===3&&t.every(vertex)&&new Set(t).size===3,"bad triangle");
   const s=t.slice().sort((a,b)=>a-b).join(",");
   check(!faces.has(s),"repeated triangle");faces.add(s);
   for(let i=0;i<3;i++){
     const [u,v,w]=[t[i],t[(i+1)%3],t[(i+2)%3]];
     add(E,key(u,v),[f,u,v]);add(L[u],v,w);add(L[u],w,v);
   }
 }
 const out=new Map(),into=new Map(),dual=Array.from({length:T.length+1},()=>[]);
 const exterior=T.length;
 for(const [k,e] of E){
   check(e.length===1||e.length===2,"nonmanifold edge");
   const [f,u,v]=e[0],g=e[1]?.[0]??exterior;
   if(e.length===2)check(u===e[1][2]&&v===e[1][1],"triangle directions disagree");
   else {check(!out.has(u)&&!into.has(v),"nonmanifold boundary vertex");
     out.set(u,v);into.set(v,u);}
   dual[f].push([g,k]);dual[g].push([f,k]);
 }
 const components=[],part=new Map();
 for(const start of out.keys())if(!part.has(start)){
   const c=[];let v=start;
   while(!part.has(v)){
     check(out.has(v)&&into.has(v),"open boundary");
     part.set(v,components.length);c.push(v);v=out.get(v);
   }
   check(v===start&&c.length>=3,"bad boundary cycle");components.push(c);
 }
 for(let v=0;v<V;v++){
   const K=L[v],ends=[...K.values()].filter(a=>a.length===1).length;
   check(K.size>0&&[...K.values()].every(a=>a.length===1||a.length===2),"bad vertex link");
   check(ends===(out.has(v)?2:0),"wrong boundary vertex link");
   const Q=[[...K.keys()][0]],seen=new Set(Q);
   for(let i=0;i<Q.length;i++)for(const x of K.get(Q[i]))if(!seen.has(x)){seen.add(x);Q.push(x);}
   check(seen.size===K.size,"pinched vertex link");
 }
 const step=[],Q=[exterior],seen=new Set(Q);
 for(let i=0;i<Q.length;i++)for(const [f,k] of dual[Q[i]])if(!seen.has(f)){
   seen.add(f);Q.push(f);step.push([f,k]);
 }
 check(step.length===T.length,"triangle dual not reached from boundary");
 const removed=new Set(step.map(([,k])=>k)), keep=[...E.keys()].filter(k=>!removed.has(k));
 const G=Array.from({length:V},()=>[]);
 for(const k of keep){const [u,v]=k.split(",").map(Number);G[u].push(v);G[v].push(u);}
 for(const a of G)a.sort((x,y)=>x-y);
 const path=Array(V),tree=new Set(),W=[root];path[root]=[root];
 for(let i=0;i<W.length;i++)for(const v of G[W[i]])if(!path[v]){
   const u=W[i];path[v]=[...path[u],v];W.push(v);tree.add(key(u,v));
 }
 check(W.length===V,"spine not connected");
 const free=keep.filter(k=>!tree.has(k)).map(k=>k.split(",").map(Number));
 return {E,step,keep,free,path,out,part,components};
}
const det=A=>A.length===0?1n:A[0].reduce((z,a,j)=>
 z+(j%2?-a:a)*det(A.slice(1).map(r=>r.filter((_,k)=>j!==k))),0n);
function* choose(n,k,s=0,r=[]){
 if(k===0){yield r;return;}
 for(let i=s;i<=n-k;i++)yield*choose(n,k-1,i+1,[...r,i]);
}
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const vec=w=>{const a=Array(6).fill(0n);for(const x of w)a[Math.abs(x)-1]+=x>0?1n:-1n;return a;};
function* minor(R,k){
 for(const I of choose(R.length,k))for(const J of choose(6,k))
   yield det(I.map(i=>J.map(j=>R[i][j])));
}
function extract({V,T,root,tracesA,tracesB,cusps}){
 const S=triangulation(V,T,root), {E,path,part,components}=S;
 const m=cusps?.length;
 check((m===1||m===2)&&components.length===2*m,"expected labelled cusp pairs");
 check(S.free.length===5&&V-E.size+T.length===-4,"overlap is not the specified rank-five surface");
 const valid=w=>Array.isArray(w)&&w.every(x=>Number.isInteger(x)&&0<Math.abs(x)&&Math.abs(x)<=3);
 function make(tr,offset){
   check(tr&&Object.keys(tr).length===E.size,"bad edge trace table size");
   for(const k of E.keys())check(Object.hasOwn(tr,k)&&valid(tr[k]),"missing/bad edge trace "+k);
   function edge(u,v){const w=tr[key(u,v)].map(x=>Math.sign(x)*(Math.abs(x)+offset));
     return u<v?w:inv(w);}
   function walk(p){return reduceParts(p.slice(1).map((v,i)=>edge(p[i],v)));}
   for(const [u,v,w] of T)check(walk([u,v,w,u]).length===0,"nontrivial triangle trace");
   return {walk,offset};
 }
 const A=make(tracesA,0),B=make(tracesB,3);
 const rels=S.free.map(([u,v])=>{
   const loop=[...path[u],v,...path[v].slice(0,-1).reverse()];
   return red(A.walk(loop),inv(B.walk(loop)));
 });
 const ports=[],used=new Set(),names=new Set();
 for(const {name,minus,plus,Acut,Bcut,meridianSign,longitudeSign} of cusps){
   const l=part.get(minus),r=part.get(plus);
   check(typeof name==="string"&&name.length>0&&!names.has(name),"bad cusp name");
   check(l!==undefined&&r!==undefined&&l!==r&&!used.has(l)&&!used.has(r),"mispaired true lips");
   check(valid(Acut)&&valid(Bcut)&&[-1,1].includes(meridianSign)&&[-1,1].includes(longitudeSign),"bad cusp record");
   names.add(name);used.add(l);used.add(r);
   const s=path[minus],t=path[plus];
   const Mb=red(A.walk(s),Acut,inv(A.walk(t)),B.walk(t),
     Bcut.map(x=>Math.sign(x)*(Math.abs(x)+3)),inv(B.walk(s)));
   const edgeCircle=[minus];
   do edgeCircle.push(S.out.get(edgeCircle.at(-1)));while(edgeCircle.at(-1)!==minus);
   const Lb=red(A.walk(s),A.walk(edgeCircle),inv(A.walk(s)));
   ports.push({name,mu:meridianSign===1?Mb:inv(Mb),lambda:longitudeSign===1?Lb:inv(Lb)});
 }
 const rv=rels.map(vec), D=6-m, rvMu=[...rv,...ports.map(p=>vec(p.mu))];
 check([...minor(rv,D)].some(x=>x!==0n)&&[...minor(rv,D+1)].every(x=>x===0n),"wrong H1 rank");
 check([...minor(rvMu,6)].reduce(gcd,0n)===1n,"actual meridians not an integral H1 basis");
 for(const p of ports)check([...minor([...rv,vec(p.lambda)],D+1)].every(x=>x===0n),"nonzero preferred longitude in H1");
 return {generators:["A1","A2","A3","B1","B2","B3"],relators:rels,ports};
}
~~~

~~~js
function testTwo(){
 const n=6,V=n*n,T=[],at=(i,j)=>(i%n)+n*(j%n),bad=new Set(["1,1","1,4","4,1","4,4"]);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!bad.has(i+","+j)){
   const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);T.push([a,b,c],[a,c,d]);
 }
 const root=0,S=triangulation(V,T,root);
 function wordTable(which){
   const R=Object.fromEntries(S.keep.map(k=>[k,[]]));
   for(let i=0;i<2;i++)R[key(...S.free[i+which*2])]=[i+1];
   for(const [f,k] of S.step.slice().reverse()){
     const t=T[f],i=t.findIndex((u,i)=>key(u,t[(i+1)%3])===k);
     const [u,v,w]=[t[i],t[(i+1)%3],t[(i+2)%3]];
     const rd=(a,b)=>a<b?R[key(a,b)]:inv(R[key(a,b)]);
     const pass=inv(red(rd(v,w),rd(w,u)));R[k]=u<v?pass:inv(pass);
   }
   return R;
 }
 const v=S.components.map(c=>c[0]),cusps=[
   {name:"old",minus:v[0],plus:v[1],Acut:[3],Bcut:[],meridianSign:1,longitudeSign:1},
   {name:"lane",minus:v[2],plus:v[3],Acut:[],Bcut:[3],meridianSign:1,longitudeSign:-1}
 ];
 const input={V,T,root,tracesA:wordTable(0),tracesB:wordTable(1),cusps};
 const got=extract(input);
 check(JSON.stringify(got.relators)==="[[1],[2],[-4],[-5],[]]","synthetic loop replay");
 const fail=(adapt,msg)=>{let got="";try{extract(adapt(input));}catch(e){got=e.message;}
   check(got===msg,"wrong rejection: "+got);};
 fail(x=>({...x,T:[x.T[0].slice().reverse(),...x.T.slice(1)]}),"triangle directions disagree");
 const k=key(T[0][0],T[0][1]);
 fail(x=>({...x,tracesA:{...x.tracesA,[k]:[3,...x.tracesA[k]]}}),"nontrivial triangle trace");
 fail(x=>({...x,cusps:[{...x.cusps[0],plus:x.cusps[0].minus},x.cusps[1]]}),"mispaired true lips");
 fail(x=>({...x,cusps:[{...x.cusps[0],Acut:[]},x.cusps[1]]}),"actual meridians not an integral H1 basis");
 return got;
}
console.log(JSON.stringify(testTwo()));
~~~
