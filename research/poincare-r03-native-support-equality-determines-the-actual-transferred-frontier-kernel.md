# A genuine support-equality star determines the exact transferred frontier kernel

Use the actual integral homology sphere, and the [genuine support-equality torus star](poincare-r03-native-support-equality-sews-a-genuine-torus-star-around-the-twisted-cap.md), §1. Keep its actual central decomposition \(Q=H_0\cup_U C_B^*\), and its \(c\) actual separating tori \(T_1,\ldots,T_c\), with the genuine exterior pieces on their respective sides. Let \(N^*=N_{n,f}\) be the actual capped twisted base, \(p:U\to N^*\) its orientation double, and \(\alpha_*\) the actual horizontal inclusion into \(H_0\). Work over \(\mathbb F_2\). Index the true base frontier circles by \(b_1,\ldots,b_f\). For each \(T_j\), let \(\mathcal C_j\) be the set of indices of its actual \(B\)-vertical annuli in the genuine alternating annular pairing cycle. Then
\[
 \ker\!\big(\alpha_*\circ p^!:H_1(N^*;\mathbb F_2)\to H_1(H_0;\mathbb F_2)\big)
       =\left\langle \sum_{i\in\mathcal C_j}[b_i]\ :\ 1\le j\le c\right\rangle.
\]
In particular the transfer into the handlebody has rank \(n+f-c=s-c+1\), where \(s=n+f-1\). It is an isomorphism to \(H_1(H_0;\mathbb F_2)\) if \(c=1\). More generally after quotienting the target by the transferred frontier span, its induced map from the base modulo its frontier span is injective. In particular the actual capped horizontal image in \(\pi_1(H_0)\) cannot be cyclic if \(n\ge2\). There is no assumption that the full horizontal group injects, that the annular pairings agree, or that an exterior is a solid torus.

## 1. The true boundary tori generate the precise seam kernel

Each \(T_j\) separates the original integral homology sphere, and its one actual corresponding exterior piece \(P_j\) is an integral homology solid torus by the [torus Mayer–Vietoris computation](poincare-r03-native-twisted-support-equality-forces-an-odd-marked-torus-cycle.md), §2. Thus \(H_2(P_j;\mathbb F_2)=0\). Mayer–Vietoris for the actual star \(M=Q\cup\bigsqcup_jP_j\) now presents \(H_2(Q;\mathbb F_2)\) on the true boundary cycles \([T_j]\) with sole relation their total sum: \(H_3(M;\mathbb F_2)\) is one-dimensional, and its connecting map is the sum of the actual boundary fundamental classes, obtained by cutting the original fundamental cycle along those tori. The next term \(H_2(M;\mathbb F_2)\) is zero. This presentation does not assume the individual \(T_j\)'s remain incompressible.

Both actual pieces \(H_0,C_B^*\) in the central sewing are handlebodies, so \(H_2\) of each vanishes. Mayer–Vietoris for their actual common lid \(U\) thus identifies \(H_2(Q)\), by its connecting map, with the kernel of
\[
                    H_1(U)\longrightarrow H_1(H_0)\oplus H_1(C_B^*) .
\]
The image of the specified \([T_j]\) under this map is the sum of all its actual rim circles in \(U\). Indeed split the triangulated torus cycle into its actual \(A\)- and \(B\)-panel chains in the genuine decomposition of \(Q\); the boundary of the \(B\) chain is precisely the union of the two horizontal rims of every actual \(B\)-vertical annulus in that cycle. Each such pair is the complete lift of the corresponding named frontier circle \(b_i\). Thus the connecting image is literally \(p^!(\sum_{i\in\mathcal C_j}[b_i])\).

## 2. The actual double-cover transfer and the exact kernel

For the actual two-fold covering of the bordered base, put any finite cellular structure on the base and lift it. Modulo two, the chain maps give the short exact sequence
\[
 0\longrightarrow C_*(N^*;\mathbb F_2)
       \xrightarrow{\,p^!\,} C_*(U;\mathbb F_2)
       \xrightarrow{\,p_*\,} C_*(N^*;\mathbb F_2)\longrightarrow 0:
\]
on each base cell the first map is its two lifted cells added and the second identifies each lift with the same base cell. Since \(H_2(N^*;\mathbb F_2)=0\) (the actual base has boundary), the homology transfer on \(H_1(N^*)\) is injective. Also \(p_*p^!=0\) over \(\mathbb F_2\). The actual map \(U\to C_B^*\) therefore kills the transfer in homology, since the bundle projection is a homotopy equivalence \(C_B^*\to N^*\) and restricts on \(U\) to \(p\). It follows that a transferred class dies in \(H_1(H_0)\) precisely when it lies in the entire seam kernel computed in §1. The injectivity of \(p^!\) and its marked boundary computations prove the displayed equality.

The frontier circles in the connected bordered \(N^*\) have precisely their total-sum relation over \(\mathbb F_2\). The sets \(\mathcal C_j\) are a partition into nonempty sets, so their sums span a space of dimension \(c-1\). Since \(H_1(N^*)\) has rank \(n+f-1=s\), the asserted rank follows. The exact kernel is contained in the actual frontier span. Thus if a base class maps into the transferred frontier span, it differs from a frontier class by the displayed kernel and itself lies in that span. This is the stated injection after taking the corresponding quotient of the target. In particular the image rank is at least \(n\) since \(c\le f\), so for \(n\ge2\) it cannot come from a cyclic horizontal subgroup. This is a true homological statement on the actual capped lid, not a free-factor or geometric primitivity criterion.
