# An actual positive-genus simple threefold bridge level has a conditional weighted anti determinant replacement theorem

**R585 — exact integral algebra conditional only on a genuine anti-level congruence image.** Supply the actual two-IHS simple threefold bridge presentation and simultaneous base-plus-ramification identity kernel of [the structural anti-lattice theorem](poincare-r03-an-actual-positive-genus-simple-threefold-bridge-level-has-an-integral-weighted-anti-lattice-and-exact-double-homology-quotient.md). Let the base Heegaard genus be \(h\ge1\), the bridge number \(b\ge3\), and \(m=h+b-1\). Suppose the actual ordinary double branch \(W\) has odd order \(D=|H_1(W;\mathbb Z)|\) with three-primary group \(C_3\) (the actual three-primary-elimination move can arrange this condition without changing either ambient manifold or its ramified knot). Suppose also the actual anti symplectic image of the both-lift simultaneous identity kernel contains the principal congruence subgroup of its integral weighted lattice at one level \(M=2^a3^e\), \(a,e\ge1\). This latter arithmetic image premise is not proved here.

Then for every nonzero integer \(d\equiv D\pmod{4M}\) there is an actual genuine marked bridge re-gluing retaining the supplied actual oriented target \(Y\), irregular source \(Q\), and ramified knot \(B\), so that the new actual double and regular closures satisfy
\[
                   H_1(W_d;\mathbb Z)=C_{|d|},\qquad
                   H_1(N_d;\mathbb Z)=C_{|d|/3}.
\]
In particular a signed target \(d=\pm3\) meeting that residue gives an integral homology sphere regular closure with the true ramified knot preserved, including any supplied disk normalization. No claim that an arbitrary starting presentation already satisfies that residue, that the assumed geometric congruence image is automatic, or that determinant three recognizes either ambient manifold is made.

## 1. The actual weighted disk lattices and a congruence-adapted lower block

Use the exact anti quotient of the structural theorem:
\[
             H_1(W;\mathbb Z)=L^-/(A^-+B_0^-).
\]
Its two actual anti disk lattices are primitive maximal weighted Lagrangians in the integral anti lattice \(L^-\). The structural theorem, §3, gives a genuine integral weighted symplectic completion of each. Write
\[
                D_0=\operatorname{diag}(2I_h,I_{b-1}),\qquad
                J_{D_0}=\begin{pmatrix}0&D_0\\-D_0&0\end{pmatrix}.
\]
Choose anti coordinates from the weighted completion of the actual first disk lattice \(A^-\), making it the first coordinate summand. Choose the adapted basis of the actual second disk lattice \(B_0^-\) afforded by its own weighted completion, expressed in these coordinates by the column matrix \(Z=\binom{X}{Y_0}\). Its first \(h\) columns pair evenly with the entire anti lattice; the same property holds for the first \(h\) dual columns of its weighted completion. In these coordinates pairing evenly with all vectors means precisely that the coordinates in the weight-one positions in *both* blocks are even. In particular \((Y_0)_{K,H}\equiv0\pmod2\), where \(H\) denotes the first \(h\) coordinate indices and \(K\) the last \(b-1\). The actual quotient above is \(\operatorname{coker}Y_0\); by changing the sign of one basis column and its paired dual column, arrange \(\det Y_0=D>0\). Its reduction modulo two is invertible and preserves the subspace spanned by the \(H\) coordinate indices. Its reduction modulo three has rank \(m-1\), because its actual cokernel has three-primary group \(C_3\).

We make integral *coordinate and disk-basis changes* (not assumed to be geometric re-gluings) to obtain
\[
                    Y_0\equiv\operatorname{diag}(1,\ldots,1,D)
                                  \pmod{4M}.
\]
Here the last selected position is a weight-one index, which exists since \(b-1\ge2\). Over the two-primary factor of \(\mathbb Z/(4M)\), use only right column multiplication by
\[
                 V_2=Y_0^{-1}\operatorname{diag}(1,\ldots,1,D),
\]
a determinant-one matrix. It preserves the \(H\) coordinate subspace modulo two because both factors do. Over the three-primary factor, use determinant-one row and column operations to obtain the stated diagonal: its unit-pivot rank is \(m-1\); move each unit pivot to its next diagonal position by determinant-one signed swaps, normalize by a compensated unit scaling using one remaining row, and clear other entries by elementary additions. The last entry must be \(D\) modulo that primary factor by determinant one. A compensated scaling and signed swap are products of elementary additions over either local ring (by the familiar two-by-two unit shear decomposition). Consequently these determinant-one matrices, including \(V_2\), are products of elementary matrices over the finite local rings. CRT combines their factors by taking each operation's parameter zero in the other factor, and provides integral lifts \(U,V\in SL_m(\mathbb Z)\), with \(U\equiv I\pmod2\) and \(V_{K,H}\equiv0\pmod2\). For \(V_2\) itself this uses the same ordinary unit-pivot elimination for any invertible matrix of determinant one. The resulting lower matrix \(U Y_0 V\) has exactly the required reduction.

These operations are allowed as actual weighted lattice markings. The row change extends to the true integral weighted symplectic coordinate change
\[
                      \operatorname{diag}(D_0^{-1}U^{-{\mathsf T}}D_0,U),
\]
which fixes the first coordinate Lagrangian: integrality follows from \(U\equiv I\pmod2\), and the two blocks have the required weighted pairing. The column change replaces the genuine \(B_0^-\) basis by \(ZV\). Its old complementary basis can be replaced by its right product with \(D_0^{-1}V^{-{\mathsf T}}D_0\). This is integral and unimodular because \(V\) preserves the \(H\) subspace modulo two (the potentially half-integral entries would be the \(H,K\) block of \(V^{-{\mathsf T}}\), which is even). These two new column systems retain the actual weighted cross pairing \(D_0\), and both remain isotropic. The first \(h\) disk columns still pair evenly with the whole lattice, since they are combinations of the old weight-two columns and even multiples of the others; the same holds for the first \(h\) complementary columns, either from their weighted completed Gram matrix or from the stated basis change. Thus the adapted basis property is retained. Principal congruence conditions are unchanged under conjugation by such a genuine integral weighted symplectic coordinate change.

Use \(Y_0,X,Z\) below in these new integral adapted markings, and \(C\) for a genuine weighted complementary column basis to this old \(Z\). In particular
\[
           Z^{\mathsf T}J_{D_0}C=D_0,\qquad C^{\mathsf T}J_{D_0}C=0.
\]

## 2. Exact integral isotropic replacement within the weighted orbit

Set \(Y_1=\operatorname{diag}(1,\ldots,1,d)\) over the integers. Write \(d_i=(D_0)_{ii}\) and \(y_i=(Y_1)_{ii}\). The actual old isotropy relation is \(X^{\mathsf T}D_0Y_0=Y_0^{\mathsf T}D_0X\). Using the preparation modulo \(4M\) and \(d\equiv D\pmod{4M}\), it yields
\[
                           d_i y_i X_{ij}\equiv d_j y_j X_{ji}
                                        \pmod{4M}.
\]
Construct an integral \(X_1\equiv X\pmod{2M}\) satisfying these weighted equalities exactly, as follows. If neither index is last, the weights are \(1,2\). Equal weights give the required symmetric residues modulo \(2M\) (divide the modulus \(4M\) by at most two); choose one common lift for the pair. Unequal weights require one entry twice the other; choose the free entry congruent to the old one modulo \(4M\), and its forced counterpart is congruent by the displayed congruence. If \(i<m,j=m\), the last weight is one. The equation is
\[
                         d_i (X_1)_{im}=d (X_1)_{mi}.
\]
When \(d_i=1\) choose the right-hand entry freely congruent modulo \(4M\). When \(d_i=2\) its chosen entry \((X_1)_{mi}\equiv X_{mi}\pmod{4M}\) is even by the old congruence and the oddness of \(d\); divide \(d(X_1)_{mi}\) by two to obtain the other entry, preserving congruence modulo \(2M\). The diagonal entries individually require no isotropy correction.

Choose \((X_1)_{mm}\equiv X_{mm}\pmod{2M}\) prime to \(d\). This is possible as follows. The only prime dividing both \(d\) and \(2M\) is three, because \(d\equiv D\pmod{4M}\) and \(D\) is odd. Modulo three the last lower column of the old \(Y_0\) vanishes and the others have unit pivots; all \(d_i\) are units there. The genuine old isotropy forces \(X_{im}=0\pmod3\) for \(i<m\). The actual old primitive Lagrangian has full rank modulo three, so \(X_{mm}\) is a unit modulo three. For each other prime dividing \(d\) choose \((X_1)_{mm}\equiv1\) modulo that prime by CRT independently of its residue modulo \(2M\). This gives the indicated unit. Choose all other diagonal lifts arbitrarily congruent to their old entries.

The actual candidate integer column matrix \(Z_1=\binom{X_1}{Y_1}\) is a primitive rank-\(m\) isotropic lattice in \(L^-\). Isotropy is the exact weighted equation imposed. Over primes not dividing \(d\) it has full rank from \(Y_1\); over any prime dividing \(d\) its first \(m-1\) columns have the lower unit pivots and its last column has upper last entry \((X_1)_{mm}\) a unit. This gives full rank modulo every prime, and hence integral primitivity by Smith reduction. Its quotient against the first coordinate Lagrangian is \(C_{|d|}\). Since \(Z_1\equiv Z\pmod{2M}\), its first \(h\) columns still pair evenly with the whole weighted lattice.

It remains to transport this new integral Lagrangian by an actual weighted symplectic matrix congruent to identity, not just some rational symplectic matrix. The pairing image of the new primitive column lattice is exactly
\[
                       Z_1^{\mathsf T}J_{D_0}\mathbb Z^{2m}
                                     =D_0\mathbb Z^m.
\]
Indeed it is contained there by the even pairings of the first \(h\) columns. Since \(Z_1\) is primitive, complete its columns to any unimodular integral basis \((Z_1,C_*)\) of the lattice, not yet symplectic. Its Gram matrix has block form \(\left(\begin{smallmatrix}0&P\\-P^{\mathsf T}&K_*\end{smallmatrix}\right)\), so its determinant is \((\det P)^2\), where \(P=Z_1^{\mathsf T}J_{D_0}C_*\). This determinant equals the ambient Gram determinant \((\det D_0)^2\). Thus the pairing image, generated by these \(P\)-columns, has index \(2^h\), precisely the index of the displayed containing sublattice. They are equal. This proves the needed full integral weighted pairing assertion without assuming a unimodular anti form.

The integer matrix \((D_0-Z_1^{\mathsf T}J_{D_0}C)/M\) has all entries even because \(Z_1\equiv Z\pmod{2M}\). In particular its columns lie in \(D_0\mathbb Z^m\). Choose an integral \(E\) solving
\[
              Z_1^{\mathsf T}J_{D_0} E
                          =(D_0-Z_1^{\mathsf T}J_{D_0} C)/M ,
\]
using the precise pairing image just proved. Put \(C_1=C+ME\), so the new cross pairing is exactly \(D_0\). Write \(K_1=C_1^{\mathsf T}J_{D_0}C_1\). It is alternating, each entry is divisible by \(M\), and its \((i,j)\) entries for \(i,j\le h\) are divisible by \(2M\): expand it as
\[
                 M(E^{\mathsf T}J_{D_0} C+C^{\mathsf T}J_{D_0}E)
                            +M^2 E^{\mathsf T}J_{D_0}E .
\]
The first \(h\) columns of the old \(C\) pair evenly with every vector by its true weighted Gram matrix, and \(M\) is even. These facts give precisely the required extra factor two for those entries. Therefore \(K_{1,ij}/M\) is divisible by \(\gcd(d_i,d_j)\) for every pair. Choose a matrix \(P_1\) all of whose entries are multiples of \(M\) and satisfying
\[
                             D_0P_1-P_1^{\mathsf T}D_0=K_1
\]
by the explicit entrywise integer equation. Set \(C'=C_1+Z_1P_1\). Then
\[
    Z_1^{\mathsf T}J_{D_0}C'=D_0,\qquad
    (C')^{\mathsf T}J_{D_0}C'=0,\qquad C'\equiv C\pmod M.
\]
The first two equalities are the direct weighted cross-pairing and alternating correction calculation. The assembled columns \((Z_1,C')\) now have precisely the ambient weighted Gram matrix, so their integral determinant has absolute value one by comparing the Gram determinants. They form an integral basis. The actual integral weighted symplectic map comparing \((Z,C)\) to \((Z_1,C')\) is congruent to identity modulo \(M\) and maps the old second Lagrangian to the new one. Return to the original anti coordinate marking by conjugation to obtain the same congruence. This proves the requisite arithmetic weighted replacement.

For clarity this congruence also satisfies the exact discriminant gluing to the full double lattice: \(M\) is even, hence its anti action is identity on the discriminant group as in §1 of the structural theorem, and extends integrally with identity on the positive lattice. The next step uses geometric realization by the actual kernel, not this extension condition as a substitute for it.

## 3. Actual marked realization and the claimed quotient

By the supplied congruence-image hypothesis, the constructed true anti isometry is realized by a genuine both-lift element of the simultaneous base/ramification identity kernel. Perform its actual downstairs pure re-gluing at the chosen bridge level. After forgetting the downstairs branch marks it is identity up to isotope, and the actual irregular lift is identity relative to the ramification marks after forgetting only the pseudobranch. The true collar identifications thus preserve both actual oriented ambient manifolds \(Y,Q\) and the actual ramified knot \(B\). The actual base branch remains one knot, since the pure gluing preserves the endpoint pairing. The actual double bank disk lattices have the prescribed new anti lattice and unchanged positive transfer lattices. The anti quotient theorem therefore computes the new first integral homology as \(C_{|d|}\) from \(Y_1\); it entails no unaccounted two-primary index, since the actual resulting double branch over an IHS knot has finite odd homology. The genuine index-three sequence of the both-IHS degree-three cover now identifies \(H_1(N_d;\mathbb Z)\) with the index-three subgroup \(C_{|d|/3}\). This proves the claimed conditional realization, including the signed \(\pm3\) conclusion, without inferring either geometric congruence-image existence or a prescribed residue in an arbitrary initial presentation. \(\square\)