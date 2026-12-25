# The actual twenty-one-contact scar residues have noncyclic SU(2) images and infinite original groups

Supply a genuine marked isolated orientation-reversing genus-three comparison over an integral homology sphere \(Q\). Assume that its actual quotient \(\beta\)-rim and its actual capped Klein-boundary degree-one read are one of the following pairs. A capital letter is the inverse of its lower-case letter.

| Actual even rim \(v\) | Actual Klein loop \(u\) | Primitive degree |
|---|---|---:|
| `XXYxxyXXYxyyXYYxyy` | `YYXyyxx` | \(+1\) |
| same | `XXYxxyy` | \(+1\) |
| `XXYxxyXYYXyyxYYXyyxY` | `YXXyyxx` | \(+1\) |
| same | `XXYxxyXXYxx` | \(-1\) |
| `XXyxYYXXyyxYXYYXyyxY` | `XXyyxYY` | \(+1\) |
| same | `yXYYxxyyx` | \(+1\) |

Then the original \(\pi_1(Q)\) is infinite and admits an epimorphism to the binary icosahedral subgroup of \(SU(2)\). This statement does not assume a realization for any row and is conditional on the given Klein **boundary** read: a degree-one word of the ambient quotient group alone does not suffice.

## 1. Use the actual marked filling group

By the [genuine marked square relation](poincare-r03-the-actual-klein-boundary-scar-word-recovers-the-native-meridian-square-and-original-group.md), the lifted actual meridian is represented by \(u^2\) or its inverse. In the true Klein group a primitive degree-one loop has form \(a^{\pm1}b^k\), with \(aba^{-1}=b^{-1}\); its square is \(a^{\pm2}\), the actual meridian up to sign. After capping, \(\pi_1(Q)\) is therefore precisely the orientation kernel of
\[
                    G=\langle x,y\mid v,u^2\rangle .
\]
If \(p=[v]_y,\ q=-[v]_x\), the actual orientation character is \((p,q)\bmod 2\). In all six records \(p\) is odd. With \(e=q\bmod 2\), genuine Schreier generators of the free orientation kernel before imposing the relators are \(x^2,y,xyx^{-1}\) if \(e=0\), and \(x^2,yx^{-1},xy\) if \(e=1\). Their images, not just the images of \(x,y\), are used below.

## 2. Literal small-group checks and conclusions

For \(A_5\) assign \(x=(2\,3\,4)\), acting on \(\{0,1,2,3,4\}\), and take \(y=(0\,1\,2)\) in the first and third paired records and \(y=(0\,1\,2\,3\,4)\) in the second. For the projective linear witness assign the following row-major determinant-one matrices in the indicated field:

| Paired record | Prime \(l\) | \(x\) | \(y\) |
|---:|---:|---|---|
| 1 | 7 | \((0,1,6,3)\) | \((0,2,3,3)\) |
| 2 | 11 | \((0,1,10,5)\) | \((0,2,5,4)\) |
| 3 | 7 | \((0,1,6,3)\) | \((0,2,3,3)\) |

The [standalone exact image replay](poincare-r03-actual-twenty-one-rim-three-residue-finite-image-replay.js) verifies the primitive degree of each listed \(u\), the relations \(v=1,u^2=1\), and the full image sizes on the orientation kernel generators above. In the matrix calculation a determinant-one matrix is reduced only by its sign, choosing the representative whose first nonzero residue is at most \((l-1)/2\). Starting at the identity, repeatedly right-multiply by each generator and keep every distinct result. In a finite group this enumerates the subgroup, since a positive power of a generator is its inverse. The respective counts on the full group and the true kernel are both \(60\) in the \(A_5\) calculation, and both \(168,660,168\) in the matrix calculation. These are precisely \(|A_5|\) and \(l(l^2-1)/2\).

For the \(SU(2)\) consequence, use the same central lifting argument as in the [actual seventeen-letter witness](poincare-r03-the-actual-seventeen-letter-klein-residue-has-binary-icosahedral-and-infinite-group-witnesses.md). Since \(Q\) is an integral homology sphere, \(H^2(Q;\mathbb Z/2)=0\). The pullback \(H^2(\pi_1 Q;\mathbb Z/2)\to H^2(Q;\mathbb Z/2)\) is injective, e.g. by adjoining cells of dimensions at least three to obtain a \(K(\pi_1 Q,1)\). Thus the surjection onto \(A_5\) lifts to \(2I\). A proper lift image surjecting onto \(A_5\) would split the central double cover. This is impossible because the only element of order two in \(SU(2)\) is \(-I\), which maps to the identity. The lift is onto \(2I\). For infinitude, the already proved [actual orientable finite-group restriction](poincare-r03-a-finite-orientable-three-manifold-group-cannot-surject-onto-a-prime-field-projective-linear-group-above-five.md) applies separately to the surjection onto \(\operatorname{PSL}_2(\mathbb F_l)\), as both \(l=7,11\) exceed five.

These conclusions are separate: a noncyclic \(SU(2)\) image alone would not imply that the fundamental group is infinite. No prospective result about arbitrary strongly irreducible diagrams occurs in this witness proof.

~~~js
const m = {exports: {}};
Function("module", raw)(m);
text(m.exports.run());
~~~
