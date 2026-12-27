# Every actual fibred genus-four negative dihedral-axis parent has an exact four-row cube monodromy register and bounded vertical inertia

**R621 — no lower symmetry assumption or supplied invariant slope divisibility.** Keep the actual hyperbolic negative dihedral-axis parent over the hypothetical nonstandard irreducible simply connected source. Suppose its actual upper and lower cyclic-threefold exteriors fibre with their common genus exactly four. Choose the compatible primitive circle character; let \(A\) be the genuine lower integral homological monodromy and \(B=A^3\) the actual upper one. Define
\[
 g_1(t)=t^4-t^3-t^2-t+1,\quad f_1(t)=t^4-7t^3+11t^2-7t+1,\qquad
 g_2(t)=f_2(t)=\Phi_{10}(t).
\]
The exact necessary polynomial alternatives are the following four rows (the degree-eight quotient in the third column is an ordinary polynomial):
\[
 \begin{array}{c|c|c|c}
 i&\det(tI-B)&\det(tI-A)&|T_{\rm f}|\ \text{must belong to}\\ \hline
 1& f_1(t)^2& g_1(t)^2\quad\text{or}\quad f_1(t^3)/g_1(t)&\{1,3\}\\
 2& f_2(t)^2& g_2(t)^2\quad\text{or}\quad f_2(t^3)/g_2(t)&\{1,3,5,15\}.
 \end{array}
\]
In each row the actual \(A\) and \(B\) are semisimple, and the actual rational centralizer of \(B\) is \({\rm M}_2(K_i)\), where \(K_i=\mathbb Q[t]/(g_i)\). The ordinary degree-eight alternatives are irreducible over \(\mathbb Q\); explicitly they are
\[
 t^8+t^7+2t^6-3t^5-t^4-3t^3+2t^2+t+1,\qquad
 \Phi_{30}(t)=t^8+t^7-t^5-t^4-t^3+t+1 .
\]
If additionally \(3\mid q_0\) in the actual negative fixed-index marking, only the square lower alternatives can remain by [the independent actual lower pairing in that row](poincare-r03-the-actual-fibred-genus-four-negative-parent-in-the-branched-fixed-index-row-has-two-exact-lower-monodromy-polynomials-and-bounded-vertical-inertia.md). We claim no actual realization of any polynomial, no finite-order classification of all monodromies as surface mapping classes, and no recognition of an arbitrary source.

## 1. Use the upper paired module and eliminate every reducible upper square root

The [actual common fibre theorem](poincare-r03-the-actual-cyclic-threefold-dihedral-axis-exteriors-fibre-together-with-equal-fibre-genus-at-least-two.md) gives the actual time-three pullback on the common once-bordered genus-four fibre, so \(A,B\) have size eight, are integral symplectic, and both actual exterior homologies are infinite cyclic. Their ordinary Wang sequences give
\[
                  |\det(I-A)|=|\det(I-B)|=1.
\]
The [actual negative paired Alexander theorem](poincare-r03-an-actual-negative-dihedral-axis-parent-has-paired-rational-alexander-elementary-divisors-and-a-square-polynomial.md) applies to this upper exterior in the actual invariant reciprocal IHS \(W_{q_0}\), independently of the divisibility of \(q_0\). Thus \(\det(tI-B)=f(t)^2\) for a monic integral quartic \(f\), and every individual upper rational elementary divisor occurs in equal pairs. Reciprocity of the genuine symplectic characteristic polynomial and \(f(1)=\pm1\) force \(f\) to be monic reciprocal with constant coefficient one. In particular it has no linear factor over \(\mathbb Q\): its only possible rational roots are \(\pm1\), excluded by \(f(1)=\pm1\) and \(f(-1)\equiv f(1)\pmod2\).

If \(f\) were reducible, its factors would be monic integral irreducible quadratics \(q\) with constant coefficient \(\pm1\) and \(q(1)=\pm1\). For positive constant coefficient, these are precisely \(t^2-t+1=\Phi_6\) and \(t^2-3t+1\). For negative constant they are precisely \(t^2+t-1,t^2-t-1\); reciprocity requires these last two to occur together, since they are each other's monic reciprocal and neither is self-reciprocal. We now exclude all these quadratic factors, including repeated ones.

If \(\beta\) is a root of \(\Phi_6\), any \(\alpha\) with \(\alpha^3=\beta\) is a primitive eighteenth root of unity. Thus \([\mathbb Q(\alpha):\mathbb Q]=6\). For each of the other three possible quadratics put \(\varphi=(1+\sqrt5)/2\). Their roots in the real quadratic field \(F=\mathbb Q(\sqrt5)\) are among \(\pm\varphi,\pm\varphi^{-1},\varphi^2,\varphi^{-2}\) (with the signs assigned by the particular quadratic). No such \(\beta\) is a cube in \(F\). Indeed a putative real cubic root in \(F\), after taking an inverse or a negative if necessary, is a real algebraic unit \(u\) strictly between \(1\) and \(\varphi\): the powers would be \(u=\varphi^{1/3}\) or \(\varphi^{2/3}\). It is an algebraic integer, and so is its inverse, since its cube is an algebraic unit. If rational it is \(\pm1\), impossible. In the real quadratic field its norm must be \(+1\) or \(-1\), so its integral trace is \(u+1/u\) or \(u-1/u\), respectively; the former lies strictly between \(2\) and \(\sqrt5<3\), and the latter strictly between \(0\) and \(1\), both impossible. Thus \(X^3-\beta\) is irreducible over \(F\) (a reducible cubic has a linear factor). Any \(\alpha\) with cube \(\beta\) contains \(F=\mathbb Q(\beta)\) in its rational field, so again \([\mathbb Q(\alpha):\mathbb Q]=6\).

For any such quadratic \(q\), the genuine rational primary subspace of \(B\) is preserved by \(A\), since \(A\) commutes with its cube \(B\). Its rational dimension is \(4\) or \(8\), according as \(q\) occurs once or twice in \(f\). Every eigenvalue of the restriction of \(A\) on this actual subspace has cube a root of \(q\); its rational minimal polynomial therefore has degree six by the preceding calculation. Its characteristic polynomial is a product of such degree-six irreducibles with multiplicities, so the subspace dimension would be divisible by six. Neither possibility is divisible by six. This contradiction proves that the genuine upper square root \(f\) is irreducible of degree four.

By the actual elementary-divisor pairing there cannot be just a single elementary divisor \(f^2\) of \(B\). Its actual rational primary space is therefore \(K\oplus K\), \(K=\mathbb Q(\beta)\) for a root \(\beta\) of \(f\), with the actual \(B\)-action given by multiplication by \(\beta\). In particular \(B\) is semisimple and its rational centralizer is exactly \({\rm End}_K(K^2)={\rm M}_2(K)\). This genuinely identifies the algebra in which the actual \(A\) acts and satisfies \(A^3=\beta I\).

## 2. Produce a reciprocal quartic cube root in the genuine field

The polynomial \(X^3-\beta\) must have a root \(\gamma\in K\). Otherwise it is an irreducible cubic over the actual degree-four \(K\), impossible for a \(K\)-linear action on \(K^2\); equivalently a lower eigenvalue of cube \(\beta\) would have degree twelve over \(\mathbb Q\), larger than its actual rational dimension. Since \(f\) is monic reciprocal irreducible, the relation \(\theta(\beta)=\beta^{-1}\) defines a field automorphism of \(K\) of order two. We can choose the cube root \(\gamma\) to satisfy \(\theta(\gamma)=\gamma^{-1}\), as follows. Their cubes agree, so \(\theta(\gamma)=\zeta^j\gamma^{-1}\), where \(\zeta^3=1\) in \(K\). If \(K\) does not contain a primitive third root this is already the desired identity. If it does, and \(\theta\) fixes \(\zeta\), replacement by \(\zeta^k\gamma\) changes the discrepancy exponent from \(j\) to \(j+2k\), which can be made zero modulo three. If \(\theta\) inverts \(\zeta\), applying \(\theta^2\) to \(\gamma\) instead yields \(\gamma=\zeta^{-2j}\gamma\), so the original \(j\) is already zero. Thus this reciprocal cube root always exists.

The root \(\gamma\) generates \(K\) since \(\beta=\gamma^3\) does. It and its inverse are algebraic integers because \(\beta\) and its inverse are; hence \(\gamma\) is an algebraic unit. Also \(1-\beta\) is an algebraic unit by the genuine \(f(1)=\pm1\). The identity \(1-\beta=(1-\gamma)(1+\gamma+\gamma^2)\) in the ring of integers of \(K\) implies that each of those two factors is an algebraic unit. Let \(g(t)\) be the genuine monic minimal polynomial of \(\gamma\). It is irreducible integral of degree four, reciprocal up to its constant sign by the actual involution \(\theta\); its nonzero value at one forces the positive sign, so \(g=t^4+a t^3+b t^2+a t+1\). The unit \(1-\gamma\) gives \(g(1)=2+2a+b=\pm1\), while the unit \(1+\gamma+\gamma^2\) gives
\[
      |{\rm N}_{K/\mathbb Q}(1+\gamma+\gamma^2)|
        =|g(\zeta_3)g(\zeta_3^{-1})|
        =(b-a-1)^2=1.
\]
Thus \(b=a\) or \(b=a+2\). In the first row \(2+3a=\pm1\) gives \(a=b=-1\), and in the second \(4+3a=\pm1\) gives \(a=-1,b=1\). This is precisely \(g_1\) or \(g_2\).

For \(g_1\) the field has two real embeddings and two nonreal ones: write \(y=\gamma+\gamma^{-1}\), obtaining \(y^2-y-3=0\); one solution is \(>2\), the other lies in \((-2,2)\). In particular \(K\) cannot contain \(\zeta_3\). For \(g_2=\Phi_{10}\), \(K=\mathbb Q(\zeta_5)\) and it cannot contain \(\zeta_3\) since adjoining it yields degree \(\varphi(15)=8>4\). In both cases the auxiliary possibility of a primitive third root used in choosing the reciprocal cube root has thus been excluded by the resulting actual quartic.

To recover the upper minimal polynomial \(f\), in the first row \(\beta=\gamma^3\) has \(\beta+\beta^{-1}=y^3-3y=y+3\). Its two values have sum \(7\) and product \(9\); the resulting reciprocal quartic is \(f_1=t^4-7t^3+11t^2-7t+1\). This is the minimal polynomial because the genuine \(\beta\) already has degree four. In the second row cubing a primitive tenth root permutes its conjugates, giving \(f_2=\Phi_{10}\).

## 3. Both genuine lower possibilities and actual vertical inertia restriction

On the actual \(K^2\) upper primary module, \(A\) is \(K\)-linear and satisfies
\[
       A^3=\beta I,\qquad X^3-\beta=(X-\gamma)(X^2+\gamma X+\gamma^2).
\]
The quadratic is irreducible over \(K\) because \(\zeta_3\notin K\), and both factors are separable and relatively prime. The genuine \(K\)-space has dimension two, so it is either a direct sum of two copies of the linear module (then \(A=\gamma I\)), or one copy of the irreducible quadratic. It cannot contain both types because their dimensions sum to three. This proves semisimplicity and the actual lower rational characteristic polynomial is \(g(t)^2\) or \(\prod_\tau(t^2+\tau(\gamma)t+\tau(\gamma)^2)=f(t^3)/g(t)\), where \(\tau\) ranges over the four embeddings of \(K\). In the latter case an eigenvalue \(\alpha=\gamma\zeta_3\) has \(\mathbb Q(\alpha)\) containing \(K=\mathbb Q(\alpha^3)\) and \(\zeta_3=\alpha/\gamma\). Its degree is eight, so the resulting degree-eight polynomial is irreducible. Ordinary exact polynomial multiplication gives the two explicit expansions in the statement. This argument permits the genuinely non-paired lower polynomial when there is no descended lower negative symmetry; it does not infer a paired lower Alexander module merely from the cube.

Finally, the actual negative-parent \(T_{\rm f}\) is odd cyclic and if nontrivial fixes an actual exterior geodesic pointwise, by [the actual negative full inertia theorem](poincare-r03-in-the-actual-negative-axis-parent-the-full-odd-translation-inertia-and-all-reciprocal-quotient-homologies-are-exactly-marked.md). By [the fixed-point centralizer theorem](poincare-r03-every-actual-odd-translation-fixing-a-point-in-a-fibred-dihedral-axis-parent-forces-cyclotomic-torsion-in-its-monodromy-centralizer.md), each of its order-\(p^e\) elements for odd prime \(p\) gives an order-\(p^e\) matrix in the actual upper integral centralizer. In \({\rm M}_2(K)\) it acts \(K\)-linearly on \(K^2\), so some eigenvalue is a primitive \(p^e\)-th root (orders are prime powers and the matrix has exact order \(p^e\)). Hence \([K(\zeta_{p^e}):K]\le2\). For \(K_1\), the above mixed signature implies it is not Galois, and its one quadratic subfield \(\mathbb Q(\sqrt{13})\) coming from \(y=(1+\sqrt{13})/2\) is unique (two distinct quadratic subfields would make the quartic field biquadratic Galois). Its intersection with the abelian cyclotomic field is Galois over \(\mathbb Q\), of degree at most two, so the cyclotomic extension degree is at least \(\varphi(p^e)/2\). This excludes \(p\ge7\) and all \(e\ge2\). For \(p=5,e=1\) the unique quadratic subfield of \(\mathbb Q(\zeta_5)\) is \(\mathbb Q(\sqrt5)\), not \(\mathbb Q(\sqrt{13})\), so the intersection is trivial and the degree is four, impossible. Only \(p=3,e=1\) can remain. For \(K_2=\mathbb Q(\zeta_5)\), coprime conductors give extension degree \(\varphi(p^e)\) for \(p\ne5\), and degree \(5^{e-1}\) for \(p=5\). Thus only \(p=3,5\), both at exponent one, can remain. Cyclicity and odd order of the real vertical group give exactly the stated necessary order rosters. \(\square\)
