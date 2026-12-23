# The actual twisted-bank reflection forces odd mixed contacts in opposite disk systems

Use the actual genus-\(g\ge2\) distance-at-least-three twisted-bank two-contact cuff chart in an integral homology sphere, with fixed old cuff \(b\), and let \(D_1,\dots,D_k\) be a genuine disjoint opposite disk co-system missing \(b\), with connected cut. Put \(h=g-k\). Its mod-two mixed contact matrix has even rank \(2s\), and at least \(s\) disjoint pairs of the original physical disks have odd reflected mixed intersection. If \(h=1\), this pairs all \(g-1\) disks for odd \(g\), and all but one for even \(g\). These conclusions use the actual old reflection and disk system, not a choice of abstract basis in a different splitting.

## 1. The genuine cross form and its characteristic vector

Write \(L_A,L_B\) for the two true complementary meridian Lagrangians over \(\mathbb F_2\). In the [actual marked branch double](poincare-r03-one-actual-twisted-bank-determines-the-marked-opposite-bank-branched-double.md), the boundary reflection satisfies \(rx=x+Ux\) for \(x\in L_B\), where the true \(U:L_B\to L_A\) is an isomorphism over \(\mathbb F_2\). The old cuff is a nonzero \(b\in L_A\): its opposite charge is odd, and its actual \(A\)-homology consists of the twice-crosscap sum. Consequently
\[
              \mathcal B(x,y)=\omega(x,r y)=\omega(x,Uy)
\]
is a nondegenerate symmetric bilinear form on the genuine \(L_B\), using its perfect pairing with \(L_A\). Symmetry also follows directly from \(r^2=1\) and anti-symplecticity of the actual reflection (the sign disappears over \(\mathbb F_2\)).

For every \(x\in L_B\), \(\mathcal B(x,x)=\omega(x,b)\). To see this, represent \(x\) by a real mod-two embedded multicurve on the level, transverse to its reflection and the actual fixed circle, with generic angles there. The intersections with its mate off the mirror come in distinct deck pairs. At a mirror hit the two crossing arcs are the real reflected pair and contribute precisely one to the mod-two intersection. The equality is homological, independent of the generic position. Thus the unique vector \(\beta=U^{-1}b\) of the true \(L_B\) satisfies \(\mathcal B(x,x)=\mathcal B(x,\beta)\) and is nonzero. This is the characteristic vector of the genuine cross form. In a nondegenerate symmetric space over \(\mathbb F_2\) one may successively split off mutually orthogonal self-pairing-one lines until the remaining nondegenerate form is alternating. That last remainder has even dimension; the characteristic vector is the sum of the unit generators of the split lines by the defining equality. Hence
\[
                           \mathcal B(\beta,\beta)=g\bmod2 .
\]
In particular \(\beta^\perp\) is alternating. If \(g\) is odd this is a nondegenerate alternating space of dimension \(g-1\). If \(g\) is even its radical is exactly \(\langle\beta\rangle\), with nondegenerate alternating quotient of dimension \(g-2\).

The physical disk rims span a \(k\)-dimensional subspace \(\Lambda\subset L_B\) by the connected cut, and \(\Lambda\subset\beta^\perp\), since all old rims miss \(b\). Their genuine integer geometric reflection contact parities are the entries of the matrix of \(\mathcal B|_\Lambda\) in that same real numbered rim basis. For a \(d\)-dimensional subspace of a nondegenerate alternating space of dimension \(n\), the restricted radical has dimension at most \(n-d\), hence restricted rank at least \(2d-n\). Apply this to the actual \(\Lambda\) (or its projection when \(g\) is even). This proves the explicit bounds
\[
 2s\ \ge\
 \begin{cases}
 g-2h+1,&g\ \text{odd},\\
 g-2h+2,&g\ \text{even and }\beta\notin\Lambda,\\
 g-2h,&g\ \text{even and }\beta\in\Lambda .
 \end{cases}
\]
A negative right side is of course just a vacuous bound. If \(h=1\), then \(\Lambda=\beta^\perp\), giving exactly the full rank \(k=g-1\) for odd \(g\), and \(k-1\) for even \(g\).

## 2. Real pairs, and a physical parity-normal disk system

An alternating matrix of rank \(2s\) over \(\mathbb F_2\) has an invertible principal submatrix of size \(2s\): pivot on a nonzero \(2\times2\) principal off-diagonal block and use the alternating Schur complement on the complementary coordinates, inducting. Its Pfaffian is nonzero, so at least one term in the perfect-matching expansion has all of its entries nonzero. Apply this to the matrix in the actual original rim basis, not a replacement system. The resulting \(s\) disjoint pairs are actual, distinct disk indices, and each \(i_\Sigma(\delta_i,r\delta_j)\) is odd. By the [actual geometric mixed-contact bound](poincare-r03-disjoint-actual-opposite-meridians-have-many-mixed-reflection-contacts.md) such odd contacts are at least three and satisfy its genus-dependent lower bound. Every pair of **different** original disks in this supplied system also has at least two such contacts irrespective of parity, and the [actual individual mate theorem](poincare-r03-every-actual-opposite-meridian-meets-its-twisted-bank-deck-mate-in-at-least-genus.md) covers each diagonal. Thus taking the supplied disk system on the two real branched-double banks cannot exhibit either a disjoint pair or a one-hit pair, even with mixed indices.

There is moreover a real disk-slide normalization of the parity matrix. Any basis change on the alternating space of the old rims giving \(s\) standard alternating two-by-two blocks and zero radical is a product modulo two of swaps and additions of one actual basis vector to another. The old cut \(\Sigma\setminus(b\cup\bigcup_i\delta_i)\) is connected, because \(b,\delta_i\) have independent mod-two classes in the original level (the nonzero old \(b\) is in the complementary original Lagrangian). Hence for each addition pick an actual band across this same cut level joining the two chosen disk scars, missing every other scar and the old cuff. The usual physical slide of one disk over a disjoint parallel of the other gives the corresponding mod-two addition and a genuine connected-cut disk co-system missing \(b\). One may see the preserved compression body by taking the same collar and the two disk neighborhoods joined by the small boundary band: replacing one disk by the slid disk is the alternative pair of co-cores in that actual neighborhood, with inverse slide there. This keeps the same physical cut genus and the rim span, so the connected cut on the level remains available for every next addition. Thus one can choose a real co-system in which exactly the prescribed paired off-diagonal entries are odd and every other entry even. This controls actual permitted parity and forbids short weak/reducing contacts for these genuine systems; it makes no claim about unrelated disks with rims meeting \(b\).
