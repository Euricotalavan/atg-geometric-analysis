# An actual two-torus-knot fibre–meridian splice has cyclic homology in every ordinary cyclic cover and is automatically cyclically finite

Supply an actual oriented closed \(P=Y(T_{u,v},T_{c,d})\), the actual fibre–meridian splice of two independently known nontrivial torus-knot exteriors in the sense of [Sivek–Zentner, Surgery obstructions and character varieties, §2](https://arxiv.org/pdf/1912.01866#page=4). Let \(L=uv\), \(U=cd\) be their signed torus knot parameter products in the genuine oriented exterior bases, and put \(h=|LU-1|>0\). Then the actual connected ordinary \(k\)-fold cyclic cover \(P_k\), for each \(k\mid h\), satisfies
\[
                          H_1(P_k;\mathbb Z)\cong C_{h/k}.
\]
In particular the actual universal **abelian** cover \(P_h\) is an integral homology sphere; it is not claimed to be simply connected. Every actual adjoint cyclic cover of the splice is therefore a rational homology sphere, so such a supplied actual splice is automatically cyclically finite. No surgery realization of a splice over any source is asserted.

## 1. True connected inverse banks and their ordinary marked homology

Write \(E_L,E_U\) for the two genuine original exteriors and \((\mu_L,\lambda_L),(\mu_U,\lambda_U)\) for their true respective oriented meridian–preferred longitude pairs. Their actual regular-fibre slopes are \(f_L=L\mu_L+\lambda_L\) and \(f_U=U\mu_U+\lambda_U\). The genuine splice sends \(\mu_L\) to \(\epsilon f_U\) and \(f_L\) to \(\epsilon\mu_U\), where a common \(\epsilon\in\{\pm1\}\) is forced by orientation reversal of the actual boundary identification with its consistently oriented bases. Indeed in coordinates the two columns are \(\epsilon_1(U,1)\) and \(\epsilon_2(1,0)-L\epsilon_1(U,1)\), with determinant \(-\epsilon_1\epsilon_2\). Hence the marked matrix is
\[
                     \epsilon\begin{pmatrix}U&1-LU\\ 1&-L\end{pmatrix}.
\]
Ordinary Mayer–Vietoris gives \(H_1(P;\mathbb Z)=C_h\), with \(\mu_U\) a true generator and \(\mu_L=\epsilon U\mu_U\), also a generator because \(U\) is coprime to \(h\). This is the genuine homology calculation of Sivek–Zentner Lemma 2.1 (physical pp. 4–5). Each connected ordinary cyclic cover comes from the unique quotient of this actual cyclic abelianization of its particular order \(k\mid h\).

For each such genuine cover, the character on each actual bank and its common boundary torus is onto \(C_k\): the true respective meridians map to generators. Consequently the full inverse of each bank is one connected ordinary degree-\(k\) bank and the full inverse of the common old torus is one connected degree-\(k\) torus. On each bank the actual regular fibre maps to a generator also, since \(f_L\) represents \(L[\mu_L]\), \(f_U\) represents \(U[\mu_U]\), and both \(L,U\) are units modulo \(k\). Thus the lift of each ordinary regular fibre is connected and has degree \(k\), and on the regular part of each fibred bank the base is unchanged. Each of its actual exceptional solid-torus tubes lifts to one ordinary solid torus: its genuine core class maps to a generator because an original regular fibre in its tube is the core raised to that cone order and already maps to a generator. The true lifted regular fibre has the same winding around the lifted core (both project with degree \(k\)). Therefore each actual lifted bank is Seifert fibred over the same disk with two cone orders \(p,q\) as its actual original torus-knot bank; \(p,q\) are coprime.

For completeness in a lifted bank the ordinary Seifert presentation abelianizes with generators \(x_1,x_2,f\) and relations \(p x_1+\beta_1 f=0,\ q x_2+\beta_2 f=0\), with \(\gcd(p,\beta_1)=\gcd(q,\beta_2)=1\) from the ordinary primitive exceptional-tube gluing. There is no additional relation since the base has one boundary. The greatest common divisor of the rank-two minors \(pq,p\beta_2,q\beta_1\) is one: a prime dividing \(pq\) divides just one of \(p,q\) and cannot divide the minor involving the corresponding \(\beta_i\) multiplied by the other order. The group is therefore \(\mathbb Z\) with no torsion. The actual boundary covering lattice in each old basis is \((k\mu,\lambda)\). The genuine lift \(\mu^{(k)}\) of \(k\mu\) represents a primitive generator of this free group: the map of its first homology to the original \(\mathbb Z[\mu]\) has image precisely \(k\mathbb Z[\mu]\), as the exterior's cover character is reduction modulo \(k\) in that abelian direction. The genuine closed lift \(\lambda^{(k)}\) of \(\lambda\) has zero class since it maps to zero under this injection of infinite cyclic groups. These are the actual lifted boundary marks, not an unmarked basis chosen only to simplify the gluing.

## 2. True lifted gluing and the adjoint conclusion

The basis changes \(\mu^{(k)}\mapsto k\mu,\ \lambda^{(k)}\mapsto\lambda\) on the two actual lattices give the genuine lifted torus matrix
\[
                      \epsilon\begin{pmatrix}U&(1-LU)/k\\ k&-L\end{pmatrix}.
\]
The entry \((1-LU)/k\) is integral by the actual \(k\mid h\); lifts differing by a genuine torus deck translation have the same homological matrix. The two actual lifted banks are glued along their one connected physical torus, without any extra incidence cycle. Integral Mayer–Vietoris therefore imposes the two actual relations
\[
             [\mu_L^{(k)}]=\epsilon U[\mu_U^{(k)}],\qquad
             0=\epsilon\,\frac{1-LU}{k}[\mu_U^{(k)}].
\]
This gives the claimed \(C_{h/k}\), including the trivial group for \(k=h\). Since an ordinary connected cover of degree \(h\) comes from the full actual abelianization, this last cover is exactly the universal abelian cover.

Sivek–Zentner Lemma 2.2 shows the actual splice is \(SU(2)\)-cyclic, so every actual \(SU(2)\) representation factors through its genuine \(C_h\) and is conjugate to a circle character. Its adjoint image has order \(k\) dividing \(h/\gcd(h,2)\), since the conjugation action doubles the circle angle; conversely each divisor of this integer is realized by a circle character of \(C_h\). The ordinary cover arising from its actual adjoint kernel is exactly the genuine \(P_k\) used above. Every such \(H_1(P_k;\mathbb Z)\) is finite, so these genuinely supplied adjoint covers are rational homology spheres. This is cyclic finiteness in the actual adjoint-cover sense, not a claim that the whole splice group is finite.