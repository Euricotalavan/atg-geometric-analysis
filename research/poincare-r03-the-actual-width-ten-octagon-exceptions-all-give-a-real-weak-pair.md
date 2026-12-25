# The actual width-ten octagon exceptions all give a real weak pair

Keep a connected actual strong finite-\(29\) no-two-contact mixed theta chart. On a side measured at opposite width ten the old two real pants, based together across the **actual octagon cuff \(e\)**, intersect in precisely \(\langle e\rangle\). In consequence every supplied connected mixed light selection of widths \(9/9\) **or** \(9/10\) has this same common marked octagon intersection on both real old banks, using the [width-nine theorem](poincare-r03-the-actual-octagon-is-a-common-exact-same-cuff-intersection-in-every-connected-nine-nine-mixed-theta-chart.md) on the other side. This does not assert that a full chart in the branch exists, test other conjugate intersections, or assert injectivity or an obstruction after any restoration.

## 1. Certify proper free factors without a cut-vertex inference

Use precisely the [previous genuine width-ten conservative atlas](poincare-r03-the-actual-width-ten-mixed-theta-old-bank-atlas-leaves-a-cut-vertex-octagon-exception.md). It kept 224 octagon-rank-two records in each of the two true traversal orders, distinguished from the other 5008 retained local rows. A cut vertex alone was not used to omit any of the 224. For every such record read the actual wide opposite rim \(b\) in the **original full three-disk basis** \((a,A_1,A_2)\) of the genuine first bank. Start at the real selected vertex \(0\) in the normalized positive \(b\)-traversal and read all ten signed letters. This is the physical cyclic word before cutting out the old \(a\)-handle, not a word on the two-rank subgroup used for the octagon. No letters are discarded because of the cut vertex.

For a signed multiplier \(m\) from this three-letter basis or its inverses, fix its underlying generator. On each other positive generator \(x_i\) allow the substitution
\[
                  x_i\longmapsto m^{-\ell_i}x_i m^{r_i},
                  \qquad \ell_i,r_i\in\{0,1\}.
\]
Each such rule is an actual free automorphism, with inverse \(x_i\mapsto m^{\ell_i}x_i m^{-r_i}\), because the multiplier remains fixed. The replay checks both inverse compositions literally on all three generators. Apply these maps and cyclic reduction, exploring only strict reductions of word length. This search is finite, but **no completeness property** of Whitehead minimization is needed: an accepted witness consists of concrete invertible maps sending the actual conjugacy class to a word using only two generator names. The witness is re-evaluated on the original signed word before acceptance. In particular it certifies a genuine proper free factor of the **same** old free group, up to conjugacy, with no inference about failures to find such a witness.

There are 192 distinct literal signed input words in the 224 exceptions for each actual traversal, with no relabelling of the two physical retained names. All 224 exceptions in each traversal have a checked witness. The number requiring each number of substitutions in this fixed witness search is
\[
               \begin{array}{c|rrr}
               \text{witness length}&3&4&5\\\hline
               \text{rows in each actual traversal}&16&144&64 .
               \end{array}
\]
The two displayed transfer directions retain 384 distinct input words combined. An explicit control in the physical signed basis \((a,A_1,A_2)=(1,2,3)\) is the word \((1,1,3,3,-1,-3,2,2,2,3)\), whose verified sequence sends the conjugacy class to the cyclic word \((3,2,2,2)\). This is not a merely formal conjugator for the octagon group: it is a proper-factor witness for the whole opposite rim in the genuine first-bank group.

By the [genuine proper-factor meridian construction](poincare-r03-a-proper-free-factor-for-an-actual-simple-handlebody-rim-gives-a-real-disjoint-meridian.md), each witness forces an actual essential disk in the first bank disjoint from the actual embedded \(b\). That disk and the supplied opposite \(b\)-disk violate strong irreducibility. Thus none of the rank-two records can occur in the given full strong chart. The true based rank-one intersection then equals \(\langle e\rangle\) by the old cuff's genuine primitiveness in the injected pants subgroup, as in the width-nine argument. Across the other bank the marked eight-corner boundary is the very same \(e\); normalization of bigon labels plays no role.

## 2. Exact checked extension of the width-ten standalone

Use the literal standalone body from §3 of the linked conservative width-ten atlas. Make precisely the following replacements. In particular keep all its earlier counts, graph tests, signed words, and physical exception controls unchanged. No output of any older search is imported.

1. Replace the unique occurrence of `function widthTen(B){` by:

~~~js
const niel=[];
function free(w){
 const v=[];for(const u of w){if(v.at(-1)===-u)v.pop();else v.push(u);}return v;
}
function cyclic(w){let v=free(w);while(v.length>1&&v[0]===-v.at(-1))v=v.slice(1,-1);return v;}
const inverseWord=w=>w.slice().reverse().map(x=>-x);
function subst(w,A){return free(w.flatMap(x=>x>0?A[x]:inverseWord(A[-x])));}
for(const m of [1,-1,2,-2,3,-3])for(let bits=0;bits<16;bits++){
 const A=[null,[1],[2],[3]],I=[null,[1],[2],[3]];let j=0;
 for(const x of [1,2,3])if(x!==Math.abs(m)){
  const l=(bits>>j++)&1,r=(bits>>j++)&1;
  A[x]=[...(l?[-m]:[]),x,...(r?[m]:[])];
  I[x]=[...(l?[m]:[]),x,...(r?[-m]:[])];
 }
 for(const x of [1,2,3])assert(subst(A[x],I).join()===String(x)&&subst(I[x],A).join()===String(x),"inverse Nielsen maps");
 niel.push({m,bits,A,I});
}
const safety=new Map;
const support=w=>new Set(w.map(Math.abs)).size;
function missingWord(w){
 const key=w.join();if(safety.has(key))return safety.get(key);
 const seen=new Set([key]),trail=[{w,plan:[]}];
 for(let i=0;i<trail.length;i++){
  const {w:z,plan}=trail[i];
  if(support(z)<3){
   let q=w;for(const k of plan)q=cyclic(subst(q,niel[k].A));
   assert(q.join()===z.join()&&support(q)<3,"literal proper free-factor witness");
   const out={out:q,plan};safety.set(key,out);return out;
  }
  for(let k=0;k<niel.length;k++){
   const t=cyclic(subst(z,niel[k].A));
   if(t.length>=z.length||seen.has(t.join()))continue;
   seen.add(t.join());trail.push({w:t,plan:plan.concat(k)});
  }
 }
 safety.set(key,null);return null;
}

const certs=[];
function widthTen(B){
~~~

2. Replace the unique occurrence of `const total=Array(10).fill(0),histAll={},histCertain={},histCut={},examples={};` by:

~~~js
const total=Array(10).fill(0),histAll={},histCertain={},histCut={},examples={},ver={tested:0,passed:0,depth:{},failed:[],words:{}};
~~~

3. Replace the unique occurrence of `if(!examples[t])examples[t]={counts,names,signs:s.slice(3),a,c,cuffs:rp,noCutVertex};` by:

~~~js
if(!examples[t])examples[t]={counts,names,signs:s.slice(3),a,c,cuffs:rp,noCutVertex};
     if(rp[2]===2){
        assert(!noCutVertex,"same original 224 local exceptions");
        const bw=W.map(d=>(d%2?-1:1)*(1+(d>>1)));
        assert(bw.length===10&&cyclic(bw).join()===bw.join(),"unchanged root-based actual b word");
        ver.tested++;
        const v=missingWord(bw),key=bw.join();
        ver.words[key]=(ver.words[key]??0)+1;
        if(v){ver.passed++;ver.depth[v.plan.length]=(ver.depth[v.plan.length]??0)+1;}
        else if(!ver.failed.includes(key))ver.failed.push(key);
     }
~~~

4. Replace the unique occurrence of `return {B,bigons,total,histAll,histCertain,histCut,examples};` by:

~~~js
certs.push({B,...ver});
 return {B,bigons,total,histAll,histCertain,histCut,examples};
~~~

5. Replace the final `return out;` by:

~~~js
for(const r of certs){
 assert(r.tested===224&&r.passed===224&&r.failed.length===0&&Object.keys(r.words).length===192,
        "every genuine width-ten local e exception has a proper-factor witness");
 assert(JSON.stringify(r.depth)==='{"3":16,"4":144,"5":64}',"exact verified witness depth distribution");
}
assert(safety.size===384&&[...safety.values()].every(v=>v!==null),"all distinct literal words certified");
const expected=[["1,1,3,3,-1,-3,2,2,2,3",{"out":[3,2,2,2],"plan":[65,12,76,4]}],["1,1,-3,-3,-1,-3,2,2,2,3",{"out":[-3,2,2,2],"plan":[67,12,66,8]}]];
assert(JSON.stringify([...safety.entries()].slice(0,2))===JSON.stringify(expected),"two explicit marked witness controls");
return certs.map(({words,...r})=>({...r,distinct:Object.keys(words).length}));
~~~
