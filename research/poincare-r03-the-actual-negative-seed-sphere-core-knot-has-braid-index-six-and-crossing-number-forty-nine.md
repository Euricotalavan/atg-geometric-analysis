# The actual negative sphere-core seed has braid index six and crossing number forty-nine

For the actual marked sphere-core knot \(K_{-1}\), the exceptional negative seed in the [order-five sphere-core braid family](poincare-r03-the-actual-sphere-core-knots-have-one-signed-positive-braid-branch-and-exact-crossing-numbers-off-the-two-seeds.md), one has \(b(K_{-1})=6\) and \(c(K_{-1})=49\). The certificate changes the number of strands by actual positive Markov destabilizations after choosing the mirror with the positive word \(Q\); it no longer identifies the original ten-strand braid axis. No claim is made about the other seed \(K_0\).

## 1. Four literal positive Markov destabilizations

Use the previous exact positive ten-strand word \(Q\) for the appropriate mirror of the physical \(K_{-1}\). The replay below gives an actual six-strand positive braid of length 49, with the same closure: it uses only commutations of nonadjacent Artin letters, the ordinary three-letter braid relation, cyclic rotation and deletion of a unique *highest* Artin letter. Each deletion is valid because cyclic rotation puts that unique last-strand crossing at the end, all other letters are from the smaller braid group, and the resulting positive Markov destabilization preserves the oriented knot closure in \(S^3\). Each rotation itself changes the word only by braid conjugacy. The four verified deletions are at highest indices 9, 8, 7, 6 in that order. They are not claimed to preserve the auxiliary axis.

## 2. Exact specialized HOMFLY and both lower bounds

Normalize the ordinary HOMFLY polynomial by \(v^{-1}P_+-vP_-=zP_0\), \(P_{\rm unknot}=1\). Write \(h_n(w)=v^{-e(w)}P_{\widehat w}(v,z)\) for the framed braid trace, where \(e(w)\) is the signed exponent. The skein formula gives \(G_i-G_i^{-1}=z\), equivalently \(G_i^2=1+zG_i\), and the trace is cyclic. On adding a separated last strand, \(h_{n+1}(w)=(v^{-1}-v)h_n(w)/z\); on positive last-strand stabilization, \(h_{n+1}(wG_n)=v^{-1}h_n(w)\). The one-line permutations encode positive reduced braid words: appending \(G_i\) swaps entries \(i,i+1\), and on a descent contributes the further term \(z\) times the unchanged state by the quadratic relation. Reduced expressions for each permutation give the same element by the ordinary adjacent Coxeter braid relations.

All arithmetic below is at \(z=1\), which can only remove, not introduce, a \(v\)-exponent of the full Laurent polynomial. For any basis permutation \(w\), let \(p\) be the position of \(n\) and let \(u\) be the permutation obtained by removing \(n\). If \(p=n\) use the separated-strand factor. Otherwise its reduced positive word is \(T_uG_{n-1}G_{n-2}\dotsm G_p\), since moving the largest letter left from its final position adds one inversion at each step. Cyclicity and the positive stabilization identity reduce its trace to \(v^{-1}h_{n-1}(T_uG_{n-2}\dotsm G_p)\). This strictly decreases the strand number, and the same multiplication rule expands its shorter product. The six-strand computation reaches 720 permutation states and gives the normalized \(P(v,1)\):
\[
  2009446763v^{44}-1231644945v^{46}+205838853v^{48}
   -11459989v^{50}+212295v^{52}-1066v^{54}.
\]
The two nonzero outer coefficients give \(v\)-span at least ten for the actual knot polynomial. [Morton, Theorem 1 and Corollaries 1 and 3, printed pp. 107–108](https://www.liverpool.ac.uk/~su14/papers/seifertcircles.pdf#page=1) give at least six strands in any braid and at least six Seifert circles in any knot diagram. The [actual fibre genus](poincare-r03-every-actual-sphere-filling-core-knot-is-fibered-and-has-its-exact-linear-genus.md) is \(22\) at \(k=-1\), so any diagram with \(s\) Seifert circles and \(c\) crossings has \(44\le 1+c-s\), hence \(c\ge49\). The actual six-strand word of length 49 realizes both lower bounds. Mirroring preserves both integers.

The self-contained replay verifies the marked seed word \(Q\) against the exact stored move list, and performs the specialized trace with integer coefficients. In the operations \(c,r,d\) positions are one-based; \(s\) means moving that many initial letters to the end.

~~~js
const Q=[4,3,2,1,5,4,3,2,1,6,5,4,3,2,1,
  7,6,5,4,3,2,1,8,7,6,5,4,3,2,1,
  9,8,7,6,5,4,3,2,1,1,2,1,4,3,2,
  1,5,4,3,2,1,4,3];
const target=[4,4,3,4,5,5,4,3,2,1,5,4,4,3,2,
  1,4,3,2,1,5,4,3,2,1,1,2,1,4,3,
  2,1,5,4,3,2,1,4,3,4,3,2,1,5,4,
  3,2,1,5];
const steps=[["d",31],["c",30],["c",29],["c",28],["c",27],["c",26],["c",25],["r",23],["d",24],["c",30],["c",29],
  ["c",28],["c",27],["c",26],["r",24],["c",22],["c",21],["c",20],["c",19],["c",18],["r",16],["c",23],
  ["c",22],["c",21],["c",20],["r",18],["c",17],["c",24],["c",23],["c",22],["c",21],["c",20],["r",18],
  ["d",19],["s",9],["c",6],["c",5],["c",4],["c",3],["r",1],["s",9],["c",6],["c",5],["c",4],
  ["c",3],["r",1],["s",49],["r",1],["s",3],["c",5],["c",4],["c",3],["r",1],["s",49],["r",1],
  ["s",49],["c",1],["c",12],["c",11],["c",10],["c",9],["c",8],["c",7],["c",6],["c",5],["c",4],
  ["r",2],["s",43],["c",5],["c",4],["c",3],["r",1],["s",1],["c",5],["c",4],["c",3],["r",1],
  ["s",2],["c",4],["c",3],["r",1],["s",49],["c",1],["c",6],["c",5],["c",4],["r",2],["s",47],
  ["c",1],["c",2],["c",3],["c",4],["c",10],["c",9],["c",8],["c",7],["r",5],["d",6]];
function replayMarkov(input,trace){
 let w=[...input],n=10; 
 for(const [type,i] of trace){
 if(type==="s"){if(i<0||i>=w.length)throw Error("rotation");w=[...w.slice(i),...w.slice(0,i)];continue;}
 const j=i-1;
 if(type==="c"){if(j<0||j+1>=w.length||Math.abs(w[j]-w[j+1])<2)throw Error("commutation");[w[j],w[j+1]]=[w[j+1],w[j]];}
 else if(type==="r"){if(j<0||j+2>=w.length||w[j]!==w[j+2]||Math.abs(w[j]-w[j+1])!==1)throw Error("Artin");w.splice(j,3,w[j+1],w[j],w[j+1]);}
 else if(type==="d"){if(w[j]!==n-1||w.filter(a=>a===n-1).length!==1)throw Error("destab");w.splice(j,1);n--;}
 else throw Error("move");}
 return {w,n};
}
function specializedHOMFLY(word,n){
 // Every state key is a one-line permutation; using one digits is valid for n<=9.
 const id=n=>Array.from({length:n},(_,i)=>i+1).join('');
 const add=(M,p,c)=>M.set(p,(M.get(p)||0n)+c);
 function product(S,i){
  const R=new Map();
  for(const [k,c] of S){const w=k.split(''),d=w[i-1]>w[i];if(d)add(R,k,c);[w[i-1],w[i]]=[w[i],w[i-1]];add(R,w.join(''),c);}
  return R;
 }
 function sum(P,Q,j,c){for(const [k,a] of Q)add(P,k+j,a*c);}
 const memo=new Map([["1",new Map([[0,1n]])]]);
 function trace(p){
  if(memo.has(p))return memo.get(p);
  const n=p.length,j=p.indexOf(String(n)),u=p.replace(String(n),"");
  const R=new Map(); 
  if(j===n-1){const U=trace(u);sum(R,U,-1,1n);sum(R,U,1,-1n);}
  else{let S=new Map([[u,1n]]);for(let i=n-2;i>=j+1;i--)S=product(S,i);for(const [v,c] of S)sum(R,trace(v),-1,c);}
  memo.set(p,R);return R;
 }
 let states=new Map([[id(n),1n]]);
 for(const i of word)states=product(states,i);
 const poly=new Map();
 for(const [p,c] of states)sum(poly,trace(p),word.length,c);
 return {states:states.size,traceMemo:memo.size,polynomial:[...poly.entries()].filter(x=>x[1]!==0n).sort((a,b)=>a[0]-b[0]).map(([m,c])=>[m,String(c)])};
}
const out=replayMarkov(Q,steps);
if(out.n!==6||JSON.stringify(out.w)!==JSON.stringify(target))throw Error("closure replay");
const P=specializedHOMFLY(out.w,out.n);
const want=[[44,"2009446763"],[46,"-1231644945"],[48,"205838853"],[50,"-11459989"],[52,"212295"],[54,"-1066"]];
if(P.states!==720||JSON.stringify(P.polynomial)!==JSON.stringify(want))throw Error("HOMFLY");
console.log(out.n,out.w.length,P.polynomial);
~~~