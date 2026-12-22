# Genuine reverse maps with an unrepairable supplied mixed twist defect

Keep the actual jointly onto marked Heegaard map \(\Phi:\Gamma\to P=F_A\times F_B\), \(g\ge2\), and the standard reverse setting of [the exact reverse-defect theorem](R363-reverse-abelian-kernel-comparison-and-exact-pairing-defect.md). Write \(G=\Gamma/[K,K]\), \(L=K_{\rm ab}\), \(R=\mathbb Z[P]\), and \(J_{\rm mix}=I_A\otimes I_B\). For **any supplied** actual reverse \(s:\Gamma_0\to G\), there is an actual finite endomorphism of \(G\) over \(P\), identity modulo \(J_{\rm mix}L\), whose postcomposition \(s'\) has nonzero reverse defect and cannot be repaired by any further target endomorphism over \(P\). Its defect has neither the invertible half-isotropic factorization in the cited theorem nor a nilpotent full defect operator. This shows that even the entire two pure planar comparisons cannot justify those strategies for an arbitrary supplied reverse map. It does not forbid finding a different better reverse independently.

## 1. A genuine nonzero compact pairing after mixed sign specialization

Take \(k=\mathbb F_3\) and let \(\chi:P\to k^\times\) send the named \(a_1,b_1\) to \(-1\), and all other basis letters to \(1\). Then \(\chi(r^*)=\chi(r)\), so the regular skew-Hermitian compact pairing specializes to an alternating \(k\)-bilinear form on \(L_\chi=k_\chi\otimes_R L\), using the right coefficient action through \(\chi\). This is exactly the pullback of the actual twisted surface intersection form along
\[
                  q:L_\chi\longrightarrow H_1(\Sigma;k_\chi).
\]
Indeed a true compact cycle maps to its finite marked cellular cycle in the local system. The actual equivariant primal/dual coefficient formula pairs translated visits with coefficient \(p q^{-1}\); evaluating \(\chi\) is exactly the paired local-system contribution, with inverse and original characters equal. Thus the true topological evaluation, not a formal associated graded, gives this pullback.

The homological five-term sequence for the actual extension \(1\to K\to\Gamma\to P\to1\) gives surjectivity of \(q\): \(K\) acts trivially on \(k_\chi\) and \(H_1(P;k_\chi)=0\) because both factor characters are nontrivial, their \(H_0\)'s vanish, and the product Künneth formula over \(k\) gives zero degree one. The actual surface pairing on this twisted \(H_1\) is nondegenerate by surface Poincaré duality and self-duality of the sign local system. Its dimension is \(2g-2>0\): both \(H_0,H_2\) vanish and the Euler characteristic is unchanged. In particular the radical of the specialized compact form is precisely \(\ker q\).

Choose a basis of that actual twisted surface \(H_1\) and its intersection-dual list. By surjectivity choose lifts of those lists to \(L_\chi\), then lift each to an actual compact integral class \(x_i,y_i\in L\) (each finite coefficient class in the tensor product is represented by one \(R\)-module element with integer scalar lifts). Write \(r=(a_1-1)(b_1-1)\in J_{\rm mix}\); its value in \(k\) is \(1\). Set \(X_i=-r x_i\), which belongs to \(J_{\rm mix}L\).

## 2. The actual endomorphism and the exact obstruction

Use the actual compact regular cocycles of the \(y_i\) on \(G\) to set
\[
                 d(g)=-\sum_i d_{y_i}(g)X_i,\qquad
                 \theta(g)=d(g)\,g .
\]
The scalar-to-\(L\) maps on the right are actual left \(R\)-linear, so this is a genuine crossed cocycle and an actual endomorphism over \(P\). Its kernel action on \(L\) is \(1+N\), where \(N(D)=\sum_i\mathcal F(D,y_i)X_i\), by the compact restriction convention. All outputs of \(d\) are in \(J_{\rm mix}L\), so \(\theta\) acts identically on the entire quotient \(G/(J_{\rm mix}L)\). It also acts identically on both larger planar-cover abelianizations: an element of \(J_{\rm mix}L\) maps to zero in either one by the corresponding coinvariant map \(L/I_B L\) or \(L/I_A L\). This preserves any original native planar normalization of the supplied reverse.

After specializing to \(k\), the actual \(X_i\) have images \(-x_{i,\chi}\). Pairing duality makes \(1+N_\chi\) the projection
\[
               D\longmapsto D-\sum_i \mathcal F_\chi(D,y_{i,\chi})x_{i,\chi}
\]
onto \(\ker q\) along the chosen basis lifts. In particular it is singular: each nonzero \(x_{i,\chi}\) is killed. Put \(s'=\theta s\). The kernel map \(S'_0\) specializes with image in \(\ker q\), so is also singular between the two equal-rank finite-dimensional specialized modules. By the exact identity of the reverse theorem,
\[
                     (1+B_{\omega'})_\chi=(S'_0)_\chi T'_\chi
\]
is singular. A genuine invertible half-isotropic factorization would specialize to a product of invertible endomorphisms, and a nilpotent \(B_{\omega'}\) would give an invertible \(1+B_{\omega'}\) by a finite geometric sum. Both are excluded. Any further actual target endomorphism over \(P\) can only postcompose the singular specialized \(S'_0\), never raise its rank. But a zero-defect reverse has actual kernel isomorphism by the checked zero-defect transfer theorem, hence remains invertible under specialization. Thus this specific supplied \(s'\) cannot be repaired by target postcomposition.

One can see the nonzero defect in the geometric pairing itself. By adjunction \(\mathcal F_{0,\chi}(T'_\chi C,D_0)=\mathcal F_\chi(C,(S'_0)_\chi D_0)=0\) for every compact \(D_0\), since the image is in the radical. Thus the exact defect pairing specializes to \(-\mathcal F_\chi(C,D)\), the negative of the genuine nonzero twisted form. All constructions above use finite actual cycles and true first-stage homomorphisms on the given splitting; no recognition or standardness of that splitting is assumed. A better reverse not obtained by postcomposing this particular one remains possible.

Independent analytic review checked actual twisted surface surjectivity and duality, finite compact lifts, the pure-quotient identity, and rank obstruction to further target endomorphisms. This is a countercontrol for the supplied degraded reverse, not an obstruction to every choice of reverse.
