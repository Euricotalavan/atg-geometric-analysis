# Every actual critical integral hyperbolic lens surgery of order at most five hundred recognizes its simply connected source

**R616 — an exact bounded endpoint, not all lens fillings of these orders.** Let \(Q\) be an actual closed oriented simply connected three-manifold, and let \(K\) be a genuine knot with hyperbolic exterior and minimum Seifert genus \(g\ge2\). If a genuine preferred surgery of integral order \(p=4g-2\le500\) gives a genuine lens space, then \(Q\) is the independently known \(S^3\). There is no claim about orders above \(500\), noncritical slopes of these orders, or existence of a nonstandard example.

Normalize the original oriented pair so its actual slope is \(+p\). The [actual low-order or low-genus lens theorem](poincare-r03-an-actual-lens-surgery-of-order-at-most-eighteen-or-knot-genus-at-most-five-recognizes-its-simply-connected-source.md) already recognizes \(Q\) when \(g\le5\). Its coherent knot Floer and actual cyclic torsion arguments (before the finite specialization) give, throughout the remaining range, genuine symmetric Alexander polynomials \(\Delta(T)\) with alternating nonzero coefficients \(\pm1\), top terms \(T^g-T^{g-1}\), and \(\Delta(1)=1\). The positive support \(E=(g,g-1,\ldots)\) determines all signs, including constant \((-1)^{|E|}\). On the actual cyclic meridional group of order \(p\), the genuine uniform identity reads
\[
 (T^i-1)(T^j-1)\Delta(T)=\epsilon T^u(T-1)^2\quad\bmod T^p-1 ,
\]
where \(i,j\) are actual unit core classes of the two genuine lens tori. Directed sign changes and exchange let \(1\le i\le j<p/2\). The [exact inverse-unit and centered-phase proof, §1](poincare-r03-the-inverse-unit-and-centered-phase-test-recognizes-four-further-actual-lens-orders-over-simply-connected-sources.md) gives \(ij\equiv\epsilon\pmod p\) and \(2u\equiv i+j-2\pmod p\). The entire argument uses all actual cyclic characters. Both centers are retained below. The two-step integral prefix inversion followed by augmentation one gives the unique vector for each specified signed phase; no reduction to merely primitive roots or unspecified independent phases is used.

## 1. Exact actual critical support replay

The standalone integer replay below checks all \(121\) possible orders \(18,22,\ldots,498\), with order \(18\) retained as a control. There are \(3270\) unordered inverse-unit pairs and \(6540\) distinct signed centered tests. Exactly the following **two** coherent supports of true critical genus survive, before any Casson check:
\[
\begin{array}{c|c|c|c}
 p&g&E&(i,j,u,\epsilon)\\ \hline
 18&5&(5,4,2,1)&(5,7,5,-1)\\
 22&6&(6,5,3,2)&(3,7,15,-1).
\end{array}
\]
Since \(2g<p\), there is no collision between opposite exponents at the true top degree. The reconstruction is of the actual Laurent polynomial, not just a shorter residue representative. The code also independently checks the actual original convolution on each retained row. This replay can be run as ordinary Python, with no external data or dependencies.

~~~python
orders = pairs = centers = 0
hits = []
def pref(p, i, f):
    assert sum(f) == 0
    v = [0]*p
    q = 0
    for t in range(1,p):
        qn = (t*i) % p
        v[qn] = v[q] - f[qn]
        q = qn
    assert all(v[(k-i)%p]-v[k] == f[k] for k in range(p))
    return v

from math import gcd
for p in range(18,501,4):
    orders += 1
    g = (p+2)//4
    f = [1,-2,1] + [0]*(p-3)
    for i in range(1,p//2):
        if gcd(i,p)!=1: continue
        a = pow(i,-1,p)
        j = min(a,p-a)
        if j<i: continue
        pairs += 1
        eps = 1 if j==a else -1
        v = pref(p,i,f)
        assert sum(v)%p == 0
        y = [b-sum(v)//p for b in v]
        w = pref(p,j,y)
        c = 1-eps*sum(w)
        assert c%p == 0
        B0 = [eps*b+c//p for b in w]
        us = (i+j-2)//2
        for u in (us,us+p//2):
            centers += 1
            B = [B0[(k-u)%p] for k in range(p)]
            assert sum(B)==1 and all(B[k]==B[-k%p] for k in range(p))
            if any(B[k] for k in range(g+1,p-g)): continue
            E = tuple(k for k in range(g,0,-1) if B[k])
            if len(E)<2 or E[:2]!=(g,g-1): continue
            if B[0] != (-1)**len(E): continue
            if any(B[k] != (-1)**l for l,k in enumerate(E)): continue
            assert all(B[k]-B[(k-i)%p]-B[(k-j)%p]+B[(k-i-j)%p]
                       ==eps*f[(k-u)%p] for k in range(p))
            hits.append((p,g,E,i,j,u,eps))
assert (orders,pairs,centers)==(121,3270,6540)
assert hits==[(18,5,(5,4,2,1),5,7,5,-1),(22,6,(6,5,3,2),3,7,15,-1)]
print(orders,pairs,centers,hits)
~~~

## 2. Why the last actual order cannot occur

At \(p=18\) the existing genus-five recognition theorem already supplies the independently known \(S^3\) (its critical dynamical row is the carried pretzel exterior). At \(p=22\) the only remaining critical candidate is
\[
 \Delta(T)=1+(T^6+T^{-6})-(T^5+T^{-5})+(T^3+T^{-3})-(T^2+T^{-2}).
\]
For \(x>1\) write \(U_j=x^j+x^{-j}\), strictly increasing in \(j\ge1\). The exact evaluation is
\[
                       \Delta(-x)=1+(U_6-U_3)+(U_5-U_2)>0 .
\]
But at \(p=4g-2\) the [actual critical boundary-prong theorem, §3](poincare-r03-an-actual-strict-integral-hyperbolic-lens-surgery-has-a-single-marked-boundary-prong-orbit-and-an-exact-interior-singularity-register.md) forces a negative real Alexander root of magnitude \(>1\): there are no interior singularities, the sole boundary \(p\)-prong has even order, and the actual stable oriented class is reversed by the adjacent-prong return. This contradicts the above strict sign. Neither a Casson cancellation nor an inference about knot type from the polynomial is used. Thus there is no remaining nonstandard simply connected source in the stated **critical** band. \(\square\)
