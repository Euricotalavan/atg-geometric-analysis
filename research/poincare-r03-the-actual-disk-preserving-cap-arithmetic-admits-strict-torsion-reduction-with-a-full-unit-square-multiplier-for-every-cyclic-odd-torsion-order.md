# Full unit-square strict cap reduction for every odd cyclic torsion order

R764 arithmetic supplement to the independently reviewed genuine disk-preserving determinant-three descent `atg_r763_every_actual_disk_bearing_simply_connected_simple_threefold_source_admits_a_same_source_determinant_three_presentation_still_with_a_ramification_disk.md` @04:11:14.958087Z16587B. The old proof could select a single primary component of a torsion class; here the multiplier is a UNIT on the full cyclic group, needed for an actual nested graph-manifold cap construction. No topology or source recognition is contained in this arithmetic alone.

Let t>1 be any positive odd integer. Let q0 be a unit mod 3t. Then there is a unit w mod 3t such that some representative q≡w²q0 mod 3t belongs to the open middle third
```
t < q < 2t ,
```
EXCEPT precisely the same four residue-class patterns t=5 or 7 treated by explicit small words in the old genuine cap proof. In those exceptions a unit-square representative q and its displayed old genuine cap word instead achieve a primitive allowed slope s=(b,a) with 0<|ta+qb|<t, as before. In all nonexception cases, the old true R-double-kernel E=[[7,4],[12,7]] or E^{-1}, with the allowable q framing shift by 3t, achieves that same strict integer inequality. Thus every cyclic full-denominator selfpair class q0 admits a strict reduction using a unit multiplier w, not a projection to one primary subgroup.

## 1. Reduce square classes to prime signs

For every odd prime power p^r, a unit is a square precisely when its mod-p reduction is a nonzero square, by sequential lift of a square root, derivative 2u invertible. Thus the unit-square coset q0·(Z/(3t)^×)^2 is exactly the prescribed nonzero sign of q mod3 and the prescribed Legendre symbol for each prime p≥5 dividing t. CRT supplies w mod3t from any q with those characters.

If 3 divides t, choose any unit residue a mod t with the prescribed square-class signs at every prime of t, including the mod3 nonzero class c of q0. Pick its representative 1≤a<t. Then q=t+a is still a unit modulo3t, and has every required prime character (including mod3 since 3|t). Thus the middle third exists automatically.

If 3 does not divide t and t has a repeated prime factor, write P=rad(t). Then t/P≥5. Choose a residue modulo P with all prescribed nonzero Legendre signs and combine it by CRT with q≡c mod3 into a residue class modulo 3P. The open integer interval (t,2t) has length t−1≥3P (since t≥5P), and hence contains a representative. Again q is a unit modulo 3t in precisely the required square coset.

It remains to consider squarefree t with all primes ≥5.

## 2. A single large prime supplies both signs regardless of other fixed residues

Suppose a prime p≥19 divides this squarefree t, and set m=t/p. First fix any unit residue modulo m meeting all prescribed signs at its primes. Combine it with c mod3, which is possible since m is coprime to3. In the open interval (t,2t) the resulting progression of step 3m contains at least floor(p/3) terms: this follows from its full interval length pm and the fact that if m>1 endpoints divisible by m are excluded by the chosen residue; for m=1, the open integer interval count is still at least floor(p/3) because p≠0 mod3.

Reduction of a consecutive block of floor(p/3) of these terms mod p, followed by multiplication by (3m)^{-1}, is a cyclic interval of that length in F_p. The multiplier changes the requested Legendre sign by a fixed nonzero factor only. We claim every cyclic interval of length floor(p/3) contains both a nonzero square and a nonsquare for all primes p≥19.

For p≥1024, let χ be the nontrivial quadratic character. As in the old arithmetic proof, its Gauss coefficients have magnitude √p for nonzero frequencies and vanish at zero. For any cyclic interval I the additive Fourier coefficients have magnitudes ≤1/|sin(πj/p)|≤ p/(2 min(j,p−j)) when j≠0. Fourier inversion gives
```
|sum_{a in I} χ(a)| ≤ sqrt(p) H_{(p−1)/2} ≤ sqrt(p)(1+log(p/2)).
```
If I has at most one of the two nonzero signs then, permitting its one possible zero, its absolute character sum is at least |I|−1. For |I|=floor(p/3), this is at least (p−5)/3. But (p−5)/(3 sqrt(p))>1+log(p/2) at p=1024 (left >10, right <10), and the difference is increasing for sqrt(p)>6. Thus both signs occur. For 19≤p<1024 the following complete exact integer check proves the same assertion for ALL cyclic starting points:
```js
function prime(p) {
  if (p<2) return false;
  for (let d=2;d*d<=p;d++) if (p%d===0) return false;
  return true;
}
let primes=0, intervals=0, fail=[];
for (let p=19;p<1024;p++) if (prime(p)) {
  primes++;
  let sq=new Set(); for(let a=1;a<p;a++) sq.add(a*a%p);
  let N=Math.floor(p/3);
  for(let s=0;s<p;s++) {
    intervals++;
    let plus=false,minus=false;
    for(let j=0;j<N;j++) {
      let a=(s+j)%p;
      if(a) { if(sq.has(a)) plus=true; else minus=true; }
    }
    if(!plus||!minus) fail.push([p,s]);
  }
}
if(primes!==165||intervals!==80131||fail.length)throw {primes,intervals,fail};
```
All arithmetic is exact in the displayed range. Thus the single p≥19 supplies whichever sign was needed, while the other prime signs and c were fixed. A term with the desired nonzero sign is a unit at p and all other primes.

## 3. Complete small squarefree roster

The only remaining squarefree t>1 are nonempty products of distinct primes from {5,7,11,13,17}. At most 85085, these are just 31 values. For each, enumerate q in the open middle third, recording its mod3 class and combined Legendre signs at its prime factors. The complete exact check is:
```js
const P=[5,7,11,13,17];
const S=P.map(p=>new Set(Array.from({length:p-1},(_,i)=>(i+1)*(i+1)%p)));
let fails=[], checks=0;
for(let mask=1;mask<(1<<P.length);mask++){
  let inds=P.map((p,i)=>mask>>i&1?i:-1).filter(i=>i>=0);
  let ps=inds.map(i=>P[i]), t=ps.reduce((a,p)=>a*p,1);
  let got=new Set();
  for(let q=t+1;q<2*t;q++){
    if(q%3===0||ps.some(p=>q%p===0))continue;
    let sign=inds.reduce((a,j,i)=>a|((S[j].has(q%P[j])?1:0)<<i),0);
    got.add(q%3+','+sign);
  }
  for(let c=1;c<=2;c++)for(let s=0;s<(1<<ps.length);s++){
    checks++;if(!got.has(c+','+s))fails.push([t,c,s]);
  }
}
if(checks!==484||JSON.stringify(fails)!=='[[5,1,1],[5,2,1],[7,1,1],[7,2,0]]')
  throw {checks,fails};
```
Thus only t=5, (c=1 or 2, square), and t=7, (c=1,square) or (c=2,nonsquare), fail. These are EXACTLY the four classes of the old actual strict descent, and its explicit true R-root-preserving cap words supply q=4,11,4,5 respectively in their permitted square cosets, with evaluations −3,−3,−3,5. Every such q is a unit mod3t, so CRT/square-lifting supplies an actual allowed unit multiplier w. There are no additional composite exceptions.

## 4. Strict integer comparison for the actual cap use

For all other classes choose q in (t,2t) as above. Since t odd and q integral, q≠3t/2. If t<q<3t/2 use framing shift q→q−3t and E, giving evaluation 7t+4(q−3t)=4q−5t strictly between −t and t. If 3t/2<q<2t use E^{-1}, giving 7t−4q strictly between −t and t. Both odd hence nonzero. The four explicit exceptions have the same punctured inequality. The actual old cap proof verifies all those slope words preserve the physical R-double meridian, true lower knot pairing, and primitive allowable full equivariant ST fill. This supplement only proves they can be selected from every FULL unit-square class for any odd cyclic t; it does not by itself realize w inside a specified cap. That real realization is the next separate geometric argument.

Independent hostile whole and FRESH both finite replays requested. The result uses a finite arithmetic base verification plus explicit interval and square-lifting proofs for all other orders; it is not a finite enumeration of topologies.
