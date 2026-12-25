# The actual mixed-root book can have a cyclic cap only if two old winding orders are coprime

Keep the actual nonconjugate three-pocket mixed-root book and its genuine handle cap as in the [Fox obstruction](poincare-r03-the-actual-solid-torus-mixed-root-book-cap-has-a-fox-divisibility-test-and-no-zero-winding-pocket.md). If a genuine cap has infinite cyclic group, at least two of its three actual old winding orders \(p_1,p_2,p_3>1\) are coprime. Thus an actual book whose three orders have no coprime pair admits **no** such cap, regardless of the rim's contact count. In particular this excludes the entire finite minimum-genus-four branch for that supplied book by the [actual solid-torus cap theorem](poincare-r03-the-unique-actual-nonseparating-mixed-root-compression-gives-a-solid-torus-cap-at-minimum-genus-four.md).

Conversely, existence of an *integer winding vector* passing the first-column Fox tests (not existence of a cap or even a rim) is equivalent to the old orders having a coprime pair.

## 1. An exact arithmetic reduction of the first Fox column

For a primitive signed winding vector \(a\) satisfying \(\sum_i p_i a_i=0\), keep \(B=\gcd(|p_i a_i|)\) and put \(I=\{i:B\mid a_i\}\). The first-column tests of the preceding proof are exactly
\[
                 I\ne\varnothing,\qquad \gcd(p_i:i\in I)=1.
\]
In fact at a prime \(\ell\), the condition \(B_{\ell'}\mid a_i\), \(\ell\nmid p_i\) already implies \(B\mid a_i\): the missing \(\ell\)-power of \(B\), being a divisor of \(p_i a_i\) and coprime to \(p_i\), divides \(a_i\). Conversely \(B\mid a_i\) and \(\ell\nmid p_i\) suffice for that prime. Requiring such an index for every prime, together with the complex test \(I\ne\varnothing\), gives the asserted gcd rule.

Every pair divisor \(\gcd(p_i,p_j)\) divides \(B\), because it divides the two corresponding products \(p_i a_i,p_j a_j\) and thus their negative sum, the third product. If \(B=1\), all old pairs are therefore coprime. If \(B>1\), primitiveness of \(a\) prevents all three indices from belonging to \(I\), and the gcd rule with all \(p_i>1\) prevents a singleton. Hence \(I=\{i,k\}\) consists of exactly two indices with \(\gcd(p_i,p_k)=1\). The third index \(j\) has \(\gcd(a_j,B)=1\) since the two other values are multiples of \(B\), so \(B\mid p_j\). This also gives the precise further restriction that \(B\) contains the *full* \(p_j\)-part supported on primes of \(p_i p_k\): writing \(a_i=B u,a_k=B v,p_j=B r\), exact definition of \(B\) and the sum equation give
\[
       p_i u+p_k v+r a_j=0,\qquad \gcd(p_i u,p_k v)=1.
\]
Any prime dividing both \(r\) and one of \(p_i,p_k\) would divide both displayed products, impossible. Thus \(r\) is coprime to \(p_i p_k\). All these conclusions use the old winding orders, not independent choices of signs on the actual cuff classes.

## 2. Sharpness of this arithmetic restriction only

Suppose \(\gcd(p_i,p_k)=1\) and let \(j\) be the third index. Take \(B_0\) to be the full part of \(p_j\) supported on primes of \(p_i p_k\), so \(r=p_j/B_0\) is coprime to \(p_i p_k\). Set \(a_j=1\), \(a_i=B_0 u\), \(a_k=B_0 v\). Solve \(p_i u+p_k v=-r\) over the integers. The solutions vary by \((u,v)=(u_0+p_k t,v_0-p_i t)\). For each prime \(\ell\) dividing \(r\), the coefficient \(p_i p_k\) in \(p_i u\) is invertible mod \(\ell\); avoid the unique residue of \(t\) making \(p_i u\) zero. The Chinese remainder theorem gives an infinite progression of choices, so take both \(u,v\ne0\). Any common divisor of \(p_i u,p_k v\) divides \(r\), and the chosen residues exclude all its prime factors. Thus the gcd of the three new signed products is exactly \(B_0\). The winding vector is primitive since \(a_j=1\), and the two indices \(i,k\) already pass the exact gcd rule of §1. This constructs an arithmetic winding vector even when \(B_0=1\), not a geometric attaching word or an actual cyclic cap.