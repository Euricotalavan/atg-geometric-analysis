# Two off-spine pages force a cross-page longitude collision in a small four-double book

**Theorem.** Consider any sequence of curvature \(-1\) H² eight-point tables realized exactly in four open Euclidean book pages with two distinct marks per page, of diameter \(D\to0\). Suppose two fixed different pages each carry a mark of height at least \(\kappa D\), for fixed \(\kappa>0\). Label the other two pages \(A,B\). Then
\[
 \min_{R\in A,\ S\in B}|x_R-x_S|=o(D).
\]
There is no lower bound on the separation within either shallow page and their longitudinal anchor widths may be arbitrarily tiny. The theorem concerns only this two-high small-diameter branch, not unrestricted \(N(4)\).

The [anchored parity theorem](R191-small-diameter-four-double-two-shallow-pages.md) implies that all four heights in \(A,B\) are \(O(D^3)\). We prove the displayed conclusion by contradiction along a subsequence on which the two sets of limiting normalized longitudes are disjoint. Heights divided by \(D^3\) for \(A,B\), and the two chosen high heights divided by \(D\), can be taken convergent. Denote the latter \(p,q>0\).

## 1. Both shallow support lines are forced horizontal to cubic accuracy

Use the two actual marks of \(A\) as anchors (the anchor length is strictly positive at every finite stage). As in the parity proof, raw exterior coordinates are obtained by reflecting all exterior pages into the same comparison plane opposite the anchor page. For an exterior mark its true H² logarithm at the first anchor is within \(O(D^3)\) of the raw tangent coordinate with its own transverse reflection sign; coordinates here are relative to the anchor line, which need not yet be nearly horizontal. The hyperbolic distance squared differs from the tangent Euclidean square by \(O(D^4)\) on the radius-\(D\) ball. Consequently exterior points of the same sign have squared distance \(d_{\rm raw}^2+O(D^4)\), and ones of opposite signs have squared distance
\[
 d_{\rm raw}^2+4y_R y_S+O(D^4),
 \tag{1}
\]
where the \(y\)'s are the **signed raw ordinates** relative to the anchor line. The assertions hold even if a raw ordinate is zero (zero remains zero and the sign is immaterial).

The two chosen high sites have opposite signs by parity. Their exact cross squared excess is \(4h_Ph_Q\ge4\kappa^2D^2\), so (1) forces \(|y_P|,|y_Q|\ge cD\). Now every exterior shallow \(B\) mark has opposite sign to one of these highs; applying (1) to it and that high, its exact cross squared excess is \(O(D^4)\). Its raw distance from the \(A\) support line is therefore \(O(D^3)\). Pick any such mark: under the disjoint normalized station assumption its longitudinal gap from either \(A\) anchor is at least \(c'D\), whereas both have physical heights \(O(D^3)\). If \(e_A\) is the unit direction of the actual \(A\) line, the absolute determinant of \(e_A\) with their unfolded displacement is \(O(D^3)\). Hence the vertical component of \(e_A\) is \(O(D^2)\), even when the actual anchor separation is arbitrarily tiny. Orient the line by increasing longitude. Its slope is \(O(D^2)\); the analogous statement holds for \(B\). The actual height lines, in affine \((x/D,h/D^3)\) coordinates, have bounded coefficients. Extract limiting affine lines \(\ell_A,\ell_B\) there.

## 2. Signed comparison map analytic through zero normalized anchor width

Put \(\epsilon=D\). In orthonormal anchor coordinates with lengths divided by \(\epsilon\), let the anchors be \((0,0),(L,0)\); \(L>0\) at each finite stage but its limit may be zero. Let \(X=(x,y)\) be a normalized raw exterior point, \(u^2=x^2+y^2\), \(v^2=(x-L)^2+y^2\). On the signed matching branch (same sign as the raw transverse coordinate), its H² hyperboloid coordinates are
\[
 X_0=\cosh(\epsilon u),\qquad
 X_1=\frac{\cosh(\epsilon L)\cosh(\epsilon u)-\cosh(\epsilon v)}
                {\sinh(\epsilon L)},\qquad
 X_2^2=X_0^2-X_1^2-1 .
\]
The numerator of \(X_1\) is analytic in \(E=\epsilon^2,L,x,y^2\) and divisible by \(EL\), as it vanishes for either \(E=0\) or \(L=0\). Hence \(X_1/\epsilon\) is analytic through \(L=0\), with limit \(x\) at \(E=0\). At \(y=0\), the exact cosh addition identity gives \(X_1=\sinh(\epsilon x)\), \(X_0=\cosh(\epsilon x)\), so \(X_2^2\) factors analytically as \(\epsilon^2y^2\) times a function whose value at \(E=0\) is one. Its signed square root there is \(X_2=\epsilon y\) times a positive analytic factor. Multiplication of \((X_1,X_2)\) by \(\epsilon u/\sinh(\epsilon u)\) gives the true log vector; this factor is analytic even at \(u=0\). These constructions are uniform on bounded \(L,x,y\) for sufficiently small \(\epsilon\).

The normalized log map therefore has, with uniform smooth remainders on such compact sets,
\[
 \frac{\xi(X)}{\epsilon}
   =X+\epsilon^2 F_L(X)+O(\epsilon^4),\qquad
 F_L(x,y)=\frac L6(y^2,-xy).
 \tag{2}
\]
For instance expanding the cosine law at \(A\) gives first-coordinate correction \(L y^2/6\) and preserving the radius gives second-coordinate correction \(-Lxy/6\) on the dense nondegenerate parameter set; the analytic formula extends these coefficients through \(L=0\) and \(y=0\).

In normal coordinates the hyperbolic cosine law also gives
\[
 d_H(\xi,\eta)^2=|\xi-\eta|^2+\tfrac13\det(\xi,\eta)^2+O(\epsilon^6)
 \tag{3}
\]
when the log vectors are \(O(\epsilon)\). The quartic coefficient follows by expanding the cosine law and subtracting the Euclidean log distance's cosh expansion. Applying (2) and (3) on the same signed branch, for two normalized raw points \(X,Y\) one obtains the **relative** version
\[
 d_H^2-\epsilon^2|X-Y|^2
 =\frac{\epsilon^4}{3}
   \det(X,Y)\det\bigl(X-(L,0),Y-(L,0)\bigr)
   +O(\epsilon^6|X-Y|^2).
 \tag{4}
\]
Indeed \(2(X-Y)\cdot(F_L(X)-F_L(Y))=(L/3)(y_X-y_Y)\det(X,Y)\). The squared hyperbolic distance, composed with the signed map, is analytic in \(E,L,X,Y\) even on the diagonal: \((\operatorname{arcosh}(1+w))^2\) is the analytic local inverse of \(\cosh\sqrt{\cdot}-1\). The exact squared-distance difference and the displayed product coefficient both vanish to second order at \(Y=X\). The uniformly smooth residual after factoring \(\epsilon^6\) therefore has the explicit \(O(|X-Y|^2)\) bound by Taylor's theorem. In particular (4) is valid for arbitrarily tiny pair separation, with actual \(L\to0\) allowed.

## 3. The cubic profiles and equality of the leading high heights

Let \(F_A,F_B\) be the monic quadratics with roots the two normalized longitudes in each page, counted with multiplicity. At an exterior cubic mark \(R\) of normalized longitude \(z\) and cubic height \(b\), anchor on \(A\). Comparing it to the high mark of height limit \(p\), the scaled squared-distance excess over the fully raw fold is
\[
 \epsilon^{-4}(d_H^2-d_{\rm raw}^2)
 \ \longrightarrow\ \tfrac13p^2 F_A(z)
 + \begin{cases}
       0,&\text{same raw-to-log reflection sign},\\
       4p(b+\ell_A(z)),&\text{opposite signs}.
    \end{cases}
 \tag{5}
\]
For (5), use (2)–(3) near the actual shallow support (whose slope is \(O(D^2)\)). The high raw second coordinate is \(-\epsilon p+o(\epsilon)\) and the low raw second coordinate is \(-\epsilon^3(b+\ell_A(z))+o(\epsilon^3)\). The high first log correction is \(\epsilon^3 Lp^2/6+o(\epsilon^3)\) for a limiting anchor width \(L\), including \(L=0\); the low first-coordinate error is \(O(\epsilon^7)\) by the exact angle estimate. Relative to raw squared log distance, this gives the coefficient \(-Lp^2 z'/3\), with \(z'\) measured from the first anchor, while (3) gives \(p^2(z')^2/3\). If the signs differ, the extra vertical squared difference is precisely \(4y_{\rm high}y_{\rm low}\) to this order. This proves (5).

For \(R\) in \(B\), its book excess to either high mark is \(4h_{\rm high} h_R\). The two high reflection signs are opposite. If \(R\) shares the sign of the high \(p\), then (5) gives
\[
 12b=pF_A(z),\qquad 12\ell_A(z)=-qF_A(z).
 \tag{6}
\]
Otherwise swap \(p,q\). The reciprocal formulas hold for \(A\) marks anchored at \(B\). Nonnegativity of the cubic heights implies all external shallow stations are outside the open interval of the other shallow page. Under disjointness of the two station sets, the closed intervals themselves are disjoint (and may each be a point).

Here are all non-equal-height profile cases. Suppose \(p>q\) and place \(A\) on the left. Subtract \(q(F_B-F_A)\) and \(q(F_A-F_B)\) from \(12\ell_A,12\ell_B\), respectively, and divide by \(p-q\). At each \(A\) station \(x_i\) and \(B\) station \(x_k\) the resulting affine lines \(U_A,U_B\) obey
\[
 U_A(x_i)=a_i F_B(x_i),\quad U_A(x_k)=-(1-b_k)F_A(x_k),\qquad
 U_B(x_k)=b_k F_A(x_k),\quad U_B(x_i)=-(1-a_i)F_B(x_i)
 \tag{7}
\]
with flags \(a_i,b_k\in\{0,1\}\). All the indicated quadratic values are strictly positive. At a collapsed own station the two flags agree because the corresponding own line value agrees and its multiplier is positive.

If \(A\) is wide, the pattern \((a_1,a_2)=(0,1)\) extrapolates strictly positive to every \(B\) station, impossible. The pattern \((1,0)\) extrapolates strictly negative, forcing all \(b_k=0\). If \(B\) is wide, \(U_B=0\) then forces both \(a_i=1\), impossible. If \(B\) is collapsed, \(U_B\) is zero at its right station but has value zero at the left \(A\) station and a strictly negative value at the right \(A\) station, also impossible. Thus \(a_1=a_2\), and (7) gives opposite uniform \(b\) flags. If \(A\) is collapsed and \(B\) wide, interchange their roles and reflect longitude. In these cases \(\ell_A\) and the reflected height line \(-\ell_B\) are distinct positive multiples of \(F_B-F_A\), with common zero in the open longitude gap. Neither support line can hit the other active segment, so the actual necessary unfolded incidence cannot survive the limit. If both intervals collapse at distinct stations \(a,b\), the difference \(\ell_A-(-\ell_B)\) at \(a\) is \((2a_1-1)(p-q)F_B(a)/12\), and at \(b\) it is \((2b_1-1)(p-q)F_A(b)/12\); both are nonzero. Again neither actual limiting support can hit the opposite collapsed center. The necessary incidence statement applies before taking limits: a valid noncollinear unfolded quartet has an interior endpoint, so some support hits the opposing active segment; a wholly collinear one has coincident supports. Thus \(p>q\) is impossible, and swapping \(p,q\) gives
\[
 p=q,\qquad 12\ell_A=p(F_B-F_A),\qquad
 12\ell_B=p(F_A-F_B).
 \tag{8}
\]
For equal heights each line in (8) agrees at all shallow stations by (6), so its identity needs only two distinct stations, not a positive width for either page.

## 4. A high site's own mate is cubic, and then its mixed profiles contradict

Consider the actual same-page mate \(M\) of the chosen high \(P\). If \(h_M/D^3\) were unbounded, pass to a subsequence with \(h_M\gg D^3\). Relative to either shallow anchor line in §1, its raw transverse ordinate is negative, with magnitude \(h_M(1+o(1))\); the high ordinate has magnitude \(pD(1+o(1))\) and is also negative. Opposite reflection signs would increase the squared length by \(4y_Py_M\gg D^4\) in (1), impossible for the same-page exact length, which is exactly the raw folded Euclidean distance. Thus the signs agree at both shallow anchors. Apply (4) to this actual same-page pair and divide by \(\epsilon^4|X-Y|^2\), taking a common limiting unit direction of its support. At each of the two shallow anchor pages this direction must define a line through the normalized high site's limit and one of that anchor page's limiting stations: each determinant factor after dividing by \(|X-Y|\) tests exactly this incidence. The two comparison coordinate charts have the same limiting axes since their actual slopes are \(O(D^2)\), and differ only by horizontal translation. The high site's limiting spine height is nonzero, so its fixed directional line cannot contain two different spine stations. This contradicts disjointness of the two anchor station sets. Hence \(M\) itself is \(O(D^3)\).

Write \(z,b\) for its normalized longitude and cubic height limits. Use (5) relative to \(A\). If \(M\) shares \(P\)'s sign, its same-page zero excess forces \(F_A(z)=0\). It then has opposite sign to the high \(Q\); its exact cross excess with \(Q\) forces \(12\ell_A(z)=-pF_A(z)=0\). This contradicts (8), as \(F_B(z)>0\) at either \(A\) station (the intervals are disjoint). Thus \(M\) has the sign opposite to \(P\), and the same sign as \(Q\). The own-page zero excess and the cross excess to \(Q\) in (5) now give \(12(b+\ell_A(z))=-pF_A(z)\) and \(12b=pF_A(z)\). By (8) this is \(F_A(z)+F_B(z)=0\), with \(F_A(z)\ge0\). Repeat with anchor \(B\), where the analogous same-sign case is impossible, to obtain \(12b=pF_B(z)\ge0\). Both polynomials must therefore vanish at \(z\), contrary to disjointness of their root sets.

This contradiction establishes the cross-page shallow station collision. It leaves genuine colliding branches and sequences with fewer than two order-\(D\) high pages unresolved.

**Review status.** Analytic proof checked with explicit stated scope and assumptions; not Lean-formalized.
