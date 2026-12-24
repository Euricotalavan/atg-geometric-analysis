# A fixed actual nonseparating meridian labels genus-two fillings by one true slope

R494, seat 1. This distinguishes the marked filling disk set from the unmarked filled topology.

## 1. Recover the true remaining slope from the old disk set

Let \(W\) be compact connected orientable with one actual genus-two boundary \(\Sigma\), and fix one actual nonseparating essential curve \(c\subset\Sigma\). A marked genus-two handlebody attachment here is considered up to a homeomorphism of the filling handlebody commuting with its exact boundary marking, or, equivalently, by its disk set on the actual \(\Sigma\). Among those attachments using \(c\) as a meridian, their marked disk sets are in bijection with the genuine unoriented slopes on the actual torus \(\partial W[c]\).

For the forward construction take \(C(c)\), the genuine cobordism from \(\Sigma\) to its compressed surface, formed by a product collar and a true 2-handle on the \(c\)-annulus. The negative boundary is one torus \(T\) with its two actual cap spots, and \(W\cup_{\Sigma} C(c)\) is the same marked \(W[c]\), with its unchanged complementary collar. Viewed in the reverse direction \(C(c)\) is \(T\times I\) with one actual 1-handle. Every genuine attaching handlebody using \(c\) contains this cobordism: use the actual 2-handle neighborhood of its \(c\)-disk, whose remaining cut handlebody is one solid torus. Conversely, each real slope \(s\) on \(T\) gives a handlebody by attaching a solid torus of meridian \(s\) to \(C(c)\), since this is a solid torus with an extra 1-handle. The outside marking is unchanged. Two such solid torus gluings with the same meridian are equivalent by a homeomorphism relative to \(C(c)\), by the usual extension of a meridian-preserving torus homeomorphism over the solid torus.

For the converse fix based accesses in this \(C(c)\). Its group is \(P*\mathbb Z\), where \(P=\pi_1(T)\cong\mathbb Z^2\) is the group of the actual lower torus, and \(\pi_1(\Sigma)\to\pi_1(C(c))\) is surjective since \(C(c)\) is obtained by adding just a 2-handle to a collar. After the solid-torus attachment its group is
\[
                    (P/\langle s\rangle)*\mathbb Z,
\]
and the kernel on the unchanged torus subgroup \(P\) is exactly the primitive subgroup \(\langle s\rangle\). The marked handlebody disk set determines the kernel from \(\pi_1(\Sigma)\) since any real complete disk system presents the handlebody by compressing the boundary and capping the actual sphere. Surjectivity through \(C(c)\) therefore determines the induced kernel on \(P\) and recovers \(s\) as an unoriented slope. This also proves that different choices of the genuine compressing disk with the same prescribed rim cannot change the recorded slope. Distinct \(s\)'s are distinct marked disk sets, not merely distinct nominal attachments.

## 2. A marked multiplicity dichotomy

By the [one-torus filling census](poincare-r03-any-fixed-actual-one-torus-parent-has-at-most-one-simply-connected-filling-type.md), there is **at most one marked simply connected completion using \(c\)** unless the boundary-bearing prime of \(W[c]\) is a solid torus. In the latter case all simply connected completions have the same unmarked topology, but there can be infinitely many different marked disk sets.

More precisely, there are two distinct marked completions using \(c\) that already give the known \(S^3\) **if and only if \(W[c]\) is a solid torus**; then there are infinitely many. The forward implication forces its boundary-bearing prime to be a solid torus by the slope uniqueness above. Each fixed closed prime factor of \(W[c]\) occurs as a genuine connected summand of the already known \(S^3\), so it is itself \(S^3\) by Schoenflies applied to the actual sum spheres (or oriented prime uniqueness for the known \(S^3\)). Hence \(W[c]\) itself is a solid torus. Conversely, if \(W[c]\) is a solid torus, every actual slope meeting its true meridian once gives the standard two-solid-torus \(S^3\), and these give infinitely many distinct marked disk sets by §1.

For a fixed simple \(W\), one can apply this to the nonseparating members of its [actual Lackenby exceptional list](poincare-r03-a-fixed-actual-simple-genus-two-parent-has-a-finite-handlebody-filling-census.md). Each such member whose boundary-bearing prime is not a solid torus contributes at most one marked simply connected completion. This is not a claim that a simply connected completion uses a nonseparating exceptional curve, or that the exceptional meridian sets of two arbitrary fillings intersect.
