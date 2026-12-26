# The actual unlink slit matrix has zero Arf and an exact minimal-eight quadratic linking register

**Scope.** Supply an actual two-unlink Piergallini pullback with integral homology sphere source \(Q\) and a genuine disjoint transverse spanning-disk system with contact numbers \(h_1,h_2\). Use its true two connected special slit surfaces \(F_i'\) in the appropriate independently known coordinate sphere, as in [the actual even total contact theorem](poincare-r03-every-actual-integral-homology-sphere-two-unlink-pullback-has-even-total-disk-contact-and-a-nonstandard-source-needs-at-least-eight.md). Let \(M_i\) be the actual ordinary positive Seifert pairings of the real slit surfaces and \(L\) their true mutual linking matrix in actual cycle bases. The exact coupled integral presentation of \(H_1(Q)\) is
\[
 S=\begin{pmatrix}M_1+M_1^{\mathsf T}&L\\L^{\mathsf T}&M_2+M_2^{\mathsf T}\end{pmatrix}.
\]
Then \(S\) is an even unimodular actual lattice of rank \(n=h_1+h_2-4\), and
\[
 \sigma(S)\equiv0\pmod8,\qquad
 \det S=(-1)^{n/2},\qquad
 \operatorname{Arf}\bigl(q_S\bigr)=0,\quad
 q_S(x)=\frac{x^{\mathsf T}Sx}{2}\bmod2
                 \quad (x\in\mathbb F_2^n).
\]
In particular for actual total contact eight or ten its signature is exactly zero, with determinant \(+1\) or \(-1\), respectively. Below are the precise quadratic constraints in the actual minimal-eight types \(3,5\) and \(4,4\); these supplement the earlier genuine alternating-bilinear ranks. No actual contact-minimum occurrence or geometric realization of an integral change of basis is asserted.

## 1. Exact lattice and quadratic register

The connected inverse surfaces and their exact ranks were proved by the genuine special-slit extraction and contact parity results. The actual \(S\) is the genuine arbitrary-boundary-count Mayer--Vietoris matrix, not an arbitrary lattice assigned to the contact counts. Since \(H_1(Q;\mathbb Z)=0\), it is unimodular, symmetric with even diagonal. Its characteristic vector can be taken to be zero: \(x^{\mathsf T}Sx\equiv0\pmod2=x^{\mathsf T}S0\). The classical [van der Blij, *An invariant of quadratic forms mod 8*, Theorem 2, printed p.292 / physical p.2, equation (7) (1959)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/vdb.pdf#page=2) gives precisely characteristic norm congruent to signature modulo eight for determinant \(\pm1\). Thus the stated signature congruence holds without any assertion that the lattice is realized by a simply connected four-dimensional filling. In rank four or six only signature zero is possible. The determinant magnitude is one and its sign is \((-1)^{(n-\sigma(S))/2}=(-1)^{n/2}\).

The actual even form defines the indicated quadratic function on the mod-two cycle space: changing an integral representative \(x\) by \(2y\) changes its half-square by an even integer. Its polar bilinear form is exactly \(x^{\mathsf T}Sy\bmod2\), alternating and nonsingular by the actual unimodularity. The mod-two Arf invariant is zero; here is an elementary determinant check including the actual integral lifts of the bases. Take a symplectic basis of this nonsingular alternating form over \(\mathbb F_2\), with \(g=n/2\) pairs. Lift its change-of-basis matrix to an integral unimodular change by elementary row operations and swaps (these generate the mod-two invertible matrices). In that integral basis the diagonal pair blocks have form
\[
                       A_i=\begin{pmatrix}2a_i&b_i\\b_i&2c_i\end{pmatrix},
                        \qquad b_i\ \text{odd},
\]
and all off-pair blocks are even. Over \(\mathbb Z/8\) each \(A_i\) is invertible. For a first pair block \(A\) and off-block matrix \(B\), ordinary triangular congruence with determinant one kills \(B\) and gives the remaining block \(C-B^{\mathsf T}A^{-1}B\). Since \(B\) is even, every correction is divisible by four, leaving each remaining diagonal half-value unchanged modulo two, every remaining odd paired entry odd, and all remaining off-pair blocks even. Iterate. The determinant modulo eight is consequently the product of the paired determinants modulo eight:
\[
 \det S\equiv\prod_{i=1}^g(4a_ic_i-1)
           \equiv (-1)^g\left(1-4\sum_i a_ic_i\right)\pmod8.
\]
Here every odd square is one modulo eight. The exact determinant sign above is \((-1)^g\), so \(\sum_i a_i c_i=0\) in \(\mathbb F_2\). This sum is precisely the Arf invariant in this symplectic basis, since the actual quadratic values on each pair are \(a_i,c_i\bmod2\). The argument is purely about the actual cycle matrix; the lifted arithmetic basis changes do not purport to preserve embedded arc/spanning-disk markings.

Restricting \(q_S\) to the true cycle space \(V_i=H_1(F_i';\mathbb F_2)\) gives the actual Seifert quadratic function
\[
                    q_i(x)=x^{\mathsf T}M_i x\bmod2 .
\]
Its polar form is the genuine mod-two surface intersection form: the difference of the positive and negative ordinary Seifert pairings is the actual oriented intersection pairing, and modulo two difference equals sum. On a punctured torus this is the ordinary nonsingular Seifert quadratic form of its actual single boundary knot, whose Arf is the genuine knot Arf invariant; on a planar surface it is a linear function on its whole homology, and on a two-boundary genus-one surface it is possibly nonzero on the boundary radical. We do not label these degenerate surface functions ordinary knot Arfs. Write \(B(x,y)=x^{\mathsf T}Sy\bmod2\) on the whole sum. Between \(V_1,V_2\) it is exactly the actual mutual linking pairing \(L\bmod2\).

## 2. Actual three/five row

The true three-contact annulus has rank one, generated by its actual nonzero core class \(e\); the true five-contact companion has genus one and two boundary circles, with rank three. Let \(z\) denote its nonzero boundary radical class, the class of either boundary circle modulo two. Its internal polar pairing with the whole companion vanishes. Nonsingularity of the actual whole polar form implies \(B(e,z)=1\); otherwise \(z\) would lie in its kernel. Choose any genuine mod-two cycle basis \(u,v,z\) of the companion with \(B(u,v)=1\) and \(B(u,z)=B(v,z)=0\). Put \(s=B(e,u)\), \(t=B(e,v)\). Then
\[
           u'=u+s z,\qquad v'=v+t z
\]
are orthogonal to the actual symplectic pair \(e,z\), while \(B(u',v')=1\). Consequently the vanishing actual Arf invariant says precisely
\[
 \boxed{\quad
    q_1(e)q_2(z)
      +(q_2(u)+s q_2(z))(q_2(v)+t q_2(z))=0
                                           \quad\text{in }\mathbb F_2 .
       \quad}
\]
The values are the actual self-linking parities on the relevant cycles and the true cross-link corrections. This holds whether or not the two-boundary surface function descends to its symplectic quotient; when \(q_2(z)=1\) the displayed correction is essential. No ordinary knot Arf on that entire two-boundary surface is presumed.

## 3. Actual four/four rows

Each actual four-contact surface has rank two and is either a punctured torus or a pair of pants. The following calculations are in true homology and use the [exact four-four alternating linking roster](poincare-r03-actual-four-four-unlink-contacts-have-an-exact-mod-two-slit-linking-roster.md), or directly the displayed nonsingular polar form.

**Both pants.** Each internal polar form is zero, so the actual cross matrix must have rank two. Choose actual mod-two bases \(e,f\) of the first and \(u,v\) of the second dual for that genuine cross pairing, i.e. \(B(e,u)=B(f,v)=1\) and \(B(e,v)=B(f,u)=0\). The two symplectic pairs are \(e,u\) and \(f,v\) and orthogonal to each other. Thus the true constraint is
\[
                         q_1(e)q_2(u)+q_1(f)q_2(v)=0.
\]
Both \(q_i\) are the actual linear planar self-linking functions.

**One pants and one punctured torus.** Put the pants first. The actual cross pairing is again nonsingular (otherwise a nonzero pants vector would be in the total polar kernel). Choose the same dual real cycle bases \(e,f\) and \(u,v\); the true punctured-torus internal intersection gives \(B(u,v)=1\), whereas \(B(e,f)=0\). The genuine total pairs are now \(e,u\) and \(f,v+e\), which are orthogonal. Since \(B(v,e)=0\), vanishing total Arf gives exactly
\[
            q_1(e)q_2(u)+q_1(f)q_2(v)+q_1(e)q_1(f)=0 .
\]
For example if the actual pants boundary class \(e\) has the true zero row from [the genuine split singleton boundary theorem](poincare-r03-an-actual-pants-slit-missing-an-opposite-unlink-disk-has-a-zero-seifert-row-and-saturation-forces-integral-cross-unimodularity.md), its self-link value is zero; if the other chosen pants basis class has \(q_1(f)=1\), the actual cross-dual punctured-torus direction \(v\) must have \(q_2(v)=0\). In the genuine full split-unlink pants case both pants values vanish, and the equation is automatic; the integral cross-unimodularity result remains stronger than any mod-two statement in that case.

**Both punctured tori.** The actual internal forms are both the nonsingular intersection pairing in rank two. The actual cross pairing cannot have rank two: in that case choose actual mod-two bases so the cross matrix is identity, which is possible while retaining the standard internal pairings (every invertible rank-two matrix over \(\mathbb F_2\) preserves the standard alternating form), and the full matrix with diagonal blocks \(J_2=\begin{pmatrix}0&1\\1&0\end{pmatrix}\) and cross identity is singular since \(J_2^2=I\). Thus the genuine cross rank is zero or one.

If zero, the actual whole quadratic form splits orthogonally, and the two true single-boundary knots have equal ordinary Arf invariants. If rank one, choose actual symplectic bases \(e,f\) and \(u,v\) of the slit cycles with the sole nonzero cross entry \(B(e,u)=1\); thus \(f\) and \(v\) are the unique nonzero left and right kernel directions of the actual cross pairing. The actual pairs \(e,f\) and \(u+f,v\) are orthogonal symplectic pairs in the whole mod-two space. Since \(B(u,f)=0\), the two actual ordinary knot Arf invariants therefore obey
\[
     \boxed{\quad
      \operatorname{Arf}(q_1)+\operatorname{Arf}(q_2)
                             =q_1(f)q_2(v).
     \quad}
\]
This uses the actual kernel directions, not arbitrary choices of a knot core. It is independent of the auxiliary symplectic basis choices.

All these equations concern the genuine special-cover cycle matrices obtained from actual disjoint disk contacts in the known coordinate sphere. They are additional necessary quadratic conditions, neither sufficient for a simply connected recipient nor a replacement of the actual geometric covering by an abstract even lattice. \(\square\)