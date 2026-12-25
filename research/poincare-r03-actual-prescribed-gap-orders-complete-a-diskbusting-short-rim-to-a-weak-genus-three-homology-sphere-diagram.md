# Actual prescribed gap orders complete a diskbusting short rim to a weak genus-three homology-sphere diagram

Fix a supplied real short rim \(\gamma\) on the boundary of a genus-three handlebody \(A\), with connected planar marked six-spot graph for the genuine complete \(A\)-disks. Keep any actual positive-scar gap, its reversed negative mate, and the actual disk faces in the associated [face spine](poincare-r03-the-actual-six-spot-short-rim-face-spine-decides-the-old-bank-diskbusting-test.md). For any two prescribed nonempty closed walks in this true face spine, a simultaneous proper realization disjoint from the old rim and from one another is exactly a paired order-and-chord test in the *given* real disk faces. The concrete control below realizes the one-rim diskbusting word \(1112233\) in a genuine genus-three integral homology sphere diagram of total contact \(11\) whose splitting is weakly reducible. This demonstrates that even a verified diskbusting short rim is not itself a strong-completion certificate. No identification of the closed manifold is asserted.

## 1. The exact prescribed gap test

For each of the two prescribed oriented cyclic walks, give every directed edge occurrence a distinct identifier. An edge of the face spine is one genuine pair of opposite-scar gaps of the same old disk, and each occurrence specifies the two copies of one new old-disk crossing. Order these occurrence identifiers in the actual positive gap, with each assigned point in its interior; order their mates in reverse in its actual negative gap, using the points identified by the old disk. Do this simultaneously for each gap.

Each pair of consecutive occurrences in an oriented walk must be joined by a proper arc from the port at the end of the former to the port at the start of the latter. Those two ports belong to one real face by the given face-walk assumption. Read the newly placed ports on the oriented boundary of each real disk face. All these paired proper arcs, for both walks together, fit disjointly if and only if their pairs of marked endpoints do not alternate in the face. Necessity is separation by a proper arc in a disk. For sufficiency draw the noninterleaving pairs as disjoint chords in a disk, transfer back to the actual face, and attach the crossings across the exact paired gaps. The distinct paired contacts and prescribed transitions give exactly one simple curve per cyclic walk. Conversely any disjoint realization of these prescribed walks can be cut to give precisely such a compatible order and the same nonalternating pairs. Thus if the orders themselves are not prescribed, the criterion tests the finitely many orders on the positive gaps, with no independently movable negative ends. It does not replace the fixed short-rim embedding by a new one.

## 2. A literal real completion at eleven contacts

Use the actual cyclic word \(1112233\) of the global paired-port register, and positive cyclic occurrence orders \((0,1,2),(3,4),(5,6)\) in its three positive spots; the negative spots use the same occurrence points in reverse order. With outgoing and incoming ports \(2j,2j+1\), the three actual face circuits are
\[
 [0,1,10,11,6,7],\qquad[2,3],\qquad[4,9,8,13,12,5].
\]
These are genuine disk faces by the connected planar rotation, numbered \(0,1,2\). The label-1 edges of the physical face graph run \(0\to1\to2\to0\). Each of labels 2 and 3 has one physical edge \(0\to2\) and one \(2\to0\). The graph is already folded into the old \(A\)-rose and has rank five. The actual old one-rim injection criterion therefore makes \(\gamma\) diskbusting in \(A\).

For the two additional prescribed rim walks, use the same positive label-1 crossing from face \(2\) to face \(0\) (positive gap beginning at port \(4\), negative mate beginning at port \(1\)). Return \(0\to2\) on the positive label-2 edge in the first walk and on the positive label-3 edge in the second. Denote the two new crossings of the shared label-1 gap by \(ab\) and \(ac\), respectively; denote the remaining crossings by \(b,c\). With positive order \((ab,ac)\) in that shared gap, the four new ports on faces \(0\) and \(2\), in their true clockwise order, are respectively
\[
  (c^-,b^-,ab^+,ac^+),\qquad (b^+,c^+,ac^-,ab^-).
\]
The actual face chords are \(ab^+\!-\!b^-\), \(ac^+\!-\!c^-\) on face \(0\) and \(b^+\!-\!ab^-\), \(c^+\!-\!ac^-\) on face \(2\). They do not alternate in either face. Reversing the order of the two crossings on the shared positive gap, with its prescribed reversal on the negative mate, makes them alternate in both faces; this is an exact order control rather than an arbitrary freely based word match.

Consequently this construction gives two actual embedded disjoint rims with the chronological words \(x_1x_2,x_1x_3\), disjoint from the actual \(\gamma\). The three homology columns in \(H_1(A)\) are \((3,2,2),(1,1,0),(1,0,1)\), with determinant \(-1\). Their classes in \(H_1(\Sigma)\) are therefore independent. Their literal complement on \(\Sigma\) is connected: otherwise the oriented boundary of a union of complementary components gives a nonempty signed relation among the separating cut-edge rims, contrary to this independence. Cutting a closed genus-three level along three such disjoint rims gives a sphere with six holes. Thus there is an actual second genus-three handlebody with these three rims as its complete meridian system, by matching to the cut sphere of a standard complete system and restoring the corresponding disk pairs. The actual gluing gives an integral homology sphere by the genuine unimodular meridian matrix and duality. The contact total is \(7+2+2=11\). Nevertheless the rim with word \(x_1x_2\) is actually disjoint from the old third \(A\)-disk, because its prescribed walk crosses only the first two old disks. This is already a true weak pair. No group or closed recognition is needed.

The small exact standalone reads the marked gap circuits and verifies both chronological control orders.

~~~js

const w=[1,1,1,2,2,3,3],n=w.length;
function ck(t,s){if(!t)throw Error(s);}
const R=[],E=[],S=[];
for(const Q of [[0,2,4],[6,8],[10,12]]){
 for(const V of [Q,Q.slice().reverse().map(x=>x^1)])V.forEach((x,j)=>R[x]=V[(j+1)%V.length]);
}
for(const [j,u] of w.entries()){
 const a=2*j,b=2*((j+1)%n)+1;E[a]=b;E[b]=a;S[2*j]=u;S[2*j+1]=-u;
}
const faces=[],loc=[],seen=new Set;
for(let d=0;d<2*n;d++)if(!seen.has(d)){
 const F=[];let g=d;do{ck(!seen.has(g),"old disk face orbit");seen.add(g);loc[g]=faces.length;F.push(g);g=R[E[g]];}while(g!==d);
 faces.push(F);
}
ck(JSON.stringify(faces)===JSON.stringify([[0,1,10,11,6,7],[2,3],[4,9,8,13,12,5]]),"exact old three disk faces");
const gaps=[];
for(const [d,u] of S.entries())if(u>0){
 const m=R[d]^1;ck(R[m]===(d^1),"exact reversed old gap");
 gaps.push({d,m,label:u,from:loc[E[m]],to:loc[E[d]]});
}
const P=new Set;
for(const g of gaps)for(const key of [g.from+","+g.label,g.to+","+(-g.label)]){
 ck(!P.has(key),"actual old short curve complement is folded");P.add(key);
}
ck(gaps.length-faces.length+1===5,"genuine one-rim image rank five");
const copy=Object.fromEntries(gaps.map(x=>[x.d,x]));
ck([4,6,10].every(d=>copy[d]),"three exact prescribed old gaps");
const paths=[[{d:4,id:"ab",dir:1},{d:6,id:"b",dir:1}],[{d:4,id:"ac",dir:1},{d:10,id:"c",dir:1}]];
for(const Q of paths)for(let i=0;i<Q.length;i++){
 const u=copy[Q[i].d],v=copy[Q[(i+1)%Q.length].d];
 ck(u.to===v.from,"true prescribed face sequence closes");
}
function inject(order){
 const pos={4:order,6:["b"],10:["c"]},data=new Map;
 for(const [p,x] of Object.entries(pos)){
   const d=Number(p),g=copy[d];
   data.set(d,x.map(t=>t+"+"));data.set(g.m,x.slice().reverse().map(t=>t+"-"));
 }
 const Cy=faces.map(F=>F.flatMap(e=>data.get(E[e])??[])),location=new Map;
 Cy.forEach((F,i)=>F.forEach((v,j)=>{ck(!location.has(v),"distinct old endpoint-mark insertion");location.set(v,[i,j]);}));
 const chords=Array.from({length:faces.length},()=>[]);
 for(const [k,Q] of paths.entries())for(let j=0;j<Q.length;j++){
   const a=Q[j].id+"+",b=Q[(j+1)%Q.length].id+"-";
   const [i,x]=location.get(a),[h,y]=location.get(b);ck(i===h,"both fixed new ports lie in the same real face");
   chords[i].push({marks:[a,b],xy:[x,y],k});
 }
 const cross=[];
 for(const [i,T] of chords.entries())for(const [j,P] of T.entries())for(const Q of T.slice(j+1)){
   const L=Cy[i].length,[a,b]=P.xy,[x,y]=Q.xy, B=t=>(t-a+L)%L<(b-a+L)%L;
   if(B(x)!==B(y))cross.push(i);
 }
 return {Cy,chords,cross};
}
const yes=inject(["ab","ac"]),no=inject(["ac","ab"]);
ck(yes.cross.length===0&&JSON.stringify(no.cross)==="[0,2]","exact unique shared-gap order; other attached order crosses twice");
const exactWords=paths.map(Q=>Q.map(t=>t.dir*copy[t.d].label));
ck(JSON.stringify(exactWords)==="[[1,2],[1,3]]","literal prescribed two complete B-rim words");
const h=[w,...exactWords].map(Q=>[1,2,3].map(i=>Q.reduce((s,x)=>s+Number(x===i)-Number(x===-i),0)));
const [[a,b,c],[d,e,f],[g,k,i]]=h, det=a*(e*i-f*k)-b*(d*i-f*g)+c*(d*k-e*g);
ck(det===-1&&[w,...exactWords].reduce((s,x)=>s+x.length,0)===11,"actual marked unimodular diagram and exact contact count");
return {gaps,yes,no,oldWord:w,exactWords,h,det,contacts:11};

~~~