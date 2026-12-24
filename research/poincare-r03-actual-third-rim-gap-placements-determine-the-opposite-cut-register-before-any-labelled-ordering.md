# Actual third-rim gap placements determine the opposite cut register before any labelled ordering

R496. In a true genus-three meridian ribbon search keep two actual rim colors installed and a proposed assignment of all endpoints of the last rim color to their old, physically paired scar gaps. The individual opposite no-loop and no-bridge tests and the combined opposite cut inequalities can be evaluated **before** ordering the new labelled endpoints within each gap. Any old gap with both directed signs from the third color is impossible in a no-wave diagram. Otherwise the three eventual opposite signed cyclic words are uniquely determined; these tests are then exact for the proposed gap assignment. A passing assignment is not necessarily planar or realizable, and none of the physical matched-gap tests may be dropped.

## 1. The signed word is constant on every labelled within-gap permutation

Use the actual paired scar convention of the [27-contact physical search](poincare-r03-twenty-seven-actual-genus-three-contacts-cannot-pass-both-minimum-cuts-and-opposite-interface-tests.md#2-the-25-unsigned-types-and-all-genuinely-paired-rotations). At each positive scar, list the old positive rotation in its true cyclic order, marking each occurrence by its old rim color and its actual directed sign. The precise opposite word of that scar is read in this order after insertion: the mate orders at the negative scar are determined by the same labelled contact matches and are reversed as required by the oriented boundary convention. They are not chosen separately. Each new endpoint belongs to the single third rim, with a predetermined direction fixed by its actual named crossing. The endpoints assigned between two consecutive actual old endpoints therefore occupy a contiguous block of the opposite cyclic word, even if that gap straddles the printed starting point. There is at least one old endpoint on each scar; choose the start there.

If both signs of the new color occur in a gap, any linear order of that contiguous block changes sign at least once within the block. The two consecutive opposite letters are inverse. With the actual arc convention \(w_j \to \overline{w_{j+1}}\), this is an edge with both ends on the same named spot in the other bank. It is forbidden wherever the genuine one-slot wave veto applies. Thus this obstruction can be tested already when the second sign is first assigned to that very gap. It does not depend on the topology of the old gap faces, nor on a choice of within-gap order satisfying their induced orientations.

If every gap is single-signed, all slots in that gap have the same sign-letter, so an arbitrary allowed permutation of those **distinct labelled** new endpoints leaves the opposite signed cyclic word unchanged. The word is obtained by appending to each old endpoint the assigned number of copies of the one sign-letter in the following gap (or no letters for an empty gap). This includes the final gap before the cyclic anchor. The positive words uniquely determine all opposite complete spot-graph **arc edge counts**, with the true mate signs, but do not identify the physical arc matching or the full rotation. In particular an old inverse pair in an empty gap is still detected. No sign, word shift, or isotopy of actual markings has been normalized away.

## 2. Exact pre-expansion cut gate and a small independent replay

From each of these three words compute the exact individual cut profile: for a nontrivial scar subset \(S\), count the arcs whose two actual ends lie on opposite sides. The edge lists detect genuine same-spot loops, and the profiles detect the individual cut obstruction (capacity below two). Summing the three profiles gives the complete opposite capacity. When justified by actual one-slot minimum contact, the necessary threshold for a subset is the maximum degree among any actual mate pairs it separates (zero if it separates none). These conclusions are exactly those of the physical terminal cut tests; see [the actual two-bank minimum-cut argument](poincare-r03-twenty-seven-actual-genus-three-contacts-cannot-pass-both-minimum-cuts-and-opposite-interface-tests.md#1-the-full-physical-cuts-give-degree-thresholds-at-exactly-twenty-seven). Consequently a candidate gap assignment failing one of them retains **no** terminal record. A candidate passing them must still run every allowed physical within-gap ordering, the actual Euler planarity check, and the physical disconnection tests; the word only determines the cuts, not those other conditions.

This is complementary to the [two-color prefix shuffle upper bound](poincare-r03-two-actual-rim-colors-give-a-safe-opposite-minimum-cut-bound-before-the-third-color.md), which is valid before any slot choices have been made. The present exact projection starts once the actual third-color gap assignment is given. A direct independent code control enumerates every labelled order in each chosen gap and compares the resulting set of reduced signed cyclic words to the projected word or empty set. It checks 33,824 complete small symbolic cases and 2,000 deterministic larger cases (7,352 nonempty, 27,244 with a mixed gap). This code tests the symbolic projection only; applied physical search controls and any 28-contact computation are separate.

~~~js
const inv={x:'X',X:'x',y:'Y',Y:'y',z:'Z',Z:'z'};
const words=['x','y','X','Y'],types=['','z','Z','zz','ZZ','zZ','zzZ','zZZ'];
function labelled(a){if(a.length<2)return [a];return [...a].flatMap((s,i)=>labelled(a.slice(0,i)+a.slice(i+1)).map(t=>s+t));}
function free(w){return [...w].every((a,i)=>a!==inv[w[(i+1)%w.length]]);}
function brute(w,S){
 const out=new Set();
 function run(i,p){if(i===w.length){if(free(p))out.add(p);return;}for(const x of labelled(S[i]))run(i+1,p+w[i]+x);}
 run(0,'');return [...out].sort();
}
function predicted(w,S){if(S.some(s=>s.includes('z')&&s.includes('Z')))return [];const p=[...w].map((x,i)=>x+S[i]).join('');return free(p)?[p]:[];}
const R={exhaustive:0,generated:0,nonempty:0,mixed:0};
function check(w,S,gen){const a=brute(w,S),b=predicted(w,S);if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({w,S,a,b}));R[gen?'generated':'exhaustive']++;if(a.length)R.nonempty++;if(S.some(s=>s.includes('z')&&s.includes('Z')))R.mixed++;}
function every(w,S,n){if(!n){check(w,S,false);return;}for(const x of words)for(const s of types)every(w+x,[...S,s],n-1);}
for(let n=1;n<=3;n++)every('',[],n);
let z=144993427;function rng(n){z=(Math.imul(z,1664525)+1013904223)>>>0;return (z>>>8)%n;}
for(let i=0;i<2000;i++){const n=4+rng(5);let w='';let S=[];for(let j=0;j<n;j++){w+=words[rng(4)];S.push(types[rng(types.length)]);}check(w,S,true);}
return R;
~~~
