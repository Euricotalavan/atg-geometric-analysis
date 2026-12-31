# The actual seven-crossing least-clear-meridian local factor has binary icosahedral fundamental group

R810. This is a finite PRESENTED GROUP identification for the actual classical local factor in the seven-crossing normalized local stratum, not recognition of an arbitrary unknown closed manifold by its fundamental group alone.

Supply the actual least-clear-meridian nested return-stack theorem

research/atg_r810_an_actual_minimum_clear_meridian_in_the_normalized_local_two_arc_ball_has_a_nested_return_stack_annular_register_with_exact_seven_and_nine_crossing_rosters.md @03:12:00.399985Z14679B

and suppose this least crossing count is seven. The actual genuine local classical double Z then has fundamental group **isomorphic to SL₂(F₅), of order 120**, the binary icosahedral group. This is also the group of the actual local sharp seven-crossing witness @03:09:59.318870Z12070B. No arbitrary mixed-source recognition, no conclusion that the full Q has a finite group, and no topological spherical space form classification is invoked here.

## 1. Actual two-relator groups

The preceding actual annulus chart yields just four raw signed rows at n=7. As established there the actual co-core disks give a true free basis x,y swapped by the genuine deck with a fixed basepoint. The two actual b attachments are precisely the two relators w(x,y),w(y,x), followed by a ball cap. In the letter notation a=x,b=y,A=x⁻¹,B=y⁻¹ the four words reduce by the allowed presentation symmetries to:
<table>
<tr><th>raw word</th><th>normalized positive exponent (1,0)</th><th>cyclic representative</th></tr>
<tr><td>abbaBAB</td><td>abbaBAB</td><td>ABabbaB</td></tr>
<tr><td>abaBAAB</td><td>abbaBAB</td><td>ABabbaB</td></tr>
<tr><td>abAAbaB</td><td>baBBabA</td><td>AbaBBab</td></tr>
<tr><td>aBAbbAB</td><td>baBBabA</td><td>AbaBBab</td></tr>
</table>
Here the normalization only reverses the two relator orientations together (invert each word) or exchanges the two genuine free generator names (which also swaps the two original relators), and rotates cyclic words. Each is a literal group presentation isomorphism. Therefore it suffices to identify the TWO exact groups
                        G_w=<a,b | w(a,b), w(b,a)>
for w=ABabbaB and w=AbaBBab. No extra relator is added and no assumed classification of actual knot types is used.

## 2. Elementary finite word closure: upper bound 120

We give two deterministic finite closures of the actual groups. They are instances of the elementary trivial-subgroup coset method, with its soundness argument stated here to avoid treating the computation as a mysterious group order assertion.

A row represents an actual group word (the initial row is the identity word). A transition of a row u by a generator letter gives another row v, only if the equality of the represented word of u times that generator to the represented word of v is already known. Introducing a NEW row for an undefined transition is always valid: define its word to be the represented old word times the indicated letter. The inverse transition then holds automatically. Different rows might represent the SAME actual element; this is permitted and only overcounts the group. Merging two rows is allowed only after deriving an actual group equality. If two known transitions from equal rows use the same generator letter, their target words are equal and can be merged. Finally if a scan of a genuine relator from a row has all transitions known, the terminal row represents the initial word times the relator, hence is equal to the initial row. If a single transition is unknown and the rest of the relator is known by scanning from the start forward and start backward, that missing transition is forced by the actual relator equality. These are the only deductions made. Consequently a completed table with N merged row classes gives at most N actual elements: every generator word starting from identity follows known transitions in the finite table and equals the represented word of its ending row. Completion need not prove that different rows are different; it gives an unconditional upper bound without that assumption. The following separate matrix witness supplies the matching lower bound.

Algorithm A uses a dense row-transition table and recursively propagates actual equal-row collisions. Algorithm B uses a list of literal directed edge assertions with their inverses, repeatedly rebuilding a table after legal equality identifications and scanning both relators and their actual inverses. Each stops only on an actually complete table or the explicit failure budget. Both do complete; the exact recorded row counts and numbers of created pre-merge names are below.

```js
function closeA(w,limit=1000){
 const sw=c=>({a:'b',A:'B',b:'a',B:'A'})[c], rel=[w,[...w].map(sw).join('')].map(w=>[...w].map(c=>'aAbB'.indexOf(c)));
 let tab=[[-1,-1,-1,-1]],parent=[0],count=1;
 const find=i=>{let j=i;while(parent[j]!==j)j=parent[j];while(parent[i]!==i){let p=parent[i];parent[i]=j;i=p;}return j};
 let changed=false;
 function merge(a,b){let q=[[a,b]];while(q.length){[a,b]=q.pop();a=find(a);b=find(b);if(a===b)continue;if(a>b)[a,b]=[b,a];parent[b]=a;count--;changed=true;for(let g=0;g<4;g++){let x=tab[a][g],y=tab[b][g];if(x<0&&y>=0)tab[a][g]=y;else if(x>=0&&y>=0)q.push([x,y]);}}}
 function connect(a,g,b){a=find(a);b=find(b);let x=tab[a][g],y=tab[b][g^1];if(x>=0)merge(x,b);if(y>=0)merge(y,a);a=find(a);b=find(b);if(tab[a][g]<0||tab[b][g^1]<0){tab[a][g]=b;tab[b][g^1]=a;changed=true}}
 function get(a,g){let x=tab[find(a)][g];return x<0?-1:find(x)}
 function newc(){let i=tab.length;tab.push([-1,-1,-1,-1]);parent.push(i);count++;return i}
 let rounds=0;
 while(tab.length<limit&&rounds<limit*3){rounds++;changed=false;
  for(let i=0;i<tab.length;i++){if(find(i)!==i)continue;for(let r of rel){let a=i,b=i,l=0,u=r.length-1;while(l<=u){let x=get(a,r[l]);if(x<0)break;a=x;l++}while(l<=u){let y=get(b,r[u]^1);if(y<0)break;b=y;u--}if(l>u)merge(a,b);else if(l===u)connect(a,r[l],b)}}
  if(changed)continue;
  let found=false;for(let i=0;i<tab.length&&!found;i++){if(find(i)!==i)continue;for(let g of [0,1,2,3])if(get(i,g)<0){connect(i,g,newc());found=true;break}}
  if(!found){let rows=tab.map((_,i)=>i).filter(i=>find(i)===i).map(i=>[i,...[0,1,2,3].map(g=>get(i,g))]);return {order:count,created:tab.length,rounds,rows}}
 }return {open:true,count,created:tab.length,rounds}
}
```

```js
function closeB(w,limit=2000){
 const letters='aAbB',swap=c=>({a:'b',A:'B',b:'a',B:'A'})[c];
 let rel=[w,[...w].map(swap).join('')].map(v=>[...v].map(c=>letters.indexOf(c)));
 // Also scan the true inverse relators.
 rel=rel.concat(rel.map(v=>[...v].reverse().map(g=>g^1)));
 let parent=[0],edges=[],merges=0,rounds=0;
 const root=v=>parent[v]===v?v:(parent[v]=root(parent[v]));
 function join(u,v){u=root(u);v=root(v);if(u===v)return false;parent[Math.max(u,v)]=Math.min(u,v);merges++;return true}
 function add(u,g,v){edges.push([u,g,v],[v,g^1,u])}
 while(parent.length<limit&&rounds<limit*10){
  rounds++;
  let roots=parent.map((_,i)=>i).filter(i=>root(i)===i),T=Array.from({length:parent.length},()=>Array(4).fill(-1)),again=false;
  for(let [u,g,v] of edges){u=root(u);v=root(v);if(T[u][g]<0)T[u][g]=v;else if(join(T[u][g],v)){again=true;break}}
  if(again)continue;
  outer:for(let u of roots)for(let R of rel){
   let i=0,j=R.length-1,a=u,b=u;
   while(i<=j&&T[a][R[i]]>=0){a=T[a][R[i]];i++}
   while(i<=j&&T[b][R[j]^1]>=0){b=T[b][R[j]^1];j--}
   if(i>j&&join(a,b)){again=true;break outer}
   if(i===j){add(a,R[i],b);again=true;break outer}
  }
  if(again)continue;
  let missing=null;
  for(let u of roots){let g=T[u].indexOf(-1);if(g>=0){missing=[u,g];break}}
  if(!missing){return {order:roots.length,created:parent.length,merges,rounds,rows:roots.map(u=>[u,...T[u]])}}
  let v=parent.length;parent.push(v);add(missing[0],missing[1],v);
 }
 return {open:true,created:parent.length,rounds}
}
```

Run for the two indicated strings, with their default budgets. Exact results:
  * ABabbaB: A order bound 120, created 133, rounds 212; B order bound 120, created 133, merges 13, rounds 262.
  * AbaBBab: A order bound 120, created 133, rounds 213; B order bound 120, created 133, merges 13, rounds 262.
Each completed output has exactly 120 distinct active rows and all four transitions defined. These are upper bounds proved by actual relator equations, not experimental guesses of a finite group from incomplete enumeration.

## 3. Exact matrix witnesses: lower bound 120 and identification

For ABabbaB use matrices over F₅ with entries listed row-major
                     x=[0,1,4,3],   y=[2,1,1,1].
For AbaBBab use
                     x=[0,1,4,3],   y=[0,4,1,3].
All determinants are 1 modulo 5. Evaluating each seven-letter word and its actual swap gives the identity matrix. Starting from the identity and multiplying by these two matrices gives all 120 matrices of SL₂(F₅) in each case. This last exact finite reachability is independently replayable below. Because SL₂(F₅) has order 5(5²−1)=120 (choose any nonzero first column, then the five second columns with determinant 1), this is an actual surjective group homomorphism, verified on both physical relators. The code uses ordinary mod-five arithmetic and never calls a group-classification oracle.

```js
function matrixWitness(w,x,y){
 const mod=v=>(v%5+5)%5;
 const mul=(p,q)=>[mod(p[0]*q[0]+p[1]*q[2]),mod(p[0]*q[1]+p[1]*q[3]),mod(p[2]*q[0]+p[3]*q[2]),mod(p[2]*q[1]+p[3]*q[3])];
 const inv=p=>[p[3],mod(-p[1]),mod(-p[2]),p[0]];
 const I=[1,0,0,1],eq=(p,q)=>p.join("")===q.join("");
 const ev=(w,x,y)=>[...w].reduce((p,c)=>mul(p,{a:x,A:inv(x),b:y,B:inv(y)}[c]),I);
 let q=[I],seen=new Set([I.join("")]);
 for(let i=0;i<q.length;i++)for(let g of [x,y]){let p=mul(q[i],g),key=p.join("");if(!seen.has(key)){seen.add(key);q.push(p)}}
 return {detX:mod(x[0]*x[3]-x[1]*x[2]),detY:mod(y[0]*y[3]-y[1]*y[2]),relations:[ev(w,x,y),ev(w,y,x)],size:q.length}
}
```

Exact replay, both actual relations equal [1,0,0,1], size 120:
```json
[{"w":"ABabbaB","x":[0,1,4,3],"y":[2,1,1,1],"detX":1,"detY":1,"relations":[[1,0,0,1],[1,0,0,1]],"size":120},{"w":"AbaBBab","x":[0,1,4,3],"y":[0,4,1,3],"detX":1,"detY":1,"relations":[[1,0,0,1],[1,0,0,1]],"size":120}]
```
The two upper bounds 120 and these matching actual quotient witnesses force the two presented groups to be isomorphic to SL₂(F₅). By the actual local marked handle construction, π₁Z is one of these two groups. This is solely a group-theoretic identification and needs no arbitrary manifold recognition or Poincaré conjecture. If one additionally wished to identify the oriented manifold or its branch knot, that would require a separate actual geometric argument or appropriate noncircular classical branched-cover/spherical theorem, not just this group calculation.

Independent hostile WHOLE requested especially actual word normalization, legal transition/collision proof and independent fresh execution of all three tiny routines. No public or paid actions.