# Actual frontier-supported preserved-cap cyclic torsion has an odd-primary finite-linking Witt-defect budget

**R654 — a sharper necessary finite arithmetic obstruction at an actual fixed cyclic branched cover.** Retain the genuine fixed lower knot \(K\), genuine mutually disjoint isolated-preserved-cap banks in the ordinary lower exterior, their genuine finite cyclic capped inverse banks and marked frontier cuff pushoffs, exactly as in [the actual finite linking-isotropy and square-order theorem](poincare-r03-actual-frontier-supported-preserved-cap-cyclic-torsion-is-isotropic-in-the-global-linking-form-and-has-a-square-order-budget.md) @20:50:41.465309Z. Fix a supplied genuine cyclic branched-cover degree \(N\ge2\) for which the actual global closed cyclic branched cover \(Y_N\) is a rational homology sphere. Write
\[
 H=H_1(Y_N;\mathbb Z),\qquad
 T=\bigoplus_i T_i\hookrightarrow H
\]
for its genuine finite homology and the actual naturally injected simultaneous sum of local finite cap modules from the cited theorem. That actual theorem gives the isotropy of \(T\) for the **genuine global finite linking pairing** \(\lambda:H\times H\to\mathbb Q/\mathbb Z\), by real bounding chains in the local banks and their real disjoint frontier pushoffs. We use that actual property, not an arbitrary abstract injection of groups.

Fix an odd rational prime \(p\). On the actual \(p\)-primary part \(H_p\), choose an orthogonal cyclic decomposition of its genuine nonsingular symmetric linking form as in the proof below:
\[
 H_p=\bigoplus_{j=1}^h \mathbb Z x_j,\quad
 |x_j|=p^{n_j},\quad n_j\ge1,\quad
 \lambda(x_j,x_j)=a_j/p^{n_j}+\mathbb Z,\quad p\nmid a_j .
\tag{1}
\]
Let \(o\) be the number of odd integers among the exponents \(n_j\), and define
\[
             D_{\rm odd}=\prod_{\,n_j\ \rm odd}(a_j\bmod p)
                   \in \mathbb F_p^\times
\]
with empty product one. Define the integer \(d_{\rm odd}\) by the following exact field test:
\[
d_{\rm odd}=
\begin{cases}
  0,&o=0,\\
  1,&o\ \text{odd},\\
  0,&o=2m>0\ \text{and }(-1)^mD_{\rm odd}
                       \text{ is a square in }\mathbb F_p^\times,\\
  2,&o=2m>0\ \text{and }(-1)^mD_{\rm odd}
                       \text{ is a nonsquare in }\mathbb F_p^\times .
\end{cases}
\tag{2}
\]
Then
\[
 \boxed{\qquad
    \sum_i v_p(|T_i|)
       \le\frac{v_p(|H|)-d_{\rm odd}}2 .
 \qquad}
\tag{3}
\]
Here the left side counts the actual local finite torsion orders, or equivalently their genuine resultant orders in the supplied finite degree from the cited theorem. The sign and discriminant are those of the actual global linking form, not of a freely assigned finite form. The bound holds for any true orthogonal decomposition (1); no separate uniqueness of the decomposition is needed. It refines mere square-order divisibility when the actual odd-dimensional residue test is anisotropic beyond parity. For example, in the actual row \(H_p\cong(\mathbb Z/p)^2\) with a nonsplit genuine linking residue form (the negative of its determinant is a nonsquare), (3) forces every actual \(T_i\) to have zero \(p\)-primary part, although \(p^2\mid |H|\).

No statement for the residue characteristic two is made, and no existence of such a cyclic degree or global linking form is inferred for an arbitrary presented source.

## 1. Primary orthogonal splitting of the actual finite linking form

Since \(Y_N\) is an actual oriented closed rational homology sphere, its classical homology linking form on the finite group \(H\) is nonsingular and symmetric. This is the same genuine form and orientation of the preceding finite isotropy theorem. Distinct primary summands of a finite group are orthogonal for it: their paired value would be annihilated by powers of two distinct primes, and hence by one. Thus the restriction to \(H_p\) has zero radical. Its values lie in \((\mathbb Q/\mathbb Z)[p^\infty]\), and \(T_p=T\cap H_p\) lies in its genuine isotropic subspace in the sense that all pairings of two elements in \(T_p\) vanish. The primary parts of the injected direct sum \(T=\bigoplus_iT_i\) are its intersections with the corresponding primary parts of \(H\).

We give the simple diagonalization proof for odd \(p\). Let \(V\) be a nonzero current orthogonal subgroup of this \(p\)-primary group, with zero radical, annihilated by \(p^n\) but not \(p^{n-1}\). Its pairing values lie in \((\mathbb Q/\mathbb Z)[p^n]\). Use the numerator residue
\[
          b_n(x,y)=b+p\mathbb Z\in\mathbb F_p
       \quad\text{if }\lambda(x,y)=b/p^n+\mathbb Z .
\]
This is a well-defined symmetric bilinear form (possibly degenerate) over the residue field on \(V/pV\). It is not identically zero: otherwise all pairing values would be killed by \(p^{n-1}\), and \(p^{n-1}V\) would lie in the zero radical. If \(b_n(x,x)\) were zero for every \(x\), polarization of \(b_n(x+y,x+y)\) would give \(2b_n(x,y)=0\) for every pair, contrary to \(p\) odd and the nonzero form. Hence some \(x\in V\) has self-pairing a unit numerator at denominator \(p^n\). In particular \(x\) has exact order \(p^n\).

For every \(v\in V\), the value \(\lambda(v,x)\) is a multiple of the generator \(\lambda(x,x)\) of the order-\(p^n\) subgroup of \(\mathbb Q/\mathbb Z\). Its multiplier is unique modulo \(p^n\), so subtracting that multiple of \(x\) from \(v\) puts it into the exact orthogonal complement of \(\mathbb Z x\). The self-unit condition also shows that no nonzero element of \(\mathbb Z x\) lies in that complement. Symmetry now gives an actual orthogonal direct decomposition
\(V=\mathbb Z x\oplus(\mathbb Z x)^\perp\), and the complement again has zero radical since an element radical there is perpendicular to all of \(V\). Induction on group order proves (1). This proof explicitly requires odd \(p\) and does not diagonalize general finite two-primary linking forms.

## 2. Exact middle-isotropic reduction

Within the actual decomposition (1) choose the genuine algebraic submodule
\[
 L=\bigoplus_j p^{\lceil n_j/2\rceil}\mathbb Z x_j.
\]
It is isotropic for \(\lambda\), since two elements in the same cyclic summand pair with numerator divisible by \(p^{2\lceil n_j/2\rceil}\) over denominator \(p^{n_j}\), and different summands are orthogonal. Unit numerators in (1) give its exact orthogonal complement
\[
       L^\perp=\bigoplus_j p^{\lfloor n_j/2\rfloor}\mathbb Z x_j,
       \qquad \log_p|L|=\sum_j\lfloor n_j/2\rfloor .
\tag{4}
\]
In fact the product with the chosen generator of \(L\) in one cyclic summand is integral exactly at valuations at least \(\lfloor n_j/2\rfloor\).

The actual quotient \(W=L^\perp/L\) has exponent \(p\); it has one field dimension for each odd exponent \(n_j=2m+1\), and none for each even exponent. Its induced linking form is well-defined since \(L\) is perpendicular to \(L^\perp\). The class of the generator \(p^m x_j\) for each odd exponent has self-value \(a_j/p+\mathbb Z\) in the quotient, with all other indicated pairings zero. Identifying \((\mathbb Q/\mathbb Z)[p]\) with \(\mathbb F_p\) by numerator gives a genuine nonsingular symmetric residue form on \(W\), of dimension \(o\) and determinant \(D_{\rm odd}\). This form was constructed from the actual global linking form, not just its group elementary divisors.

The actual isotropic \(T_p\) gives an isotropic quotient subspace \(T'=(T_p\cap L^\perp+L)/L\) of \(W\), because both the \(T_p\) pairings and all pairings with \(L\) inside \(L^\perp\) vanish. We need also bound the part of \(T_p\) outside \(L^\perp\). The actual pairing map
\[
 T_p\longrightarrow\operatorname{Hom}(L,\mathbb Q/\mathbb Z),\qquad
     x\longmapsto(\ell\longmapsto\lambda(x,\ell))
\]
has kernel \(T_p\cap L^\perp\). Because \(T_p\) is isotropic, its image annihilates \(T_p\cap L\), and so is a subgroup of the dual of \(L/(T_p\cap L)\). The latter has the same order as \(L/(T_p\cap L)\), by decomposing a finite abelian group into cyclic factors and counting their homomorphisms to \(\mathbb Q/\mathbb Z\). Hence
\[
\begin{split}
 \log_p|T_p|
 &\le\log_p|T_p\cap L^\perp|+\log_p|L|-\log_p|T_p\cap L|\\
 &=\log_p|L|+\dim_{\mathbb F_p}T',
\end{split}
\tag{5}
\]
using the exact order formula for the sum quotient defining \(T'\). Thus the genuine isotropic part is controlled by the maximal isotropic dimension of the genuine odd-layer residue form, not by an assumption \(T_p\subset L\).

## 3. Exact finite-field Witt defect and conclusion

For completeness we prove the field test (2) without assuming a discriminant classification theorem. Over the finite field \(\mathbb F_p\), \(p\) odd, a nondegenerate symmetric bilinear form can be diagonalized by repeatedly splitting a vector with nonzero self-value (existence follows by polarization as above). Every diagonal nondegenerate form of dimension at least three has a nonzero isotropic vector: take any three nonzero diagonal coefficients \(a,b,c\). Each of the sets \(\{a x^2:x\in\mathbb F_p\}\) and \(\{-c-b y^2:y\in\mathbb F_p\}\) has cardinality \((p+1)/2\), so they intersect. This gives \(a x^2+b y^2+c=0\) and hence the isotropic vector with third coordinate \(1\).

Whenever there is an isotropic nonzero vector \(x\), choose \(y\) pairing to one with \(x\) by nondegeneracy. Replace \(y\) by \(y-\frac12 b(y,y)x\); it is now isotropic and still pairs to one with \(x\). They span an actual hyperbolic plane with matrix \(\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)\), determinant \(-1\). Its nondegeneracy splits off an orthogonal complement. Repeat until the remaining anisotropic form has dimension \(d\le2\). If the original dimension \(o\) is odd, then \(d=1\) by parity. If \(o=0\) then \(d=0\). In a nonzero even dimension \(o=2m\), either \(d=0\) with \(m\) hyperbolic planes, or \(d=2\) with \(m-1\) hyperbolic planes and a binary anisotropic complement. A diagonal binary form with nonzero coefficients \(u,v\) is isotropic exactly when \(-uv\) is a square in the field: a nonzero null vector must have both coordinates nonzero, and its ratio satisfies \(x^2/y^2=-v/u\); the square class of \(-v/u\) is the same as that of \(-uv\). Determinants multiply in a direct orthogonal basis, and changing a basis changes the determinant by a nonzero square. Therefore in the even row the split case has \((-1)^mD_{\rm odd}\) a square, and the anisotropic-binary case has it a nonsquare. This proves precisely (2).

The largest possible dimension of a totally isotropic subspace of \(W\) is \((o-d_{\rm odd})/2\). The hyperbolic planes give a subspace of that dimension. For the upper bound, any totally isotropic subspace is contained in its own orthogonal complement, so twice its dimension is at most \(o\). In the nonsplit even case it cannot have dimension \(m\): if it did, split off a hyperbolic plane whose first isotropic generator lies in that subspace. Its orthogonal complement contains the image of the isotropic subspace of dimension \(m-1\), as can be seen by subtracting its component along the first generator (orthogonality to that generator eliminates the second). Inductively the whole even form would split into \(m\) hyperbolic planes, contradicting the nonsquare determinant criterion. This verifies the maximal dimension in every row without an unproved Witt cancellation assertion.

Now apply this bound to the actual subspace \(T'\) in (5). Using (4), and the equality \(\sum_j n_j= v_p(|H|)\), we obtain
\[
 \log_p |T_p|
   \le \sum_j\lfloor n_j/2\rfloor+(o-d_{\rm odd})/2
   =\bigl(v_p(|H|)-d_{\rm odd}\bigr)/2 .
\]
The left side is exactly \(\sum_i v_p(|T_i|)\) by the actual injected direct sum and its primary decomposition. This is (3).

In particular if the actual \(p\)-primary linking form consists of two exponent-one cyclic factors and their true diagonal residues have negative product a nonsquare, the two-dimensional residue is anisotropic and \(d_{\rm odd}=2\). The bound on every actual local \(p\)-part is then zero. This example is a conditional genuine-form test, not a claimed realization of such a global form by a specified lower knot. The estimate also makes no claim when the actual global degree has positive Betti number or the genuine local simultaneous frontier hypotheses are absent. \(\square\)
