# One real meridian orbit gives unbounded relative distance inside the same Heegaard splitting

## 1. A map of the original opposite handlebody whose two limiting laminations avoid the first disk closure

Let \(M=A\cup_\Sigma B\) be an actual strongly irreducible splitting of a closed orientable \(3\)-manifold, with \(\Sigma\) closed of genus \(g\ge2\). Fix this gluing and both inclusions once and for all. Let \(\mathcal{D}_A,\mathcal{D}_B\) be the two marked disk sets in the ordinary disjointness curve graph \(\mathcal C^1(\Sigma)\).

Choose an actual maximal collection of disjoint, pairwise nonparallel essential disks of \(B\) whose rims form a pants decomposition \(\mathcal P\) of \(\Sigma\). One construction cuts \(B\) by a complete nonseparating disk system and extends it by disks spanning circles in the spotted sphere of the cut ball, until the positive surface pieces are pants. Strong irreducibility means that **each** rim of \(\mathcal P\) meets each \(A\)-meridian. Thus \(\mathcal P\) is strongly irreducible in Luo's diagram definition on \(A\). [Luo, Theorem 1(a),(b) and Theorem 2.3](https://archive.ymsc.tsinghua.edu.cn/pacm_download/472/11388-Feng_Luo_112.pdf#page=1) applied in any fixed auxiliary hyperbolic surface metric \(h\) supplies \(K>0\) with
\[
   i(\mathcal P,d)\ge K\ell_h(d)\qquad(d\in\mathcal D_A).
\]
Consequently, if \(P_{\mathbf w}=\sum_{c\in\mathcal P}w_c c\) and all \(w_c>0\), then on every length-one representative \(\lambda\) of a point of \(\Lambda_A=\overline{\mathcal D_A}^{\,\mathcal{PML}}\) one has \(i(P_{\mathbf w},\lambda)\ge K\min_c w_c>0\). Indeed, first divide by length for curves and then pass to the limit using the continuous positive homogeneous hyperbolic length and continuous geometric intersection on measured laminations. The length-one representatives of \(\Lambda_A\) are compact. So each such \(P_{\mathbf w}\) lies in the open projective set
\[
   \Omega_A=\{[\mu]:i(\mu,\lambda)>0\text{ for every }[\lambda]\in\Lambda_A\};
\]
openness follows by compactness with both variables length-normalized. In particular, \(\Omega_A\cap\Lambda_A=\varnothing\).

Choose a pseudo-Anosov boundary mapping class \(\psi_0\) extending over the actual \(B\). [Hironaka, proof of Theorem 1.1, §3.1, pp. 320–321 and Figs. 1–2](https://www.math.fsu.edu/~hironaka/papers/hmod.pdf#page=6) gives handlebody examples in **every** \(g=m+1\ge2\), which transport to \(B\) by an identification of handlebodies. All actual disk twists \(T_c\), \(c\in\mathcal P\), also extend over \(B\), using their supporting disks. Set \(\tau=\prod_{c\in\mathcal P}T_c\) with all twists positive. The two invariant measured laminations \(\lambda_\pm^0\) of \(\psi_0\) are filling. For \(\lambda=\lambda_+^0\) or \(\lambda_-^0\),
\[
   [\tau^m\lambda]\longrightarrow \Big[\sum_{c\in\mathcal P}i(\lambda,c)c\Big]\quad(m\longrightarrow+\infty).
\]
In Dehn–Thurston coordinates based on the actual \(\mathcal P\), intersections \(x_c=i(\lambda,c)>0\) stay fixed and each twist coordinate changes by \(m x_c\); divide every coordinate by \(m\) and take the limit \(x_c/m\to0\), \(t_c/m+x_c\to x_c\). At zero intersection the nonnegative twist coordinate is exactly the cuff weight. This is the standard coordinate convention used in [Luo, Lemma 2.5(c)](https://archive.ymsc.tsinghua.edu.cn/pacm_download/472/11388-Feng_Luo_112.pdf#page=5). Both projective limits are in \(\Omega_A\). Fix one sufficiently large \(m\) and put \(\psi=\tau^m\psi_0\tau^{-m}\). This is an actual extendible \(B\)-mapping class; its two pseudo-Anosov limiting laminations are in \(\Omega_A\), hence outside \(\Lambda_A\).

## 2. Real one-disk partial stages, in either separating type

Fix **any** genuine essential disk \(E\subset B\), with rim \(b=\partial E\). Let \(\Psi:B\to B\) be an extension of \(\psi\), \(E_n=\Psi^n(E)\), \(b_n=\partial E_n\), and let \(W_n=A[b_n]\subset M\) be \(A\) together with the actual thick disk \(\nu E_n\) and a collar on its attaching side. This is the same original splitting and manifold for every \(n\): only the chosen thick disk changes. Cutting \(B\) along \(E_n\) gives actual remaining handlebody piece(s), and restoring them to \(W_n\) gives the original \(M\) with the original marking.

Write \(C_n\) for the compressionbody on the \(B\)-side of the actual relative splitting of \(W_n\) on \(\Sigma\). It is the small compressionbody \(\Sigma[b_n]\), with \(\Sigma\) the unchanged positive surface and negative surface(s) its physical compression at \(b_n\). By [Biringer–Vlamis, Proposition 2.6](https://arxiv.org/pdf/1508.02993#page=7), \(\mathcal D(C_n)=\{b_n\}\) if \(b\) separates; if \(b\) does not separate, every other disk rim bounds a punctured torus in \(\Sigma\) containing \(b_n\), hence is disjoint from \(b_n\). Thus
\[
 d_{\mathcal C}(\mathcal D_A,b_n)-1
       \ \le\ d_{\mathcal C}(\mathcal D_A,\mathcal D(C_n))
       \ \le\ d_{\mathcal C}(\mathcal D_A,b_n),
\]
with equality on the right if \(b\) separates.

More precisely, let \(s=\lim_n d_\mathcal C(a,\psi^n a)/n>0\) be the stable curve-graph translation length of \(\psi\); it is independent of \(a\). Then for each fixed \(b\),
\[
             d_{\mathcal C}(\mathcal D_A,\mathcal D(C_n))=ns+O_b(1).
\]
To see this, [Abrams–Schleimer, hypothesis H in Definition 2.2 and Theorem 1.1](https://arxiv.org/pdf/math/0306071#page=3) give \(d_{\mathcal C}(\mathcal D_A,\psi^n\mathcal D_A)=ns+O(1)\), since the two fixed projective laminations avoid \(\Lambda_A\). Fix any \(a\in\mathcal D_A\). By the triangle inequality and isometric invariance,
\[
 d(\mathcal D_A,\psi^n\mathcal D_A)-d(a,b)
 \le d(\mathcal D_A,\psi^n b)
 \le d(a,\psi^n a)+d(a,b).
\]
The point displacement is \(ns+O_a(1)\) by their [Displacement Lemma 5.1](https://arxiv.org/pdf/math/0306071#page=11), which gives the estimate. The set \(\psi^n\mathcal D_A\) is only a comparison in the curve graph; it is not a replacement of the original \(B\)-side.

In particular there are same-original proper one-disk stages of arbitrarily large relative distance, for each separating disk topological type present in \(B\) as well as the nonseparating type. The first negative boundary is the actual two-component compressed surface of genera \(j,g-j\) in the separating case and the actual connected genus-\(g-1\) surface in the nonseparating case. For sufficiently large \(n\) the proof of the [partial-meridian atlas](poincare-r03-actual-partial-meridian-atlas-gives-aspherical-proper-stages.md) therefore applies using the actual retained relative distance directly: [Scharlemann's compact distance theorem](https://arxiv.org/pdf/math/0410278#page=8) applies to each \(W_n\) itself. Accordingly \(W_n\) is irreducible and boundary-incompressible, with no essential annulus or torus, and its compact hyperbolization has the prescribed geodesic and/or toral ends as appropriate to that boundary. If the original \(M\) is simply connected, the [marked short-restoration theorem](poincare-r03-hyperbolic-partial-meridian-stages-force-a-marked-short-restoration-sequence.md) applies to each such \(W_n\) in its **own** hyperbolic metric. Nothing here says that the next restored stage stays high distance uniformly in \(n\), or compares meridian lengths across different \(W_n\). No lower bound on the distance of the original closed splitting beyond strong irreducibility, least-genus hypothesis, or recognition of \(M\) is used.