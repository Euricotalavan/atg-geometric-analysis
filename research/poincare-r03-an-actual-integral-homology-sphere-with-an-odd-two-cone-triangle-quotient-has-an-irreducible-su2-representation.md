# An actual integral homology sphere with an odd two-cone triangle quotient has an irreducible SU(2) representation

Let \(M\) be a closed oriented integral homology three-sphere and suppose its actual group has a surjection onto
\[
              \Delta(A,B,2)=\langle x,y\mid x^A=y^B=(xy)^2=1\rangle,
                        \qquad A,B>1\text{ odd}.
\]
Then \(\pi_1(M)\) has a representation into \(SU(2)\) with nonabelian image. This applies to any actual supplied triangle quotient, including the hyperbolic triangle cases, not just the finite icosahedral case. It does not require that \(\Delta(A,B,2)\) itself admit a nonabelian \(SU(2)\) representation with those exact relations: the lift occurs on the actual integral homology-sphere group.

## 1. A direct compact projective representation of the triangle

Identify \(SU(2)\) with the unit quaternions and its central quotient with \(SO(3)\). Choose the genuine angles
\[
 \alpha=\frac{\pi(A-1)}{2A},\qquad
 \beta=\frac{\pi(B-1)}{2B}.
\]
Since the odd integers \(A,B\) are at least three, these angles lie in \([\pi/3,\pi/2)\). Thus \(0<\cot\alpha\cot\beta\le1/3<1\). Choose imaginary unit quaternions \(i,n\) whose Euclidean dot product is \(\cot\alpha\cot\beta\); their axes are distinct. Set
\[
                     a=\cos\alpha+i\sin\alpha,\qquad
                     b=\cos\beta+n\sin\beta .
\]
Their projective classes in \(SO(3)\) have exact orders \(A,B\), since \(a^A,b^B=\pm1\) and the integer \((A-1)/2\) is coprime to \(A\), similarly for \(B\). The real part of their product is exactly
\[
                 \operatorname{Re}(ab)=
                       \cos\alpha\cos\beta-\sin\alpha\sin\beta(i\cdot n)
                       =0.
\]
The product is a unit purely imaginary quaternion, so its square is \(-1\) and its projective class has order two. Thus the projective classes give an actual representation of the displayed triangle.

Their projective images do not commute. If they did, conjugating \(a\) by \(b\) in \(SU(2)\) would give either \(a\) or \(-a\). The latter is impossible because \(\cos\alpha>0\) and real parts are preserved by conjugation. The former requires commuting imaginary directions when both sines are nonzero, equivalently parallel or antiparallel axes, which our chosen strictly intermediate dot product excludes. Thus the image in \(SO(3)\) is nonabelian in every one of the stated odd-cone cases, including when the abstract triangle is infinite. No discreteness or faithfulness of this particular compact representation is asserted.

## 2. Lift on the actual integral homology sphere

Compose this projective representation with the actual supplied group surjection. Its obstruction to an \(SU(2)\) lift is the pullback of the central extension
\[
                         1\longrightarrow C_2\longrightarrow
                                SU(2)\longrightarrow SO(3)\longrightarrow1
\]
to \(G=\pi_1(M)\). In detail, choose a lift of each individual group image and form the central sign of the product of two lifts versus the chosen lift of their product. Associativity gives a degree-two \(G\)-cocycle with trivial \(C_2\)-coefficients. If its class in \(H^2(G;\mathbb F_2)\) is zero, adjusting the chosen lift of each element by the sign of a degree-one cochain makes this cocycle identically zero, giving an actual homomorphism lifting the projective representation.

For the actual universal cover \(\widetilde M\), simply connectedness implies \(H^1(\widetilde M;\mathbb F_2)=0\). Its actual Borel projection to \(BG\), with total space homotopy equivalent to \(M\) (the orbit projection has contractible fibre), has low-degree spectral sequence
\[
                E_2^{i,q}=H^i(G;H^q(\widetilde M;\mathbb F_2)).
\]
The term \(E_2^{2,0}=H^2(G;\mathbb F_2)\) has no outgoing differential and no incoming differential: the only possible source in the first quadrant is \(E_2^{0,1}=0\). It therefore survives and injects by the total-degree-two filtration into \(H^2(M;\mathbb F_2)\). This last group is zero by the actual integral homology-sphere hypothesis and universal coefficients. Hence the obstruction class is zero. This uses neither irreducibility of the underlying manifold nor its recognition as any standard closed manifold. The resulting actual \(SU(2)\) lift has nonabelian image because its projective image is nonabelian.

## 3. Exact conditional application to a normalized cyclic word

If the actual group of an integral homology-sphere filling has a supplied quotient of the normalized four-word form in the [standalone four-word algebra theorem](poincare-r03-a-perfect-cyclic-four-word-presentation-has-an-exact-projective-visibility-criterion-in-every-characteristic.md#2-exact-triangle-quotient-and-sufficiency-over-each-algebraic-closure), with both divisor marks \(A,B>1\), then that quotient has the full abstract triangle quotient \(\Delta(A,B,2)\). Both marks are odd by the sum-one equations. The result above therefore gives a nonabelian \(SU(2)\) representation of the actual filling group. In particular, if the given normalized word is the actual marked common quotient of several fillings, this conclusion holds for every integral homology-sphere recipient. This mechanism includes infinite triangles and does not require a binary lift on the abstract cyclic presentation. It is conditional on the supplied marked quotient: no occurrence or physical identification of a four-word chart is inferred from this algebra.
