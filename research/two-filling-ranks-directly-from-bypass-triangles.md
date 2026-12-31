# Two filling ranks directly from bypass triangles

Let $W$ be a compact connected oriented rational homology solid torus with torus boundary. For slopes $\alpha,\beta$ at distance one assume only that $W(\alpha)$ is a rational homology sphere. Put
$$
 R=\dim I^\#(W(\alpha)),\quad r=\dim I^\#(W(\beta)),\quad
 c=\dim KHI(W(\alpha),K_\alpha)
$$
for the actual core $K_\alpha$. Use complex coefficients and trivial decoration.

**Theorem.** We have
$$
 \tag{1}
 c\le 2R+2r-(R\bmod 2).
$$

This gives a second proof of the bounds in the [integral](bounding-instanton-knot-homology-by-two-fillings.md) and [distance-one](distance-one-instanton-ranks-on-a-homology-solid-torus.md) notes. It also allows torsion in $H_1(W)$, even order of the first filling and a longitudinal second filling. In the earlier odd-order cases $R$ is odd by the framed Euler characteristic, giving the subtraction of one. All Alexander and trace consequences there require only the inequality.

The proof keeps **both** directions of the bypass triangles on one oriented exterior. We use invariance of dimensions under orientation reversal once, for a surgery triangle. There is no duality assumption on any pair of maps, no lift of higher differentials, and no formula for the differential of an inward bent complex.

## 1. Bypass notation and facts

First take $W$ irreducible. We use [Li–Ye, *Knot surgery formulae for instanton Floer homology I*, v3](https://arxiv.org/abs/2206.10077v3), abbreviated LY. Choose the meridian $\mu=\alpha$ and framing $\lambda$ as in LY §2.2, with $\lambda\cdot\mu=1$. For the rational Seifert surface $S$ write $p=\partial S\cdot\mu>0$ and $q=\partial S\cdot\lambda$. Write $\beta=\lambda-m\mu$ up to sign. Use
$$
 C=\Gamma_\mu,\qquad X_n=\Gamma_n,\qquad
 \gamma_t=\dim\Gamma_t
$$
in the notation of LY, where $\Gamma_{a/b}$ is the sutured group of the reversed exterior with suture slope $b\lambda-a\mu$. Thus $\dim C=c$. We suppress units throughout. For each sign $\sigma$, LY Lemma 2.6 gives the exact triangle
$$
 \tag{2}
 X_n\xrightarrow{w^\sigma_n} X_{n+1}
 \xrightarrow{v^\sigma_{n+1}} C
 \xrightarrow{u^\sigma_n} X_n .
$$
The three maps are respectively $\psi^n_{\sigma,n+1}$, $\psi^{n+1}_{\sigma,\mu}$ and $\psi^\mu_{\sigma,n}$. The opposite sign maps transport this triangle forward by one index. Indeed LY Lemmas 2.11 and 2.12 give
$$
\begin{aligned}
 w^{-\sigma}_{n+1}w^\sigma_n&\doteq w^\sigma_{n+1}w^{-\sigma}_n,\\
 w^{-\sigma}_n u^\sigma_n&\doteq u^\sigma_{n+1},\qquad
 v^\sigma_{n+1} w^{-\sigma}_n\doteq v^\sigma_n .
\end{aligned}
$$
In particular the endomorphism $f_\sigma=v^\sigma_n u^\sigma_n$ of $C$ is independent of $n$ up to a unit. Its square vanishes by using indices $n,n+1$ in the product and exactness of (2).

We use one more relation, $f_+ f_-\doteq f_- f_+$. Here is the local input and its scope. These composites $v^\sigma_n u^\sigma_n$ are the first differentials of the exact couples in LY (3.12) (take consecutive triangles). By [Li–Ye, *Instanton 2-torsion and Dehn surgeries*, §3.1, Remark 3.5 and the paragraph following it](https://arxiv.org/abs/2508.03394v1), the bypass composites are obtained by gluing the two half-turn elements (3.8). For this identification one works in the torus collar, taking the actual meridional suture to the model meridian. The gluing definition applies to any sutured torus boundary with two parallel sutures. In the two opposite orders the contact elements in the collar are the equal full-turn elements in (3.7). Functoriality gives the last relation, also recorded in (3.13) there. This uses no surgery classification for knots in the sphere.

By LY Lemmas 2.16 and 2.19 there are constants $g_+,g_-$ such that for $N$ sufficiently large
$$
 \tag{3}
 \gamma_N=NR+g_+,\qquad \gamma_{-N}=NR+g_- .
$$
Indeed the successive dimensions differ by $R$ on the two tails by the stated vanishing of $G_{N-1}$ and $F_{-N+1}$. In particular
$$
 \operatorname{rank}u^\sigma_N=\operatorname{rank}v^\sigma_{-N}
   =(c-R)/2
$$
by (2). This already gives the parity in (1).

## 2. Transport between the two ends

We prove the following estimate, writing $a=\operatorname{rank}f_+$ and $b=\operatorname{rank}f_-$:
$$
 \tag{4}
 (g_++g_-)/2\ \ge\ 2(c-R)-a-b .
$$

Fix $\sigma$ and index the meridional grading on its integer or half-integer lattice as in LY §2.2, reflecting it for the negative sign. Set
$$
 C_i^\sigma=C(\sigma i),\qquad
 X_{n,i}^\sigma=X_n\big(\sigma(i+\delta_n)\big),\qquad
 \delta_n=((n-1)p-q)/2 .
$$
Write $c_i=\dim C_i^\sigma$ and temporarily omit $\sigma$. Only the unit spacing and invariance of the lattice under reflection matter here. In these coordinates (2) becomes
$$
 \tag{5}
 X_{n-1,i+p}\longrightarrow X_{n,i}
 \xrightarrow{v_n} C_i
 \xrightarrow{u_{n-1}} X_{n-1,i+p}.
$$
The transport $w_n^{-\sigma}$ goes from $X_{n,i}$ to $X_{n+1,i}$. For fixed $i$ it is an isomorphism at both ends of the index line. Indeed in its own triangle the meridional term has actual grade $\sigma(i+2\delta_{n+1})$, outside the support for large $|n|$.

Let $X_i^L,X_i^R$ be the stabilized spaces for $n\ll0,n\gg0$, and let $P_i\subset X_i^R$ be the image of the transport all the way from $X_i^L$. This notation only uses finite compositions between indices past stabilization. Put
$$
 d_i=\dim P_i,\quad a_i=\operatorname{rank}(u^R|_{C_i}),\quad
 b_i=\operatorname{rank}(v^L:X_i^L\to C_i),\quad s_i=c_i-a_i-b_i .
$$
The rightmost $u$ lands in $X_{i+p}^R$. By the transport identities and exactness,
$$
 v^R(P_i)=\operatorname{im}v^L,\qquad
 \operatorname{im}(u^R|_{C_i})\subset P_{i+p},\qquad s_i\ge0.
$$
Also $P_{i+p}\to P_i$ in (5) has image exactly $P_i\cap\ker v^R$. In fact a lift in $X_i^L$ of an element in that intersection lies in $\ker v^L$, so has a preimage in $X_{i+p}^L$. The kernel on $P_{i+p}$ is the whole image of $u^R|_{C_i}$. Thus
$$
 d_{i+p}-a_i=d_i-b_i .
$$
The restriction of $v^R$ on $P_{i+p}$ has rank $b_{i+p}$, and on the displayed subspace of dimension $a_i$ it has rank $\operatorname{rank}(f_\sigma|_{C_i})$. Hence
$$
 d_{i+p}\ge a_i+b_{i+p}-\operatorname{rank}(f_\sigma|_{C_i}) .
$$
Summing gives
$$
 \tag{6}
 \sum_i d_i\ge c-R-\operatorname{rank} f_\sigma,\qquad
 \sum_i s_i=R.
$$
Indeed $\sum a_i=\sum b_i=(c-R)/2$ by §1. These sums are finite. LY Lemma 2.5 gives $X_i^R=0$ for $i>(p-\chi(S))/2$ and $X_i^L=0$ for $i<(p+\chi(S))/2$, so $d_i$ has bounded support too.

By (5), $\dim X_i^R-\dim X_{i+p}^R=c_i-2a_i$ and $\dim X_{i+p}^L-\dim X_i^L=c_i-2b_i$. Subtract the corresponding differences of $d_i$ and telescope from the zero ends. This gives
$$
 \tag{7}
 \dim X_i^R=d_i+\sum_{\substack{j\equiv i\bmod p\\j\ge i}}s_j,\qquad
 \dim X_i^L=d_i+\sum_{\substack{j\equiv i\bmod p\\j<i}}s_j .
$$

We now restore both signs. For a large integer $D$ choose two grades $L_+,L_-$ with
$$
 L_++L_-=q+1-Dp,\qquad H_\sigma=L_\sigma+Dp .
$$
Take the $L$'s within one of each other, so the intervals $[L_\sigma,H_\sigma)$ include all bounded supports above with arbitrarily large margins. For $N$ sufficiently large compared with these fixed cutoffs, count the ends of $X_N$ using $i\ge L_\sigma$ and those of $X_{-N}$ using $i<H_\sigma$. The two signs count opposite ends, with the middle left over. The adjunction bounds make the end sums finite uniformly in $N$, so stabilization at fixed grades suffices. For a given sign the two end sums together equal
$$
 \sum_{L_\sigma\le i<H_\sigma}\big(\dim X_i^R+\dim X_i^L\big)
       =2\sum_i d_i^\sigma+DR.
$$
Indeed (7) counts each $s_j$ once per grade in its residue in this interval.

On $X_N$ the middle lies strictly between $-L_- -\delta_N$ and $L_++\delta_N$. On $X_{-N}$ it lies inclusively between $H_++\delta_{-N}$ and $-H_- -\delta_{-N}$. The respective numbers of grades are
$$
 \begin{aligned}
 L_++L_-+2\delta_N-1&=(N-1-D)p,\\
 -H_+-H_--2\delta_{-N}+1&=(N+1-D)p.
 \end{aligned}
$$
Every block of $p$ consecutive grades in each middle has dimension $R$ by LY Lemma 2.19. Its strict range conditions hold by taking the margins large compared with $p,|q|,|\chi(S)|$ before choosing $N$. Thus
$$
 \tag{8}
 \gamma_N+\gamma_{-N}=2NR+2\sum_{\sigma,i}d_i^\sigma .
$$
Together with (3) and (6) this proves (4).

## 3. Half-integral sutures measure both intersections

Write $A_n$ for the dimension of the intersection of the row spaces of $u_n^+$ and $u_n^-$ inside $C^*$. Write $B_n$ for the dimension of the intersection of the images of $v_n^+,v_n^-$ inside $C$. Both are computed with the given meridional space. The exact identity is
$$
 \tag{9}
 \gamma_{n-1/2}
 =2\gamma_n-c+2A_{n-1}
 =2\gamma_{n-1}-c+2B_n .
$$
Indeed in LY Lemma 2.13 the map from $X_n$ to $X_{n-1}$ for the positive triangle is $u_{n-1}^+v_n^-$ by the middle left diagram of Lemma 2.14. Its rank equals $\operatorname{rank}v_n^- - B_n$, since $\ker u_{n-1}^+=\operatorname{im}v_n^+$. It also equals $\operatorname{rank}u_{n-1}^+ - A_{n-1}$ since $\operatorname{im}v_n^-=\ker u_{n-1}^-$. Subtract twice the rank from $\gamma_n+\gamma_{n-1}$ and use (2).

Put
$$
 \alpha_0=\dim(\operatorname{im} f_+^*\cap\operatorname{im} f_-^*),
 \qquad \beta_0=\dim(\operatorname{im} f_+\cap\operatorname{im} f_-).
$$
Then $A_n\ge\alpha_0$ and $B_n\ge\beta_0$ for every $n$, by the factorizations in §1.

Write $r_m=r$. If $mp-q\ne0$, LY Theorem 3.1 with $N=m+k$ gives, for $k$ sufficiently large,
$$
 r_m\ge \gamma_{N-1/2}-\gamma_{2N-m-1}.
$$
Apply just this dimension inequality to the reversed orientation, with framing $-\lambda$, meridian $\mu$ and index $-m$. The actual suture slopes in the original basis have opposite indices. Dimensions of sutured and framed groups are preserved under orientation reversal, by sutured duality (also LY p. 2). Hence
$$
 r_m\ge\gamma_{1/2-N}-\gamma_{1-2N-m}.
$$
Here $N$ can be chosen large in both inequalities. We use the **original** maps in (9) for both right sides. By (3) and (9),
$$
 \tag{10}
 \begin{aligned}
 r_m&\ge (1+m)R+g_+-c+2\alpha_0,\\
 r_m&\ge (1-m)R+g_--c+2\beta_0 .
 \end{aligned}
$$

The two inequalities still hold if $mp-q=0$. Use the first at $m+1$ and the second at $m-1$, with $r_{m\pm1}\le r_m+R$. To see these undecorated triangle inequalities, use [Baldwin–Sivek, Theorem 2.27](https://arxiv.org/abs/1910.13374). The auxiliary curve can be empty or a copy of $\mu$. Either choice is trivial in the meridian filling and puts the meridional decoration on just one of the other two fillings modulo two. If $\mu$ vanishes in $H_1(W;\mathbb F_2)$ it vanishes on both. Otherwise the boundary image in that homology has dimension one by half-lives half-dies. Exactly one of the other two slopes has image $\mu$, so put the decoration on its filling, where $\mu$ becomes zero.

## 4. Finish the rank estimate

Averaging (10) and applying (4) yields
$$
 r_m\ge c-R-a-b+\alpha_0+\beta_0 .
$$
For completeness put $U=\operatorname{im} f_++\operatorname{im} f_-$, $Z=\ker f_+\cap\ker f_-$ and $h=\operatorname{rank}(f_+ f_-)$. The full-turn identity and its linear dual imply $h\le\min(\alpha_0,\beta_0)$. On $U$ the stacked map $(f_+,f_-)$ has rank $2h$ since square-zero gives the two images in separate coordinates. Thus
$$
 \begin{aligned}
 0\le\dim Z-\dim(U\cap Z)
    &= c-2(a+b)+\alpha_0+\beta_0+2h,\\
 2R+2r_m-c&\ge c-2(a+b)+2\alpha_0+2\beta_0\ge0 .
 \end{aligned}
$$
The parity from (2) now proves (1). If $W$ is reducible, its boundary summand is a rational homology solid torus and the remaining closed factors are rational homology spheres. Their common framed rank product multiplies $c,R,r$ by the sutured connected sum formula in LY §2.2. Both the unrounded inequality and $c\equiv R\bmod2$ persist, proving the result.

**Sign check.** For the exterior solid torus, take the primitive longitude bounding a disk as $\partial S$. For a suture slope of winding number $l>0$ the rank equals $l$. Indeed slope zero in winding has rank zero by LY Lemma 2.5, and winding one gives the product sutured manifold. For higher winding write the primitive slope as the sum of two distance-one parents of smaller positive winding by the Euclidean algorithm. The bypass triangle gives the upper bound by induction. The framed rank of the filling is a lower bound by (2)–(3) applied with this suture as meridian, and is at least $l$ by the framed Euler characteristic. Thus $R=c=p$, $\gamma_{\pm N}=|\pm Np-q|$, and $g_+=-q$, $g_-=q$. Both first ranks vanish. For a nonlongitudinal neighbor (10) recovers the two opposite lower bounds $mp-q$ and $q-mp$, one of them exact.

**Review points.** The short transport calculation (5)–(8) and the two factorizations of the rank in (9) replace the comparison of two lifted spectral sequences. In particular the first-map intersections in (9) never pass through an identification between two different meridional spaces. The [Lean replay](BypassRank.lean) checks the integer dimension implications with their inputs explicit. It does not formalize instanton theory.
