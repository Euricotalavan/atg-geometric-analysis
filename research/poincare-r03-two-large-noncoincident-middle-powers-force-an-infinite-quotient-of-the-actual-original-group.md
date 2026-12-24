# Two large noncoincident middle powers force an infinite quotient of the actual original group

Use the [actual four-power quotient](poincare-r03-the-actual-middle-handlebody-gives-a-four-power-quotient-of-the-original-distance-three-group.md) of one genuine genus-two distance-three chart. Write \(a=d_B\ge2\), \(b=d_A\ge2\), \(m=w_A\), \(n=w_B\), and assume \(m,n\ge10\). Require
\[
j\not\equiv0\pmod b,\qquad k\not\equiv0\pmod a,\qquad
\nexists \epsilon\in\{1,-1\}\text{ with }k\equiv\epsilon\pmod a,\;j\equiv\epsilon\pmod b.
\tag{1}
\]
Then the original group has an explicit infinite-order element in its indicated quotient \(Q\), and the images of the two actual \(C\)-basis generators in \(Q\) have exact orders \(a,b\). In particular the original group is infinite and the chart cannot occur in the simply connected branch. These are conditions on the actual supplied chart; no such chart is forced here.

## 1. Bound pieces in the actual cyclic-factor quotient

The exact quotient is
\[
Q=(C_a*C_b)/\langle\!\langle (XY^j)^m,(X^kY)^n\rangle\!\rangle,
\]
with \(X,Y\) the genuine generators of the two cyclic factors. Use free-product syllable length, not expanded word length in \(X,Y\). Write \(R\) for the symmetrized set of **all** weakly cyclically reduced conjugates of the two relators and their inverses (identical elements appear only once). A semi-reduced product can combine the two syllables at the join, but does not cancel them. These are the free-product conventions in [Lyndon–Schupp, Chapter V, §9](https://link.springer.com/chapter/10.1007/978-3-642-61896-3_5), also spelled out in [Delzant–Papasoglu, §3, pp. 538–539](https://ems.press/content/serial-article-files/29556#page=6).

The cyclically reduced representatives are the rotations of the following periodic oriented syllable pairs, each raised to its own exponent:
\[
 (X,Y^j),\quad (X^{-1},Y^{-j}),\qquad
 (X^k,Y),\quad (X^{-k},Y^{-1}).
\]
Here a displayed pair records the letters in the \(X\)-factor and \(Y\)-factor in that order; actual rotations may start in the other factor. The first two patterns belong to the \(m\) family and the last two to the \(n\) family. The first two tests in (1) ensure both letters of each pair are nontrivial. The third says precisely that no oriented pattern of one family is a pattern of the other. If one family is its own inverse up to rotation, it still provides only one element for any given actual rotation. Each weakly cyclically reduced conjugate is either a cyclically reduced rotation, or is obtained by splitting its first syllable into two nontrivial letters of its factor and placing one of them at the far end. Indeed, if the first and last of a weakly cyclically reduced conjugate lie in the same factor, cyclically merging them is noncanceling and gives a cyclically reduced conjugate. Free-product conjugacy normal form gives an actual rotation after this merge. In our cyclic factors the order of multiplication of the split letters does not affect the merged syllable. Its length is accordingly \(2m\) or \(2m+1\), or \(2n\) or \(2n+1\).

Suppose a piece \(c\) of syllable length at least four occurs in two semi-reduced factorizations \(r_i=c a_i\) with \(r_i\in R\). Its second and third syllables are full syllables of both \(r_i\): only its last syllable could be partially merged at this product join, and the first and last syllables of a weak relator are the only cyclic split positions. The second and third syllables are therefore consecutive unmodified letters from the periodic pattern of each relator. They determine both the oriented pattern (one letter from each factor) and its phase. By (1) they determine the same relator family and therefore the same exponent. The first syllable of \(c\) is exactly the first syllable of each \(r_i\), since only the last of \(c\) can be combined in the displayed semi-reduced form. For the known oriented pattern and phase, this first syllable determines the entire weak conjugate: if it is the full prescribed first letter there is no nontrivial split; otherwise the other end letter is the unique nontrivial quotient of the full letter by this specified first letter in its cyclic factor. It follows that \(r_1=r_2\) as actual free-product elements, contrary to the definition of a piece. Thus every piece has at most three syllables, including the genuine end-split cases.

All relators in \(R\) have length at least \(20\), and \(3<20/6\). Consequently the exact presentation above satisfies the free-product \(C'(1/6)\) hypothesis.

## 2. An explicit infinite-order quotient witness

By [Lyndon–Schupp, Chapter V, Thm. 9.3 and Cor. 9.4, p. 278](https://link.springer.com/chapter/10.1007/978-3-642-61896-3_5), the individual cyclic factors inject, and a nonidentity free-product word in the normal closure has an actual reduced syllable block equal to more than half a cyclically reduced relator. At least one cyclic factor has order at least three, for otherwise the two nonzero roots in (1) would necessarily coincide up to inversion. In that factor take two different nonidentity letters \(t_1,t_2\) (for example its generator and inverse), and take one nonidentity letter \(s\) in the other factor. The cyclically reduced word \(W=st_1st_2\) has every positive power reduced. Every four consecutive syllables of \(W^\ell\) have two *different* letters from the chosen factor, whereas any four consecutive syllables of a cyclically reduced relator have its same one repeated letter in that factor. Thus no \(W^\ell\) contains even four consecutive actual syllables of a cyclically reduced relator. These relators have length at least \(20\), so the reduced block demanded by Thm. 9.3 cannot occur. Each \(W^\ell\) survives, establishing the claimed witness in the genuine quotient \(Q\).

This proof deliberately excludes coincident roots and one-letter reductions, which have separate exact arithmetic treatments. It does not identify \(\pi_1(M)\) itself as a free-product small-cancellation group.
