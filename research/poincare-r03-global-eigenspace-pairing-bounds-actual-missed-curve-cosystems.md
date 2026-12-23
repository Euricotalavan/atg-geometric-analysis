# Marked integral eigenspaces bound actual disjoint curve systems missed by a kernel class

Use the genuine integral homology-sphere Heegaard marking and onto \(\Phi:\pi_1\Sigma\to F_A\times F_B\) in the [native coinvariant calculation](poincare-r03-global-native-cuff-punctured-tori-realize-the-common-kernel-coinvariants.md), §2. For an actual \(k\in K=\ker\Phi\), fix its normalized coinvariant matrix \(W\) modulo \(\mathbb Z I_g\), writing \(W=M^{\mathsf T}U\) in the real cuff bases. Let \(c_1,\ldots,c_t\) be actual pairwise disjoint essential nonseparating curves with independent homology classes, simultaneously missed by a representative of the actual free class of \(k\). For an integer \(n\), let \(m_n\) be the dimension over \(\mathbb Q\) of the right eigenspace of \(W\) at \(n\) (also the dimension of its left eigenspace), and let \(s_n\) be the rank of ordinary evaluation between those two spaces. Then each missed curve has a unique integer \(n_i\) in this fixed normalization and
\[
            \#\{i:n_i=n\}\le 2m_n-s_n,\qquad
            t\le\sum_{n\in\mathbb Z}(2m_n-s_n).
\]
In particular, if there is exactly one integral eigenvalue and it is algebraically simple, there is no such missed pair. No missed curve is produced by the presence of an eigenvalue.

## 1. A missed true curve fixes an integral eigenvalue and its two marked directions

Write the integral joint homology class of one \(c_i\) as \((u_i,v_i)\in H_A\oplus H_B\), in the actual cuff-image bases. The cut surface off a thin annular collar of that one nonseparating curve has connected complement, and it carries the stipulated loop. The [connected-complement tensor obstruction](poincare-r03-global-connected-complement-carriers-have-an-exact-mixed-tensor-support-obstruction.md), §1, supplies one integral tensor lift \(U'\) of its global coinvariant with \(U'\in W_A^S\otimes W_B^S\) for that true cut surface. Every constituent pure-coordinate vector is orthogonal in \(\Sigma\) to the genuinely missing \(c_i\). In the actual intersection form, a pure \(A\) vector \(x\) and pure \(B\) vector \(y\) in this tensor satisfy respectively
\[
                       x^{\mathsf T}M v_i=0,\qquad
                       u_i^{\mathsf T}M y=0.
\]
Thus \(v_i^{\mathsf T}M^{\mathsf T}U'=0\) and \(U'M^{\mathsf T}u_i=0\). Since \(M^{\mathsf T}U'=W-n_i I_g\) for an **integer** \(n_i\), this gives the exact two equations
\[
                 v_i^{\mathsf T}W=n_i v_i^{\mathsf T},\qquad
                 W(M^{\mathsf T}u_i)=n_i M^{\mathsf T}u_i.
\]
One of the two marked vectors is nonzero: a nonseparating \(c_i\) has nonzero homology and the true joint homology map and \(M\) are invertible. It makes \(n_i\) unique. Changing the scalar representative of \(W\) merely translates all these integer labels by the same amount.

In general these individual integer shifts need not be inferred to be the same. In particular the complement of a whole cut co-system is a collection of annuli, not one connected complement. If instead the representative is supplied in a **single actual connected-complement carrier** \(S\) disjoint from all the \(c_i\), orthogonality holds for every \(i\) on the same actual tensor lift from that one \(S\). In that additional case the integer \(n_i\) is the same for all of them.

## 2. Isotropy bounds the number at each one integer

Use the coordinate isomorphism \((u,v)\mapsto(z,v)=(M^{\mathsf T}u,v)\) over \(\mathbb Q\). In these coordinates the actual signed surface intersection is
\[
          \omega\big((z,v),(z',v')\big)=z^{\mathsf T}v'-(z')^{\mathsf T}v.
\]
All the actual homology vectors of the stated curve system are independent and pairwise orthogonal by disjointness. Those with \(n_i=n\) lie by §1 in the direct sum of the right and left eigenspaces at that integer, of total dimension \(2m_n\). The restriction of \(\omega\) there has rank \(2s_n\), by its two evaluation blocks. Its radical has dimension \(2m_n-2s_n\); after dividing it out, an isotropic subspace of the remaining symplectic space has dimension at most \(s_n\). This proves the groupwise bound and its sum. It uses the true isotropic homology span, not merely independence of a chosen list of algebraic eigenvectors.

For an algebraically simple eigenvalue, evaluation of a nonzero left eigenvector on a nonzero right eigenvector is nonzero. Otherwise the right eigenvector lies in \(\operatorname{im}(W-nI_g)\), the annihilator of the left kernel, and has a length-two generalized-eigenvector chain, contrary to algebraic simplicity. Thus \(m_n=s_n=1\) there, giving at most one missed independent curve for each such integer. No conjugacy, isotope, or geometric disjointness is inferred in the reverse direction.