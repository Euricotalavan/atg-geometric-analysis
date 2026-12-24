# The fixed actual order-five parent has an exact elliptic cap-lattice roster

In the [fixed genuine \(P_5\) parent](poincare-r03-the-noncyclic-four-sector-residue-has-one-fixed-actual-annular-genus-two-parent.md), take the actual annulus twist \(T=T_E\), elliptic lid involution \(j\), and marked ambient basis \(u,t\) of the [oriented mapping-class calculation](poincare-r03-the-fixed-actual-order-five-parent-has-infinite-dihedral-oriented-mapping-class-group.md). Put \(L_P=\ker(H_1(\partial P_5;\mathbb Z)\to H_1(P_5;\mathbb Z))\). No even \(T^n j\) preserves an integral Lagrangian complement to \(L_P\). For every odd \(n\) such complements exist, and the formula below gives all of them in one physical boundary basis, with the others transported by an actual power of \(T\). Each complement is a meridian lattice of an actual integral-homology-sphere handlebody cap. The formula neither asserts that its realizing cap disk set is invariant nor replaces the separate geometric extension test.

## 1. Build the actual boundary basis before computing

In the actual flat lid involution model, the once-punctured torus has three fixed points, the origin having been removed. The two signed attaching collars are on opposite lids. In each lid the collar consumes its own two fixed points. Thus the true four-holed sphere \(S\) complementary to those collars has exactly two fixed points, one on each lid, and its four rim circles are swapped in two pairs, one at each lid. The involution preserves orientation on \(S\); the quotient surface has two boundary circles and Euler characteristic \((\chi(S)+2)/2=0\), so is an annulus with two interior branch points.

In this quotient annulus choose a proper embedded arc joining its two actual boundary circles off the branch points, and fix its endpoints. Both sheet matchings at the endpoints occur among such arcs. To see this, start with one embedded arc and take a small embedded route from an interior point of that arc to one branch point within the complement of the arc, avoiding the other branch point. Replace a small subarc by a detour round a thin neighborhood of that route and the selected branch point. The old subarc and the detour bound an actual disk with one branch point. The detoured proper arc is embedded and has the opposite sheet matching, by the local branched monodromy. Choose the matching for which the two disjoint actual lifts have each both endpoints on the rims of its corresponding unused \(W\)-strip. Close them by actual spanning arcs in those two strips, with the second chosen as the image under \(j\) of the first. This gives two disjoint embedded circles \(s_0,s_1\) on the true boundary with \(j(s_0)=s_1\), directed to cross \(E\)'s normal coordinate the same way as \(t\). Label and orient the two genuine \(E\)-rims \(e_0,e_1\) in their common longitudinal direction. Each \(s_i\) intersects only the corresponding \(e_i\), once: the intersection is on its own actual longitudinal strip, with longitudinal core at \(x=0\).

The induced boundary orientations of the two unused \(W\)-strips are opposite in the same longitudinal and transverse coordinates (one is \(y=1\), the other \(y=-1\)). After choosing which is numbered zero, the geometric symplectic pairings are \(\omega(e_0,s_0)=1\), \(\omega(e_1,s_1)=-1\), and all other pairings between distinct indexed pairs vanish. Both pairs are from disjoint actual arcs and circles, not guessed dual homology vectors. Their intersection matrix is unimodular, hence \(e_0,e_1,s_0,s_1\) form an integral basis. In these exact marks
\[
 j(e_0,e_1,s_0,s_1)=(-e_1,-e_0,s_1,s_0),\qquad
 T(e_i)=e_i,\quad T(s_i)=s_i+e_i .
\]
For the last equality use the one actual crossing of the normal product collar by each directed strip span, inserting one longitude in the same direction as in the definition \(T(t)=ta\). The induced boundary twists about the two old rims have opposite signs in the boundary orientation, consistently with the two opposite intersection signs.

Writing \(\pi\) for the integral inclusion to \(P_5\), one has
\[
 \pi(e_i)=-5u,\qquad \pi(s_0)=t+k u,\qquad \pi(s_1)=t-k u
\]
for an integer \(k\). Each genuine \(s_i\) crosses the annular HNN edge exactly once in the same direction as \(t\), so its \(t\)-coefficient is one. The opposite \(u\)-coefficients follow from the actual \(j\) action \(u\mapsto-u,\ t\mapsto t\). The inclusion \(\pi\) is onto: \(H_1(P_5)\) is free of rank two by the true HNN presentation, and \(H_2(P_5)=0\) by the actual annular Mayer–Vietoris sequence for \(R\cup W\). Indeed the two true annulus generators have independent images on the \(R\) side since \(a,b\) have nonzero determinant; the pieces have zero \(H_2\). Thus \(H^2(P_5;\mathbb Z)=0\), and Poincaré–Lefschetz duality and the pair exact sequence show surjectivity. In particular \(\gcd(5,2k)=1\). Solving the two kernel rows gives a genuine basis
\[
       e=e_0-e_1,\qquad f=k(e_0+e_1)+5(s_0-s_1)
\]
for \(L_P\): a vector with \(s\)-coefficients \(p,-p\) lies in the kernel exactly when \(5(x+y)=2kp\), so \(p\) is a multiple of five. This is a primitive Lagrangian, as is also clear from the stated symplectic pairing and the surjective map to \(\mathbb Z^2\).

## 2. The exact invariant complements, with realization only at the lattice level

For even \(n\), the mod-two action of \(T^n j\) on the boundary is that of \(j\). The restrictions to \(L_P/2L_P\) and the ambient quotient \(H_1(P_5)/2H_1(P_5)\) are both the identity: on the kernel \(j(e)=e,\ j(f)=-f\), and the two mod-two actions of an even \(T^n\) vanish in the respective shear coordinates. If a primitive integral Lagrangian complement were invariant, its mod-two reduction would split the exact sequence and also be pointwise fixed because it maps isomorphically to the ambient quotient. The operator would be identity on the whole boundary mod two. But it exchanges the independent \(e_0,e_1\) there. This proves the even obstruction already for invariant direct complements.

All odd cases are actual \(T\)-conjugates of \(r=Tj\), since \(T^\ell r T^{-\ell}=T^{2\ell+1}j\). In the ordered coordinates \((e_0,e_1,s_0,s_1)\) its matrix acts by
\[
             r(x,y,p,q)=(-y+q,-x+p,q,p),
             \qquad r(u)=-u,\quad r(t)=t-5u
\]
on the boundary and ambient quotient respectively. For an invariant integral complement, denote the **unique** lifts of the ambient basis in it by \(U,V\). The equations \(r(U)=-U,\ r(V)=V-5U,\ \pi(U)=u,\ \pi(V)=t\) give exactly
\[
\begin{split}
 U&=(x,y,p,-p),\qquad x-y=p,\qquad -10x+(5+2k)p=1,\\
 V&=(X,Y,(1+5p)/2,(1-5p)/2),\\
 X+Y&=(1-5p)/2+5x .
\end{split}
\]
Indeed the two \(s\)-coordinates on \(U\) sum to zero, and comparison under \(r\) gives \(x-y=p\); the \(u\)-coordinate then gives the unit equation. For \(V\) its \(s\)-coordinates sum to one, their difference is \(5p\), and the first \(e\)-coordinate equation gives the displayed sum. Substitution in the \(u\)-coordinate of \(\pi(V)\) gives \(\tfrac12[-5+5((5+2k)p-10x)]=0\), so there is no omitted congruence. The unit equation forces \(p\) odd and has integral solutions since \(5+2k\) is odd and relatively prime to five. The split of the given \(X+Y\) is free. Conversely these are all integer solutions and every solution is isotropic: the pairing is \(x(1+5p)/2-y(1-5p)/2-p(X+Y)=0\), using \(x-y=p\). Their span is a primitive integral direct complement because it projects isomorphically to the full ambient integral basis, and it is invariant by the indicated equations. Thus these formulas enumerate all invariant Lagrangian complements, without identifying different based vectors through unspecified re-markings.

Finally any primitive integral Lagrangian of the actual closed genus-two boundary is realized as a meridian homology lattice of some actual genus-two handlebody attachment. Complete its basis to an integral symplectic basis by unimodularity and a final integral shear. Realize the symplectic change by an actual boundary homeomorphism, using the [surjectivity of the integral symplectic representation, Farb–Margalit Theorem 6.4](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf), and transport a true standard disk system by this attachment. The actual closed filling has \(H_1=0\) precisely when its meridian lattice is complementary to \(L_P\), by the genuine gluing Mayer–Vietoris sequence and surjectivity of \(\pi\). Thus the listed complements are realized as homology-sphere caps in this lattice sense. Neither their genuine disk sets nor any extension of \(T^n j\) across the chosen attachments are forced by lattice invariance.
