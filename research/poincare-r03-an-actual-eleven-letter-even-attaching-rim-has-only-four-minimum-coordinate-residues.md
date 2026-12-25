# An actual eleven-letter even attaching rim has only four minimum-coordinate residues

Supply the genuine strongly irreducible genus-three isolated orientation-reversing survivor with its actual square-rim quotient words \(u,v\), parity and Klein-bottle comparison. If the actual \(v\) has cyclic length eleven in a parity-adapted free basis of the true quotient bank, its cyclic conjugacy class has, after a genuine one-bank minimum basis change, one of the four reads in §2. No occurrence or topology of any of those residues is concluded here.

## 1. Genuine local requirements and finite test

Write \(x\) for the odd and \(y\) for the even quotient generator in the supplied coordinates. The [actual five/nine bound and anti-count](poincare-r03-the-actual-isolated-involution-survivor-forces-five-and-nine-letter-quotient-words.md) make the unsigned counts \((4,7)\) or \((6,5)\). The [actual nine-letter proof](poincare-r03-the-actual-isolated-involution-survivor-has-no-nine-letter-even-attaching-word.md) gives necessary tests on each candidate: both true lifts \(W_0,W_1\) in the Schreier basis have each unsigned letter at least twice; the signed \(Y-Z\) exponent of a lift has magnitude one; the downstairs abelian row is primitive; and the minimum individual length of each lift over the rank-three free group is at least seven. The last assertion follows because that rim's genuine abelian row is itself primitive and every generator occurs twice in every basis. In the raw replay lowercase \(p,q,r\) replace the three upstairs generators, and uppercase inverts a letter.

Use finite Whitehead minimization of a cyclic word or tuple. For a multiplier \(a\) and subset \(U\) containing \(a\) but not \(a^{-1}\), use substitution \(b\mapsto a^{1_U(b)} b a^{-1_U(b^{-1})}\) for letters other than \(a^{\pm1}\), fixing \(a\). The cut-minus-degree formula and Whitehead length-minimum theorem are those verified in the [actual minimum paired-scar proof](poincare-r03-actual-one-bank-heegaard-contact-minimality-is-exactly-a-paired-scar-whitehead-mincut-test.md). The raw computation checks every strict decrease by both evaluating the cut formula and actually applying and cyclically reducing the substitution. The procedure terminates at an algebraic minimum because type I preserves length and no reducing type II remains. The [nonorientable paired-scar realization theorem](poincare-r03-the-actual-nonorientable-quotient-bank-has-a-minimum-paired-scar-test-with-twisted-orders.md) guarantees that this particular algebraic minimum of the actual \(v\) can be geometrically read in a true quotient disk system, holding the embedded attaching rim fixed. For its signed row \((r,s)\) the actual twist characters are \((s,r)\bmod 2\) in those exact new coordinates. Therefore paired scar rotation uses equal order on an odd band and reverse order on an even band. The change need not preserve which individual letters are odd.

For either upstairs or downstairs tight reads, encode the before and after darts of each actual rim contact, pair those across the two inverse scars, and connect the after dart to the before dart of the next letter on the same actual rim. Fix one cyclic origin at each positive scar and enumerate all orders of the rest. Set the opposite order by the true pairing and its sign. The cycles of vertex rotation times edge reversal give the face count. With \(n\) contacts and \(2g\) scars the actual connected sphere graph must have \(n-2g+2\) faces; accepting larger counts can only weaken the rejection. The optional final upstairs check uses a joint algebraic minimum of the genuine two lifted classes, holding both real rims fixed in the actual orientable bank. Their physical minimum realization is precisely the fixed-subset argument in the nine-letter proof, and each opposite order is reversed.

## 2. Exact replay and four retained reads

The [standalone raw replay](poincare-r03-actual-isolated-involution-veleven-twisted-paired-scar-replay.js) prints the following necessary-condition counts:
\[
\begin{array}{l|r}
\text{all cyclically reduced coordinate strings at the two count profiles}&81{,}576\\
\text{both lifts use each upstairs generator at least twice}&44{,}176\\
\text{also the signed anti-count is one in magnitude}&20{,}988\\
\text{also the downstairs signed row is primitive}&16{,}676\\
\text{also both upstairs individual algebraic minima are at least seven}&10{,}604\\
\text{also a twisted paired-scar sphere order at the downstairs minimum}&176\\
\text{of those with a length-nine downstairs minimum}&88\\
\text{remaining and passing the joint upstairs sphere-order screen}&88 .
\end{array}
\]
No initial string or basis-change orbit is omitted. Cache keys identify only cyclic rotation and inversion of individual unoriented circles, and permutation of the two true upstairs counted rims. These preserve their marked paired-scar sphere test, and the actual lower bound did not fix directions of the two rims. There are 426 downstairs minimum keys and four retained upstairs tuple keys, using respectively 793,728 and 55,296 enumerated rotation systems. To replay from the raw string, evaluate it in a module scope, then call the exported run function; for example:

~~~js
const m={exports:{}}; Function("module",raw)(m); text(m.exports.run());
~~~

The length-nine minima are \(\texttt{XXYYXXyyy}\) and \(\texttt{XXYYYXXyy}\) (44 input strings each). In such a new basis exactly one letter is odd: the primitive signed row and odd total length imply one odd exponent and one even exponent, and the actual character is the mod-two orthogonal row. Rename the letters if needed to obtain an adapted basis of true length nine, contrary to the actual nine-letter exclusion. The remaining four minimum coordinates (22 input strings each) are
\[
 \texttt{XXyyXYYxxY},\quad
 \texttt{XXYxxyyxYY},\quad
 \texttt{XXYxxYYXyy},\quad
 \texttt{XXYYXyyxxy}.
\]
Here \(X=x^{-1},Y=y^{-1}\) are downstairs inverse letters, and the signed row has both entries \(\pm1\). These are necessary coordinate residues, not four asserted geometric types.