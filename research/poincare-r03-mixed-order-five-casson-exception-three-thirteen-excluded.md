# The actual mixed nonorderable Casson exception at cone 313 is impossible

In the hypotheses of the [actual mixed Casson restriction](poincare-r03-mixed-nonorderable-order-five-opposite-casson-affine-restriction.md), §§1–2, the exceptional pair \((p,s)=(313,77)\) is impossible. The two infinite affine numerical families are not touched here.

## 1. The actual oriented slope already obstructs the exception

The real old knot gives actual positive \(385\)-surgery on the original integral homology sphere, and the exceptional row of the Casson restriction gives the **positive** \(77/65\) surgery on the standard right trefoil as the actual oriented \(N_B\). If \(m\) and \(\mu_T\) are these true meridians, their surgery linking squares in one common convention are respectively \(\pm1/385\) and \(\pm65/77\), with the **same** convention sign: the inverse-surgery presentation for the torsion linking form on a positive \(a/b\) slope has meridian square \(b/a\) up to that global sign. For a one-knot filling, subtract \(b\) copies of a true longitude surface from a filling meridian disk of boundary \(a m+b\lambda\), with matching boundary collars. The resulting chain has boundary \(a m\); a true meridian pushed into the filling solid torus misses the longitude surfaces and has signed winding \(b\) up to the same collar convention, by the determinant with the attaching slope. This computes the square. The original \(H_1=0\) is sufficient.

The actual connected sum is orthogonal for linking. The element \([5m]\) kills the \(A\)-coordinate, and the old \(m\) projects to \(u[\mu_T]\) with \(u\) a unit modulo 77, since \([m]\) generates the true cyclic sum. Comparing squares of \(5[m]\) gives \(5\cdot65u^2\equiv1\bmod77\). But this says \(u^2\equiv-9\bmod77\), hence \(u^2\equiv5\bmod7\), impossible. The common sign and the actual positive trefoil-surgery orientation are essential; an unoriented opposite cap would not give this proof.

## 2. An independent correction-term check, allowing either cap orientation

The original signed Euler transfer used in the [actual Elkies theorem](poincare-r03-elkies-obstruction-to-definitely-fillable-reducing-l-spaces.md), §§1–2, gives \(d(N,i)=d(L(385,1),i)-2T_i(K)\), where \(T_i=\sum_{j>i}(j-i)[t^j]\Delta_K\) for \(0\le i\le192\). It applies to the actual positive reducing surgery here (the genuine \(N_B\) is a nonorderable Seifert L-space and the original simply connected integral homology sphere has zero Casson invariant, as in the cited transfer). In the genuine phase-19 mixed fold the lens word is the indicator of \(0,2,3\bmod5\) at \(s=77\). Reattaching the actual removed exponents \(193,192\) and using the true step-45 recurrence for \(B(T^3)\) gives \(T_{14}=43\). Thus the original has a correction value \(-5376/1540\).

Independently the actual right-trefoil staircase [Hedden–Levine §3.1 and Figure 3(a)](https://ems.press/content/serial-article-files/47318?nt=1#page=33) has \(V_0=1,V_{j\ge1}=0\); this also follows directly by reading the two cycle generators at \((0,1),(1,0)\). [Ni–Wu Proposition 1.6 and Remark 2.10](https://arxiv.org/pdf/1009.4720#page=3) therefore give \(d(S^3_{77/65}(T_{2,3}),i)=d(L(77,65),i)-2\mathbf1_{\{i<65\}}\). The second \(V\) index \(\lfloor(77+65-1-i)/65\rfloor\) is positive for every \(0\le i<77\). In the positive-lens surgery normalization the [Ozsváth–Szabó Proposition 4.8](https://arxiv.org/pdf/math/0110170#page=25) recursion is
\[
 d(L(a,b),i)=-\tfrac14+(2i+1-a-b)^2/(4ab)-d(L(b,a\bmod b),i\bmod b),
 \qquad d(S^3)=0 .
\]
The following computes the indicated entries and extrema in exact rational arithmetic:
~~~python
from fractions import Fraction as F
s=77
U=[0]*s
for h in (0,2,4):
    U[(19+h)%s]+=1
    U[(22+h)%s]-=1
B=[0]*s
for k in range(1,s):
    j=45*k%s
    B[j]=B[(j-45)%s]+U[j]
assert B[0]-B[-45%s]==U[0]
lo=min(B)
B=[x-lo for x in B]
def coeff(j):
    if j==193: return 1
    if j==192: return -1
    return int(j%5 in (0,2,3))+B[3*j%s]-1
T=sum((j-14)*coeff(j) for j in range(15,194))
assert T==43
def lens(a,b,i):
    if b==0: return F(0)
    return -F(1,4)+F((2*i+1-a-b)**2,4*a*b)-lens(b,a%b,i%b)
assert 1540*(lens(385,1,14)-2*T)==-5376
D=[308*(lens(77,65,i)-2*int(i<65)) for i in range(77)]
assert min(D)==-944 and max(D)==-280
~~~
The actual \(L(5,2)\) cap has minimum correction value \(-2/5\) in either orientation. Additivity therefore bounds the minimum of the true sum by \((-5\cdot944-616)/1540=-5336/1540\) in the positive trefoil orientation. If this trefoil orientation were reversed, the bound would be \((5\cdot280-616)/1540\), which is larger still. Both contradict the actual value \(-5376/1540\), without needing a cap-to-original label correspondence or the oriented linking test in §1.
