# An actual branched double cover with no base mod-two fixed homology has an exact branch-cycle fixed rank

## 1. The genuine invariant-space theorem (R562)

Let \(\pi:\widetilde F\to F\), \(B\ne\varnothing\), \(h\), and \(\widetilde h\) be an actual connected simply branched double cover and actual lifted oriented closed-surface homeomorphisms as in the [actual branched transfer theorem](poincare-r03-an-actual-branched-orientation-double-cover-has-an-exact-mod-two-anti-invariant-characteristic-factor.md). Let the genuine set of branch points have size \(r\) (even), with actual permutation cycle lengths \(n_1,\ldots,n_v\). Assume
\[
                  \ker(1-h_*|H_1(F;\mathbb F_2))=0.
\]
Then the actual dimension of the fixed homology of the lift, for either lift, is
\[
 \boxed{\quad
 \dim_{\mathbb F_2}\ker(1-\widetilde h_*|H_1(\widetilde F;\mathbb F_2))=
 \begin{cases}
     v-2 & \text{some }n_j\text{ is odd},\\
     v & \text{all }n_j\text{ even and }r\equiv0\pmod4,\\
     v-1 & \text{all }n_j\text{ even and }r\equiv2\pmod4.
 \end{cases} \quad}                                      \tag{1}
\]
Consequently the actual closed-surface mapping torus of the lift has mod-two first Betti number one plus (1). This gives a genuine invariant-space calculation, not just the algebraic multiplicity of \(t=1\).

Use the actual punctured base \(U=F\setminus B\), its genuine double-cover character \(\omega:H_1(U;\mathbb F_2)\to\mathbb F_2\), and the genuine sequence (4) of the linked theorem:
\[
   0\longrightarrow H_1(F;\mathbb F_2)
    \xrightarrow{\overline T}H_1(\widetilde F;\mathbb F_2)
    \xrightarrow{\overline\pi}\ker\omega\longrightarrow0.
\]
All maps are equivariant for the actual given return. The hypothesis makes \(1-h_*\) on the first term an isomorphism (finite dimension), so the induced map on fixed spaces is an isomorphism from the middle fixed space onto \((\ker\omega)^h\), by the kernel/cokernel sequence for \(1-h_*\). This argument does not assume semisimplicity at two. The exact equivariant puncture sequence \(0\to P\to H_1(U;\mathbb F_2)\to H_1(F;\mathbb F_2)\to0\) implies that every fixed class in \(H_1(U)\), in particular in \(\ker\omega\), lies in the genuine puncture subspace \(P\). Thus the fixed space in question is isomorphic to \(P^h\cap\ker\omega\).

Here \(P=\mathbb F_2^r/\langle{\bf 1}\rangle\) with the actual branch-point permutation \(\sigma\); the \(r\) coordinate vectors are genuine puncture loops, with just their sum relation. Each one switches sheets in the actual simply branched cover, so the restriction of \(\omega\) is coordinate sum \(\sum_i x_i\). It descends since \(r\) is even. A fixed class of \(P\) is represented precisely by a vector \(x\) satisfying
\[
                        \sigma x-x=0\quad\hbox{or}\quad
                        \sigma x-x={\bf 1}.                \tag{2}
\]
If some cycle has odd length, the second equation is impossible by summing its coordinates on that cycle. The solutions of the first equation are the vectors constant along each genuine cycle, giving dimension \(v\) before quotient by \(\bf1\). Coordinate sum there is \(\sum_j n_j x_j\), nonzero because of an odd cycle. It factors through the quotient (the number of odd cycle lengths is positive and even). Its kernel after quotient consequently has dimension \(v-2\).

If all cycles have even length, the second equation of (2) has solutions: along each actual cycle put alternating zeroes and ones. All its solutions form one affine coset of the \(v\)-dimensional constant-cycle solution space. The union of the two solution sets is a linear space of dimension \(v+1\), hence \(\dim P^h=v\) after quotient by \(\bf1\). Coordinate sum is zero on every constant-cycle vector. On an alternating vector it is exactly \(\sum_j n_j/2=r/2\pmod2\). It therefore vanishes identically on \(P^h\) if \(4\mid r\), and has rank one otherwise. This proves the remaining two cases of (1), including a single even cycle and \(r=2\). The ordinary Wang exact sequence of the actual mapping torus gives \(H_1\) as the extension of the cokernel of \(1-\widetilde h_*\) on surface homology by the one-dimensional circle homology. The dimension of that cokernel equals the dimension of the kernel, proving the claimed first Betti number. ∎

## 2. Actual fibre orientation covers of an integral homology sphere knot

For the actual orientation double cover of a genuine pseudo-Anosov capped knot fibre with nonempty odd-prong set, an actual homology-sphere knot exterior gives \(\det(1-h_*)=\Delta_K(1)=\pm1\) on integral closed-fibre homology. Thus the hypothesis of (1) holds without any supposition about the order of the actual monodromy. In particular the closed mapping torus of its actual canonical orientation lift has mod-two first Betti number determined solely by the real odd-prong orbit sizes. For a genuine iterate \(h^k\), the same formula applies whenever \(\det(1-h_*^k)\) is odd; the branch-cycle lengths used then are those of the actual \(k\)-th power permutation (an old cycle \(n\) splits into \(\gcd(n,k)\) cycles of length \(n/\gcd(n,k)\)). This does not infer the dimension for iterates whose base has fixed mod-two homology, or recognize an ambient filling from the computed rank.
