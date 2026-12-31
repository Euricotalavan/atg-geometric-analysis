# Actual genus-one knot: exact two-valued framed instanton rank excess and the moment floor

Let \(Y\) be an oriented integral homology sphere with \(\dim I^\#(Y)=1\), not necessarily a known sphere. Let \(K\subset Y\) be an actual genus-one knot with irreducible exterior and incompressible boundary, and write
\[
k=\dim KHI(Y,K,1),\quad
\Delta_K(t)=1+d(t+t^{-1}-2).
\]
Then \(k\ge |d|\). For the actual signed framed instanton surgery invariants \(r_0,\nu=\nu^\#\) of the genuine marked knot, one has
\[
r_0-\nu,\ r_0+\nu\ \in\{2k-2,\,2k\}.
\]
In particular \(|\nu|\le1\), and every nonzero primitive signed slope \(p/q\), \(q>0\), satisfies
\[
\dim I^\#(Y_{p/q}(K))\ge |p|+(2k-2)q\ge |p|+(2|d|-2)q.
\]
The initial rank-one assumption refers to the genuine original Y, not to an auxiliary surgery target. Neither the source nor a rank-minimal target is inferred simply from a determinant.

## Proof

The entire argument uses the actual general-ambient Li–Ye half-integral decomposition and stable top bypass chain established in
research/poincare-r03-seat3-R811-an-actual-rank-one-homology-sphere-knot-with-a-large-almost-minimal-instanton-surgery-sequence-and-monic-degree-one-alexander-polynomial-is-genus-one-fibered.md, Sections 1–2. Crucially, the arithmetic excess-two premise of that prior result is NOT used to obtain the bypass maps, decomposition, or top grading identification. Those are the general source results checked there: Li–Ye *SU(2) representations and a large surgery formula*, arXiv:2107.11005v2, Th3.25, Proposition5.5, diagrams (5.1),(5.2); and *Knot surgery formulae for instanton Floer homology II*, arXiv:2209.11018, Definition2.15, Lemmas2.8,2.19 and2.20.

For sufficiently large n, use actual centered groups \(H_{n,i},T_{n,i},B_{n,i}\) as in that proof. In genus one, \(H_{n,\pm1}=H(A(\pm1))\) have dimension one independently of any rank-excess assumption: Definition2.15 of the second paper makes the bent differential at the maximum or minimum Alexander grade the entire signed spectral-sequence differential on all grades. The homology is the genuine rank-one \(I^\#(-Y)\). Also \(H(A(i))\) for every |i|>1 has dimension one by the same reason. The actual large n decomposition thus gives \( \dim I^\#(Y_{-n}(K))=n-1+\dim H_{n,0}\). Orientation conventions are immaterial since we apply the argument in both actual mirror orientations.

At genus one the actual alternating stable top chain is
\[
T_{n,1}\xrightarrow{f}B_{n-1,0}\xrightarrow{h}T_{n-2,1}\xrightarrow{f'}B_{n-3,0}.
\]
The literal composites hf and f'h vanish by Proposition5.5 cited above. The cyclic exact triangles containing the consecutive arrows have third terms \(H_{n,1},H_{n-1,0},H_{n-2,1}\), respectively. Here both T groups have rank k by the actual top KHI identification and orientation duality, and the two B groups have the same stable rank \(\ell\). Since both outer half-suture ranks equal one, the triangle rank equation implies precisely \(\ell=k-1\) with both f and f' surjective or \(\ell=k+1\) with both injective. In the surjective case hf=0 forces h=0, in the injective case f'h=0 forces h=0. The middle triangle therefore gives rank \(H_{n-1,0}=k+\ell=2k-1\) or \(2k+1\). Thus the actual large negative surgery excess above n is one of \(2k-2,2k\).

Apply the same actual argument to the mirror knot in -Y. Top KHI rank is unchanged by orientation duality and centered grading symmetry. This gives the same pair of possibilities for the large positive excess.

Use Baldwin–Sivek, *Framed instanton homology and concordance, II*, the general rank-one integral homology sphere extension of the rational surgery formula in Equations (6.1)–(6.4), Remark6.3 (already checked in the preceding sourcewise rank theorem). For the actual nonzero primitive rational slope, the formula is \(q r_0+|p-q\nu|\). The two large integral signed excesses are \(r_0-\nu\) and \(r_0+\nu\). They have just been determined up to the stated two choices. Therefore \(|\nu|\le1\) and \(r_0-|\nu|\ge2k-2\). The triangle inequality \(|p-q\nu|\ge |p|-q|\nu|\) gives the theorem. Finally the absolute extremal Euler coefficient of the actual KHI is |d| by Li–Ye *Instanton Floer homology, sutures, and Euler characteristics*, Theorem1.6, for this genuine exterior with b1=1. In particular k≥|d| and \(k\equiv d\bmod2\).
