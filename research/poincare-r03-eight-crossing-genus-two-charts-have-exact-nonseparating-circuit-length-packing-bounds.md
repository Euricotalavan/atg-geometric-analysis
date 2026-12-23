# Eight-crossing genus-two charts have exact nonseparating-circuit length bounds

Use the actual oriented genus-two null-homologous filling **geodesic** of the [twenty-five eight-crossing marked charts](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). Thus the metric is smooth strictly negatively curved, and the genuine trace has precisely eight ordinary transverse double points, with no other contacts or shared stretches. If \(\sigma\) is the ordinary systole, every chart gives \(\ell(c)>4\sigma\). The eight specifically listed charts have the stronger lower bounds \(\ell(c)>m\sigma\) with \(m\) below; among them three give \(5\sigma\). This is independent of Heegaard distance and does not assert that any listed mass is optimal, that any auxiliary metric exists, or that any original chart is impossible by topology.

## 1. Actual circuit coefficients and stricter rows

In a chart use its sixteen actual oriented edge strips and the original physical crossing vertices. A circuit certificate is a list of edge subsets with positive integer weights, all divided by a common positive integer denominator. Every used edge subset is a connected 2-regular graph on its participating vertices, hence represents an actual embedded circle in the old trace. The exact checks also show that deleting its edge adjacencies leaves the **actual face dual connected**. Thus the circle is nonseparating on the original surface: true face interiors connect through the other edge interiors, and each point in the complement of the circle can locally reach a face interior without crossing it. In particular the original free class is essential. The integral edge capacity in the certificate is no more than the denominator on any old physical edge. Hence the certificate's weighted sum of circuit lengths is at most the actual old length, and its sum of weights is the certified mass.

Every listed circuit is a proper subset of the original edges, with the registered temporal directions untouched. If its corner were straight at every actual vertex, including the closing one, it would follow the old entire temporal period or its reverse; ordinary transverse crossings and the absence of shared stretches force the same actual continuation at each vertex. But the displayed circuits omit at least one old edge. A true nonstraight corner can be shortened locally in a convex Riemannian disk without changing its essential free class. So each old circuit has length strictly greater than \(\sigma\). The weighted sum gives the asserted strict inequality with the certificate mass. This is the same physical principle as the [seven-crossing nonseparating packs](poincare-r03-seven-crossing-genus-two-null-traces-pack-four-actual-essential-systems-and-force-length-above-four-systoles.md), with separate exact incidence data.

The 17 other rows in the old catalogue have mass 4 in the certificate below. The eight stronger rows are:

| Actual temporal word | Old rotation mask | Certified mass |
|---|---:|---:|
| 0120324513647657 | 45 | 9/2 |
| 0120341546736257 | 68 | 13/3 |
| 0120341563764257 | 68 | 13/3 |
| 0120341563765247 | 21 | 5 |
| 0120341567465273 | 106 | 5 |
| 0120345263157647 | 18 | 9/2 |
| 0120345263761547 | 53 | 5 |
| 0120345617426375 | 45 | 13/3 |

## 2. Exact verification on the old physical rotations

Each input row is \([\text{word:mask},\text{denominator},\text{weighted circuits}]\). Within it a weighted circuit is \([\text{edge mask},\text{integer weight}]\), where bit \(i\) names the original temporal edge \(i\). The data were found by a packing search but **all** validity conditions in this proof are the following integer checks. The input keys are exactly the twenty-five rows of the previously exhaustive actual compiler. No optimization result enters the proof.

~~~js
const data=[["0120324354657617:84",2,[[7,1],[28,1],[18569,1],[112,1],[21026,1],[448,1],[1792,1],[7168,1]]],["0120324356157467:20",2,[[7,1],[19968,1],[21026,1],[28,1],[112,1],[8640,1],[14592,1],[1161,1]]],["0120324356157467:66",2,[[7,1],[28,1],[112,1],[18688,1],[6336,1],[1792,1],[21026,1],[1161,1]]],["0120324356176475:20",2,[[7,1],[9250,1],[28,1],[112,1],[905,1],[4544,1],[3584,1],[14336,1]]],["0120324513647657:45",2,[[1584,1],[226,1],[28,1],[265,1],[18496,1],[9088,1],[7168,1],[7,1],[28672,1]]],["0120324516537467:98",2,[[28,1],[7,1],[226,1],[896,1],[18697,1],[8768,1],[6192,1],[28672,1]]],["0120324516746357:98",2,[[12672,1],[28,1],[226,1],[7,1],[4361,1],[8304,1],[3584,2]]],["0120324563571476:52",1,[[32995,1],[14336,1],[28,1],[18176,1]]],["0120324567135476:52",1,[[15872,1],[28,1],[16640,1],[32995,1]]],["0120341546726357:42",1,[[33795,1],[6156,1],[8304,1],[17280,1]]],["0120341546736257:68",3,[[7,1],[57,1],[4380,1],[12672,1],[6194,1],[224,1],[8258,1],[3584,2],[33800,1],[49217,1],[57348,1],[17280,1]]],["0120341562475376:91",2,[[450,1],[540,1],[17632,1],[57,1],[18176,1],[14336,2],[7,1]]],["0120341562735746:91",2,[[450,1],[16608,1],[7,1],[57,1],[7168,2],[25344,1],[8732,1]]],["0120341563725746:106",1,[[28800,1],[1548,1],[2114,1],[33073,1]]],["0120341563764257:68",3,[[7,1],[8258,1],[4124,1],[17280,1],[57,1],[2272,1],[14464,1],[1792,1],[3600,1],[34056,1],[4130,1],[57348,1],[49217,1]]],["0120341563765247:21",1,[[16912,1],[34056,1],[4162,1],[2176,1],[8229,1]]],["0120341567435276:36",2,[[7,1],[6156,1],[2121,1],[1040,2],[17120,1],[16640,1],[5026,1]]],["0120341567465273:106",1,[[32776,1],[3168,1],[16912,1],[7,1],[12672,1]]],["0120345263157647:18",2,[[7,1],[1090,1],[1584,1],[521,1],[8464,1],[18464,1],[396,1],[6336,1],[28672,1]]],["0120345263157647:53",1,[[901,1],[34872,1],[1090,1],[28672,1]]],["0120345263761547:53",1,[[4162,1],[8224,1],[2313,1],[16912,1],[33924,1]]],["0120345265137647:18",2,[[7,1],[1033,1],[1038,1],[8480,1],[8416,1],[448,1],[18448,2]]],["0120345265137647:100",2,[[7,1],[1038,1],[14352,1],[1584,1],[448,2],[18985,1],[28672,1]]],["0120345267431576:34",2,[[7,1],[2057,1],[1040,2],[992,1],[2062,1],[16640,1],[17120,1]]],["0120345617426375:45",3,[[3168,1],[7184,1],[6156,1],[32961,1],[8720,1],[12672,1],[16832,1],[1794,1],[16928,1],[32824,1],[7,2],[57352,1]]]];
const N=16,D=32;
const flip=d=>(d+(d%2?D-3:3))%D;
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
const ids=["0120324354657617:84","0120324356157467:20","0120324356157467:66","0120324356176475:20","0120324513647657:45","0120324516537467:98","0120324516746357:98","0120324563571476:52","0120324567135476:52","0120341546726357:42","0120341546736257:68","0120341562475376:91","0120341562735746:91","0120341563725746:106","0120341563764257:68","0120341563765247:21","0120341567435276:36","0120341567465273:106","0120345263157647:18","0120345263157647:53","0120345263761547:53","0120345265137647:18","0120345265137647:100","0120345267431576:34","0120345617426375:45"];
if(JSON.stringify(data.map(x=>x[0]))!==JSON.stringify(ids))throw Error("compiled row alignment");
const hist={};
for(const [id,den,cycles] of data){
 const [word,s]=id.split(":"),w=[...word].map(Number),mask=+s;
 const R=[];
 for(let x=0;x<8;x++){
  const p=w.indexOf(x),q=w.lastIndexOf(x),r=(mask>>x&1)?[2*p,2*q+1,2*p+1,2*q]:[2*p,2*q,2*p+1,2*q+1];
  r.forEach((d,i)=>R[d]=r[(i+1)%4]);
 }
 const face=Array(D).fill(-1);let nf=0;
 for(let d=0;d<D;d++)if(face[d]<0){
  let z=d;do{face[z]=nf;z=R[flip(z)];}while(z!==d);nf++;
 }
 if(nf!==6)throw Error("unmarked chart");
 const load=Array(N).fill(0);let sum=0;
 for(const [p,m] of cycles){
  if(!Number.isInteger(m)||m<=0||p<=0||p>=65535)throw Error("not a positive proper circuit");
  const V=Array.from({length:8},()=>[]),inCycle=i=>p>>i&1;
  for(let i=0;i<N;i++)if(inCycle(i)){
   const a=w[i],b=w[(i+1)%N];load[i]+=m;V[a].push(b);V[b].push(a);
  }
  if(V.some(a=>a.length!==0&&a.length!==2))throw Error("not a real simple circuit");
  const seen=new Set([V.findIndex(a=>a.length>0)]);
  for(const a of seen)for(const b of V[a])seen.add(b);
  if(seen.size!==V.filter(a=>a.length>0).length)throw Error("disconnected");
  const P=new Set([0]);
  for(const a of P)for(let i=0;i<N;i++)if(!inCycle(i)){
   const b=face[2*i],c=face[flip(2*i)];if(a===b)P.add(c);if(a===c)P.add(b);
  }
  if(P.size!==nf)throw Error("separating");
  sum+=m;
 }
 if(load.some(x=>x>den))throw Error("bad edge capacity");
 const key=den===1?String(sum):sum%den===0?String(sum/den):sum+"/"+den;
 hist[key]=(hist[key]??0)+1;
}
if(data.length!==25||hist["4"]!==17||hist["13/3"]!==3||hist["9/2"]!==2||hist["5"]!==3)
 throw Error("chart masses");
console.log(hist);
~~~