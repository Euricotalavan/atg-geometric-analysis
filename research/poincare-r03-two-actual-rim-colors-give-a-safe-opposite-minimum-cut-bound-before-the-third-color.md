# Two actual rim colors give a safe opposite minimum-cut bound before the third color

Keep an actual strongly irreducible genus-three complete meridian diagram that is one-slot contact-minimal in both banks. In an **actual** planar ribbon-register search for it, suppose two first-bank colors have been placed at their true marked spots, and a signed intersection matrix for the whole diagram has been specified. On each opposite rim take the physical two-color cyclic subword obtained by traversing its existing true positive scar rotation, keeping actual crossing signs. Assume each such word is nonempty. There is a necessary opposite-bank cut test before enumerating any placements of the third color: for each opposite mate cut, compute the **maximum crossing capacity** of every cyclic subword completed by its own prescribed signed missing letters. If the sum of these three maxima is less than the required number of arcs at that cut, the prefix cannot realize the sought diagram. One can also require at least two possible arc crossings at every nontrivial cut from each individual completed word. These are relaxation tests, not a sufficient condition for any physical realization or a contact census.

## 1. The relaxation retains every physical completion and its true signs

Name the six signed scar spots \(x,y,z,X,Y,Z\), with the last three the mates of the first three. If the oriented cyclic word on one rim is \(w_0\cdots w_{N-1}\), the two endpoints of its \(i\)-th physical arc in the cut sphere have labels \(w_i\) and \(\overline{w_{i+1}}\), where the bar means the true opposite scar label and the indices are cyclic. This is the actual signed endpoint convention of the [complete physical register](poincare-r03-twenty-seven-actual-genus-three-contacts-cannot-pass-both-minimum-cuts-and-opposite-interface-tests.md), not cutting a group word in a different basis. One-slot contact-minimality forbids a same-scar arc loop, so no adjacent actual pair is inverse, including across the cyclic join. The same proof of [actual two-lane scar routing, §1](poincare-r03-actual-strong-heegaard-scar-pairs-have-an-exact-two-lane-routing-obstruction.md#1-a-true-separating-scar-cut-is-a-genuine-one-slot-disk-replacement) requires for any cut at least the largest degree of a true opposite mate pair which that cut separates. Strong alone gives the two-crossing single-color cut threshold used here from the [actual single-color cut theorem](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md).

In the actual two-color partial rotation of a positive scar, the third-color insertion may choose actual gaps and their relative orders, but it does not change the relative circular order or signs of the old occurrences. Traversing the real opposite rim after completion therefore reads the old cyclic word with the prescribed number of third-name positive and negative occurrences interleaved; these signs are determined by the actual signed intersection entry. Anchor one **occurrence** of the old word, whether or not its symbol is repeated. Every real completion then gives a literal linear shuffle beginning at that occurrence, followed by a cyclic return to it. A start at a different old occurrence gives the same set of scores by cyclic relabelling. We do not assume that independent shuffles in different scars can extend to the same planar completion; dropping all such constraints only enlarges each set over which the maximum is taken.

## 2. Exact capacity dynamic program, and an independent finite check

For subset \(S\) of signed scar spots, the cost for adjacent letters \(u,v\) is \(\mathbf1_S(u)\oplus\mathbf1_S(\bar v)\). This records the actual arc crossing that cut. It is the same for \(S\) and its complement, so omit the sixth spot and represent the 31 nontrivial cuts by nonzero five-bit masks. A state is the next old position, the two remaining **signed** counts, and the last symbol. With the first old occurrence consumed, at each step append the next mandatory old symbol or one allowed missing symbol. Allow neither a symbol nor the eventual old-first closure when it immediately follows its inverse. Maximize the sum of costs with the literal last-to-first closure included. By downward recursion on the number of unconsumed entries, this computes the exact maximum per cut among the relaxed shuffles; a state with no possible completion returns the sentinel. Keeping the 31 maxima independently in one array does not assert that one completed word realizes them all.

In an actual completion, each individual colored capacity is bounded by the corresponding maximum just computed. Its complete opposite-bank capacity is the sum of the three actual capacities, hence at most the sum of these maxima. This proves the stated necessary tests, including the single-color threshold, even if the maximizing relaxed shuffles are mutually incompatible. Sign reversal of one disk does not change the physical result if its paired spot labels and the prescribed missing counts are changed together.

For the 28-contact use the longest complete word is at most eleven, and the short integer array below easily accommodates all capacities, using a negative sentinel. The following independent comparator generates every linear shuffle with anchored first occurrence, checks all closing arcs only at the end, and evaluates all 31 cut crossings directly. The exhaustive small run covers every choice of the missing color, every old word of lengths one through four avoiding that color, and signed added counts at most three with total at most four. The deterministic larger test exercises lengths five through nine and total completed length at most eleven. There are 15,660 word/marked-count comparisons, or 485,460 individual cut comparisons. These are arithmetic verification of the capacity recurrence, not physical searches for 28-contact diagrams.

~~~js
function maxCompletionCuts(old,sym,pos,neg){
 const inv=i=>(i+3)%6, first=old[0], BAD=-100;
 const memo=new Map();
 function visit(i,a,b,last){
  const key=((i*(pos+1)+a)*(neg+1)+b)*6+last;
  if(memo.has(key))return memo.get(key);
  const out=new Int8Array(32);out.fill(BAD);memo.set(key,out);
  if(i===old.length&&!a&&!b){
   if(first!==inv(last))for(let m=1;m<32;m++)out[m]=((m>>last)^(m>>inv(first)))&1;
   return out;
  }
  function one(y,j,c,d){
   if(y===inv(last))return;
   const tail=visit(j,c,d,y), q=inv(y);
   for(let m=1;m<32;m++)if(tail[m]!==BAD){
    const cand=tail[m]+(((m>>last)^(m>>q))&1);
    if(cand>out[m])out[m]=cand;
   }
  }
  if(i<old.length)one(old[i],i+1,a,b);
  if(a)one(sym,i,a-1,b);
  if(b)one(sym+3,i,a,b-1);
  return out;
 }
 return visit(1,pos,neg,first);
}
function brute(old,sym,a,b){
 const inv=i=>(i+3)%6,p=[old[0]], out=Array(32).fill(-100);
 function rec(i,pn,mn){
  if(i===old.length&&pn===0&&mn===0){
   const E=p.map((x,k)=>[x,inv(p[(k+1)%p.length])]);
   if(E.some(([u,v])=>u===v))return;
   for(let m=1;m<32;m++){
    const x=E.reduce((k,[u,v])=>k+Number(Boolean(m&(1<<u))!==Boolean(m&(1<<v))),0);
    out[m]=Math.max(out[m],x);
   }
   return;
  }
  if(i<old.length){p.push(old[i]);rec(i+1,pn,mn);p.pop();}
  if(pn){p.push(sym);rec(i,pn-1,mn);p.pop();}
  if(mn){p.push(sym+3);rec(i,pn,mn-1);p.pop();}
 }
 rec(1,a,b);return out;
}
const sizes=[0,0,0,0];
function test(old,sym,a,b){
 const A=maxCompletionCuts(old,sym,a,b),B=brute(old,sym,a,b);
 if(B.some((x,i)=>A[i]!==x))throw Error(JSON.stringify([old,sym,a,b,Array.from(A),B]));
}
for(let sym=0;sym<3;sym++){
 const alpha=[0,1,2,3,4,5].filter(x=>x%3!==sym);
 function one(w,n){
  if(n===0){
   for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)if(a+b<=4){test(w,sym,a,b);sizes[w.length-1]++;}
   return;
  }
  for(const x of alpha)one([...w,x],n-1);
 }
 for(let n=1;n<=4;n++)one([],n);
}
let seed=326735098>>>0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
const longer=Array(10).fill(0);
for(let i=0;i<2400;i++){
 const sym=i%3,a=1+rnd(4),b=1+rnd(4),n=5+rnd(5);
 if(a+b+n>11){i--;continue;}
 const V=[0,1,2,3,4,5].filter(x=>x%3!==sym),w=Array.from({length:n},()=>V[rnd(4)]);
 test(w,sym,a,b);longer[n]++;
}
const want=[156,624,2496,9984],wantLong=[0,0,0,0,0,941,729,425,221,84];
if(JSON.stringify(sizes)!==JSON.stringify(want)||JSON.stringify(longer)!==JSON.stringify(wantLong))throw Error("control count");
console.log({sizes,longer,total:sizes.reduce((a,b)=>a+b)+2400,cutComparisons:31*(sizes.reduce((a,b)=>a+b)+2400)});
~~~
