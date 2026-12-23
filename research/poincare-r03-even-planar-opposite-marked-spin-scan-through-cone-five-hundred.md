# An exact finite marked spin scan in the even order-five planar chart

Keep the actual connected four-cuff planar rank-three chart in the original simply connected least-genus-three manifold, with selected \(N_A=L(5,2)\) and true infinite opposite \(N_B\) of cone type \((2,3,p)\), \(p\) even. In addition to orders already excluded by the [actual signed-square tests](poincare-r03-even-planar-opposite-exact-signed-square-excludes-cones-34-46-50.md), the following even cone orders fail the two spin invariant tests:
\[
                     p=98,130,146,190,194,254,302,398,418,466.
\]
This finite calculation is restricted to \(p\le500\). It records all heads with a nonempty arithmetic candidate list before the spin test and no remaining candidate after that test; it does not classify or realize any surviving head, nor extrapolate to unbounded \(p\).

## 1. The two genuine spin values from an auxiliary rational meridian chain

Use the actual oriented transport \(N_B=\epsilon S^3_{s/q}(T_{2,3})\), \(s>0\), with true \(q=(s\pm p)/6\) and orientation sign \(\epsilon\) relative to the original positive filling. This is the already verified [genuine marked trefoil transport](poincare-r03-actual-left-orderable-opposite-marked-trefoil-linking-orientation.md). The slope is primitive, \(s\) is even, and \(q\) is odd and nonzero. The [actual relative Rokhlin calculation](poincare-r03-even-cone-planar-opposite-spin-rohlin-obstructions.md), §1, says that the unordered pair required on the actual \(N_B\) is
\[
                           \{1,1-5s\}\quad\bmod16.
\]
In particular it already incorporates the actual old determinant 15 (hence old Arf zero), original Casson mod two, and the zero contribution of the true \(L(5,2)\).

Write \(s/|q|=[a_1,\ldots,a_\ell]^-\), the continued fraction with successive subtractions of reciprocals made by rounding up, so \(a_1\ge1\) and \(a_i\ge2\) for \(i>1\). Use the standard **actual** iterated-meridian surgery construction [Freed–Gompf, *Computer Calculation of Witten’s 3-Manifold Invariant*, printed pp. 89–90, Figs. 2–3 and equation (2.2)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/freedgompf.pdf#page=11): the first component is the positive trefoil, with successive actual small meridian unknots, and framing \(\operatorname{sign}(q)a_i\) at each component. Removing its actual terminal meridian uses ordinary slope substitution, successively from the end, to recover \(s/q\) on the original trefoil with its true meridian/longitude. The symmetric trace matrix \(Q\) has these diagonal entries and adjacent off-diagonal entries \(\pm1\) (orient the physical meridians to choose the signs). Completing squares from the end shows that its signature is \(\operatorname{sign}(q)\ell\): the successive diagonal pivots are the positive continued-fraction tails multiplied by \(\operatorname{sign}(q)\).

By [Kirby–Melvin, pp. 214–215](https://arxiv.org/pdf/math/0410358#page=2), the genuine characteristic sublinks correspond to the binary solutions \(Qx=\operatorname{diag}(Q)\bmod2\). This equation is solvable because \(\operatorname{diag}(Q)\) pairs to zero with every vector \(v\) in the mod-two kernel (the pairing equals \(v^{\mathsf T}Qv\)). The kernel has dimension one: the determinant has even absolute value \(s\), and a kernel vector is determined by its first coordinate via the adjacent row recurrence. So both first values \(x_1=0,1\) occur and there are exactly two solutions. In the actual chain
\[
                x_{j-1}+a_jx_j+x_{j+1}=a_j\pmod2,\qquad x_0=x_{\ell+1}=0.
\]
At a selected component \(x_j=1\), its two neighboring bits must be equal. Consequently two adjacent selected components would propagate to a selected end with unequal neighbors, impossible. The selected sublink is therefore a split union of unknots and, if selected, the genuine original trefoil. To realize the split assertion, each new small meridian in the physical iterated chain bounds a disk across a short predecessor arc, disjoint from all older components apart from that predecessor. Choose the next arc off the interiors of all earlier disks; the new very small meridian ball then misses those earlier disks except the immediately preceding disk. This realizes each selected unknot disk disjoint from the other selected components and disks, since no predecessor-successor pair is selected. A small ball neighborhood of each selected unknot disk exhibits the split unknots off the trefoil. Thus the Arf invariant of this actual proper sublink is \(x_1\) (the trefoil Arf is one). Its actual signed square is \(\operatorname{sign}(q)\sum_j a_j x_j\), because the selected components have no mutual links. The framed-link Rokhlin formula, followed by the actual sign \(\epsilon\), gives the two required computable values
\[
              \epsilon\left[\operatorname{sign}(q)
                    \left(\ell-\sum_j a_j x_j\right)+8x_1\right]\quad\bmod16 .
\tag{*}
\]
Both signs of the surgery and any first weight \(1\) are allowed; no negative-plumbing hypothesis is forced on the actual oriented cap.

## 2. Finite exact arithmetic and complete output of this test

For each \(8\le p\le500\) even, first discard \(3\mid p\) by the [true multiple-of-three exclusion](poincare-r03-infinite-order-five-opposite-cone-orders-divisible-three-excluded.md). Enumerate the actual [normalized window](poincare-r03-order-five-infinite-planar-opposite-is-left-orderable-and-normalized-window.md), with \(s=|6\beta-p|>0\), \(s\equiv\pm2\bmod5\), and \(\gcd(p,\beta)=1\). At most one of the two denominators is integral since \(3\nmid p\); use the actual sign relation \(5a^2\epsilon q=1\bmod s\) from the signed-square theorem, with \(a\in\{1,3,5\}\). Including all these \(a\)'s, even when some actual disk charts independently fail, only enlarges the candidate lists. The following reproducible finite calculation tests (*). The overall branch has \(p\ge8\) here because \(p\ge6\) and \(3\nmid p\).

~~~python
from math import gcd

def circle_spin(s,q):
    assert s>0 and s%2==0 and q and gcd(s,q)==1
    u,v=s,abs(q)
    c=[]
    while v:
        z=(u+v-1)//v
        c.append(z)
        u,v=v,z*v-u
    assert c[0]>=1 and all(z>=2 for z in c[1:])
    spin=[]
    for first in (0,1):
        x=[first]
        for j in range(len(c)-1):
            x.append((c[j]*(1-x[j])-(x[j-1] if j else 0))%2)
        for j in range(len(c)):
            assert ((x[j-1] if j else 0)+c[j]*x[j]+
                    (x[j+1] if j+1<len(c) else 0)-c[j])%2==0
        assert not any(y*z for y,z in zip(x,x[1:]))
        spin.append(((1 if q>0 else -1)*
                      (len(c)-sum(y*z for y,z in zip(c,x)))+8*first)%16)
    return c,spin

empty_after_spin={}
for p in range(8,501,2):
    if p%3==0:
        continue
    rows=[]
    for beta in range(1,(p-1)//5+1):
        s=abs(6*beta-p)
        if gcd(p,beta)!=1 or s%5 not in (2,3):
            continue
        qs=[j//6 for j in (s-p,s+p) if j%6==0]
        assert len(qs)==1
        q=qs[0]
        actual_spin=sorted([1,(1-5*s)%16])
        for a in (1,3,5):
            for eps in (-1,1):
                if (5*a*a*eps*q-1)%s:
                    continue
                c,spin=circle_spin(s,q)
                found=sorted((eps*y)%16 for y in spin)
                rows.append((beta,s,a,eps,q,c,found,actual_spin))
    if rows and all(row[-2]!=row[-1] for row in rows):
        empty_after_spin[p]=rows
assert list(empty_after_spin)==[98,130,146,190,194,254,302,398,418,466]
~~~

For these heads all spin-tested rows \((s,a,\epsilon,q;\ \text{computed}\ ;\ \text{required})\) are
\[
\begin{array}{r|r r r r|c|c}
p&s&a&\epsilon&q&\text{computed}&\text{required}\\\hline
98&32&5&+&-11&9,9&1,1\\
130&28&1&-&-17&9,13&1,5\\
146&32&1&+&-19&9,9&1,1\\
190&32&3&+&37&9,9&1,1\\
194&32&3&+&-27&9,9&1,1\\
254&68&5&+&-31&5,9&1,13\\
254&32&3&-&-37&9,9&1,1\\
302&32&1&-&-45&9,9&1,1\\
398&28&5&-&71&9,13&1,5\\
418&148&5&-&-45&5,9&1,13\\
418&32&5&-&75&9,9&1,1\\
466&28&1&-&-73&9,13&1,5\\
466&32&1&-&83&9,9&1,1 .
\end{array}
\]
Thus the tests eliminate every actual normalized candidate in each listed head within this finite range. This does not assert that the other heads pass every obstruction or that any corresponding original manifold exists.

## 3. Exact periodicity at a fixed signed row

Keep the physical coefficient \(s>0\) even fixed, the actual absolute circuit coefficient \(a\), and the two signs \(\epsilon\) and \(\chi\) fixed, with \(q=(s+\chi p)/6\). At the level of the genuine necessary tests of §§1–2, whenever \(p>5s\) the operation \(p\mapsto p+6s\) preserves the normalized arithmetic row and shifts both computed oriented spin values by \(8\bmod16\). Thus the tests for this fixed signed row are periodic under \(p\mapsto p+12s\). If \(s\not\equiv8\bmod16\), a row cannot satisfy the spin test at both adjacent heads \(p,p+6s\). This is a statement about the tests on a specified row, not a claim that other cone-divisor or actual geometry tests are periodic, and not a whole-cone exclusion with varying \(s\).

Proof of the spin shift: put \(r=|q|\), with actual expansion \(s/r=[a_1,\ldots,a_\ell]^-\) used in §1. The identity
\[
       \frac{s}{r+s}=1-\frac{1}{1+s/r}
                    =[1,a_1+1,a_2,\ldots,a_\ell]^-
\]
gives the genuine next same-sign rational surgery chain, with all the same framing conventions. For an actual characteristic sublink vector \(x=(x_1,\ldots,x_\ell)\) of the old chain, put
\[
                         y=(1-x_1,x_1,x_2,\ldots,x_\ell).
\]
This is the new characteristic vector: its first equation is \(y_1+y_2=1\), and its second is the old first equation plus \(1\), putting \(x_2=0\) if the old chain had length one. All remaining equations are the identical old equations at shifted indices, with the same terminal zero. This gives a bijection of the two solutions. The new selected diagonal weight is
\[
       (1-x_1)+(a_1+1)x_1+\sum_{i\ge2} a_i x_i=1+\sum_i a_i x_i.
\]
Since the chain length also increases by one, its signed contribution in (*) is unchanged. The new first component bit \(1-x_1\) changes the Arf contribution by \(8\bmod16\). Multiplying by the real orientation sign \(\epsilon\) leaves that shift equal to \(8\bmod16\).

To check the normalized row under \(p\mapsto p+6s\), the sign \(\chi\) is fixed by the genuine integrality (only one sign is integral because \(3\nmid p\)); \(q\mapsto q+\chi s\) fixes its sign and increases \(|q|\) by \(s\) since \(p>s\). In the actual normalized window the unique possible \(\beta\) is \((p+\chi s)/6\) if this is integral with this sign, or equivalently \(\beta=|q|\): indeed for \(\chi=+1\), both \(\beta=(p+s)/6=q\), while for \(\chi=-1\), \(\beta=(p-s)/6=-q\). The other normalized sign fails integrality. The inequality \(5\beta<p\) and positivity hold for \(p>5s\); they persist. The relation \(p=6\beta-\chi s\) gives \(\gcd(p,\beta)=\gcd(s,\beta)\), unchanged when \(\beta\mapsto\beta+s\). The signed linking equation is unchanged since \(q\bmod s\) is fixed. The target unordered pair \(\{1,1-5s\}\) is unchanged and is invariant under simultaneous translation by eight precisely if \(5s\equiv8\bmod16\), equivalently \(s\equiv8\bmod16\). This proves the assertions.
