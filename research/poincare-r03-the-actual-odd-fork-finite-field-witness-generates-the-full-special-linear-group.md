# The actual odd fork finite-field witness generates the full special linear group

Supply the genuine shared odd three-return planar fork with its actual marked rejoin satisfying \(37\mid d,\ D\equiv5\pmod{37}\). The [verified finite-field witness](poincare-r03-the-actual-shared-odd-fork-common-trace-has-a-verified-order-thirty-seven-finite-field-witness.md) to the actual common-trace quotient sends its real generators \(s,v\) to \(S,V\in SL_2(\mathbb F_P)\), \(P=1657231\) prime. This very witness is onto \(SL_2(\mathbb F_P)\), hence also onto \(PSL_2(\mathbb F_P)\); every genuine marked cuff filling recipient has these corresponding finite quotients. We prove this without a finite linear subgroup classification or an assumption about any unprovided chart.

## 1. Find two genuine transverse unipotents in the actual matrix group

Keep the exact matrices of the witness:
\[
 S=\begin{pmatrix}878328&0\\0&609771\end{pmatrix},
 \qquad V=\begin{pmatrix}554333&1\\291235&1428680\end{pmatrix}.
\]
A word in these same images is
\[
 C=S V^2 S^2 V^{17} S^3 V^{12}
   =\begin{pmatrix}442042&203210\\920976&1215187\end{pmatrix}
       \ \text{in }\mathbb F_P.
\]
Its determinant is one and its trace is \(1657229=P-2\). Thus \(N=C+I\ne0\) satisfies \(N^2=0\) by Cayley–Hamilton. Since the field has odd characteristic, its square
\[
 U_1=C^2=I-2N
      =\begin{pmatrix}773146&1250811\\1472510&884087\end{pmatrix}
\]
is a nonidentity unipotent lying in the actual generated subgroup. It has the unique fixed line \(\ker N=\operatorname{im}N\) in the actual two-dimensional \(\mathbb F_P\)-vector space. This line is neither coordinate axis, because both off-diagonal entries of \(C\) are nonzero. The diagonal matrix \(S\) has distinct diagonal entries, hence fixes only the two coordinate lines. It does not preserve this line. Consequently the genuine conjugate
\[
 U_2=SU_1S^{-1}
      =\begin{pmatrix}773146&1500095\\720271&884087\end{pmatrix}
\]
is another nonidentity unipotent in the same subgroup with a distinct fixed line.

The displayed modular products can be checked by the repeated-squaring function in the witness theorem; in its notation append the exact checks:

```python
C=mul(mul(mul(mul(mul(S,mpow(V,2)),mpow(S,2)),mpow(V,17)),mpow(S,3)),mpow(V,12))
assert C==(442042,203210,920976,1215187)
assert det(C)==1 and (C[0]+C[3])%p==p-2
U1=mul(C,C)
assert U1==(773146,1250811,1472510,884087)
U2=mul(mul(S,U1),inv(S))
assert U2==(773146,1500095,720271,884087)

```

## 2. Generate the full group using the prime field

Over \(\mathbb F_P\) choose a vector-space basis with the two distinct fixed lines of \(U_1,U_2\) as its coordinate axes. Conjugating the actual generated subgroup by this invertible basis change, the two unipotents become
\[
 \begin{pmatrix}1&a\\0&1\end{pmatrix},\quad
 \begin{pmatrix}1&0\\b&1\end{pmatrix},\qquad a,b\ne0.
\]
Their integer powers give **every** upper and lower elementary unipotent, respectively: all additive scalars of the prime field are integer multiples of each nonzero \(a,b\). This step uses the verified prime field itself, not a possible proper extension field.

For completeness those elementary unipotents generate \(SL_2(\mathbb F_P)\). By left row additions they reduce a determinant-one matrix to a diagonal determinant-one matrix, first making its upper-left entry nonzero by a row addition if necessary. Diagonal matrices are also products of these additions: for every nonzero \(z\),
\[
 E_{12}(z)E_{21}(-z^{-1})E_{12}(z)
       =\begin{pmatrix}0&z\\-z^{-1}&0\end{pmatrix},
\]
and multiplying this last matrix by its \(z=-1\) counterpart gives \(\operatorname{diag}(z,z^{-1})\). Thus the conjugated subgroup is all of \(SL_2(\mathbb F_P)\); conjugating back by a general invertible basis change preserves this full special linear group. This proves literal surjectivity of the same marked representation, not just existence of a large order element.

The actual common-trace quotient is a quotient of every actual marked filling group of this same cuff exterior. Composing with the surjective map just proved and then the usual central quotient gives both asserted genuine quotients. No finiteness of the recipient is assumed here.