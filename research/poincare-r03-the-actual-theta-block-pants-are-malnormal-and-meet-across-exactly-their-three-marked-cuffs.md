# The actual theta-block pants are malnormal and meet across exactly their three marked cuffs

Keep the genuine three-contact handlebody \(Q\) and its two based pants subgroups \(H_a,H_b\) in the [simultaneous physical register](poincare-r03-the-actual-three-contact-theta-block-has-a-simultaneous-marked-pants-word-register.md). Each \(H_a,H_b\) is malnormal in \(\pi_1(Q)\). There are exactly three \(H_a\backslash\pi_1(Q)/H_b\) double cosets whose corresponding conjugate intersections are nontrivial. They are represented by the **three genuine annular cuff passages** (with the based accesses in the adjacent pants). For each one the intersection is precisely the cyclic subgroup of that actual cuff in \(H_a\). These are statements about the genuine two subgroups and three labelled cuffs of \(Q\), not about its whole boundary or the actual original's complementary manifold. No hyperbolicity, annulus classification, or finite-group claim is made.

## 1. The based product graph tests the marked intersections

Use the actual common free basis \(x,y\) from the two-rim graph with its actual two disk relations. The fold inputs below are literally the two marked pants words and the corresponding three cuff words of that note in each of the four rotation/sign cases. We don't independently conjugate, normalize, or permute the two pants against each other before taking their product. For each pants wedge its two based word cycles and fold equal outgoing labelled edges until there is at most one edge of each signed letter out of any vertex. The folded inverse graph represents its actual based subgroup; see the [Stallings product criterion, Kapovich–Myasnikov Props. 9.4, 9.7–9.8 and Thm. 9.10, physical pp. 25–28](https://arxiv.org/pdf/math/0202285#page=25).

For clarity about double cosets, complete each folded graph by the attached trees to the full Schreier cover of the bouquet. With vertices of these covers written \(H_a u,H_b v\), right multiplication by a letter is one directed step and a product path is synchronous in the two factors. The ordered pair labels the double coset \(H_a u v^{-1}H_b\), invariant under synchronous steps. Conversely, equality of two such double cosets gives a common right multiplier taking one pair to the other: from \(u v^{-1}=h u'v'^{-1}k\) with \(h\in H_a,k\in H_b\), use \(u^{-1}h u'=v^{-1}k^{-1}v'\). The group of based product loops at that pair is \(u^{-1}H_a u\cap v^{-1}H_b v\), conjugate to the indicated cross intersection. A cyclically reduced closed path in either Schreier cover stays in the finite core, and reduced paths between core vertices also stay there, since every extra component is an attached tree with one attachment. Therefore the cyclic parts of full product components, and their distinction by double cosets, are detected by the finite folded products. In a self-product deterministic inverse edges make diagonal components precisely the trivial double coset; all off-diagonal components are retained for the malnormality test.

In each true case the two complete off-diagonal self-products have empty cycle cores after repeated deletion of leaves and isolated vertices. The two subgroups are therefore malnormal. The cross-product's trimmed graph has exactly three components, each a single cycle, with conjugacy labels up to inversion and cyclic start matching the **three distinct marked cuff words** from the simultaneous register. This checks all components, not merely those reached from the two base vertices. The standalone replay checks root-free cyclic labels by exact comparison with the actual root-free words, and the ranks by ensuring that the retained components really are cycles, including genuine single-loop edges where present.

## 2. Those components are the actual old cuff passages

On each real annulus between the two old pants, choose a genuine spanning arc. Use fixed actual paths in the pants from their basepoints to its endpoints. In the common \(F(x,y)\) this specifies the real based passage \(g\) from \(P_a\) to \(P_b\), so the directed cuff loop seen from \(H_a\) lies in \(H_a\cap gH_bg^{-1}\). It is nontrivial and root-free by the recorded primitive abelianization. Its conjugacy class assigns this annulus to its unique cross cycle in the replay: the three cuff classes have pairwise independent homology directions, so no two can label the same cross component. Every cross component is thus accounted for by precisely one actual cuff annulus, and the intersection for that passage is exactly its cuff group. This last equality uses that the component is cyclic and the real marked cuff is root-free in the ambient free group; it cannot sit there as a proper finite-index subgroup. Changing the auxiliary paths in the actual pants multiplies \(g\) by the indicated two based subgroups, preserving the result as a marked double coset. No equivalence between different original theta embeddings was used.

## 3. Standalone complete four-case fold check

~~~js

const A="xyXY",inv=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const inverse=w=>[...w].reverse().map(inv).join("");
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const ck=(v,s)=>{if(!v)throw Error(s);};
const cyc=w=>{let q=w;for(const s of [w,inverse(w)])for(let i=0;i<s.length;i++){const a=s.slice(i)+s.slice(0,i);if(a<q)q=a;}return q;};
const input=[
 [["yX","YXX"],["xY","xyx"],["XYX","xY","xyy"]],
 [["y","xYXX"],["xYX","yx"],["XYxYX","xy","y"]],
 [["yX","YXX"],["xyy","xxy"],["YYX","yX","xxy"]],
 [["x","YXyxy"],["xyX","Yxy"],["YxyxYX","X","y"]]
];
function fold(ws){
 const parent=[0], raw=[];let n=1;
 for(const w of ws){
  let v=0;
  for(let i=0;i<w.length;i++){
    const d=i===w.length-1?0:n++;parent[d]=d;
    raw.push([v,w[i],d],[d,inv(w[i]),v]);v=d;
  }
 }
 const find=i=>parent[i]===i?i:(parent[i]=find(parent[i]));let M;
 for(;;){
  M=new Map();let changed=false;
  for(const [u,l,v] of raw){
    const x=find(u),y=find(v),k=x+l;
    if(M.has(k)&&find(M.get(k))!==y){parent[y]=find(M.get(k));changed=true;break;}
    M.set(k,y);
  }
  if(!changed)break;
 }
 const V=[...new Set(parent.map((_,i)=>find(i)))],adj={};
 for(const v of V){adj[v]={};for(const l of A)if(M.has(v+l))adj[v][l]=M.get(v+l);}
 ck(V.length===3&&M.size===8,'wrong literal pants folded graph');
 ck(V.every(v=>Object.entries(adj[v]).every(([l,u])=>adj[u][inv(l)]===v)),'broken folded inverse darts');
 return {V,adj};
}
function core(G,H,off){
 const C={};
 for(const v of G.V)for(const w of H.V)if(!off||v!==w){
   const k=v+","+w;C[k]=[];
   for(const l of A){
    const x=G.adj[v][l],y=H.adj[w][l];
    if(x!==undefined&&y!==undefined){
      ck(!off||x!==y,'off-diagonal inverse immersion');
      C[k].push([l,x+","+y]);
    }
   }
 }
 for(;;){
  const p=Object.keys(C).find(v=>C[v].length<2);
  if(p===undefined)break;
  delete C[p];for(const v of Object.keys(C))C[v]=C[v].filter(([,w])=>w!==p);
 }
 const seen=new Set(),result=[];
 for(const v of Object.keys(C))if(!seen.has(v)){
  let a=v,w='',last='';
  do{
   ck(C[a].length===2&&!seen.has(a),'not a single cross cycle');
   const [l,b]=C[a].find(([c])=>!last||c!==inv(last));
   seen.add(a);w+=l;a=b;last=l;
  }while(a!==v);
  ck(w.length&&w[0]!==inv(w.at(-1)),'non-reduced seam word');
  result.push(cyc(w));
 }
 return result.sort();
}
const result=input.map(([a,b,cuff])=>{
 const G=fold(a),H=fold(b);
 const L=core(G,G,true),R=core(H,H,true),X=core(G,H,false);
 ck(!L.length&&!R.length,'pants fail malnormality');
 ck(new Set(cuff.map(cyc)).size===3&&eq(X,cuff.map(cyc).sort()),'actual labelled cuff mismatch');
 return {self:[L,R],cross:X};
});
console.log(result);

~~~
