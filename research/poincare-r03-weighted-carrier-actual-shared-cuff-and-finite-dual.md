# Shared actual cuff and finite weighted obstruction for a minimal carrier

Use the exact setting, physical pieces, and weighted disk-injection argument of [the general minimal-carrier constraint](poincare-r03-general-weighted-carrier-cuff-disk-constraint.md), §§1–2. In particular \(Y\) is the actual interior relative recut, with every genuine meridian meeting the full real cuff multicurve at least four times, and each exterior cut-handlebody sector belongs to its actual A or B side. The two conclusions below do not assert that two disks can be made disjoint or that their physical path phases match merely because their boundaries use a common cuff.

## 1. A genuine simultaneous cuff used by a six-hit disk and an opposite short disk

At least one of the following holds.

1. Some actual exterior cut vertex has a genuine meridian with geometric cuff count two or four.
2. There are two genuine exterior meridians in opposite actual cut vertices, with a common physical cuff of \(P\) met by both boundaries, one of total geometric cuff count six and the other of total count at most ten.

Here contact counts are the actual individual geometric intersections with the whole disjoint multicurve, attained simultaneously in one representative of each boundary. These are not contact counts with arbitrary copies of unrelated cuff classes.

Suppose neither conclusion holds. Each actual exterior disk has even total count at least six. At each physical cuff \(c\), mark its A sector if some actual total-six disk in that actual A cut vertex has positive geometric intersection with \(c\), and likewise for B. Both sectors cannot be marked: their two actual witness disks of total counts six and six would already give conclusion 2. Normalize angles by \(\pi\). At every \(c\) give the actual \(Y\) sector weight \(1/2\); if exactly one exterior sector is marked give it weight \(1/3\) and the other \(1/6\); if neither is marked give them both \(1/4\). Thus the total weight at each actual cuff is one.

A six-hit meridian uses only marked sectors by definition, so its weight is two. An eight- or ten-hit meridian cannot have a positive geometric intersection in a sector of weight \(1/6\): the actual opposite sector is marked there by a genuine six-hit meridian, the forbidden second alternative. All its contacts therefore cost at least \(1/4\), so its weight is at least two. Each disk of total at least twelve has weight at least two from the lower bound \(1/6\) per contact. Actual \(Y\) disks have weight at least two. The verified weighted injection then injects the actual nontrivial group of \(Y\) into the trivial group of \(M\), a contradiction. This produces actual marked information absent from mere adjacency of numerical vertex minima: the two disks genuinely meet their **same actual cuff**. No stronger simultaneous boundary comparison is claimed.

## 2. A finite inequality certificate using whole real meridians

For each actual piece \(V\), consider the vectors \(a(D)=(i(\partial D,c))_c\) of geometric intersection counts of its genuine meridians \(D\), indexed by the actual cuff sectors in its boundary. Use only the coordinatewise-minimal attained vectors. This is a finite set by Dickson's lemma for \(\mathbb N^j\); every attained vector dominates a minimal attained one (strict descent decreases the sum). If no meridian exists use the empty set. This is an existence assertion, not an algorithm for enumerating exactly this finite set. Choose one genuine disk representative of each minimal vector.

The weighted criterion remains valid with nonnegative weights. For a singular null loop whose weighted count is strictly below \(2\pi\), add sufficiently small positive perturbations to the zero weights on **its piece alone**, keeping this finite singular count below \(2\pi\). Any genuine meridian's weighted lower bound only increases. The singular-to-simple argument therefore still fills its boundary inside that piece boundary. This small perturbation is used only in this inference for the fixed singular loop, not in the global weight assignment. For the global angle argument, \(\alpha=\pi-w\) may equal \(\pi\); angles are formal corner coefficients. Interior vertex curvature is at most zero and now outside vertex curvature is at most zero rather than strictly negative. The disk total is still \(2\pi\), so there is still a bounded face of strictly positive curvature, allowing exactly the same physical vertex deletion. Thus a nonnegative assignment meeting all actual budgets would give genuine injections just as before.

Let \(x_{V,c}\ge0\) be the rational normalized weight variables. The finitely many relevant inequalities are
\[
 \sum_{V\ni c}x_{V,c}\le1\quad\text{for each real cuff }c,\qquad
 \sum_c a(D)_c\,x_{V,c}\ge2\quad\text{for each chosen actual disk }D\subset V.
\]
Every feasible assignment would satisfy all genuine meridian inequalities, because the finite vectors are coordinatewise minimal and weights nonnegative. Over this finite rational system real feasibility would imply rational feasibility (e.g. choose a rational point in the affine hull of the minimal face containing a feasible point). Thus the system is infeasible over the reals by actual injection and \(\pi_1M=1\).

The alternatives theorem for linear inequalities gives nonnegative multipliers \(t_D\) on the genuine disk rows and \(u_c\) on the true cuff rows with
\[
 \sum_{D\subset V}t_D\,a(D)_c\ \le u_c\quad\text{for every sector }(V,c),
 \qquad
 2\sum_D t_D>\sum_c u_c.
\]
Indeed write the disk rows as \(-a(D)\cdot x\le-2\), add the cuff rows with coefficients \(u_c\), and use \(x\ge0\): the combined variable coefficients are nonnegative, whereas the combined right side is strictly negative. Conversely Farkas gives exactly such a contradiction; its other variable sign constraints simply enforce the displayed nonnegative coefficients. The cone and strict bound are rational, so normalize the strict gap to at least one and take a rational certificate. Scale to integers, and decrease each \(u_c\) to the largest of the three actual sector loads. Therefore there is a finite nonempty **integer multiset of genuine disks** with
\[
  \sum_{\text{actual }c}\max_{V\ni c}
      \left(\sum_{D\subset V} t_D\,i(\partial D,c)\right)
       <2\sum_D t_D .
\]
All \(t_D\) are multiplicities of actual disks, counted separately by physical piece. This is a finite linear infeasibility certificate, not a claim the disks are simultaneously disjoint or that the sectors' contact points can be aligned in their cyclic order. For example if all exterior disks have at least six contacts, with \(y\) inside and \(o\) outside disks counted with multiplicity, the maximum-load sum is at least \(4y\) and at least \(3o\); thus any certificate necessarily has \(y>0\) and \(y<o<2y\). That illustrates the need for actual two-side information, not a surgery from the inequality alone.
