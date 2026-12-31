# The actual zero-transfer mixed surgery grid has a symmetric integral Casson polynomial and exact diagonal, core-moment and reflection register

R808. This is a portable signed consequence of the actual mixed-bank markings, independent of hyperbolicity or an assumed second simply connected partner. It is not a count of SU(2) representations.

Supply an actual connected orientable two-torus-boundary bank D with actual orientation-preserving involution h exchanging the boundary tori and their common marked slope pair (a,b). Supply the actual H1(D;Z)=Z², with the two a images an integral basis and both b images zero. As in the independently audited portable mixed bank, b is the actual meridian of the lower solid torus, and the boundary markings on both bank ends are inherited from its actual degree-one sheet maps. Write s_j=a+j b and give all filled manifolds the orientation of D. Choose the simultaneous meridian/longitude sign convention on both ends so that replacing s_j by s_{j+r} on a core in an integral homology sphere is its signed 1/r surgery. The involution preserves the oriented boundary pairing, so the same convention works on both ends; if the originally named basis has the opposite convention simultaneously reverse the overall sign of all surgery derivatives below.

For all integers k,l put Z(k,l)=D(s_k,s_l), and let f(k,l) be its ordinary integral Casson invariant. Then there are integers A,B,E such that

    f(k,l)=A+B(k+l)+Ekl.  (1)

This formula applies to the actual full grid, without assuming all those targets are simply connected or actual known spheres. If the supplied actual source Q=Z(0,n) is simply connected and n≠0, then

    A=-nB,  f(k,l)=B(k+l-n)+Ekl.  (2)

In particular, for N_0=Z(0,0), N_n=Z(n,n), and the actual two corresponding reverse surgery cores J_0,J_n in Q,

    λ(N_0)=-nB,  λ(N_n)=n(B+nE),    
Δ_{J_0}''(1)/2=B,  Δ_{J_n}''(1)/2=B+nE.

Thus n² divides the SUM of the two oriented diagonal Casson invariants, and the difference of the two marked symmetric Alexander half-second-moments is an integer multiple of n. The two moments need not agree.

If E≠0 and B(B+nE)≠0, all integral Casson-zero pairs of this actual bank occur in a finite explicitly computable divisor register,

    (Ek+B)(El+B)=B(B+nE).  (3)

If E=0 and B≠0, all Casson-zero pairs lie on the line k+l=n. If E≠0 but B(B+nE)=0, they lie on the axes k=0 or l=0 when B=0, and on the lines k=n or l=n when B=-nE. If B=E=0, the invariant supplies no restriction. No vanishing Casson target is asserted simply connected; in particular these geometric lines are not paths of simply connected fillings.

## 1. Basis, actual cores, and separate affine dependence

The genuine integral Mayer–Vietoris relation for any pair of solid-torus caps kills exactly the two respective a basis vectors, with no torsion. Thus every Z(k,l) is an integral homology sphere. Leave the first cap unfilled and attach the second with s_l. The actual partial bank P_l=D(*,s_l) has H1=Z, its remaining a image a primitive generator and its remaining b image zero. The actual core K^0_l of the s_0 cap in Z(0,l) is a knot in that manifold with this true exterior; its actual meridian is a and actual preferred longitude is b (up to simultaneous sign). Replacing the actual cap with s_k is exactly 1/k surgery on that actual knot, with the meridional case k=0. No extra longitude twist is available.

Use the classical Casson unit-numerator surgery formula in arbitrary oriented integral homology spheres. A primary pre-Poincaré source for the change formula is C. Lescop, *Un algorithme pour calculer l'invariant de Walker*, BSMF 118 (1990), pp.364–365, theorem restating Walker's marked comparison, https://www.numdam.org/article/BSMF_1990__118_3_363_0.pdf. In the present primitive-longitude and unit-numerator case the correction vanishes: it is a universal function of those true slopes and the longitude, and applying the same marked comparison to a genuine solid torus gives zero since all the indicated unit-numerator targets are known spheres and its normalized Alexander polynomial is 1. Walker invariant is twice Casson's on IHS, as stated in the same source. Equivalently the standard formula in this specialization is

    λ(Z_{1/k}(J))-λ(Z)= k Δ_J''(1)/2.

The identical arbitrary-IHS formula is restated explicitly with all integer k in J.-B. Meilhan, *Borromean surgery formula for the Casson invariant*, §2.1.1, Theorem 2.1(2), printed p.2 of the paper's numbering (RIMS1515 PDF page 2), https://www.kurims.kyoto-u.ac.jp/preprint/file/RIMS1515.pdf.

The normalized Alexander polynomial is integral symmetric and equals 1 at t=1. Its half-second-moment is an integer from pairing the Laurent terms at exponents i,-i. Thus, fixing l, the actual f(k,l) is affine integral in k. Exactly the same true partial-bank argument shows affine integral dependence on l for every fixed k. Set

    A=f(0,0),  B_1=f(1,0)-A,  B_2=f(0,1)-A,    
E=f(1,1)-f(1,0)-f(0,1)+A.

From the two separate affine dependences

    f(k,l)=f(0,l)+k(f(1,l)-f(0,l))=A+B_1k+B_2l+Ekl.

The actual h extends by exchanging the two indicated caps from Z(k,l) to Z(l,k), an orientation-preserving homeomorphism; no assertion that it extends as a self-map of the unequal filling. Thus B_1=B_2=B and (1) follows.

If Q is simply connected its Casson invariant is zero directly: it has no irreducible SU(2) representations, so the defining count is empty. This uses no sphere recognition. Substitute f(0,n)=0, giving (2). The actual preferred-coordinates cores in Q are exactly those in the portable R806 signed diagonal calculation: changing second slope s_n back to s_0 is -1/n surgery, while changing first slope s_0 to s_n is +1/n. For any row l the true core half-second moment is B+lE, by its unit increment and the surgery formula. Hence the two actual moments in Q are B and B+nE, as asserted. Equation (3) and all degenerate cases are literal algebra from (2). If the right hand side is nonzero, enumerate its signed integer divisors d; set k=(d-B)/E and l=(B(B+nE)/d-B)/E whenever integral. This is a finite list of actual marked possibilities, not a recognition criterion.

## 2. Actual orientation-reversing exchange derivative

Suppose additionally there is an actual orientation-reversing self-homeomorphism of D, preserving the set of its two boundaries (possibly exchanging them), acting with the same integer reflection on both sets of slope indices s_j→s_{c-j}. This is an extra geometric guard; neither the existence of the reversal nor this slope action is inferred from the Casson polynomial. It gives an actual orientation-reversing map between Z(k,l) and Z(c-k,c-l), with order of the ends immaterial by h. The Casson sign therefore implies the polynomial identity

    f(k,l)+f(c-k,c-l)=0

for all integers k,l. Its kl coefficient is 2E, so E=0. Its constant term is then 2A+2Bc, so A=-Bc. For an actual simply connected Q=Z(0,n) this combines with A=-Bn to give B(c-n)=0. In particular, either c=n or all Casson invariants of the actual mixed grid and all its marked core half-second-moments vanish. Even when c=n the two actual reverse knots in Q have equal signed half-second moments, because E=0.

These are exact necessary conditions, not a geometric forced reversal, not all-zero Alexander polynomials (only their second moments), not general SU(2)-cyclic filling, and not a proof of the arbitrary mixed source. The actual one-partner row theorem, the fixed-bank hyperbolic arithmetic and the representation multiplicity gates are independent additional constraints. No public writes. Independent hostile WHOLE requested.
