# The mixed large-sector non-left-orderable opposite has four genuine homology residues

Keep the original simply connected least-genus-three connected four-cuff planar carrier with selected actual lens \(N_A=L(5,2)\) and real infinite noncyclic opposite with cone orders \(2,3,p\). Suppose its actual opposite disk is mixed in the thrice-hit bank, its real \(B\)-sector coefficient has \(|e_B|=3\) in the [actual linked sector convention](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), and \(\pi_1(N_B)\) is not left-orderable. Then its actual cyclic homology has order
\[
                         s\equiv13,\ 17,\ 73,\ \text{or }77\pmod {90}.
\]
This is a necessary restriction in the stated branch, not a realization claim for any of the residues or an exclusion of the coherent opposite.

## 1. A marked fifteen-step difference of the actual folded coefficient sum

The actual non-left-orderable Seifert cap and genuine lens give the instanton L-space reducing filling of the true hyperbolic exterior. Use the same signed Alexander input as in [the small-sector obstruction](poincare-r03-nonorderable-infinite-order-five-opposite-small-sector-sign-torsion-obstruction.md), §§1–2: \(n=5s=2g-1\), \(s\) is odd, and the actual polynomial has alternating nonzero unit coefficients and top terms \(t^g-t^{g-1}\). The actual [cone multiple-of-three exclusion](poincare-r03-infinite-order-five-opposite-cone-orders-divisible-three-excluded.md) gives \(3\nmid p\), so the true Seifert determinant gives \(\gcd(s,6p)=1\). Also \(\gcd(s,5)=1\) and \(s\equiv\pm2\bmod5\) from the selected actual lens. Thus \(s\ge7\).

Let \(t\) denote the true projected old meridian modulo the \(B\)-order. Put \(T=t^{1/3}\) in its genuine residue ring (\(1/3\) is the inverse of three modulo \(s\)), so \(t=T^3\). In the actual mixed chart the regular fibre has class \(P x_0\), with \(P\equiv6Y\bmod s\); the genuine projected old meridian is \(\pm3Yx_0\) when \(|e_B|=3\). Thus the fibre has exponent \(\pm6\) in \(T\). Its two- and three-cone core exponents are therefore \(\pm3,\pm2\). The actual signed sector linking gives \(45P\equiv\pm6\bmod s\); since \(|P|=p\), the \(p\)-cone core exponent in \(T\) is \(\pm45\). These exponents use the genuine actual meridian, independently of the orientation of the Seifert description.

Put \(L=(n-1)/2=g-1\) and fold the actual polynomial into its centred coefficients \(D_j\) on \([-L,L]\) by removing the four top and bottom cancelling terms. In particular \(D_L=D_{-L}=0\), \(D_j=D_{-j}\), and the sequence has alternating nonzero entries with total one. The [true regular-fibre characters](poincare-r03-infinite-planar-opposite-regular-fibre-characters-and-mixed-cyclotomic-factors.md) give exactly the mixed vanishing and pure nonvanishing here since \(3\nmid p\). The same genuine Fourier step as in the small-sector obstruction yields
\[
   D_j=A_{j\bmod5}+B_{j\bmod s}-1,\qquad A_i,B_k\in\{0,1\}.
\]
Both binary words are symmetric because \(D\) is and the actual CRT coordinates are independent. Regard \(B(T)=\sum_k B_k T^{3k}\) in this new variable. Apply the same actual Seifert pants-and-sector pure torsion calculation as in the small-sector case, with the just computed true exponents. The scalar five from the trivial coefficient on the lens cancels the scalar five from \(\Delta_K=D=5B\) at the nontrivial pure \(B\)-characters. Thus, over the single nontrivial-character ring,
\[
 (1-T^2)(1-T^{45})B(T)=\pm T^j (1-T^3)^2(1+T^3).
\]
All the cancelled fibre and sector factors really are units there. Divide by \(1-T^2=(1-T)(1+T)\) and use \((1+T+T^2)(1-T+T^2)=1+T^2+T^4\). The result extends to the full residue ring since both sides vanish at \(T=1\):
\[
 (1-T^{45})B(T)=\epsilon T^j\,U(T),\qquad
 U(T)=(1-T^3)(1+T^2+T^4),\qquad \epsilon=\pm1.
\]
The phase is \(j=19\bmod s\): symmetry gives
\((1-T^{-45})B(T^{-1})=-T^{-45}(1-T^{45})B(T)\), and \(U(T^{-1})=-T^{-7}U(T)\). Hence a shift of \(38-2j\) would fix \(U\). Its positive support has size three if \(s>7\) and size two if \(s=7\) (one pair cancels there); these sizes are coprime to \(s\), so no nonidentity cyclic translation can preserve this support. Thus \(2j=38\bmod s\) and \(j=19\).

Define \(F(j)=\sum_{i=-L}^{j-1} D_i\) on \([-L,L+1]\), and extend by \(F(j+n)=F(j)+1\). Actual alternation gives \(F(j)\in\{0,1\}\) in that interval. Write \(P(j)=F(j+15)-F(j)\). In the nontrivial pure \(B\)-ring in the original variable \(t\), division of the last torsion equation by \(1-t=1-T^3\) gives
\[
                (1+t+\cdots+t^{14}) B(t)
                      =\epsilon (T^{19}+T^{21}+T^{23}).
\]
Passing to the full residue ring adds an integer constant to every coefficient (the difference is in the span of \(1+t+\cdots+t^{s-1}\)). For \(P(j)\) the \(A\)-contribution is the constant \(3\sum_i A_i\); the \(B\)-window is the coefficient at \(t^{j+14}\) of this last product. Thus \(P(j)\) is \(s\)-periodic and is constant except for the three deviations \(\epsilon\) at
\[
                         3(j+7)\equiv -2,\ 0,\ 2\pmod s.
\]
These residues are distinct. Summing \(P\) over a full \(n\)-period gives 15, because it is the sum of fifteen consecutive \(D\)-terms and \(\sum D=1\). Thus its sum over \(s\) is three. If the constant is \(c_0\), then \(s c_0+3\epsilon=3\), forcing \(\epsilon=+1,c_0=0\) for \(s\ge7\). Therefore \(P(j)\) is exactly the indicator of the three stated classes.

## 2. The actual centred window forces the residue list

For any one residue class of \(j\bmod15\), at most one \(+1\) of \(P\) can occur with both \(j\) and \(j+15\) in the centred index interval \([-L,L+1]\): along this successive chain the values of \(F\) remain in \(\{0,1\}\), and \(P\) is always nonnegative. The allowed starts satisfy \(|j+7|\le(5s-15)/2\). Write
\[
          3(j+7)=a+sk,\qquad a\in\{-2,0,2\},\quad k\in\mathbb Z .
\]
For each \(k\) exactly one \(a\) makes \(a+sk\) divisible by three. For \(s\ge49\), the inequality \(2|a+sk|\le15s-45\) holds for precisely \(-7\le k\le7\): for these \(k\) the largest possible left side is \(14s+4\), and for \(|k|\ge8\) it is at least \(16s-4\). Residues of \(j\bmod15\) are distinct exactly when those actual multiples \(a+sk\) of three are distinct modulo \(45\). The possible \(s\bmod45\) and the first colliding \(k\)-pairs (or no collision) are
\[
\begin{array}{c|rrrrrrrrrrrr}
s\bmod45&2&7&8&13&17&22&23&28&32&37&38&43\\\hline
k\text{ pair}&(-7,-6)&(-5,2)&(-6,5)&-&-&(-7,-3)&(-7,-3)&-&-&(-6,5)&(-5,2)&(-7,-6).
\end{array}
\]
This is a finite direct test: for each column and \(k=-7,\ldots,7\), use the unique \(a=-2,0,2\) with \(a+sk\equiv0\bmod3\) and record \(a+sk\bmod45\). The columns exhaust \(\gcd(s,45)=1,\ s\bmod5\in\{2,3\}\). Thus \(s\equiv13,17,28,32\bmod45\); taking \(s\) odd gives the claimed classes modulo ninety.

For \(7\le s<49\) the possible orders are \(7,13,17,23,37,43,47\). Applying the same test but retaining only \(k\) with \(2|a+sk|\le15s-45\), the last four have collision pairs, respectively \((-6,-2),(-6,5),(-6,-5),(-7,-6)\). The first two orders \(13,17\) other than seven already belong to the required classes. For \(s=7\), the exact \(T\)-word with phase \(19\) and positive sign has jumps \(+1\) at \(0,2\) and \(-1\) at \(1,3\) modulo seven. The step \(45\equiv3\bmod7\) and binary condition force \(B(T)\) to have support \(0,2,5\): walk \(0,3,6,2,5,1,4\) and apply these differences. In the original variable \(t=T^3\), this is \(B\)-support \(0,\pm3\). Consequently the genuine \(A\)-word has weight three by \(\sum D=1\). For the actual marked \(L(5,2)\), the two core exponents are \(1,2\) up to signs and permutation in its pure meridian ring, since multiplying this unordered signed pair by either unit \(1\) or \(3^{-1}\bmod5\) just permutes it up to signs. The [binary marked torsion equation](poincare-r03-both-lens-cap-binary-marked-torsion-excludes-third-pairing-order-seven.md), §2, still applies in the pure \(A\)-ring, with scalar seven from the other punctured genuine rational homology sphere by the same multiplicativity as in the small-sector proof. Dividing it gives \((1+t)A(t)=d(1+t+\cdots+t^4)+\epsilon_A t^{j_A}\) modulo \(t^5-1\). Weight three forces \(5d+\epsilon_A=6\), hence one exceptional \(11\) adjacency. Symmetry forces that adjacency at the two centred endpoints \(-2,2\) (since \(2j_A=1\bmod5\)), and \(A\) has support \(0,\pm2\). At \(j=L=17\) the actual \(D_L=A_{2}+B_3-1=1\), contrary to its required zero. Thus \(s=7\) is excluded as well.

All steps concern the same actual meridian coordinates. The residue list need not be sufficient for a Seifert cap, spin marking, or original manifold in this chart.
