# The actual common-label annulus boundary gives an exact determinant and primitive-difference register in the original third bank

**R611/R612 — necessary integral homology only, not a primitive disk inference.** Retain the actual matched annulus \(A\subset M\) and its actual oriented HNN presentation for the merged two minimum-four banks, as in [the genuine matched-annulus theorem](poincare-r03-two-actual-common-high-label-four-contact-banks-have-a-marked-nonseparating-annulus-and-an-exact-handlebody-hnn-splitting.md), and the actual original simply connected source \(Q=M\cup H\) with the actual third handlebody. Write \(p,q\in\mathbb Z-\{0,1\}\) for the actual signed scar parameters of that theorem, and \(m=p-q\). Orient the two actual annulus boundary circles \(\gamma_z,\gamma_v\) coherently along the annulus (that is, by the same core direction, **not** the opposed induced boundary orientations).

In the original third handlebody the difference of the images of these two coherently oriented circles is a primitive nonzero integral first-homology class. Their own two homology images form a \(2\times2\) integral column matrix \(B_H\) in the actual \(z,v\) cuff basis. If \(m=0\), they form an integral first-homology basis of the actual third handlebody. If \(m\ne0\), their determinant satisfies
\[
                       \det B_H\equiv \pm1\pmod{|m|}.
\]
In particular at every prime dividing \(m\ne0\) the two images form a basis modulo that prime; at *any* prime they cannot both vanish. These are assertions of ordinary homological primitivity, not that either circle is geometrically primitive in the original cap, or that the original source is recognized.

## Proof

On the true common boundary \(\partial M=\partial H\), the actual cuff circles \(z,v\) are disjoint and the actual annulus boundary circles are disjoint. By the actual span construction the circle \(\gamma_z\) meets \(z\) exactly once and misses \(v\), while \(\gamma_v\) meets \(v\) exactly once and misses \(z\). Choose arbitrary fixed directions of \(z,v\); with the prescribed coherent annular directions of \(\gamma_z,\gamma_v\), the cross-intersection matrix between these pairs is diagonal with entries \(\pm1\). Both pairs have zero internal intersection. Thus these four classes form a genuine integral basis of the genus-two surface lattice, by unimodularity of their algebraic intersection matrix (which has determinant one). This argument deliberately does not require reorienting one of the two annulus boundaries incompatibly with the other.

The two actual \(z,v\) cuff classes form a basis of \(H_1(H;\mathbb Z)\) by its true independently known-sphere theta comparison. They also form a basis of \(H_1(M;\mathbb Z)\). Indeed [the genuine merged-bank theta exterior theorem](poincare-r03-the-actual-common-label-two-four-contact-bank-is-a-known-sphere-theta-exterior-with-marked-connected-sum-single-caps.md) proves that attaching both actual indicated cuff handles to this \(M\) gives a known ball, so killing the two actual classes gives trivial first homology. Moreover the exact actual presentation of \(M\) is
\[
           \pi_1(M)=\langle x,y,s\mid s^{-1}x^p y^{-q}s
                                           =x^{p-1}y^{1-q}\rangle .
\]
Its abelianization is the rank-two free abelian group on \([x]=[y]\) and \([s]\), since the displayed single relation abelianizes to \(x-y=0\). In particular \([x]\) is an actual primitive integral homology generator. The two cuff classes generate this free rank-two homology group and hence form a basis. Use their actual same directions to identify the two cuff homology bases.

The actual two annulus boundary circles represent the annular core up to based access. With the coherent annular orientations, their images in \(H_1(M)\) are equal, and by the actual first scar word both equal
\[
                      \pm(p-q)[x]=\pm m[x],
\]
with the same sign for both according to the chosen core orientation. (The second scar word also has \(x-y\) relation, giving the identical value.) Consequently the two columns of the actual matrix \(B_M\) of these boundary images in the \(z,v\) basis are equal, and each entry is divisible by \(m\) if \(m\ne0\); if \(m=0\), the entire matrix is zero.

The actual ordinary Mayer–Vietoris sequence for the connected boundary and the two genuine banks identifies the first homology of the original \(Q\) with the cokernel of the actual map from \(H_1(\partial M)\) to \(H_1(M)\oplus H_1(H)\). In the integral basis verified above this map has the block matrix
\[
                     \begin{pmatrix}
                           I_2 & B_M\\
                          -I_2 & -B_H
                       \end{pmatrix}.
\]
Eliminating the two shared cuff coordinates gives the exact presentation by \(B_H-B_M\), up to an overall sign on its two relations. The original supplied simple connectivity gives \(H_1(Q)=0\), so
\[
                         B_H-B_M\in\mathrm{GL}(2,\mathbb Z).
\]
If \(m=0\), this says \(B_H\) itself is unimodular. If \(m\ne0\), reduce the same actual matrices modulo \(|m|\) to obtain the displayed determinant restriction. This uses no independently prescribed matrix or alteration of the actual attachment.

Finally, put \(e=(1,-1)^T\). Since the two \(B_M\) columns coincide, \(B_M e=0\), so the difference of the two actual third-bank circle classes is \(B_H e=(B_H-B_M)e\). A unimodular integral matrix sends a primitive nonzero integral vector to a primitive nonzero vector. Thus their coherent difference is primitive and cannot vanish modulo any prime, which also excludes both original circle images vanishing simultaneously modulo that prime. This proves all assertions in the literal original third bank. It gives no genuine dual meridian for those circles and does not imply the actual round-handle test's geometric hypothesis. \(\square\)
