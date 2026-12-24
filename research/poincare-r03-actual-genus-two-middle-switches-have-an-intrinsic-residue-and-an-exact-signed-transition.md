# Actual genus-two middle switches have an intrinsic residue and an exact signed transition

Keep a genuine genus-two original distance-three state \((u,v)\), with actual middle bank \(C\) and the [actual four-power quotient](poincare-r03-the-actual-middle-handlebody-gives-a-four-power-quotient-of-the-original-distance-three-group.md). Orient its actual \(C\)-rims \(u,v\). In each opposite auxiliary, keep its strictly positive initial winding \(w_A,w_B\) and its strictly positive other order \(d_A,d_B\). The residues
\[
                 j\bmod d_A,\qquad k\bmod d_B
\]
are intrinsic to the oriented state, independent of the actual common separating splitting sphere used to read the other meridian. If a genuine \(A\)-middle switch goes through distinct canonical original meridians, one can choose the actual \(z_A=u'\) and then \(j=\pm1\) before reduction. Orient the new \(u'\) by \([u']=[v]-j[u]\), and retain the orientation of \(v\). The exact transition is
\[
 (w_A',d_A')=(d_A,w_A),\qquad
 (w_B',d_B')=(w_B,d_B),\qquad
 j'=1,\quad k'=1-jk\pmod{d_B}.
\tag{1}
\]
Here \(j'=1\) is an exact integer mark for the same true \(A\)-sphere, and the \(k'\) formula holds as an integer when using the unchanged actual \(B\)-sphere. There is an exchanged statement for a genuine \(B\)-switch. No zero-determinant or same-canonical switch is required for these assertions.

## 1. The genuine single-bank auxiliary already determines the residue

At the fixed oriented state use the actual \(C\)-basis \(X,Y\) dual to \(u,v\). The very same physical genus-one \(A/C\) factors used in the four-power proof give the single-bank quotient
\[
 \pi_1(A\cup_\Sigma C)
       =\langle X,Y\mid (XY^j)^{w_A},\,Y^{d_A}\rangle
       =\langle R\mid R^{w_A}\rangle *\langle Y\mid Y^{d_A}\rangle,\qquad R=XY^j.
\]
The free product equality uses a Nielsen basis change, not the original closed group. The marked order \(w_A\) is intrinsic (the winding of \(u\) on the native solid torus after its canonical \(A\)-disk cut), and \(d_A=|H_1(A\cup C)|/w_A\). Taking any other true separating sphere and other disk \(z_A\) in the same construction, with the prescribed positive \(v\)-coefficient, gives an integer \(j_1\) for the very same marked auxiliary. Thus \((R Y^{j_1-j})^{w_A}=1\) in the displayed free product. If \(w_A=1\), this just says \(Y^{j_1-j}=1\). If \(w_A>1\) and \(Y^{j_1-j}\ne1\), then \(R Y^{j_1-j}\) is a cyclically reduced two-syllable word in the actual two nontrivial factors and has infinite order, an impossibility. It follows that \(d_A\mid j_1-j\), exactly the required residue statement. The same proof gives the residue for \(k\) in the same \(B/C\) group. When \(d_A=1\) or \(d_B=1\) its modulus has only the trivial residue, without a free product nontriviality claim.

## 2. Read the signs at a genuine separating move

Take a genuine \(A\)-move \((u,v)\to (u',v)\) with distinct canonical nonseparating \(A\)-endpoints. In the [actual marked switch](poincare-r03-a-positive-determinant-separating-middle-switch-gives-a-marked-two-lens-auxiliary-sum.md), a common real separating \(A/C\) disk cuts \(C\) into the same two solid tori containing the respective actual meridians \(u,u'\). Thus the real pair \(u,u'\) is complete in \(C\). Both incident marked pairs \(u,v\) and \(u',v\) are also complete in this same \(C\). Orient \(u'\) so its coefficient on \(v\) is \(+1\). The complete pairs now give
\[
                         [u']=[v]-j[u],\qquad j\in\{-1,1\}.
\]
The old winding is exchanged with the order of the other physical arm, so the first two statements of (1) follow (the \(B\)-cuff \(v\) is unchanged).

Use \(u'\) as the first disk in this same actual \(A/C\) sphere. Its other oriented disk is \(j u\), since \(j[u]=[v]-[u']\), yielding \(j'=1\) with the new convention. Retain the actual \(B/C\) sphere whose first disk is \(v\). Its old second disk was oriented by \([z_B]=[u]-k[v]\); hence in the new lattice
\[
              [z_B]=-j[u']+(j-k)[v].
\]
Reorient that same actual disk by \(-j\) so its new \(u'\)-coefficient is \(+1\). Its new expression is \([u']-(1-jk)[v]\), proving (1). If a different true \(B\)-sphere is preferred after the move, §1 shows that the identical residue is read. The dual \(B\)-move orients its new \(v'\) by \([v']=[u]-k[v]\), keeps \(u\), swaps the \(B\) orders, gives \(k'=1\) for its same \(B\)-sphere, and transforms \(j'\equiv1-kj\bmod d_A\). These are actual oriented-state changes; reversing a chosen middle-rim orientation can change a sign and does not erase the marked modulus.
