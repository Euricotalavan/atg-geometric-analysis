# The actual six-tip surgery square has an integral-homology-sphere midpoint and a single surface-longitude integer

This computes the exact H1 register of the previously proved actual symmetric two-cusp square, using the supplied simply connected OFF-diagonal source and the real bounding-pair surface. It gives a genuine double-branched-cover IHS at the midpoint of the two lower filling slopes. It does not infer trivial fundamental group at that midpoint, and it does not assert that either upper surface longitude is homologically zero.

Supply the actual symmetric filling square X, involution exchanging the two actual torus boundaries, the actual γ unknot quotient and true preferred lower longitude, with the literal upper surface-framed slopes μ_i, λ_i. The source Q is the off-diagonal filling (μ_1+kλ_1, μ_2) and is simply connected; k is the actual signed twist exponent up to the chosen convention and is even by the physical tip parity theorem. The diagonal (μ_1+jλ_1,μ_2+jλ_2) filling for any integer j is a real double branched cover of KNOWN S³, by the actual ordinary 1/j filling of the known lower unknot exterior, with the same single actual branch knot exterior. No cyclic surgery guard is assumed.

## 1. The two actual core circles and their single longitude homology class

Regard X as the actual exterior of the two surgery cores in the original off-diagonal Q. This uses the local single-seam gluing-twist description: in the original surface identification (M∪id W) the two circles are literally the original seam curves c1,c2 pushed slightly in the common actual S collar, with their surface parallels λ_i unchanged. The off-diagonal filled meridians are
$$m_1=\mu_1+k\lambda_1,\qquad m_2=\mu_2.$$
Orient the two actual core circles so they represent the SAME oriented homology class on this common surface S: the genuine B_+ genus-one two-boundary subsurface has them as its two oppositely induced oriented boundaries. Orient m_i by positive linking with the corresponding oriented filled core (and choose λ_i oriented as that core's surface parallel, adjusting the signed convention k if necessary). Then the two actual surface longitude curves represent the SAME class Λ in H1(X). Indeed push the interior of the actual B_+ slightly off the two drilled core neighborhoods, maintaining its oriented boundary curves as the two actual surface parallels on their drilled tori. This supplies an honest oriented surface in X with boundary λ1−λ2. One can work directly with the drilled collars: remove tiny boundary collar strips of B_+, keeping parallels on the physical torus sides; those are the prescribed surface framing curves. Thus [λ1]=[λ2]=Λ, not merely equality after some unrelated fill.

Since Q is an integral homology sphere, its actual two-component link exterior X has H1(X)=Z² with basis m1,m2 (ordinary Mayer–Vietoris or Alexander duality for a link in an IHS, using the literal filled core meridians). The coefficient of a peripheral longitude along its own meridian is its self framing integer, and its coefficient along the other is the actual oriented mutual linking number of the two cores in this IHS: subtract the preferred longitude of each component, which has zero coefficient of its own meridian. This slope basis description follows from real linking homomorphisms on cycles in X: their values on the basis meridians are the standard coordinate vectors. For λ1,λ2, those off-diagonal coefficients are the SAME mutual linking number w (the symmetry of linking for disjoint oriented knots in an oriented IHS); λ_i is a small actual push of its own core in Q, so its linking with the other equals the actual mutual linking. Combined with equal Λ, both self-framing coefficients must be that same w. Consequently
$$
[\lambda_1]=[\lambda_2]=\Lambda=w(m_1+m_2),\qquad
[\mu_1]=m_1-k\Lambda,\quad [\mu_2]=m_2.
$$
The equality of the surface-framing integers with mutual linking is determined by the actual surface relating the two seams, not an arbitrary link assumption.

For clarity the common deck involution may reverse the chosen oriented cores: its boundary action preserves the induced orientation of A and exchanges c1,c2, so when those two curves are oriented homologously it takes each oriented one to the NEGATIVE of the other. Orient the original μ,λ slopes accordingly. The two unoriented slope systems still exchange exactly as in the preceding actual square. On H1, in these orientation choices its action is
$$\tau(m_1)=-m_2-k\Lambda,\quad
\tau(m_2)=-m_1+k\Lambda,\quad \tau(\Lambda)=-\Lambda.$$
In particular the physical quotient is consistent with the single integer w for every value; the involution itself does not force w=0. The following homology calculation just uses the actual basis and longitude relation.

## 2. Exact filling order and the even midpoint

Fill X in both cusps using the actual symmetric integer j slopes μ_i+jλ_i. In H1 this kills the two columns
$$
m_1+(j-k)\Lambda,\qquad m_2+j\Lambda.
$$
The determinant of these two vectors in the actual off-diagonal meridian basis is
$$
\det
\begin{pmatrix}1+(j-k)w&jw\\(j-k)w&1+jw\end{pmatrix}
=1+(2j-k)w.
$$
The resulting abelian group is cyclic of signed order as computed (use the primitive integral relation obtained by subtracting the two equal-column entries in a suitable row: the first column coefficients have difference 1 and hence are relatively prime; an actual integral change of basis puts a primitive first column in Smith form). Equivalently its H1 has order |1+(2j-k)w| when that integer is nonzero. Since k even the integer is odd for every j, so indeed never zero, consistent with these being actual double covers of a knot.

In particular take the genuine integer j=k/2=n. The two columns form a unimodular basis and the midpoint diagonal filling
$$Q_{\mathrm{mid}}=X(\mu_1+n\lambda_1,\mu_2+n\lambda_2)$$
is an INTEGRAL HOMOLOGY SPHERE. By the actual lower unknotted quotient construction, it is also a genuine classical double branched cover of KNOWN S³ along a single physical knot. This is valid for every w and does not presume that either original diagonal has H1 zero. It is not an assertion that the midpoint's π1 is trivial.

Re-center the true surgery coordinates at that midpoint filling: take m'_i=μ_i+nλ_i, the actual midpoint meridians of its two cores. They form an actual Z² basis of H1(X), and m'_1+m'_2=m1+m2, so still Λ=w(m'_1+m'_2). The original source off-diagonal is the concrete filling
$$Q=X(m'_1+n\lambda_1, m'_2-n\lambda_2),$$
and its exchanged off-diagonal is the same Q. Thus there is an actual asymmetric pair of opposite twists from a double-branched-cover IHS; the surface push longitudes are genuine lifts of the lower preferred longitude, but need not be the zero classes upstairs. In the midpoint the actual upper cores again have common mutual linking and common self surface framing w by the same real longitude basis computation. The zero-longitude / mutual-linking-zero case w=0 is an additional geometric or homological guard, not obtained here.

No finite quotient, cyclic surgery, or branch-sphere classification is invoked from the computed H1. The remaining actual question is whether the true opposite-twist off-diagonal simply connected filling with n≠0 can be recognized by further geometry of the marked X, or whether the defect geometry forces n=0. The midpoint IHS gives a concrete symmetric classical reference, not a general recognition theorem.

Dependencies: exact actual filling square and same-seam surgery @12:59:28.292632Z16674B; exact actual even exponent @12:52:44.215256Z8943B. Independent WHOLE requested, especially the literal B_+ surface longitude equality in the off-diagonal exterior and slope orientation choices. No public writes.
