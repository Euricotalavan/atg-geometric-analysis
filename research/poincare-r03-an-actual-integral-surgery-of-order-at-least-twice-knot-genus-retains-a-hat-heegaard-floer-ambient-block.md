# An actual integral surgery of order at least twice knot genus retains a hat Heegaard Floer ambient block

Let \(K\) be a genuine knot of positive Seifert genus \(g\) in an oriented integral homology sphere \(Y\). Work with \(\mathbb F_2\) coefficients. For an actual nonzero preferred integer surgery of order \(n\ge2g\), at least \(n-2g+1\) distinct \(\operatorname{Spin}^c\) structures on the genuine filled manifold have hat Heegaard Floer rank exactly \(\dim\widehat{HF}(Y;\mathbb F_2)\). Consequently
\[
 \dim\widehat{HF}(Y_{\pm n}(K);\mathbb F_2)
       \ \ge\ (n-2g+1)\dim\widehat{HF}(Y;\mathbb F_2)+(2g-1).
\tag{1}
\]
In particular, if the **whole actual recipient** is supplied to be a Heegaard Floer L-space over \(\mathbb F_2\), the actual \(Y\) is a Heegaard Floer L-space over \(\mathbb F_2\). This is a statement about an actual arbitrary integral-homology-sphere ambient; it does not assume \(Y=S^3\), require \(Y\) to be an instanton L-space, or identify the two Floer theories.

## 1. Genuine knot Floer genus bound and the hat tail maps

Take the genuine doubly-filtered knot Floer complex \(C=CFK^\infty(Y,K;\mathbb F_2)\) with its actual preferred longitude normalization. Use the arbitrary-ambient adjunction inequality [Ozsváth--Szabó, *Holomorphic disks and knot invariants*, Theorem 5.1, physical p.28](https://arxiv.org/pdf/math/0209056#page=28): every nonzero hat knot Floer grading \(a=\langle c_1,[\widehat F]\rangle/2\) has \(|a|\le g\) for the actual capped Seifert surface. The corresponding associated graded complex at each fixed pair \((i,j)\) has homology \(\widehat{HFK}(Y,K,j-i)\), by translating the true \(U\)-coordinate to \(i=0\). In particular every such graded part of Alexander value outside \([-g,g]\) is acyclic. This uses genuine Seifert genus, not the degree of an arbitrary polynomial.

Use the hat version of the actual integer surgery mapping cone [Ozsváth--Szabó, *Knot Floer homology and integer surgeries*, §4.3, physical p.28](https://msp.org/agt/2008/8-1/agt-v8-n1-p05-p.pdf#page=28) for an actual integral homology sphere. Their plus maps are defined on physical p.2, and their hat variants and truncations on physical pp.25--26. In the hat case the source complex and target are
\[
             \widehat A_s=C\{\max(i,j-s)=0\},\qquad
             \widehat B=C\{i=0\}.
\]
These are the usual genuine subquotient complexes for the actual filtered differential. The maps \(\widehat v_s,\widehat h_s:\widehat A_s\to\widehat B\) are the vertical and horizontal projections: the latter is followed by the \(U^s\) identification of \(C\{j=s\}\) with \(C\{j=0\}\) and the genuine horizontal-to-vertical Heegaard Floer chain equivalence.

We need exact finite genus thresholds on homology, not a statement valid only for an unspecified large surgery.

If \(s\ge g\), projecting \(\widehat A_s\) onto the vertical subset \(C\{i=0,j\le s\}\) has kernel the horizontal subset \(C\{i<0,j=s\}\). This kernel is acyclic: filter at fixed \(j=s\) by \(i\); every graded piece has Alexander value \(s-i>g\), hence zero homology from the genuine adjunction bound. The filtration is finite for a fixed \(j\) because \(CFK^\infty\) is finitely generated over the Laurent \(U\)-ring. Similarly inclusion \(C\{i=0,j\le s\}\to C\{i=0\}\) has acyclic quotient since its graded pieces have \(j>s\ge g\). These two actual maps are quasi-isomorphisms, so \((\widehat v_s)_*\) is an isomorphism onto the genuine \(\widehat{HF}(Y)\). If \(s>g\), the actual horizontal projection separately factors through \(C\{i\le0,j=s\}\), which is acyclic because \(s-i\ge s>g\). Thus \((\widehat h_s)_*=0\) for \(s>g\).

Likewise if \(s\le-g\), projecting onto \(C\{i\le0,j=s\}\) has kernel \(C\{i=0,j<s\}\), acyclic by Alexander values \(j<-g\). The omitted horizontal quotient \(C\{i>0,j=s\}\) is acyclic by Alexander values \(s-i<-g\). The whole horizontal projection and subsequent chain equivalence thus induce an isomorphism \((\widehat h_s)_*\). For \(s<-g\), the vertical projection factors through the acyclic \(C\{i=0,j\le s\}\), so \((\widehat v_s)_*=0\). This establishes all four tail consequences directly in the actual filtered complex, without assuming that its generators rather than homology already lie in the genus strip. The boundary cases \(s=g,-g\) are intentionally left unrestricted for the other projection.

## 2. Exact ambient block in the arbitrary-IHS positive integer mapping cone

First take the actual positive integer surgery \(n\ge2g\). The hat surgery theorem just cited identifies the genuine \(\widehat{HF}(Y_n(K),[i])\) with the homology of the mapping cone over the direct sums
\[
 \bigoplus_{s\equiv i\bmod n}\widehat A_s
       \ \longrightarrow\ \bigoplus_{s\equiv i\bmod n}\widehat B_s
\]
where \(\widehat B_s=\widehat B\), and source \(s\) has vertical map to target \(s\) and horizontal map to target \(s+n\). This is the arbitrary-integral-homology-sphere theorem; its proof of the hat version is in §4.3 and its genuine tail truncations in Lemma 4.3. No \(S^3\)-specific surgery inequality is invoked.

Choose any integer \(s_0\in[g,n-g]\), and write the index class as \(s_k=s_0+kn\), \(k\in\mathbb Z\). For \(k\ge0\), \(s_k\ge g\); for \(k\le-1\), \(s_k\le-g\). Put \(V=\widehat{HF}(Y;\mathbb F_2)\). By §1 every actual source homology in this index class is isomorphic to \(V\), using its vertical isomorphism for \(k\ge0\) and horizontal isomorphism for \(k\le-1\). Moreover:

* Each source \(k\ge1\) maps only to target \(k\) by an isomorphism on homology, since \(s_k>g\).
* Each source \(k\le-2\) maps only to target \(k+1\) by an isomorphism on homology, since \(s_k<-g\).
* Source \(k=0\) maps to target \(0\) by an isomorphism, and may also map to target \(1\).
* Source \(k=-1\) maps to target \(0\) by an isomorphism, and may also map to target \(-1\).

Consequently the true map on direct-sum homology is surjective. The tail targets \(k\ne0\) have their own isomorphism sources, and target zero can be produced from source zero and corrected at the tail target one. For a kernel vector the central equation is precisely
\[
       (\widehat v_{s_0})_*(x_0)+(\widehat h_{s_{-1}})_*(x_{-1})=0 .
\]
Both displayed maps are isomorphisms, so the genuine central choices form one copy of \(V\). The other source slots are uniquely determined by the possible contributions to targets \(1,-1\), and are zero elsewhere. In particular these are true finitely supported vectors in the stated direct sums, not an inappropriate product completion. The kernel has dimension \(\dim V\), cokernel zero. The mapping-cone homology exact sequence thus gives
\[
                 \dim\widehat{HF}(Y_n(K),[s_0])=\dim V
                              \quad(g\le s_0\le n-g).
\]
All these \(n-2g+1\) integer representatives belong to distinct residues modulo \(n\) since \(g\ge1\). Each of the other \(2g-1\) genuine \(\operatorname{Spin}^c\) summands of the filled rational homology sphere has rank at least one by its ordinary Heegaard Floer Euler characteristic. This gives (1) for positive surgery. Negative surgery follows by reversing the actual ambient and knot-pair orientation, using the genuine Heegaard Floer orientation duality of hat ranks; its genus is unchanged.

An actual rational homology sphere is an \(\mathbb F_2\) Heegaard Floer L-space when its hat rank equals its homology order. If the actual recipient has this property, (1) with \(n-2g+1>0\) forces \(\dim\widehat{HF}(Y;\mathbb F_2)=1\), which is exactly the L-space property of the genuine integral homology sphere \(Y\).

## 3. Conditional bridge in the actual zero-endpoint two-prime instanton branch

Suppose the genuine rank-minimal two-prime integer instanton-surgery branch has the actual normalized polynomial
\[
                  \Delta_K(t)=T_{p,q,\mathrm{sym}}(t)P(t^q)
\]
with endpoint \(\eta=0\), \(d=\deg P\), \(p>q>1\), \((p,q)=1\). Assume the genuine positive-genus exterior is irreducible, so the [actual arbitrary-IHS rank-one rational instanton theorem, §3](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md#3-actual-fibred-exterior-under-the-stated-irreducibility-guard) identifies its **actual** genus with its Alexander radius. The actual genus is thus
\[
                     g=(p-1)(q-1)/2+qd.
\]
The genuine normalized local support bound gives \(2d-1<p/q\) (for \(d=0\) it is automatic); hence
\[
                 pq-(2g-1)=p-(2d-1)q>0,\qquad pq\ge2g.
\]
This is an actual integer surgery exactly within the proven hat genus range. If in addition the **whole actual recipient** is supplied as a Heegaard Floer L-space over \(\mathbb F_2\), the actual rank-one instanton original thus also has the Heegaard Floer L-space property. This applies in particular to the canonical actual zero-endpoint lens or noncyclic polynomial branches whenever that independent Heegaard Floer recipient premise holds. It does not assume that an unknown integral-homology-sphere summand of the recipient has minimal Heegaard Floer rank merely from instanton rank or from an abstract trivial group. The odd endpoint \(\eta=1\) is not covered by this degree argument, and no general implication from instanton rank to Heegaard Floer rank is asserted.
