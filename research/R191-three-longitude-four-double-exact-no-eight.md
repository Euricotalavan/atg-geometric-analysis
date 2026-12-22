# No exact four-double book with at most three literal spine longitudes

**Theorem.** Eight distinct marks in four open Euclidean book pages, two marks per page, cannot match a curvature \(-1\) hyperbolic distance table when they use at most three distinct literal spine longitudes. Heights are arbitrary positive and there is no scale restriction. The theorem works in any real hyperbolic dimension. It is an exact finite station slice; it does not rule out more than three longitudes or sequences converging to such station counts.

Call a page vertical if its two marks have a common longitude, spanning otherwise. We use the positive spherical moment kernel established in [the two-longitude note](R191-two-longitude-four-double-exact-no-eight.md), with its short derivation included below.

## 1. A scalar vertical-extension obstruction

**Lemma.** Suppose a vertical double at one longitude is joined, at that same longitude, by one mark from another page. No third page can have a vertical double at any different longitude, in an exact hyperbolic realization.

Unfold the first double and the extra mark. The three labels have the exact Euclidean collinear distances of signed stations
\[
 t_0=-a_0<0<t_1=a_1<t_2=a_2.
\]
This fixes the same signed geodesic coordinates in H² (or Hᵈ) by triangle equality; the origin is the actual interpolated virtual spine point. There is no restriction on ordering \(a_0,a_1,a_2\) as **absolute** depths; they may have a duplication except \(a_1<a_2\) because these two are in the same vertical double.

A proposed third-page mark at a different longitude of gap \(W>0\), of positive book depth \(b\), has cosh distances \(H_W(a_i+b)\) to these three labels, where \(H_W(v)=\cosh\sqrt{W^2+v^2}\). On the true hyperbolic geodesic the cosh distance to any fixed mark has the form \(U\cosh t+V\sinh t\) by the hyperboloid representation. Divide by \(\cosh t\), and interpolate affinely at \(\tanh t_1\) between \(\tanh t_0\) and \(\tanh t_2\). This gives the necessary zero
\[
 G_W(b)=\ell_0 H_W(a_0+b)-H_W(a_1+b)+\ell_2 H_W(a_2+b)=0,
 \tag{1}
\]
where
\[
 \lambda=\frac{\tanh a_2-\tanh a_1}{\tanh a_2+\tanh a_0}\in(0,1),
 \quad
 \ell_0=\lambda\frac{\cosh a_1}{\cosh a_0}>0,\quad
 \ell_2=(1-\lambda)\frac{\cosh a_1}{\cosh a_2}>0 .
\]
These weights always satisfy the signed interpolation identity, independent of \(W,b\).

There is a finite positive measure \(\mu_W\) on \([-1,1]\) with positive mass on every open subinterval and with \(H_W(v)=\int e^{vs}\,d\mu_W(s)\). Indeed,
\[
 \partial_w \cosh\sqrt{w^2+v^2}
 =w\int_{S^2}\exp(v\omega_1+w\omega_2)\,d\sigma(\omega)
\]
for uniform surface probability \(\sigma\), by rotation and the uniform marginal of one coordinate. Integrate \(w\) from zero to \(W\), and add the initial \(\cosh v\) from the two endpoint atoms. Thus (1) is the Laplace transform at \(b\) of the signed density
\[
 U(s)=\ell_0e^{a_0s}-e^{a_1s}+\ell_2e^{a_2s}
\]
against \(\mu_W\). To find its endpoint signs, use the signed interpolation identity on the function \(t\mapsto\cosh(t+b)\). In \(G_0(b)\) only \(t_0=-a_0\) is replaced by its absolute value, giving the exact identity
\[
 \tfrac12(e^b U(1)+e^{-b}U(-1))
     =2\ell_0\sinh a_0\sinh b .
\]
In particular \(U(-1)<0<U(1)\).

A nonzero linear combination of at most three distinct real exponentials has at most two distinct real zeros: factor out one exponential, differentiate and apply Rolle inductively (duplicated exponents simply combine first). Thus \(U\) changes sign at exactly one position \(s_0\in(-1,1)\), from negative to positive. An additional isolated touching zero would not affect its sign. If \(G_W(b_0)=0\), write
\[
 G_W(b)-e^{(b-b_0)s_0}G_W(b_0)
 =\int e^{b_0s}
   \bigl(e^{(b-b_0)s}-e^{(b-b_0)s_0}\bigr)U(s)\,d\mu_W(s).
\]
For \(b>b_0\) the integrand is nonnegative and positive on nonempty intervals, so the result is strictly positive; for \(b<b_0\) it is strictly negative. Hence (1) has at most one real root, in particular at most one positive depth. A third-page vertical double at this other station has two **distinct** depths, so is impossible. The lemma allows all possible duplicated absolute depths of the original three marks.

## 2. Station and page masks

The **station exclusion itself** has a still simpler geometric proof; the scalar lemma above is retained as a useful separate matching restriction.

* Two pages that span the **same** pair of stations unfold to a strict convex Euclidean quartet: there are two distinct endpoints on each of the two extremal supporting lines of constant longitude. Similarly, any two vertical doubles at **different** longitude stations unfold to a strict convex Euclidean quartet. Such a quartet cannot match H² by strict diagonal chord comparison. Thus all vertical pages, if more than one, must share one station.
* One vertical page at a station cannot coexist there with two marks of two **different other pages**. The double together with either other mark forces them onto the same true hyperbolic geodesic with respective **negative** signed coordinates \(-h_1,-h_2\). Their exact hyperbolic distance would be \(|h_1-h_2|\), not the cross-page book sum \(h_1+h_2\). In particular, if two vertical pages occupy that station, no mark from a third page can be there, and a third vertical page is impossible.

At one or two stations these facts already exclude four doubles: at most one span has the available longitude pair, and the remaining doubles cannot be vertical at different stations or all share a station. At exactly three longitudes let \(v\) be the number of vertical pages.

* **\(v=0\).** Four distinct spans among three possible unordered station pairs are impossible.
* **\(v=1\).** The three spans must use all three types. At the vertical station two different spans have endpoints, forbidden by the second elementary fact.
* **\(v=2\).** Both vertical pages must share a station. Both spans avoid it by the second fact; they would repeat the unique remaining station pair. If one tried different vertical stations, their strict convex unfolded quartet already rules that out, irrespective of adjacent or outer spans.
* **\(v\ge3\).** Any two vertical pages must share their station, but a third there is impossible.

This completes the exact three-longitude exclusion.

## 3. Optional H²-specific shared-fiber consequence

If two vertical double pages share one longitude in H², all exterior marked longitudes must be pairwise different. The scalar lemma's proof applies to individual exterior marks, so if two have the same different longitude they must have the same depth \(b\). They cannot be distinct in the same page, hence are in different pages; their distance is \(2b\). Their distances to the anchor geodesic's marks agree, so in H² their points are actual reflections across that geodesic, with midpoint \(O\) on it and signed transverse heights \(\pm b\). (This reflection step is dimension-specific.) For a signed anchor \(t\) at absolute depth \(a=|t|\), right-triangle comparison now gives
\[
 d_H(O,X(t))=\operatorname{arcosh}\bigl(H_W(a+b)/\cosh b\bigr)>a.
\]
This distance is strictly increasing in \(a\). Two positive anchors \(0<a_1<a_2\) therefore put \(O\) to the left of their Euclidean geodesic-coordinate midpoint; together with \(d(O,X(a_2))>a_2\) this forces \(O<0\) in signed coordinates. The two negative anchors force \(O>0\) by the same argument. Contradiction.

In particular at exactly four literal longitude stations in H² there can be **at most one vertical page**. If two vertical pages existed they must share a station, and their four exterior marks would require four more distinct stations by the shared-fiber conclusion above.

There are simple necessary span-mask restrictions even when there is at most one vertical page. Order the four stations \(0<1<2<3\), using the symbols for order only. With one vertical page its station can be incident to at most one spanning page. If none is incident, the three spans form the triangle on the other sites. If one is incident, the other two form a two-edge path on the remaining three, so the three edges are a four-vertex tree. These are only incidence candidates.

With **no** vertical page the four spanning pairs must be distinct. The particular triple of span types \(02,12,13\) is impossible, so any four-edge set containing it is excluded. Indeed unfold the shorter \(12\) against \(02\), which shares its right endpoint and contains its horizontal interval. The longer segment's line cannot hit the shorter active segment: at every longitude within that shorter interval the longer line is in its own opposite open half-plane. The shorter line must therefore meet the longer segment to the left of station 1. For its positive height to become negative there, the physical shorter page's height must **increase** from 1 to 2. Unfolding \(12\) against \(13\) gives the reverse requirement: the only possible hit is to the right of 2, and its height would have to **decrease** from 1 to 2. These strict requirements conflict. This forbids the three four-edge masks obtained by adding \(01,03,\) or \(23\) to the stated triple. No other four-station mask is claimed realizable.

**Review status.** Independent review passed on the scalar positive moment variation, final exact station masks, and H²-specific shared-fibre refinements. Not Lean-formalized.
