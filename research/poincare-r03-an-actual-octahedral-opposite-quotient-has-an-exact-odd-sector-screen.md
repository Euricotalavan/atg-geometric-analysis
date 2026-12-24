# An actual octahedral opposite quotient has an exact odd-sector screen

Keep the actual [order-five normalized four-sector word](poincare-r03-a-noncyclic-opposite-cap-leaves-only-the-actual-order-five-primitive-lens-bank.md) \(x b x^2d\), and suppose the other auxiliary admits a specified surjection \(B\to S_4\). Let \(b_0,d_0\) be the actual ordered images. The further genuinely marked quotient
\[
                Q=(C_5*S_4)/\langle\!\langle x b_0x^2d_0\rangle\!\rangle
\]
is nontrivial exactly when the odd member of \(b_0,d_0\) is a four-cycle rather than a transposition. Its nontriviality obstructs simple connectivity of the original restoration. Triviality here is **only** triviality of this particular further quotient; it does not decide the old two-slope quotient or the original group.

## 1. Exhaust the six ordered possibilities without independently changing a sector sign

The true opposite sectors generate the actual opposite auxiliary, and their sum generates its cyclic abelianization as the projection of the true meridian of the alternative fill. Thus their images generate \(S_4\) and their signed sum is nontrivial in \(S_4^{\rm ab}=C_2\): exactly one is odd. The even member cannot be a double transposition, because it would project trivially in \(S_4/V_4\simeq S_3\), and the two images could not generate that quotient. It cannot be the identity either, so it is a three-cycle. The odd member is either a transposition or a four-cycle.

We may put the even member first by *inverting the whole word* and cyclically restarting at \(x^{-1}\) when necessary: this turns the order into \(x^{-1}d_0^{-1}x^{-2}b_0^{-1}\). Naming \(x^{-1}\) the cyclic generator retains the exponent 2 and inverts both old opposite letters simultaneously with their exchange. It is an exact change of the normal relator, not an independent sign change of one actual sector.

With the even member now first, if the odd member is a transposition it must move the fourth point outside the three-cycle. Then their product has order four; the ordered pair gives the spherical triangle presentation with relations \(b_0^3=d_0^2=(b_0d_0)^4=1\), namely \(S_4\). If the odd member is a four-cycle, conjugate the first to \((123)\). Its centralizer cyclically permutes the three four-cycles in each of two orbits, represented by \((1234)\) and its inverse: the two orbits are disjoint because the normalizer of a four-cycle's cyclic subgroup has order eight. For \((1234)\) the products \(b_0d_0,b_0^{-1}d_0\) have orders \(4,2\), respectively, while inversion of the four-cycle exchanges those product orders. Thus in one case the defining marked presentation is \(b_0^3=d_0^4=(b_0^{-1}d_0)^2=1\), and in the other it is \(b_0^3=d_0^4=(b_0d_0)^2=1\). Each is exactly the spherical triangle presentation of \(S_4\), with the indicated signs. All three presentations are isomorphisms onto the actual projected group since they are spherical of order \(24\) and the actual pairs generate. The two possible original orders of the labels give six possibilities in total, covered by the whole-relator normalization.

## 2. The two four-cycle witnesses and the transposition collapse

If \(b_0^{-1}d_0\) has order two, use the following determinant-one matrices over \(\mathbb F_{31}\):
\[
 U=\begin{pmatrix}0&30\\1&30\end{pmatrix},\qquad
 V=\begin{pmatrix}28&7\\4&11\end{pmatrix},\qquad
 X=\begin{pmatrix}0&1\\30&12\end{pmatrix}.
\]
Direct multiplication modulo \(31\) gives
\[
 U^3=I,\quad V^2=\begin{pmatrix}6&25\\1&25\end{pmatrix},\quad V^4=-I,\quad
 U^{-1}V=\begin{pmatrix}7&4\\3&24\end{pmatrix},\quad (U^{-1}V)^2=-I,\quad
 X^5=I,\quad XUX^2V=I.
\]
Thus projectivization realizes the actual signed \(S_4\) pair, with \(X\) of exact projective order five. For the other case, where \(b_0d_0\) has order two, use rightmost-first permutations in \(A_7\):
\[
 b_0=(123)(465),\qquad d_0=(1562)(34),\qquad x=(13274).
\]
Their indicated orders are \(3,4,5\), \(b_0d_0=(14)(36)\), and \(xb_0x^2d_0=1\) by direct composition. This realizes the other actual signed pair. Both cases give nontrivial finite images of the original quotient \(Q\).

Finally suppose the odd member is a transposition, and use the first ordered normalization above. Eliminate it by \(d_0=(xb_0x^2)^{-1}\). Before imposing \((b_0d_0)^4=1\), the remaining group is the spherical \((2,3,5)\) triangle \(A_5\), since \(d_0^{-1}\) is conjugate to \(b_0x^3\). In this very group \(b_0d_0\) has order three, exactly as in the [direct signed calculation](poincare-r03-the-actual-order-five-trefoil-opposite-cap-has-three-distinct-signed-orbifold-quotients.md#2-the-exact-elementary-exclusions). Concretely the same permutation calculation is \(b_0=(345)\), \(d_0=(23)(45)\), \(x=(12435)\): it obeys the genuine meridian word, \(b_0,d_0\) generate a tetrahedral subgroup, and adding \(x\) of order five generates the whole \(A_5\). Their \(b_0d_0\) has order three. Killing its fourth power kills a nontrivial element in the simple \(A_5\), so \(Q=1\) in precisely the transposition sector type. No conclusion about the old group follows from this one failure to obstruct.
