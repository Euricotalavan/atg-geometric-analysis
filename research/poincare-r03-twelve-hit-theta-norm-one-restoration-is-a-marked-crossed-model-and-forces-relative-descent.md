# An actual norm-one twelve-hit theta restoration has the crossed two-block model

Use the actual four-cusp theta–theta retained chart of the [twelve-hit classification](poincare-r03-genus-two-twelve-hit-separating-filling-pairs-have-two-actual-four-cusp-charts.md), with its four actual geometric bases \((x,y),(u,v),(q,p),(r,s)\). If one of the four **specified original** restoring meridians has Eisenstein norm one, carry it to \(x\) on the true \(U\)-cusp by the [actual short-slope normal forms](poincare-r03-twelve-hit-theta-exterior-has-three-true-short-restoration-normal-forms.md), transporting the other three original meridians simultaneously. Then the actual three-cusp partial filling has the same crossed two-block model as the [eight-hit diagonal restoration](poincare-r03-eight-hit-diagonal-cusp-restoration-gives-a-physically-marked-two-block-graph-manifold.md), but in the different exact peripheral basis below. In particular, if the original closed manifold is simply connected, one of the original named four cores has solid-torus exterior, and the original genus-two splitting has a true stabilizing disk pair before the last core is restored.

## 1. The three actual cusp markings

After the specified \(x\) restoration, the first actual compressionbody has group \(\langle y\rangle *\langle u,v\mid[u,v]=1\rangle\); the opposite actual small toral compressionbody still has its sole disk class \(b\), by [Biringer–Vlamis, Proposition 2.6](https://arxiv.org/pdf/1508.02993#page=7). In that true free product the actual \(b\)-rim reads
\[
  v y(uv)y(uv^{-1})y^{-1}(uv)^{-1}y^{-1}u^{-1},
\]
a reduced nontrivial word. In particular the actual same-level relative distance is at least one: a common meridian class would have made the displayed element trivial. The partial filling is therefore irreducible, by [Scharlemann, Theorem 3.1](https://arxiv.org/pdf/math/0410278#page=8) applied to an essential sphere.

Put \(F=uv^{-1},\ K=yuv,\ h=K^2\). The actual relation after \(x=1\) is \(v\,y(uv)y\,u=u\,y(uv)y\,v\). Because \([v,F]=1\) and \(y(uv)y=h(uv)^{-1}\), this is exactly \([h,F]=1\), with the true old torus relation now \([v,F]=1\). The inverse substitutions \(u=Fv,\ y=K(uv)^{-1}\) show there is no extra relation. In the genuine partial filling the exact presentation is thus
\[
 \langle F,K,v\mid [F,K^2]=[F,v]=1\rangle .
\]
The port \(V\) is literally \((u,v)=(vF,v)\). For \(W\), the same conjugation by \(u^{-1}\) on both original cusp generators gives
\[
 (q,p)\rightsquigarrow (h,(KF)^{-1}).
\]
Indeed \(q=u\,y(uv)y\,v\) and \(p=u^{-1}y^{-1}u^{-1}\) after \(x=1\), and \(KF=yu^2\). Conjugate this **whole** \(W\) subgroup further by \(K^{-1}\), yielding \((h,(FK)^{-1})\). On the independent genuine \(W'\) cusp the same one conjugation by \(u^{-1}\) on \(r=u\,y(uv)y,\ s=uv^{-1}\) gives \((h v^{-1},F)\). No comparison separately conjugates the two slope generators of one cusp.

Write the canonical comparison bases as
\[
       V:(v,F),\qquad W:(q_0,q_0h^{-1})\text{ with }q_0=FK,\qquad W':(h v^{-1},F).
\]
These are exactly the marked groups of the two-block model in §1 of the diagonal theorem, with \((k,L,m,h)=(F,K,v,K^2)\). Its \(E\) block is the actual annulus-base Seifert space with one order-two exceptional fibre and regular fibre \(h\), and its \(P\times S^1\) block has fibre \(F\). Both match on the actual inner group \(\langle F,h\rangle\) exchanging one fibre with the other block's base direction. That model is compact orientable irreducible and sufficiently large, with the three boundary tori injective, as verified by its real internal torus and block normal form in the diagonal theorem. The true peripheral pair substitutions above carry each genuine full boundary group of this irreducible partial filling isomorphically to the corresponding marked boundary group of the model. [Waldhausen, Corollary 6.5, printed p. 80](https://homepages.math.uic.edu/~kauffman/Waldhausen.pdf#page=26) therefore gives a homeomorphism in the indicated simultaneous markings.

## 2. Original one-core descent under the supplied norm-one condition

For the three actual prescribed remaining meridians \(u^\kappa v^\lambda,\ q^\gamma p^\delta,\ r^\mu s^\nu\), their signed coordinates in the comparison bases are precisely
\[
 (\kappa_0,\lambda_0)=(\kappa+\lambda,\kappa),\quad
 (\gamma_0,\delta_0)=(\gamma-\delta,-\gamma),\quad
 (\mu_0,\nu_0)=(\mu,\nu).
\]
Each matrix is unimodular. In particular the crossed model distances in the notation of the diagonal theorem are
\[
 A=|\delta|,\qquad B=|\kappa+\lambda|,\qquad C=|\mu|,\qquad D=|2\gamma-\delta|.
\]
Dependence on the other three **actual** slopes is retained, including the zero-fibre cases. The simply-connected crossed-model argument in the [actual eight-hit one-core proof](poincare-r03-original-eight-hit-closure-has-an-actual-solid-torus-one-core-stage-and-relative-destabilization.md), §1, uses just this marked physical model: \(A=0\) fails mod two; a pants fibre fill at \(B=0\) or \(C=0\) splits off an actual capped genus-one summand, and the other side caps to a genuine solid torus; for \(A=1\) the induced remaining torus distance is \(D>0\), leaving a three-order pants completion; for \(A\ge2\) one of \(B,C\) must be one, and the genuine internal filling on \(E\) is regular. In each allowed case it restores exactly two of the three actual remaining tubes and leaves a true solid torus with the last named original tube still omitted, as in that proof. These are operations on the marked crossed model, so their inverse images are exactly restorations in the present theta exterior, not new surgery slopes on \(M\).

The unchanged genus-two level in that actual one-core exterior is a relative splitting of a solid torus, with all the original opposite handlebody on one side and one actual genus-one negative torus on the other. The same [Waldhausen relative meridian-pair argument](https://pub.uni-bielefeld.de/download/1782178/2313707/Waldhausen_020.pdf#page=8) gives an actual stabilizing pair disjoint from the remaining last tube and surviving its original restoration. The final gluing of two true solid tori and zero first homology also identifies the original manifold as \(S^3\). No result here forces a norm-one meridian among the four true slopes: the genuine first reductions of norms three and seven are separate branches.