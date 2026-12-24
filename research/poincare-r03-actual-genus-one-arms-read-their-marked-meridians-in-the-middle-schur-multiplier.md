# Actual genus-one arms read their marked meridians in the middle Schur multiplier

Keep the genuine original integral homology sphere, the actual old level, and the marked auxiliary \(C\) of the [universal central middle-extension theorem](poincare-r03-centralizing-the-actual-middle-kernel-gives-the-universal-central-extension-of-its-marked-quotient.md). Write \(Q\) for the actual middle quotient, \(E\to Q\) for its universal central extension obtained from the original group, and \(D=H_2(Q;\mathbb Z)\) for its central kernel. An actual genus-one arm on the old level is supplied by a rim bounding genuine separating disks on \(C\) and one original bank, with one true once-holed torus side. In that side take the real \(C\)-meridian \(\mu\), an actual complementary direction \(\eta\), and the other bank's meridian slope with true signed coordinates \(p\mu+w\eta\), \(w\ge1\), \(\gcd(p,w)=1\). Such four arms are supplied in the [genuine genus-two two-lens chart](poincare-r03-every-actual-distance-three-middle-handlebody-has-two-marked-genus-one-auxiliary-factors.md), but no arbitrary chart is assumed to supply them.

Let \(q_\eta\in Q\) be the image of the actual complementary direction and \(r\) its exact order; it is finite and divides \(w\). Let \(\tau_\eta\in D/rD\) be the cyclic restriction class of the central extension, given by the \(r\)-th power of any lift of \(q_\eta\). Then the actual marked meridian image \(d_\mu\in D\) satisfies
\[
             d_\mu\equiv -p^{-1}(w/r)\tau_\eta\pmod{wD}.
\]
The factor \(w/r\) means the well-defined map \(D/rD\to D/wD\) given by multiplication by \(w/r\), and \(p^{-1}\) is any inverse modulo \(w\) (the statement modulo \(1D\) is empty).

For a prime \(\ell\mid w\), if \(v_\ell(w)>v_\ell(r)\), the real meridian class vanishes in \(D/\ell D\). More generally if \(s\) independent \(\ell\)-classes of the actual \(C\)-meridian lattice have been found to vanish there using supplied arms, then
\[
                      \dim_{\mathbb F_\ell}(D/\ell D)\le g-s .
\]
This is an obstruction on an actual chart and the integral multiplier of its group quotient, not an identification of the original group with its quotient.

## 1. Work on the genuine capped genus-one arm

The bounding rim of the supplied once-holed torus is killed in the original group by the real original disk, hence is killed in \(E\). The two actual generators \(\mu,\eta\) of this torus therefore have commuting images in \(E\); equivalently the homomorphism from the arm factors through the capped torus group for this calculation. The actual slope \(p\mu+w\eta\) bounds the genuine other-bank disk. Write \(\iota:D\hookrightarrow E\) for its central inclusion, using additive notation on \(D\). In \(E\) one has
\[
                 \iota(p\,d_\mu)\,\widetilde\eta^{\,w}=1 ,
\]
where \(\widetilde\eta\) is the actual image of \(\eta\). The image of \(\mu\) is central because it bounds the genuine \(C\)-disk. Passing to \(Q\) gives \(q_\eta^{\,w}=1\), including \(r=1\) when this direction dies projectively. No assumed order for the original longitude or a chosen lift is used.

If \(t\) is any lift in \(E\) of \(q_\eta\), its \(r\)-th power is in \(D\). Replacing \(t\) by \(t c\), \(c\in D\), changes that power by \(r c\), which is exactly the definition of the class \(\tau_\eta\). Changing the based access to the torus conjugates both chosen directions; it cannot change a central power. Replacing \(\eta\) by a complementary coordinate \(\eta+k\mu\) changes the old signed \(p\) by \(-kw\) and leaves the projective direction fixed, so the congruence uses the same actual slope. Using \(\widetilde\eta\) to evaluate the cyclic restriction gives
\[
                p\,d_\mu=-(w/r)\,\iota^{-1}(\widetilde\eta^{\,r})
\]
inside the central group. Reducing modulo \(wD\) and inverting the unit \(p\) proves the formula.

## 2. Reduction at a prime keeps the actual disk marks

For \(\ell\mid w\), the map \(D/wD\to D/\ell D\) is defined. If \(\ell\) divides \(w/r\), every term on the right of the formula maps to zero. If \(\ell\) does not divide \(w/r\), then \(\ell\mid r\) and the exact value is the mod-\(\ell\) image of \(\tau_\eta\), multiplied by the specified unit \(-p^{-1}(w/r)\bmod\ell\). These assertions include the case \(q_\eta=1\).

The true surjection \(L_C\to D\) from the universal-extension result induces \(L_C/\ell L_C\twoheadrightarrow D/\ell D\). Its domain has dimension \(g\); the \(s\) independent old meridian vectors just proved zero belong to its kernel, giving the displayed inequality. For example at \(\ell=2,\ Q=A_5\), the cyclic restriction at a projective involution is its nontrivial binary sign and at an odd-order direction gives zero modulo two when \(w\) is even. This specializes to the previously established [actual binary parity rule](poincare-r03-actual-a5-middle-representations-have-a-unique-binary-lift-and-a-marked-arm-parity-register.md). The present formula is integral and does not silently replace old winding by the order of an element in \(Q\).