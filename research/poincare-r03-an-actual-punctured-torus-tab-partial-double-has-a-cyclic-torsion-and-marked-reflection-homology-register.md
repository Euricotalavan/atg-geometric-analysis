# An actual punctured-torus tab partial double has a cyclic torsion and marked reflection homology register

**R611 — exact genuine marked partial-double computation, without a recognition inference.** Take the actual two-contact branch-edge tab \(N'\) of [the true equal integral face-index result](poincare-r03-an-actual-two-contact-branch-edge-tab-has-matching-cyclic-integral-inclusion-indices-with-exact-twoadic-valuation-one.md), with its two actual complementary once-punctured tori \(W',J'\) on the true genus-two handlebody \(N'\). Set \(U=N'\cup_{W'}\overline{N'}\), its actual partial reflection double along the literal old trace. Thus \(\partial U=D(J')\) is the actual closed orientable genus-two surface. If this tab arose at the terminal no-two-contact-annulus one-port minimum (or any setting with the same given two-sided face-injection and inside relative-boundary-incompressibility), then the earlier actual partial-double injection test also makes this true \(\partial U\) inject into \(U\). The homology calculation below needs only the original actual marked tab, not that additional injection condition.

Write \(A=H_1(N';\mathbb Z)\cong\mathbb Z^2\), and \(P,R\subset A\) for the two actual images of \(H_1(W';\mathbb Z)\), \(H_1(J';\mathbb Z)\). Both original maps are injective integral lattice maps. The true equal-index theorem gives
\[
 A/P\cong A/R\cong\mathbb Z/n,\qquad n\equiv2\pmod4,\qquad P+R=A.
\]
Here the sum is the actual whole-handlebody boundary surjection, not an assumed simultaneous choice of diagonal bases. Let \([s]_P\) denote the actual quotient class of \(s\in A\). Then in the following coordinates,
\[
 \begin{split}
 H_1(U;\mathbb Z)&\cong A\oplus A/P,\\
 H_1(D(J');\mathbb Z)&\cong R\oplus R,\\
 i_*: (x,y)&\longmapsto(x+y,[y]_P),\\
 \operatorname{im} i_* &=R\oplus A/P,\qquad
 \ker i_*=\{(-y,y):y\in P\cap R\},\\
 H_1(U,\partial U;\mathbb Z)&\cong A/R.
 \end{split}
\]
The genuine partial-double reflection acts on absolute homology by
\[
 \iota_*(s,t)=(s,[s]_P-t),
\]
and on the displayed relative \(H_1\) by the identity. In particular the integral absolute torsion and integral relative first homology are each cyclic of exact order \(n\), and the actual boundary map surjects onto the absolute torsion within its image. There is no claim of torsion-free ambient pieces outside this actual partial double.

More explicitly, \(H_2(U;\mathbb Z)=0\); over \(\mathbb F_2\) the absolute Betti numbers are \((1,3,1,0)\), the true boundary homology map in degree one has rank two, and the actual reflection minus identity has rank one on \(H_1(U;\mathbb F_2)\). Integrally its fixed and anti-invariant subgroups satisfy
\[
 H_1(U)^{\iota}\cong\mathbb Z^2\oplus\mathbb Z/2,\qquad
 \ker(1+\iota_*)=0\oplus A/P .
\]
If desired the exact elementary Tate quotient is \(H_1(U)^\iota/(1+\iota_*)H_1(U)\cong(\mathbb Z/2)^2\), while \(\ker(1+\iota_*)/(1-\iota_*)H_1(U)=0\). These are calculations for this actual marked partial double only.

## 1. Actual integral gluings and marked reflection

The two genuine face homology matrices of the equal-index theorem have cyclic cokernels of the same order \(n=2|h_b-h_a|\equiv2\bmod4\). The separating common cuff identifies \(H_1(\partial N')\) with the direct sum of the actual two punctured-torus homology groups; the genuine handlebody boundary inclusion surjects onto its \(H_1\). Hence the indicated lattice sum is \(P+R=A\). We identify the homology of the reflected copy of \(N'\) (and of each actual face) with that of the first copy via literal reflection, not by separately choosing a new oriented basis.

On \(U\) the ordinary integral Mayer–Vietoris sequence is along the actual connected \(W'\) and two connected banks, so its \(H_0\) map is injective and
\[
 H_1(U;\mathbb Z)=(A\oplus A)/\{(p,-p):p\in P\}.
\]
The explicit quotient map \((x,y)\mapsto(x+y,[y]_P)\) is onto \(A\oplus A/P\): choose a representative \(y\) of any indicated second class and let \(x=s-y\). Its kernel is exactly the displayed relation lattice. Interchanging the literal copies sends \((x,y)\) to \((y,x)\), which induces the claimed \((s,t)\mapsto(s,[s]_P-t)\). This splitting of the abelian group is therefore a concrete choice using the specified copy, not an assertion that the reflection representation itself splits integrally.

The actual boundary \(D(J')\) joins the two real \(J'\) copies on their common separating cuff, so its integral \(H_1\) is the direct sum of the two indicated \(H_1(J')\) groups: the actual cuff is nullhomologous in each (it is the sole boundary of the oriented punctured torus), and the \(H_0\) map is injective. The actual injections into \(A\) identify these groups with the two copies of \(R\). Their true boundary map to the quotient just computed is precisely \((x,y)\mapsto(x+y,[y]_P)\). Its first coordinate lies in \(R\), and for any \(s\in R\) and any \(t\in A/P\) take \(y\in R\) with \([y]_P=t\) using the actual equality \(P+R=A\), and \(x=s-y\in R\). This proves the asserted image. Its kernel has \(x=-y\) and \(y\in P\cap R\), as indicated. In particular this intersection has index \(n^2\) in \(A\): the map \(A\to A/P\oplus A/R\) is onto because \(P+R=A\) (solve the two representatives by subtracting elements of the two sublattices), and its kernel is exactly \(P\cap R\). Its index in either sublattice is \(n\).

Since the true boundary and the actual connected \(U\) are connected, the pair sequence gives \(H_1(U,\partial U)=\operatorname{coker}i_*=A/R\). The above reflection formula changes no first coordinate, hence gives the identity on this relative quotient.

## 2. Other homology and the reflection eigengroups

The actual \(U\) is compact connected oriented with its single actual closed genus-two boundary. It has \(H_3(U)=0\) and \(\chi(U)=\chi(\partial U)/2=-1\) by the ordinary oriented double and Euler-characteristic formula. The computed \(H_1(U)=\mathbb Z^2\oplus\mathbb Z/n\) has free rank two; hence \(H_2(U)\) has rank zero. For orientable compact \(3\)-manifolds its integral \(H_2\) is free: by Poincaré–Lefschetz duality it is \(H^1(U,\partial U;\mathbb Z)\), free by the universal coefficient sequence and the integral \(H_0(U,\partial U)=0\). Thus \(H_2(U)=0\). The ordinary universal coefficient sequence with \(\mathbb F_2\), using the even actual \(n\), gives \(b_1=3\), \(b_2=1\), and the other stated Betti numbers. Modulo two the displayed map \(i_*\) has image of rank two, since \(R\subset A\) has Smith invariants \(1,n\) and therefore its image in \(A/2A\) has rank one, while the full second factor \(A/P\) also reduces to one dimension. Naturality of the coefficient map ensures this is the actual map on \(H_1(-;\mathbb F_2)\) (both spaces connected), not a separate arbitrary mod-two presentation. The actual reflection minus identity becomes \((s,t)\mapsto(0,[s]_P)\) mod two, surjecting onto its one-dimensional second factor.

Finally a fixed element satisfies \(2t=[s]_P\). Its projection to \(A\) is precisely the index-two free sublattice \(A_0=\{s:[s]_P\in2(A/P)\}\), with kernel the order-two subgroup of \(A/P\). Since \(A_0\) is free, this gives the stated integral fixed-group isomorphism. The negative eigengroup satisfies \(s=-s\), hence \(s=0\) by torsion-freeness of \(A\); every \((0,t)\) then satisfies it. In particular \(\ker(1+\iota_*)=0\oplus A/P\). The image of \(1-\iota_*\) is also that entire subgroup because \((1-\iota_*)(s,t)=(0,2t-[s]_P)\) and \(A\to A/P\) is onto.

For the optional fixed quotient choose a Smith basis of the actual lattice \(A\) with \([s]_P=s_1\bmod n\) (only within the marked coordinates of the first copy). Write \(n=2k\) with \(k\) odd. Any fixed element is uniquely \((s_1,s_2,t)=(2u,v,u+\epsilon k\bmod2k)\) for integers \(u,v\) and \(\epsilon\in\mathbb Z/2\). These are additive coordinates. The image \((1+\iota_*)(x_1,x_2,t)=(2x_1,2x_2,[x_1]_P)\) gives arbitrary \(u\), even \(v\), and zero \(\epsilon\). Thus the fixed-group quotient by this exact norm image is \((\mathbb Z/2)^2\). This is only the actual marked torsion and reflection data; it neither implies that \(U\) is a handlebody nor yields an original simply connected recognition conclusion. \(\square\)
