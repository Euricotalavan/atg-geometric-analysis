# An actual marked punctured-sphere double bank has an exact mod-two arc-incidence cutspace homology register

**R602 — actual branch-port graph and marked source homology, not nonabelian recognition.** In the genuine separate-exterior integral-homology-sphere embedding of [the compact no-closed-branch theorem](poincare-r03-an-actual-marked-punctured-sphere-double-bank-embedded-with-separate-exteriors-in-an-integral-homology-sphere-has-no-closed-branch-components.md), let \(m\ge1\) and \(G=\sum_i g_i\). By that theorem the actual lower branch consists of \(n=G+m\) true proper intervals and no closed components.

Define the actual multigraph \(\mathcal G\) with one vertex for each real old sphere port and one edge for each actual lower proper branch arc, using its two endpoint ports. Thus loops are allowed and are counted twice in vertex degree; the actual degree of vertex \(i\) is \(2g_i+2\). Let
\[
 E^0=\{x\in\mathbb F_2^{\{\text{actual branch arcs}\}}:\ \sum_e x_e=0\},
 \qquad c_i=\sum_{\substack{e\text{ with exactly one}\\\text{endpoint at port }i}}e .
\]
Each cut vector \(c_i\) lies in \(E^0\), since its coordinate sum is the parity of the even vertex degree after deleting loops counted twice. In particular the \(\mathbb F_2\)-linear span \(\mathcal C=\langle c_i\rangle\) of these actual vertex cut vectors is an ordinary cutspace, sitting inside \(E^0\). Then there is a natural actual mod-two homology identification
\[
               H_1(M;\mathbb F_2)\ \cong\ E^0/\mathcal C .
\]
The genuine boundary inclusion on each \(F_i\) in the marked even-endpoint-vector model is exactly the map sending its chosen endpoint subset to the sum of its actual containing branch-arc coordinates, modulo \(\mathcal C\). In particular \(\dim\mathcal C=m-1\) and the actual multigraph \(\mathcal G\) is connected; it has no bridge. These statements concern the actual arc-port incidence, not an unspecified abstract graph of the same degree sequence.

## 1. The actual branched transfer and the degree-one exact sequence

Let \(B\) be the actual lower known punctured three-sphere, \(L\) its actual branch interval union, and \(L'=\operatorname{Fix}(\tau)\subset M\), canonically identified by the genuine covering with \(L\). Use the actual branch-adapted equivariant triangulation of [the compact Smith proof](poincare-r03-an-actual-marked-punctured-sphere-double-bank-embedded-with-separate-exteriors-in-an-integral-homology-sphere-has-no-closed-branch-components.md), writing \(C=C_*(M;\mathbb F_2)\), \(D=(1+\tau)C\). The actual chain sequence is
\[
 0\longrightarrow D\oplus C_*(L';\mathbb F_2)
 \longrightarrow C\xrightarrow{1+\tau}D\longrightarrow0 .
\]
Moreover \(D\) identifies with \(C_*(B,L;\mathbb F_2)\) by sending each nonbranch lower simplex to the sum of its two actual lifts. Indeed its nonbranch faces supply the corresponding two-lift sums, and any fixed branch faces cancel modulo two, exactly as they vanish in the actual lower relative chain. These basis-sum identifications are genuinely natural on the boundary: the subcomplex for the ordinary lower sphere ports relative to their real marked points maps to the actual exchanged-pair-sum boundary subcomplex upstairs, and their inclusion into the respective full chain complexes is the literal original marked inclusion. This is the same relative-chain transfer used in [the actual marked binary surface model](poincare-r03-every-actual-hyperelliptically-marked-port-exterior-in-an-integral-homology-sphere-admits-a-rational-cap-killing-integral-first-homology.md#1-the-actual-mod-two-boundary-and-a-matching-transversality-lemma), now on the genuine lower three-dimensional pair.

Because \(B\) is a connected punctured known three-sphere, \(H_1(B;\mathbb F_2)=0\) and \(H_2(B;\mathbb F_2)\) has dimension \(m-1\), spanned by the actual lower port sphere classes. Each of the \(n\) genuine components of \(L\) is an interval, so the relative exact sequence gives
\[
 H_0(D)=0,\qquad
 H_1(D)\cong\ker\bigl(H_0(L;\mathbb F_2)\to H_0(B;\mathbb F_2)\bigr)=E^0,
 \qquad H_2(D)\cong H_2(B;\mathbb F_2).
\]
For \(H_1(D)\) this is precisely identification by the genuine relative boundary on \(L\), sending a representative relative arc with two endpoints to the sum of their actual interval-component coordinates. Each equality is natural under the actual inclusion of the lower boundary-pair chains.

On the actual upper chain sequence the connecting map \(H_1(D)\to H_0(D\oplus C_*(L'))=H_0(L';\mathbb F_2)\) has image the kernel of \(H_0(L';\mathbb F_2)\to H_0(M;\mathbb F_2)\) by exactness. This image has dimension \(n-1\), since the genuine \(M\) is connected and all \(n\) fixed intervals lie in it. As \(H_1(D)\) also has exactly this dimension, that connecting map is injective. Thus the preceding map \(H_1(M;\mathbb F_2)\to H_1(D)\) in the same sequence is zero. The degree-one portion therefore yields an actual surjection
\[
 H_1(D)=H_1(D\oplus C_*(L'))\twoheadrightarrow H_1(M;\mathbb F_2)
\]
since \(H_1(L')=0\). Its kernel is exactly the image of the preceding connecting map \(H_2(D)\to H_1(D\oplus C_*(L'))=H_1(D)\).

## 2. The connecting map is the actual vertex cutspace and the graph is connected

Compute that last connecting map using the genuine original boundary sphere classes, which span \(H_2(D)\) by §1. For a fixed actual port \(S_i\) with real point set \(P_i\), the corresponding boundary chain sequence is
\[
 0\longrightarrow D_i\oplus C_*(P_i')
 \longrightarrow C_*(F_i;\mathbb F_2)
 \xrightarrow{1+\tau}D_i\longrightarrow0,\qquad
 D_i\cong C_*(S_i,P_i;\mathbb F_2).
\]
Here \(H_2(D_i)=\mathbb F_2\) is generated by the genuine lower sphere relative class, and
\(H_1(D_i)\) identifies via the exact relative sequence with even endpoint vectors at those actual \(2g_i+2\) marks. The map \(H_1(D_i)\to H_1(F_i;\mathbb F_2)\) in this sequence is the actual sum-of-lifts transfer. Its kernel is exactly the span of the all-ones vector, by the proved genuine marked surface model: the lifted consecutive arcs give the adjacency intersection matrix of rank \(2g_i\), and the unique radical maps to the all-ones vector. That proof also covers \(g_i=0\) directly, since then the one even vector is the pair of both real marks, whose actual lift bounds in the sphere. Since \(H_1(P_i')=0\), the degree-two connecting map \(H_2(D_i)\to H_1(D_i)\) has image exactly that one-dimensional kernel. Thus it sends its nonzero sphere generator to the vector of **all** its actual marks.

Naturality of the chain sequences under the true original boundary-to-bank inclusion means that the image of this actual sphere generator under \(H_2(D)\to H_1(D)\) is the inclusion of that all-marks vector. In the precise relative-pair identification \(H_1(D)=E^0\), each actual mark at port \(i\) is sent to its actual containing old branch interval coordinate. An interval with both endpoints on port \(i\) contributes twice and cancels; an interval with exactly one endpoint there contributes once. Hence the resulting vector is precisely \(c_i\), with all loop coordinates zero. This also shows directly that the boundary relation among the actual lower sphere generators (their sum is zero) corresponds to the relation \(\sum_i c_i=0\).

Since these sphere classes span \(H_2(D)\), its connecting map image is exactly \(\mathcal C=\langle c_i\rangle\). The surjection of §1 thus gives the asserted natural identification \(H_1(M;\mathbb F_2)=E^0/\mathcal C\). For an actual boundary class at \(F_i\), represent it by the transferred even endpoint vector modulo all ones in the genuine marked model, and include its true chain into \(M\). The same natural chain inclusion just used sends the vector to the sum of its actual containing branch interval coordinates, and the all-ones ambiguity maps to \(c_i=0\) in the quotient. This proves the precise stated marked boundary formula.

Finally \(\dim E^0=n-1=G+m-1\), while \(\dim H_1(M;\mathbb F_2)=G\) by the genuine original embedded homology calculation in the no-closed-branch theorem. Hence \(\dim\mathcal C=m-1\). For a finite multigraph on \(m\) vertices, with loops contributing zero to the mod-two incidence columns, the rank of the span of the \(m\) row cut vectors is \(m-k\), where \(k\) is the number of connected components, including any isolated vertices: a sum of vertex rows indexed by a subset is zero precisely when there is no edge crossing from that subset to its complement, equivalently when the subset is a union of connected components. Thus \(k=1\) here. Since every true vertex degree is even, every vertex subset has evenly many crossing edges, counting multiplicity (sum its degrees and subtract twice the number of internal edges). A bridge would give a vertex subset with exactly one crossing edge. None can occur. This is an exact mod-two constraint on the actual old arc incidence and all its marked boundary maps; it neither identifies a rational tangle nor kills any nonabelian fundamental group. \(\square\)
