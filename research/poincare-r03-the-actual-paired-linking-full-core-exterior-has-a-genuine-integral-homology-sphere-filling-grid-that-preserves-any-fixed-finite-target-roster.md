# The actual paired-linking full core exterior has a genuine integral-homology-sphere filling grid that preserves any fixed finite-target roster

Fix an actual oriented integral homology sphere \(M\) with the supplied strong genus-\(g\ge3\) level of the [paired core-link theorem](poincare-r03-the-actual-two-bank-high-distance-core-links-can-keep-the-exact-paired-linking-matrix-by-torelli-movers.md). Take one of its actual marked full \(2g\)-core links with the genuine same-bank zero and cross-bank identity linking matrix. Let \(X\) be its actual exterior and write \((\mu_i^V,\lambda_i^V),(\mu_i^U,\lambda_i^U)\) for the true meridian and preferred (zero self-linking) longitude of each oriented component in the actual \(M\). These longitudes need not be zero in the entire link-exterior homology. Supply any finite roster of finite groups and let \(L\ge1\) be a common multiple of their exponents (take \(L=1\) for an empty roster). Then \(X\) admits an explicit grid indexed by independent integers \(k_1,\dots,k_g\ge1\) of true primitive simultaneous fillings which are integral homology spheres and for which the maps into every group in that roster pull back exactly to the maps factoring through the old all-meridional cap \(M\). In particular if \(M\) is supplied simply connected, every map from every resulting cap to each such target is trivial. No claim of simple connectivity or of equality of the domain groups is made.

## 1. True surgery matrix and the primitive grid

Put
\[
 B_L=\begin{pmatrix}1+L^2&L\\ L&1\end{pmatrix},
 \qquad B_L^{k_i}=\begin{pmatrix}a_i&b_i\\c_i&d_i\end{pmatrix}.
\]
The determinant is one, and every power is congruent to the identity modulo \(L\). Take the actual filling slopes of the \(i\)-th physical pair to be
\[
  a_i\mu_i^V+b_i\lambda_i^V,
  \qquad d_i\mu_i^U+c_i\lambda_i^U .
\]
Each is primitive, since each row of a unimodular matrix has relatively prime entries. Their signs and order in the two true torus bases are fixed by the displayed assignment.

In the genuine integral homology of \(X\), the \(2g\) actual meridians form a basis. Indeed the exact sequence of \((M,X)\) gives \(H_2(M,X)\cong H_1(X)\) because \(H_2(M)=H_1(M)=0\), with the oriented relative meridian disks of the removed tubes giving the basis by excision. In that basis an actual component's preferred longitude has coefficient zero at its own meridian by its genuine zero self-linking; its coefficient at any other meridian is its linking number with that actual other component. This follows by computing the linking homomorphism to each true one-component exterior, which sends the corresponding meridian to one and the rest to zero. Consequently \([\lambda_i^V]=[\mu_i^U]\) and \([\lambda_i^U]=[\mu_i^V]\), with exactly the plus signs from the oriented link theorem. Simultaneous filling imposes the actual slope words as relations by van Kampen. On the \(i\)-th ordered meridian pair their linear rows are \((a_i,b_i)\) and \((c_i,d_i)\), with no other meridians in those rows. Thus each such pair is killed integrally by a determinant-one block, and \(H_1\) of the actual closed oriented recipient is zero. Poincaré duality gives the full integral homology-sphere conclusion.

## 2. Actual based factorization into each finite target

Fix one actual basepoint in \(X\) and actual access paths to every cusp. In the corresponding based group each pair of peripheral elements commutes. By true van Kampen, a homomorphism of the exterior group into a target \(F\) factors through the new cap exactly when it kills every genuine attaching word in §1. Since the exponent of \(F\) divides \(L\), both true relations on the \(i\)-th pair reduce under any such homomorphism to the old single meridian conditions:
\[
 \rho((\mu_i^V)^{a_i}(\lambda_i^V)^{b_i})=\rho(\mu_i^V),
 \qquad
 \rho((\mu_i^U)^{d_i}(\lambda_i^U)^{c_i})=\rho(\mu_i^U).
\]
Indeed \(a_i,d_i\equiv1\bmod L\) and \(b_i,c_i\equiv0\bmod L\). Thus the same exterior homomorphisms factor through the new cap and through the actual old all-meridional cap, identified with \(M\) by restoration of its original tube at every component. This is unambiguous under genuine access-path conjugations, and establishes exact equality of the two pulled-back based Hom sets, including their images. This does not deduce presence or absence of arbitrary finite quotients from any homology computation.

For later geometric applications the actual two coordinates at each port tend to infinity as its own \(k_i\to\infty\): \(B_L\) has all positive entries and each row sum is at least two, so entries of its positive powers grow (or use its explicit two positive reciprocal eigenvalues, one bigger than one). Each port's true Euclidean slope length therefore tends to infinity on any fixed actual cusp metric. This is only a length observation here; any assertion about the simultaneous metric caps or about their Heegaard levels requires a separate proof.