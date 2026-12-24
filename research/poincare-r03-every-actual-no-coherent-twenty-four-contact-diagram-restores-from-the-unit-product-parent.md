# Every actual no-coherent twenty-four-contact diagram restores from the unit product parent

Keep the actual genus-three \(24\)-contact hypotheses of the [exact disconnected-interface theorem](poincare-r03-twenty-four-actual-genus-three-contacts-force-a-disconnected-two-contact-interface.md): strong irreducibility, original integral homology, no scar loop in either actual cut, and opposite signs at every contact entry of size two. Then there is a genuine opposite two-contact pair whose actual round-handle core exterior is the **same marked-longitude unit product parent** as for a disconnected five-by-five pair. In particular the genuine original group is infinite. No equivariance, simply connectedness, or \(\mathrm{SU}(2)\)-cyclicity is needed for this conclusion; the supplied no-coherent-pair condition is essential to the scope of this replay.

## 1. Read the two actual intervals on each of the two shores

In every one of the \(116\) physical registers of the previous replay, use its first disconnected pair in increasing row/column order. If the positions of the two opposite occurrences in its actual \(A_i\)-word are \(r<s\), the true retained foot words on the \(B\)-side are the actual open intervals \(r+1,\ldots,s-1\) and \(s+1,\ldots,r-1\) cyclically. As in the old actual two-box words, closing through the chosen disk scars adds no retained contact. Read the other pair of true intervals from the physical \(B_j\)-word, which the replay already constructs from the actual paired-scar rotations. These are raw hits, not lengths of reduced conjugacy class representatives. There is no adjacent inverse pair in an interval because neither actual monochromatic graph has a scar loop.

The replay below refines the previous pair histogram with the two **unordered interval lengths** in each real bank. Write \(14,24,34\) for the pairs \((1,4),(2,4),(3,4)\), respectively, and list both actual banks. Its exact output is:

| Shape | \(14/14\) | \(14/24\) | \(14/34\) |
|---|---:|---:|---:|
| \(+2\) at \(31\) | 12 | 0 | 0 |
| \(+2\) at \(13\) | 0 | 8 | 8 |
| \(+2\) at \(22\) | 0 | 0 | 0 |
| \(+2\) at \(11\) | 0 | 0 | 0 |
| \(+2\) at \(32\) | 8 | 0 | 20 |
| \(+2\) at \(12\) | 0 | 0 | 6 |
| transitive tournament | 0 | 54 | 0 |

In particular an actual five-hit shore is present in every witness, and **neither** separating foot can be a six-hit foot in this exact roster. The following is a complete additional check to append, in the same JS evaluation, to the [previous note's self-contained finite replay](poincare-r03-twenty-four-actual-genus-three-contacts-force-a-disconnected-two-contact-interface.md#3-self-contained-finite-replay):

~~~js
function footLengths(w,j){
 const a=[...w].flatMap((c,i)=>c.toLowerCase()==="xyz"[j]?[i]:[]);
 if(a.length!==2||w[a[0]]===w[a[1]]) throw Error("not opposite");
 const d=a[1]-a[0]; return [d-1,w.length-1-d].sort((x,y)=>x-y).join("");
}
const hitWant=[[12,0,0],[0,8,8],[0,0,0],[0,0,0],[8,0,20],[0,0,6],[0,54,0]];
for(let k=0;k<shape.length;k++){
 const N=shape[k], r=doShape(N,false,{keep:M=>M.every((x,i)=>N[i]!==2||x===0)});
 const z=[0,0,0], tags=["14/14","14/24","14/34"];
 for(const q of r.survivors){
  let choice;
  for(let i=0;i<3&&!choice;i++)for(let j=0;j<3;j++)
   if(N[3*i+j]===2&&comp(N,q,i,j)===2){choice=[i,j];break;}
  if(!choice)throw Error("no actual pair");
  const [i,j]=choice;
  const use=tags.indexOf([footLengths(q.w[i],j),footLengths(q.bw[j],i)].sort().join("/"));
  if(use<0)throw Error("unexpected actual interval split");
  z[use]++;
 }
 if(!eq(z,hitWant[k]))throw Error("actual retained length roster "+names[k]);
 console.log(names[k],z);
}
~~~

## 2. The separating four-cycle alone gives the actual product

There are two actual complementary components for the chosen pair. An annular component would have to join the two distinct feet on either bank: if it joined the two rims of the **same** foot, that foot and the component would itself form a closed torus component of the actual connected cut-bank boundary. The two actual foot core classes would then be equal modulo two on the five-hit bank by the annulus. Their mod-two sum is the old retained crossing row; equal classes force all its entries even, contrary to total five. Disks are excluded because the actual essential corner rims of the strong two-contact pair are not disk-bounding on the level. Therefore the real complementary parts are a once-holed torus and a pair of pants. On each bank the annular foot incident to the former is separating in its actual closed boundary, as in the [old two-port restoration](poincare-r03-the-disconnected-extremal-genus-three-round-handle-restores-the-marked-standard-sphere-handle.md). Its signed exponent sum is exactly zero in both retained coordinates.

Consequently on each bank the separating foot has four contacts. Indeed the \(1\)- or \(3\)-interval cannot have a zero row, and a two-contact zero row would be an adjacent inverse pair. Its real four-letter word then uses two \(x\) and two \(y\), with opposite signs in each name. The first and last letters cannot cancel cyclically, as the middle two would then be adjacent inverses. Thus its actual four cut strips form the single four-cycle of a signed commutator on the four real scars. **No short-foot theta is needed in this step.** The uniquely planar labelled four-cycle, with its two-ended scar pairings, matches the four-cut register of the vertical-boundary commutator in the actual once-holed-torus product. Map the four circles and four strips accordingly, extend across the two disk faces, and match the two pairs of opposite spots by adjusting the maps on one mate relative to its recorded endpoints before extending over the spot disks and cut ball. Gluing the true disks back gives a homeomorphism of the old bank carrying this same actual separating foot to the vertical annulus. This is the four-cycle portion of the [marked unit-product construction, §1](poincare-r03-the-disconnected-actual-five-by-five-round-handle-has-a-marked-unit-product-parent.md#1-recover-the-two-physical-products-from-the-actual-scar-matchings).

The true other foot is on one side of that annulus, now a genuine once-holed-torus lid. Its complement on that lid is the actual pair of pants. Hence its core is essential and nonseparating there, a genuine primitive page slope regardless of its two or three old disk contacts. The untouched lid is the real once-holed-torus interface. Apply this literal construction to each old bank. Filling the old vertical feet and capping the genuine sphere ports first gives the real two solid tori with their other-foot slopes as actual meridians. The same two-port \(H_1=\mathbb Z\) calculation as in the old sphere-handle proof makes these meridians meet once. The actual corner labels still exchange the vertical to primitive role in the two true pants and match the remaining primitive cuffs. Thus the two marked product pieces and their sewing satisfy **all** hypotheses used in the actual unit product parent, its [hyperbolicity](poincare-r03-the-disconnected-actual-five-by-five-unit-product-drill-is-hyperbolic.md) and its [no finite-group homology filling theorem](poincare-r03-the-actual-disconnected-five-by-five-unit-drill-has-no-finite-homology-sphere-filling.md). The original group is therefore infinite. The proof does not remove the no-scar-loop or no-coherent-pair premises from the \(24\)-contact enumeration.
