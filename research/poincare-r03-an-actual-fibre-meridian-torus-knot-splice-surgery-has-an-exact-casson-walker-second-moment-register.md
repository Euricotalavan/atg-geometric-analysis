# An actual fibre-meridian torus-knot splice surgery has an exact Casson–Walker second-moment register

**R603, exact marked necessary invariant; finite sharpening, not an existence result.** Let \(P\) be the actual supplied oriented fibre-meridian splice of two independently known nontrivial torus-knot exteriors, signed parameters \(c,d\) and \(u,v\) as in the [actual all-character register](poincare-r03-an-actual-fibre-meridian-torus-knot-splice-surgery-has-an-exact-all-character-integral-alexander-coefficient-register.md). Put \(L=cd,\ U=uv,\ D=LU-1,\ h=|D|,\ \kappa=\operatorname{sign}D,\ \sigma=\operatorname{sign}L+\operatorname{sign}U\). Normalize \(\lambda\) as half the usual Walker invariant, equal to Casson's invariant on integral homology spheres; a positive unit surgery on a right trefoil has value \(+1\). Then the supplied actual closed \(P\) satisfies
\[
 \boxed{\quad
 24h\,\lambda(P)=
   \kappa\big[U(c^2-1)(d^2-1)+L(u^2-1)(v^2-1)-(L+U)LU\big]+3h\sigma .
 \quad}                                                     \tag{1}
\]
If \(P\) is also the actual reduced positive preferred surgery \(h/b\) on a knot \(C\) in an actual integral homology sphere \(Q\), set \(v_2(C)=\frac12\Delta_C''(1)\) for its genuine normalized symmetric Alexander polynomial. Then
\[
 24h\,\lambda(P)=24h\,\lambda(Q)+24b v_2(C)-12h\,s(b,h).
                                                               \tag{2}
\]
Here \(s(b,h)\) is the ordinary Dedekind sum with positive denominator \(h\). In particular if \(Q\) is simply connected, \(\lambda(Q)=0\), even without identifying it with the known sphere. Thus (1)–(2) give an exact second-moment test on each genuinely allowed unfolded Alexander staircase.

In the bounded \(\mathcal T\), \(h\le1200\) rows of the [denominator-one-or-two finite register](poincare-r03-actual-small-fibre-meridian-splices-have-a-bounded-denominator-one-or-two-residual-and-three-hundred-sixty-five-excluded-labelled-mirror-orbits.md), exactly 12 of its 298 formal mark survivors fail this independent test (all at denominator one). The remaining 286 formal marks lie in 132 signed parameter rows, or 112 labelled mirror-orbit rows. Thus 371 of the same 483 labelled mirror-orbit rows, with all the same actual nonlocal nonstandard-source guards, are excluded as recipients of any surgery. The 112 labels not excluded are not asserted geometrically realizable or distinct up to homeomorphism.

## 1. The actual oriented Hopf insertion model and invariant

Start with the known positive Hopf link in \(S^3\); tie the actual signed \(T_{c,d}\) into a local short arc of its first component in one ball and the actual signed \(T_{u,v}\) into the second in a disjoint ball. The components are the respective genuine oriented torus knots (connected-summed with unknots); take integral preferred surgery coefficients \(L,U\) on them. The surgery matrix is the real \(\begin{pmatrix}L&1\\1&U\end{pmatrix}\). Its determinant is \(D\ne0\), its signature is \(\sigma\) (if \(LU>0\), both eigenvalues have the sign of \(L=cd\); if \(LU<0\), the signs are opposite). We explain the genuine gluing, since a homology matrix alone does not identify a surgery recipient.

For each local knot sum, the genuine composing block between the ordinary Hopf-link complement, the local knot exterior and the new surgery boundary is a product pair of pants times \(S^1\), with actual meridional circle fibre. It can be obtained by removing two meridional disks times their circle from a collar solid torus, equivalently by a regular neighborhood of the actual connected-sum annulus with its two boundary collars. Its three meridian circles coincide, and the outgoing preferred longitude is the sum of the two inward named longitudes, as is seen by taking the actual connected sum of the two preferred Seifert surfaces along the local knotting ball. Integral surgery on its outgoing boundary meets this meridional fibre exactly once, so it caps the actual base pair of pants along that boundary by an ordinary disk (no exceptional fibre), leaving an annulus times \(S^1\). The two surviving torus boundaries are consequently glued across a genuine product, with meridians identified and longitudes satisfying
\[
  \lambda_{\mathrm{Hopf},Y}= -L\mu_Y-\lambda_Y=-f_Y,
   \qquad
  \lambda_{\mathrm{Hopf},X}= -U\mu_X-\lambda_X=-f_X
\]
in the orientation conventions where inward longitudes add to the outgoing one. These are equalities of actual slope classes on a product boundary, not just homology equations in the final closed manifold. The original genuine Hopf exterior is \(T^2\times I\), with each preferred longitude identified with the other meridian for linking \(+1\). Hence the resulting actual closed surgery glues \(f_Y\) to \(-\mu_X\) and \(f_X\) to \(-\mu_Y\). Reversing the chosen oriented meridian and longitude of exactly one knot bank gives precisely the positive-exchange marking of the genuine defined \(P\). Each real torus gluing is orientation reversing in the outward oriented torus coordinates, as required. The meridian and longitude bases determine the homeomorphism of the torus up to isotopy; therefore the result is orientation-preservingly the supplied \(P\), with its two genuine oriented knot exterior banks. In particular the actual surgery matrix gives the same linking-form diagonal \(-U/D\) in its first mark in the convention of the preceding all-character theorem. This argument is for the known specified splice model only.

Use [Matveev–Polyak, *A simple formula for the Casson–Walker invariant*, Definition 6.1, Example 6.2, Theorem 6.3 and Lemma 7.1, arXiv:0811.0606v2 physical pp.8–10](https://arxiv.org/pdf/0811.0606#page=8). The primary theorem writes, in their twice-Casson normalization \(\lambda_W=2\lambda\), for an integer two-component surgery link with determinant \(D\) and signature \(\sigma\), \(\tfrac12D(\lambda_W-\sigma/4)=\mu\). Its \(\mu\) formula for the undecorated linking-one Hopf link with framings \(L,U\) is \(-(L+U)LU/24\). Tying each local knot changes this by the framing of the other component times that knot's \(v_2\). Indeed unknot each actual local inserted tangle by self-crossing changes inside its own ball while keeping the other link component disjoint. At a changed crossing the little smoothing lobe that does not contain the exterior arc lies in this ball, so its linking with the other component is zero. Matveev–Polyak's Lemma 7.1 then gives the change of \(\mu\) as just the opposite framing times the linking number of the smoothed lobes, which is exactly the change of the local \(v_2\); signs reverse simultaneously when the crossing move is reversed. The actual surgery framing is kept fixed in the preferred coordinate when changing the tangle. Telescoping through both local unknottings gives
\[
  \lambda(P)=\frac{U v_2(T_{c,d})+L v_2(T_{u,v})-(L+U)LU/24}{D}+\frac{\sigma}{8}.
\]
The elementary genuine torus knot Alexander formula in the symmetric normalization gives
\[
  \Delta_{T_{c,d}}(e^x)=
  \frac{\sinh(cd\,x/2)\sinh(x/2)}{\sinh(c\,x/2)\sinh(d\,x/2)} .
\]
It is unchanged by changing the sign of one torus parameter. Taylor expansion through \(x^2\) yields \(24v_2(T_{c,d})=(c^2-1)(d^2-1)\) and similarly for \(u,v\). Multiplying the displayed invariant by \(24h\) proves (1).

## 2. The actual source surgery and exact arithmetic

Use the Boyer–Lines/Walker one-component knot surgery formula in an arbitrary integral homology sphere, as displayed with our normalization in [Lidman–Sivek, *Quasi-alternating links with small determinant*, Eq. (2.1), physical p.4](https://www.ma.ic.ac.uk/~ssivek/papers/smalldeterminant.pdf#page=4), and the lens value \(\lambda(L(h,b))=-s(b,h)/2\) in [Gainullin, *Heegaard Floer homology and knots determined by their complements*, Eq. (8), physical p.13](https://arxiv.org/pdf/1504.06180#page=13). The lens here is precisely the known positively signed \(h/b\) surgery on the unknot as in the cited surgery formula. Their \(\lambda\) normalization is equal to the original Casson invariant on actual homology spheres, exactly half Walker's in the preceding Matveev–Polyak computation. These give (2). On a genuinely simply connected oriented 3-manifold the Casson count vanishes because its actual fundamental group has no irreducible \(SU(2)\) representations; this does not use any recognition of its homeomorphism type.

For an unfolded reciprocal augmented-one positive staircase \((a_i)_{0\le i\le 2g}\) of the preceding register, symmetry gives \(\sum_i (i-g)a_i=0\). Consequently the genuine \(v_2(C)\) is the exact integer second moment \(\frac12\sum_i(i-g)^2a_i\). The Dedekind term with \(\gcd(b,h)=1\) is computed by the integer sum
\[
          12h\,s(b,h)=\frac3h
              \sum_{k=1}^{h-1}(2k-h)\big(2(bk\bmod h)-h\big).
\]
All residues on the right are taken in \(1,\ldots,h-1\); this is the ordinary sawtooth definition and no rounding is necessary. In the finite computation its divisibility by \(h\) after multiplying by three is checked directly.

The exact replay [small splice marked Casson–Walker register](poincare-r03-actual-small-splice-marked-casson-walker-register-replay.js) reruns verbatim the previous denominator-one-through-ten candidate generation for just \(b=1,2\) (all others already excluded), including the actual endpoint \(D_{\mathrm{breadth}}=h\) unfolding case when allowed. Each accepted formal staircase keeps its actual integer second moment before comparing (1) to the zero-source-Casson value of (2), scaled by \(24h\). Everything is computed in BigInt except the already safe small index operations. The replay outputs every failed mark, the counts, and the surviving counts by denominator and labelled sign. It obtains the previous 2,050 allowed two-denominator marks and exactly the previous 298 formal staircase survivors, of which precisely the following six **signed** parameter pairs have failures (each at two opposite actual meridian residues \(j\bmod h\)):
\[
\begin{array}{c|c|c|c}
(c,d)&(u,v)&h&j\\ \hline
(2,7)&(-4,5)&281&131,150\\
(2,9)&(-3,8)&433&205,228\\
(2,9)&(-4,5)&361&170,191\\
(2,11)&(-3,8)&529&252,277\\
(2,11)&(-4,7)&617&295,322\\
(3,11)&(-4,5)&661&230,431
\end{array}
\]
In fact in these 12 failed normalized marks the old zero-source-Casson prediction exceeds the supplied splice's value by \(24h\). Thus any genuine surgery with one of these particular marks would require \(\lambda(Q)=-1\), not zero. Every failure is at \(b=1\); the surviving count is 196 at \(b=1\) and 90 at \(b=2\), total 286. Exactly 132 signed parameter rows and 112 labelled mirror-orbit rows have a survivor, so the 483-row total leaves 371 labels with none. The preceding finite denominator reduction is essential to interpret this as a full exclusion of these bounded labels; no unbounded numerical claim or surgery occurrence is made. \(\square\)
