# Exact finite-characteristic search for a supplied two-generator perfect presentation

**R553 — portable algebra only; no assertion that an arbitrary presentation occurs as a marked 3-manifold quotient.** Let the supplied finitely presented group be

\[
G=\langle x,y\mid R_1(x,y),\ldots,R_m(x,y)\rangle ,
\qquad G_{\rm ab}=0.
\]

There is a terminating exact algorithm to decide whether there exists a nontrivial homomorphism \(G\to \operatorname{PGL}_2(\mathbb C)\). If the answer is negative, the algorithm returns a finite list of primes, which is **exactly** the set of characteristics in which \(G\) has a nontrivial projective two-dimensional representation over an algebraically closed field; in each listed prime it returns explicit determinant-one matrices over a specified finite extension of the prime field, satisfying the actual supplied relators projectively. In every excluded characteristic there is an integer or finite-field ideal certificate. This is not a decision about arbitrary finite quotients, faithfulness, or finiteness of \(G\).

## 1. A polynomial test which includes the actual projective signs

For any field \(K\), use formal matrices \(X,Y\) of independent entries and impose \(\det X=\det Y=1\). Inside each word \(R_i(X,Y)\) use the two-by-two adjugate formulas to read negative letters. These are polynomial formulas over \(\mathbb Z\), and are the actual inverses on the determinant-one equations. Introduce one variable \(\epsilon_i\) for each relator and impose all four entries of

\[
R_i(X,Y)-\epsilon_i I=0,\qquad \epsilon_i^2-1=0 .
\]

No common choice of signs is imposed; a projective representation need not lift as a **group homomorphism** to \(\operatorname{SL}_2\). This encoding instead lifts only the two generators. In characteristic two the scalar equation forces \(\epsilon_i=1\), which is exactly the projective kernel there.

Let \(\operatorname{vec}(M)\) record the four matrix entries in any fixed order. Add a variable \(z\) and the equation

\[
z D-1=0,\qquad
D=\det\big[\operatorname{vec}(I)\ \operatorname{vec}(X)\
                 \operatorname{vec}(Y)\ \operatorname{vec}(XY)\big].
\]

Write \(\mathcal F\subset \mathbb Z[\mathbf t]\) for this exact finite equation list and \(I_K=(\mathcal F)\subset K[\mathbf t]\) for the generated ideal. Everything is finite, over the actual supplied words, and works in characteristic two.

**Claim.** For every algebraically closed field \(K\), \(I_K\) is proper if and only if a nontrivial projective representation exists.

First, every projective representation over algebraically closed \(K\) admits determinant-one representatives \(X,Y\) of the two projective generator images, by independently rescaling invertible matrices using square roots of their determinants. The relator values are scalar and have determinant one, so they satisfy the above equations. The image of a perfect group is perfect. If the two matrices preserve a common line, their projective image is conjugate into the upper triangular projective subgroup, which is solvable (its diagonal and unipotent factors are abelian). A perfect solvable group is trivial. Thus every nontrivial projective image has no common invariant line.

For two determinant-one matrices without a common invariant line, \(I,X,Y,XY\) are linearly independent. Here is the direct verification, valid in every characteristic. \(X\) cannot be scalar: otherwise any eigenline of \(Y\) is common. Over algebraically closed \(K\), put \(X\) into one of two forms by simultaneous conjugation. If \(X=\operatorname{diag}(a,b)\) with \(a\ne b\), both off-diagonal entries \(Y_{12},Y_{21}\) are nonzero. In a relation \(rI+sX+tY+uXY=0\), its two off-diagonal equations give \(t+ua=t+ub=0\); hence \(u=t=0\) and then \(r=s=0\). Otherwise \(X=aI+N\) with \(N_{12}=1\), all other entries of \(N\) zero. The invariant eigenline of \(X\) is the first coordinate line, so \(Y_{21}\neq0\). The same relation becomes \(r'I+sN+t'Y+uNY=0\). Its lower-left entry sets \(t'=0\); subtracting the two diagonal entries now sets \(uY_{21}=0\). Thus \(u=0\), and \(r'=s=0\), giving the original four zero coefficients. Conversely, simultaneous upper triangularity confines all four matrices to a three-dimensional subspace. Therefore the determinant inequality \(D\ne0\) is equivalent to the absence of common invariant lines, not merely a heuristic test for noncommutativity.

The nontrivial projective representation accordingly satisfies \(D\ne0\) and extends to a root by choosing \(z=D^{-1}\). Conversely, a root gives the prescribed projective relations and nontrivial image because \(D\ne0\) rules out trivial image. Finally, the weak Nullstellensatz identifies existence of a root over algebraically closed \(K\) with properness of \(I_K\). Indeed a proper ideal lies in a maximal ideal and its residue field is finite over \(K\), hence is \(K\) ([Hilbert Nullstellensatz, Stacks Project, Theorem 10.34.1](https://stacks.math.columbia.edu/tag/00FV)).

## 2. Exact integer certificate and all exceptional primes

One can first compute a rational Gröbner basis of \(I_{\mathbb Q}\) and test whether it contains 1. Equivalently, this is the test over \(\mathbb C\): if \(I_{\mathbb Q}\) is proper, a maximal-ideal residue field is a finite algebraic extension of \(\mathbb Q\) by the same theorem, so an embedding into \(\mathbb C\) gives a root; if it is the unit ideal, the rational polynomial certificate holds over \(\mathbb C\).

In the negative complex case, keep ideal-generator combinations in this computation (or enumerate rational polynomial coefficient lists until one gives the required identity) to obtain

\[
\sum_{f\in\mathcal F} A_f(\mathbf t) f(\mathbf t)=1 ,
\qquad A_f\in\mathbb Q[\mathbf t].
\]

Clear all denominators to find a positive integer \(M\) and integer polynomials \(B_f\) with

\[
\boxed{\ \sum_{f\in\mathcal F} B_f(\mathbf t) f(\mathbf t)=M\ne0\ } . \tag{1}
\]

Identity (1) is a directly replayable integer certificate. The Gröbner-basis method can also be replaced throughout by exhaustive search: enumerate rational polynomial identities and finite algebraic-number matrix solutions in parallel, because one exists in either case by the maximal-ideal residue argument. For rational coefficients, exact polynomial operations/identity checks are decidable. Buchberger's algorithm with recorded combinations is the usual more efficient method ([Buchberger, Buchberger's algorithm](https://www.scholarpedia.org/article/Buchberger_algorithm), §Description of the algorithm).

Reduce (1) modulo a prime \(p\nmid M\). It says \(I_{\mathbb F_p}\) contains a nonzero scalar, so the equation list has no root in any field of characteristic \(p\). The only possible primes thus occur among the finitely many prime divisors of \(M\); exact trial division suffices, regardless of complexity.

For each such prime \(p\), compute a Gröbner basis over the exact field \(\mathbb F_p\). If the ideal is the unit ideal, record its ideal identity for 1. If proper, choose a maximal ideal containing it; its residue field is a finite extension \(\mathbb F_{p^e}\) by the same Nullstellensatz formulation. Hence a root exists over some finite field. An entirely elementary terminating alternative to the finite-field Gröbner decision is to enumerate, in parallel,

* polynomial coefficient lists over \(\mathbb F_p\) to find an identity for 1;
* \(e=1,2,\ldots\), monic irreducible polynomials \(g\in\mathbb F_p[T]\) of degree \(e\), and all tuples of entries in \(\mathbb F_p[T]/(g)\), until a root is found.

One of these searches necessarily succeeds; irreducibility of each finite polynomial can itself be decided by trial division. The resulting root is an explicit pair \(X,Y\) satisfying the actual projective relators, with \(D\ne0\), and hence gives a nontrivial **finite** projective image. Verify exact determinants, actual word values, and \(D\) to replay it. This decides every candidate prime and removes false positives of (1). The exact set of primes returned is independent of the initial particular certificate \(M\).

## 3. What the algorithm does not assert

A listed characteristic guarantees existence over the algebraic closure of its prime field, and over every algebraically closed field of that characteristic. It need not give a representation over the prime field itself, or over an arbitrary smaller field. For an arbitrary field \(L\) of excluded characteristic, extension of scalars to its algebraic closure would preserve a nontrivial projective representation, so exclusion is valid there too. In listed characteristics the displayed finite extension is the warranted witness, and a specified finite field can separately be tested by direct enumeration.

The perfectness assumption is checked by the integer exponent-sum matrix of the actual relators (Smith normal form). Without it the determinant test detects absolutely irreducible images, not all nontrivial images. A nontrivial finite witness is not automatically onto the whole \(\operatorname{PSL}_2\) of the indicated field, and it is not automatically incompatible with a finite 3-manifold group. Such further quotient or geometric conclusions require separate theorems with their own hypotheses. The result has no uniform promised runtime over supplied presentations, and says nothing about existence/marking of the input in an arbitrary Heegaard splitting. Its advantage is an exact finite positive-characteristic search, with negative certificates and checkable positive witnesses, whenever a supplied perfect marked presentation has a proved characteristic-zero obstruction.
