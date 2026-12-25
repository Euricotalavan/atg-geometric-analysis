# The actual width-nine mixed theta octagon has a short root register and a hyperbolic cusp obstruction

Keep the actual connected mixed light theta selection of the specified \(29\)-contact branch. For an old bank measured at opposite width nine, use the [genuine locally diskbusting atlas](poincare-r03-the-actual-first-bank-light-theta-atlas-has-two-thousand-locally-diskbusting-rows-per-traversal.md) and its [physically based same-cuff words](poincare-r03-the-actual-octagon-is-a-common-exact-same-cuff-intersection-in-every-connected-nine-nine-mixed-theta-chart.md). In **each** selected traversal order, all 2000 local rows have root-free bigon cuffs in the actual free group of that old cut bank. The actual octagon cuff has maximal root degree one, two or three, with respective counts \(1536,224,240\). Every proper octagon root is primitive in that old free group. If even one nonunit octagon row occurs as part of a supplied full actual chart, its genuine three-cuff triangle drill cannot have complete finite-volume hyperbolic interior. This is an obstruction before restoration, not a realization of the full chart or a classification of the remaining charts.

## 1. The genuine words and root degrees

Use the actual \(P_a,S\) based-word check at each common cuff corner of the linked same-cuff theorem, with the identical retained old \(A_1,A_2\) basis of the true cut bank. It reports the full signed physical cuff word, with no choice of a different path after folding. To compute its maximal positive power, freely reduce in that old free group and remove cancelling first/last pairs. A nontrivial cyclically reduced word is a \(d\)-th power precisely when its cyclically reduced string is the literal repetition of a block \(d\) times: cyclically reduce a proposed root; its nonempty initial conjugating tail would survive outside the cyclically reduced power, so the remaining cyclic word is a repetition. Changing the basepoint or direction affects only conjugacy or inversion and not the degree. Thus the short signed words directly give old actual element powers, independently of whether the same element is primitive in a pants subgroup.

The exact per-order table is
\[
\begin{array}{c|rrr}
\text{true cuff}&\text{maximal degree }1&2&3\\\hline
\text{bigon at }0&2000&0&0\\
\text{bigon at }1&2000&0&0\\
e&1536&224&240 .
\end{array}
\]
For \(e\) the degree-two rows split as 128 with cyclic root length one and 96 with length two; the degree-three rows as 192 and 48. At length two the root uses the two different old names with arbitrary indicated signs. Every root on these lists is primitive in the true cut bank: a length-one root is a signed basis letter, and a length-two root is the result of a signed Nielsen multiplication using the other actual basis letter. The exact degree-two and degree-three witness controls for each traversal are in §3. The counts concern labelled one-bank rows, not counts of full originals.

## 2. True joint integrality and the genuine hyperbolic cusp veto

In a **supplied full** \(9/9\) chart the two readings refer to the identical actual \(e\), though they use their own old cut banks. The actual \(e\) is nonseparating in the level, since its two connected shores \(N,S\) are still joined through their two other actual cuffs after cutting \(e\). Its integral class is therefore primitive. The true integral homology-sphere Mayer–Vietoris map
\[
                     H_1(\Sigma;\mathbb Z)\ \cong\ H_1(A;\mathbb Z)\oplus H_1(B;\mathbb Z)
\]
is an isomorphism. If the genuine degrees \(d_A,d_B\) on the two old cut banks shared a divisor \(>1\), the images of this one class in both full old banks would be divisible by it: the actual powers in the cut banks give that divisibility also under the actual reattachment inclusions. This contradicts primitivity. Hence a full \(9/9\) chart has \(\gcd(d_A,d_B)=1\); its simultaneous nonunit orders can only be \((2,3)\) or \((3,2)\). No existence of either pair is claimed.

Now take a supplied full chart with a width-nine side and a genuine old root \(h^d=e\), \(d>1\), on that side. Use the [actual injected triangle drill](poincare-r03-a-connected-actual-three-contact-interface-gives-an-injected-marked-triangle-drill.md), with the same actual physical cuff longitude \(e\) (not assumed homologically preferred) and actual restoring meridian \(\mu_e\). This drill injects that old cut bank and the real peripheral \(T_e=\langle e,\mu_e\rangle\). With basing in the old cuff sector, its triangle-exponent homomorphism is zero on the old bank and \(1\) or \(-1\) on the actual \(\mu_e\). Its kernel on this true peripheral is exactly \(\langle e\rangle\). Thus \(h\notin T_e\): otherwise \(h=e^m\), giving \(dm=1\) in the actual injective peripheral.

Suppose that the interior of this genuine drill were complete finite-volume hyperbolic. The real torus end then identifies with a rank-two horocusp, by the [finite-volume cusp decomposition, Thurston Proposition 5.11.1, chapter PDF physical p. 34](https://library.slmath.org/books/gt3m/PDF/5.pdf#page=34). Its peripheral group is the stabilizer of a chosen lifted horoball of an embedded end neighborhood. Indeed deck translates of the lift are disjoint or equal, and the stabilizer is precisely the group of that covered end. The faithful holonomy sends the nontrivial \(e\) to a parabolic with the unique ideal point of that horoball. Since \(h^d=e\), the holonomy of \(h\) commutes with it and fixes that same point. The \(h\)-translate of the horoball is another open horoball with the same centre, so these two horoballs intersect. They must be equal, forcing \(h\in T_e\), a contradiction. This proves the nonhyperbolic-parent obstruction without claiming anything about essential tori after the real meridian fillings or about the original group. A root-free row does not conversely certify hyperbolicity.

## 3. Exact checked extension to the genuine based-cuff replay

Use the literal final replay in §3 of the linked same-cuff theorem, keeping its exact earlier patches and all physical paths unchanged. Make only the three following replacements; every earlier assertion still executes. The last control compares actual cyclic reductions as well as the four exact power/length rows.

1. Replace the unique occurrence of `function cuffCase(B,base,bSlot,parts,s,names,match,outside){` by:

~~~js
const cuffRoots={};
function maximalRoot(w){
 let v=[];
 for(const g of w){if(v.at(-1)===-g)v.pop();else v.push(g);}
 while(v.length>=2&&v[0]===-v.at(-1))v=v.slice(1,-1);
 assert(v.length,"actual cuff is nontrivial");
 for(let k=1;k<=v.length;k++)
   if(v.length%k===0&&v.every((g,i)=>g===v[i%k]))
     return [v.length/k,v.slice(0,k),v];
 throw Error("missing maximal literal root");
}
function cuffCase(B,base,bSlot,parts,s,names,match,outside){
~~~

2. Replace the unique occurrence of `ans[where]=productRank(PP,SS);` by:

~~~js
ans[where]=productRank(PP,SS);
   const [d,h,red]=maximalRoot(word),id=B.join()+"c"+where;
   const r=cuffRoots[id]??={hist:[0,0,0],lengths:{"2":[0,0],"3":[0,0]},control:{}};
   assert(d>=1&&d<=3,"actual local root degree");
   r.hist[d-1]++;
   if(d>1){
     assert(where===2&&(h.length===1||
            (h.length===2&&Math.abs(h[0])!==Math.abs(h[1]))),"true primitive root");
     r.lengths[d][h.length-1]++;
     if(!r.control[d])r.control[d]={word,red};
   }
~~~

3. Replace the unique final occurrence of `return histAll;` by:

~~~js
const expectedControls=[
  {"2":{"word":[-1,-2,2,2,1,2,1,1],"red":[2,1,2,1]},
   "3":{"word":[2,1,2,1,2,1],"red":[2,1,2,1,2,1]}},
  {"2":{"word":[-1,-1,-2,-1,-2,-2,2,1],"red":[-1,-2,-1,-2]},
   "3":{"word":[-1,-2,-2,-2,-1,1,1],"red":[-2,-2,-2]}}
];
for(const [j,b] of ["0,1,2","0,2,1"].entries()){
  for(const i of [0,1])assert(JSON.stringify(cuffRoots[b+"c"+i].hist)==="[2000,0,0]","genuine bigon root-free");
  const e=cuffRoots[b+"c2"];
  assert(JSON.stringify(e.hist)==="[1536,224,240]","genuine octagon root table");
  assert(JSON.stringify(e.lengths)==='{"2":[128,96],"3":[192,48]}',"genuine primitive-root lengths");
  assert(JSON.stringify(e.control)===JSON.stringify(expectedControls[j]),"genuine actual full-word root controls");
}
return cuffRoots;
~~~
