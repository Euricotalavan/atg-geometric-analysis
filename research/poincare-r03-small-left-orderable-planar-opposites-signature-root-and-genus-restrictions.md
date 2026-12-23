# The genuine small left-orderable opposite caps force Alexander root and genus restrictions

In the original simply connected least-genus-three connected four-cuff planar chart with selected real \(N_A=L(5,2)\), let \(K\subset M\) be the genuine old knot, whose real positive reducing filling is \(M_{5s}(K)=N_A\#N_B\). If the genuine infinite opposite cone order is \(13\) or \(19\), \(\Delta_K\) has a complex root **off the unit circle**. At \(p=13\) the Alexander exponent breadth is at least 60 and the actual Seifert genus at least 30. At \(p=8\) its breadth is at least 14 and the actual genus at least 7. These are restrictions on the actual old knot in its own integral homology sphere, not occurrence or recognition claims.

## 1. The actual marked signatures, including true Alexander roots

The [actual auxiliary orientation theorem](poincare-r03-actual-left-orderable-opposite-marked-trefoil-linking-orientation.md), §§1–2, gives at \(p=13,19\) the true standard right-trefoil cap model \(N_B=\epsilon S^3_{s/q}(T_{2,3})\), with respectively \((s,q,\epsilon,u)=(7,-1,+1,5),(7,-2,+1,3)\). Here the old meridian projects in true \(B\)-homology to \(u\) times the actual auxiliary trefoil meridian, up to inversion. At \(p=8\), the [normalized window](poincare-r03-order-five-infinite-planar-opposite-is-left-orderable-and-normalized-window.md) and the older actual [even-order theorem](poincare-r03-order-five-infinite-even-cone-opposite-euler-and-instanton-bound.md) give \(s=2\), hence genuine denominator \((2-8)/6=-1\) by the true slope transport (the other sign is not integral). Here \(u=1\) in \(C_2\). Its actual orientation is \(\epsilon=-1\): the original \(+10\) spin pair is \(\{1,7\}\) by [the even Rokhlin theorem](poincare-r03-even-cone-planar-opposite-spin-rohlin-obstructions.md), §1, which uses the real determinant 15 to give Arf zero. The standard \(-2\) right-trefoil cap gives \(\{15,9\}\) from its two actual rank-one characteristic sublinks, since the trefoil has Arf one. Only the reverse orientation gives \(\{1,7\}\); the true \(A\)-lens contributes zero.

Set \(n=5s\). At the actual old character \(m\mapsto e^{2\pi i j/n}\), the genuine \(B\)-restricted auxiliary meridian exponent is \(l=j(5u)^{-1}\bmod s\) up to inversion. This follows because \(5m\) kills the genuine \(A\)-projection, and sends \(5u\mu_T\) in the real \(B\)-factor to \(\exp(2\pi i j/s)\). The \(A\)-factor has trivial character if \(5\mid j\), and otherwise its APS invariant is one of \(\pm1/5\) in any actual orientation and marking. The true \(B\)-factor has trivial invariant if \(l=0\). Otherwise use [Toffoli Propositions 2.10 and 4.30, Corollary 2.11](https://epub.uni-regensburg.de/52299/1/the-atiyahpatodisinger-rho-invariant-and-signatures-of-links.pdf#page=33) in the auxiliary standard trefoil surgery, including the actual meridian and the sign of \(q\). For \(kq\equiv l\bmod s\) with \(0<k<s\), his lens value is
\[
 \rho_L=-4\sum_{h=1}^{k-1}((hq/s))-2((kq/s)).
\]
The actual opposite invariant is \(\rho_B=\epsilon(-\rho_L-\sigma_T(e^{2\pi i l/s}))\), where the right-trefoil signature is \(-2\) for \(1/6<l/s<5/6\) and zero outside (the endpoints are not in these orders), by [Borodzik–Oleszkiewicz Proposition 1.1](https://arxiv.org/pdf/1002.4500#page=1). Inverting the character preserves the values. For the genuine original \(K\) use [Ruberman–Saveliev Proposition 7.1](https://arxiv.org/pdf/1303.2273#page=14), which works in arbitrary integral homology sphere and uses the raw signature of the Hermitian twisted form, including at a root ([Kirk–Klassen–Ruberman, Theorem 4.3 and the preceding matrix calculation, pp. 386–388](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kirklarub.pdf#page=13)). The genuine connected sum is additive, so
\[
 \sigma_j=1-2j(n-j)/n-\rho_A-\rho_B .
\]
At every nontrivial \(A\)-restriction the single integral choice determines \(\rho_A\) from its two possible values, without an artificial change to the true mark.

By the [actual regular-fibre local-system calculation](poincare-r03-infinite-planar-opposite-regular-fibre-characters-and-mixed-cyclotomic-factors.md), §§1–2, the nullity is one when \(5\nmid j\) and \(s\nmid j\), and zero at all other nontrivial \(n\)-characters here. Indeed \(3\nmid p\) and \(s\in\{2,7\}\), so the \(6\mid p\) additional pure characters never occur. The usual Seifert matrix presentation identifies the actual Hermitian kernel dimension with this specialization for \(t\ne1\). The true mixed roots for \(s=7\) are precisely the primitive order-35 roots in this character set, and for \(s=2\) precisely the order-10 roots. Each of these respective cyclotomic families occurs in \(\Delta_K\) with a common positive multiplicity by integrality.

## 2. Counting multiplicities without assuming a polynomial or sharpness

Write \(r_j=1\) at each mixed position and \(0\) otherwise, and \(\sigma_0=0,r_0=0\) at the initial angle (this means the signature on a small positive angle, where the nonsingular leading form \(i(V^T-V)\) has signature zero). At a mixed position the true left and right limiting signatures have values \(\sigma_j\pm1\), possibly with different signs on either side, because exactly one eigenvalue vanishes. These limits are equal precisely when its root multiplicity is even: the sign of the determinant changes exactly at a zero of odd multiplicity, and the other eigenvalues do not vanish. At a pure position both limits equal \(\sigma_j\). Between consecutive positions the total multiplicity of all intervening roots is at least half the absolute difference of the previous right limit and next left limit. This follows from eigenvalue continuity and the fact that a Hermitian analytic family with nullity \(b\) has determinant zero of order at least \(b\). Here determinant zero order away from 1 agrees with Alexander root multiplicity by the actual Seifert form.

It suffices to minimize over common multiplicities \(e=1,2\) for the respective cyclotomic family. A higher multiplicity has the same limiting sign choices as its parity representative and only increases the lower count. We sum inside the upper half-circle through \(j=\lfloor n/2\rfloor\); the terminal \(-1\) for even \(n\) is a nonroot. Complex conjugation gives at least twice the resulting upper multiplicity as an Alexander breadth lower bound. The following exact rational calculation obtains the signatures and checks both multiplicity parities and their lower counts.
~~~python
from fractions import Fraction as F
def lens(s,q,l):
    if l==0: return F(0)
    k=(l*pow(q,-1,s))%s
    saw=lambda h:F((h*q)%s,s)-F(1,2)
    return -4*sum(saw(h) for h in range(1,k))-2*saw(k)
def sigs(s,q,eps,u):
    n=5*s; S=[]
    for j in range(1,n//2+1):
        l=(j*pow(5*u,-1,s))%s
        t=-2*int(s<6*l<5*s)
        B=eps*(-lens(s,q,l)-t)
        A=(F(0),) if j%5==0 else (F(-1,5),F(1,5))
        w=[1-F(2*j*(n-j),n)-a-B for a in A]
        v,=[v for v in w if v.denominator==1]
        S.append(int(v))
    return S
def minimum(s,S,e):
    D={0:0}
    for j,v in enumerate(S,1):
        mixed=(j%5!=0 and j%s!=0)
        V=(v-1,v+1) if mixed else (v,)
        E={}
        for prev,cnt in D.items():
            for l in V:
                for r in V:
                    if mixed and (l!=r)!=(e%2==1): continue
                    assert (prev-l)%2==0
                    w=cnt+abs(prev-l)//2+(e if mixed else 0)
                    E[r]=min(E.get(r,w),w)
        D=E
    return min(D.values())
for s,q,eps,u,S,M in [
    (7,-1,1,5,[-5,-7,-5,-7,-12,-13,-10,-15,-17,-14,-15,-19,-19,-16,-20,-21,-17],(30,41)),
    (7,-2,1,3,[-1,-5,-7,-9,-10,-9,-10,-11,-15,-16,-17,-17,-15,-16,-16,-19,-19],(17,33)),
    (2,-1,-1,1,[1,-2,-1,-4,-2],(7,7))]:
    assert sigs(s,q,eps,u)==S
    assert tuple(minimum(s,S,e) for e in (1,2))==M
~~~
The genus lower bound is half the Alexander breadth, since a genuine genus-\(g\) Seifert matrix is \(2g\) by \(2g\). Thus \(g(K)\ge30\) for \(p=13\), and \(g(K)\ge7\) for \(p=8\); these are lower bounds only. For \(p=19\) the odd-parity count 17 gives no improvement over the previously known true reducing bound.

## 3. The first mixed arc and a genuine off-circle root

For the two odd cases, Wu's actual surgery convention from the [Casson comparison](poincare-r03-mixed-nonorderable-order-five-opposite-casson-affine-restriction.md), §2, uses only true surgery framing, additivity, and zero original Casson invariant, not the nonorderability there. The actual \(s=7,q=-1,-2,\epsilon=1\) gives \(\lambda(N_B)=\mathfrak{s}(q,7)-2q/7\) equal respectively to \(-1/14,1/2\), by elementary Dedekind sums; the lens term is zero. The true original \(n=35\) formula is \(a_2(K)=\tfrac{35}{2}(\mathfrak{s}(1,35)-\lambda(N_B))\). It gives \(a_2(K)=48,38\), respectively.

The genuine mixed factor is the centred \(\Phi_{35}\), with value one at 1. Putting \(t=e^x\), its expression is \(\sinh(35x/2)\sinh(x/2)/(\sinh(5x/2)\sinh(7x/2))\); its quadratic coefficient is \((35^2+1-5^2-7^2)/24=48\). For any normalized symmetric Laurent polynomial the coefficient of \(x^2\) in \(\Delta(e^x)\) is \(\Delta''(1)/2\) since \(\Delta'(1)=0\); these coefficients add under multiplication of normalized symmetric factors. If all roots are on the unit circle, the real reciprocal polynomial factors, after centering and normalization at 1, into factors \((t+t^{-1}-2\cos\theta)/(2-2\cos\theta)\) for conjugate root pairs. There are no roots at \(t=\pm1\) (normalization and \(\Delta(-1)\equiv1\bmod4\)). Each pair has strictly positive quadratic coefficient \(1/(2-2\cos\theta)\). The mixed factor alone contributes 48, so \(p=19\) cannot have all roots on the circle. For \(p=13\) the first mixed position \(\theta=2\pi/35\) has signature \(-5\) and nullity one by §1–2. Its true left limit is therefore \(-4\) or \(-6\), while the initial signature is zero. There are at least two roots counted with multiplicity strictly before that first mixed position. None comes from \(\Phi_{35}\). Thus if all roots were unit roots the actual coefficient would be strictly larger than 48, also impossible. This excludes no actual left-orderable cap merely on the basis of the root position.
