# Every homologically eligible actual order-three binary row has a charge-one cap at one fixed lattice

Keep the supplied actual exceptional \(P(3,2)\) with its old genus-two boundary, old longitudinal binding, and old two annular-strip cuffs, without any native action required on the cap. Take the 104 noncentral onto binary parent rows of the [actual book-cover census](poincare-r03-the-actual-order-three-book-screens-finite-unit-caps-by-exact-binary-cover-homology.md) and the 24 central rows of the [genuine marked central strip census](poincare-r03-the-actual-order-three-central-restoring-sector-has-twenty-four-homologically-eligible-marked-binary-classes.md). **Every one of these 128 actual parent epimorphisms extends over a genuine genus-two cap giving an integral homology sphere and actual opposite charge one, at the same literal integral cap lattice.** These are realizations of an epimorphism onto \(2I\), not identifications of the original group with \(2I\). The actual disk systems can differ. No assertion about a native extension or interface compression is needed.

## 1. The actual closed-surface marking and one fixed cap lattice

In the [actual signed book boundary calculation, §1](poincare-r03-the-exceptional-actual-opposite-lid-parent-is-a-three-binding-pants-book.md#1-the-signed-actual-parent-and-its-entire-original-boundary-subgroup) write \(X,Y,t\) for the actual parent generators, \(Z=XY,\ V=YX Y\), and use the old \(T=Zt\). The old genera and endpoint pairings have not changed. Let \(A=YXY^{-1}\) and \(D=V T Y^{-1}\). Thus \(X,A\) are the two old rim directions, and \(T,D\) are the two actual boundary strip spans, based on the same old \(S\). An allowed core turn of the second span only changes that physical span by a power of its cuff, and we choose the span representing the displayed \(D\).

The boundary surface is the actual four-holed sphere with annuli connecting its two matching pairs, so van Kampen gives its closed surface presentation on \(X,A,T,D\), with relation
\[
                  X A^{-1}D A D^{-1}T X^{-1}T^{-1}=1 .
\]
Indeed the two upper rim marks are \(TXT^{-1}\) and \(DAD^{-1}\), and their two old pants meet with boundary product \([X,Y]\), also the exact positive-shoulder boundary product in the chosen upper basis. Equivalently the relator is \([X,Y][b_0,V]^{-1}\) in the injected old boundary, where \(b_0=TXT^{-1}\) is the old upper foot, and the actual based upper basis preserves this commutator. Cutting the two boundary annuli recovers a four-holed sphere and two stable spans; the van Kampen presentation adds no other relation. Thus the actual whole boundary has the standard marked presentation
\[
 \pi_1(\partial P)=\langle a,b,c,d\mid [a,b][c,d]=1\rangle,\qquad
                         (a,b,c,d)=(A^{-1},D,T,X^{-1}).
\]
Free change to this presentation only cyclically moves the surface relator. A standard genus-two surface with the two handle pairs \((a,b),(c,d)\) transfers to the actual boundary by [Farb–Margalit, Theorem 8.1, physical PDF p. 242](https://pagine.dm.unipi.it/~a019210/Farb%20Magalit_Primer%20on%20Teichmuller%20theory.pdf#page=242), applied to the actual marked closed surface group isomorphism. The common based ambiguity is inner conjugation, irrelevant to killing the named loops. If this surface marking reverses orientation, a twist below is exchanged with its inverse; the marked maps remain genuine orientation-preserving homeomorphisms after transfer.

The pair \(b,c d^{-1}\) is a genuine complete disk boundary pair for one cap: \(b\) is on the first handle, and \(c d^{-1}\) is a simple primitive slope obtained by twisting \(c\) once about \(d\) on the second. Thus the curves are disjoint with connected cut complement and can be the two genuine meridians. Fix
\[
                            L=\langle[b],[c]-[d]\rangle\subset H_1(\partial P;\mathbb Z).
\]
In the true parent abelianization use the basis \((Y,t)\), so \(X=-3Y\). In that basis the actual \((a,b,c,d)\) have columns
\[
             (3,0),\quad(-4,1),\quad(-2,1),\quad(3,0).
\]
The cap meridians therefore kill the two columns \((-4,1),(-5,1)\), of determinant one. The actual capped closed manifold is an integral homology sphere by Mayer–Vietoris. Furthermore \(a,d\) are a basis modulo \(L\), and the old opposite rim classes are \(-a,-d\) up to the fixed choices of direction. Attaching the two actual opposite rim handles to the cap and then the final ball therefore kills its entire first homology. This is exactly opposite charge one. Both conditions depend only on \(L\), and remain true after every genuine Torelli map of this fixed boundary applied to the chosen cap.

## 2. A real Torelli orbit computation

There are five genuine surface maps used on the four based generators. Four are the ordinary individual handle twists, written \(b\mapsto ba,\ a\mapsto ab,\ d\mapsto dc,\ c\mapsto cd\), respectively, with the other entries fixed. Each is realized by a twist or its inverse in the standard marked handle. For the fifth, put \(j=d^{-1}a\). In the actual two-pants model one pant has the ordered rim product \(d^{-1}a=j\), and the other has its product
\[
                      c d^{-1}c^{-1}\, b a b^{-1}=j,
\]
which is the same closed-surface relation. Use the \(j\)-annulus as the connecting-tree span between the two pants. The two other spans give the based loops \(b,c\), both making the connecting-tree passage in the same direction. A full twist on the \(j\)-annulus inserts the same \(j\) on the left of both, keeping \(a,d\) fixed. This proves the actual fifth map. The choice of positive twist direction can be made to obtain precisely these formulas. We only need that these five maps are genuine, not that they generate the full mapping class group.

The separating curve \(h=[a,b]\) of the standard handle model gives the genuine separating twist
\[
                        (a,b,c,d)\longmapsto (a,b,hch^{-1},hdh^{-1}).
\]
Call it \(s\). Its normal closure \(N\) in the group generated by the five genuine maps acts trivially on integral \(H_1\): every conjugate of a separating twist is Torelli. This is why the finite orbit calculation can keep the **actual integral lattice**, not just a lattice modulo some integer.

Use target-inner classes, not target-outer classes. Start with all binary representations \((1,b,1,d)\) whose remaining pair generates \(2I\). The five actual maps expand these 152 classes into 46,080 classes, all checked by the exact surface relator. The finite set is closed under the separating twist as well. For the \(N\)-orbit calculation, merge each class with its separating-twist image. Whenever two classes merge, merge their images under each of the five actual maps. Every merge is a valid \(N\)-equivalence: initial ones are actual twists and the subsequent ones hold by normality. The replay ends with one class containing all 46,080 states. In particular every actual candidate boundary tuple is in the same \(N\)-orbit as a representative with \(b=1,c=d\), which annihilates the two fixed-lattice meridians \(b,cd^{-1}\). (All such representatives already occur in the finite set.) Thus for each candidate there is a genuine Torelli map carrying those two physical meridians to a pair it kills. Attach the actual cap using that pair. The parent map factors, remains onto \(2I\), and the fixed integral lattice proves the two actual homology conditions. This is a constructive finite search in genuine maps; no representation extension on a lattice alone was assumed.

## 3. Reproduce the finite check

In the exact [book-cover census replay](poincare-r03-the-actual-order-three-book-screens-finite-unit-caps-by-exact-binary-cover-homology.md#2-read-the-actual-annulus-cover-and-replay-all-rows), add \({\tt const\ live=[];}\). Replace the loop's existing \({\tt plus(H,JSON.stringify([k,K,...diagonal(rows(x,y,t))]));}\) by:

~~~js
const hh=diagonal(rows(x,y,t));
plus(H,JSON.stringify([k,K,...hh]));
if(K===120&&hh[0]===0&&!hh[1].length)live.push([k,x,y,t]);
~~~

Keep all its checks and append the following. The book-cover and central-strip replays identify this \({\tt live}\) list as precisely the stated 128 rows; the extra eight central homology-eligible cases with proper boundary image were removed by the actual strip argument.

~~~js
function canon4(q){
 let best=q,bestKey=120**4;
 for(const j of cj){
   const k=((j[q[0]]*120+j[q[1]])*120+j[q[2]])*120+j[q[3]];
   if(k<bestKey){best=q.map(i=>j[i]);bestKey=k;}
 }
 return [bestKey,best];
}
const seen=new Set, work=[];
function add(q){
 const [k,Q]=canon4(q);
 if(!seen.has(k)){seen.add(k);work.push([k,Q]);}
}
for(let a=0;a<120;a++)for(let b=0;b<120;b++)
 if(size([a,b])===120)add([I,a,I,b]);
const seeds=work.length;
function moves([a,b,c,d]){
 const j=m(iv[d],a);
 return [
  [a,m(b,a),c,d],[m(a,b),b,c,d],
  [a,b,c,m(d,c)],[a,b,m(c,d),d],
  [a,m(j,b),m(j,c),d]
 ];
}
function rel([a,b,c,d]){return m(a,b,iv[a],iv[b],c,d,iv[c],iv[d]);}
for(let i=0;i<work.length;i++)for(const Q of moves(work[i][1])){
 if(rel(Q)!==I)throw Error("surface action");add(Q);
}
const pos=new Map(work.map(([k],i)=>[k,i]));
const image=q=>pos.get(canon4(q)[0]);
const movesAt=work.map(([_,q])=>moves(q).map(image));
const sepAt=work.map(([_,[a,b,c,d]])=>{
 const h=m(a,b,iv[a],iv[b]);return image([a,b,m(h,c,iv[h]),m(h,d,iv[h])]);
});
if(seeds!==152||work.length!==46080||sepAt.some(x=>x===undefined)||
 movesAt.some(a=>a.some(x=>x===undefined)))throw Error("closed action");
const parent=work.map((_,i)=>i), weight=work.map(()=>1);
function root(i){return parent[i]===i?i:parent[i]=root(parent[i]);}
const edges=sepAt.flatMap((j,i)=>j===i?[]:[[i,j]]);
let merges=0;
for(let i=0;i<edges.length;i++){
 let a=root(edges[i][0]),b=root(edges[i][1]);
 if(a===b)continue;
 if(weight[a]<weight[b])[a,b]=[b,a];
 parent[b]=a;weight[a]+=weight[b];merges++;
 for(let k=0;k<5;k++)edges.push([movesAt[a][k],movesAt[b][k]]);
}
if(merges!==46079)throw Error("Torelli orbit");
const goals=work.flatMap(([_,[a,b,c,d]],i)=>b===I&&c===d?[i]:[]);
if(goals.length!==152)throw Error("actual fixed cap seeds");
const realized=new Map();
for(const [k,x,y,t] of live){
 const Q=[iv[m(y,x,iv[y])],m(y,x,y,x,y,t,iv[y]),m(x,y,t),iv[x]];
 const j=image(Q);
 if(rel(Q)!==I||j===undefined||root(j)!==root(goals[0]))
   throw Error("old parent row did not hit fixed cap");
 plus(realized,k);
}
if(JSON.stringify([1,2,3,4,5,6,10].map(k=>realized.get(k)))!==
   "[8,16,24,16,20,24,20]")throw Error("realization census");
console.log([seeds,work.length,merges,goals.length,live.length]);
~~~
