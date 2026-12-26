# Two actual disjoint full-colour ports admit an exponentially escaping alternating integral-homology-sphere filling sequence

**R581 — actual coupled two-port iteration, with conditional fixed-parent hyperbolicity and geometric rate.** Supply two genuine disjoint full-colour rational cap balls of an actual simple irregular threefold knot presentation in the known sphere, with actual integral-homology-sphere regular sixfold closure \(N\), as in [the actual disjoint-port coupling theorem](poincare-r03-actual-disjoint-full-colour-ports-in-a-regular-homology-sphere-have-coupled-reciprocal-toggles-and-a-mod-three-linking-obstruction.md). Write \(C_1,C_2\) for the actual regular cap cores, orient them as there and put \(\ell=\operatorname{lk}_N(C_1,C_2)\), a nonzero integer. Keep precisely these two physical ports and their full-colour boundary markings, and keep the true exterior of both caps fixed. Starting from the genuine supplied cap tuple, alternately apply the unique different actual ramification-preserving integral-homology-sphere regular cap at port 1, then port 2, then port 1, and so forth, always using the preferred meridian–longitude basis of the **current** genuine regular recipient.

Every step exists, gives an actual knot presentation of the same genuine irregular source with its ramification retained pointwise relative to the fixed outside, and has integral-homology-sphere regular closure. At the stages after \(n\) pairs of moves, both primitive regular filling slopes of the fixed actual two-core exterior grow exponentially in their original slope lattices and both actual downstairs slopes also grow exponentially, with exact rate
\[
 \rho=\frac{16\ell^2-2+\sqrt{(16\ell^2-2)^2-4}}2>1.
\]
If the fixed genuine regular two-core exterior is complete finite-volume hyperbolic, all sufficiently late pair-stages give closed hyperbolic regular integral homology spheres of strictly increasing volume converging to the actual parent volume. In fact their volume defects and both actual geodesic cap-core lengths have positive leading terms proportional to \(\rho^{-2n}\), with errors \(O(\rho^{-4n})\). In particular these late pair-stages give pairwise nonhomeomorphic regular closures. All geometry is conditional on the supplied fixed parent hyperbolicity; no occurrence of a suitable two-port parent, arbitrary source recognition, or unmarked comparison outside this sequence is asserted.

## 1. Actual oriented caps and the exact two-step matrix

Let \(X=N-\operatorname{int}(\nu C_1\cup\nu C_2)\) be the genuine regular two-core exterior. Its actual boundary tori are fixed throughout, as are their ordinary three-sheet cover projections to the actual ordinary double two-port outside. The true local full-colour replacement keeps the entire outside fixed and restores a solid torus on each genuine regular boundary with its specified primitive slope; the actual irregular ramified collar extension is identity after forgetting pseudobranch marks. In particular after any one actual compatible replacement the other port is still literally the same marked full-colour ball. The replaced port is again a genuine full-colour two-trivial-arc rational cap with the same marked \(r_0\). Thus the two-IHS theorem applies at every step, by induction, since every chosen alternative preserves the actual integral homology sphere property. Endpoint pairings are unchanged, so the resulting base is always a genuine knot.

Let \(\mu_i,\lambda_i\) denote the two original actual preferred boundary bases, oriented by the genuine cores. Choose orientations so their true downstairs core homology classes are the same generator of the actual \(C_3\) ordinary double branch homology. The disjoint-port theorem gives the common initial coefficient \(q=4\) or \(-4\), and \(\ell\equiv-q\bmod3\), in particular \(\ell\ne0\). The genuine fixed exterior has \(H_1(X;\mathbb Z)=\mathbb Z^2\) with basis \([\mu_1],[\mu_2]\); its actual boundary inclusions are injective since \([\lambda_1]=\ell[\mu_2]\), \([\lambda_2]=\ell[\mu_1]\) with \(\ell\ne0\).

At any actual intermediate stage write the actual oriented meridians and preferred longitudes of its two cap cores on the same boundary tori as \(\mu_i^{(j)},\lambda_i^{(j)}\). Orient a replaced core using the actual primitive meridian \(\mu_i^{(j)}+q_j\lambda_i^{(j)}\) and complementary longitude \(\lambda_i^{(j)}\) on that fixed torus: their basis determinant relative to its previous core-oriented basis is one, so this is a consistent genuine oriented marking of the new cap. The preferred longitude on the replaced side remains exactly \(\lambda_i^{(j)}\), as the actual one-core exterior after restoring the other current cap has not changed, and its primitive nullhomologous slope is exactly that longitude. It has positive longitude coefficient one in the new cap basis. On the other side the genuine homology calculation in the disjoint-port theorem gives
\[
 \begin{split}
       \mu_i^{(j+1)}&=\mu_i^{(j)}+q_j\lambda_i^{(j)},&
       \lambda_i^{(j+1)}&=\lambda_i^{(j)},\\
       \mu_{i'}^{(j+1)}&=\mu_{i'}^{(j)},&
       \lambda_{i'}^{(j+1)}
                   &=\lambda_{i'}^{(j)}+q_j\ell^2\mu_{i'}^{(j)}
                    \quad(i'\ne i).
 \end{split}
 \tag{1}
\]
Here \(\ell\) is the actual signed linking at the previous stage. It is unchanged at the new stage: if initially \([\lambda_i^{(j)}]=\ell[\mu_{i'}^{(j)}]\) and \([\lambda_{i'}^{(j)}]=\ell[\mu_i^{(j)}]\) in the true common two-port exterior, then (1) directly gives
\[
          [\lambda_i^{(j+1)}]=\ell[\mu_{i'}^{(j+1)}],
         \qquad
          [\lambda_{i'}^{(j+1)}]=\ell[\mu_i^{(j+1)}] .
\]
These are the actual linking formulas for the genuine new integral homology sphere with its two distinguished oriented cores. Thus the same signed \(\ell\ne0\) persists by induction. The new unique IHS-preserving alternate coefficient on the replaced port equals \(-q_j\) by the actual two-IHS involution and unchanged preferred longitude. On the other port it also equals \(-q_j\) by the exact changed preferred longitude and colour-residue computation of the disjoint-port theorem. This proves the common sign flips after every move, so \(q_j=(-1)^j q\) with the initial index \(j=0\), in these actual orientations.

Represent the two genuine current meridian homology classes as columns of a matrix relative to the fixed original ordered basis of \(H_1(X)\). At the initial stage this is \(I\). Applying (1) at port 1 with coefficient \(q\) is right multiplication by
\[
                   A=\begin{pmatrix}1&0\\q\ell&1\end{pmatrix}.
\]
The following actual application at port 2 uses coefficient \(-q\), and is right multiplication by
\[
                   B=\begin{pmatrix}1&-q\ell\\0&1\end{pmatrix}.
\]
The coefficient returns to \(q\) after this pair. Hence after \(n\) pairs, the actual meridian homology matrix is exactly
\[
        M_n=(AB)^n,\qquad AB=\begin{pmatrix}1&-q\ell\\
                       q\ell&1-q^2\ell^2\end{pmatrix}.
 \tag{2}
\]
The entries are genuine integral data; both old actual boundary inclusions remain fixed. Their injectivity and the original actual longitude-coefficient formulas now identify the real oriented slope vectors explicitly, not just their classes up to a kernel:
\[
 \begin{split}
   s_1(n)&=(M_n)_{11}\mu_1+\frac{(M_n)_{21}}{\ell}\lambda_1,\\
   s_2(n)&=(M_n)_{22}\mu_2+\frac{(M_n)_{12}}{\ell}\lambda_2 .
 \end{split}
 \tag{3}
\]
The quotients are integers because the off-diagonal entries of (2) are divisible by \(\ell\), a property preserved by multiplication. These are the actual primitive cap slopes, also primitive because their integral homology columns are parts of a determinant-one basis. Every step is a genuine normalized operation, rather than an attempt to realize arbitrary integer matrices by rational tangles.

The determinant of \(AB\) is one and its trace is \(2-16\ell^2\le-14\). Its two distinct real eigenvalues are \(-\rho,-\rho^{-1}\), with the stated \(\rho\). Neither eigendirection is a rational line: a rational eigenline for this integer matrix would give a rational eigenvalue, which by the monic characteristic polynomial with constant term one would be \(+1\) or \(-1\), contrary to the trace. In particular each original coordinate basis vector has nonzero expanding component. Thus each column of \(M_n\) is exactly
\[
                   (-1)^n(\rho^n v_i+\rho^{-n}w_i),
                    \qquad v_i\ne0,
 \tag{4}
\]
for fixed real vectors \(v_i,w_i\). Applying the two fixed invertible real boundary lattice identifications (3) gives the same form for each physical slope-coordinate vector, with a nonzero expanding component. Consequently their norms are \(\Theta(\rho^n)\); the two genuine downstairs primitive slope vectors are their images by the fixed injective real degree-three torus-cover maps, so they have the same growth. Distinct large \(n\)'s yield distinct actual cap tuples: equality even of one projective column for different \(n\)'s would give an integral rational invariant eigenline of a nonzero power of \(AB\), whose eigendirections are the same two irrational lines. This proves the genuinely infinite marked sequence.

## 2. Actual hyperbolic long filling and its exact leading rate

Assume now, separately, that the actual fixed \(X\) admits a complete finite-volume hyperbolic metric with its two genuine torus cusps. The actual slopes (3) are primitive, and on each fixed Euclidean horotorus their lengths tend to infinity by (4). Thus the ordinary multi-cusp hyperbolic Dehn filling theorem applies to these actual genuine filled manifolds \(N_{2n}\), not to unrelated closed spaces. Use the pre-Poincaré [Neumann–Zagier, *Volumes of hyperbolic three-manifolds*, Topology 24 (1985), 307–332, eq. (1), Theorem 1A and the actual core formula (2), pp.307–308](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf). There the actual primitive cusp slopes in fixed integral bases converge to the complete coefficients, the theorem of Thurston gives actual complete hyperbolic fillings, strict lower volume and volume convergence, and the two-variable asymptotic uses the actual positive definite normalized length-squared form \(Q_i(a,b)\) of each original cusp. Its Theorem 1A is precisely
\[
 \operatorname{Vol}(X)-\operatorname{Vol}(N_{2n})
 =\pi^2\sum_{i=1}^2Q_i(s_i(n))^{-1}
          +O\!\left(\sum_{i=1}^2\frac1{a_i(n)^4+b_i(n)^4}\right),
 \tag{5}
\]
where \(s_i(n)=a_i(n)\mu_i+b_i(n)\lambda_i\) in these actual fixed bases. The same reference p.308 eq. (2), derived there from Proposition 4.3, gives the actual short core length \(2\pi Q_i(s_i(n))^{-1}\) plus an error of the same indicated order.

By (4) transported into the true slope coordinates (3), there are fixed real vectors \(u_i\ne0,z_i\) with \(s_i(n)=(-1)^n(\rho^n u_i+\rho^{-n}z_i)\). Set \(d_i=Q_i(u_i)>0\). Quadratic expansion gives \(Q_i(s_i(n))=\rho^{2n}d_i+O(1)\); reciprocation gives \(\rho^{-2n}/d_i+O(\rho^{-4n})\). Also \(a_i(n)^4+b_i(n)^4=\Theta(\rho^{4n})\). Inserting in the actual (5) and the true core estimates yields
\[
 \begin{split}
   \operatorname{Vol}(X)-\operatorname{Vol}(N_{2n})
          &= \pi^2(d_1^{-1}+d_2^{-1})\rho^{-2n}
                         +O(\rho^{-4n}),\\
    \operatorname{length}(\text{actual core}_i(N_{2n}))
          &=2\pi d_i^{-1}\rho^{-2n}+O(\rho^{-4n}).
 \end{split}
\]
The first positive leading coefficient means the difference of the successive volume defects is positive for all sufficiently large \(n\): its leading term is that coefficient times \((1-\rho^{-2})\rho^{-2n}\), with smaller error \(O(\rho^{-4n})\). The actual late volumes therefore increase strictly and converge to the parent volume. By rigidity they give pairwise nonhomeomorphic actual regular integral homology spheres. This is a geometric consequence of the one supplied fixed hyperbolic two-port exterior and the explicit real normalized cap sequence; it uses no closed geometrization of arbitrary sources. \(\square\)