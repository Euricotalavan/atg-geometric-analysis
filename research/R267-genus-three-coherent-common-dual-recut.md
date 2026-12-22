# Genus three: the coherent common-dual re-cut and a genuine genus-two gate

Use the [actual coherent four-piece decomposition](R250-coherent-mobius-four-piece-disk-menu.md) \(M=U\cup W\cup V\cup B_C\). The solid tori \(W,V\) have annular slopes of winding three and two, respectively. Let \(E\subset U\) be the [actual common dual](R264-coherent-mobius-common-dual-cut-bound-four.md): its boundary has one span of the \(U\)-\(W\) annulus \(T_A\) and one span of the \(U\)-\(V\) frontier annulus \(K\), joined by two arcs in the \(U\)-\(B_C\) face. In this note the original ambient genus is three, so \(U,B_C\) are genus-two handlebodies and \(C\) has genus one and two old cuffs. Under the strong-irreducibility standing assumptions, [the actual cuff-parallel obstruction](R263-coherent-spot-curve-cannot-be-cuff-parallel-in-actual-exterior.md) shows the coherent spot core \(\omega\) is nonseparating in \(C\).

There is an actual genus-two handlebody \(J\) whose complement \(Z\) is a solid torus and the true \(B_C\) glued along one annulus. Both annulus embeddings are injective. If the annulus core on the \(B_C\) side is geometrically primitive, then this re-cut gives an actual genus-two Heegaard splitting of \(M\). Neither the primitivity nor a weak reduction of the original genus-three splitting is asserted.

## 1. The two actual pieces

Let \(N(E)\) be a small closed regular neighbourhood of \(E\) in \(U\), modelled as \(E\times[-1,1]\). Put
\[
 J=W\cup N(E)\cup V,\qquad U_0=\overline{U-N(E)},\qquad
 Z=\overline{M-J},
\]
with corners rounded compatibly. The middle piece \(N(E)\) is a ball attached to each of \(W,V\) along exactly one disk: the bicollar of the corresponding single spanning arc on the side boundary of \(N(E)\). Its other two side rectangles adjoin \(B_C\). Thus \(J\) is the boundary connected sum of the two solid tori, a genus-two handlebody. Since \(\partial E\) meets \(d\) once, \(E\) is nonseparating; \(U_0\) is the actual solid torus obtained by cutting the genus-two \(U\) along that disk.

On the \(B_C\) boundary the surface incident to \(J\) is the union of the original \(B_C\)-\(W\) annulus, the \(B_C\)-\(V\) annulus, and the two side rectangles of \(N(E)\). Those rectangles are bands pairing distinct cuffs of each of the two annuli. The distinctness on each is exactly the spanning property in \(T_A,K\), whose boundary circles are the corresponding triple curves. Start with the two annuli. The first band connects them and merges one boundary component from each. The second connects the two still-unmerged boundary components, which are distinct. The resulting connected orientable surface has Euler characteristic \(-2\) and two boundary circles, hence genus one.

On the complementary side, \(C_0=U_0\cap B_C\) is the actual \(C\) cut along a collar of \(\omega\) and along the two joining strips just described. Cutting the nonseparating \(\omega\) first gives a connected four-holed sphere, whose four circles are the two original cuffs and the two copies of \(\omega\). Each strip joins a different old cuff to a different new circle. Cutting an embedded proper arc joining distinct boundary components preserves connectedness, merges these two boundary components, and increases Euler characteristic by one. Applying this first to one strip and then to the other gives an annulus. This identifies
\[
                        Z=U_0\cup_{C_0} B_C
\]
along a single literal annulus, with no omitted gluing. Its core \(\gamma\) is, up to orientation, the boundary of a small pair of pants obtained by banding one old cuff and one copy of \(\omega\) along the corresponding joining strip in \(C\). Thus in \(H_1(C)\) its class is \(\pm[d]\pm[\omega]\), where \([d]\) denotes an oriented old cuff. The class is nonzero: quotienting out the peripheral subgroup leaves the nonzero handle class of the nonseparating \(\omega\). Because \(C\) injects into each old exterior handlebody, the literal \(\gamma\) is nontrivial in \(B_C\) and in \(A_C\), hence in the contained \(U_0\). This proves both annulus injections.

## 2. A true restriction on the two annular slopes

Let \(t\) be the core generator of \(U_0\), and write \(\gamma=t^k\) there. Then \(|k|\ge2\). Indeed \(\pi_1U\) is obtained from \(\langle t\rangle\) by adding the one handle cut at \(E\). Since \(\omega\) crosses this handle once, \(\omega\) (based via the true connecting paths) can be used as its stable generator: any actual one-crossing generator is \(t^i s^{\pm1}t^j\) in a standard stable generator \(s\) and an appropriate basepoint. The literal pair-of-pants relation, with base paths in these strips, expresses \(d\) up to conjugacy and choosing orientation as \(t^{\pm k}\omega^{\pm1}\). To see it without identifying arbitrary conjugates, take one of the two strip boundaries along \(\partial E\), use it to transport the old and new cores into the same pair-of-pants basepoint, and read the third boundary \(\gamma\) there. Connect this basepoint to \(U_0\) on the strip side; then the third boundary is exactly the indicated element of \(\pi_1 U_0\). The geometric one-handle traversal of \(\omega\) survives that path choice (the basepoint can lie in \(U_0\) with its joining strip to the single traversal).

Gluing the actual \(V\) back along \(K\) adjoins the new core \(y\) with \(\omega=y^2\), by the genuine annular identification. Therefore \((t,y)\) is a basis of the actual \(\pi_1 A_C\), and \(d\) has conjugacy class \(t^{\pm k}y^{\pm2}\) after the same marking. The case \(k=0\) was excluded by injectivity. In the case \(|k|=1\), this is primitive, so the simple \(d\) has a geometric dual, contradicting that \(d\) is diskbusting in the genus-two \(A_C\). The primitive criterion is Gordon's geometric equivalence, stated explicitly in [Cho–Koda–Lee, Lemma 3.1](https://top.jbnu.ac.kr/CrossEditor/binary/files/000007/primitive_revision.pdf#page=4). Hence \(|k|\ge2\).

Write \([\gamma]=(p,q)\) in any integral basis of \(H_1(B_C)\). There is also the necessary arithmetic condition
\[
                          \gcd(k,p,q)=1.
\]
Indeed \(H_1(Z)=\mathbb Z^3/\langle(k,-p,-q)\rangle\) by the literal connected-annulus amalgam. If \(\pi_1M=1\), then \(H_1(M)=H_2(M)=0\), the second by duality for the original closed orientable manifold. Mayer–Vietoris for the genuine whole common boundary \(\partial J=\partial Z\) shows
\(H_1(\partial J)\cong H_1(J)\oplus H_1(Z)\), so \(H_1(Z)\) is torsion-free. This does not imply primitive \(\gamma\) in \(B_C\).

## 3. If the actual \(B_C\) core is primitive

If the simple \(\gamma\) is primitive in \(B_C\), choose a genuine geometric dual disk. Cutting that disk makes a single boundary arc of \(\gamma\) between its two spots. A small ball collar of the arc and spots, followed by the true handle restoration, isolates a solid-torus summand whose boundary has the annulus \(C_0\) as a longitudinal annulus (shrink this annulus harmlessly if needed). The remainder of \(B_C\) is one solid-torus summand across an actual separating disk. Gluing the first solid torus along its longitudinal annulus to \(U_0\) is merely adding an annular collar, leaving \(U_0\) homeomorphic to a solid torus; use the actual \(S^1\) times disk product on the primitive side. Restoring the other summand along the separating disk gives a genus-two handlebody \(Z\). This proves the claimed actual genus-two splitting \(M=J\cup Z\).

The same collar argument would work if the primitive side were \(U_0\), but §2 excludes that under the stated strong assumptions. Thus any successful use of the gate must supply primitivity in the original \(B_C\), or solve the nonprimitive alternative. Under the known genus-two simply connected recognition, the gate would identify the original manifold and rule out such a genus-three minimal-genus counterexample; it does not claim a geometrically disjoint disk pair on the original marked surface. No such reduction, nor any torus injection for nonprimitive \(\gamma\), is inferred here.
