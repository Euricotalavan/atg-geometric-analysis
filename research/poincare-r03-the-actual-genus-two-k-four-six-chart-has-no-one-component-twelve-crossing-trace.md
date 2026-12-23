# The actual genus-two \(K_{4,6}\) chart has no one-component twelve-crossing trace

Let \(c\ne1\) be an actual common-kernel class in a genuine genus-two Heegaard splitting of an integral homology sphere with distance at least three. If there is **no** essential simple actual cuff with \(i(c,b)=2\), then its minimum generic self-intersection count is at least **thirteen**. In particular any genuine twelve-crossing minimum in this original scope must have the actual cuff and the corresponding second height type from the [equality theorem](poincare-r03-genus-two-twelve-crossing-equality-has-two-actual-marked-dual-height-types.md). This is not an exclusion of that second height type, and it asserts no original genus drop.

## 1. Recover the physical polygon pairing and true straight continuation

The [twelve-crossing bound](poincare-r03-one-actual-two-contact-cuff-forces-one-parallel-bundle-and-twelve-crossings-in-genus-two.md) reduces the assertion to a genuine minimum at twelve. In the no-cuff case the actual dual is the simple \(K_{4,6}\), and one part has constant integral face height with the other split equally between the two neighboring heights, by the equality theorem.

Label the four vertices of the smaller dual part by \(0,1,2,3\), call them \(A\), and label the six vertices of the other part by \(B\). Draw the actual diagonal between the two \(A\) corner slots in each of the twelve dual squares. The slots are distinct: at the intervening \(B\) vertex the two consecutive dual edges have different ends because the graph is simple, with degree four there. The same argument at \(A\) shows the two \(B\) slots are distinct. The diagonal map has four actual vertices, twelve edges, and six genuine quadrilateral disk polygons, one around each \(B\). Indeed cutting the old squares on their diagonals gives true triangular sectors around each \(B\), sewn cyclically along its four old dual edges to make its polygon. Each polygon visits all four distinct \(A\)'s once. In an oriented enumeration take its four boundary sides in the polygon orientation, start at label \(0\), and pair every side \(u\to v\) with a side \(v\to u\). The link of every label must be one actual circle in the assembled map; equivalently the corner adjacency test below must have exactly four components, since gluing never mixes labels and every label occurs. No candidate is discarded merely for the topology of its projection. Every original pairing appears in this construction up to relabeling \(A,B\).

If \(A\) has constant height, the three low and three high \(B\)-polygons must be paired only across the two groups: a true square has one low and one high \(B\) corner. Inside each group only its multiset of three oriented polygon orders matters, as relabeling polygons does not affect link or trace component counts. There are six oriented cyclic orders, hence \(56=\binom{8}{3}\) multisets per group. If \(B\) has constant height, relabel the two low \(A\)'s as \(0,1\) and the two high ones as \(2,3\). Each actual diagonal now joins different \(A\) heights, so each oriented polygon order is either \(0,2,1,3\) or its reverse, the only alternating cyclic order up to orientation. All directed side incidences can match only if there are exactly three of each orientation. In this case a pairing likewise joins one of the three forward polygons to a reversed one. These are all possibilities, without assuming any additional symmetries.

The original primal trace runs along one segment for every **polygon corner**: that corner represents the corresponding actual dual \(A\)–\(B\) edge. For a glued polygon side with initial corner \(u\) on one polygon and initial corner \(v\) on its reversed partner, let \(u',v'\) be the next corners in the respective polygon orders. The genuine radial square has side slots \(u,u',v,v'\) in cyclic order, since the partners reverse endpoint labels. Its diagonal corresponds to the actual original primal crossing, and the straight continuation there joins \(u\) to \(v\) and \(u'\) to \(v'\), i.e. opposite slots, not adjacent slots. The actual vertex-link adjacencies of the polygon gluing instead join \(u\) to \(v'\) and \(u'\) to \(v\), matching the labels. Thus the two graph counts on the same 24 corners distinguish actual surface links from actual trace traversal.

## 2. Exact finite replay

The complete replay has the following output. “Matched” counts all endpoint-oriented side pairings in the roster just described, with the chosen polygon-multiset conventions. “Valid” means exactly four actual assembled vertex links. The last two columns give the true straight-trace component counts of all valid pairings.
\[
\begin{array}{c|r|r|r|r}
\text{constant part}&\text{matched}&\text{valid}&2\text{ components}&6\text{ components}\\\hline
 A&9136&216&72&144\\
 B&1296&36&12&24
\end{array}
\]
There is no one-component trace. This excludes the genuine \(q=12\) no-cuff chart, because the supplied class is represented by one parameter circle. No freeness of a provisional polygon presentation or closed 3-manifold recognition is used.

The following exact integer replay checks the component counts two ways. In the permutation check the actual corner successor is \(\operatorname{next}\circ P\), where \(P\) pairs oriented polygon sides. A directed trace state on corner \(i\) leaves via either its outgoing or incoming polygon side. From the outgoing state it arrives at corner \(P(i)\) via that corner's outgoing side, so the next departure is incoming; from the incoming state it arrives at \(\operatorname{next}(P(\operatorname{prev}(i)))\) via the incoming side, so the next departure is outgoing. The resulting permutation of the 48 directed states has two cycles for each unoriented straight component.

```javascript
const cycles4=[];
for(let a=1;a<=3;a++) for(let b=1;b<=3;b++)
  if(a!==b) cycles4.push([0,a,b,6-a-b]);
const next=i=>i-i%4+(i+1)%4, prev=i=>i-i%4+(i+3)%4;
const edge=(a,b)=>4*a+b;
const triples=[];
for(let i=0;i<6;i++)for(let j=i;j<6;j++)for(let k=j;k<6;k++)
  triples.push([cycles4[i],cycles4[j],cycles4[k]]);
function orbitCount(n,step){
  const seen=new Uint8Array(n); let total=0;
  for(let i=0;i<n;i++)if(!seen[i]){
    total++;
    for(let j=i;!seen[j];j=step(j))seen[j]=1;
  }
  return total;
}
function components(graph){
  const seen=new Uint8Array(24);let total=0;
  for(let i=0;i<24;i++)if(!seen[i]){
    total++; const queue=[i]; seen[i]=1;
    for(let j=0;j<queue.length;j++)for(const k of graph[queue[j]])
      if(!seen[k]) {seen[k]=1;queue.push(k);}
  }
  return total;
}
function match(f,stats) {
  const possibilities=Array.from({length:16},()=>[]);
  for(let v=12;v<24;v++){
    const face=f[v>>2], i=v%4;
    possibilities[edge(face[(i+1)%4],face[i])].push(v);
  }
  const P=new Int8Array(24), used=new Uint8Array(24);
  function check(){
    stats.matched++;
    const link=Array.from({length:24},()=>[]);
    const trace=Array.from({length:24},()=>[]);
    const join=(graph,u,v)=>{graph[u].push(v);graph[v].push(u);};
    for(let u=0;u<12;u++){
      const v=P[u], u2=next(u), v2=next(v);
      join(link,u,v2);join(link,u2,v);
      join(trace,u,v);join(trace,u2,v2);
    }
    const linkCount=components(link);
    if(linkCount!==orbitCount(24,i=>next(P[i])))throw Error("link count");
    if(linkCount!==4)return;
    stats.valid++;
    const count=components(trace);
    const directed=orbitCount(48,
      k=>k%2===0?2*P[k>>1]+1:2*next(P[prev(k>>1)]));
    if(directed!==2*count)throw Error("trace count");
    stats.count[count]=(stats.count[count]||0)+1;
  }
  function search(u){
    if(u===12){check();return;}
    const f0=f[u>>2],i=u%4;
    for(const v of possibilities[edge(f0[i],f0[(i+1)%4])])
      if(!used[v]){
        P[u]=v;P[v]=u;used[v]=1;
        search(u+1);
        used[v]=0;
      }
  }
  search(0);
}
const A={matched:0,valid:0,count:{}},B={matched:0,valid:0,count:{}};
for(const first of triples)for(const second of triples)match([...first,...second],A);
const u=[0,2,1,3],v=[0,3,1,2];
match([u,u,u,v,v,v],B);
const result={A,B};
const expected={A:{matched:9136,valid:216,count:{2:72,6:144}},
                B:{matched:1296,valid:36,count:{2:12,6:24}}};
if(JSON.stringify(result)!==JSON.stringify(expected))throw Error(JSON.stringify(result));
return result;
```