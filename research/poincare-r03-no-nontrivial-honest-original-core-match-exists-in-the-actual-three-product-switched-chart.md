# No nontrivial honest original core match exists in the actual three-product switched chart

Keep the supplied genuine three-product switched chart, with its real old book \(R\), its common old \(S\) access, true outside \(Z\), and actual inverse knot \(\gamma\). Then every honest \(SU(2)\) character of the actual original which kills the genuine preferred longitude of \(\gamma\) is trivial. Equivalently, the honest \(SU(2)\) character space of the actual marked core-match quotient \(\Pi_n\), \(n=\tau+2\in\{3,5\}\), in [the two-generator quotient theorem](poincare-r03-the-actual-honest-three-product-core-match-quotient-eliminates-its-sleeve-in-the-two-old-handlebody-generators.md) is the singleton trivial character. None of the exact candidate divisors of [the four-option test](poincare-r03-each-actual-odd-divisor-either-realizes-every-associated-honest-angle-or-none-by-a-marked-four-option-dihedral-test.md) can actually pass in the supplied chart. This does not assert that an arbitrary original has that chart, that its group is trivial, or that its odd zero-surgery or unmatched characters are absent.

## 1. An actual old homology parity which every matched HNN relation would have to violate

Use the same true old book basis \(h,z\) of \(\pi_1(R)\) and the genuine first/second HNN ports \((l_0,m_0),(l_1,m_1)\) from the earlier quotient theorem. In the common base frame the old \(S\) group has generators \(h,j_{\rm old},h_1\), with \(j_{\rm old}=z^{\pm3}\) and \(h_1=z^\epsilon h z^{-\epsilon}\), \(\epsilon=\pm1\), in \(R\). In particular the homomorphism
\[
                  E:\pi_1(R)\longrightarrow C_2,
                   \qquad E(h)=1,\quad E(z)=0
\]
restricts to the actual old \(S\)-word parity given by \(1,0,1\) on these three generators. Here and below addition of parity means addition modulo two. The genuine old book basis is free in the old handlebody, before quotienting.

By the [exact physical sleeve-square marking, §2](poincare-r03-the-same-side-actual-old-foot-accesses-give-an-odd-signed-sleeve-square-power-in-every-honest-switched-match.md#2-exact-lift-sign-of-the-actual-sleeve-square-word), the actual old word \(P=(l_1^{-1}l_0)^\delta\), with real direction \(\delta=\pm1\), has combined \(h,h_1\) exponent sum \(\pm2\) in that marked \(S\) register. Thus \(E(P)=0\). Equivalently \(E(l_0)=E(l_1)\). The marked \(\Pi_n\) presentation on \(h,z\) has the three relators
\[
             w^2=P,\qquad l_0 w l_0^{-1}=w^{-1},
                        \qquad w^\delta m_0 w^{-\delta}=m_1,
             \qquad w=\kappa^{-1}P^{-(n-1)/2},
\]
with the actual words displayed, not arbitrary representatives of their conjugacy classes. The first relator has zero \(E\)-value because \(E(P)=0\) and \(2E(w)=0\), and the second has zero \(E\)-value because it contains two copies of \(w\) in its exponent sum. Since \(\Pi_n\) is perfect, the nonzero free-group homomorphism \(E\) cannot annihilate all three. Therefore the third relator must have **nonzero** \(E\)-value:
\[
                               E(m_0)\ne E(m_1).
\]
This parity mismatch is also a direct check from the genuine HNN presentation of \(Z\): if both matched port pairs had equal \(E\)-values, extending \(E\) by \(E(a)=0\) on its actual stable loop \(a\) would define a nontrivial \(Z\)-group homomorphism to \(C_2\) that vanishes on \(a\). But the actual \(H_1(Z)=\mathbb Z[a]\), which forbids it. Both arguments concern the original marked \(R\)-word parity, not the abelianization of a represented subgroup.

## 2. The genuine opposite-span equality forces exactly the forbidden parity

Suppose a nontrivial honest match exists. Apply the verified [fixed-divisor four-option theorem](poincare-r03-each-actual-odd-divisor-either-realizes-every-associated-honest-angle-or-none-by-a-marked-four-option-dihedral-test.md#2-four-actual-finite-tests-decide-the-remaining-hnn-relation) to its actual order \(d\ge5\), which is odd, with the actual old binding value \(Z_0^3=I\). The old \(S\) image is
\[
          {\cal B}_d=\langle H,L\mid H^4=1,\ L^d=1,\
                                           HLH^{-1}=L^{-1}\rangle
\]
with \(H^2=-I\), \(V_{\rm foot}=-HL\), and \(L\) of exact odd order \(d\). Its well-defined homomorphism
\[
                  e:{\cal B}_d\longrightarrow C_2,
                    \qquad e(H)=1,\quad e(L)=0
\]
takes \(H,I,-HL\), the images of the three actual old \(S\) generators, to \(1,0,1\). Thus it agrees with \(E\) on **every actual based old \(S\)-word under this representation**. In particular both central signs have even parity, and the same \(e\) is used on both foot approaches. The actual sleeve value \(A=-L^{-m-kr}\), with the true pillowcase exponents and \(k=(n-1)/2\), has \(e(A)=0\), as does \(g=L^j\) for the genuine residue \(2j\equiv1\bmod d\).

The physical old transverse-span proof gives actual based words \(u_0,v_0,u_1,v_1\) in \(S\) and
\[
                   m_0=u_0 z^\epsilon v_0,\qquad
                   m_1=u_1 z^{-\epsilon}v_1
\]
in \(R\), with an allowed simultaneous exchange of subscripts and reversal of \(\delta\) if the other actual foot is traversed first. This is the same old base frame for the HNN relation and the parity of §1. Denote the represented old approach words by \(U_i,W_i\) respectively. The actual four-option equality necessitates some \(r'\in\{0,1,2,3\}\) with
\[
             P_1^{-1}P_0=V_{\rm foot}^{\,r'},\qquad
             Q_1Q_0^{-1}=H^{r'},
\]
where \(P_0=A^\delta U_0,\ Q_0=W_0A^{-\delta},\
P_1=-U_1g,\ Q_1=gW_1\). Applying \(e\) to these two equalities gives
\[
                  e(U_0)-e(U_1)=r',\qquad
                  e(W_1)-e(W_0)=r'
                            \quad\text{in }C_2.
\]
Thus \(e(U_0)+e(W_0)=e(U_1)+e(W_1)\). Since \(E(z^\epsilon)=E(z^{-\epsilon})=0\) and \(e\) equals \(E\) on the genuine approaches, this is \(E(m_0)=E(m_1)\), contradicting §1. The simultaneous exchange option changes neither equality of the two parities nor their required inequality. A real retained winding by \(j_{\rm old}\) also contributes zero to the common parity. No comparison of based words from independently gauged pages is used.

One can see the same necessary equality without the signed four-point intersection. In the [actual opposite-span projective double-coset proof](poincare-r03-the-opposite-actual-foot-span-double-cosets-exclude-the-order-six-old-binding-in-every-honest-switched-match.md#2-a-signed-axis-obstruction-to-that-projective-equality) let \(\boldsymbol\ell\) be the old dihedral principal unit axis and \(J=\overline{Z_0^\epsilon}\). The represented actual equation, since \(\bar A\) is a dihedral rotation, gives \(J^{-1}=g_1Jg_2\) with \(g_1,g_2\) the respective actual left and right approach differences, including the even sleeve powers. Write \(g_i\boldsymbol\ell=s_i\boldsymbol\ell\), \(s_i=(-1)^{e(g_i)}\), using the descended projective parity. The real equality \(J^{-1}\boldsymbol\ell=s_2g_1J\boldsymbol\ell\) and \(\langle\boldsymbol\ell,J\boldsymbol\ell\rangle=\langle\boldsymbol\ell,J^{-1}\boldsymbol\ell\rangle\ne0\) force \(s_1s_2=1\). That is exactly the same equality of the two total old approach parities. This corroborates the signed calculation using the genuine shared axis and does not require recovering a sign from a projective equality.

We conclude there is no nontrivial honest match in the actual supplied three-product chart. The unique trivial character always exists. In particular if this supplied actual original has any nontrivial honest \(SU(2)\) character, the genuine inverse core \(\gamma\) cannot represent identity in its group: the preferred longitude becomes its actual free loop under its genuine meridional restoration, and a trivial loop there would make every such original character a matched one. This consequence makes no assertion that a nontrivial character of the original exists, and does not extend the obstruction to projective odd characters or to a different, nonproduct chart.