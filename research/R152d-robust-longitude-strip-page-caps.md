# R152d. Robust longitude-strip page caps in literal Euclidean books

## Four-page cap in a narrow spine-longitude strip, without a diameter bound

Let a set of distinct labeled marks in a literal Euclidean book match hyperbolic-plane distances exactly. Fix \(h>0\). Among the marks of book height at least \(h\) whose spine coordinates lie in any interval of width
\[
\delta\le \tfrac12\sqrt{h\tanh h},
\]
there are at most **four occupied open pages**. There is no assumption about the number of other pages, the spread of the heights above \(h\), or the marked diameter. This is a quantitative neighborhood version of the [common-longitude classification R152a](R152a-common-longitude-hyperbolic-fiber-classification.md), not a global bound for varying spine coordinates.

Choose one mark on each of five candidate distinct pages. Denote their heights by \(H_i\), spine coordinates by \(x_i\), and set \(a_i=\coth H_i\). The \(5\times5\) hyperbolic cosh Gram \(C\) has diagonal 1 and off-diagonal \(\cosh\sqrt{(x_i-x_j)^2+(H_i+H_j)^2}\). After congruence by the positive diagonal matrix with entries \(1/\sinh H_i\), write it as \(G_0+E\), where
\[
G_0=aa^{\mathsf T}+\mathbf1\mathbf1^{\mathsf T}-2I
\]
is the comparison table with all five spine coordinates equal. On the subspace perpendicular to both \(a\) and \(\mathbf1\), of dimension at least three, this comparison form is exactly \(-2I\).

For each off-diagonal entry set \(L=H_i+H_j\ge2h\), \(d=\sqrt{L^2+(x_i-x_j)^2}\) and \(q=\delta^2/(4h)\). Then \(0\le d-L\le q\). Write \(c=\coth h\). The cosh addition identity, with \(a_i,a_j\le c\), gives the uniform bound
\[
0\le E_{ij}=\frac{\cosh d-\cosh L}{\sinh H_i\sinh H_j}
 \le (c^2+1)(\cosh q-1)+2c\sinh q=:B(q).
\]
Indeed \(\cosh L/(\sinh H_i\sinh H_j)=a_i a_j+1\) and \(\sinh L/(\sinh H_i\sinh H_j)=a_i+a_j\). This normalization is what removes any upper height or diameter restriction. The diagonal of \(E\) is zero.

Under the stated width, \(q\le1/(16c)\le1/16\). The elementary Taylor-series bounds \(\cosh q-1\le q^2\), \(\sinh q\le2q\) for \(0\le q\le1\) imply
\[
B(q)\le \frac{1+c^{-2}}{256}+\frac14\le \frac1{128}+\frac14<\frac12 .
\]
The symmetric perturbation \(E\) has operator norm at most its maximal absolute row sum, hence \(<2\). Therefore \(G_0+E\) stays strictly negative on the indicated subspace of dimension at least three. But a cosh Gram of H² points is a pullback of the ambient Lorentz form with only two negative directions. Congruence preserves the obstruction, a contradiction.

More generally any \(\delta\) satisfying \(B(\delta^2/(4h))<1/2\) works. For a bounded longitude interval of length \(W\), partition it into \(n=\max\{1,\lceil W/\delta_0\rceil\}\) subintervals of width at most \(\delta_0=\tfrac12\sqrt{h\tanh h}\). At heights at least \(h\), at most \(4n\) distinct open pages are represented in the whole interval, regardless of diameter. The page sets in the subintervals can overlap; only the union upper bound, not an additive count or a lower bound, is asserted. Thus an infinite number of represented pages in a bounded longitude band would force heights to approach the spine. The theorem does not bound the total number of pages in an unbounded band or the unrestricted finite capacity.

## Four tall distinct pages: a uniform longitude-strip exclusion

Let four marks lie in four distinct pages of a literal Euclidean book, with positive heights h_i≥H and longitude spread max x_i−min x_i≤δ. Assume H>arccoth 7. Put

    A=coth H ∈ (1,7),  w=δ²/(4H),
    m(A)=max{−8, A²−6A−3},
    γ=(4−m(A))/(4A²+2)>0.

Their book distance table is not realizable in H² whenever

    3 w e^w (A²+1) < γ.

The strict final inequality is the perturbation gate; the height and diameter bounds on the marks themselves can be non-strict. There is no restriction on how large the heights are. This is a four-mark screen for distinct pages and a longitude strip, not a theorem about arbitrary book layouts.

**Proof.** Set a_i=coth h_i∈(1,A]. Normalize the cosh Gram by multiplying it on both sides by diag(csch h_i). At common longitude the normalized matrix would be B=aaᵀ+11ᵀ−2I, and perturbation of longitude leaves the diagonal fixed. As in the common-fiber theorem, the two update eigenvalues λ_+≥λ_- are those of G=[[Σa_i²,Σa_i],[Σa_i,4]], and λ_+≥4. Put F=2Σa_i²−(Σa_i)². This polynomial is convex in each coordinate separately (coefficient of that coordinate squared is +1), so its maximum on the cube [1,A]^4 is achieved at a corner. With k coordinates equal to A, the values for k=0,1,2,3,4 are exactly

    −8, A²−6A−3, −8A, −3A²−6A+1, −8A².

The last three are all at most −8 for A≥1. Thus F≤m(A)<4 when 1≤A<7. The relation det(G−2I)=F−4 now gives λ_-<2 and

    2−λ_- = (4−F)/(λ_+−2) ≥ (4−m(A))/(4A²+2) = γ,

since λ_+−2≤tr G−2≤4A²+2. The other unperturbed absolute eigenvalues of B are λ_+−2≥2 and the two values 2 of the fixed negative modes. Also γ≤2 since m(A)≥−8 and 4A²+2≥6. Hence B has least singular value at least γ, including the case a parallel to 1.

For distinct pages, write S=h_i+h_j≥2H. The exact distance sqrt(S²+(x_i−x_j)²) exceeds S by at most (x_i−x_j)²/(2S)≤w. The absolute off-diagonal change after normalization is at most

    w e^w cosh(S)/(sinh h_i sinh h_j) = w e^w(a_i a_j+1) ≤ w e^w(A²+1),

using the derivative and cosh(S+w)≤cosh(S)e^w. The symmetric perturbation has zero diagonal and operator norm at most the maximum absolute row sum, at most 3w e^w(A²+1). Under the strict gate this is below γ, so the resulting normalized cosh matrix and hence the actual one have rank four. A four-mark H² cosh Gram has rank at most three, a contradiction.

Two convenient non-strict input specifications:
* The displayed strict gate is guaranteed if δ≤√(2Hγ/[3e(A²+1)]). In that case w≤γ/[6e(A²+1)]<1, and the perturbation bound is at most γ/2.
* For H=log 2 one can allow δ≤2/5. Then A=5/3 and γ=54/59. Since log 2>2/3, w<3/50, so the perturbation is at most 34/47<54/59 using e^w≤(1−w)⁻¹.
