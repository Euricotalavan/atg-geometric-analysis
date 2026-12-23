# Actual genus-two knots in a rank-one integral homology sphere cannot have \(|\nu^\#|=2\)

Let \(K\) be a genuine knot of Seifert genus two in an actual integral homology sphere \(M\) with \(\dim I^\#(M)=1\). In its actual homological framing the general Baldwin–Sivek rank parameters satisfy \(|\nu^\#|\ne2\). In particular the genus-two, excess-two alternative \((r,|\nu|)=(4,2)\) of the [native one-tail theorem](poincare-r03-one-tail-excess-two-fiber-genus-and-native-trace-bound.md) disappears, leaving \((5,3)\). This is a particular genus/rank exclusion, not an arbitrary-ambient version of the \(S^3\) parity or concordance theorems.

## 1. The true short surgery tower

Orient so \(\nu=2\) (the rank formula under reversing \(M\) and changing the sign of integer surgery switches the two tails). Write \(M_n\) for actual \(n\)-surgery in the given pair and \(X_n:M\to M_n\) for its trace. The nonzero-integer ranks are \(r+|n-2|\) by [Baldwin–Sivek II, Remark 6.3](https://arxiv.org/pdf/2206.11531#page=24). The ranks for \(n=-1,1,2,3\) are therefore \(r+3,r+1,r,r+1\). The actual framed surgery triangles from negative and positive neighbors, with either bundle at the zero filling, force both zero-filling ranks to be \(r+2\): each value differs by at most one from both odd neighbors. These triangles are the general-ambient [Baldwin–Sivek I, Theorem 2.4](https://arxiv.org/pdf/2004.08699#page=11) and the \(\lambda=0\) twisted zero triangle of [II, eq. (3.3)](https://arxiv.org/pdf/2206.11531#page=9). Use the latter and let
\[
\widetilde F_0:I^\#(M)\to I^\#(M_0,\mu),\quad
\widetilde G_1:I^\#(M_0,\mu)\to I^\#(M_1)
\]
be its first two maps. The maps \(F_n:I^\#(M)\to I^\#(M_n)\) and \(G_{n+1}:I^\#(M_n)\to I^\#(M_{n+1})\), for \(n=1,2\), use the standard untwisted triangles. Then \(\widetilde G_1\) and \(G_2\) are surjective with one-dimensional kernels, \(F_1\ne0\), and \(G_3\) is injective. Thus
\[
\dim\ker(G_3G_2\widetilde G_1)=2.
\]

Let \(z\ne0\) span \(I^\#(M)\). The general [decomposition theorem, Baldwin–Sivek, *Instantons and L-space surgeries*, Theorem 1.16](https://arxiv.org/pdf/1910.13374#page=5) splits the actual cobordism maps. On \(X_n\) label summands by \(s_{n,i}([\Sigma_n])=2i-n\), where \(\Sigma_n\) is the genus-two surface capped in the actual \(n\)-trace. Write \(y_i=\widetilde F_0(s_{0,i})(z)\) and \(z_{n,i}=F_n(s_{n,i})(z)\). Only \(|i|\le1\) is possible for \(y_i\): its actual target generalized eigenspace for \(\mu(\widehat\Sigma)\) has eigenvalue \(2i\), and the genus-two surface \(\widehat\Sigma\) in \(M_0\) gives the [adjunction bound, Theorem 2.25](https://arxiv.org/pdf/1910.13374#page=17). By [Baldwin–Sivek II, Theorem 2.1](https://arxiv.org/pdf/2206.11531#page=7), \(y_i\ne0\) iff \(y_{-i}\ne0\): its absolute grading operators are invertible, and on the one-dimensional source each is multiplication by a nonzero scalar; no chosen \(S^3\) degree of \(z\) is needed.

In the actual local handle registration \(X_n\cup W_{n+1}=X_{n+1}\#\overline{\mathbb{CP}}^2\), where \(W_{n+1}\) is the meridian surgery cobordism for \(G_{n+1}\). The blowdown is Kirby deletion of the \(-1\)-framed meridian inside a collar of \(K\), raises its framing by one, and is the identity on the remainder of \(M\). This is the blowup geometry of [Baldwin–Sivek, §7.1 and Lemma 7.2](https://arxiv.org/pdf/1910.13374#page=45), over the actual \(M\). Each constituent has \(b_1=0\): the \(X\)'s start at an integral homology sphere, the \(W\)'s for \(n>0\) start at rational homology spheres, and for \(W_1\) the meridian 2-handle kills the only \(H_1(M_0;\mathbb Q)\) generator. Their unions then also have \(b_1=0\), either by the blowdown descriptions or Mayer–Vietoris. The full composition through \(M_3\) is \(X_3\#3\overline{\mathbb{CP}}^2\), containing a genuine genus-two surface of square three (choose the blow-up balls away from \(\Sigma_3\)). The adjunction inequality of Theorem 1.16(2) makes every decomposed map for this composition vanish, irrespective of its determinant surface. Its decomposition composition rule (3) therefore gives
\[
G_3G_2\widetilde G_1(y_i)=0
\]
for each individual \(i\), not just for their sum.

## 2. The actual first-step sum and the contradiction

In \(X_0\cup W_1=X_1\#\overline{\mathbb{CP}}^2\) let \(e\) be the exceptional sphere. Under the actual blowdown, \([\Sigma_0]=[\Sigma_1]-[e]\), by the same local Kirby registration. The composed determinant surface has odd pairing on \(\Sigma_0\), because its \(X_0\) part restricts to the meridian in \(M_0\), intersecting the boundary capped surface once. The standard determinant \(\nu_1\) of the untwisted \(F_1\) has \(\nu_1\cdot\Sigma_1\equiv1\), the usual local relative core parity (the meridian cocore in the first map of the triangle; [Baldwin–Sivek I, (2.4)](https://arxiv.org/pdf/2004.08699#page=11)). Since \(M\) and \(M_1\) are integral homology spheres and \(\Sigma_1^2=1\), an \(X_1\) determinant class modulo two is determined by that pairing. If the composed determinant had even pairing on \(e\), its \(X_1\) class would agree modulo two with \(\nu_1\). The even blow-up formula would then make \(\widetilde G_1\widetilde F_0=\pm F_1\ne0\), contrary to exactness. Thus the \(e\)-pairing is odd and the \(X_1\) part agrees with \(\nu_1+\Sigma_1\) modulo two.

For the index \(i=0\), the two allowable evaluations \(\pm1\) on \(e\) restrict to evaluation zero on \(\Sigma_0=\Sigma_1-e\) precisely with \(X_1\) indices \(j=0,1\), respectively ordered by the evaluations \(-1,+1\). The odd blow-up coefficients for the two evaluations have opposite signs, and the determinant translation by \(\Sigma_1\) changes the two \(X_1\) coefficients by \((-1)^{j+1}\) by Theorem 1.16(5). The product therefore gives the **same** sign on both. Changing an integral determinant lift by twice an absolute class changes the overall sign uniformly, by the same formula and characteristic parity. Hence the genuine local first-step identity is
\[
  \widetilde G_1(y_0)=\pm\frac12(z_{1,0}+z_{1,1}).
\]
Equivalently one can use the local calculation in [Baldwin–Sivek II, Lemma 3.3](https://arxiv.org/pdf/2206.11531#page=11), whose two first-step coefficients come from this blowup and do not require the ambient \(M\) to be \(S^3\). At \(n=1\) the capped genus-two adjunction bound is \(|2j-1|+1\le2\), so \(z_{1,0}+z_{1,1}=F_1(z)\ne0\).

In particular \(y_0\ne0\) and does not lie in \(\ker\widetilde G_1\). But \(y_{-1}+y_0+y_1=\widetilde F_0(z)\) lies in that kernel by exactness. Thus at least one of \(y_{\pm1}\) is nonzero, and conjugation shows both are. Their three distinct generalized eigenspaces make \(y_{-1},y_0,y_1\) independent. All three are in the two-dimensional kernel of §1, a contradiction. The only use of the ambient Floer group beyond the general cobordism theorems was that it is a line.
