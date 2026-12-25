# The actual opposite cyclic-cover homology is doubled up to a marked cyclic inversion subgroup

Keep a supplied genuine nonunit opposite-lid comparison, its actual closed opposite cap \(X_H\) of charge \(N>1\), and its actual oriented connected degree-\(N\) abelian cover \(\widehat X_H\). Write \(M=H_1(\widehat X_H;\mathbb Z)\), \(T_0=\operatorname{Tor}M\), and \(y\) for the genuine deck generator. Use the normalized first Alexander block \(F\) in the [actual first-block module theorem](poincare-r03-the-actual-first-alexander-block-determines-the-opposite-cap-torsion-and-cyclic-cover-homology.md). There is a canonical marked subgroup
\[
                              K=\ker(y+1:T_0\to T_0).
\]
It is cyclic, and for a finitely generated abelian group \(A\) there is an abstract group isomorphism
\[
                               M/K\cong A\oplus A .
\]
For odd \(N\), \(K=0\), so the entire first homology is doubled, including possible free rank and the two-primary part. For even \(N\), the exact order of the genuine inversion subgroup is
\[
 |K|=\frac{|F(-1)|}
           {\displaystyle\prod_{\substack{d\mid N\\\Phi_d\mid F}}
                       |\Phi_d(-1)|},
\]
where divisibility is in \(\mathbb Q[y^{\pm1}]\). In particular if \(M\) is finite the denominator is one. If the entire first homology is cyclic, it is either trivial, or finite of odd order \(|F(-1)|\) at even \(N\) with \(y\) acting as inversion. There is no assertion that the exact sequence splits or that the original symmetric linking form is hyperbolic.

## 1. The actual invariant linking form yields a new alternating form, including at two

By the actual integral module identification, \(M=\mathbb Z[C_N]/(F)\). Since \(F(1)=1\), one has \(F=1+(y-1)J_0\) for an integral Laurent polynomial \(J_0\). Thus \(y-1\) acts as a unit on this module, with inverse \(-J_0\); this holds on \(T_0\) too and does not require \(M\) finite. Also \(F(-1)\equiv1\bmod 2\), so \(F(-1)\ne0\).

The ordinary oriented torsion linking form \(\ell:T_0\times T_0\to\mathbb Q/\mathbb Z\) of the **actual closed cover** is symmetric and nonsingular, even when its first Betti number is positive. For example this follows from the Bockstein for \(\mathbb Z\to\mathbb Q\to\mathbb Q/\mathbb Z\), integral Poincaré duality, and the fact that the resulting quotient of \(\operatorname{Hom}(M,\mathbb Q/\mathbb Z)\) by the rational characters is exactly \(\operatorname{Hom}(T_0,\mathbb Q/\mathbb Z)\). Every actual deck transformation preserves the pulled-back orientation and hence this linking form, by the chain and intersection definition. Therefore \(y^{-1}\) is adjoint to \(y\).

Define
\[
        \omega(a,b)=\ell((y-y^{-1})a,b)\quad(a,b\in T_0).
\]
It is literally alternating: \(\ell(ya,a)=\ell(a,y^{-1}a)=\ell(y^{-1}a,a)\). This is an equality of phases, not merely that the double of their difference vanishes, so there is no loss at the prime two. Its radical is the kernel of \(y-y^{-1}=(y-1)(1+y^{-1})\), which is precisely the actual \(K\). Thus \(T_0/K\) has a nonsingular alternating pairing in \(\mathbb Q/\mathbb Z\).

For completeness a finite abelian group \(D\) with a nonsingular alternating pairing is doubled. Choose \(a\) of order the exponent \(n\) of \(D\); the character pairing with \(a\) has order \(n\) by nonsingularity, so take \(b\) pairing to \(1/n\). Their two cyclic groups form a direct \(C_n\oplus C_n\): pairing a purported relation with each generator kills each coefficient modulo \(n\). This subgroup is nonsingular, and every element of \(D\) has a unique correction in that subgroup making it orthogonal to both generators because its restriction character is represented there. Hence it splits off orthogonally, and induction gives an abstract double. This classifies the new alternating form, not the original symmetric one.

## 2. The radical is a real cyclic inversion subgroup, with exact order

If \(N\) is odd and \(a\in K\), then \(ya=-a\) and \(y^Na=a\) give \(2a=0\); hence \(ya=a\), and invertibility of \(y-1\) gives \(a=0\). No odd-primary assumption is needed.

For even \(N\), adjointness gives a canonical duality
\[
             K\cong\operatorname{Hom}\bigl(T_0/(y+1)T_0,\ \mathbb Q/\mathbb Z\bigr):
\]
annihilating \((y+1)T_0\) under \(\ell\) is exactly the condition \((y^{-1}+1)a=0\). The free group \(L=M/T_0\) has rational module
\[
 L\otimes\mathbb Q\cong
 \bigoplus_{\substack{d\mid N\\\Phi_d\mid F}}\mathbb Q[y]/(\Phi_d).
\]
This is the actual cyclic module tensored with \(\mathbb Q\), using the distinct cyclotomic factors of \(y^N-1\). Neither \(d=1\) nor \(d=2\) occurs by the exact evaluations of \(F\), so the free rank is even (the units of \(\mathbb Z/d\) for \(d>2\) pair without fixed points under negation). Also \(y+1\) is injective on \(L\). Applying the kernel-cokernel sequence to \(y+1\) on \(0\to T_0\to M\to L\to0\) therefore gives
\[
 0\longrightarrow T_0/(y+1)T_0\longrightarrow M/(y+1)M
      \longrightarrow L/(y+1)L\longrightarrow0.
\]
The middle group is \(\mathbb Z/(F(-1))\) from the actual module by evaluating at \(y=-1\), since \(N\) is even. So its indicated subgroup is cyclic, its dual \(K\) is cyclic, and its order is obtained by dividing \(|F(-1)|\) by the determinant index on \(L\). On each rational cyclotomic summand that index factor is \(|\Phi_d(-1)|\); this proves the exact formula. The natural deck action on \(K\) is inversion by its defining equation.

Finally \(M/K\) is an extension of the even-rank free quotient \(L\) by the abstract double \(T_0/K\). It splits as an abstract abelian group over the free quotient, so it is an abstract double. For odd \(N\) apply this with \(K=0\), using the same rational-rank argument. If \(M\) is cyclic its even free rank must be zero and its quotient \(M/K\) can be cyclic and doubled only when zero. In the nontrivial case this forces \(N\) even, \(M=K\), and \(|M|=|F(-1)|\) odd, with genuine inversion action. The argument concerns this actual oriented cover, not any assumed manifold recognition.
