# An exact small determinant gap in the strict high-contact N2 reciprocal chart

In the genuine \(N2\) two-splitter reciprocal chart with contact minimum at least five in **both** old banks, the only possible signed reciprocal determinants of absolute value at most \(34\) are \(-6\) and \(-34\). For \(-6\) the only allowed common-pillowcase pair is \((m,u)=(-2,3)\); for \(-34\) the allowed pairs are \((-2,7),(2,3)\). This is a necessary arithmetic restriction in the actual chart, not a realization of any row or a conclusion about the original filling.

## 1. Exact factor enumeration

The [genuine common-pillowcase marking](poincare-r03-native-N2-common-reciprocal-pillowcase-marks-the-dual-two-bridge-link.md), §§1–2, gives the two actual primitive meridians
\[
                   (m+5,m),\qquad (u,5-3u),
\]
where \(m\) is even and \(u\) is odd. The [strict physical bank exclusion](poincare-r03-native-N2-high-contact-splitters-have-only-the-actual-figure-eight-bank-cap.md), §§1–2, gives \(m,u\equiv 2\) or \(-2\bmod 5\). The signed determinant in these exact bases is
\[
 d=5m+25-4mu-15u,\qquad
             (4m+15)(5-4u)=4d-25 .
\]
Thus \(d\) is even and \(d\equiv mu\equiv\pm1\bmod5\). For the cutoff the absolute candidates are exactly \(4,6,14,16,24,26,34\). To exhaust each signed candidate \(d\), enumerate every signed divisor \(A\equiv7\bmod8\) of \(4d-25\) and keep it when \(B=(4d-25)/A\equiv1\bmod8\). The actual variables are \(m=(A-15)/4\) and \(u=(5-B)/4\); these modulo-eight conditions are equivalent to precisely the required even and odd parities. The finite table includes every pair **before** the strict modulo-five filter so there is no search cutoff on \(m,u\).

| \(d\) | \(4d-25\) | \((m,u)\) after parity | After strict bank filter |
|---:|---:|:---|:---|
| \(4\) | \(-9\) | \((-6,1),(-4,-1)\) | none |
| \(-4\) | \(-41\) | \((-14,1),(-4,-9)\) | none |
| \(6\) | \(-1\) | \((-4,1)\) | none |
| \(-6\) | \(-49\) | \((-16,1),(-4,-11),(-2,3)\) | \((-2,3)\) |
| \(14\) | \(31\) | \((-4,9),(4,1)\) | none |
| \(-14\) | \(-81\) | \((-24,1),(-6,-1),(-4,-19)\) | none |
| \(16\) | \(39\) | \((-4,11),(6,1)\) | none |
| \(-16\) | \(-89\) | \((-26,1),(-4,-21)\) | none |
| \(24\) | \(71\) | \((-4,19),(14,1)\) | none |
| \(-24\) | \(-121\) | \((-34,1),(-4,-29)\) | none |
| \(26\) | \(79\) | \((-4,21),(16,1)\) | none |
| \(-26\) | \(-129\) | \((-36,1),(-4,-31)\) | none |
| \(34\) | \(111\) | \((-4,29),(24,1)\) | none |
| \(-34\) | \(-161\) | \((-44,1),(-4,-39),(-2,7),(2,3)\) | \((-2,7),(2,3)\) |

For checking exhaustiveness the only composite unsigned values in the middle column are \(9=3^2,\ 49=7^2,\ 81=3^4,\ 39=3\cdot13,\ 121=11^2,\ 129=3\cdot43,\ 111=3\cdot37,\ 161=7\cdot23\), besides the unit. No knot or filling recognition is used.