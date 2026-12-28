# Every actual connected marked bridge-shadow Gauss chart with at least eight designated crossings needs strictly more than the ceiling one-third extra budget

**R670 — exact actual locked three-crossing designated component at rank equality.** Retain the actual general marked bridge-shadow assumptions of @05:36:50.766371Z: the literal single lower knot, genuine \(b\)-bridge sphere and disjoint same-bank shadow arc systems, true alternating cyclic order of their \(n=2b\) shadows, at least one actual ordinary opposite-shadow interior crossing on each of the consecutive shadow pairs, and connected full ordinary Gauss interlacement graph. Assume now \(n\ge8\). Let \(c\) be the actual number of transverse ordinary crossings, \(k=c-n\), and choose the actual shortest-interval designated crosses \(x_j\) and their genuine short parameter intervals \(I_j\) as there.

Then
\[
                 \boxed{\quad k\ge\left\lceil n/3\right\rceil+1 .\quad}
\tag{1}
\]
This uses only the actual marked Gauss geometry and the integral number of extra crossings; in particular no upper coloring, signed matrix rank, bridgeless slit-graph assumption, no actual ramified disk hypothesis, and no exhaustive computer check are needed. For a true five-bridge chart (\(n=10\)) satisfying these hypotheses, an actual connected Gauss branch with \(c\le14\) is therefore impossible by this purely analytic restriction. The preceding actual direct-stabilization and disconnected capped component results remain separate implications. No arbitrary-source or arbitrary-projection occurrence claim is made.

## 1. Exact defect and rank equality

Suppose contrariwise \(k\le\lceil n/3\rceil\). The exact general theorem @05:36:50.766371Z already gives \(k\ge\lceil n/3\rceil\), so assume equality. The designated graph \(D\) is its actual subgraph of the \(n\)-cycle with edge \(j,j+1\) precisely when the two designated visits are reversed on the true shadow \(a_j\). If it is the full cycle, the separate genuine cyclic banded-Gram rank recurrence of that theorem gives \(k\ge n-4\). But for \(n\ge8\), \(n-4>\lceil n/3\rceil\): indeed \(\lceil n/3\rceil\le(n+2)/3\), and \(n-4>(n+2)/3\) for \(n>7\). Thus this case is impossible. (The actual \(n=6\) full-cycle case is not included in the present statement.)

Otherwise \(D\) has only path components and isolated vertices. Let \(i\) be its number of isolated vertices, \(r_1\) its number of one-edge paths, \(r_2\) its number of paths of length \(\ell\ge2\), and \(R\) its total number of edges. Let \(A\) be its true \(n\times k\) binary extra-neighbor array and \(G=AA^{\mathsf T}\). Each column of \(A\) corresponds to one of the actual distinct extra crossings, counted individually even when columns coincide. The actual radical budget and component Gram rank bound of the preceding theorem give
\[
                        k\ge R-r_2+2\lceil i/2\rceil .
\tag{2}
\]
The actual vertex count is \(n=i+2r_1+\sum_{\ell\ge2}(\ell+1)\), with the lengths in the sum counted for each separate actual path. The exact integer defect of the right side of (2) relative to one third of this count is
\[
\begin{split}
 \delta&=3\bigl(R-r_2+2\lceil i/2\rceil\bigr)-n\\
 &=r_1+\sum_{\ell\ge2}2(\ell-2)+6\lceil i/2\rceil-i .
\end{split}\tag{3}
\]
Every listed contribution is nonnegative. Since \(k=\lceil n/3\rceil\), (2) bounds \(\delta\le3k-n\le2\). If \(i>0\), its contribution \(6\lceil i/2\rceil-i\) is already at least four: for even \(i\ge2\) it equals \(2i\ge4\); for odd \(i\ge1\) it equals \(2i+3\ge5\). Therefore \(i=0\).

Equation (3) now shows precisely that all actual designated graph paths have length two, except possibly at most two length-one paths, or one length-three path, subject to the total defect budget at most two. A length at least four contributes at least four and is impossible; a length-three path consumes the whole budget and cannot coexist with a length-one path. This list also covers no exceptional path or a single length-one path. If there were no length-two path, the maximum number of designated vertices under this exact budget would be four, either from two single-edge components or from one three-edge component. Since \(n\ge8\), there is at least one actual length-two path component \(C\). It is a genuine proper component of \(D\) with three designated vertices, not the whole designated graph.

In addition \(0\le\delta=3(R-r_2)-n\le3k-n\), so \(R-r_2\ge\lceil n/3\rceil=k\), while (2) gives the reverse inequality. Thus
\[
                             R-r_2=k .
\tag{4}
\]
The actual full matrix \(G=AA^{\mathsf T}\) is block diagonal in the true \(D\)-components, and the preceding path-block rank proof gives \(\operatorname{rank}G\ge R-r_2=k\), while its factorization through the \(k\) extra coordinates gives the reverse. Hence \(\operatorname{rank}G=k\). In particular \(A\) has full row-span dimension \(k\), so its actual rows span the whole \(\mathbb F_2^k\). Every path block of \(G\) attains its own individual rank lower bound, since otherwise the exact sum of the block ranks would exceed \(k\).

## 2. A genuine length-two designated path has equal endpoint rows and zero middle row

Let \(C\) be one actual length-two path from §1. Order its true three designated vertices along that path as \(j,j+1,j+2\), with cyclic labels if necessary (a proper path can be indexed consecutively along the actual endpoint cycle). Its \(G\)-block has rank exactly one by (4) and the exact block rank sum, because the lower bound for a length-two path was one. Its diagonal is \((1,0,1)\), the actual parities of its two endpoint degrees and one middle degree, and its endpoint-pair entry is one from their genuine unique common \(D\)-neighbor. This uses only the actual sphere parity equations, not the unknown immediate-edge entries.

Here the first and third \(G\)-rows of the block are equal and nonzero, and its middle row is zero. To verify explicitly, a nonzero symmetric rank-one matrix over \(\mathbb F_2\) with the first diagonal entry one equals the outer product of its first column with itself: each row is either zero or the first row, with its multiplier read from that first-column entry, and symmetry identifies the row and column. Its diagonal entries are therefore precisely the entries of that first column, giving \((1,0,1)^{\mathsf T}\). Hence this \(G\)-block has exactly the claimed equal endpoint rows and zero middle row. All its entries pairing with other designated components are zero by the actual block diagonal identity, so the same statements hold for their entire full \(G\)-rows.

Let \(u_0,u_1,u_2\in\mathbb F_2^k\) be the true three corresponding actual rows of \(A\). The equation that the middle \(G\)-row is zero says that \(u_1\) is dot-orthogonal to every actual row of \(A\). These rows span the entire extra-coordinate space \(\mathbb F_2^k\) by §1, and its coordinate dot product is nondegenerate, so \(u_1=0\). Likewise equality of the entire endpoint \(G\)-rows proves \(u_0+u_2\) is orthogonal to every such row, hence \(u_0=u_2\). Their endpoint diagonal is one, so this common row is nonzero. Therefore **every actual extra crossing either has no designated neighbor in \(C\), or has exactly the two designated path endpoint vertices as its \(C\)-neighbors, never the middle vertex**. At least one actual extra crossing has those two neighbors.

This conclusion is an exact statement about the genuine \(k\) distinct physical extra labels, rather than only about an abstract row modulo a radical: the rank equality was essential to prove that the actual middle row is zero and endpoint rows equal.

## 3. The actual marked parameter-interval union is sealed under ordinary interlacement

Recall the true designated short intervals \(I_j\) in the actual circle parameter. Each is the literal short interval through the respective common endpoint \(e_j\) joining the two visits of the selected actual crossing \(x_j\). They have distinct parameter endpoints since their designated crossing labels are distinct. Two intervals for nonconsecutive shadow pairs have no common shadow portion and are disjoint. For consecutive designated intervals \(I_j,I_{j+1}\), the only possible overlap is along their one shared actual shadow \(a_j\). If the two designated visits on it occur in the ordinary forward order \(x_j,x_{j+1}\), those respective initial and terminal intervals are separated by the nonempty actual intervening segment and disjoint. If reversed, their actual initial and terminal portions overlap. Thus their intersection is nonempty exactly for the actual edge \(j,j+1\) of \(D\). This statement includes their closed endpoints: distinct actual crossing parameters cannot coincide at a visit. They do not have additional accidental intersections on the parameter circle simply because their projected images elsewhere meet.

Consequently the union
\[
                            I_C= I_j\cup I_{j+1}\cup I_{j+2}
\]
is one genuine connected closed proper arc of the parameter circle, with its three members connected successively by their actual overlaps. It is proper because there are other \(D\)-vertices and the intervals of their actual components are disjoint from all three. In particular the literal short intervals of every other designated component are disjoint from \(I_C\); similarly each of their connected path unions is an actual separate arc. The two visits of each designated label in \(C\) belong to \(I_C\), and every other designated label has both visits outside it.

Take now an actual extra crossing \(y\) having a designated neighbor in \(C\). By §2 its actual neighbor mask includes both true endpoint vertices \(j,j+2\), but not the middle vertex \(j+1\). By the exact actual membership test (3) of @05:36:50.766371Z, each of its two physical visits lies inside either no designated short interval, a single one, or two joined consecutive intervals belonging to an actual edge of \(D\). Its two membership sets are disjoint by the true shortest-interval designation: if both visits were within the same \(I_s\), the actual shorter chosen crossing through \(e_s\) would contradict its minimization. Thus their actual XOR mask has precisely all those membership indices. In particular no visit membership at the middle vertex can be hidden by parity cancellation with the other visit.

A single visit cannot contribute memberships at both \(j,j+2\): the only permitted two-index set in one visit is a joined adjacent pair of \(D\), whereas these two endpoints have path-distance two and are not adjacent. Nor can a two-index membership containing one of these endpoints include some label outside this \(C\), because a two-index membership is an actual \(D\)-edge, and no actual designated graph edge leaves a component. If it included the middle vertex it would contribute a forbidden nonzero membership there. Therefore the only way to realize the two endpoint bits is that the two actual visits of \(y\) have singleton memberships \(\{j\}\) and \(\{j+2\}\), in one of their two orders. In particular both actual visits of \(y\) are strictly within \(I_C\), and neither has any other designated membership. It follows also that such an extra never has a designated neighbor outside \(C\).

Conversely, if an actual extra crossing \(z\) has no designated neighbor in \(C\), it cannot have any visit in \(I_C\). Indeed a parameter in this connected union is in some constituent short interval. An actual extra visit cannot be its endpoint (these are distinct designated visits), so any such visit would contribute a genuine membership at that constituent and thus a nonzero \(C\)-neighbor bit by the disjoint-membership rule. This is impossible. Hence both visits of every extra label not touching \(C\) are outside \(I_C\).

Let \(\mathcal C\) consist of the true three designated crossing labels in \(C\), together with every actual extra crossing touching \(C\). It is nonempty. Each of its labels has **both** actual parameter visits inside this same single actual arc \(I_C\). Every other crossing label has both actual visits outside it, as just proved for extras and already observed for other designated labels. Therefore no chord of \(\mathcal C\) can interlace a chord outside \(\mathcal C\): two labels each with their two visits in disjoint cyclic intervals cannot have alternating parameter occurrences. This is a statement about their genuine parameter circle and actual separate interval unions; no assumption that the projected lower disk image of these intervals is itself embedded is needed. In particular no extra-extra interlacement can connect this component to another one.

Since the actual \(n\ge8\) designated vertices include other vertices outside the three of \(C\), there is a true crossing label outside \(\mathcal C\). Thus the full ordinary Gauss interlacement graph is disconnected, contradicting its actual supplied connectedness. This contradiction proves (1). The argument seals the entire component by the literal two-visit condition; it does not claim that every other extra crossing is assigned to exactly one remaining designated component, that the original actual chart is impossible without connectedness, or that a universal source reduction must occur. \(\square\)
