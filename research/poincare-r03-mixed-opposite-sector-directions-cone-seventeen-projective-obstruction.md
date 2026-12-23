# Explicit projective quotients exclude cones divisible by seventeen in the actual opposite-direction mixed branch

Keep the genuine simply connected least-genus-three connected four-cuff planar chart with the selected order-five cap and its actual infinite noncyclic opposite in the mixed \( (2,3) \) disk arrangement of the [marked mixed-ribbon theorem](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §4. In the actual opposite sector directions \(\epsilon\delta=-1\), the cone order \(p\) is not divisible by seventeen. The agreeing-direction table in the same source, §6, includes seventeen, so \(17\nmid p\) in the entire specified mixed arrangement. No coherent arrangement is treated.

## 1. Two elementary finite certificates

Use the field \(\mathbb F_4=\mathbb F_2[\omega]/(\omega^2+\omega+1)\), with entries \(0,1,2,3\) encoding \(0,1,\omega,\omega+1\). The matrices below are given literally and verified by finite field arithmetic. They were obtained from the primary [ATLAS \(3.J_3\) dimension-nine matrix representation](https://brauer.maths.qmul.ac.uk/Atlas/v3/matrep/3J3G1-f4r9aB0), but no identification, simplicity theorem, or computational search is needed for this certificate.

Take the two matrices \(A,R\) in the row for the actual sign \(\sigma\), and form \(S=R A^{2\sigma}R^{-1}A\) and \(B=A^{-1}R A^{-2\sigma}\). The displayed matrices have \(A^5=R^3=B^{17}=I\), with \(S^2=(\omega+1)I\) for \(\sigma=1\) and \(S^2=\omega I\) for \(\sigma=-1\). None of \(A,R,S,B\) is scalar. Thus their precise projective orders are \(5,3,2,17\), respectively. The following complete check includes the two actual pairs (each nine-digit string is a row):

```python
data = {
    1: ("121022233 122222030 112333120 112200203 330322302 030301202 120012020 121213122 113020113",
        "313332330 132322111 131012013 223311313 212113333 220211232 312102311 123133201 022002221", 3, "031020111"),
   -1: ("322312023 111121110 010122300 220212202 110203311 123130301 313222323 131332101 222331022",
        "213332330 132203323 113232322 232313112 212101302 233322001 331323103 120121233 001222111", 2, "302331300")
}
def matrix(s):
    return [[int(i) for i in row] for row in s.split()]

I = [[int(i == j) for j in range(9)] for i in range(9)]

def prod(a, b):
    c = (a if b & 1 else 0)
    if b & 2:
        c ^= (a << 1) ^ (7 if a & 2 else 0)
    return c

def mul(A, B):
    C = [[0]*9 for i in range(9)]
    for i in range(9):
        for j in range(9):
            for k in range(9):
                C[i][j] ^= prod(A[i][k], B[k][j])
    return C

def power(A, n):
    C = I
    for i in range(n):
        C = mul(C, A)
    return C

def scalar(c):
    return [[c*x for x in row] for row in I]

for sign, (a, r, u, first_row) in data.items():
    A, R = matrix(a), matrix(r)
    assert power(A, 5) == I and power(R, 3) == I
    S = mul(mul(mul(R, power(A, (2*sign) % 5)), power(R, 2)), A)
    B = mul(mul(power(A, 4), R), power(A, (-2*sign) % 5))
    assert power(B, 17) == I and power(S, 2) == scalar(u)
    assert "".join(map(str, B[0])) == first_row
    assert all(C != scalar(c) for C in (A,R,S,B) for c in range(4))

```

## 2. The actual signed meridian test

The previously established actual base quotient is \(C_5*\langle z,h\mid z^p=h^3=(hz^{-1})^2=1\rangle\); its original meridian is \(Az^\epsilon A^{2\sigma}h^{-\epsilon}\). If \(17\mid p\), send \(z\) to the projective class of \(B^\epsilon\) and \(h\) to that of \(R^\epsilon\), where the sign \(\sigma\) picks the row. The first two relators follow from the orders. When \(\epsilon=1\), \(hz^{-1}\) maps to \(RB^{-1}=S\); when \(\epsilon=-1\), it maps to \(R^{-1}B\), whose inverse \(B^{-1}R\) is conjugate to \(S\). The original meridian maps to \(RR^{-1}=1\), but \(A\) has projective order five. This nontrivial image contradicts actual simple connectivity. The argument only uses the given marked base quotient; it does not infer any new topological configuration or exclude any other divisor on its own.
