# The first actual charge-zero row has at most one finite phase among five marked positions

Keep exactly the first actual marked charge-zero convention row \((0,0,1,0,+)\) and its true binary substitution coordinates \((a,b)\). Every phase has infinite group except possibly the five marked integer positions
\[
                         a=3,\qquad b\in\{-18,-3,12,27,42\}.
\]
At most **one** of those five positions can have finite group, by the previously established four-consecutive actual other-bigon finite window. In particular the signs on the remaining arithmetic progressions force actual dense honest \(SU(2)\) image away from these five positions **within the surviving binary residue**. Other infinitude witnesses outside that residue do not necessarily imply density. No finite group, location of the old contact phase, or claim for another marked row is asserted.

## 1. Exact common phase and the two surviving binary tuples

The [signed calibration](poincare-r03-the-first-actual-charge-zero-row-has-one-signed-casson-zero-coordinate.md) gives \(a=3\) as the only actual finite-eligible first coordinate. The [true ordinary instanton theorem](poincare-r03-every-actual-charge-zero-reciprocal-phase-has-a-genuine-irreducible-binary-character.md) rules out a trivial group at every actual phase. Thus any finite original in this row must have label \(3\) in the unchanged [joint binary/PSL/cover sieve](poincare-r03-actual-binary-cover-homology-leaves-at-most-four-finite-charge-zero-phases.md). Observing its actual \(a=3\) line, the consecutive fifteen labels in the signed \(b\)-coordinate are
\[
                220221411410310 .
\]
They repeat eight times modulo \(120\); label \(3\) occurs precisely at \(b\equiv12\pmod{15}\). Each such phase has exactly one \(2I\) quotient kernel and the old filters did not force infinitude there. For comparison, \(a=-3\equiv837\pmod{840}\) has no label 3, but that line is already excluded by the signed calibration.

The finer **tuple** period on \(a=3\) is accounted for by keeping the two progressions \(b=12+30v\) and \(b=27+30v\), \(v\in\mathbb Z\), rather than assuming a single marked tuple repeats every 15. The two orbit representatives on the actual \((x,y,t,r,s)\) words, in row-major \(SL_2(\mathbb F_5)\) notation, are
\[
\begin{array}{c|ccccc}
b_0&x&y&t&r&s\\\hline
12&(0,1,4,3)&(0,2,2,3)&(4,0,4,4)&(2,4,4,1)&(0,1,4,3)\\
27&(0,1,4,3)&(0,2,2,2)&(4,1,1,3)&(4,4,0,4)&(0,1,4,3).
\end{array}
\]
Both genuine binary cuff orders are ten in both representatives. Thus each tuple is fixed on **its own** full progression, by the power conditions on the actual physical phases, and at each phase it and its outer conjugate exhaust the two finite nontrivial irreducible classes. This is the same two-class argument as in the [first sign proof](poincare-r03-exact-casson-signs-force-dense-image-at-one-formerly-eligible-actual-charge-zero-phase.md#1-take-one-genuine-survivor-and-its-two-exact-binary-tuples), with the same distinct actual \(x\)-traces.

## 2. True affine signs on both signed progressions

Use the same signed \(P^0\) meridian words, true old duals and cut-sphere normal row as in the [actual oriented first-row proof](poincare-r03-the-first-actual-charge-zero-amalgamation-has-exact-oriented-dual-and-phase-words.md). The positive determinant normalization and the fixed complement and normal column choices are those of the first sign replay, now checked on these two tuples and their outer conjugates. On each progression all values, all phases of the frame conjugator \(W_*^{-a}\), and both other orientation factors are constant. Only the second twist exponent varies. As proved in the [rank-one Fox comparison](poincare-r03-exact-casson-signs-screen-an-entire-actual-charge-zero-residue-lattice.md#1-fix-the-actual-tuple-bases-and-rank-one-motions), changing its exponent by \(30v\) differentiates identity-valued powers of the actual \(a\)-surface cuff, all through the single rank-one projection to its adjoint fixed axis. Here the cuff is noncentral of order ten, so the derivative of the added powers is not approximated: the general formula is \(30v P_{\rm cuff}\,D_{\rm cuff}\). Consequently \(\det[FU,E]\) is affine in \(v\). Its two exact evaluations at \(0,1\) determine it in each mode; the two orientation correction products are positive in all four cases.

Writing \(\phi=(1+\sqrt5)/2\), the two affine determinants after removal of a common **positive** factor \(64\) for \(b_0=12\) and \(32\) for \(b_0=27\) are:
\[
\begin{array}{c|ll}
 b_0 & \text{mode }0 &\text{mode }1\\\hline
12&-56+27\phi+(-48+36\phi)v&56+83\phi+(48+84\phi)v\\
27&125-80\phi+(84-48\phi)v&45+80\phi+(36+48\phi)v .
\end{array}
\]
All four slopes are positive. On \(b_0=12\) the successive negative/positive integer arguments bracketing the zero are \(1,2\) in mode 0 and \(-2,-1\) in mode 1. On \(b_0=27\) they are \(0,1\) and \(-2,-1\), respectively. These exact inequalities use only the displayed quadratic field (or the rational bounds \(1618/1000<\phi<1619/1000\)). Thus neither finite-point determinant vanishes at any integer \(v\), and the two signs are opposite precisely for \(v=-1,0,1\) on the first progression and \(v=-1,0\) on the second.

Where the two signs agree, the actual homology-ball parity gives a further irreducible character exactly as in the previously proved sign comparison. The one kernel exhausts all nontrivial finite images, so the further image is dense. Combining this with the other infinitude tests proves the five-position restriction. Distinct listed \(b\)-values have distance at least fifteen; the [actual four-consecutive finite window](poincare-r03-the-actual-charge-zero-grid-has-dense-characters-on-every-line-and-at-most-three-finite-phases.md#2-one-true-signed-casson-line-and-at-most-three-actual-positions) on the genuine fixed \(c\)-line therefore contains at most one. Changing the sign of the actual denominator coordinate preserves this spacing and the four-consecutive property.

## 3. Exact replay additions

For the old cover calculation run only the first row \([0]\) of the literal joint sieve with the same two already frozen binary and PSL inputs. The following observer takes its `coverSource` function body (without the surrounding code fence) and the existing `binary,psl` output objects. It **does not** change the actual labels, the relators, homology ranks or exclusions. The first-stage return from `coverRow` is enriched with the displayed row observations. Then run the second block by replacing just the final `return [exact,outerExact];` of the literal [first exact sign replay](poincare-r03-exact-casson-signs-force-dense-image-at-one-formerly-eligible-actual-charge-zero-phase.md#3-standalone-exact-sign-replay). Its original verification is untouched, and this block checks fully specified tuples that the first block independently recovers from the actual orbit table.

~~~js
const strip=coverSource
 .replace('const arr=[0,0,0,0,0], f=[],g=[];',
          'const arr=[0,0,0,0,0], f=[],g=[],observed=[];')
 .replace('arr[label]++;fill.push(label===3?1:0);',
          'arr[label]++;if(a===3)observed.push(label);fill.push(label===3?1:0);')
 .replace('return {row:v.row,hist,arr,one:',
          'return {row:v.row,hist,arr,observed,one:')
 .replace('const out=use.map(i=>{const r=coverRow(data,data.Klist[i],binary,psl);',
 'const out=use.map(i=>{const V=data.Klist[i],r=coverRow(data,V,binary,psl);'
 +' const mod=(x,m)=>(x%m+m)%m;r.orbits=[12,27].flatMap(b=>V.orbits.filter(w=>mod(3-w.a,w.dA)===0&&mod(b-w.b,w.dB)===0).map(w=>({a:3,b,orders:[w.dA,w.dB],tuple:w.values.map(t=>data.G[t])})));');
const [r]=Function(strip+";return chargeZeroCoverSieve")()(binary,psl,[0]);
const want=[
 {a:3,b:12,orders:[10,10],tuple:[[0,1,4,3],[0,2,2,3],[4,0,4,4],[2,4,4,1],[0,1,4,3]]},
 {a:3,b:27,orders:[10,10],tuple:[[0,1,4,3],[0,2,2,2],[4,1,1,3],[4,4,0,4],[0,1,4,3]]}
];
if(JSON.stringify(r.row)!=="[0,0,1,0,1]"||
 r.observed.join("")!=="220221411410310".repeat(8)||
 JSON.stringify(r.orbits)!==JSON.stringify(want))throw Error("first actual signed line and unique orbits");
return {row:r.row,arr:r.arr,pattern:r.observed.join(""),orbits:r.orbits};
~~~

~~~js
const cases=[
 {a:3,b:12,orders:[10,10],tuple:[[0,1,4,3],[0,2,2,3],[4,0,4,4],[2,4,4,1],[0,1,4,3]]},
 {a:3,b:27,orders:[10,10],tuple:[[0,1,4,3],[0,2,2,2],[4,1,1,3],[4,4,0,4],[0,1,4,3]]}
];
const expect=[
 [[["-3584","1728"],["-6656","4032"]],[["3584","5312"],["6656","10688"]]],
 [[["4000","-2560"],["6688","-4096"]],[["1440","2560"],["2592","4096"]]]
];
const bounds=[[[1n,2n],[-2n,-1n]],[[0n,1n],[-2n,-1n]]];
const fsign=([a,b])=>{const u=2n*a+b,y=b,sg=x=>x>0n?1:x<0n?-1:0;
 return !u||!y||sg(u)===sg(y)?sg(u)||sg(y):sg(u*u-5n*y*y)*sg(u);
};
const result=[];
for(const [i,p] of cases.entries())for(const j of [0,1]){
 const z=[determinants.compute(p,j),determinants.compute({...p,b:p.b+30},j)];
 ck(z.every((r,k)=>!r.fail&&eq(r.dets[0],expect[i][j][k])&&eq(r.dets.slice(1),z[0].dets.slice(1))
  &&eq(r.tK,z[0].tK)&&eq(r.tR,z[0].tR)&&eq(r.oldRank,z[0].oldRank)&&eq(r.ql,z[0].ql)
  &&eq(r.traceX,j?["1","-1"]:["0","1"])),"same marked old span and orientation frames");
 ck(z[0].dets.slice(1).map(t=>fsign(t.map(BigInt))).reduce((a,b)=>a*b,1)===1,"positive two correction factors");
 const q=z[0].dets[0].map(BigInt), d=z[1].dets[0].map((x,k)=>BigInt(x)-q[k]);
 const ev=v=>q.map((x,k)=>x+v*d[k]);
 const [l,r]=bounds[i][j];
 ck(fsign(d)===1&&fsign(ev(l))===-1&&fsign(ev(r))===1,"strict consecutive signed brackets");
 result.push({base:p.b,mode:j,intercept:q.map(String),slope:d.map(String),negative:String(l),positive:String(r)});
}
return result;
~~~
