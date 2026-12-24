# The actual positive sphere-core seed has braid index four and crossing number thirty-one

For the actual marked standard-sphere core knot \(K_0\) of the fixed flat order-five parent, \(b(K_0)=4\) and \(c(K_0)=31\). This is the remaining positive seed exception in the [actual sphere-core crossing theorem](poincare-r03-the-actual-sphere-core-knots-have-one-signed-positive-braid-branch-and-exact-crossing-numbers-off-the-two-seeds.md); the [actual negative seed](poincare-r03-the-actual-negative-seed-sphere-core-knot-has-braid-index-six-and-crossing-number-forty-nine.md) has \(b=6,c=49\). The reduction here preserves the genuine \(S^3\) knot closure, not its original ten-strand axis.

## 1. Reduce the true seed by six positive Markov destabilizations

Use the exact positive ten-strand word \(P\) for the appropriate chirality of \(K_0\) from the verified marked Artin factorization. The replay below takes it to a positive four-strand word of length \(31\), after one positive Markov destabilization at each strand count \(10,9,8,7,6,5\). Each compressed row consists of cyclic rotation, deterministic commutation of nonadjacent Artin letters, and possibly one ordinary braid relation. Rotations are conjugations. At the end of a stage the extreme letter occurs only once. If it is the highest, rotate that crossing to the end and destabilize in the ordinary way. If it is the lowest, conjugation by the half twist reverses Artin indices, so the same operation at the opposite end, followed by relabeling the remaining strands in their original order, is also a positive Markov destabilization. Thus every stage is an operation on the actual oriented knot, up to the one common chirality choice already made at the seed. In particular the four-strand word gives \(b\le4,c\le31\).

## 2. Exact HOMFLY span and the independent diagram lower bound

For the genuine four-strand word the normalized HOMFLY specialization is
\[
         P(v,1)=900130v^{28}-524851v^{30}
                    +76400v^{32}-2770v^{34},
         \qquad v^{-1}P_+-vP_-=zP_0 .
\]
Use the same finite permutation-state recurrence as in the negative seed: in the framed normalization \(h_n(w)=v^{-e(w)}P_{\widehat w}(v,z)\) the Hecke relation is \(G_i^2=1+zG_i\). At \(z=1\), multiplying by \(G_i\) adds the swapped permutation and, on a descent, the unchanged permutation. The cyclic trace on a simple permutation with the value \(n\) in its final position is the trace of the deleted permutation times \(v^{-1}-v\). Otherwise if its position is \(p\), write the simple permutation braid as \(T_uG_{n-1}\cdots G_p\), with \(u\) the shortened permutation. Move \(G_{n-1}\) to the end by cyclicity of the trace; positive stabilization gives \(v^{-1}\) times the smaller trace on \(T_uG_{n-2}\cdots G_p\). This proves the terminating recurrence from the skein and actual Markov identities. Specializing cannot introduce a new \(v\)-exponent of the full polynomial. The two nonzero extreme coefficients therefore give \(v\)-span at least six. [Morton, Theorem 1 and Corollaries 1 and 3, printed pp. 107–108](https://www.liverpool.ac.uk/~su14/papers/seifertcircles.pdf#page=1) give at least four strands in any braid and at least four Seifert circles in **any** diagram. The [actual fibre genus](poincare-r03-every-actual-sphere-filling-core-knot-is-fibered-and-has-its-exact-linear-genus.md) is \(14\) at \(k=0\), so the Seifert algorithm gives \(28\le1+c-s\), where \(s\) is the number of Seifert circles. Consequently \(c\ge31\), and both bounds are attained by the actual four-strand positive word.

The following exact replay uses zero-based Artin-word positions in the move lists. Direction \(0\) sorts commuting neighbors ascending by repeated exchanges; direction \(1\) sorts them descending. A relation index \(-1\) means no three-letter move at that row.

~~~js
const P=[1,2,1,3,2,1,4,3,2,1,5,4,3,2,6,5,4,3,2,7,6,5,4,3,8,7,6,5,9,8,7,6,5,5,7,9,8];
const moves=[[10,[[26,1,0],[0,0,-1]]],[9,[[25,0,0],[20,1,33],[11,0,33],[16,1,15],[0,0,27],[0,1,0],[1,0,33],[0,0,26],[30,1,3],[0,0,5],[3,1,0],[0,0,-1]]],[8,[[16,1,0],[11,0,32],[9,1,24],[0,0,26],[1,0,32],[0,0,25],[32,1,5],[0,0,4],[0,0,3],[0,0,2],[0,0,28],[0,0,28],[1,1,1],[0,0,27],[1,0,26],[0,1,6],[34,0,6],[0,0,5],[0,0,4],[0,0,12],[0,0,12],[2,1,2],[0,0,11],[1,1,1],[0,0,11],[1,1,0],[0,0,-1]]],[7,[[0,1,0],[2,0,31],[0,0,8],[0,0,10],[0,0,13],[0,0,18],[0,0,18],[16,1,23],[0,1,22],[1,0,11],[0,0,2],[0,0,9],[0,0,2],[6,0,6],[33,0,5],[0,0,15],[0,0,14],[0,0,30],[1,1,4],[0,0,29],[3,1,1],[0,0,0],[0,0,-1]]],[6,[[0,1,22],[12,0,6],[0,0,12],[9,1,30],[20,0,0],[13,1,30],[0,0,-1]]],[5,[[0,0,22],[0,0,23],[0,0,24],[0,0,1],[0,0,27],[0,0,2],[30,1,29],[4,0,0],[28,1,29],[0,0,6],[0,0,7],[0,0,8],[0,1,27],[24,0,2],[0,0,1],[0,0,8],[0,0,9],[0,0,0],[12,1,29],[5,0,3],[27,1,29],[0,0,-1]]]];
const target=[1,2,3,2,2,2,1,2,3,2,3,2,3,3,2,1,2,3,3,2,3,2,1,2,2,2,2,3,3,2,1];
const rot=(w,k)=>w.slice(k).concat(w.slice(0,k));
function commute(w,d){
  for(let changed=true;changed;){
    changed=false;
    for(let i=0;i+1<w.length;i++)
      if(Math.abs(w[i]-w[i+1])>1 && (d ? w[i]<w[i+1] : w[i]>w[i+1])){
        [w[i],w[i+1]]=[w[i+1],w[i]];changed=true;
      }
  }
  return w;
}
let w=P.slice(),n=10;const removed=[];
for(const [source,stages] of moves){
  if(n!==source)throw Error("strand count");
  for(const [k,d,j] of stages){
    if(k<0||k>=w.length||d<0||d>1)throw Error("rotation/direction");
    w=commute(rot(w,k),d);
    if(j>=0){
      if(j+2>=w.length||w[j]!==w[j+2]||Math.abs(w[j]-w[j+1])!==1)throw Error("Artin");
      w.splice(j,3,w[j+1],w[j],w[j+1]);
    }
  }
  const high=w.filter(i=>i===n-1).length===1,extreme=high?n-1:1;
  if(w.filter(i=>i===extreme).length!==1)throw Error("Markov");
  removed.push(extreme);
  w=rot(w,(w.indexOf(extreme)+1)%w.length).slice(0,-1).map(i=>i-(high?0:1));
  n--;
}
if(n!==4||JSON.stringify(w)!==JSON.stringify(target)||w.length!==31)throw Error("final word");

const id=n=>Array.from({length:n},(_,i)=>i+1).join("");
const add=(P,e,c)=>P.set(e,(P.get(e)||0n)+c);
const sum=(P,Q,k,c)=>{for(const [e,v] of Q)add(P,e+k,c*v);};
function product(S,i){
  const R=new Map();
  for(const [key,c] of S){
    const a=key.split("");
    if(a[i-1]>a[i])add(R,key,c);
    [a[i-1],a[i]]=[a[i],a[i-1]];
    add(R,a.join(""),c);
  }
  return R;
}
const memo=new Map([["1",new Map([[0,1n]])]]);
function trace(p){
  if(memo.has(p))return memo.get(p);
  const n=p.length,j=p.indexOf(String(n)),u=p.replace(String(n),"");
  const R=new Map();
  if(j===n-1){sum(R,trace(u),-1,1n);sum(R,trace(u),1,-1n);}
  else{
    let S=new Map([[u,1n]]);
    for(let i=n-2;i>=j+1;i--)S=product(S,i);
    for(const [v,c] of S)sum(R,trace(v),-1,c);
  }
  memo.set(p,R);return R;
}
let Q=new Map([[id(n),1n]]);
for(const i of w)Q=product(Q,i);
const P01=new Map();
for(const [v,c] of Q)sum(P01,trace(v),w.length,c);
const ans=[...P01].filter(([e,c])=>c).sort((a,b)=>a[0]-b[0]).map(([e,c])=>[e,String(c)]);
const want=[[28,"900130"],[30,"-524851"],[32,"76400"],[34,"-2770"]];
if(JSON.stringify(ans)!==JSON.stringify(want))throw Error("HOMFLY");
console.log({removed,n,length:w.length,polynomial:ans});
~~~