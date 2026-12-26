# An actual equivariantly hyperbolic threefold closure has a calibrated signed disk-contact lower bound

**R574 — actual supplied invariant hyperbolic metric and actual disjoint tubes.** Let \(Q\to S^3\) be a supplied connected simple irregular degree-three branched knot covering of the known sphere, with actual ramified circle \(B\), pseudobranch \(B'\), and genuine degree-six regular closure \(q:N\to Q\). In this note suppose an actual closed hyperbolic metric on \(N\) is supplied in which the genuine \(S_3\)-action is isometric. Keep the actual three inertia circles \(F_1,F_2,F_3\), so \(F_2,F_3\) are the two true degree-one lifts of \(B\) along \(q\). Give them the orientations transported by the actual deck permutation from the common oriented base knot. Their actual metric lengths are \(\ell_i>0\), and in this equivariant metric \(\ell_1=\ell_2=\ell_3=\ell\).

For any actual disjoint embedded metric normal tubes of radii \(R_2,R_3>0\) around \(F_2,F_3\), every actual spanning disk \(D\) of \(B\) transverse to \(B'\) has even contact number \(a=|D\cap B'|\) and satisfies
\[
  \ell_2\sinh R_2+\ell_3\sinh R_3 \ \le\ 2\pi(a-2).
\]
In particular, for any common radius \(R\) for two disjoint such tubes,
\[
                 a\ \ge\ 2+\frac{\ell\sinh R}{\pi},
\]
rounding upward to an even integer. The proof does not assume that the lifted spanning surface is incompressible in the closed manifold or minimizes genus. Nor is there any claim of a universally supplied invariant metric, a uniform lower tube radius over all presentations, or an upper bound for contacts.

## 1. The actual tube form and its exact comass

Each actual \(F_i\) is a connected one-dimensional component of the fixed-point set of a genuine orientation-preserving isometric involution. Hence it is a totally geodesic embedded circle: a local geodesic initially tangent to the fixed axis is fixed by uniqueness of the metric geodesic, and the actual fixed locus is smooth in the given cyclic branch model. The closed geodesic is nonconstant and noncontractible in a hyperbolic manifold. Choose the stated disjoint embedded normal tubes. Their ordinary Fermi coordinates on the cover of the axis are
\[
          ds_{\rm hyp}^2=dr^2+\cosh^2 r\,ds^2+\sinh^2 r\,d\vartheta^2,
\]
where \(s\) is oriented arclength along the actual geodesic. For example these coordinates follow directly from the hyperboloid chart
\[
 (\cosh r\cosh s,\ \cosh r\sinh s,\ \sinh r\cos\vartheta,\ \sinh r\sin\vartheta)
\]
with its induced Minkowski metric. The tube quotient is by the actual screw translation advancing \(s\) by the true primitive geodesic length and rotating the normal angle by its real holonomy angle; in particular the longitudinal form \(ds\) is invariant and smooth at the core (on each coordinate chart it is the axial coordinate differential). The embedded normal tube and the metric circle supply these marked coordinates; no arbitrary torus framing is being substituted.

For \(i=2,3\), choose a smooth function \(h_i:[0,R_i]\to[0,1]\), vanishing near both endpoints and equal to one except near the endpoints. Put
\[
       f_i(r)=\int_r^{R_i} h_i(u)\cosh u\,du,\qquad
       \eta_i=f_i(r)\,ds .
\]
Since \(f_i\) is constant near the core, this is smooth there; it is zero near the tube's boundary. It therefore extends as an actual smooth global one-form by zero outside that tube. Its derivative on the tube is
\[
                d\eta_i=-h_i(r)\cosh r\,dr\wedge ds .
\]
The comass of a two-form means the maximum of its absolute values on orthonormal oriented two-frames. The metric formula makes \(dr,\cosh r\,ds\) orthonormal there, so the comass of \(d\eta_i\) is \(h_i(r)\le1\) (also zero near the axis and outside the collar). The two actual tube supports are disjoint. Consequently \(\eta=\eta_2+\eta_3\) has \(d\eta\) of comass at most one everywhere. In the actual oriented geodesic marks,
\[
              \int_{F_i}\eta=\ell_i\int_0^{R_i}h_i(u)\cosh u\,du.
\]
The integral tends to \(\ell_i\sinh R_i\) when the two endpoint cutoffs of \(h_i\) tend to zero. This calculation uses the true core length and actual embedded radius.

## 2. The true signed lifted surface and efficient intrinsic finite covers

By the [actual signed disk lift theorem, §1](poincare-r03-an-actual-simple-threefold-cover-with-hyperbolic-regular-closure-forces-at-least-four-pseudobranch-disk-contacts.md), the inverse image \(S=q^{-1}D\) has two boundary circles \(F_2,F_3\) each projecting with degree \(+1\) to the same oriented \(B\), with the induced surface orientations obtained by orienting \(D\) accordingly. The branch chart and boundary monodromy give even \(a\). For \(a=0\) the actual two lifts would be disks bounding these noncontractible geodesics, impossible. Thus \(a>0\), \(S\) is connected and orientable, \(\chi(S)=2-a\); its two oriented boundary components are precisely the oriented \(F_2,F_3\) used in the tube integrals. It is important that these are **both** positive oriented boundary marks, not opposite signs.

For each integer \(n\ge1\), take an ordinary connected cyclic surface cover \(p_n:S_n\to S\) of degree \(n\) by the actual homomorphism \(\pi_1S\to C_n\) assigning the first and second oriented boundary elements \(+1,-1\), respectively, and all handle generators zero. Such a homomorphism exists by the ordinary oriented two-boundary surface relation, and is onto. The actual boundary circles of this cover are therefore still exactly two, each of degree \(n\) over its corresponding boundary of \(S\). Orient by the local covering. Euler characteristic multiplies, giving
\[
        \chi(S_n)=n(2-a),\qquad b(S_n)=2,\qquad
        g(S_n)=n(a-2)/2 .
\]
Here the surface cover is intrinsic to the actual lifted spanning surface; it is **not** asserted to extend to a cover of \(N\).

Compose \(p_n\) with the actual inclusion \(S\subset N\). Give \(S_n\) a triangulation in the ordinary \(\Delta\)-complex sense with just two vertices, one on each boundary circle, and one edge around each boundary circle. Such a triangulation follows from the standard cut polygon: cut an orientable genus-\(g(S_n)\) surface with two boundary circles by \(2g(S_n)+1\) arcs with endpoints at these chosen vertices (disjoint interiors), obtaining a polygon, and triangulate the polygon before restoring the paired edges. The quotient triangles have only the two specified vertices, even if a triangle has repeated labelled vertices in the quotient. The elementary counting of edges (two single boundary edges) gives the exact triangle number
\[
                 T_n=2-2\chi(S_n)=2+2n(a-2).
\]

Straighten the image of each triangle in the supplied hyperbolic \(N\) using the actual universal metric cover \(\mathbb H^3\): lift each simplex, replace it by the geodesic simplex with the same lifted vertices, and project back. Straightening commutes with the manifold deck isometries, so it agrees on common edges, and the resulting piecewise smooth map has the same actual boundary loop degree on each of the two geodesic core circles. Indeed each boundary edge lifts to a path along its true axis advancing the covered arclength \(n\ell_i\), and its straightened edge is that same directed axis segment. No injectivity of the surface map is needed. A nondegenerate straight triangle lies in a hyperbolic plane and has area at most \(\pi\) by Gauss–Bonnet; a degenerate triangle has area zero. Thus the sum of parametrized areas of the \(T_n\) triangles is at most \(\pi T_n\). Both the fixed boundary degrees and the area estimate concern this legitimate mapped surface, not an inferred embedded geodesic surface.

## 3. Stokes and the exact limiting contact budget

Apply Stokes to the smooth one-form \(\eta\) of §1 on this actual straightened surface map. The internal edge integrals cancel in the oriented domain triangulation. The boundary integrals have the same positive orientation on both cores and use their genuine degree-\(n\) maps. Since \(d\eta\) has comass at most one, the absolute value of its integral over any parametrized triangle is bounded by the parametrized area. Hence
\[
 \begin{split}
 n\left(\ell_2\int_0^{R_2}h_2(u)\cosh u\,du+
         \ell_3\int_0^{R_3}h_3(u)\cosh u\,du\right)
    &\le \pi T_n\\
    &=2\pi+2\pi n(a-2).
 \end{split}
\]
For fixed cutoffs, divide by \(n\) and let \(n\) tend to infinity. Then let the cutoffs shrink to the tube endpoints, so the two integrals converge to \(\sinh R_i\). This proves the stated lower bound without the extraneous bounded Euler-triangulation term, and hence its common-radius consequence. The positivity already forces \(a>2\), and large values of the actual product \(\ell\sinh R\) strengthen the required even contact count in this supplied metric. No implication from a hyperbolic metric without the actual isometric inertia action is used. \(\square\)