# An actual hyperbolic active disk with only two nonperipheral contact accesses forces a cusp area at most four

**R590 — exact conditional horocusp obstruction sharpening the actual projected disk longitude register.** In the genuine setting of [the two-hard-contact disk theorem](poincare-r03-every-actual-inertia-avoiding-active-disk-over-a-hyperbolic-knot-has-at-least-two-nonperipheral-partner-contact-accesses.md), use any actual embedded horocusp of the finite-volume hyperbolic knot exterior \(X=Q-\operatorname{int}\nu D\). Its genuine Euclidean peripheral torus is marked by the actual positive meridian \(\mu\) and preferred longitude \(\lambda\). Write its area as \(\mathcal A\), and slope lengths as \(\ell(\gamma)\).

If a supplied genuine planar disk-access system has exactly two nonperipheral partner-contact accesses, then
\[
 \ell(\mu)\le2,\qquad
 \ell(\mu)\,\ell(\lambda\mu^e)\le4
              \quad\text{for one }e\in\{-2,0,2\},
              \qquad
 \mathcal A\le4.                                            \tag{2}
\]
If the two hard contacts are of opposite signs, the exponent in this necessary inequality is \(e=0\). Thus \(\mathcal A>4\), or \(\ell(\mu)>2\), or all three actual products \(\ell(\mu)\ell(\lambda\mu^e)>4\), forces at least three nonperipheral contacts in **every** genuine planar access system on every actual inertia-avoiding active spanning disk. In particular there are then at least three actual partner intersections, and at least four if their signed sum is zero. No claim that the cusp geometry assumptions universally hold is made.

## 1. The exact two-parabolic forced product

Use the actual equation of the punctured disk inherited from the cited predecessor, including its marked slope and signed contacts:
\[
               \lambda\mu^m=\prod_i u_i\mu^{\epsilon_i}u_i^{-1},
                   \qquad m=\sum_i\epsilon_i .
\]
Here the equality is genuinely based at the specified cusp point, \(u_i\) compares the actual projected access to a boundary-torus reference, and \(\epsilon_i\in\{-1,1\}\). If exactly two \(u_i\) are nonperipheral, the peripheral factors in the ordered product are literal meridian powers. Gather them on the right, conjugating the two intervening factors by their actual preceding meridian powers. More explicitly, writing the product as \(\mu^a U_0\mu^b V_0\mu^c\), where \(U_0,V_0\) are the two nonperipheral conjugate meridians, gives
\[
 \lambda\mu^{m-(a+b+c)}
   = (\mu^a U_0\mu^{-a})
       (\mu^{a+b}V_0\mu^{-(a+b)})=UV .
\]
These \(U,V\) are still genuine conjugates of \(\mu^{\epsilon_1},\mu^{\epsilon_2}\) with nonperipheral accesses, since multiplication of an access by a peripheral element cannot put it in the peripheral subgroup. The precise remaining slope is
\[
                   W=UV=\lambda\mu^e,\qquad
                          e=\epsilon_1+\epsilon_2 .
\]
This uses \(m=\sum_i\epsilon_i\), not an arbitrary choice of longitude offset. The genuine \(W\) is a nonidentity parabolic at the actual chosen cusp point, since its longitudinal coefficient is one. Both \(U,V\) have ideal fixed points different from this point: otherwise the respective conjugating access would lie in its true full cusp stabilizer. Their fixed points are also different from one another, for otherwise their product would fix that common point, while \(W\) has its unique fixed point at the base cusp. Thus the three indicated fixed points are all distinct.

## 2. Actual horoball disjointness gives the constant four

Here is the direct local matrix and metric calculation, for the actual parabolics of §1, without a classification of any filled manifold. Let \(U,V\) be nontrivial parabolic orientation-preserving isometries of \(\mathbb H^3\) with different fixed ideal points, whose product is again a nonidentity parabolic. Conjugate the actual lattice by an isometry so that the fixed points of \(U,V\) are respectively \(\infty,0\), and choose their two matrix lifts of trace \(+2\):
\[
               U=\begin{pmatrix}1&a\\0&1\end{pmatrix},
        \qquad V=\begin{pmatrix}1&0\\b&1\end{pmatrix},
                  \qquad a,b\in\mathbb C-\{0\}.
\]
The real trace condition for this actual parabolic product is \(2+ab=\pm2\). Since \(ab\ne0\), this gives \(ab=-4\), hence \(|a|\,|b|=4\). The chosen embedded horocusp of the genuine manifold lifts to a disjoint-interior family of actual horoballs at its cusp fixed points. In our coordinates its two horoballs at \(\infty,0\) have respectively height threshold \(h>0\) and Euclidean diameter \(d>0\) tangent at zero. Disjoint interiors imply \(d\le h\).

The actual horospherical translation length of \(U\) at the first horosphere is \(|a|/h\), for the upper-half-space hyperbolic metric. Inversion \(z\mapsto-1/z\) is an orientation-preserving hyperbolic isometry exchanging zero with infinity, sends the second horoball to height \(1/d\), and conjugates \(V\) to a translation of absolute magnitude \(|b|\). Hence the second horosphere translation length is \(|b|d\). Their true length product is therefore
\[
                  \ell(U)\ell(V)=|ab|\,d/h\le4.              \tag{3}
\]
These are lengths on the actual lifted horocusp boundaries, so conjugating back to the original lattice preserves them. In §1 the parabolics \(U,V\) are true conjugates of the actual signed meridian in that same cusp, giving \(\ell(U)=\ell(V)=\ell(\mu)\); (3) proves \(\ell(\mu)\le2\).

Apply the very same calculation to the two distinct-fixed-point parabolics \(U^{-1},W\). Their genuine product is \(V\), also parabolic. The relevant horoballs are again two distinct members of the actual disjoint family of this single cusp. Here their lengths are \(\ell(\mu)\) and \(\ell(\lambda\mu^e)\), giving the second inequality of (2). In the actual Euclidean torus the two primitive slope vectors \(\mu,\lambda\mu^e\) are an integral basis, of signed determinant one in the true marking. Consequently their vector parallelogram has area exactly the true cusp torus area:
\[
           \mathcal A
              =\ell(\mu)\ell(\lambda\mu^e)|\sin\theta|
              \le \ell(\mu)\ell(\lambda\mu^e)\le4 .
\]
This proves every asserted exact bound in (2). They apply to any stipulated embedded horocusp; they also pass to the limiting maximal cusp by continuity of these ordinary horospherical lengths. The cited two-hard-contact theorem already excludes zero or one hard access, so the displayed strict metric violations force at least three. The integer signing of actual transverse points gives even total contact count if the signed sum vanishes, proving the last conditional contact bound. Nothing here forces arbitrary cusp geometry or a geometric pair split. \(\square\)
