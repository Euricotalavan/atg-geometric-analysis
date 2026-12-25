# A primitive cuff lattice prunes two actual old-bank theta records but does not force two boundary stars

Keep a supplied full connected light mixed theta selection in the strong no-two-contact \(29\)-contact branch, with opposite widths \(9/9\) or \(9/10\). The actual three cuffs are the two bigons \(0,1\) and the octagon \(e\). On each side read the **literal directed homology columns** of the physical bigons in the actual two retained old names. Align the two banks by their same physical cuff names, rather than choosing independently conjugate words. If \(M_A,M_B\) are those \(2\times2\) matrices, then the row lattices of \(M_A,M_B\) together generate \(\mathbb Z^2\). This is an exact test for primitive independent cuff homology in this marked lattice. It is necessary for the full diagram, but is not a sufficient existence criterion for any gluing. Applied to the two actual local width atlases it prunes many independent record pairs; it does **not** force both actual old rows to pass the boundary-star test.

## 1. Physical lattice and a portable finite criterion

The three coherently directed real boundary curves on the two shores satisfy \(c_0+c_1+e=0\) in the actual level. The two actual bigons form a primitive independent pair: cutting both leaves the two connected shores joined through the third cuff, and a proper arc joining the two split copies of either cut curve in the connected surface gives a dual integral intersection after gluing. Use separate arcs for the two evaluations; they do not need to be disjoint. Thus the pair spans a saturated rank-two sublattice of \(H_1(\Sigma;\mathbb Z)\). The integral-homology-sphere Heegaard Mayer–Vietoris map sends that level isomorphically to the direct sum of the two full old handlebody homologies. Each actual cuff lies in the subgroup of the corresponding old cut bank, since it misses that selected old meridian disk; reattaching the one old handle embeds its homology as a direct summand. Hence the stacked \(4\times 2\) matrix with blocks \(M_A,M_B\) has primitive rank-two column image. By integral Smith reduction this is equivalent to gcd one of all six \(2\times2\) minors, with gcd zero in rank less than two. Equivalently its rows span \(\mathbb Z^2\).

The argument applies to any such primitive two-cuff level lattice and any genuine old cut bases which contain the cuff images; it is not a genus-two classification. A change of old free basis changes only the row bases of the two lattices. Simultaneous orientation reversal of all cuff directions likewise leaves the test unchanged. Exchanging the two true bigon names exchanges the two columns together; the octagon remains distinguished. Since the local tabulations may normalize the bigon names differently from the full marking, the count below checks both possible relative column alignments. The theorem applies only to the actual supplied alignment.

For a compact exact register use a canonical row basis as follows. At rank one divide a nonzero row by its content, orient the resulting primitive vector by its first nonzero coordinate, and multiply it by the gcd of the two row coefficients in that direction. At rank two, if the two rows are \((a,b),(c,d)\), put \(g=\gcd(a,c)>0\). A Bézout combination gives a row \((g,y)\); the vertical kernel has generator of vertical length \(h=|ad-bc|/g\). The canonical row basis is \((g,y\bmod h),(0,h)\), with \(0\le y\bmod h<h\). This follows also from the equal indices and explicit original-row containment checked below. It keeps the *integral* row lattice, not merely its rank or the absolute determinant of one bank.

## 2. Complete local-state pruning and its limits

Read the physical signed words before inverse-conjugacy reduction in the [width-nine Product](poincare-r03-an-actual-width-nine-old-theta-bank-has-a-complete-marked-double-coset-intersection-register.md) and [width-ten Product](poincare-r03-an-actual-width-ten-old-theta-bank-has-a-complete-marked-double-coset-intersection-register.md). The full signed boundary relation is checked for every state. Use the following case labels: \(C\) is clean; \(Jij+\) or \(Jij-\) is the genuine conjugate pair \(i,j\) with equal or opposite directed image, where \(2=e\); \(Rabc\) names the remaining root-degree triple on \(0,1,e\). There are 15 typed row-lattice states in each width-nine traversal (10 in \(C\), one in each of the other five classes), and 35 in each width-ten traversal (18 in \(C\), three in each of \(R121,R211\), and one in each of the remaining eleven). A state includes its record multiplicity. The 012 and 021 traversals have identical typed-state multiplicities at each respective width. The boundary-star classes are \(C,J01-\) on width nine, and \(C,J01-,J01+,R121,R211\) on width ten.

The comparison uses 225 or 525 **state** pairs per fixed choice of the two traversals and relative bigon alignment. For each passed state pair it multiplies the two independent local multiplicities. Thus each line below is a tally of labelled local record pairs passing **this one homological test**, not counts of full diagrams and not a calculation over arbitrary embeddings. All eight choices of orders and alignment give the same totals for the named width profile.

| profile | total local record pairs | pass primitive comparison | both stars | first only | second only | neither star |
|---|---:|---:|---:|---:|---:|---:|
| \(9/9\) | 4,000,000 | 3,516,160 | 1,974,016 | 680,192 | 680,192 | 181,760 |
| \(9/10\) | 10,016,000 | 8,819,328 | 5,378,688 | 1,284,096 | 1,820,032 | 336,512 |

Allowing both relative bigon alignments, respectively 11 of the 36 ordered width-nine-nine class pairs and 29 of the 84 width-nine-ten class pairs have **no** state pair passing the primitive comparison. The exact lists are fixed in the replay. For a fixed actual alignment further pairs may fail; for example coherent conjugacy between \(0,e\) on the narrow bank cannot accompany a wide square of the **unused** bigon \(1\), since its level class would be even on both sides. The exact table retains that physical label distinction.

In particular the both-boundary-star premise is not a consequence of this lattice test alone: a true nonstar width-nine \(R112\) state has rows \((1,1),(0,2)\), and a true nonstar width-nine \(R113\) state has rows \((1,2),(0,3)\). They pass together since the first two indicated \((1,y)\) rows differ by \((0,1)\). A true \(R113\) narrow state and a true \(R114\) wide state similarly pass using \((1,2)\) and \((1,3)\). These are witnessed **local** states, not full-chart counterexamples to a geometric forcing theorem. This test adds no classification of a closed original or claim about either genuine restoration.

## 3. Exact finite replay

Use each of the two exact whole Product bodies (all its predecessor updates unchanged). Immediately after the unique marker `const doubles={};` in width nine and the unique marker `const certs=[], rootAudit=[], localStatus=new Map, productAudit=[];` in width ten, insert this same shared helper, preserving the marker line itself. Use the remaining corresponding literal replacements below, then pass the two returned values as `n,w` to the final comparison body.

~~~js
const lattices={};
const gx=(a,b)=>b===0?Math.abs(a):gx(b,a%b);
const det2=(x,y)=>x[0]*y[1]-x[1]*y[0];
function bez(a,b){
 if(!b)return [Math.abs(a),Math.sign(a),0];
 const q=Math.trunc(a/b),[g,u,v]=bez(b,a-q*b);
 return [g,v,u-q*v];
}
function matLat(a,b){
 const D=det2(a,b);
 if(!D){
  const s=a.some(Boolean)?a:b;
  if(!s.some(Boolean))return [];
  const g=gx(s[0],s[1]),raw=s.map(x=>x/g),u=raw.find(Boolean)<0?raw.map(x=>-x):raw;
  const p=u[0]?0:1,c=gx(a[p]/u[p],b[p]/u[p]);
  assert(c>0&&a.every((v,i)=>v===a[p]/u[p]*u[i])&&b.every((v,i)=>v===b[p]/u[p]*u[i]),"integral rank-one rows");
  return [u.map(x=>c*x)];
 }
 const [g,u,v]=bez(a[0],b[0]),h=Math.abs(D)/g;
 assert(g>0&&h%1===0&&u*a[0]+v*b[0]===g,"exact nonzero Hermite basis");
 const y=((u*a[1]+v*b[1])%h+h)%h;
 const L=[[g,y],[0,h]];
 assert([a,b].every(w=>w[0]%g===0&&(w[1]-(w[0]/g)*y)%h===0)&&Math.abs(det2(...L))===Math.abs(D),
        "exact same row lattice, not merely an inclusion");
 return L;
}
function storeCuffs(B,key,ww){
 const cols=ww.map(w=>[1,2].map(i=>w.reduce((s,a)=>s+(a===i?1:a===-i?-1:0),0)));
 assert([0,1].every(i=>cols.reduce((s,z)=>s+z[i],0)===0),"true three directed cuff classes sum to zero");
 const [c,d]=cols,L=matLat([c[0],d[0]],[c[1],d[1]]);
 const m=(lattices[B.join("")]??={})[key]??={};const id=JSON.stringify(L);
 m[id]=(m[id]??0)+1;
}
function pairKey(ww,q){
 if(q==="-")return "-";
 assert(q.length===2,"unique actual paired conjugacy class");
 const [a,b]=[...q].map(Number);
 const v=ww.map(w=>[1,2].map(i=>w.reduce((s,x)=>s+(x===i?1:x===-i?-1:0),0)));
 assert(v[a].some(Boolean),"genuine paired nonzero direction");
 if(v[a].join()===v[b].join())return "J"+q+"+";
 assert(v[a].join()===v[b].map(x=>-x).join(),"actual directed pairing up to inverse");
 return "J"+q+"-";
}
~~~

### Width nine

1. Replace this exact source:

~~~js
const ans=Array(3),pair=[],wordKey=[];
~~~

by:

~~~js
const ans=Array(3),pair=[],wordKey=[],actualWords=[];
~~~

2. Replace this exact source:

~~~js
wordKey[where]=cyclicKey(word);
~~~

by:

~~~js
wordKey[where]=cyclicKey(word);actualWords[where]=word;
~~~

3. Replace this exact source:

~~~js
 const box=doubles[B.join()]??={table:{},lens:{}};
~~~

by:

~~~js
 const key=conj?pairKey(actualWords,conj):de===1?"C":"R11"+de;
 storeCuffs(B,key,actualWords);
 const box=doubles[B.join()]??={table:{},lens:{}};
~~~

4. Replace this exact source:

~~~js
return doubles;
~~~

by:

~~~js
return {doubles,lattices};
~~~

### Width ten

1. Replace this exact source:

~~~js
       const z=productRecord(rp);
~~~

by:

~~~js
       const z=productRecord(rp),words=rp.roots.map(q=>q.w);
       const key=z.eqs!=="-"?pairKey(words,z.eqs):z.clean?"C":"R"+z.root;
       storeCuffs(B,key,words);
~~~

2. Replace this exact source:

~~~js
return productAudit;
~~~

by:

~~~js
return {productAudit,lattices};
~~~

### Compare the two actual column alignments

~~~js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const det=(x,y)=>x[0]*y[1]-x[1]*y[0];
const sorted=x=>Object.fromEntries(Object.entries(x).sort());
const can=o=>JSON.stringify(sorted(Object.fromEntries(Object.entries(o).map(([k,v])=>[k,sorted(v)]))));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const orders=["012","021"];
function req(x,m){if(!x)throw Error(m);}
const expected9 = "{\"C\":{\"[[1,0],[0,1]]\":752,\"[[1,1],[0,2]]\":160,\"[[1,1],[0,3]]\":272,\"[[1,2],[0,3]]\":48,\"[[1,2],[0,4]]\":32,\"[[1,2],[0,5]]\":32,\"[[1,2]]\":24,\"[[1,3],[0,5]]\":32,\"[[2,1],[0,2]]\":32,\"[[2,1]]\":24},\"J01-\":{\"[[1,-1]]\":48},\"J02+\":{\"[[1,-2]]\":40},\"J12+\":{\"[[2,-1]]\":40},\"R112\":{\"[[1,1],[0,2]]\":224},\"R113\":{\"[[1,2],[0,3]]\":240}}";
const expected10 = "{\"C\":{\"[[1,0],[0,1]]\":1616,\"[[1,0],[0,2]]\":16,\"[[1,1],[0,2]]\":400,\"[[1,1],[0,3]]\":576,\"[[1,1],[0,4]]\":96,\"[[1,2],[0,3]]\":176,\"[[1,2],[0,4]]\":112,\"[[1,2],[0,5]]\":160,\"[[1,2],[0,7]]\":16,\"[[1,2]]\":80,\"[[1,3],[0,4]]\":24,\"[[1,3],[0,5]]\":160,\"[[1,3],[0,7]]\":16,\"[[1,4],[0,7]]\":16,\"[[1,5],[0,7]]\":16,\"[[2,0],[0,1]]\":16,\"[[2,1],[0,2]]\":112,\"[[2,1]]\":80},\"J01+\":{\"[[1,1]]\":8},\"J01-\":{\"[[1,-1]]\":104},\"J02+\":{\"[[1,-2]]\":64},\"J12+\":{\"[[2,-1]]\":64},\"R112\":{\"[[1,1],[0,2]]\":344},\"R113\":{\"[[1,2],[0,3]]\":352},\"R114\":{\"[[1,3],[0,4]]\":112},\"R121\":{\"[[1,0],[0,2]]\":72,\"[[1,4],[0,6]]\":8,\"[[2,0],[0,2]]\":8},\"R122\":{\"[[2,0],[0,2]]\":24},\"R123\":{\"[[1,2],[0,6]]\":24},\"R211\":{\"[[2,0],[0,1]]\":72,\"[[2,0],[0,2]]\":8,\"[[2,2],[0,3]]\":8},\"R212\":{\"[[2,0],[0,2]]\":24},\"R213\":{\"[[2,1],[0,3]]\":24}}";
for(const o of orders){
 req(can(n.lattices[o])===expected9&&can(w.lattices[o])===expected10,"exact typed primitive cuff row lattices");
}
const isStar=r=>["C","J01-","J01+","R121","R211"].includes(r);
function index(M,N,swap){
 const L=[...M,...N.map(([x,y])=>swap?[y,x]:[x,y])];
 let t=0;
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)t=gcd(t,det(L[i],L[j]));
 return t;
}
function read(A,B,expectedPower,expectedBad){
 const some=new Set,all=new Set,layouts=[],witness={};
 for(const o of orders)for(const p of orders)for(const flip of [false,true]){
  let before=0,after=0,comparisons=0;const star=[0,0,0,0];
  for(const [c,M] of Object.entries(A.lattices[o]))for(const [d,N] of Object.entries(B.lattices[p])){
   const tag=c+":"+d;all.add(tag);
   for(const [u,m] of Object.entries(M))for(const [v,k] of Object.entries(N)){
    comparisons++;before+=m*k;
    if(index(JSON.parse(u),JSON.parse(v),flip)!==1)continue;
    after+=m*k;some.add(tag);
    star[(isStar(c)?0:2)+(isStar(d)?0:1)]+=m*k;
    witness[tag]??={o,p,flip,u,v};
   }
  }
  const count=[comparisons,before,after,...star];
  req(eq(count,expectedPower),"exact all eight order-and-alignment tallies");
  layouts.push(count);
 }
 const forbidden=[...all].filter(t=>!some.has(t)).sort();
 req(eq(forbidden,expectedBad),"exact never compatible ordered structural class pairs");
 return {layouts,forbidden,witness};
}
const n9=read(n,n,[225,4000000,3516160,1974016,680192,680192,181760],["J01-:J01-","J01-:R112","J01-:R113","J02+:J02+","J02+:J12+","J12+:J02+","J12+:J12+","R112:J01-","R112:R112","R113:J01-","R113:R113"]);
const w10=read(n,w,[525,10016000,8819328,5378688,1284096,1820032,336512],["J01-:J01+","J01-:J01-","J01-:R112","J01-:R113","J01-:R114","J01-:R122","J01-:R123","J01-:R212","J01-:R213","J02+:J01+","J02+:J02+","J02+:J12+","J02+:R122","J02+:R212","J12+:J01+","J12+:J02+","J12+:J12+","J12+:R122","J12+:R212","R112:J01+","R112:J01-","R112:R112","R112:R114","R112:R122","R112:R212","R113:J01-","R113:R113","R113:R123","R113:R213"]);
req(eq(n9.witness["R112:R113"],
       {o:"012",p:"012",flip:false,u:"[[1,1],[0,2]]",v:"[[1,2],[0,3]]"})&&
    eq(w10.witness["R113:R114"],
       {o:"012",p:"012",flip:false,u:"[[1,2],[0,3]]",v:"[[1,3],[0,4]]"}),
    "true local states with neither boundary-star still pass primitive lattice");
return {n9,w10};
~~~