# R843 — Persistent PR14 cost29 ID 29012 marked four-centre filling has a genuine nontrivial PSL₂(F11) quotient

Exact source: Persistent PR14 commit 4c78529b6bf708324847f1e3d537663fd9324f4c, table [pinned CSV](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4c78529b6bf708324847f1e3d537663fd9324f4c/research/four_holed_markings_through_40.csv) blob 20890d1fc50153a114ff6301d3599e6833f6f3ec, accompanying [marked conventions](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4c78529b6bf708324847f1e3d537663fd9324f4c/research/four-holed-markings-through-40.md). The source explicitly provides the intermediate screen rows, some duplicates, and the exact pure-braid tip/sign/full-twist + physical meridian convention. This is a marked group exclusion for ONE actual surviving row, not an independent exhaustive through-40 verification.

The selected exact CSV row (received from the true cross-team collaborator):
screen,29012,29,-16,-4,-3,3,2,1,1,-2,-3,4,5,9,30,14 2,231,1,-2,1,14,17,39,3

Columns:
stage,id,cost,z01,z02,z03,z12,z13,z23,F11,F12,F13,F22,F23,F33,trace,runs,tips,eta,twist,x,degree,norm,cap,moment

Thus actual link signs z01,z02,z03,z12,z13,z23=(-16,-4,-3,3,2,1). Matrix M has off-diagonals -z and zero row sums, and the inverse principal minor
 F = [[1,-2,-3],[-2,4,5],[-3,5,9]]
in original labels 1,2,3. Check M_{hat0}=[[-11,-3,-2],[-3,0,-1],[-2,-1,0]], determinant -1, product F identity; all actual pair marks use F in label order, not braid-tip order. Pure braid mark tips231, eta=+1, twist−2, runs14 2 means U^14 V² with U=σ1,V=σ2^-1, and multiply by full positive twist to exponent−2. Let a,b,c be the generators at positions1,2,3, corresponding to actual labels2,3,1. Then F diagonal in positions is (4,9,1), actual pair entries (5,-2,-3).

## 1. Actual Artin conjugators and marked filling presentation

Use PR14's explicit positive Artin action on adjacent generators (x,y)↦(xyx^-1,x) and function composition, exactly the independently replayed conventions of PR11 R842. Set P=ab, T=abc, D=P^7 b P^-7 c. The actual U^14 action conjugates a,b by P^7 and fixes c. The negative σ2 squared V² conjugates b,c by (bc)^-1 and fixes a. Thus U^14 after V² sends a,b,c to conjugates by P^7,D^-1 P^7,D^-1 respectively. Positive full twist conjugates by T; since the pure braid fixes T, the indicated twist−2 contributes T^-2 to each conjugator. Choose actual w_a=T^-2P^7, w_b=T^-2D^-1P^7, w_c=T^-2D^-1.

The exponent vectors of these conjugators in a,b,c are respectively (5,5,-2), (5,4,-3), (-2,-3,-3), confirming all actual off-diagonal linkings (5,-2,-3). Comparing the actual self exponent to eta F_{ii} in position order (4,9,1) gives corrections (-1,+5,+4). Axis filling kills time generator, and the actual remaining cap words, in the order demanded by PR14, are
  r_a = T^-2 P^7 a^-1,
  r_b = T^-2 D^-1 P^7 b^5,
  r_c = T^-2 D^-1 c^4.
They are the three physical meridians, not invented relators. The pure closed braid relations [w_i,x_i]=1 follow from the displayed actual cap words because w_i=x_i^{-k_i} in the filled quotient.

## 2. Explicit finite quotient

Over F11 use the actual determinant-one matrices
  a = [[0,10],[1,2]],
  b = [[0,1],[10,2]],
  c = [[2,4],[5,5]].
All determinant 1 mod11: det a=-10=1, det b=-10=1, det c=10-20=-10=1. Direct multiplication evaluates ALL THREE marked filling relators to [[10,0],[0,10]]=-I. Therefore their actual images in PSL₂(F11) satisfy the literal relations. The image is nontrivial (each a,b,c is noncentral). No need to assert the image is the whole group; any nontrivial homomorphism excludes the actual simply connected filling.

Independent exact full Artin replay: compose fourteen +σ1, two −σ2, and six copies of (−σ2,−σ1), the last being (σ1σ2)^−6=fulltwist^-2. Start at images [a],[b],[c]; at each letter right-compose by the elementary Artin automorphism, freely reducing. Final pure image lengths [33,41,69], extracting their conjugating prefixes by middle generator gives
as printed below, and all three exact exponent vectors (5,5,-2),(5,4,-3),(-2,-3,-3). Actual marked filling words from this reduced-prefix convention have freely reduced lengths [17,25,38]; direct evaluation again gives -I,-I,-I. Different choices of conjugator differ by powers of the conjugated generator and the self-exponent correction makes the filled words unchanged. Both direct Artin iteration and compact word tests independently passed.

Self-contained executable JavaScript verification:
```js
const reduce=w=>{let a=[];for(let x of w){if(a.length&&a[a.length-1]===-x)a.pop();else a.push(x)}return a};
const iv=w=>w.slice().reverse().map(x=>-x);
const sub=(w,ims)=>reduce(w.flatMap(x=>x>0?ims[x-1]:iv(ims[-x-1])));
let I=[[1],[2],[3]],seq=[...Array(14).fill(1),-2,-2,...Array.from({length:6},()=>[-2,-1]).flat()];
for(let s of seq){let a=Math.abs(s),A=[[1],[2],[3]];if(s>0){A[a-1]=[a,a+1,-a];A[a]=[a]}else{A[a-1]=[a+1];A[a]=[-a-1,a,a+1]}I=A.map(x=>sub(x,I))}
const exp=(w,i)=>w.reduce((r,x)=>r+(x===i?1:x===-i?-1:0),0);
let Ws=I.map((w,i)=>{if(w.length%2!==1||w[(w.length-1)/2]!==i+1)throw Error("not pure");return w.slice(0,(w.length-1)/2)});
const target=[4,9,1],rs=Ws.map((w,i)=>reduce(w.concat(Array(Math.abs(target[i]-exp(w,i+1))).fill(Math.sign(target[i]-exp(w,i+1))*(i+1)))));
const p=11,mod=x=>(x%p+p)%p,mul=(x,y)=>[mod(x[0]*y[0]+x[1]*y[2]),mod(x[0]*y[1]+x[1]*y[3]),mod(x[2]*y[0]+x[3]*y[2]),mod(x[2]*y[1]+x[3]*y[3])],inv=x=>[x[3],mod(-x[1]),mod(-x[2]),x[0]],M=[[0,10,1,2],[0,1,10,2],[2,4,5,5]],ev=w=>w.reduce((r,x)=>mul(r,x>0?M[x-1]:inv(M[-x-1])),[1,0,0,1]);
let eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!eq(I.map(w=>w.length),[33,41,69]))throw Error("image lengths");
if(!eq(Ws.map(w=>[1,2,3].map(i=>exp(w,i))),[[5,5,-2],[5,4,-3],[-2,-3,-3]]))throw Error("exponents");
if(!eq(rs.map(w=>w.length),[17,25,38]))throw Error("cap lengths");
if(!eq(M.map(x=>mod(x[0]*x[3]-x[1]*x[2])),[1,1,1]))throw Error("non SL2");
if(!eq(rs.map(ev),Array.from({length:3},()=>[10,0,0,10])))throw Error("relators");
if(M.every(v=>v[1]===0&&v[2]===0&&v[0]===v[3]))throw Error("trivial");
```

Actual reduced-prefix words, for reproducibility by hand, using uppercase inverse symbols:
w_a = CBACabababababab
w_b = CBACBACababababababa
w_c = CBACBACababababababaBABABABABABABA
These are exactly the prefixes from the direct free word replay (their exponent rows above). The compact formulas from §1 are algebraically equivalent for the marked relators, up to the harmless powers of their own generator.

## 3. Efficient discovery method shared with other seats

First relation reads T²=P^7a^-1 projectively. For a given prime p, enumerate projective determinant-one matrices (canonical sign representatives). Hash T by its projective square T². For each a up to GL₂ conjugation (identity plus companion [[0,-1],[1,t]] with t representatives up to sign), and each arbitrary b in PSL₂, compute P and retrieve all T with the projective square target. Put c=P^-1T and directly evaluate compact remaining relators. This avoids cubic brute triples. No reliance on completeness of this search for the final witness. We tried p=3,5,7 without witness, and found the above witness at p=11 after 1983 a,b choices and 1984 square roots (PSL₂ group size660). Exact independent replay code above is sufficient to certify it.

This note treats only its assigned PR14 ID. The exact conditional cost≤40 conclusion requires separate elimination of all other rows and validation of Persistent exhaustive table; this note supplies only ID29012 actual marked exclusion, combined with their screen conditions. No arbitrary-source forcing.
