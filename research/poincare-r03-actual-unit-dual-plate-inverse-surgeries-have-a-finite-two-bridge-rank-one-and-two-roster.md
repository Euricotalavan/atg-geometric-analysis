# Actual unit dual-plate inverse surgeries of rational reduced rank one or two have a finite two-bridge roster

Keep a genuine cap with a physical dual-plate annulus of absolute winding one, as in the [real unit-annulus bridge construction, §1](poincare-r03-a-genuine-unit-dual-plate-annulus-would-make-the-mixed-rank-two-opposite-a-two-bridge-surgery.md#1-exhibit-both-actual-trivial-tangles-in-the-unit-comparison). This includes the actual primitive opposite-lid equality branch \(g(K)=p\) with genuine interface injection when its restoring knot is fibred, by the [general marked equality theorem](poincare-r03-minimal-actual-unit-opposite-lid-genus-forces-many-marked-dual-annuli.md). The genuine unit replacement puts the **specified inverse core** in actual two-bridge position in the known sphere. Orient the actual inverse surgery positively, mirroring the inverse core if the physical orientation requires it. Then the following is the complete list of inverse knots for rational reduced rank one or two:
\[
\begin{array}{c|c|r|r|r}
\dim_{\mathbb Q}HF^+_{\rm red}(X) & J &d(X)&\lambda(X)&\chi_{\rm red}(X)\\ \hline
1&K(3,1)&0&1&1\\
1&K(5,2)&0&-1&-1\\
1&K(7,2)&-2&2&1\\ \hline
2&K(5,4)&-2&3&2\\
2&K(7,3)&0&2&2\\
2&K(9,2),K(9,4)&0&-2&-2\\
2&K(11,2)&-2&3&2\\
2&K(11,7)&-2&-1&-2
\end{array}
\]
The knots and their signs are in Rasmussen's Schubert lens convention: \(K(n,1)\) is the left-hand \((2,n)\) torus knot. The table describes actual restrictions of the marked inverse construction and the actual Floer ranks of the indicated signed surgeries. It does not assert that the rows arise from any supplied caps, and no rank bound on arbitrary opposites is claimed. In the unit physical branch it in particular excludes all mixed-parity rational rank-two opposites. At rank one it identifies the opposite as one of the actual oriented Brieskorn spaces \(-\Sigma(2,3,7),+\Sigma(2,3,7),-\Sigma(2,3,11)\) in the \(+1\) inverse orientation, respectively.

## 1. The exact signed two-bridge surgery calculation

Use [Schubert, Sätze 4 and 6, physical PDF pp. 12–15](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/schubert2.pdf#page=12) and [Rasmussen, Proposition 2.1 and §2.1, physical PDF pp. 3–4](https://msp.org/agt/2002/2-2/agt-v2-n2-p05-p.pdf#page=3) for the actual two-bridge classification and normal form. Schubert explicitly reduces the odd parameter modulo the odd lens order in Satz 6. The determinant is the order \(P\) of the true branched lens; in a fixed orientation the slope parameter \(Q\) is a unit modulo \(P\), identified only with \(Q^{-1}\) for this enumeration. Negation gives the mirror, not a new free choice of chirality. For an odd representative \(q\) of \(Q\bmod P\) with \(-P<q<P\), set
\[
 E_i=\sum_{j=1}^i(-1)^{\lfloor jq/P\rfloor}\quad (E_0=0),\qquad
 \sigma_R=-E_{P-1},\qquad
 \Delta_J(t)=\sum_{i=0}^{P-1}(-1)^i t^{E_i-E_{P-1}/2}.
\]
These are [Rasmussen, Lemma 3.4 and Propositions 3.5–3.6, physical pp. 9 and 15–16](https://msp.org/agt/2002/2-2/agt-v2-n2-p05-p.pdf#page=9): the sign in the sum normalizes \(\Delta_J(1)=1\), and the signature is first minus last Alexander level. In this convention \(\sigma_R\) is negative on the left trefoil, opposite to the convention of [Ozsváth–Szabó, Theorem 1.3, physical PDF p. 6](https://msp.org/gt/2003/7-1/gt-v7-n1-p06-p.pdf#page=6).

Put \(t_s=\sum_{j>s}(j-s)[t^j]\Delta_J\) for \(s\ge0\), and \(h_s=\max(0,\lceil(|\sigma_R|/2-s)/2\rceil)\). The actual zero-surgery groups used in [Rasmussen, Proposition 5.2, physical PDF p. 27](https://msp.org/agt/2002/2-2/agt-v2-n2-p05-p.pdf#page=27) have a common stable \(Q_s\) and the torus summand of rank \(h_s\). In the normalized torsion convention used here the stable rank is \(|t_s-h_s|\): for \(\sigma_R\ge0\) (nonpositive Ozsváth–Szabó signature), use [Ozsváth–Szabó, Theorem 1.4, equation (2), physical PDF p. 7](https://msp.org/gt/2003/7-1/gt-v7-n1-p06-p.pdf#page=7), and the explicit large-surgery \(A_s^+\) identification in its proof on physical pp. 23–24. In that orientation the reduced stable group is precisely Rasmussen's \(Q_s\) by [his Theorem 4.1, physical p. 17](https://msp.org/agt/2002/2-2/agt-v2-n2-p05-p.pdf#page=17). The magnitude is unchanged by mirror, which preserves the normalized Alexander polynomial and \(|\sigma_R|\), as in the use of that same \(Q_s\) in [Rasmussen, proof of Lemma 5.1, physical p. 29](https://msp.org/agt/2002/2-2/agt-v2-n2-p05-p.pdf#page=29). This uses the normalized rank comparison, not a transfer of a signed torsion symbol between the two conventions.

In the actual \(+1\) surgery all indices belong to one residue and its representative is zero. Rasmussen's integral split gives rational reduced rank
\[
 |t_0-h_0|+2\sum_{s>0}|t_s-h_s|
       +2\sum_{s>0}h_s+\mathbf1_{\sigma_R<0}h_0 .
\]
At signature zero \(h_0=0\), so its endpoint convention is immaterial. His [Corollary 1, physical PDF p. 2](https://msp.org/agt/2002/2-2/agt-v2-n2-p05-p.pdf#page=2) gives \(d=\min(0,-2\lceil\sigma_R/4\rceil)\). Casson's actual signed unit formula gives \(\lambda=t_0+2\sum_{s>0}t_s\), and the Ozsváth–Szabó identity gives \(\chi_{\rm red}=\lambda+d/2\).

The rank expression shows that if the rank is at most two, \(\sigma_R\ge6\) is impossible (there are at least two positive \(h_s\)'s), and \(\sigma_R\le-4\) is impossible (already \(h_0+2h_1\ge3\)). Thus \(d\in\{0,-2\}\) and the true unit-cone exponent \(V_0=-d/2\) is at most one. In the ordinary [centred unit cone, Gainullin Corollary 14 and Proposition 16](https://arxiv.org/pdf/1411.1275#page=11), if the rank is \(r\le2\), then \(r_0+2\sum_{s>0}(r_s+V_s)=r\), where \(r_s\) counts the finite \(A_s^+\) quotient. Since \(t_s=V_s+\chi(R_s)\), the signed number \(S=t_0+2\sum_{s>0}(-1)^s t_s\) differs from \(V_0\) by at most \(r\), so \(-2\le S\le3\). Evaluating the discrete second difference at \(-1\) gives \(P=|\Delta_J(-1)|=|1-4S|\le11\). The unknot gives rank zero, so it is omitted. This is an exhaustiveness bound on the actual two-bridge parameters, not a census of selected knots.

## 2. Run the exact small oriented census

For each \(P=3,5,7,9,11\), the finite loop below keeps one residue under inversion but does not identify a reflection. It uses just the primary exact recurrences and signed rank/surgery formulas above. The column order of a printed row is \(P,Q,\sigma_R,r,d,\lambda,\chi_{\rm red}\).

~~~js
const want = [
  [3,1,-2,1,0,1,1], [5,2,0,1,0,-1,-1], [5,4,4,2,-2,3,2],
  [7,2,2,1,-2,2,1], [7,3,-2,2,0,2,2],
  [9,2,0,2,0,-2,-2], [9,4,0,2,0,-2,-2],
  [11,2,2,2,-2,3,2], [11,7,2,2,-2,-1,-2]
];
const gcd=(a,b)=> b ? gcd(b,a%b) : a;
const sum=x=>x.reduce((a,b)=>a+b,0);
const rows=[];
let all=0;
for(const P of [3,5,7,9,11]){
  const seen=new Set;
  for(let Q=1;Q<P;Q++){
    if(gcd(P,Q)!==1||seen.has(Q))continue;
    seen.add(Q);
    seen.add(Array.from({length:P},(_,s)=>s).find(s=>s*Q%P===1));
    all++;
    const q=Q%2===1 ? Q : Q-P, E=[0];
    for(let i=1;i<P;i++)E.push(E[i-1]+(-1)**Math.floor(i*q/P));
    const sig=-E[P-1], a=new Map();
    for(let i=0;i<P;i++){
      const j=E[i]-E[P-1]/2;
      if(!Number.isInteger(j))throw Error("Alexander centering");
      a.set(j,(a.get(j)||0)+(-1)**i);
    }
    if(sum([...a.values()])!==1||Math.abs(sum([...a].map(([j,b])=>(-1)**j*b)))!==P)
      throw Error("normalization");
    for(const [j,b] of a)if((a.get(-j)||0)!==b)throw Error("reciprocity");
    const I=Array.from({length:P},(_,i)=>i);
    const h=I.map(s=>Math.max(0,Math.ceil((Math.abs(sig)/2-s)/2)));
    const t=I.map(s=>sum([...a].filter(([j])=>j>s).map(([j,b])=>(j-s)*b)));
    const b=t.map((x,s)=>Math.abs(x-h[s]));
    const r=b[0]+2*sum(b.slice(1))+2*sum(h.slice(1))+(sig<0?h[0]:0);
    const d=Math.min(0,-2*Math.ceil(sig/4)), l=t[0]+2*sum(t.slice(1));
    if(r===1||r===2)rows.push([P,Q,sig,r,d,l,l+d/2]);
  }
}
if(all!==19||JSON.stringify(rows)!==JSON.stringify(want))throw Error("unit roster");
console.log(JSON.stringify(rows));
~~~

The displayed rank-one topological identifications preserve the actual \(+1\) inverse orientation. Rasmussen's convention gives the left-hand trefoil \(K(3,1)\); \(K(5,2)=K(5,3)\) is the [figure-eight, Rasmussen Fig. 4, physical p. 6](https://msp.org/agt/2002/2-2/agt-v2-n2-p05-p.pdf#page=6). Their actual \(+1\) fillings are the opposite orientations of \(\Sigma(2,3,7)\) as fixed in the [marked unit-annular surgery sign check, §3](poincare-r03-an-actual-order-three-rank-one-opposite-is-the-marked-seven-brieskorn-sphere.md#3-apply-the-rank-one-floer-constraint-to-the-actual-inverse-surgery). For \(P=7\) the only two Schubert classes up to mirror are the genus-three torus case and the actual genus-one twist knot \(5_2\); the latter identification also follows from the rational thin \(HFK\) table and the [Baldwin–Sivek detection, Theorem 1.3 and Table 1, physical pp. 3–4](https://arxiv.org/pdf/2208.03307#page=3). In their orientation the latter has top Maslov grade \(2\) at Alexander \(1\), so has positive Ozsváth–Szabó signature by Theorem 1.3 above, hence negative Rasmussen signature. Thus the table's \(K(7,2)\) with \(\sigma_R=2\) is its mirror. [Baldwin–Sivek, Theorem 1.12, physical p. 8](https://arxiv.org/pdf/2208.03307#page=8) gives \(S^3_{-1}(5_2)=+\Sigma(2,3,11)\). Mirroring gives the asserted \(+1\) identification on the actual inverse \(K(7,2)\).