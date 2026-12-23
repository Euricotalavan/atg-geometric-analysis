# A genuine coherent agreeing-sector obstruction for cone multiples of ten

In the actual selected-order-five planar coherent three-hit chart, retain the two actual agreeing sector directions in the original meridian. Let \(p\) be the true opposite cone order and \(s=|H_1(N_B)|\) the actual opposite homology order. If \(10\mid p\) and \(8\mid s\), the formal marked meridian quotient has a nontrivial finite projective image. Thus this supplied actual chart cannot occur with an original simply connected filling under both divisibility conditions. There is no assertion for opposite sector directions, mixed disks, or other charts.

## 1. Literal finite matrices

Use \(k=\mathbb F_{11}[w]/(w^2+6w+1)\), a field since the discriminant is the nonsquare \(10\bmod11\). Write \(f=6+2w\). The following are the actual matrices, with entries in \(k\):
\[
 A=\begin{pmatrix}1&8&1\\3&3&0\\8&1&0\end{pmatrix},\quad
 X=\begin{pmatrix}1&0&1+5w\\0&0&10+5w\\0&w&0\end{pmatrix},\quad
 Y=\begin{pmatrix}1&10+7w&0\\0&8&2+8w\\0&3+4w&9+2w\end{pmatrix},\quad
 F=\begin{pmatrix}1&6+4w&1+5w\\0&f&0\\0&0&f\end{pmatrix}.
\]
Their exact identities are
\[
        A^5=I,\qquad X^2=F=Y^3,\qquad F^4=I,\quad F^2\ne I,\qquad
        AXA^2=wY,\qquad (XY)^{10}=F^{-1}.
\]
In particular \(F\) commutes with both \(X,Y\), and \(A\) is not scalar. Here is a complete small replay. Integers encode the coefficients \((a,b)\) as \(a+11b\); ring reduction uses \(w^2=5w-1\).
```python
q = 11
def e(a,b=0): return a%q + q*(b%q)
def add(x,y): return e(x%q+y%q,x//q+y//q)
def mul(x,y):
    a,b,c,d=x%q,x//q,y%q,y//q
    return e(a*c-b*d,a*d+b*c+5*b*d)
def mat(a,b):
    out=[]
    for i in range(3):
        for j in range(3):
            c=0
            for l in range(3): c=add(c,mul(a[3*i+l],b[3*l+j]))
            out.append(c)
    return out
I=[1,0,0,0,1,0,0,0,1]
def power(a,n):
    r=I
    while n:
        if n%2: r=mat(r,a)
        a=mat(a,a)
        n//=2
    return r
w,f=e(0,1),e(6,2)
A=[1,8,1,3,3,0,8,1,0]
X=[1,0,e(1,5),0,0,e(10,5),0,w,0]
Y=[1,e(10,7),0,0,8,e(2,8),0,e(3,4),e(9,2)]
F=[1,e(6,4),e(1,5),0,f,0,0,0,f]
assert power(A,5)==I and A[2]!=0
assert power(X,2)==F==power(Y,3)
assert power(F,4)==I and power(F,2)!=I
assert mat(mat(A,X),power(A,2))==[mul(w,y) for y in Y]
assert power(mat(X,Y),10)==power(F,3)
```

## 2. Actual cap powers and both old signs

In the original simply connected chart \(3\nmid p\) by the [actual coherent three-divisor exclusion](poincare-r03-infinite-order-five-coherent-three-hit-excludes-cone-multiple-of-three.md), §§1–2, so the hypotheses of the physical presentation used here hold. The matrix certificate itself only needs the displayed formal relations.
Use the [physical coherent full presentation](poincare-r03-three-hit-actual-full-seifert-cap-presentations-in-sector-generators.md):
\[
       \gamma^2=f_{\rm geom}=\eta^{-3},\qquad
       (\gamma\eta)^p=f_{\rm geom}^{\kappa},\qquad
       |6\kappa-p|=s,
\]
with its genuine central \(f_{\rm geom}\). The true original meridian is \(a\gamma^\epsilon a^{2\sigma}\eta^\delta\), and here its two directions agree, so \(\delta=\epsilon\). Let \(p=10n\). The actual homology equation and \(8\mid s\) imply \(6\kappa-10n\equiv0\bmod8\), equivalently \(\kappa\equiv3n\bmod4\). Therefore the displayed witness has
\[
                       (XY)^p=F^{-n}=F^{\,p-\kappa}.
\]
For \(\sigma=+1\), use \(a\mapsto A,\ \gamma\mapsto X^\epsilon,\ \eta\mapsto Y^{-\epsilon},\ f_{\rm geom}\mapsto F^\epsilon\) projectively. To check the marked cone relation, \(XY=F(X^{-1}Y)\) and \(X^{-1}Y\) is conjugate to \((XY^{-1})^{-1}\); centrality and the displayed power imply \((XY^{-1})^p=F^\kappa\). Simultaneously inverting the two genuine sector generators changes that fibre power to its inverse, since the product of inverses is conjugate to the inverse product. Thus the actual cone relation holds for either \(\epsilon\), along with both other cap powers and fibre centrality. The actual meridian maps to the identity by \(AXA^2=wY\).

For \(\sigma=-1\), replace \(A,X,Y,F\) in these assignments by \(A^{-2},X^{-1},Y^{-1},F^{-1}\). Inverting \(AXA^2=wY\) now gives \(A^{-2}X^{-1}(A^{-2})^{-2}=w^{-1}Y^{-1}\) because \(A^5=I\), and the cap powers persist by the same conjugate-inverse comparison. The selected order-five generator has nontrivial image for both signs. This gives a nontrivial quotient of the **actual** original filled fundamental group by the marked cap-and-meridian identification, contradicting original simple connectivity.

The hypothesis is not vacuous at the level of the earlier necessary homology window: \(p=70,\kappa=13,s=8\) satisfies the true normalized fraction bound, \(5p\equiv6\bmod8\), and the unit linking congruence with \(q=13\) and positive comparison sign. This arithmetic example is not a claim that any chart exists or that all unrelated obstructions have been tested there.