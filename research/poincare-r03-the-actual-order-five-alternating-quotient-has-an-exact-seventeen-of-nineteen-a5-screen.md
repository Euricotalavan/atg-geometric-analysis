# The actual order-five alternating quotient has an exact seventeen-of-nineteen A5 screen

Keep the genuine order-five residue with specified opposite epimorphism \(B\to A_5\), and the images \(b_0,d_0\) of its two directed sectors. The actual further quotient
\[
Q=(C_5*A_5)/\langle\!\langle x b_0 x^2 d_0\rangle\!\rangle
\]
is nontrivial in exactly 17 of the 19 ordered simultaneous-conjugacy classes. The exceptions are the ordered rows \((01342,23014)\) and \((02143,13204)\), whose ordered order data are \((3,2;5)\) and \((2,3;5)\). This determines \(Q\)'s triviality for this one prescribed \(A_5\) projection. It does not determine the true two-slope quotient or the original group when \(Q=1\).

## 1. A true finite witness for the residual \((5,5;2)\) pair

The [exact projective screen](poincare-r03-sixteen-actual-order-five-alternating-opposite-marks-have-finite-projective-witnesses.md) gives 16 of the 19 nontrivial quotients, leaving precisely the two pairs above and \((12340,12403)\). For this last ordered pair, use the genuine permutation action of the actual \(A_5\) on the ten unordered pairs of its five original symbols, with one extra fixed point. Label these points \(0,\ldots,10\) by
\[
(34,24,03,12,04,23,14,02,13,01,*).
\]
In this action the marked permutations \(b_0=12340,\ d_0=12403\) become, by direct application to each displayed unordered pair,
\[
 b=(0\,4\,9\,3\,5)(1\,2\,6\,7\,8),\qquad
 d=(0\,2\,9\,3\,1)(4\,8\,7\,6\,5).
\]
Assignment
\[
                    x=(0\,1\,5\,9\,7)(2\,8\,6\,10\,4)
\]
has exact order five. All three permutations are even. With rightmost-first action, direct multiplication gives \(xbx^2d=1\): the four lists of successive images under \(d,x^2,b,x\), omitting the final identity list, are
\[
\begin{array}{c|rrrrrrrrrrr}
d&2&0&9&1&8&4&5&6&7&3&10\\
x^2d&6&5&0&9&10&8&7&4&1&3&2\\
bx^2d&7&0&4&3&10&1&8&9&2&5&6 .
\end{array}
\]
The last row is exactly the inverse of the displayed \(x\). We have not treated a pair merely having these three orders as the given pair: the action is on the old ordered marked \(A_5\) itself. Thus this case has a nontrivial image in \(A_{11}\).

## 2. The two remaining quotient collapses are exact

For a remaining row with \(d_0\) of order two, its actual \(A_5\) presentation on the given pair is
\[
                    b_0^3=d_0^2=(b_0d_0)^5=1 .
\]
The spherical triangle group has order 60 and maps onto this \(A_5\) since the actual pair generates, so these are all the required relations. The other remaining row is reduced to this case by inverting the whole sector word, restarting cyclically at \(x^{-1}\), and naming the new generators \(x^{-1},d_0^{-1},b_0^{-1}\). This keeps exponent two, exchanges the indicated orders, and preserves the order of the product since \((b_0d_0)^{-1}=d_0^{-1}b_0^{-1}\). No independent choice of a sector sign is used.

Eliminate \(d_0=(xb_0x^2)^{-1}\). Before imposing the old product relation \((b_0d_0)^5=1\), the surviving presentation is the spherical \((2,3,5)\) group \(A_5\): \(xb_0x^2\) is conjugate to \(b_0x^3\), and \(x^3\) is another generator of the order-five factor. Inside that intermediate group the product \(b_0d_0\) has order three. Indeed in the same actual presentation one may send \(x=(12435), b_0=(345), d_0=(23)(45)\) on symbols \(1,\ldots,5\); \(xb_0x^2d_0=1\) by composition, and the image contains elements of orders 2, 3 and 5, so its order is 30 or 60. The order-30 case is excluded by simplicity of \(A_5\). Thus this gives the whole intermediate group and the displayed product is a 3-cycle. Killing its fifth power is killing a nonidentity element of the simple \(A_5\), so \(Q=1\). The marked projection is therefore a definite obstruction in exactly 17 rows and in no other row by means of \(Q\) itself.