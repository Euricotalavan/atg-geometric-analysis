# The actual mixed width-nine singleton bigon has only order seven as a finite residual

Keep the mixed \(9/9\) corner with a true singleton bigon of the [actual \(29\)-contact unit opposite-lid adapter](poincare-r03-the-mixed-width-nine-singleton-bigon-branch-is-an-actual-unit-opposite-lid-chart.md). The hypothesis is the actual finite-group strong genus-three minimum with no two-contact entry from that adapter; no claim is made for the other mixed corner, disconnected types, or the connected chart. Let \(d\) be the **other** actual bigon cuff, and let \(k\) be the number of its two old tracks having length two rather than one. The following are necessary algebraic slope labels on this genuine page:
\[
\begin{array}{c|l}
k& (p,q)\ \text{not excluded by the page bound and signed lens condition}\\\hline
0&(1,0),(3,2)\\
1&(1,0),(3,2),(5,4),(7,3),(7,5)\\
2&(1,0),(3,2),(5,4),(7,3),(7,5).
\end{array}
\]
These are necessary, not realized charts. Combining with the [actual finite exclusion at orders \(1,3,5\)](poincare-r03-the-actual-mixed-width-nine-singleton-bigon-cannot-have-a-finite-original-at-orders-one-three-or-five.md), the \(k=0\) branch is impossible for a finite original; either of the \(k=1,2\) branches requires order seven with its actual \(q=3\) or \(5\). In particular this does not prove a higher global contact bound.

## 1. Bound the genuine page intersection matrix

In the actual singleton \(F=F_{1,1}\), the two retained discs from the first old bank give the disjoint proper page arcs \(\alpha_1,\alpha_2\), and those from the other bank give \(\beta_1,\beta_2\). This is the [true marked four-contact product](poincare-r03-a-true-four-contact-singleton-bigon-makes-the-old-bank-a-boundary-marked-torus-product.md): it matches the two **actual retained discs** to product discs and their singleton side to the horizontal lid. The two arcs of either system cut the page to a disk. After capping the page boundary by an actual disk, the arcs, each closed through that disk, give an integral basis for the first homology of the resulting torus. Indeed collapsing the old boundary circle to a point gives the same torus up to homeomorphism; the two arcs then give two one-cells at that vertex with one complementary open disk. Their integral classes are independent and primitive since the cellular attaching word of the oriented torus has zero exponent sum on both generators. Equivalently these are the canonical images of their relative page classes. Transport through the actual gluing of the two singleton lids identifies both bases on this same capped page.

Write \(C_{ij}=\langle\alpha_i,\beta_j\rangle\) for the algebraic pairing of the capped classes, with an orientation fixed on the page. Both displayed families are integral bases, so \(\det C=\pm1\). The genuine singleton cuff is a **bigon**: all four endpoints of the \(\alpha\)-arcs lie along its one \(b\)-track boundary interval and all four endpoints of the \(\beta\)-arcs along its different \(a\)-track boundary interval. These intervals can be kept disjoint at the rounded corners, which carry no retained contacts. In the added disk close each \(\alpha\)-arc in a collar of the first boundary interval and each \(\beta\)-arc in a disjoint collar of the second. The two arcs within one family can intersect after closing; none of those intersections is in a cross-family entry. Hence every \(C_{ij}\) is precisely the signed sum of the actual interior intersections in the singleton, with **zero** extra boundary correction. These crossings are part of the corresponding genuine retained-disc intersection count, and the four retained unsigned counts are \(\begin{psmallmatrix}4&3\\3&4\end{psmallmatrix}\) after labelling. Thus
\[
 |C_{ij}|\ \le\
 \begin{pmatrix}4&3\\3&4\end{pmatrix}_{ij}.
\tag{1}
\]
No minimization inside the singleton, or cancellation of true contacts outside it, is assumed.

The real slopes \(u,v\) of the remaining annulus are represented by its \(d\)-cuff on the two free lids, carried to \(F\) along the two actual products. The genuine retained-disc crossings of that cuff on either bank are precisely the old track counted in the [actual disconnected light router](poincare-r03-a-light-actual-mixed-theta-pair-cannot-have-three-separate-complementary-cuff-pieces.md#2-apply-actual-29-minimality-and-read-the-surviving-singleton-type). Opposite directions on an annulus just change the orientation sign of all its entries, so choose the actual common \(W\)-longitude directions as in the unit adapter. A length-one track crosses exactly one of its two same-bank product discs once. A length-two track crosses each once: its singleton bigon already used two hits of each retained name and of the original three only one of each remains. Thus the integral pairings with the two marked product arcs are \(0,\pm1\) with precisely the counted support. A \(2\times2\) alternating unimodular form in either page basis takes these pairing coordinates to actual coefficients by swapping entries and changing signs. Consequently the coefficient vector of \(u\) in the \(\alpha\)-basis, and that of \(v\) in the \(\beta\)-basis, have one or two entries \(\pm1\) exactly according to the actual track length. We have not replaced a geometric track length by a primitive homology class.

## 2. Couple the distance and the slope normalization before imposing the lens condition

The actual distance \(p=|\langle u,v\rangle|\) is positive odd. From (1), support \(1,1\) gives \(p\le4\) and thus \(p\le3\); support \(1,2\) or \(2,1\) gives \(p\le7\). For two length-two tracks orient the basis representatives so that \(u=\alpha_1+\alpha_2\) and \(v=\beta_1+\beta_2\); this changes only row and column signs of \(C\), not the bounds or its unimodularity. Then \(p\) is the absolute sum of all four entries, at most \(14\). If it is \(13\) or \(11\), change the overall matrix sign for the following determinant bound and write
\[
 C=\begin{pmatrix}4-a&3-b\\3-c&4-d\end{pmatrix};
 \qquad a,b,c,d\ge0,\quad a+b+c+d=14-p .
\]
Set \(A=a+d\) and \(B=b+c\). Its determinant is \(7-4A+ad+3B-bc\). When \(p=13\), there is one deficit, giving determinant \(3\) or \(10\). When \(p=11\), the total deficit is three. The possibilities \(A=0,1,2,3\) give respectively \(16-bc\ge14\), \(9-bc\ge8\), \(2+ad\ge2\), and \(-5+ad\le-3\). None is a unit. Thus even with support \(2,2\) one has \(p\le9\).

For \(p>1\) the native adapter gives \(2\le q<p\) and \((q-1)^2\equiv\pm q\bmod p\). Checking \(p=3,5,7,9\) gives \(q=2;4;3,5;\) none, respectively. This proves the necessary table without treating an actual annulus in the complement as having any special twist. At \(p=7\) if precisely one track has length one, the corresponding one-coordinate vector uses the \emph{other} basis arc from the retained disc hit by the track, by the alternating pairing in §1. The signed row or column of \(C\) for that one-coordinate vector must saturate both of its entry bounds in (1), because \(7=4+3\). In particular the corresponding true retained rim has no crossings with either opposite retained rim outside the actual singleton, including in the complementary annulus. This last observation is a necessary condition only.

## 3. Independent finite check of the integral relaxation

The following standalone check uses an oriented \(\alpha\)-basis, which is without loss because the orientations of the input proper arcs can be independently reversed and both coefficient signs are included. It independently loops over all signed matrices satisfying (1) and unimodularity, computes \(u,v\), and applies the exact normalized \(q\) and congruence. The determinant \(\det(u,z)=1\) in the code is only a device to compute \(q=\det(v,z)\bmod p\); if the actual second column of \(v\) is negative, replacing the companion \(z\) by \(-z\) does not change the \(u\)-coefficient. Counts in this check are arithmetic tuples, not actual diagrams.

~~~js
const det=(a,b)=>a[0]*b[1]-a[1]*b[0], mod=(x,p)=>(x%p+p)%p;
const V=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];
const tally=new Map();
for(let a=-4;a<=4;a++)for(let b=-3;b<=3;b++)
for(let c=-3;c<=3;c++)for(let d=-4;d<=4;d++){
 if(Math.abs(a*d-b*c)!==1)continue;
 for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++){
  const u=V[i], w=V[j];
  const v=[-c*w[0]-d*w[1],a*w[0]+b*w[1]];
  const p=Math.abs(det(u,v)); if(!p||p%2===0)continue;
  const z=u[0]?[0,u[0]]:[-u[1],0]; // det(u,z)=1
  const q=mod(det(v,z),p);
  if(p>1&&(q<2||(mod((q-1)**2-q,p)&&mod((q-1)**2+q,p))))continue;
  const k=[Number(i>=4)+Number(j>=4),p,q].join(",");
  tally.set(k,1+(tally.get(k)||0));
 }
}
const got=[...tally].sort((a,b)=>a[0].localeCompare(b[0],"en",{numeric:true}));
const expected=[["0,1,0",2368],["0,3,2",384],
["1,1,0",3968],["1,3,2",640],["1,5,4",128],["1,7,3",64],["1,7,5",64],
["2,1,0",1664],["2,3,2",320],["2,5,4",64],["2,7,3",64],["2,7,5",64]];
if(JSON.stringify(got)!==JSON.stringify(expected)) throw Error(JSON.stringify(got));
return got;
~~~