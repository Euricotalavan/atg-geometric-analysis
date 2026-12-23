# The actual mixed nonorderable opposite has two affine Casson families and one exceptional pair

In the actual simply connected least-genus-three connected four-cuff planar chart, suppose the selected true cap is \(N_A=L(5,2)\) up to orientation, the opposite true infinite small Seifert cap \(N_B\) has base \(S^2(2,3,p)\), the genuine \((2,3)\) opposite disk has mixed three-hit contacts, and \(\pi_1 N_B\) is not left-orderable. Set \(s=|H_1(N_B)|\) and orient the original surgery to have coefficient \(5s>0\). Then the following is a necessary list:
\[
\begin{array}{c|c|c}
s\text{ condition}&p&N_B\text{ in the positive-original-surgery orientation}\\\hline
s\equiv13\pmod {90}&(61s+2)/15&+S^3_{s/q}(T_{2,3})\\
s\equiv17\pmod {90}&(59s+2)/15&+S^3_{s/q}(T_{2,3})\\
s=77&313&+S^3_{77/65}(T_{2,3})
\end{array}
\qquad q=(s+p)/6 .
\]
The knot \(T_{2,3}\) in this auxiliary identification is the standard positive trefoil; the statement neither identifies the old knot with it nor proves existence or original recognition.

## 1. The actual folded polynomial's exact second moment

Use the [actual mixed large-sector torsion](poincare-r03-mixed-nonorderable-opposite-large-sector-homology-residues.md), §§1–2, with the true old knot \(K\), genus \(g=(5s+1)/2\), and \(L=(5s-1)/2\). The smaller sector has already been excluded there, and the four possible residues are \(s\equiv13,17,73,77\bmod90\). Deleting the four true top/bottom terms of \(\Delta_K(t)\) leaves \(D_j=A_{j\bmod5}+B_{j\bmod s}-1\) for \(-L\le j\le L\). Its cumulative sum \(F(j)=\sum_{i=-L}^{j-1}D_i\) is binary for \(-L\le j\le L+1\), with \(F(-L)=0,F(L+1)=1\). Its step-15 increments within that interval are exactly the indicator of \(3(j+7)\equiv-2,0,2\pmod s\).

For eligible \(s\ge49\), those increments occur at exactly the 15 locations
\[
 j_k=(a_k+ks)/3-7,\qquad -7\le k\le 7,\qquad
 a_k\in\{-2,0,2\},\quad 3\mid a_k+ks .
\]
Indeed \(|j+7|\le(5s-15)/2\) for a valid increment; the displayed \(k\)'s all fall in this interval for \(s\ge49\), and \((8s-2)/3>(5s-15)/2\) excludes every other \(k\). The 15 residues modulo 15 are distinct by the actual torsion residue test. On the progression containing \(j_k\), the binary cumulative sum is therefore zero up through \(j_k\) and one from \(j_k+15\) onward inside the true interval. Summation by parts and the four removed terms give
\[
 24a_2(K)=12\left(L^2+\sum_{m=-L+1}^{L}(1-2m)F(m)\right)+120s .
\]
In each of the four classes modulo 90 this is a quadratic polynomial in \(s\) on the eligible \(s\ge49\). In fact at a step \(s\mapsto s+90\), \(L\) changes by 225 and \(j_k\) by \(30k\). On each residue progression the first retained one \(j_k+15\) and its last predecessor or representative of \(L\bmod15\) thus both vary affinely; the sum of \(1-2m\) along this progression is its affine number of terms times the mean of its two affine endpoint values. An empty progression above the jump contributes zero by the same number-of-terms formula.

For clarity the following exact integer calculation gives enough points to determine all four quadratics, and verifies the two remaining small cases \(s=13,17\). The small branch directly solves the exact referenced recurrence in \(T\), phase 19. Its centered \(A\) has two nonadjacent ones at \(1,4\) or their three-entry complement, as follows from its true order-five torsion and symmetry; the weight condition \(s\sum A+5\sum B=5s+1\) selects which one. The normalization of \(B\) is unique since step 45 generates \(C_s\) and \(B\) is nonconstant binary.
~~~python
def moment(s):
    L=(5*s-1)//2
    if s>=49:
        J={}
        for k in range(-7,8):
            a=next(a for a in (-2,0,2) if (a+k*s)%3==0)
            j=(a+k*s)//3-7
            J[j%15]=j
        assert len(J)==15
        S=sum((1-2*m) for m in range(-L+1,L+1) if m>J[m%15])
        return 12*(L*L+S)+120*s
    U=[0]*s
    for h in (0,2,4):
        U[(19+h)%s]+=1
        U[(19+h+3)%s]-=1
    B=[0]*s
    for k in range(1,s):
        j=45*k%s
        B[j]=B[(j-45)%s]+U[j]
    assert B[0]-B[-45%s]==U[0]
    lo=min(B)
    B=[x-lo for x in B]
    a=next(a for a in (2,3) if (5*s+1-s*a)%5==0)
    A=(1,4) if a==2 else (0,2,3)
    assert max(B)==1 and s*a+5*sum(B)==5*s+1
    return 12*sum(j*j*(int(j%5 in A)+B[3*j%s]-1)
                  for j in range(-L,L+1))+120*s
for s0 in (73,77,103,107):
    for s in (s0,s0+90,s0+180):
        b=1112 if s%90 in (13,73) else 1048
        assert 9*moment(s)==224*s*s+b*s-1984
assert moment(13)==5592 and moment(17)==8952
~~~
Consequently for every eligible \(s\),
\[
 9\cdot24a_2(K)=224s^2+b_rs-1984,\qquad
 b_r=\begin{cases}1112&r=13,73,\\1048&r=17,77,\end{cases}
 \qquad r=s\bmod90.
\]

## 2. The actual opposite cap as an auxiliary trefoil surgery

Delete a real fibred neighborhood of the actual order-\(p\) fibre of \(N_B\). Its Seifert base is a disk with genuine cone orders 2 and 3. The boundary-unmarked, fibre-preserving classification [Hatcher Proposition 2.1, printed p. 34](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=35) gives just the two orientation options of the positive trefoil exterior: the cone-2 residue has only one unit and the two cone-3 residues are exchanged by reversing the oriented description. Reattaching the same actual fibred solid torus in the transported standard trefoil basis has primitive slope \(s m+q\lambda\) after orienting the slope itself. The numerator is \(s\) because that is the homology order. The actual standard trefoil regular fibre has class \(6m+\lambda\), so \(|6q-s|=p\) by [Moser Proposition 3.1, printed p. 742](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-s.pdf#page=6). Therefore
\[
 q=(s+\chi p)/6,\qquad \chi\in\{1,-1\},\qquad
 N_B=\epsilon S^3_{s/q}(T_{2,3}),\qquad\epsilon=\pm1 .
\]
This transports the actual cap, possibly reversing orientation; it makes no claim identifying the old original manifold with any standard one. In particular, allowing both signs is legitimate even before the actual Casson comparison fixes them.

The [true mixed-sector linking](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §3, and the [nonorderable Euler bound](poincare-r03-coherent-nonorderable-order-five-opposite-leaves-cone-twenty-nine.md), §3 (the \(p\le5s\) argument uses only the actual Seifert invariant and nonorderability), give
\[
       45p=ks+6\delta,\qquad\delta=\pm1,\quad 1\le k\le225.
\]
The actual odd \(p\) gives \(ks\equiv45-6\delta\bmod90\). Thus for any of the four \(r\)'s, \(k\in\{3,87,93,177,183\}\), with \(\delta=1\) exactly when \(kr\equiv39\bmod90\). Let \(\zeta=\epsilon\chi\delta\), \(w=\delta(45\chi+k)\), and write \(\mathfrak s(a,b)\) for the Dedekind sum. Since
\[
 45q=\frac{(45+\chi k)s+6\chi\delta}{6},
\]
one has \(45q\equiv\chi\delta\pmod s\), using \(6\) invertible modulo \(s\). Hence \(\mathfrak s(q,s)=\chi\delta\,\mathfrak s(45,s)\), by inverse and oddness of the Dedekind sum. Reciprocity yields
\[
 \mathfrak s(45,s)=s/540-1/4-\mathfrak s(r,45)+2026/(540s).
\]

In [Wu's convention, Propositions 2.3–2.4, printed p. 1161](https://msp.org/gt/2011/15-2/gt-v15-n2-p15-s.pdf#page=5), the trefoil coefficient is \(\Delta_{T_{2,3}}''(1)=2\) and thus \(\lambda(N_B)=\epsilon(\mathfrak s(q,s)-2q/s)\). The actual \(N_A\) contributes zero since \(\mathfrak s(2,5)=0\); the original simply connected ambient has zero Casson invariant. Additivity and the actual old integral surgery formula give \(24a_2(K)=(5s-1)(5s-2)-60s\lambda(N_B)\). Therefore
\[
 9\cdot24a_2(K)=(225-\zeta)s^2+
   [-135+135\zeta+540\zeta\,\mathfrak s(r,45)+4\zeta w]s+
   18-2002\zeta .
\]
The four values \(d_r=540\mathfrak s(r,45)\) for \(r=13,17,73,77\) are \(200,160,-160,-200\), respectively, directly from \(\mathfrak s(r,45)=\sum_{h=1}^{44}(2h-45)(2(rh\bmod45)-45)/(4\cdot45^2)\).

For \(\zeta=1\), matching §1 is \(4w=b_r-d_r\). In order by \(r\), the required \(w\)'s are \(228,222,318,312\). The actual possible \(w\)'s for \(r=13,73\) are \(\{-222,-132,-42,48,138,228\}\), and for \(r=17,77\) their negatives. The surviving triples \((k,\chi,\delta)\) are, respectively, \((183,1,1)\) at \(r=13\) and \((177,1,1)\) at \(r=17\); both have \(\epsilon=1\). They give the first two displayed rows.

For \(\zeta=-1\), matching §1 requires
\[
        2s^2+(-270-d_r-4w-b_r)s+4004=0.
\]
As \(s\) is odd it divides \(2002=2\cdot7\cdot11\cdot13\); the only divisors in the allowed classes are \(s=13,77\). Substitution at 13 requires \(w=-312\), absent; substitution at 77 requires \(w=-228\), uniquely \((k,\chi,\delta)=(183,1,-1)\), again with \(\epsilon=1\). The resulting actual fraction is \(s/q=77/65\) and \(p=313\). These are merely necessary arithmetic restrictions on the stated genuine chart.
