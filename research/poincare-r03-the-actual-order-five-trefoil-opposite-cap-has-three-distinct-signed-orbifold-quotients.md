# The actual order-five trefoil opposite cap has three distinct signed orbifold quotients

Keep the [actual infinite marked trefoil cap](poincare-r03-the-actual-infinite-opposite-cap-in-the-order-five-residue-is-a-marked-trefoil-filling.md) on the other side of the order-five lens bank. Kill only the actual regular fiber of that other cap in the true two-slope quotient. The resulting group has one of three precise presentations below, indexed by its genuine marked sectors. If the original daughter is simply connected, its actual third cone order \(k\ge6\) is not divisible by three. In the negatively twisted case it is also not divisible by five. In the direct case the fiber-killed quotient is exactly trivial when \(3\nmid k\), which does **not** imply that the original two-slope quotient or the original group is trivial.

## 1. Preserve the true signed order-five word when reading the triangle group

With the normalized order-five sector at \(x\), the true transverse word is \(x b_0 x^2 d_0\). The images of the actual opposite sectors in the genuine orbifold quotient can be read in the form
\[
    b=\beta,\qquad
    d=\zeta\quad\text{or}\quad d=\beta^\epsilon\zeta\ (\epsilon=\pm1),\qquad
    \beta^3=\zeta^2=(\beta\zeta)^k=1.
\]
Here \(\beta,\zeta\) are the standard order-three/order-two pair of the actual base. In detail, the direct short relation had one letter of each order on passage to the actual base. The twisted short relation had \(z=b^{-1}d\) after its sign conventions for reporting that relation, hence \(d=bz\) in that convention. Restoring the original signs yields either \(\beta^\epsilon\zeta\) or \(\zeta\beta^\epsilon\); in the latter case conjugate the order-two generator by \(\beta^{-\epsilon}\) to write it in the displayed form. This retains the order of its product with \(\beta\): conjugating \(\zeta\) by a power of \(\beta\) preserves this order, and replacing \(\beta\) by its inverse replaces the product by a conjugate of its inverse.

If the raw order-three sector is second in \(x b_0 x^2 d_0\), invert the entire word, cyclically start at \(x^{-1}\), and name \(x^{-1}\) the new first cyclic generator. The word is then \(x^{-1}d_0^{-1}x^{-2}b_0^{-1}\), with exactly the original relative exponent \(2\) and with the raw sectors exchanged **and** inverted. It makes the first projected sector the order-three element. The same conjugation of the involution by a power of this order-three element reorders the factors if needed. No independent inversion of a true sector was made in changing the relator.

Now rename the displayed actual first sector \(\beta\) by \(b\), and put
\[
            W_+= x b x^2 b,\qquad W_-=x b x^2 b^{-1}.
\]
The true meridian relation eliminates \(d=(x b x^2)^{-1}\); in particular \(d^{-1}\) is conjugate to \(b x^3\) by \(x\). The three presentations for the fiber-killed group are then:
* **Direct**, \(d=\zeta\): impose \(x^5=b^3=1\), \((b x^3)^2=1\), and \(\bigl(b(x b x^2)^{-1}\bigr)^k=1\).
* **Negative twist**, \(d=b^{-1}\zeta\): impose \(x^5=b^3=1\), \(W_-^2=1\), and \(W_+^k=1\). Indeed \(\zeta^{-1}=d^{-1}b^{-1}\) and \((b\zeta)^{-1}=d^{-1}b^{-2}=d^{-1}b\).
* **Positive twist**, \(d=b\zeta\): impose \(x^5=b^3=1\), \(W_+^2=1\), and \((b x^3)^k=1\). Here \(\zeta^{-1}=d^{-1}b\) and \(d=b\zeta\).

These are actual further quotients by the genuine central fiber, not assumed isomorphisms with the old common two-slope group.

## 2. The exact elementary exclusions

Whenever \(3\mid k\), the true base group \(\Delta(2,3,k)\) maps onto \(\Delta(2,3,3)=A_4\) by retaining its true generating pair. The [actual tetrahedral opposite quotient theorem](poincare-r03-an-actual-tetrahedral-opposite-quotient-excludes-the-order-five-four-sector-residue.md) applies to the original directed sectors of this quotient and obstructs simple connectivity. It includes all possible directed marks allowed by the old meridian homology generator. This also eliminates the Euclidean \(k=6\) case here.

In the negative twist, if \(5\mid k\), there is the following explicit actual witness in \(A_5\), using the convention that permutations act rightmost first:
\[
                b=(3\,4\,5),\qquad d=(1\,3\,5\,2\,4),\qquad
                x=(1\,5\,4\,2\,3).
\]
The product test gives \(x b x^2 d=1\). Here \(bd\) has order two and \(b^2d\) has order five. With \(\zeta=bd\) the exact base relations on \((b,\zeta)\) therefore hold, and the true cyclic order-five generator survives. This is a nontrivial actual quotient. It is not inferred just from the unoriented lens parameter; the sign in \(d=b^{-1}\zeta\) is used.

Finally in the direct case, omit the last \(k\)-relation temporarily. The remaining group is the spherical \((2,3,5)\) triangle group, hence \(A_5\), using \(x^3,b\) as its two named generators. In this group \(b d\) has order three. An exact verification is
\[
                b=(3\,4\,5),\qquad d=(2\,3)(4\,5),\qquad
                x=(1\,2\,4\,3\,5).
\]
These satisfy the displayed meridian word, and \(b,d\) generate a tetrahedral subgroup, so together with the order-five \(x\) they generate \(A_5\). The explicit permutation \(bd\) has order three. If \(3\nmid k\), its \(k\)-th power is a nontrivial element of that actual \(A_5\); killing its normal closure kills the whole simple group. Thus the direct **fiber-killed** quotient is indeed trivial in those remaining parameters, without identifying the full original manifold or the full original common quotient.
