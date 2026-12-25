# The actual solid-torus mixed-root book cap has a Fox divisibility test and no zero-winding pocket

Keep the actual nonconjugate book \(C=(P\times I)\cup T_1\cup T_2\cup T_3\), with real windings \(p_1,p_2,p_3>1\), and one genuine handle addition \(Y=C[\gamma]\) whose group is infinite cyclic. This holds in particular for the [actual solid-torus cap at minimum genus four](poincare-r03-the-unique-actual-nonseparating-mixed-root-compression-gives-a-solid-torus-cap-at-minimum-genus-four.md), with no contact restriction. Orient the three actual pocket generators \(x_i\) with the cuff orientations as in the [true annular star presentation](poincare-r03-the-actual-nonconjugate-mixed-root-book-has-no-separating-only-finite-branch.md). Write \(a_i\in\mathbb Z\) for the signed image of \(x_i\) in the actual marked cyclic quotient (the signed core winding if \(Y\) is a solid torus). Then \(\gcd(a_1,a_2,a_3)=1\) and \(\sum_i p_i a_i=0\). Put
\[
 B=\gcd(|p_1a_1|,|p_2a_2|,|p_3a_3|)>0.
\]
The additional necessary tests are:

* \(B\) divides at least one \(a_i\).
* For every prime \(\ell\), let \(B_{\ell'}\) be the part of \(B\) prime to \(\ell\). At least one \(i\) satisfies \(B_{\ell'}\mid a_i\) and \(\ell\nmid p_i\).

In particular **all three actual \(a_i\) are nonzero**. Only primes dividing \(B p_1p_2p_3\) need be checked separately after the first test. These are exact tests for unimodularity of the first Fox column below, not sufficient conditions for realizing a cyclic cap.

## 1. Actual presentation and the full two-column identity

By the true annular star presentation, followed by this actual handle addition, the group of \(Y\) has the marked presentation
\[
  \langle x_1,x_2,x_3\mid R=x_1^{p_1}x_2^{p_2}x_3^{p_3},\ w\rangle,
\]
where the second relation \(w\) is a word lifting the actual based rim in \(C\). The first word is the genuine pant boundary word after eliminating the three named cuff generators. Changing the common access conjugates the appropriate words and does not change the signed old core images. No particular representative or contact count for \(w\) is assumed.

Let \(\Lambda=\mathbb Z[t,t^{-1}]\), with \(x_i\mapsto t^{a_i}\), and let \(U,V\) be the evaluated Fox derivative columns of \(R,w\), in that order. The cyclic cover of the presentation complex has cellular differentials
\[
   \Lambda^2 \mathop{\longrightarrow}^{[U\ V]}
   \Lambda^3 \mathop{\longrightarrow}^{(t^{a_1}-1,\ t^{a_2}-1,\ t^{a_3}-1)}
   \Lambda .
\]
The boundary column of a relation is obtained by following its lifted word: each positive edge contributes its prefix deck translate, and each negative edge its negative translate at the terminal height. This is the usual [Fox cellular rule, original article physical p. 2](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/fox1.pdf#page=2). The cyclic cover here is the universal cover, since the group itself is \(\mathbb Z\); its \(H_1\) vanishes. The last image is \((t-1)\Lambda\): use \(\gcd(a_i)=1\) and \((t^{u+v}-1)=(t^u-1)+t^u(t^v-1)\) together with the inverse-exponent identity to obtain \(t-1\), and each displayed entry is divisible by it.

Normalize the last row by its common \(t-1\), writing \(b_i=(t^{a_i}-1)/(t-1)\), including \(b_i=0\) when \(a_i=0\). Its map onto \(\Lambda\) splits: choose a column \(J\) with \(\sum b_iJ_i=1\). Its kernel has rank two over the fraction field. Exactness at \(\Lambda^3\) makes \([U\ V]\) onto that kernel. It is also injective: after tensoring with the fraction field it is an isomorphism onto the rank-two kernel, and a submodule of the free source is torsion-free. Thus \(U,V,J\) are a \(\Lambda\)-basis. In particular \(U\) is unimodular, meaning its entries generate the unit ideal. The same argument yields the more detailed necessary identity in the actual word register
\[
              U\times V=\det[U\ V\ J]\,(b_1,b_2,b_3)^{\mathsf T},
       \qquad \det[U\ V\ J]=\pm t^k .
\]
Indeed the scalar products of each side with \(U,V,J\) agree in the basis just established. The cross product is the usual signed vector of minors over the commutative Laurent ring. This identity concerns the two true relators rather than only their two exponent rows.

## 2. Exact first-column arithmetic

For \(S_p(z)=1+z+\cdots+z^{p-1}\), the entries of \(U\) are Laurent units times \(S_{p_i}(t^{a_i})\). In a field and for \(z\ne0\), \(S_p(z)\) vanishes exactly when \(z^p=1\) and \(z\ne1\), or when \(z=1\) and the characteristic divides \(p\). Accordingly a common nonzero root \(\zeta\) of the three entries must satisfy \(\zeta^B=1\). In characteristic zero, test a primitive \(B\)-th root. At least one entry is nonzero there exactly when \(B\mid a_i\) for some \(i\). If this holds, the same index has nonzero entry at every candidate root, of any order dividing \(B\).

In characteristic \(\ell\), the corresponding maximum order is \(B_{\ell'}\), and a primitive root of that order exists in the algebraic closure, also when the order is one. At this root, a nonzero entry is equivalent to \(B_{\ell'}\mid a_i\) and \(\ell\nmid p_i\). If such an index exists, it works at every smaller candidate order as well. Thus these tests are necessary and sufficient for absence of any common nonzero root over all algebraically closed fields. They are also equivalent to the three entries generating the unit ideal of \(\Lambda\): a proper ideal is contained in a maximal ideal, whose residue field takes the invertible \(t\) to a nonzero common root after passage to an algebraic closure; the converse follows by evaluation. For primes outside the displayed finite roster the complex test already gives the needed index.

For the zero-winding exclusion, suppose \(a_i=0\). The other two products \(p_j a_j\) have equal absolute value \(B>0\), by the pant relation and \(\gcd(a_1,a_2,a_3)=1\). Choose any prime \(\ell\mid p_i\). The index \(i\) is disqualified in characteristic \(\ell\). Any remaining \(j\) with \(\ell\mid p_j\) is disqualified as well. For any remaining \(j\) with \(\ell\nmid p_j\), however,
\[
       B_{\ell'}=p_j(|a_j|)_{\ell'}\nmid |a_j|,
\]
because \(p_j>1\) and \(p_j\) is coprime to the removed \(\ell\)-power. No index can pass the prime test, a contradiction. Consequently in the solid-torus case every actual \(T_i\) core, and its attached old cuff of winding \(p_i a_i\), is nonzero in that very solid torus's first homology.

For a small arithmetic countercontrol to ordinary homology alone, take the first row \((2,3,5)\) and the hypothetical second exponent row \((2,-3,0)\). Their cross product \((15,10,-12)\) is primitive, so the integral abelianized quotient is \(\mathbb Z\) with these three core values. But \(B=30\) divides none of the three values. The exact Fox obstruction therefore excludes an actual cyclic cap with those marks, irrespective of the genuine rim word. This is an obstruction example, not a claimed actual disk or closed-manifold recognition.