# Seven tight contacts force one actual phase word and the genus-two four-systole bound

Let \(c\) be a primitive closed geodesic in a smooth strictly negatively curved metric on a closed oriented surface. Count its unordered distinct pairs of coincident parameters, including all different pairs at an actual multiple point. If it has seven such pairs and its length is at most four ordinary systoles, then all 14 visits are distinct and its actual cyclic visit word, after naming the contacts in one cyclic order, is
\[
                    0,5,1,6,2,0,3,1,4,2,5,3,6,4 .
\]
If the trace is filling and has original integral homology zero, the closed surface then has genus three, not genus two. In particular, on an actual genus-two Heegaard surface of an integral homology sphere with original distance at least three and nontrivial common kernel \(K\), every smooth strictly negatively curved metric satisfies \(L_K/\sigma>4\); every compatible locally CAT(0) metric satisfies \(L_K/\sigma\ge4\). Nothing here supplies an upper bound, or replaces the original distance hypothesis.

## 1. Saturation on two real parameter rows

Normalize the ordinary systole to 1 and let \(r=\ell(c)\). True distinct same-image returns in the two directions each have length \(>1\): their lifted nonconstant segments cannot close upstairs, and in a smooth strictly negative metric an essential loop with the genuine return corner can be strictly shortened. The self-contact pairs of a primitive geodesic have distinct tangent lines at their two visits. Otherwise smooth uniqueness extends the same tangent direction to a shorter period, or the opposite direction to a reflected parametrization with a fixed time, contrary to regularity. The [strict ordered-contact packing proof](poincare-r03-ordered-self-contact-squares-give-a-half-integer-genus-ratio-threshold.md) also shows that any two distinct ordered parameter pairs are at product \(L^1\) distance strictly greater than 1, including pairs from one multiple image. Its strict bound excludes \(r\le7/2\) for 14 ordered contacts. Hence here \(7/2<r\le4\).

Write the time order at an ordered pair as \((s,t)\) and use lifted coordinates \(u=s+t,\ v=s-t\). The lattice is \((r,r),(r,-r)\). The 14 open unit squares have disjoint interiors in the actual horizontal cylinder \(u\bmod 2r,\ 1/2<v<r-1/2\); every center satisfies \(1<v<r-1\). The parameter swap is the involution
\[
                           (u,v)\longmapsto (u+r,r-v)
\]
in this cylinder. If \(r<4\) put two rows at \(a=3/2\) and \(r-a\). Every open square meets at least one row: the gap between rows is less than 1, and a square cannot miss a row on the outside because its center is strictly between \(1\) and \(r-1\). If \(r=4\), put the rows at \(a=3/2+\eta\) and \(4-a\), where \(0<\eta<1/4\) is less than the minimum of the finitely many positive margins \(v-1,3-v\) at all centers. Again every square meets a row, now with middle gap less than 1 and the margin forcing the outside inclusions. At a common row, the horizontal unit intervals have strict separation: any two centers meeting that row have vertical separation \(<1\), so their shorter horizontal circle separation is \(>1\) by the exact strict product separation. Since \(2r\le8\), each row meets at most seven squares. Thus each of the 14 squares meets exactly one row and each row meets exactly seven.

Call the centers meeting the lower row low. Their vertical coordinates satisfy \(1<v_i\le r-2\): they do not meet the upper row, and their lower-row incidence implies they lie below the upper row, so \(v_i\le r-a-1/2\le r-2\). The seven other centers are exactly their swaps. Number the low centers in their true cyclic horizontal order by \(i\) modulo seven. Lift this order to real \(u_i\) with \(u_{i+7}=u_i+2r\), and extend \(v_{i+7}=v_i\). Put \(g_i=u_{i+1}-u_i\) and \(G_j=u_{i+j}-u_i\) for a fixed \(i\) and \(1\le j\le6\). We have
\[
      g_i>1,\qquad \sum_{i\bmod 7}g_i=2r,\qquad
      j<G_j<2r-7+j\le j+1 .
\]
The same chosen lifts give \(t_i=(u_i-v_i)/2,\ s_i=(u_i+v_i)/2\), extending each time sequence by \(t_{i+7}=t_i+r,\ s_{i+7}=s_i+r\). Both sequences are strictly increasing because \(g_i>1\) while \(|v_{i+1}-v_i|<1\).

For later use, \(s_i<t_{i+3}\). Compare the actual low center \(i\) with the swapped center of \(i+3\). Their horizontal difference modulo \(2r\) has a representative \(G_3-r\), strictly between \(-1\) and \(1\) by \(3<G_3<2r-4,\ r\le4\). The genuine strict packing then forces their vertical separation \(r-v_i-v_{i+3}\) to be greater than 1. Thus \(v_i+v_{i+3}<r-1\le3<G_3\), which is the asserted inequality of actual times.

## 2. An addressed approximate contact forbids switching the other phase

An ordered approximate contact is a pair \((s,t)\) together with a chosen actual connector from \(c(t)\) to \(c(s)\); an exact contact uses a constant connector. Fix a lift \(\widetilde c\) on the real time line with \(\widetilde c(z+r)=\gamma\widetilde c(z)\), \(\gamma\) the primitive period deck element. Lift the connector starting at \(\widetilde c(t)\) to end at \(h\widetilde c(s)\). Its address is the double coset \(\langle\gamma\rangle h\langle\gamma\rangle\), independent of the integer representatives of the two parameters. If the sum of the connector lengths and the two shorter parameter distances between two addressed pairs is less than 1, their addresses agree. In fact the connectors and the two actual shorter \(c\)-arcs form a loop of length less than the ordinary systole, hence null. Lifting that loop gives a product \(h\gamma^k(h')^{-1}\gamma^\ell=1\) for the two connectors' deck addresses and the actual wrap exponents of the shorter arcs. This proves the double-coset agreement, including any constant shorter arc.

Different ordered **exact** contacts of the smooth primitive curve have different addresses. Two distinct deck translates of a complete lifted geodesic intersect at most once in the simply connected negatively curved surface. The stabilizer of a lifted line is exactly \(\langle\gamma\rangle\): there is no reversing element since one would fix a point of the line, the translations of the line form a discrete cyclic group by properness, and \(\gamma\) is primitive. A true off-diagonal pair cannot use that stabilizer. In one nontrivial double coset, changing the two cyclic powers merely shifts the two intersection parameters by periods. Therefore one such coset accounts for at most one ordered parameter pair on the time circle. These arguments use the marked curve cover, not only an equality of abelianized labels.

Suppose for contradiction that \(s_i\le t_{i+2}\) in the same real lifts as §1. Put \(\delta=t_{i+2}-s_i=(G_2-v_i-v_{i+2})/2\). In the actual surface use the arc of \(c\) from \(s_i\) to \(t_{i+2}\), or its reverse as indicated by the ordered pair, as the connector for \((t_i,s_{i+2})\). It is a path of length \(\delta\): the exact original contacts identify \(c(t_i)=c(s_i)\) and \(c(s_{i+2})=c(t_{i+2})\). Its cylinder coordinates, adding one actual period to \(t_i\) to use the positive vertical strip, are
\[
 u'=u_i+r+\tfrac12(G_2+v_{i+2}-v_i),\qquad
 v'=r-\tfrac12(G_2+v_i+v_{i+2}).
\]
Here \(0<v'<r\): the half-sum is positive and no greater than \(G_2<3<r\) because \(\delta\ge0\).

Compare to the two distinct true low contacts at \(i+4\) and \(i+5\), using their ordered real lift representatives. The following four estimates use only the gaps from §1:
\[
\begin{aligned}
 u'-u_{i+4}+\delta &= r+G_2-G_4-v_i < r-3\le1,\\
 u_{i+4}-u'+\delta &=G_4-r-v_{i+2}<r-4\le0,\\
 u_{i+5}-u'+\delta &=G_5-r-v_{i+2}<r-3\le1,\\
 u'-u_{i+5}+\delta &=r+G_2-G_5-v_i<r-4\le0.
\end{aligned}
\]
For either \(j=i+4,i+5\) the corresponding two vertical estimates are
\[
\begin{aligned}
 v'-v_j+\delta &=r-v_i-v_{i+2}-v_j<r-3\le1,\\
 v_j-v'+\delta &=v_j-r+G_2<2r-7\le1 ,
\end{aligned}
\]
using \(1<v_j\le r-2\). Hence for each of these exact contacts \(\max(|u'-u_j|,|v'-v_j|)+\delta<1\). This maximum is exactly the sum of the two time differences in these chosen real \(s,t\) lifts; using their actual shorter arcs on the time circle can only reduce it. The approximate contact must therefore have the same address as **both** of the indicated exact contacts. Their addresses are distinct, a contradiction.

We have proved \(t_{i+2}<s_i<t_{i+3}\) for every \(i\), with strict real inequalities valid across the period by the prescribed extensions. The strictly increasing time lists now have no common parameter values, and each \(s_i\) lies between exactly those two consecutive \(t\)'s. Since \(t_i,s_i\) carry the same crossing label, this is the displayed cyclic word. The argument also excludes a hidden multiple point: a third visit to an image would contribute additional ordered pairs with one repeated parameter, whereas the seven pairs here have 14 distinct parameter values.

## 3. The one forced ribbon and the original bound

For the forced word, an exact very small finite check gives only three face circuits whenever the true oriented ribbon admits integral heights. This check uses the physical rotations at the two visits to every real transverse crossing; there are exactly two cyclic orders up to cyclic shift at each crossing. The edge-reversal and successor convention is as in the [six-double ribbon calculation](poincare-r03-six-double-genus-two-filling-traces-have-an-explicit-majorization-gap.md), §1. Here is a standalone replay; the only surviving rows have masks 31 and 96 and face lengths \((14,7,7)\) and \((7,7,14)\), respectively.
~~~js
const word = [0,5,1,6,2,0,3,1,4,2,5,3,6,4], D = 28;
const reverse = d => (d + (d%2 ? D-3 : 3)) % D;
for (let mask=0; mask<128; mask++) {
  const rotation = Array(D);
  for (let j=0; j<7; j++) {
    const p=word.indexOf(j), q=word.lastIndexOf(j);
    const row = (mask>>j&1) ?
      [2*p,2*q+1,2*p+1,2*q] : [2*p,2*q,2*p+1,2*q+1];
    row.forEach((d,k)=>rotation[d]=row[(k+1)%4]);
  }
  const face=Array(D).fill(-1), lengths=[];
  for (let d=0; d<D; d++) if(face[d]<0) {
    let j=d, length=0;
    do {face[j]=lengths.length; length++; j=rotation[reverse(j)];}
    while(j!==d);
    lengths.push(length);
  }
  const h=lengths.map(()=>null); h[0]=0; let good=true;
  for(let k=0;k<=lengths.length;k++) for(let d=0;d<D;d+=2) {
    const i=face[d], j=face[reverse(d)];
    if(h[i]!==null && h[j]!==null) {if(h[i]-h[j]!==1) good=false;}
    else if(h[i]!==null) h[j]=h[i]-1;
    else if(h[j]!==null) h[i]=h[j]+1;
  }
  if(good && !h.includes(null)) console.log(mask,lengths,h);
}
~~~
For a filling null-homologous oriented trace these heights exist from the actual cellular face chain. Thus the seven vertices and 14 edges and three true disk faces give Euler characteristic \(-4\), i.e. genus three.

In the stated actual genus-two distance-three setting choose a shortest nontrivial \(K\)-geodesic in the smooth negative metric; it is primitive by the two torsion-free targets. If its ratio were at most 4, the strict ordered-square packing gives at most seven unordered contacts. The actual trace fills by relative Loop, and its integral class vanishes by the original homology-sphere marking. To check the initial contact count at possible higher multiple points, the [same-mark conformal separation of actual multiple points](poincare-r03-actual-conformal-separation-of-geodesic-multiple-points-gives-the-full-genus-two-gap.md) preserves that count and the free class, producing an ordinary double geodesic in another negative metric. The class still fills. Its height rule forces at least three faces, so \(q\ge5\), and the [five-crossing physical classification](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md) and [six-crossing physical classification](poincare-r03-an-actual-six-crossing-chart-has-five-marked-handlebodies-and-forces-original-destabilization.md) exclude \(q=5,6\) on the original two disk sets. The six-crossing no-monogon/no-digon hypothesis holds in the geodesic metric. The ratio after this count-preserving auxiliary perturbation is **not** used. Thus the unperturbed smooth geodesic would have exactly seven contact pairs and ratio at most 4, to which §§1–3 apply directly, contradicting genus two.

Finally the [same-mark smooth negative density and actual ordinary/K-length continuity](poincare-r03-npc-limit-has-marked-smooth-and-euclidean-cone-approximations-in-one-conformal-class.md) apply to every compatible locally CAT(0) metric on this same marked surface with its fixed \(K\). Taking the actual ratio limit gives \(L_K/\sigma\ge4\). No strict inequality for singular metrics is inferred from the strict smooth bound.