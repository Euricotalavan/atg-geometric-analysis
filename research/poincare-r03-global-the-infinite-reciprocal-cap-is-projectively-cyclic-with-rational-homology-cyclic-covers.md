# The infinite reciprocal cap is projectively cyclic and all its cyclic covers are rational homology spheres

Keep the genuine genus-three four-rim winding-one reciprocal chart with original \(\pi_1(E(\mu))=1\) and both actual cap groups noncyclic. The [finite-side theorem](poincare-r03-global-two-noncyclic-reciprocal-caps-have-exactly-one-finite-side.md), §§1–2, names the actual finite and infinite caps \(Y_F,Y_I\), gives the finite cap a projectively irreducible representation, and excludes projectively irreducible \(\mathrm{PSL}_2(\mathbb C)\) representations of \(Y_I\). In fact **every** representation of this actual \(Y_I\) into \(\mathrm{PSL}_2(\mathbb C)\) has cyclic image. The actual connected cover corresponding to the kernel of abelianization, and every connected finite cyclic cover of \(Y_I\), is a rational homology sphere.

## 1. An exact triangular four-span obstruction

Suppose a representation of the infinite cap is reducible and nonabelian. Put its shared fixed line first, so its two images are projectively upper triangular. At least one of the two actual letters has distinct diagonal eigenvalues in a determinant-one lift: if both have repeated eigenvalues, both projective matrices act as translations in the same affine line and commute. Cyclically start the genuine meridian word so that this letter is the first infinite-side span. This only exchanges the paired orderings, using \(A B A' B'=1\) up to cyclic permutation in the [actual marked meridian quotient](poincare-r03-global-the-actual-four-span-meridian-excludes-two-projectively-irreducible-cap-groups.md), §2. Conjugate the infinite-side pair in its upper triangular coordinates so the lifts of its two image letters are
\[
 B=\begin{pmatrix}\lambda&0\\0&\lambda^{-1}\end{pmatrix},\qquad
 B'=\begin{pmatrix}\xi&b\\0&\xi^{-1}\end{pmatrix},
 \qquad \lambda\ne\lambda^{-1},\quad b\ne0.
\]
Diagonalizing the first preserves the chosen first line. The nonzero \(b\) is necessary because these two elements generate the nonabelian image. Choose any individual determinant-one lifts \(A,A'\) of the two actual finite-side letters in its projectively irreducible representation. Neither choice of the two signs changes irreducibility. No lift of either whole cap representation is assumed.

Let \(v\ne0\) be an eigenvector of \(A+\lambda^{-1}\xi A'\) with eigenvalue \(\eta\). The vector \(A'v\) is not collinear with \(v\), since otherwise both \(A,A'\) preserve that line. Take as second basis vector a suitable nonzero multiple of \(A'v-sv\), where
\[
 s=\frac{\operatorname{tr}A-\eta}{\xi(\lambda-\lambda^{-1})}.
\]
Thus we can make the basis determinant one, and \(A'v\) has first coefficient \(s\) therein. Let \(C\) have diagonal \(\lambda,\lambda^{-1}\) in this basis. By the eigenvector equation and \(A^{-1}=(\operatorname{tr}A)I-A\), the first coefficient of \(A^{-1}v\) is \(\operatorname{tr}A-\eta+\lambda^{-1}\xi s=\lambda\xi s\), and its second coefficient is \(\lambda^{-1}\xi\) times that of \(A'v\). Hence \(A^{-1}v=\xi CA'v\). The matrix \(D=(A')^{-1}C^{-1}A^{-1}\) consequently has the upper triangular form
\[
 D=\begin{pmatrix}\xi&d\\0&\xi^{-1}\end{pmatrix}
\]
in the same basis, and \(ACA'D=I\) holds exactly.

If \(d\ne0\), a determinant-one diagonal conjugation in the displayed coordinates, which fixes \(B\), changes \(b\) into \(d\) by a nonzero complex square. Thus \(C,D\) give a projective conjugate of the entire given infinite-side representation on its named generators. If \(d=0\), they instead give a conjugate of its diagonal projection. This latter representation is genuine on the full cap group: the diagonal projection of the upper triangular subgroup of \(\mathrm{PSL}_2(\mathbb C)\) is a homomorphism, independent of all chosen lift signs. In both cases the finite-side representation is unchanged up to one conjugation, so its nontrivial image survives. The two representations together kill the true four-span relation in the free product of the two actual cap groups. But this marked quotient is trivial because killing both the core slope and the actual old meridian is a quotient of the original trivial group. This contradiction excludes the reducible nonabelian case.

The preceding finite-side theorem already excludes the irreducible case. All remaining projective representations factor through the actual finite cyclic abelianization of \(\pi_1(Y_I)\) and hence have cyclic image. This argument does not assert that \(Y_I\) itself has cyclic group.

## 2. The actual maximal cyclic cover has no first rational homology

Write \(G=\pi_1(Y_I)\), \(K=[G,G]\), and \(G/K=C_p\) with \(p=|H_1(Y_I;\mathbb Z)|\). For \(p=1\) the cover in question is the cap itself and the result follows from its first homology. Otherwise choose \(t\in G\) lifting a cyclic generator; conjugation by \(t\) on \(H_1(K;\mathbb C)\) has order dividing \(p\) because \(t^p\in K\) acts there by an inner conjugation. It suffices to exclude a nonzero eigenfunctional \(\psi:K\to(\mathbb C,+)\) with \(\psi(tkt^{-1})=\zeta\psi(k)\) and \(\zeta^p=1\), since the finite-dimensional dual of this homology decomposes into such eigenspaces.

For \(\zeta=1\), the formula \(kt^j\mapsto \psi(k)+j\psi(t^p)/p\), \(0\le j<p\), extends the functional to a homomorphism on \(G\): on multiplying normal forms the possible extra factor \(t^p\) contributes exactly the subtracted \(p\) units in the exponent. This contradicts finite abelianization. For \(\zeta\ne1\), one has \(\psi(t^p)=0\) since \(t\) fixes \(t^p\). Now
\[
 \rho(kt^j)(z)=\zeta^j z+\psi(k),\qquad 0\le j<p,
\]
is a homomorphism from \(G\) to the affine subgroup of \(\mathrm{PSL}_2(\mathbb C)\): upon multiplying, the second \(K\)-term is conjugated by \(t^j\), and the carry \(t^p\) has zero translation and trivial multiplier. A nonzero translation from \(K\) does not commute with \(z\mapsto\zeta z\), contradicting §1. Thus \(H_1(K;\mathbb Q)=0\). The cover is closed and orientable, so rational duality gives the rational homology of a sphere. Every finite cyclic quotient of \(G\) factors through \(G/K\); the corresponding actual connected cyclic cover is covered by this maximal cyclic cover. Transfer over \(\mathbb Q\) gives the same first homology vanishing there. No assertion about arbitrary solvable covers or about recognition of the original closed manifold follows.
