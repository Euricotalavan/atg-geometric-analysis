# A genus-only number of arbitrary common-kernel normal generators detects original simple connectivity

Let \(M\) be an actual closed orientable integral homology sphere with a genus-\(g\ge2\) Heegaard splitting. Let \(G=\pi_1(\Sigma)\) for the original marked level and \(K\) be the intersection of the two actual handlebody kernels. Write \(\nu_G(K)\) for the least cardinality of a finite set normally generating \(K\) in \(G\), or \(\infty\) if there is no such set. Then
\[
                 \pi_1(M)=1
                 \quad\Longleftrightarrow\quad
                 \nu_G(K)\le g^2+2g .
\]
When the group is trivial one also has \(\nu_G(K)\ge g^2-1\). This universal bound counts **arbitrary words** on the true original surface. Their word lengths, intersection patterns and simplicity are not controlled. No argument here forces the cardinality hypothesis for an arbitrary integral homology sphere, finds a weak reduction, or provides a recognition proof or algorithm.

## 1. Upper bound using the same actual marked generators

Let \(H=G/K\) be the genuine joint deck image in the two actual free handlebody groups. When \(\pi_1(M)=1\), the [exact joint image argument, §1](poincare-r03-coarse-filling-of-the-actual-common-kernel-cover-detects-finite-original-group-and-exact-order.md) identifies \(H=F_g\times F_g\). Choose canonical free bases for the two true bank factors, and write \(t_1,\ldots,t_{2g}\) for their two pure lists in \(H\). This presentation of \(H\) has the \(g^2\) mixed commutators \([t_i,t_{g+j}]\), \(1\le i,j\le g\), and no other relators.

Choose an actual standard surface marking \(x_1,\ldots,x_{2g}\) on \(\Sigma\). These original \(x_i\) map to a generating list of \(H\), since \(G\to H\) is onto. There are words \(v_i(x)\) expressing the actual \(t_i\) in this list and words \(w_i(t)\) expressing the actual images of the \(x_i\). On the original \(x\)-alphabet use the relators
\[
             [v_i(x),v_{g+j}(x)]\quad(1\le i,j\le g),\qquad
             x_i w_i(v(x))^{-1}\quad(1\le i\le 2g).
\]
This presents \(H\) on precisely the wanted list: its group maps to \(H\) by the actual images of \(x_i\); the inverse sends \(t_i\) to \(v_i(x)\), using the displayed commutators. One composite is the identity on the \(t\)'s by their defining expressions in \(H\), and the other is the identity on the \(x\)'s by the second block of relators. In the free group on the original letters these \(g^2+2g\) words normally generate the kernel to \(H\), so their images in the original surface group normally generate \(K\) as well. In particular the original surface relation has already descended; no purported free-basis move is claimed to preserve an arbitrary actual surface relator.

## 2. No nontrivial original group meets this count

If the original group is infinite, the actual joint group \(H\) is not finitely presented by [the elementary actual finite-cover theorem](poincare-r03-coarse-filling-of-the-actual-common-kernel-cover-detects-finite-original-group-and-exact-order.md). A finite normal generating set in the finitely presented \(G\) would be a finite list of new defining relators for \(H=G/K\), so none exists. Its unequal-kernel hypothesis holds here because equal kernels give the actual handlebody double, not an integral homology sphere of this genus.

If the original group has finite order \(q\), [the actual integral deck coinvariant calculation](poincare-r03-marked-homology-coinvariants-of-the-actual-common-kernel-cover-record-finite-original-order.md) gives
\[
                  \nu_G(K)\ge q(g-1)^2+2g-2.
\]
This is \(g^2-1\) for \(q=1\). A nontrivial finite \(Q\) is perfect because \(M\) is an integral homology sphere. Groups of order at most six are solvable (prime powers or order six, which has a normal order-three subgroup), so \(q\ge7\). For \(g\ge2\),
\[
      7(g-1)^2+2g-2-(g^2+2g)=6g^2-14g+5
                             =(g-2)(6g-2)+1>0 .
\]
Thus every nontrivial original group violates the count. This detects simple connectivity only; it does not infer a homeomorphism type from the count.
