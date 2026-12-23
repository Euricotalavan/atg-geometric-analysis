# Three actual height faces give two Hamiltonian caps and a genus-three ratio bound of four

Let \(c\) be an oriented primitive closed geodesic in a smooth strictly negative metric on an original closed oriented surface. Assume it has zero integral homology, its actual trace fills, and its \(q\) self-intersections are transverse ordinary double points. If the genuine trace ribbon has exactly three boundary circuits, then \(L(c)/\sigma\ge\sqrt{2q}\). When \(q=7\), the stronger strict inequality \(L(c)>4\sigma\) holds. Consequently, in the actual strongly irreducible integral-homology-sphere Heegaard chart of original distance at least three, with nontrivial common kernel, the marked ratio in every compatible locally CAT(0) metric is at least \(4\) in genus three and at least \(5\) in genus six. This is not an upper bound or a forcing of this facial chart outside the stated range.

## 1. Two actual complementary Hamiltonian disks and essential mixed returns

At each crossing the true four sector heights are \(h,h+1,h+1,h+2\) by the [integral ribbon height rule](poincare-r03-null-homologous-trace-height-gives-a-genus-one-carrier-at-four-actual-contacts.md). There are exactly three actual complementary disk faces, so each crossing uses the same three global heights, which we call \(0,1,2\). Call an edge low if its banks have heights \(0,1\), and high otherwise, with banks \(1,2\). Each actual crossing has exactly one lowest-height sector and exactly one highest-height sector. Its two straight branch passages each switch edge type, and do so in opposite directions. It follows that the lowest and highest disk boundaries each visit every actual vertex once, and traverse the whole low or high edge set, respectively. In particular both are embedded Hamiltonian polygonal disk boundaries; their actual interiors and edge sets are disjoint. Their closed disks meet precisely in the \(q\) actual vertices. The third real disk is attached to their union along its true middle boundary circuit, which may repeat vertices.

A path in one extreme disk and a return path in the other between distinct actual vertices always gives an essential original loop. As in the [five-crossing cap argument](poincare-r03-five-crossing-nullhomologous-genus-two-filling-traces-are-two-actual-complementary-pentagons.md), delete a small actual open disk inside the third face; the resulting punctured surface retracts onto the two extreme disks by the radial retraction of the remainder of the middle face to its true outer attaching circuit. Mayer–Vietoris for the two closed disks identifies the first integral homology of their union with the reduced zeroth homology of their \(q\) intersection points; the mixed return represents the nonzero difference of its two actual endpoint classes. The one genuine boundary cap does not kill first homology of this once-boundary surface. Thus the loop is essential on the original closed surface, not only in the ribbon.

Normalize \(\sigma=1\), and let \(E,H\) be the perimeters of the real low and high disks. The \(q\) vertices give \(q\) points on the product of their arclength circles. By the just-proved essentiality of each mixed return, their pairwise shorter-arc \(L^1\) distance is at least one. If \(E,H\ge1\), the open radius-\(1/2\) diamonds pack in that true parameter torus, so \(EH\ge q/2\) and \(L=E+H\ge\sqrt{2q}\). If, say, \(E<1\), two consecutive vertices on the high boundary have high separation at most \(H/q\), while their shorter low separation is at most \(E/2\). Hence \(H/q+E/2\ge1\), and if \(q\ge2\),
\[
                  L \ge q+(1-q/2)E \ge 1+q/2\ge\sqrt{2q}.
\]
This is a comparison on the actual cap boundaries, not an identification with a Euclidean metric on the original surface.

## 2. Seven vertices: exact physical route certificates

Each original passage switches the edge type, and each crossing has one passage of each switch kind. Index the even temporal visits by \(E_j\) and the odd by \(O_j\), in the order \(E_0,O_0,E_1,O_1,\ldots\), with \(E_j\) followed by a low edge. Pair \(E_j\) with \(O_{\pi(j)}\) at the same physical crossing. Label this actual vertex \(j\), and write \(s(j)=j+1\) modulo seven. In the cyclic germ order \(E_j^+,O_{\pi(j)}^+,E_j^-,O_{\pi(j)}^-\), up to one global mirror, the true boundary successor is rotation after edge reversal. Thus the extreme face permutations on their vertex labels are
\[
                  f(j)=\pi^{-1}(j),\qquad h(j)=\pi^{-1}(j-1).
\]
The middle odd darts alternate their signs with \(O_k^+\mapsto O_{\pi(k+1)}^-\) and \(O_k^-\mapsto O_{\pi(k)}^+\), so the middle face has square permutation \(\pi^2s\) on its positive odd darts. Consequently all three of \(f,h,\pi^2s\) must be single seven-cycles. These are actual face rotations, not arbitrary assignments to candidate words.

There are eight rows up to simultaneous cyclic relabeling of \(j\). In four rows \(\pi=s^k\) for \(k=1,2,4,5\). In these rows the two unoriented extreme cycles, after swapping colors if needed and multiplying the vertex labels by a unit mod seven, are the step-one and step-two cycles. For vertices differing by two around this labelling, use two step-one edges and one step-two edge. Summing the seven genuine mixed loops gives \(2E+H>7\). For vertices differing by one, use one step-one edge and three reverse step-two edges, giving \(E+3H>7\). Taking \(2/5\) of the first inequality and \(1/5\) of the second gives \(L>21/5\).

The remaining four rows use only the following exact certificates. A route token \(ijab\) means join distinct actual vertices \(i,j\) along the low cycle in its forward direction if \(a=0\) and along its complementary boundary arc if \(a=1\), then close along the high arc which, read from \(i\) to \(j\), has forward/complement direction \(b=0/1\). Each row's four actual essential mixed routes use every physical edge exactly once in total.
\[
\begin{array}{c|c|c|l}
\pi\text{ in one-line form}&f\text{ cycle from }0&h\text{ cycle from }0&\text{four route tokens}\\\hline
1254063&0436521&0531462&3501,\ 3410,\ 0510,\ 0401\\
1356204&0524631&0341562&2511,\ 2300,\ 1311,\ 1500\\
1450263&0365241&0513462&0201,\ 2401,\ 1410,\ 0110\\
2651034&0461352&0145623&2401,\ 1410,\ 2310,\ 1301
\end{array}
\]
Here is finite exact replay of the roster and certificates. It uses integer permutations, named direction bits and edge-incidence counts, with no numerical optimizing routine.

~~~js
const n=7, v=[0,1,2,3,4,5,6];
const permutations=a=>a.length===0?[[]]:
  a.flatMap((x,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
function cycle(p){
  const visited=[];
  let k=0;
  while(!visited.includes(k)){visited.push(k);k=p[k];}
  return visited.length===n?visited:null;
}
const cert={
  "1254063":["3501","3410","0510","0401"],
  "1356204":["2511","2300","1311","1500"],
  "1450263":["0201","2401","1410","0110"],
  "2651034":["2401","1410","2310","1301"]
};
const powers={"1234560":1,"2345601":2,"4560123":4,"5601234":5};
function arc(c,i,j,back,off){
  let k=c.indexOf(i), f=[];
  while(c[k]!==j){f.push(k);k=(k+1)%n;}
  if(back)f=v.filter(k=>!f.includes(k));
  return f.map(k=>k+off);
}
const seen=[];
for(const p of permutations(v)){
  const key=p.join("");
  const shifts=v.map(t=>v.map(i=>(p[(i+n-t)%n]+t)%n).join(""));
  if(key!==shifts.sort()[0])continue;
  const inv=v.map(i=>p.indexOf(i));
  const f=cycle(inv),h=cycle(v.map(i=>inv[(i+n-1)%n]));
  if(!f||!h||!cycle(v.map(i=>p[p[(i+1)%n]])))continue;
  seen.push(key);
  if(key in cert){
    const count=Array(2*n).fill(0);
    for(const token of cert[key]){
      const [i,j,a,b]=[...token].map(Number);
      for(const e of [...arc(f,i,j,a,0),...arc(h,i,j,b,n)])count[e]++;
    }
    if(count.some(x=>x!==1))throw Error("wrong physical edge use "+key);
    console.log(key,f.join(""),h.join(""),count.join(""));
  }else if(!(key in powers)||p.some((x,i)=>x!==(i+powers[key])%n))
    throw Error("unidentified rotation "+key);
}
if(seen.length!==8||Object.keys(cert).some(k=>!seen.includes(k))
   ||Object.keys(powers).some(k=>!seen.includes(k)))throw Error("wrong roster");
~~~

Every mixed route used in either argument has length **strictly** greater than the ordinary systole in the old smooth metric. If a boundary arc takes at least two edges of one extreme face, its intermediate true turn is transverse, since the two same-type edges cannot belong to the same straight passage of \(c\). If both boundary arcs are single edges and both joins were smooth, their closed two-edge route would follow the actual geodesic equation on \(c\) (or its reversal) and produce a smaller period. This contradicts primitivity. Thus there is a true corner, which can be shortened in the essential mixed class. The four-route table now gives \(L>4\), and the symmetric rows give the stronger bound above.

## 3. The original marked genus-three and genus-six consequences

Use any strictly negative metric and a true shortest \(K\)-loop in a claimed original counterexample below the stated ratio bound. Apply the [actual conformal multiple-point separation](poincare-r03-actual-conformal-separation-of-geodesic-multiple-points-gives-the-full-genus-two-gap.md) to that one primitive class, keeping its ratio strictly below the bound. It continues to be a genuine filling primitive \(K\)-class with zero original homology. It need not stay shortest in \(K\): the [strict ordered-square count](poincare-r03-ordered-self-contact-squares-give-a-half-integer-genus-ratio-threshold.md) only uses its actual primitive geodesic and the ordinary systole. In genus three, a smooth ratio below four has at most seven contacts by the square count, while the actual height and Euler bound gives \(q\ge7\). Thus \(q=7\) and there are exactly three true complementary faces. Section 2 contradicts that ratio. In genus six a smooth ratio below five has at most thirteen contacts by the same count, while the actual height bound gives \(q\ge13\). Thus \(q=13\) and again three faces. Section 1 gives \(L/\sigma\ge\sqrt{26}>5\), a contradiction. Pass to any compatible locally CAT(0) metric by actual marked negative approximation and length continuity. The result does not require a shortest common-kernel class to remain shortest under the small geometric perturbation.