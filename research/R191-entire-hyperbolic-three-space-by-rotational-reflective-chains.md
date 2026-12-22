# Entire hyperbolic three-space by rotational curved-seam chains

**Theorem.** Over each fixed finite field admitted by the reviewed relative finite-controller selector, Euclidean factor shadow theorem and weighted flat-bank product theorem, curvature \(-1\) hyperbolic three-space has one compatible full spectral price on its entire metric. The proof uses whole genuinely curved rank-two pages, their actual rotational fixed loci, and a finite cofinal limit. It does not prescribe arbitrary old prices or glue independently selected prices.

## 1. An admissible family of actual curved chains

Let \(H=\mathbb H^2\) with curvature \(-1\), fix its polar origin \(o\), and write \(p(r,\theta)\) for native polar coordinates. Let \(T_\alpha\) be the rotation by angle \(\alpha\) fixing \(o\). Use the complete smooth page
\[
 P=(H\times_2 H)/\sqrt2,\qquad d_P^2=((d_H^{(1)})^2+(d_H^{(2)})^2)/2.
\]
All its finite weighted metric powers with a separate spare real Hilbert factor have one compatible price per menu over the same field, by successive application of the audited [R187 flat-bank product theorem](R187-product-with-flat-bank-cofinal-factor-and-spare-isotropy.md) to the admitted surface \(H\), including dilations. The compact rotation-and-swap group acts on \(P\). For \(R>0\) put \(S_R=\sinh R\). A station \(v\in\mathbb R\) uses the complete closed convex curved seam
\[
 D_v^R=\{(z,T_{2v/S_R}z):z\in H\}
     =\operatorname{Fix}\big[(z,w)\longmapsto
          (T_{-2v/S_R}w,T_{2v/S_R}z)\big].
\tag{1}
\]
The map is an actual isometric involution in that compact group. For any finite increasing station mesh \(v_0<\dots<v_N\), use \(N+2\) actual copies of \(P\) in a path, with \(D_{v_i}^R\) the seam between pages \(i\) and \(i+1\). Glue by the exact common \(P\)-coordinates. The reviewed [registered reflective curved-seam tree theorem](R191-registered-reflective-curved-seam-trees.md) gives one compatible full price on the **intrinsic** chain, retaining one selected registered pure price. In that theorem intersecting curved seams (all (1) contain \((o,o)\)) are obtained from actual separated positive-height attachments followed by their relative limit; no independent closed-price amalgamation is used here.

For endpoints on seams \(i<j\), their intrinsic distance is the infimum of the sum of pure \(P\)-distances along the ordered path, choosing one gate in each intermediate seam \(D_{v_k}^R\), \(i<k<j\). Each adjacent leg uses the actual common page between the two consecutive seams, in its identical \(P\) chart. Endpoints on the same seam use their native \(P\) distance because pure pages are convex in the intrinsic chain. This follows either from the one-edge CAT(0) gluing formula iteratively or from the route formula in the tree theorem. If a gate is the common \((o,o)\), intermediate legs may degenerate; no regularity of competing tuples is being assumed.

## 2. The high polar region and the path upper bound

Use complete horospherical coordinates \((x,u,v)\in\mathbb R^3\) for the target, with metric
\[
       ds_{\mathbb H^3}^2=dx^2+e^{2x}(du^2+dv^2).
\tag{2}
\]
This is precisely curvature \(-1\): in the upper half-space use height \(z=e^{-x}\) and Euclidean horizontal \(u,v\). At \(R+x>0\), define in the one literal \(P\) chart
\[
 Q_R(x,u,v)=
  \left(p\!\left(R+x,\frac{u-v}{S_R}\right),
        p\!\left(R+x,\frac{u+v}{S_R}\right)\right).
\tag{3}
\]
It lies on \(D_v^R\). Fix a bounded target coordinate box and choose the finite station mesh in its bounded \(v\)-range to include **all** requested \(v\) coordinates, with gaps at most \(\delta>0\). Every marked endpoint in (3) is thus a literal point of its own seam, not inserted at an approximate station or between gates. For same-\(v\) endpoints use the same literal seam. No other kind of endpoint is needed.

Let \(D\) be a finite upper bound for all target distances in that box, and \(A\) bound \(|x|\), \(|u|\), \(|v|\) there. Along a target geodesic between endpoints in the box, \(|x|\le A+D\) because the speed bounds \(|\dot x|\); \(u,v\) stay between the corresponding endpoint values. Indeed the cyclic-coordinate quantities \(e^{2x}\dot u,e^{2x}\dot v\) are constant along a unit-speed (or any affinely parametrized) geodesic, so each horizontal coordinate is monotone, including the constant case. Take \(R>A+D\). On the entire lifted target path (3), the two polar metrics and the half-sized product give the exact squared speed
\[
      \dot x^2+ f_R(x)^2(\dot u^2+\dot v^2),
      \qquad f_R(x)=\frac{\sinh(R+x)}{S_R}
            =e^x\,\frac{1-e^{-2(R+x)}}{1-e^{-2R}} .
\tag{4}
\]
Consequently its native length is at most \(b_R d_{\mathbb H^3}\), \(b_R=(1-e^{-2R})^{-1}\). If endpoint stations differ, sample the target geodesic at each intervening exact station, in order by monotonicity of \(v\); use the image of that sample as the actual gate. Native chord distances do not exceed the corresponding lifted path lengths. If \(v\) is constant, the complete lifted path is in that same pure seam (and the same upper bound holds). Thus all pairs in the same priced chain satisfy
\[
                         d_{\rm chain}\le b_R d_{\mathbb H^3}. \tag{5}
\]

## 3. Lower bound including arbitrary competing gates and angular winding

Choose \(R\) sufficiently large that \(b_R D\le D+1\), and fix \(M=D+2\). By (5), to prove a lower bound it suffices to treat competing route tuples of length at most \(M\): there are such tuples approaching each infimum. For same-station endpoints the route consists of the one native pure segment. Every other route uses the gates of §1 and may have zero-length legs. For each leg take its actual native product geodesic with its two factors parametrized on a common fractional interval. In the **common coordinate model \(P\)** the legs concatenate continuously, since the seam identification is the identity on the physical coordinates, even though different actual pages do not otherwise identify. This is only a coordinate development of a competing route, not a rewriting of the priced chain as one page.

Each native \(H\) factor path has total length at most \(\sqrt2 M\). Its initial radius is \(R+x_{\rm start}\); hence all its radial coordinates, at every gate **and along each segment**, lie in \([R-K,R+K]\), where \(K=A+\sqrt2 M\). In particular for \(R>K+1\) the \(H\) factor polar origin is never visited by any competing route of this bounded length. Initialize each real angular lift \(\theta_1,\theta_2\) by (3) at the starting mark and continue it along the entire factor path. The polar length bound gives total angular variation in each factor at most \(\sqrt2 M/\sinh(R-K)\). Thus \(S_R\theta_i\) is bounded by a constant depending only on \(A,D\), uniformly for \(R>K+1\) large, for all tuples and all mesh sizes. For sufficiently large \(R\), independent of \(\delta\), this places every gate in an unambiguous angular chart. At a gate on \(D_w^R\), the actual registration (1) says \(S_R(\theta_2-\theta_1)=2w\pmod{2\pi S_R}\). Both sides are uniformly bounded and \(2\pi S_R\to\infty\), so the equality is exact. Similarly at the final mark each angular lift equals its prescribed value in (3), not a value shifted by a winding. This proves one consistent physical angular development across every page. In particular no competing route that approaches the cheap angular shortcut at the polar origin or winds through other sheets can hide in the bounded-length infimum.

Consider now one such pure leg with starting station \(v_i\) and neighboring ending station \(v_{i+1}\), or the same station twice in the same-seam case. Write its factor geodesics as \(\gamma_1,\gamma_2\), with radii \(r_1,r_2\). Rotate \(\gamma_2\) in this comparison by the fixed angle \(-2v_i/S_R\), so the factor paths have the **same true start**. At the end both have the same radius \(r_*\le R+K\), and their angular difference is \(2(v_{i+1}-v_i)/S_R\) modulo \(2\pi\). The native circular arc of this angle gives endpoint distance at most \(2\sinh(R+K)|v_{i+1}-v_i|/S_R\). Fractionally synchronized CAT(0) distance convexity gives throughout this leg
\[
 |r_1-r_2|
 \le d_H(\gamma_1,T_{-2v_i/S_R}\gamma_2)
 \le 2C_K\delta,\qquad
 C_K=\sup_{R\ge K+1}\frac{\sinh(R+K)}{\sinh R}<\infty .
\tag{6}
\]
The same conclusion holds in reverse order and with \(\delta=0\) for a leg staying on a single seam. The rotations in this inequality are only to estimate radial mismatch and do not reset or change the global angle lifts above.

For a lower comparison, project the developed route into the actual target (2) by
\[
 x=\frac{r_1+r_2}{2}-R,\quad
 w_i=S_R\theta_i,\quad
 u=(w_1+w_2)/2,\quad
 v=(w_2-w_1)/2.
\tag{7}
\]
This is continuous through all gates and its endpoints are the exact target endpoints. There is no need that the projected path be monotone or stay in the target box. The native squared speed in \(P\) is
\[
 \tfrac12\Big(\dot r_1^2+\dot r_2^2+
        f_R(r_1-R)^2\dot w_1^2+f_R(r_2-R)^2\dot w_2^2\Big).
\]
By Jensen, \(\dot x^2\le(\dot r_1^2+\dot r_2^2)/2\). Also \(\dot u^2+\dot v^2=(\dot w_1^2+\dot w_2^2)/2\); by (4), (6), and the uniform radial band,
\[
       e^x\le \frac{\exp(C_K\delta)}{1-e^{-2(R-K)}}\,f_R(r_i-R)
                  \quad(i=1,2).
\]
Thus the true target speed of (7) is at most \(a_{R,\delta}\) times the native speed, with \(a_{R,\delta}=\exp(C_K\delta)/(1-e^{-2(R-K)})\). Integrate over each actual segment and add. This produces a genuine target path, so taking the infimum of arbitrary bounded-length competing tuples proves
\[
           a_{R,\delta}^{-1}d_{\mathbb H^3}
                  \ \le\ d_{\rm chain}\ \le\ b_R d_{\mathbb H^3}.
\tag{8}
\]
Every constant depends only on the original bounded target box (and choice of target diameter bound \(D\)), not on the count, spacing, or arrangement of marked labels, or on minimizing contact uniqueness. A menu with just one station uses its one seam; coincident target labels may be treated as literal repetitions. If the target box has zero \(v\)-width, no added station spacing is needed.

## 4. Whole-space result, not just a collection of pair distances

For any finite target menu take its horospherical box, refine one mesh containing all its named \(v\) values, and choose \(R\to\infty\) and \(\delta\downarrow0\). All its pair rows are uniformly approximated by (8) **in each one single actual priced curved chain**, over the same fixed field, at the unaltered curvature-\(-1\) target scale. This is the quantifier order of the reviewed [finite-metric transport and spectral completion principle, R143b](R143b-finite-approximation-to-spectral-completion.md), from EGT §2.3. Taking a cofinal pointed limit over finite menus and errors, or a countable dense exhaustion followed by completion, gives one full compatible price on the complete target \(\mathbb H^3\). The auxiliary chosen root price, the native page seams, and \(R\) may vary between menus; no old exterior price data are prescribed or inserted after the limit. The simultaneous pricing at each stage comes from the reflective tree theorem, not from independently fitting rows or averaging characters.


**Review status.** Independent full mathematical and source-dependency reviews passed: actual fixed-field weighted page powers, compact graph involutions, registered curved chain via separated seam heights, exact upper path sampling, lower bound over all competing gate tuples and winding control, scale-consistent cofinal completion. A separate root derivation checked the same metric comparison. Rigorous analytic proof; no Lean formalization or priority claim.
