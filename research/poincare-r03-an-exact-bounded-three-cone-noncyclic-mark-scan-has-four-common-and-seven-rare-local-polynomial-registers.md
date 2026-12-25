# An exact bounded three-cone noncyclic mark scan has four common and seven rare local polynomial registers

This is a **bounded arithmetic replay**, not geometric realization or an unbounded classification. It applies the necessary conditions of [the genuine noncyclic larger-prime signed local phase theorem](poincare-r03-the-actual-noncyclic-larger-prime-fibre-mark-fixes-the-entire-signed-local-alexander-register.md) only to the finite range \(7\le p\le500\), \(1<q<p\), \((p,30)=1\), and unit \(h\bmod p\) up to sign, with \(h^2\equiv\delta 30q\bmod p\), \(\delta=\pm1\). This is the actual phase-theorem context of a supplied finite noncyclic low-genus larger prime with integral-homology-sphere abelian cover, but **acceptance below does not assert that any such actual surgery exists**.

The exact reproducible source is [poincare-r03-actual-noncyclic-three-cone-local-phase-bounded-coefficient-replay.js](poincare-r03-actual-noncyclic-three-cone-local-phase-bounded-coefficient-replay.js). In the ordinary V8 JavaScript available to this research, evaluate that unchanged source as \`const m={exports:{}};Function('module',raw)(m);const r=m.exports.run(500);\`. Its finite arithmetic uses only exact integer operations on values bounded well below the exact-integer limit (the first geometric length is two, so the intermediate convolution counts are at most \(2(p-1)^2\)); the code independently tests cyclic symmetry, exact augmentation and row partition. The accepted row list is serialized as JSON and has the reproducible FNV1a32 fingerprint \`f5d7f3c9\` in the source's stated enumeration order. This fingerprint is a replay check, not a cryptographic certificate of geometric realization.

## 1. Exact domain and signed coefficient test

For each \(p\) in range retain only \((p,30)=1\). Enumerate \(1\le h\le(p-1)/2\), \((h,p)=1\), representing every unit fibre mark up to sign, and \(\delta=\pm1\). Compute the unique positive unit residue
\[
                         q=\delta\,h^2\,30^{-1}\pmod p
\]
and discard \(q=1\). This enumerates exactly the stated finite mark candidates, with no prime-order assumption on \(p\). The true sign is determined by \(h^2/(30q)\) since \(p\) is odd. For each mark compute the integral cyclic unit \(G\) from formula (4) of the cited actual phase theorem, with \(A=h/q,C=1/q\), three denominators \(A/2,A/3,A/5\), and the unique sign giving geometric-length product congruent to one. To avoid a large double or triple sum, convolution by a geometric progression with unit increment \(d\) and positive length \(r\) uses the exact cyclic recurrence for the count array \(F\):
\[
                    C(\ell)=\sum_{j=0}^{r-1}F(\ell-dj),\qquad
                    C(\ell+d)=C(\ell)+F(\ell+d)-F(\ell+d-dr).
\]
As \(d\) is a unit, this traverses every residue once. Three such genuine cyclic convolutions, the unique centering \(2s=D\bmod p\), and the integer constant subtraction construct the entire signed \(G\) vector exactly; no floating root evaluations or phase choices are used.

Require support inside the actual centered window of radius \(\lfloor\lceil p/q\rceil/2\rfloor\), require nonzero coefficients to be \(+1,-1,+1,\ldots,+1\), and keep the actual augmentation-one reciprocity check for every computed vector. The code's rejection reasons are partitioned by its deterministic first encountered failure. These tests use only the relevant necessary arithmetic of the actual phase theorem.

The exact count is
\[
\begin{array}{c|r}
\text{candidate marks examined}&31861\\
\text{accepted by these necessary tests}&499\\
\text{first exclusion outside support}&24397\\
\text{first exclusion by nonunit coefficient magnitude}&6965\\
\text{remaining alternate-sign exclusion}&0\\
\text{distinct accepted signed polynomial vectors}&11.
\end{array}
\]
The zero count of the last failure is just a feature of this specified scan; no assertion about an unbounded algebraic sufficiency theorem is intended.

## 2. The eleven observed polynomial vectors, with the nine rare marked rows

Four vectors account for 490 of the 499 accepted marks: the centered \(\Phi_6\) (265 marks), \(\Phi_{10}\) (131), \(\Phi_{15}\) (64), and the real regular Poincare fibre polynomial \(x^{-15}\Phi_6\Phi_{10}\Phi_{15}\Phi_{30}^2\) (30). These polynomial identifications are by direct integral coefficient multiplication, using the genuine known factor formulas. Here “centered” means the symmetric Laurent normalization of augmentation one. The remaining nine accepted marks are listed exactly below. In their last column, unparenthesized exponents have coefficient \(+1\), parenthesized exponents coefficient \(-1\), and all other coefficients vanish. Each displayed \(\delta\) is the genuine sign in the supplied arithmetic relation \(h^2\equiv\delta30q\bmod p\).
\[
\begin{array}{r|r|r|r|l}
p&q&h&\delta&\text{signed support}\\\hline
41&3&19&-1& -7,(-6),-3,(-2),0,(2),3,(6),7\\
43&2&19&+1& -7,(-6),-3,(-2),-1,(0),1,(2),3,(6),7\\
53&2&24&-1& -8,(-7),-4,(-3),-2,(-1),0,(1),2,(3),4,(7),8\\
67&3&31&+1& -7,(-6),-3,(-2),-1,(0),1,(2),3,(6),7\\
77&3&36&-1& -8,(-7),-4,(-3),-2,(-1),0,(1),2,(3),4,(7),8\\
77&2&37&+1& -13,(-12),-9,(-8),-5,(-4),-3,(-2),-1,(0),1,(2),3,(4),5,(8),9,(12),13\\
83&2&40&-1& -14,(-13),-10,(-9),-6,(-5),-4,(-3),-2,(-1),0,(1),2,(3),4,(5),6,(9),10,(13),14\\
103&2&36&+1& -19,(-18),-13,(-12),-10,(-9),-7,(-6),-4,(-3),-2,(0),2,(3),4,(6),7,(9),10,(12),13,(18),19\\
113&2&36&-1& -21,(-20),-15,(-14),-12,(-11),-9,(-8),-6,(-5),-3,(-1),0,(1),3,(5),6,(8),9,(11),12,(14),15,(20),21 .
\end{array}
\]
These form seven distinct additional signed-polynomial vectors. They have passed only the necessary support and coefficient tests, not a relative Casson comparison, a genuine marked companion cap construction, or any actual topological realization test. The replay's exact bounded outcome provides a finite target list for further analysis; it is not evidence sufficient to extrapolate to larger \(p\) or to identify any of these nine marked surgery rows as genuine examples.