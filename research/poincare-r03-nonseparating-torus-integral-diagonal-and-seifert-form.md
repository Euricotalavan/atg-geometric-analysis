# The integral diagonal form at an actual nonseparating torus

Let \(N\) be a connected closed orientable \(3\)-manifold with \(H_1(N;\mathbb Z)=\mathbb Z\) and a specified genuine nonseparating embedded torus \(T\). Cut at that actual torus, obtaining the connected \(W\) with two named boundary tori. Identify both ports with the same original \(T\), not with unrelated meridian markings.

There is an exact integral diagonal form for the first homology of filling both ports along the **same slope on \(T\)**. Its discriminant is \(1-4d\) for a signed integral invariant \(d\). If \(d\in\{-1,0,1,2,3\}\), an actual common primitive slope gives an integral homology sphere. This conclusion is homological, not identification of any filled manifold with \(S^3\), and it does not force those values of \(d\). For an actual capped genus-one Seifert surface in zero surgery, \(d\) is the determinant of the genuine Seifert form.

## 1. Integral vertex and cut homology from the real graph

This first calculation applies as well to any genuine finite torus decomposition of \(N\) containing \(T\) and having unicyclic connected dual graph \(\mathcal G\), for instance the [actual refined JSJ graph](poincare-r03-genus-one-zero-surgery-unicyclic-jsj-and-vertex-quotients.md). The single-edge decomposition at \(T\) already suffices. All homology in the proof is integral unless indicated.

Collapsing vertex pieces and real edge collars induces the graph quotient on \(H_1\), which is an epimorphism to \(H_1(\mathcal G)=\mathbb Z\), and therefore an isomorphism. The actual Mayer–Vietoris sequence gives an epimorphism
\[
 D_{\mathcal G}:\bigoplus_e H_1(T_e)\ \twoheadrightarrow\
                          \bigoplus_v H_1(V_v).
\]
In this map each actual edge contributes the difference of its two true inclusion homomorphisms, including both occurrences of a physical loop edge. For a genuine compact orientable connected vertex \(V_v\) with \(b_v>0\) torus boundaries, \(\chi(V_v)=0\), and the relative fundamental class yields one boundary relation in \(H_2(\partial V_v)\cong\mathbb Z^{b_v}\). More explicitly \(H_3(V_v,\partial V_v)\cong\mathbb Z\) maps to the vector of all oriented boundaries, and exactness injects the quotient of that boundary lattice into \(H_2(V_v)\). Hence \(b_1(V_v)=1+b_2(V_v)\ge b_v\). Summing over all real boundary occurrences gives \(\sum_v b_1(V_v)\ge 2|E(\mathcal G)|\), the rank of the domain of \(D_{\mathcal G}\). Surjectivity forces equality and a rank-zero kernel in a free abelian group, so the kernel is zero. In particular every actual \(H_1(V_v)\) is torsion-free of rank \(b_v\). This includes parallel edges and real loops without suppressing their two peripheral occurrences.

The genuine \(T\)-edge lies on the sole cycle because \(T\) is nonseparating, so removing this edge leaves a tree. The homology of the actual cut-open \(W\) is the quotient by the images of the other edge summands (the tree has no \(H_1\) to contribute). Since \(D_{\mathcal G}\) is an isomorphism on the whole direct sum, \(H_1(W)\cong\mathbb Z^2\). The difference of the two genuine port maps
\[
 A,B:H_1(T)\longrightarrow H_1(W)
\]
is \(D=A-B\in\mathrm{GL}_2(\mathbb Z)\): it is exactly the remaining \(T\)-edge summand transported to the actual quotient. In the single-edge case this is just ordinary self-gluing Mayer–Vietoris with the same integral rank check on \(W\). No homology-quotient assertion assumes that these individual port maps inject.

## 2. Signed determinant and the unit classes

Orient \(T\), and use that same orientation for both port parametrizations. In the oriented \(\partial W\) the two copies occur with opposite signs. For an integral basis of \(H^1(W)\), the two cohomology classes extend over all of \(W\), so their cup product is zero when evaluated on the total boundary fundamental class, which maps to zero in \(H_2(W)\). Their evaluations on the two ports are \(\det A,\det B\) in the common torus orientation. It follows that \(\det A=\det B\), with no assumption about their ranks or signs. Set \(L=D^{-1}B\), an actual integral matrix endomorphism of the marked torus lattice. Since \(D^{-1}A=L+I\), equality of the two determinants gives
\[
        \operatorname{tr}L=-1,\qquad d=\det L .
\]
Changing either chosen lattice basis changes no absolute filling determinant.

For an integral primitive slope \(v\), filling the actual two ports along that same slope kills \(Av\) and \(Bv\) in the true \(\mathbb Z^2\). The signed homology determinant is therefore, up to orientation,
\[
 \det(Av,Bv)=\det(D)\det(v,Lv),\qquad
 q(v)=\det(v,Lv),\qquad \operatorname{disc}(q)=1-4d .
\]
Here a zero determinant means positive first Betti number, and a nonzero determinant gives first homology of order \(|q(v)|\). This uses only actual solid-torus filling relations. There is an integral homology sphere exactly when \(|q(v)|=1\).

For \(d=0\), Cayley–Hamilton gives \(L^2=-L\). The integral projectors \(I+L\) and \(-L\) split the torus lattice into two rank-one summands, on which \(L\) acts by \(0,-1\). The sum \(v\) of their two integral generators is primitive, and \(|\det(v,Lv)|=1\). For \(d\in\{-1,1,2,3\}\) the discriminant is \(5,-3,-7,-11\), respectively, and there is no rational isotropic vector. Choose a minimum nonzero absolute value \(a\) of \(q\) on the integral lattice; a minimizing vector is primitive by homogeneity. In a basis beginning with it, change the overall sign if needed and shear the second basis vector so that the form is \(a x^2+bxy+c y^2\) with \(a>0,\ |b|\le a,\ |c|\ge a\). In the definite cases, \(4ac-b^2\ge3a^2\) and the absolute discriminant is at most \(11\), so \(a=1\). In the indefinite discriminant-five case \(c<0\) (otherwise the discriminant would be negative), and \(5=b^2+4a|c|\ge4a^2\), again \(a=1\). The slope can be realized on the actual \(T\). There is no corresponding universal unit conclusion outside these values; the [genuine one-cable control](poincare-r03-unicyclic-one-cable-zero-surgery-has-no-unit-diagonal-filling-control.md) has \(d=6\) and minimum two. Even at a unit, the conclusion here is only integral homology, not a noncircular recognition of the filled manifold.

## 3. The exact genus-one Seifert framing interpretation

Suppose additionally that \(N\) is the actual zero surgery along a knot \(t\) in an integral homology sphere \(M\), and \(T=\widehat Q\) is the genuine cap of a once-holed-torus Seifert surface \(Q\). First cut the true knot exterior along the actual \(Q\), keeping the joining cuff annulus. This is the exterior \(E\) of a product neighborhood \(Q\times I\) in \(M\), up to literal collar trimming at \(t\). The single true cap disc in the zero-filling torus cuts that torus into \(D^2\times I\), whose lateral annulus attaches along the real joining cuff of \(E\). Thus \(W\) is \(E\) with this genuine \(2\)-handle attached. Its attaching circle is homotopic in the joining annulus to the boundary of either true push-off of \(Q\), so it is zero in \(H_1(E)\); the true addition preserves \(H_1\). The two port maps from \(H_1(\widehat Q)\cong H_1(Q)\) are therefore the genuine two push-off maps into \(H_1(E)\).

The pairing \(H_1(E)\to\operatorname{Hom}(H_1(Q),\mathbb Z)\) given by actual linking is an integral isomorphism. Indeed Mayer–Vietoris for \(M=E\cup (Q\times I)\) identifies \(H_1(\partial(Q\times I))\) with \(H_1(E)\oplus H_1(Q\times I)\), since the original \(M\) is an integral homology sphere. The kernel of the map to the product has basis the two differences \(a_i^+-a_i^-\) from a basis of the real \(H_1(Q)\). Their linking with the basis of \(Q\) is its integral intersection matrix up to overall sign, by using the true spanning product annulus \(a_i\times I\) as the difference chain. This matrix is unimodular. Thus it identifies the two port matrices with the actual Seifert matrix and its transpose, in the convention \(A_{ij}=\operatorname{lk}(a_j^+,a_i)\), \(B_{ij}=\operatorname{lk}(a_j^-,a_i)\). The transpose equality uses symmetry of linking and the genuine collar pushing one curve negative or the other positive. In this basis \(A-B\) is the signed integral symplectic matrix. In particular \(d=\det B\) is the determinant of the actual Seifert form.

For a true embedded representative \(c\subset\operatorname{int}Q\) of a primitive vector \(v\) (one can arrange the capped representative off its real disc spot), the signed form \(\det(Dv,Bv)\) agrees up to overall sign with \(v^TBv\), since \(Dv\) is the standard symplectic rotation of \(v\) up to sign. This is the actual surface framing \(\operatorname{lk}(c,c^+)\); the two self-linkings agree because the difference form is skew. Thus the diagonal unit test is exactly the unit surface-framing test in this genus-one physical surgery chart. It does not say the double filling is standard or that the original knot is fibred; the [actual torus-bundle double surgery](poincare-r03-genus-one-cuff-torus-bundle-double-surgery-recognition.md) needs the genuine product after cutting \(T\) for topological recognition.

## 4. A standard fixed-surface example with no unit diagonal

This failure of a unit form does not need an unrecognized original homology sphere. In the three-strand pretzel convention of [Balm–Friedl–Kalfagianni–Powell, *Cosmetic crossings and Seifert matrices*, printed pp. 249, 251–252](https://users.math.msu.edu/users/kalfagia/BFKPgenus.pdf#page=15), the odd pretzel \(P(p,q,r)\) has a genuine genus-one Seifert surface in standard \(S^3\) with matrix
\[
        \frac12
        \begin{pmatrix}p+q&q+1\\q-1&q+r\end{pmatrix}.
\]
Take \(P(3,1,3)\), which is nontrivial (the actual knot determinant is \(15\)). For this named surface the matrix is \(\begin{pmatrix}2&1\\0&2\end{pmatrix}\), so every actual common slope of its capped zero-surgery torus has determinant absolute value \(2x^2+xy+2y^2\ge2\) for nonzero integral \((x,y)\). Indeed \(2x^2+xy+2y^2\ge\frac32(x^2+y^2)\), and for \(x^2+y^2=1\) the value is two. In this example the original manifold is already standard and its genuine zero-filling core normally generates the filled group, since adding the original actual meridian to its longitude relation is a quotient of the original trivial group. This is an obstruction to a **fixed-surface** diagonal-unit rule, not an identification with either of the separate cable models and not a statement about all Seifert surfaces for this knot.


## 5. Equivalent exact integral companion test

The normalized integral \(L=(A-B)^{-1}B\) admits a unit diagonal slope if and only if it is \(\mathrm{GL}_2(\mathbb Z)\)-conjugate to the companion matrix
\[
                      \begin{pmatrix}0&-d\\1&-1\end{pmatrix},
                      \qquad d=\det L .
\]
Indeed \(|\det(v,Lv)|=1\) says precisely that the ordered pair \((v,Lv)\) is an integral basis of the actual torus lattice. In that basis the first column of \(L\) is \((0,1)^T\) and Cayley–Hamilton \(L^2+L+dI=0\) gives the second column \((-d,-1)^T\). Conversely the first basis vector of the displayed companion matrix has unit signed determinant with its image, and an integral conjugation returns it to a genuine primitive slope on the marked torus. This characterizes the homological unit, not topological standardness of the double filling.


## 6. The same named standard pretzel has no unit slope on any genus-one Seifert surface

The fixed-surface obstruction of §4 for the genuine \(P(3,1,3)\subset S^3\) is independent of the choice of genus-one Seifert surface, by a stronger invariant than the determinant alone. This paragraph does not identify that pretzel with the separate two-cable construction.

For any actual Seifert matrix \(V\) of the named knot, the symmetric \(S=V+V^T\) presents the negative of the linking form of its oriented double branched cover: the group is \(\operatorname{coker}S\) and the presentation pairing is \(S^{-1}\) modulo \(\mathbb Z\). See [Gilmer–Livingston, *The nonorientable 4-genus of knots*, §6 and Appendix A](https://arxiv.org/pdf/1005.5473#page=10), which state the symmetrized Seifert presentation and its inverse-matrix convention. In particular the covering manifold and this linking isometry class are the same for all actual surfaces of this one knot. From the real matrix of §4,
\[
 S_0=\begin{pmatrix}4&1\\1&4\end{pmatrix},\qquad
 S_0^{-1}=\frac1{15}\begin{pmatrix}4&-1\\-1&4\end{pmatrix}.
\]
The second coordinate class generates the actual cyclic group of order \(15\): the denominator of the first coordinate of \(S_0^{-1}e_2\) is exactly \(15\). Its self-pairing in the presented form is \(4/15\).

Suppose some genuine genus-one Seifert surface of this same knot has a primitive unit-framing slope. Complete that primitive class to an integral basis, so its actual symmetrized matrix \(S'\) has first entry \(2\epsilon\), with \(\epsilon=\pm1\). The diagonal entries of any symmetrized matrix are even, and the off-diagonal entry is odd because \(V-V^T\) is the unimodular genus-one intersection matrix. The linking presentation gives \(|\det S'|=15\), and even diagonals with odd off-diagonal give \(\det S'\equiv-1\pmod4\), so its signed determinant is \(+15\). Shear the second basis vector by an integer multiple of the first to make the off-diagonal entry \(1\) (its original odd value changes by multiples of \(2\epsilon\)). The determinant then forces
\[
 S'=\begin{pmatrix}2\epsilon&1\\1&8\epsilon\end{pmatrix}.
\]
Again the second coordinate class is a generator, now with presented self-pairing \(2\epsilon/15\). Two generators of a cyclic group differ by a unit, so isometry of the same actual linking form would require that the ratio \(4/(2\epsilon)=\pm2\) is a square of a unit modulo \(15\). The unit squares modulo \(15\) are exactly \(1,4\); neither \(2\) nor \(-2\equiv13\) occurs. This contradiction excludes every unit-framing primitive class on **every genuine genus-one Seifert surface of this named knot**. By §3 this excludes a unit diagonal homology determinant for each of their genuine capped zero-surgery tori. It asserts neither an obstruction for arbitrary knots nor any identification of the JSJ graph of this particular pretzel's zero surgery.
