# An actual four-branch-point simple threefold sphere map with trivial ramified marked class has singleton double torus action trivial modulo four projectively

**R677 — exact local arithmetic obstruction to a single elementary singleton-marked twist.** Let \(p:T\to S\) be a genuine connected oriented simple threefold branched map of spheres with four literal lower branch marks, their four actual ramified upper marks \(R\), and four actual singleton upper marks \(J\). Supply a genuine compatible orientation-preserving pair \((\phi,h)\) on these actual spheres. Suppose that the upper marked mapping class of \(h\), remembering \(R\) and forgetting \(J\), is identity. Then its effect on the integral first homology of the actual ordinary double torus branched over \(J\) in \(T\), taken up to its ordinary deck sign, satisfies
\[
                    \boxed{\qquad [h_{J,2}]\equiv [I]
                                   \pmod4\quad\text{in }PSL_2(\mathbb Z/4).
                                   \qquad}
\tag{1}
\]
This is a condition on the actual local singleton marked action, not merely on the filled upper ordinary sphere (on which all orientation-preserving maps are isotopic to identity). In particular for any genuine primitive integral slope \(v\) on that double torus, the actual algebraic intersection determinant of \(v\) and its transformed slope is divisible by four. No compatible map with trivial \(R\)-marked class can have the elementary nontrivial \(J\)-marked class of a single pure two-point full twist supported in a \(J\)-two-mark disk after forgetting \(R\): such a twist lifts to the square of a primitive torus Dehn twist, which is not \(\pm I\bmod4\). Also no such map sends a genuine primitive singleton-double cap meridian to a slope of determinant distance two. We do **not** infer that every spatial singleton crossing change necessarily has distance two on this boundary, nor that every \(R\)-preserving bank extension has trivial \(R\)-marked boundary class. No general width conclusion follows.

More generally there is a genuine compatibility relation between the two projective torus actions after forgetting the other marks: in appropriate actual bases the \(J\)-action modulo four factors through the \(R\)-action in \(PSL_2(\mathbb Z)\), by a homomorphism taking the two explicitly realized adjacent generators to the matrices computed below. This statement refers to actual four-mark spheres (for example true four-contact cap boundaries), not arbitrary positive-genus mixed braid images.

## 1. The three real double tori and the actual degree-three lattice

Use the actual meridian normalization for the transitive four-branch sphere cover from @08:19:52.295551Z and @08:36:21.915104Z: after a genuine geometric marking and one actual sheet relabeling, the ordered transported transpositions of a real consecutive interval of four branch values are
\[
                                  (a,a,b,b),\qquad a\ne b .
\]
Name the lower positive half twists between consecutive points \(s\) (first two) and \(t\) (middle two). In the actual ordinary double torus \(Y\to S\) branched at the four lower marks their lifts act, in a suitable ordered actual oriented homology basis \(v,w\), by the usual matrices
\[
                T_0=\begin{pmatrix}1&1\\0&1\end{pmatrix},
              \qquad U_0=\begin{pmatrix}1&0\\-1&1\end{pmatrix}.
\tag{2}
\]
Here \(v\) is the genuine full lift circle of the first real branch interval, and \(w\) that of the middle interval. In the twofold branch charts they meet at a shared actual branch point, with one genuine transverse crossing after a slight isotopy, so their primitive oriented classes give a symplectic basis. The local lift of a positive lower half twist is one positive torus Dehn twist along the corresponding actual lift circle. This is the usual degree-two annular twist chart (the genuine annulus quotient \( (\theta,s)\sim(-\theta,-s)\) of @08:35:14.960697Z §2); the oriented intersection sign fixes the two opposite off-diagonal entries in (2). We take matrix representatives up to the double deck involution sign throughout. Equivalently choose the two oriented classes so that the standard positive twist conventions give (2).

Recall the genuine ordinary regular degree-six cover \(X\) completed with order-two normal branch charts over the four base marks. Its group is the actual \(S_3\) monodromy group; the sign quotient gives \(Y\), and the simple threefold upper sphere \(T\) is its quotient by the actual sheet-fixing order-two subgroup. The map \(X\to Y\) is an actual ordinary unbranched degree-three cover after filling: the index-three cyclic normal group intersects every real order-two inertia trivially. The map \(X\to T\) is the actual double torus branched over precisely the four genuine singleton marks \(J\), not over \(R\): this is the stabilizer involution, which fixes the singleton elevation of its lower branch transposition; over the ramified elevation in \(T\) the intermediate quotient has no additional normal degree. This is the same degree-three unbranched double-factor construction as @07:34:31.161959Z and @07:51:08.793463Z in their corresponding boundary cover. More directly these assertions follow by taking the actual regular ordinary six-sheet cover away from the four branch values and completing its four transverse order-two tube charts; the actual quotient stabilizers have exactly the indicated local orbits. The complete \(Y,X\) are both tori by the actual degree-two four-simple-branch-point Euler calculation and the unbranched degree-three covering.

The actual homology inclusion of \(X\to Y\) is the sublattice
\[
                  p_{X,Y*}H_1(X;\mathbb Z)
                                 =\langle v,3w\rangle
                                      \subset H_1(Y;\mathbb Z).
\tag{3}
\]
Indeed the genuine loop \(v\) corresponds, up to basing and orientation, to the product of the actual first two lower meridians, whose transposition product is \(aa=1\); it thus has trivial cyclic monodromy in the true cover of \(Y\). The actual \(w\) has the product \(ab\), a three-cycle, so nontrivial cyclic monodromy of order three. One can see the products by taking the twofold boundary lift circle of a small disk around the indicated lower interval: its actual path projects to a loop around those two marks once, and it is parallel to the full interval-lift core in the actual annulus. These loops survive completion to \(Y\) because the additional local filled meridians square the transpositions. They form the genuine integral basis just described, and the ordinary index-three torus cover has lattice precisely the kernel of its cyclic character, giving (3). The actual integral basis of the \(J\)-double torus \(X\) is therefore chosen as the basis mapping to \(v,3w\).

Every genuine compatible pair on \(p:T\to S\) lifts to this actual regular cover and its lower double quotient: on the ordinary punctured group the genuine compatibility preserves the subgroup of the simple cover up to its actual based conjugation, hence also preserves its normal core and the sign subgroup (the induced automorphism of the actual monodromy \(S_3\) preserves its unique index-two subgroup). Ordinary path lifting and the actual local branch completions give the real resulting maps. Thus the projective matrix \(P\in PSL_2(\mathbb Z)\) of its lower sphere action preserves the actual index-three lattice (3), and its \(J\)-double matrix is the same lattice action in the indicated basis, up to the double sign. This gives the inclusion
\[
              P\in\Gamma=\{[M]\in PSL_2(\mathbb Z):
                                      M_{21}\equiv0\pmod3\}.
\tag{4}
\]
There is no assumption that an arbitrary matrix has an independently prescribed lift. We prove the needed generation of the actual effective matrices below using actual compatible generators.

## 2. Actual compatible generators and their two torus actions

The lower half twist \(s\) is genuinely liftable over this fixed simple cover: the small two-mark disk with equal transpositions \(a,a\) has a genuine moving double annulus and a singleton disk. The orientation-preserving double annular Dehn twist that swaps the two actual core ramification points and fixes both rim collars is the genuine lift of the positive lower half twist in the ordinary twofold branch chart; the genuine singleton disk takes the same lower map by its ordinary homeomorphic covering. One can verify the sign and half rotation with the actual annulus quotient coordinate \( (\theta,z)\sim(-\theta,-z)\): the positive annular twist has angular transition one full turn from one boundary to the other, and angular displacement a half turn at the core containing the two ramified endpoints. Its descended disk map is the positive simple half twist (the standard annular double cover of the two-point disk, or calculate by following the two real half-interval endpoints under the degree-two rotation); this fixes rim collars. The genuine local pieces extend by identity elsewhere.

After forgetting \(J\), the upper sphere class of this annular lift is **one positive half twist** along an actual half of that ramified core interval. To check this marked step, the complementary actual lower disk contains the other two marks, both of transposition \(b\ne a\). Its inverses are the other moving annulus and a singleton disk. When glued along the three ordinary rim sheets, exactly one rim of the \(a\)-annulus lies next to an actual known disk containing no other ramified point (the singleton sheet of the \(b\)-block), and the other leads to the two remaining ramified points. Thus after forgetting singleton marks, cap the first rim by that genuine unmarked disk. The \(a\)-annulus twist supported away the other rim then acts in this real disk containing precisely its two core ramified marks by a positive half rotation: use polar annular coordinates with outer rim shift zero and inner rim full positive turn, core shift half a positive turn. The isotopy extends over the unmarked inner cap by the indicated ordinary rotations, keeping its outer boundary fixed throughout; at time one the full turn is identity on that cap. The actual exchanged core marks trace one positive half turn in this oriented disk. If the opposite annular boundary is the capped one, reverse its angular coordinate to the positive polar direction of the disk and subtract the integer boundary shift; the same disk half-turn sign results. The other actual singleton-disk lift of \(s\) is supported in a disk devoid of ramified marks, hence is marked-trivial in this \(R\)-projection. We have retained all actual singleton markings in the compatible map construction and forget them only for this projection of the endpoint class. Thus the actual \(R\)-marked effect of \(s\) is the positive half twist between its two actual ramified marks, not an assumed identification of the upper and lower annular cores.

The lower \(t^3\) is genuinely liftable by the exact distinct-color local cubic theorem @08:23:10.388786Z, and its true \(R\)-marked effect is a genuine single positive half twist on the actual ramified-to-ramified middle edge of that middle branch interval. These two actual \(R\) half-twist arcs share exactly one ramified endpoint, with disjoint interiors: their projected base intervals meet only at their actual common point, and their true half-lifts have no other point in common. Thus in the actual ordinary double torus branched over \(R\) their respective lifted core circles give a symplectic primitive pair, just as for (2). Choose an actual oriented basis of that double torus so that the \(R\)-actions of these two genuine compatible classes \(s,t^3\) are
\[
               T_R=\begin{pmatrix}1&1\\0&1\end{pmatrix},
                   \qquad U_R=\begin{pmatrix}1&0\\-1&1\end{pmatrix}.
\tag{5}
\]
These are the signed positive double twist matrices for the chosen adjacent true arcs. On the \(J\)-double torus their matrices are fixed by (2),(3): the lower matrices are \(T_0,U_0^3\), and in the actual index-three sublattice basis \((v,3w)\) they give
\[
           T_J=\begin{pmatrix}1&3\\0&1\end{pmatrix},
                   \qquad U_J=\begin{pmatrix}1&0\\-1&1\end{pmatrix}.
\tag{6}
\]
For example \(T_0(3w)=3v+3w\) and \(U_0^3(v)=v-3w\). These are actual integral lattice effects, not formal local meridian transformations independent of the true regular cover.

## 3. Every compatible lower effective matrix is a word in these true generators

We need no large generation theorem for a possibly abstract liftable group. Precisely \(\Gamma\) of (4) is the stabilizer of the first projective line in the natural action of \(PSL_2(\mathbb Z)\) on the four points of \(\mathbb P^1(\mathbb F_3)\). Use the four actual matrix coset representatives \(I,U_0,U_0^2,T_0U_0\) in that order (their first columns give the four distinct projective lines). Schreier's coset procedure for the left multiplication actions of \(T_0,U_0\) gives the following finite table. Put \(V=U_0^3\), and write \(T=T_0\); the entry in a row is the new line index and the reduced stabilizer correction \(g_{\rm new}^{-1}xg_{\rm old}\) projectively:
\[
\begin{array}{c|cccc}
 x\backslash\mathrm{old}&0&1&2&3\\\hline
 T& (0,T)&(3,1)&(1,V^{-1}T^{-1})&(2,V^{-1}T^{-2})\\
 U_0&(1,1)&(2,1)&(0,V)&(3,T).
\end{array}
\tag{7}
\]
All entries follow by direct multiplication of the displayed integral matrices (2) and the four representatives; negative signs of a representative are harmless in \(PSL_2\). For inverse generators use the reverse transitions and inverse corrections. Since the two standard unit transvections generate \(PSL_2(\mathbb Z)\) (ordinary Euclidean algorithm on the first column), this table proves every stabilizer element is a word in \(T,V\): follow the successive generator actions, rewrite by each actual representative and indicated correction, and a word ending at initial line has its entire remaining product in the generated subgroup. Thus every compatible lower effective matrix is represented by a word in the matrices of the two genuine compatible lower classes \(s,t^3\) of §2.

We must still account for the lower four-mark classes having the same effective torus matrix. The classical actual four-puncture sphere double-torus description gives exact kernel the Klein four-group of double transposition classes:
\[
 1\to (\mathbb Z/2)^2\to {\rm Mod}^+(S_{0,4})
                            \to PSL_2(\mathbb Z)\to1 .
\tag{8}
\]
See Farb–Margalit, *A Primer on Mapping Class Groups*, Princeton 2012, §2.2.5 (the authors' Version5.0 manuscript, [university text, PDF pp.67–69](https://pagine.dm.unipi.it/~a019210/Farb%20Magalit_Primer%20on%20Teichmuller%20theory.pdf#page=67)), the sphere quotient of the actual elliptic involution. In this description the four marked points are the images of the four order-two points of the genuine torus model; the kernel consists of their half-period translations, inducing identity or double transpositions. The mod-two linear matrix action is the induced permutation action on the three pairings of the four branch points (equivalently the differences of the four affine order-two points), so double transpositions give identity modulo two. This is the actual torus representation for each of our three double tori, not one common unlabelled marked model.

Let \(\kappa\) be the difference between a supplied genuine compatible lower class and the word in \(s,t^3\) chosen by (7) with the same effective matrix. It is a genuine compatible class because both maps were; its lower class lies in the kernel of (8). Its square is the identity marked lower class. The lifted upper square is the identity fully marked upper class: lift the lower marked isotopy of its square to identity through the true ordinary punctured cover starting at the actual upper square, and complete the simple local charts. At the end the upper homeomorphism is a deck map of our actual connected simple threefold cover. Its deck group is trivial, because it centralizes the actual transitive \(S_3\) monodromy in permutations of the three sheets, and the centralizer of the full \(S_3\) in itself is trivial. Hence that upper square is marked-isotopic to identity. Its upper \(R\) permutation is identity or the corresponding true double transposition because it is exactly the lower permutation. Therefore its \(R\)-double projective action has order dividing two and reduction \(I\bmod2\). This forces its projective action to be identity: if \(A\in SL_2(\mathbb Z)\), \(A\equiv I\bmod2\) and \(A^2=I\), then \(A=\pm I\) (the polynomial \(X^2-1\) is squarefree and determinant one); if \(A^2=-I\), its trace is zero and its diagonal entries are odd while off-diagonal entries are even, so determinant \(-a^2-bc\equiv3\bmod4\), impossible for determinant one. Thus there is no nontrivial projective order two with that congruence. The \(J\)-double effective action of \(\kappa\) is also identity, directly by the real preserved lattice (3) since its lower effective matrix is \(\pm I\). This proves that the effective actions of any supplied compatible pair equal, on both upper tori, the actions of the chosen word in our two actual compatible generators. We have handled the true four-mark kernel ambiguity rather than assuming identical effective matrices determine all marked maps.

## 4. Exact modulo-four factorization and the slope obstruction

The standard presentation of \(PSL_2(\mathbb Z)\) by the two unit transvections \(A=\bigl(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\bigr), B=\bigl(\begin{smallmatrix}1&0\\-1&1\end{smallmatrix}\bigr)\) has relations \(ABA=BAB\), \((AB)^3=1\) projectively. This is the usual order-two/order-three presentation: putting \(r=AB,s=ABA\), the relation is equivalent to \(r^3=s^2=1\), with \(A=r^{-1}s\), \(B=s^{-1}r^2\) in the usual \(C_3*C_2\) modular presentation. Equivalently derive from the real modular triangle domain. We only use this standard free product presentation, and the following exact matrix computation verifies the required relations after reduction.

In the projective group \(PSL_2(\mathbb Z/4)\), meaning \(SL_2(\mathbb Z/4)\) modulo its sign units \(\{\pm I\}\), the two matrices of (6) satisfy both of those relations:
\[
    (T_JU_J)^3=I,\qquad
       (T_JU_JT_J)(U_JT_JU_J)^{-1}
                   =\begin{pmatrix}7&12\\4&7\end{pmatrix}
                    \equiv-I\pmod4.
\tag{9}
\]
The first equality follows either by direct multiplication or the determinant-one trace-\(-1\) characteristic polynomial of \(T_JU_J\). The second is direct multiplication. Consequently there is a homomorphism
\[
        PSL_2(\mathbb Z)\longrightarrow PSL_2(\mathbb Z/4),
                     \quad T_R\mapsto[T_J],\quad U_R\mapsto[U_J].
\tag{10}
\]
By §3 every actual compatible pair, on its two effective upper torus actions, is represented by a word in these same two genuine generators and a discrepancy with trivial effective actions. Equations (5),(6),(9),(10) show its actual \(J\)-action modulo four is exactly the image under this homomorphism of its actual \(R\)-action. In particular if the upper \(R\)-marked class is identity, its effective \(R\)-double action is identity, so (1) holds.

For any primitive actual integral slope \(v\) on the \(J\)-double torus, (1) implies \(h_{J,2}(v)\equiv\pm v\bmod4\); its algebraic intersection determinant with \(v\) is therefore divisible by four. This excludes determinant distance two for the change of a genuine singleton-double cap meridian in this supplied relative \(R\)-identity row. A single pure \(J\)-marked full twist in a disk around two literal \(J\) marks acts after \(J\)-double lifting as the square of a primitive positive or negative Dehn twist. In a primitive integral basis containing its genuine core it has matrix \(\bigl(\begin{smallmatrix}1&\pm2\\0&1\end{smallmatrix}\bigr)\), or its transpose with the corresponding sign; it is not \(\pm I\bmod4\), and this remains so under conjugacy by any integral basis change. Thus that elementary pure \(J\) marked class is incompatible with a trivial \(R\)-marked class, including if the supposed compatible upper representative is not supported in the disk. This is stricter than simply testing its actual endpoint permutation.

The arithmetic result concerns a real four-mark simple-threefold sphere covering and its actual projective upper ramified and singleton double actions. It does not deny the existence of ramified-preserving extensions that act nontrivially on the \(R\) marked sphere, arbitrary supported multi-twist maps, or more complicated actual singleton link changes across a spatial bank. In particular the determinant obstruction is not a statement that every crossing change of embedded arcs has distance two in a chosen double torus filling. No actual geometric width bound or arbitrary source recognition is asserted. QED.
