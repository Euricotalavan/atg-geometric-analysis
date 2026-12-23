# Long denominator chains reduce to a finite marked residue lattice

Keep the actual simply connected least-genus-three connected four-cuff order-five planar chart with true \(N_A=L(5,2)\), old positive reducing slope \(5s\), and infinite left-orderable opposite. Use its actual right-trefoil model \(N_B=\epsilon S^3_{s/q}(T_{2,3})\) and actual absolute circuit amplitude \(a\in\{1,3,5\}\). By the [all-parity signed-square theorem](poincare-r03-even-planar-opposite-exact-signed-square-excludes-cones-34-46-50.md), §1, \(5a^2\epsilon q=1\bmod s\), \(s\equiv2,3\bmod5\), and \(s\) is relatively prime to \(5a^2\). This note applies to the three signs **other than \(\epsilon=+1,\ q>0\)**. For those signs the [actual reduced denominator lattice](poincare-r03-left-orderable-opposite-fixed-order-amplitude-lattice-and-spin-corridor.md), §1, must exist with primitive complement of norm \(5s\).

Set \(A=5a^2\). For \(b\in[1,A-1]\) with \(b\equiv s^{-1}\bmod A\), let \(C=(c_1,\ldots,c_\ell)=\operatorname{cf}(A,b)\) be the negative continued fraction, and let \(A'\) be the unique residue \(s\bmod A\) in \([1,A-1]\). Write \(s=A'+tA\). Variable \(s\) is allowed, not just the nine fixed pairs. For
\[
                           t\ \ge\ \max(5,\,3+\max_i c_i)
\tag{1}
\]
the genuine lattice condition rejects six of twelve residues for \(a=3\), and twenty-eight of fifty residues for \(a=5\). The two \(a=1\) residues pass this lattice test. Passing is not existence of a marked chart. The omitted orientation, small \(t\), and other geometric or Floer obstructions are not decided here.

## 1. True long root tail and the finite-rank converse

For a finite weight list \(C\), \(P(C)\) denotes the positive linear-chain lattice; one can use adjacent products \(-1\) instead of \(+1\) by negating alternate vectors. Let
\[
       M(c)=\begin{pmatrix}c&-1\\1&0\end{pmatrix}.
\]
The continued-fraction product \(M(c_1)\cdots M(c_\ell)=\bigl(\begin{smallmatrix}A&-A'\\ b&-b'\end{smallmatrix}\bigr)\), where \(A'\) is the determinant of the prefix chain of length \(\ell-1\). Indeed \(0<A'<A\), and its determinant-one condition is \(b A'-A b'=1\), so this is exactly the residue \(A'\) above. The required reduced denominator \(k\in[1,s-1]\) is \(-(5a^2)^{-1}\bmod s\), equivalently \(k=(bs-1)/A=b'+tb\). For \(t\ge1\),
\[
                 \operatorname{cf}(s,k)
                   =(c_1,\ldots,c_{\ell-1},\,c_\ell+1,\,
                          \underbrace{2,\ldots,2}_{t-1}) .
\tag{2}
\]
The matrix proof is exact: \(M(c_\ell)^{-1}M(c_\ell+1)=\bigl(\begin{smallmatrix}1&0\\-1&1\end{smallmatrix}\bigr)\) sends the first column \((t,t-1)\) of \(M(2)^{t-1}\) to \((t,-1)\); the initial product sends this to \((s,k)\). All chain entries are at least 2. Here \(\ell\ge2\) because \(b\bmod5\in\{2,3\}\), so \(b\ne1\).

In a true standard ambient lattice for the required embedding of \(P(2,3)\oplus P(\operatorname{cf}(s,k))\), place the actual order-five cap vectors in the standard form \((1,1,0,0,\ldots)\), \((1,0,1,1,\ldots)\) with product \(+1\). The argument in [the initial lattice proof](poincare-r03-left-orderable-opposite-negative-trace-primitive-lattice-and-five-row-exclusions.md), §2, exhausts their forms by signed permutations. Each vector orthogonal to them has coordinates
\[
         (x,-x,y,-x-y,z),\qquad\|v\|^2
                 =3x^2+2xy+2y^2+\|z\|^2 .
\]
A norm-two vector in this complement is either \(\pm(0,0,1,-1,0,\ldots)\) or an ordinary two-coordinate root on extra \(z\) coordinates. In fact \(x\ne0\) gives square at least \(5x^2/2>2\) by completing \(2(y+x/2)^2\); with \(x=0\) the alternatives are immediate. The exceptional root is orthogonal to all the ordinary roots and has product \(\pm2\) with itself. No member of the connected adjacent-\(2\) tail of length at least four can be this exceptional root.

An ordinary norm-two \(A_j\) chain of length \(j\ge4\) supported in standard integer axes necessarily uses \(j+1\) distinct axes in consecutive coordinate differences. To verify this, first orient the chain so adjacent products are \(-1\); align the first two by signed permutations to \(e_1-e_2,e_2-e_3\). The third vector is either \(e_3-e_4\) after a free sign and permutation, or \(-e_1-e_2\): orthogonality to the first forces its first two coordinates equal, and the second product is \(-1\). In the latter case the fourth vector, orthogonal to the first two, has its first three coordinates equal, hence all zero by square two. It could not have product \(-1\) with the third. In the former case use induction: the next vector orthogonal to the earlier consecutive differences has equal coordinates on their initial interval, which must be zero as soon as its length is at least three. The adjacent product therefore forces the next endpoint coordinate to be \(1\), and the other nonzero coordinate must be fresh. This proves the statement, allowing the original adjacency signs by alternating signs afterwards.

The tail in (2) thus occupies \(t\) real axes wholly outside the first four. The initial \(\ell-1\) B rows are orthogonal to the tail, so their coordinates are constant on those \(t\) axes. By (1) their norms are smaller than \(t\), hence the constant is zero. The last prefix row (norm \(c_\ell+1\)) pairs with just the first tail root. Its coordinates therefore consist of \(t-1\) equal integers and a first coordinate differing by \(1\) up to sign. Because \(t-1>c_\ell+1\), the repeated entry is zero. Erasing the \(t\) tail axes reduces that norm by exactly one and preserves every other prefix product. The resulting full-rank lattice inclusion is
\[
      S_0=P(2,3)\oplus P(C) \ \subset \ U=\mathbb Z^{\ell+2}.
\tag{3}
\]
Conversely any full-rank inclusion (3) extends to the prescribed long chain by adjoining \(t\) fresh axes, adding \(e_1\) to the last B row, and using the \(t-1\) consecutive differences on those axes with the required signs.

Let \(w\in U\otimes\mathbb Q\) be the dual to the last B prefix row: pair 1 with it, pair 0 with every other prefix row including both A rows. Its square is \(A'/A\) by the diagonal inverse entry (the cofactor is the prefix-chain determinant). In the added \(t\) axes the orthogonal complement is the line of \((w,-\mathbf1_t)\), after possibly negating all those coordinate axes. Its genuine primitive integer generator is \(d(w,-\mathbf1_t)\), where \(d\) is the least positive integer such that \(dw\in U\); a common divisor of its coordinates would contradict minimality. Its norm is \(d^2(A'/A+t)=d^2s/A\). Thus the true \(5s\) norm condition holds precisely when \(d=5a\). At that value the full long-chain embedding is automatically primitive: its determinant is \(5s\), and its saturation as the whole orthogonal lattice to this primitive vector in a unimodular lattice has the same determinant \(5s\). Equality of determinants forces index one. Conversely primitivity with the genuine trace complement demands the same \(d=5a\). This proves equivalence for the prescribed **lattice condition**, not for the actual existence of a manifold or surgery.

## 2. The unique finite overlattice and its exact enumeration

Use the \(-1\) adjacency convention in (3) for calculating. The last duals for the A and B chains generate their discriminant groups \(C_5\) and \(C_A\): the first coordinate of a last dual is \(1/\det\), by the chain inverse or the prefix recurrence below. Their squares are \(2/5\) and \(A'/A\). Put \(D=5a\). The full-rank integral unimodular lattice \(U\) in (3) gives an isotropic subgroup \(H=U/S_0\) of order \(D\) in the discriminant **bilinear** form \(C_5\oplus C_A\). Conversely the inverse image of any such subgroup in \(S_0^*\) is integral unimodular. Indeed integrality is precisely vanishing mod \(\mathbb Z\) of each pair of coset classes; the index is \(D\) and \(\det S_0=5A=D^2\), which gives determinant one. There is no even-lattice quadratic test being assumed.

The order of \((0,1)\), the class of \(w\), modulo \(H\) is the order \(d\) of \(w\bmod U\). Requiring \(d=D\) is equivalent to \(H\cap C_A\) being the unique subgroup of order \(a\), generated by \((0,D)\). Thus \(H\) projects onto all of \(C_5\). Choose an element \((1,j)\) in \(H\). Its bilinear orthogonality with \((0,D)\) gives \(A'j/a\in\mathbb Z\), hence \(a\mid j\). Up to adding \((0,D)\) write \(j=a z\), \(z\bmod5\). Its self-pair reduces to \((2+A'z^2)/5\), so \(z=\pm2\) for \(A'\equiv2\bmod5\), and \(z=\pm1\) for \(A'\equiv3\bmod5\). The simultaneous sign on one chain identifies these two candidates. In each case \((1,a z)\) has order \(D\) (since \(a\) is odd and \(z=1\) or 2), so it generates the entire required \(H\). Its zero self-pair makes the cyclic subgroup isotropic, and its intersection and dual order are exactly as prescribed. Hence there is just one candidate \(U\) up to isometry. Test whether it is standard: two genuinely different unoriented integral norm-one vectors are orthogonal by Cauchy–Schwarz and integrality, so a rank-\(r\) integral positive lattice is standard if and only if its exact signed norm-one count is \(2r\).

Here is a complete reproducible enumeration. In a chain \(L=(L_i)\) with adjacency \(-1\), the vector of last dual numerator coordinates is the list of prefix determinants before each vertex, since its product with the chain matrix has all entries zero except the last, which is the total determinant. In each of the \(D\) distinct cosets the scaled chain coordinates \(Dv\) consequently have the residues in \(\operatorname{shift}\). Their exact squared norms times \(D^2\) decompose into successive difference squares and nonnegative vertex terms: \(u_1^2+u_\ell^2+\sum(u_i-u_{i+1})^2+\sum(L_i-2)u_i^2\). Each successive coordinate is therefore in the interval of radius \(\lfloor\sqrt{D^2-\text{cost}}\rfloor\) around the previous one; this enumerates them all with no heuristic cutoff. Count pairs of the two coset components whose scaled squares add to \(D^2\).
~~~python
from math import gcd, isqrt

def cf(A,b):
    C=[]
    while b:
        v=(A+b-1)//b
        C.append(v)
        A,b=b,v*b-A
    return C

def prefix(C):
    p,q=1,0
    R=[]
    for c in C:
        R.append(p)
        p,q=c*p-q,p
    return R,p

def shift(C,j,D):
    R,det=prefix(C)
    assert j*D%det==0
    return [((j*D//det)*r)%D for r in R]

def norms(C, residue, D):
    counts={}
    M=D*D
    def visit(i, previous, cost):
        if i==len(C):
            counts[cost]=counts.get(cost,0)+1
            return
        radius=isqrt(M-cost)
        lo,hi=previous-radius,previous+radius
        first=lo+(residue[i]-lo)%D
        for x in range(first,hi+1,D):
            new=cost+(x-previous)**2+(C[i]-2+int(i==len(C)-1))*x*x
            if new<=M:
                visit(i+1,x,new)
    visit(0,0,0)
    return counts

out={}
for a in (1,3,5):
    A,D=5*a*a,5*a
    ok=[]
    for b in range(1,A):
        if gcd(A,b)!=1 or b%5 not in (2,3): continue
        C=cf(A,b)
        R,det=prefix(C)
        assert det==A and R[-1]*b%A==1
        z=2 if R[-1]%5==2 else 1
        assert (2+R[-1]*z*z)%5==0
        total=0
        for j in range(D):
            N=norms([2,3],shift([2,3],j,D),D)
            B=norms(C,shift(C,j*a*z,D),D)
            total+=sum(v*B.get(D*D-m,0) for m,v in N.items())
        assert total<=2*(len(C)+2)
        if total==2*(len(C)+2):
            ok.append(b)
    out[a]=ok
assert out=={
    1:[2,3],
    3:[2,7,8,13,17,23],
    5:[2,3,7,8,12,13,18,23,27,28,32,33,42,43,47,63,67,72,73,77,87,88]}
~~~
This decides the eventual reduced trace-lattice test at each allowed residue \(b=s^{-1}\bmod(5a^2)\). It applies only under (1) and the stated three true orientations. In particular a cap of positive right-trefoil slope cannot be rejected using this computation.
