# Actual two-core linking restricts the standard opposite cap to orders seven and eleven

Keep a residual original \(M=E(\mu)\) in the true strongly irreducible genus-three reciprocal chart: \(\pi_1(M)=1\) and \(M\not\cong S^3\). Select the actual coherent three-contact primitive-pair lens bank. Write \(p=2k_0+1\ge5\) for its true cap order and \(q=|H_1(Y_{\rm opp};\mathbb Z)|\) for the true opposite cap, allowing \(q=1\). In the genuine two-cusped \(X=E^\circ\), let \(\mu\) be the actual old filling meridian and \(m=m_{k_0}=U_1+k_0(U_1-U_2)\) the actual new filling meridian, both on their respective true boundaries. Then the actual two original filling cores have linking magnitude \(d q\), where \(d=1\) or \(3\) is the positive exponent of the old \(\mu\) in the actual solid-torus summand of \(X(c)\). In the actual old-first \(N=X(\mu)\), using \(m\) as homology generator, the class of \(\eta=U_1-U_2\) is an integer \(r\) satisfying
\[
                                     rp=2\pm d^2q .
\]
In particular if \(Y_{\rm opp}\) is standard, only \(p=7\) or \(11\) remains, with \(d=3\). If the opposite group is noncyclic, the actual \(p=5\) theorem then gives \(q\equiv 2\) or \(3\pmod 5\), in particular the opposite cap cannot have trivial first homology. None of these implications recognizes an original filling still in the residual chart.

## 1. Both real preferred longitudes in the original filling

The two genuine solid tori used in \(X(\mu,m)=M\) have disjoint cores \(K_o,K_*\). Their complement of actual tube interiors is exactly this \(X\), with no additional annular gluing. Since \(M\) is an orientable integral homology sphere by its trivial fundamental group and Poincaré duality, the long exact sequence and excision for this pair give
\[
                H_1(X;\mathbb Z)=\mathbb Z[\mu]\oplus\mathbb Z[m].
\]
Indeed the relative \(H_2\) is the direct sum of the two actual meridian-disk classes, with connecting map to their true boundary meridians; the adjacent absolute \(H_2(M)\) and \(H_1(M)\) vanish. Orient the two core knots to agree with the chosen positive meridians \(\mu,m\), and let \(\lambda_o,\lambda_*\) be their preferred longitudes on their **respective actual** tori, oriented by the cores. If \(\ell=\operatorname{lk}_M(K_o,K_*)\), then in this basis
\[
                   [\lambda_o]=\ell[m],\qquad
                   [\lambda_*]=\ell[\mu].
\]
To see both signs, the coordinates of a loop in the two-component exterior are its integral linking numbers with the respective oriented cores: linking can be defined by intersecting an oriented spanning chain of the loop in the actual homology sphere with each core, and takes the value \(1\) on its own positive meridian and \(0\) on the other. The preferred longitude's self-linking is zero and its linking with the other core is the actual core-core linking by a parallel push in the disjoint tube. Symmetry of integral linking of oriented disjoint loops in an oriented homology sphere gives the same \(\ell\) in both equations. No unknottedness of either core is used.

On the old boundary write \(c=A\mu+e\lambda_o\) with \(e=\pm1\), since the true distance from \(\mu\) is one. In the actual \(E=X(m)\), the class of this slope is \(A[\mu]\). The true decomposition \(E(c)\) has first homology of finite order \(p q\) by the selected lens and the opposite finite homology. Thus \(|A|=p q\), with \(A\ne0\). On the actual new boundary, write \(\eta=r m+f\lambda_*\) with \(f=\pm1\), since the actual \(U_1,U_2\) marking gives \(\Delta(m,\eta)=1\). In particular in \(H_1(N)=H_1(X(\mu))=\mathbb Z[m]\), the class of that genuine \(\eta\) is exactly \(r[m]\).

## 2. The actual \(c\)-first projection forces the congruence

Use [the marked \(c\)-first sum](poincare-r03-global-the-c-first-drilled-parent-is-a-marked-solid-torus-sum-with-the-actual-opposite-cap.md), §§1–2. In \(X(c)=V_*\#Y_{\rm opp}\), the actual \(V_*\) is a solid torus with meridian \(U_1+U_2\) on the same drilled cusp. The true old transverse spans in this summand have integers \(2,\pm1\) in the oriented generator \(a\) specified there (singleton then repeated). Consequently the image of the actual old \(\mu\) in the free summand \(\mathbb Z a\) is \(d a\) for \(d=2\pm1\in\{1,3\}\). For some sign \(\varepsilon\), the actual \(U_1\) maps to \(\varepsilon a\) and \(U_2\) to \(-\varepsilon a\) because \(U_1+U_2\) is its meridian and \(\Delta(U_1,U_1+U_2)=1\). Thus the same projection sends \(m\) to \(\varepsilon p a\) and \(\eta\) to \(2\varepsilon a\).

Applying this actual homology projection to the two old and new torus coordinates in §1 gives
\[
                         0=A d+ e\ell\,\varepsilon p,
             \qquad 2\varepsilon=r\varepsilon p+f\ell d .
\]
Write \(A=\delta p q\), \(\delta=\pm1\). The exact signed statements are
\[
                  \ell=-e\varepsilon\delta\, d q,
                  \qquad rp=2+fe\delta\, d^2 q.
\]
This keeps the actual oriented signs explicit; the unsigned displayed alternatives do not assert independent choice of these signs.

If \(q=1\) and \(p\ge5\), \(d=1\) is impossible because \(p\) would divide \(1\) or \(3\). For \(d=3\), it must divide \(11\) or \(7\). The possibilities are exactly the necessary rows \((p,r)=(7,-1)\) and \((11,1)\), respectively with the negative or positive sign in the formula. This conclusion applies whenever the actual named opposite cap is standard, without assuming that the original \(M\) is standard.

If the opposite group is noncyclic, [the exact noncyclic opposite order theorem](poincare-r03-global-a-noncyclic-opposite-cap-forces-the-actual-triangle-lens-order-five.md) gives \(p=5\). Reducing modulo \(5\) and using \(d^2=1\) or \(9\equiv-1\pmod5\) gives \(q\equiv\pm2\pmod5\). In particular any such opposite cap has nontrivial first homology, whether finite or infinite at the fundamental group level. For the infinite trefoil-surgery model its absolute ordinary surgery numerator is therefore congruent to \(2\) or \(3\) modulo five. These calculations compare the actual two cores, and do not amount to an unmarked surgery-diagram replacement or a sufficiency assertion.
