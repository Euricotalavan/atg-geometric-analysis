# The actual order-five parent admits a genuine odd equivariant integral-homology-sphere cap

Fix the [actual \(P_5\) elliptic and annulus-twist markings](poincare-r03-the-fixed-actual-order-five-parent-has-infinite-dihedral-oriented-mapping-class-group.md), and use \(r=T_Ej\). This actual odd action extends over some genuine genus-two handlebody cap \(H\) with \(Y=P_5\cup H\) an integral homology sphere. In particular the odd branch of the [actual elliptic-cap disk test](poincare-r03-an-actual-order-five-parent-homology-sphere-cap-has-at-most-one-odd-elliptic-disk-test.md) can be realized by a genuine complete pair of embedded disks, not just an invariant lattice. No injection of the prescribed four-holed interface into this new cap, no claimed opposite auxiliary type, and no simple connectivity are asserted.

## 1. Construct two genuinely equivariant twists and one exchanged circle pair

Use the [actual boundary basis and odd action](poincare-r03-the-fixed-actual-order-five-parent-has-an-exact-elliptic-cap-lattice-roster.md), written \((e_0,e_1,s_0,s_1)\), with true disjoint circles \(s_0,s_1\) exchanged by \(j\) and each \(s_i\) meeting only its own old rim \(e_i\) exactly once. Write \(k\) for the integer in the actual inclusion columns
\[
              \pi(e_0)=\pi(e_1)=-5u,\qquad
              \pi(s_0)=t+ku,\qquad \pi(s_1)=t-ku
              \quad\text{with }\gcd(5,k)=1.
\]
Start with the actual curve \(\delta=s_0\). Its actual \(r\)-image is \(T_E(s_1)\). These two circles are disjoint: \(s_1\) misses the support collar at \(e_0\), and its only twist is in the true \(e_1\)-collar, which \(s_0\) misses. Let \(B\) denote the \(t\)-coefficient of \(\pi\). Then \(B(\delta)=1\). The genuine boundary product \(D=T_{e_0}T_{e_1}\), taking both twists with the same surface sign, commutes with \(r\) in the mapping class group since \(r\) exchanges their unoriented curves. Each of these two twists preserves \(B\).

Construct a second genuine curve using the **actual** quotient torus \(\partial P_5/r\). Its old \(S\)-piece quotients to an annulus containing the two interior branch points, exactly as for \(j\), since \(T_E\) is the identity on \(S\). Its two real other strips are exchanged by \(r\), so their union quotients to the other annulus, with no branch point. In the first annulus take two disjoint embedded arcs, one from each branch point to a different actual boundary circle, meeting those circles only at their endpoints and otherwise avoiding the branch points. Such arcs can be chosen, for example after cutting the annulus open on an auxiliary spanning arc avoiding the two points and working in the resulting disk. Join them by a genuine simple spanning arc of the other annulus. After smoothing this gives a genuine proper branch-to-branch arc in the quotient torus.

Its full lift is one actual embedded closed curve \(c\) on the boundary, reversed by \(r\): the two open lifts join at both distinct branch points in their actual local disk-cover coordinates. Traversing this lifted curve crosses the two unused \(W\)-strips once each in opposite normal directions, since one half travels forward along the quotient arc and the other half back. Orient it so its \(s_0,s_1\)-coordinates are \(1,-1\). These coefficients are read by the one-hit pairings with the actual \(e_i\)'s, since the other parts of the arc stay in the real \(S\). In particular \(B(c)=0\), and \(c\) is essential. The genuine twist \(T_c\) commutes with \(r\) in the mapping class group and preserves \(B\).

## 2. The genuine twists give an embedded complete pair with unit determinant

Use the actual integral \((-1)\)-eigenlattice of \(r_*\) on the boundary. The [odd boundary matrix](poincare-r03-the-fixed-actual-order-five-parent-has-an-exact-elliptic-cap-lattice-roster.md#2-the-exact-invariant-complements-with-realization-only-at-the-lattice-level) shows that its elements are \((x,y,p,-p)\) with \(x-y=p\). Thus \(E_-=e_0+e_1\) and the genuine \([c]=(x_0,x_0-1,1,-1)\) form its integral basis. They have intersection \(\omega(E_-,[c])=2\), by the two opposite real strip signs. Their images are
\[
                  \pi(E_-)=-10u,\qquad
                  \pi([c])=Au,\quad A=-10x_0+5+2k .
\]
Consequently \(A\) is odd and coprime to five. In this basis the actual \(D^{\pm1}\) give the moves \((w,p)\mapsto(w\pm p,p)\), because the two evaluations of the intersection with \(e_i\) on a negative vector are equal up to the common sign. The actual \(T_c^{\pm1}\) give \((w,p)\mapsto(w,p\pm2w)\), by the displayed intersection. These are **actual surface moves** commuting with the original \(r\) up to isotopy, not only maps defined on a lattice.

The original vector \([\delta]-r_*[\delta]\) has \(p=1\), since the two actual curves traverse their separate strips (as also read from the odd matrix). The two kinds of moves are transitive up to simultaneous sign on primitive pairs \((w,p)\) with \(p\) odd. In fact reduce \(w\) modulo \(p\) to absolute value at most \(|p|/2\), then reduce \(p\) modulo \(2w\) to absolute value at most \(|w|\) whenever \(w\ne0\). The odd coordinate never vanishes; if \(w=0\), primitivity gives \(|p|=1\). Otherwise these steps reduce \(|p|\) until it is one, after which \(w\) can be removed. The sign ambiguity is harmless. Because \(\gcd(10,A)=1\), choose a solution to
\[
                              -10w+Ap=\pm1 ;
\]
it is primitive and its \(p\) is odd. Thus one word in the indicated **real** commuting twists sends the original negative vector to such a solution, possibly negated.

Apply that word as an actual homeomorphism to the two original disjoint embedded curves \(\delta,r\delta\). The resulting disjoint pair represents \(\delta',r\delta'\) in boundary curve classes, because the word commutes with \(r\) up to isotopy. Its first projected class still has \(t\)-coordinate one, and the second does also. Their projected difference is \(\pm u\) by the chosen unit equation, so the two projected classes are an integral basis of \(H_1(P_5)\). Hence the pair is a true complete nonseparating cut system on the actual genus-two boundary: each class is nonzero and independence excludes a separating union of two disjoint nonseparating curves (a component of the complement would otherwise give a signed homology relation).

Glue an actual genus-two handlebody with precisely that complete pair as its two specified meridian rims. The actual Mayer–Vietoris sequence gives \(H_1(Y;\mathbb Z)=0\), since the images of the two real meridians already generate \(H_1(P_5)\). Their curve classes are exchanged by \(r\), so the two genuine disk image tests hold. The exact finite-action extension over this actual cap realizes the specified literal odd involution. This argument attaches a true cap to the fixed parent and never claims that its additional original four-rim injection test holds.
