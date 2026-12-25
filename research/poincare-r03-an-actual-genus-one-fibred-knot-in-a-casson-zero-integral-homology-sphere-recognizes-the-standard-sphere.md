# An actual genus-one fibred knot in a Casson-zero integral homology sphere recognizes the standard sphere

Let \(Y\) be an oriented integral homology three-sphere and let \(K\subset Y\) be a genuine genus-one fibred knot: its actual compact exterior \(E\) fibres over the circle with a once-punctured torus fibre. If the ordinary Casson invariant \(\lambda(Y)\) is zero, then the actual oriented \(Y\) is homeomorphic to the standard sphere, and its actual marked pair is a trefoil (of one chirality) or the figure-eight knot in the sphere. No instanton rank, fundamental group, or closed recognition hypothesis is needed. The existence of the actual fibration is essential.

## 1. The actual exterior is one of two known punctured-torus bundles

Let \(A\in SL_2(\mathbb Z)\) be the action of the actual monodromy on the integral homology of the oriented page. The mapping-torus homology sequence gives \(H_1(E;\mathbb Z)\cong\mathbb Z\oplus\operatorname{coker}(A-I)\), where the free degree-one column is the actual bundle direction. Since \(K\) is in an integral homology sphere, \(H_1(E;\mathbb Z)=\mathbb Z\), so
\[
  \lvert\det(A-I)\rvert=\lvert 2-\operatorname{tr}A\rvert=1,\qquad
  \operatorname{tr}A\in\{1,3\}.
\]

For each trace there is one \(GL_2(\mathbb Z)\)-conjugacy class. Here is an integral proof. Set \(a=\operatorname{tr}A\), and let \(x\) be a root of \(x^2-ax+1\). The lattice \(\mathbb Z^2\), with \(x\) acting by \(A\), is a torsion-free rank-one module over \(R_a=\mathbb Z[x]\): over \(\mathbb Q\) the polynomial is irreducible, and this two-dimensional vector space becomes a one-dimensional vector space over \(\mathbb Q(x)\). For trace one, \(R_a\) has norm \(N(u+vx)=u^2+uv+v^2\). For trace three, put \(\omega=x-1\); \(R_a=\mathbb Z[\omega]\), \(\omega^2-\omega-1=0\), and \(N(u+v\omega)=u^2+uv-v^2\). In either basis, rounding the two rational coefficients separately makes the absolute norm of the remainder at most \(3/4\). This proves Euclidean division by multiplicativity of the norm in the field. Thus each \(R_a\) is a PID, and the actual lattice is a free rank-one \(R_a\)-module. In a generator and its \(x\)-multiple, the matrix of multiplication by \(x\) is the same integral companion matrix for all \(A\) of that trace.

By [Culler–Jaco–Rubinstein, Facts 1.2.2–1.2.3 and §1.3, printed pp. 387–388](https://marc-culler.info/static/home/papers/TorusBundles.pdf#page=3), this conjugacy gives a genuine unmarked homeomorphism of compact mapping tori. Their [Table 2 and Remarks (b),(f), printed p. 413](https://marc-culler.info/static/home/papers/TorusBundles.pdf#page=29) identify the trace-one and trace-three bundles with the actual trefoil and figure-eight exteriors in the known sphere, respectively. If the homeomorphism reverses orientation, use the corresponding mirrored knot exterior in the oppositely oriented sphere. This identification has not set the actual original meridian.

## 2. The actual Casson invariant pins the unknown filling slope

Use the genuine known-sphere meridian and preferred longitude \((\mu_0,\lambda_0)\) on the identified exterior. The given actual \(Y\) is a filling of this exterior. Its true slope must be \(\mu_0+j\lambda_0\) as an unoriented slope, for an integer \(j\), since the actual integral first homology of the recipient is zero. The symmetrically normalized polynomial of the known core, also read from \(A\), is
\[
 \frac{\det(tI-A)}{t\det(I-A)}
  =\begin{cases}t+t^{-1}-1,&\operatorname{tr}A=1,\\
                 3-t-t^{-1},&\operatorname{tr}A=3.
    \end{cases}
\]
Consequently \(D=\Delta''(1)/2\) is \(+1\) or \(-1\), respectively. For \(j\ne0\) the actual slope is the genuine reciprocal surgery \(1/j\) on this known knot in the known sphere, and [Lescop, Lemma 13.1, physical p. 50](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=50) gives its ordinary Casson invariant \(jD\) (in the transported orientation). This is nonzero. Therefore the actual original meridian is \(\mu_0\): the actual filling is the sphere cap and the actual filling core is the named known knot. No unknown manifold with trivial or finite group has been recognized from its group.
