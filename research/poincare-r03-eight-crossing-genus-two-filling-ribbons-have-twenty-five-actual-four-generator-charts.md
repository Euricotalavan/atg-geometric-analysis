# Eight-crossing genus-two filling ribbons have twenty-five actual four-generator charts

Let \(c\) be a genuine oriented filling immersed circle on a closed oriented genus-two surface, with zero original integral homology, precisely eight ordinary transverse double points, and no other multiple points or shared stretches. Require that no true disk face is a monogon or digon, as holds for a smooth strictly negatively curved geodesic by the [true convex disk-lift argument](poincare-r03-comparison-triangles-give-a-bounded-cone-competitor-with-the-same-marked-kernel-systole.md), §1. Then one of the twenty-five literal marked rows below applies. Each gives the original actual surface on four specifically rooted graph generators, and the actual old \(c\) word on the same generators. Neither a matching Heegaard quotient nor its existence is inferred from these rows alone.

## 1. Deterministic compilation in the actual old graph

The true trace has eight vertices and sixteen edges, so it has precisely six disk faces on the filled genus-two surface. As in the [seven-crossing roster](poincare-r03-seven-crossing-genus-two-null-traces-pack-four-actual-essential-systems-and-force-length-above-four-systoles.md), a true cellular two-chain bounding \(c\) supplies neighboring integer face heights with signed jump one across every old oriented edge. Register the true temporal visit word by order of first appearance, then use the least word over all temporal start points and both directions. Dart \(2i\) leaves visit \(i\) forward, dart \(2i+1\) leaves it backwards. At visits \(p<q\) the two choices of actual cyclic rotation are \((2p,2q,2p+1,2q+1)\) and \((2p,2q+1,2p+1,2q)\), the latter when the named bit is set. Use edge reversal followed by this true rotation to get the face circuits. The simultaneous mirror complements all eight bits; for the unoriented list it is sufficient to use masks below 128. This is a complete roster by chart, not an assertion that no different encodings could describe equivalent unmarked curves.

Here is the actual compiler for any such cellular chart. In increasing temporal edge order take the first edges joining different components of the physical graph, until there is a spanning tree \(T\). Base every surviving forward edge by the unique true tree paths from a common old vertex to its ends, and write all true face circuits and the old temporal loop in that graph basis. The dual graph on the true face disks using only edges **outside** \(T\) is connected. Indeed if it were disconnected, the mod-two boundary of the sum of the faces of one dual component would be a nonzero cycle carried by the actual tree \(T\). It is nonzero because the whole true dual is connected (paths between face interiors can be taken to avoid vertices and to cross edges transversely); a tree carries no nonzero mod-two cycle. Therefore take a dual spanning tree \(S\) by the same increasing edge rule in that complement.

Root this genuine dual tree at the face containing dart zero. Eliminate leaf faces successively, going towards that root. For the actual dual edge from a leaf component to its parent, the corresponding generator occurs exactly once in that actual current leaf boundary (its two face incidences are on different current dual components). Solve the leaf relator for that generator and substitute its signed word in every actual tracked old edge, remaining face, and temporal loop. Equivalently one joins the two disk cells along this specific edge before composing their remaining boundary maps; repeated boundary vertices or remaining identifications are retained in those maps. The dual tree guarantees this described leaf operation through every stage. This is literal Tietze elimination on the original rooted graph and actual disk attaching words, not an unspecified basis change. At the end there are four remaining old edges and one remaining face relation. In increasing old edge order call those edges \(a,b,c_0,d\), with the letters in the table and code written \(a,b,c,d\). Uppercase denotes inverse. The actual attached relation and the true original \(c\) now have exactly the recorded words and actual rooted classes. The integral class of the temporal word is zero as it was on the original surface.

## 2. Exact chart catalogue and replay

The literal columns are the old time word, old rotation mask, four surviving old edges, surface face word, and old trace word. For a simultaneous mirror or changed temporal start, use the corresponding genuine re-registration above. The inverse or a cyclic conjugate of a face word generates the same normal relation; the solver back-substitution still tracks each physical old edge.

| True time word | Mask | Old edges of a,b,c,d | Surface face | True trace |
|---|---:|---|---|---|
| 0120324354657617 | 84 | 8, 10, 12, 14 | `badcADBC` | `dcADBCdaCDADabcd` |
| 0120324356157467 | 20 | 6, 10, 12, 13 | `dcbDaBAC` | `bDaBACAdBaDbcd` |
| 0120324356157467 | 66 | 10, 12, 13, 14 | `adbcDCAB` | `BAcDCCabcd` |
| 0120324356176475 | 20 | 6, 12, 13, 14 | `cdbCaDAB` | `CaDABAcaDCdbcd` |
| 0120324513647657 | 45 | 8, 13, 14, 15 | `cdbCBADa` | `dADcBDCaDCdbcd` |
| 0120324516537467 | 98 | 10, 12, 13, 14 | `dbaDCAcB` | `BDCAcaCbcd` |
| 0120324516746357 | 98 | 12, 13, 14, 15 | `abACBDcd` | `cdbACBDcaCACBDabcd` |
| 0120324563571476 | 52 | 4, 8, 12, 15 | `bacADCBd` | `ADCBdabDcd` |
| 0120324567135476 | 52 | 12, 13, 14, 15 | `bcBaDACd` | `DACdBDabcd` |
| 0120341546726357 | 42 | 10, 11, 13, 14 | `dabDCBcA` | `bDCBcABCabcd` |
| 0120341546736257 | 68 | 10, 12, 13, 14 | `cdabCBDA` | `BDAADCdaabcd` |
| 0120341562475376 | 91 | 8, 9, 14, 15 | `dcACBDab` | `AdBabDACBDabcd` |
| 0120341562735746 | 91 | 8, 13, 14, 15 | `dcACBDab` | `AdBabDACBDabcd` |
| 0120341563725746 | 106 | 10, 11, 12, 15 | `cabADBCd` | `bADBCBdabc` |
| 0120341563764257 | 68 | 11, 12, 13, 14 | `cabCBDAd` | `BDAdACaDabcd` |
| 0120341563765247 | 21 | 10, 13, 14, 15 | `bCBAdcaD` | `AdcacBACCDCDabcd` |
| 0120341567435276 | 36 | 9, 13, 14, 15 | `baDAcBCd` | `CdABaDDbcd` |
| 0120341567465273 | 106 | 12, 13, 14, 15 | `abcDCABd` | `bcDCABdCABcDCaabcd` |
| 0120345263157647 | 18 | 10, 13, 14, 15 | `aCAbDBcd` | `bDBcdCAbDBDBaCbdcd` |
| 0120345263157647 | 53 | 6, 10, 12, 15 | `CdcABDab` | `ABaCBAdbaCDcbcABDabd` |
| 0120345263761547 | 53 | 10, 12, 14, 15 | `AdcabCBD` | `bCBcBACCDabccd` |
| 0120345265137647 | 18 | 10, 12, 13, 14 | `adbcDCAB` | `BCAcDCabcd` |
| 0120345265137647 | 100 | 6, 8, 12, 13 | `daDbcABC` | `ABCabDcd` |
| 0120345267431576 | 34 | 12, 13, 14, 15 | `aDbcBACd` | `CdABDDabcd` |
| 0120345617426375 | 45 | 12, 13, 14, 15 | `BdbcACDa` | `BdbcACdcaCBDDACDabcd` |

The exhaustive replay below enumerates 65,346 normalized visit words and checks exactly these twenty-five rows. It additionally returns the two actual tree selections and the four-letter word of **every** old directed generator, needed to re-register prospective real curves later. It does not identify any actual marked handlebody kernel from the word pair.

~~~js
const n=8,N=2*n,D=2*N;
const flip=Array.from({length:D},(_,d)=>(d+(d%2?D-3:3))%D);
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
function lower(w,start,sign){
  const seen=Array(n).fill(-1);let k=0;
  for(let i=0;i<N;i++){
    const x=w[(start+i*sign+N)%N];
    if(seen[x]===-1)seen[x]=k++;
    if(seen[x]!==w[i])return seen[x]<w[i];
  }return false;
}
const red=a=>{let b=[];for(const x of a)if(b.at(-1)===-x)b.pop();else b.push(x);return b;};
const inv=a=>a.slice().reverse().map(x=>-x);
function forest(n){let a=Array.from({length:n},(_,i)=>i);
  const r=i=>a[i]===i?i:a[i]=r(a[i]);
  return (i,j)=>{i=r(i);j=r(j);if(i===j)return false;a[i]=j;return true;};
}
function compile(W,f,face){
  const join=forest(n),T=[];
  for(let i=0;i<N;i++)if(join(W[i],W[(i+1)%N]))T.push(i);
  const dual=forest(f.length),S=[],A=Array.from({length:f.length},()=>[]);
  for(let i=0;i<N;i++)if(!T.includes(i)){
    const a=face[2*i],b=face[flip[2*i]];
    if(dual(a,b)){S.push(i);A[a].push([b,i]);A[b].push([a,i]);}
  }
  if(T.length!==7||S.length!==5)throw Error("tree counts");
  let old=Array.from({length:N},(_,i)=>T.includes(i)?[]:[i+1]);
  let R=f.map(p=>red(p.flatMap(d=>d%2?inv(old[edge(d)]):old[edge(d)])));
  let trace=red(old.flat());
  function visit(i,prev){
    for(const [j,s] of A[i])if(j!==prev){
      visit(j,i);
      const key=s+1,Q=R[j],k=Q.findIndex(x=>Math.abs(x)===key);
      if(k<0||Q.filter(x=>Math.abs(x)===key).length!==1)throw Error("literal leaf");
      let v=Q.slice(k+1).concat(Q.slice(0,k));if(Q[k]>0)v=inv(v);
      const change=w=>red(w.flatMap(x=>x===key?v:x===-key?inv(v):[x]));
      R=R.map(change);trace=change(trace);old=old.map(change);
    }
  }
  visit(0,-1);
  const B=Array.from({length:N},(_,i)=>i).filter(i=>!T.includes(i)&&!S.includes(i));
  function print(w){return w.map(x=>{
    const a="abcd"[B.indexOf(Math.abs(x)-1)];if(!a)throw Error("old tree image");
    return x>0?a:a.toUpperCase();
  }).join("");}
  if(B.length!==4||R.slice(1).some(x=>x.length)||R[0].length!==8)throw Error("remaining complex");
  const words=[R[0],trace].map(print);
  for(const w of words)for(const a of "abcd")
    if([...w].filter(c=>c===a).length!==[...w].filter(c=>c===a.toUpperCase()).length)
      throw Error("not balanced");
  return {T,S,B,words,old:old.map(print)};
}
const w=[],used=new Uint8Array(n),rot=new Uint8Array(D),face=new Int8Array(D),
 h=new Int8Array(6),Fwd=Array.from({length:N},(_,i)=>2*i),out=[];
let words=0;
function scan(maxLabel){
  if(w.length<N){
    for(let j=0;j<=Math.min(maxLabel+1,n-1);j++)if(used[j]<2){
      used[j]++;w.push(j);scan(Math.max(maxLabel,j));w.pop();used[j]--;
    }return;
  }
  for(let i=0;i<N;i++)if(lower(w,i,1)||lower(w,i,-1))return;
  words++;
  const ends=Array.from(used,(_,j)=>[w.indexOf(j),w.lastIndexOf(j)]);
  for(let mask=0;mask<128;mask++){
    for(let j=0;j<n;j++){
      const p=2*ends[j][0],q=2*ends[j][1],u=(mask>>j&1)?q+1:q,v=2*q+1-u;
      rot[p]=u;rot[u]=p+1;rot[p+1]=v;rot[v]=p;
    }
    face.fill(-1);const f=[];let good=true;
    for(let d=0;d<D;d++)if(face[d]<0){
      let s=d,k=[];do{face[s]=f.length;k.push(s);s=rot[flip[s]];}while(s!==d);
      if(k.length<3||f.length>=6){good=false;break;}
      f.push(k);
    }
    if(!good||f.length!==6)continue;
    h.fill(127);h[0]=0;
    for(let k=0;k<6&&good;k++)for(const d of Fwd){
      const a=face[d],b=face[flip[d]];
      if(h[a]!==127&&h[b]!==127){if(h[a]-h[b]!==1){good=false;break;}}
      else if(h[a]!==127)h[b]=h[a]-1;
      else if(h[b]!==127)h[a]=h[b]+1;
    }
    if(good&&!h.includes(127))out.push({id:w.join("")+":"+mask,...compile(w,f,face)});
  }
}
scan(-1);
const expected=[["0120324354657617:84",[8,10,12,14],["badcADBC","dcADBCdaCDADabcd"]],["0120324356157467:20",[6,10,12,13],["dcbDaBAC","bDaBACAdBaDbcd"]],["0120324356157467:66",[10,12,13,14],["adbcDCAB","BAcDCCabcd"]],["0120324356176475:20",[6,12,13,14],["cdbCaDAB","CaDABAcaDCdbcd"]],["0120324513647657:45",[8,13,14,15],["cdbCBADa","dADcBDCaDCdbcd"]],["0120324516537467:98",[10,12,13,14],["dbaDCAcB","BDCAcaCbcd"]],["0120324516746357:98",[12,13,14,15],["abACBDcd","cdbACBDcaCACBDabcd"]],["0120324563571476:52",[4,8,12,15],["bacADCBd","ADCBdabDcd"]],["0120324567135476:52",[12,13,14,15],["bcBaDACd","DACdBDabcd"]],["0120341546726357:42",[10,11,13,14],["dabDCBcA","bDCBcABCabcd"]],["0120341546736257:68",[10,12,13,14],["cdabCBDA","BDAADCdaabcd"]],["0120341562475376:91",[8,9,14,15],["dcACBDab","AdBabDACBDabcd"]],["0120341562735746:91",[8,13,14,15],["dcACBDab","AdBabDACBDabcd"]],["0120341563725746:106",[10,11,12,15],["cabADBCd","bADBCBdabc"]],["0120341563764257:68",[11,12,13,14],["cabCBDAd","BDAdACaDabcd"]],["0120341563765247:21",[10,13,14,15],["bCBAdcaD","AdcacBACCDCDabcd"]],["0120341567435276:36",[9,13,14,15],["baDAcBCd","CdABaDDbcd"]],["0120341567465273:106",[12,13,14,15],["abcDCABd","bcDCABdCABcDCaabcd"]],["0120345263157647:18",[10,13,14,15],["aCAbDBcd","bDBcdCAbDBDBaCbdcd"]],["0120345263157647:53",[6,10,12,15],["CdcABDab","ABaCBAdbaCDcbcABDabd"]],["0120345263761547:53",[10,12,14,15],["AdcabCBD","bCBcBACCDabccd"]],["0120345265137647:18",[10,12,13,14],["adbcDCAB","BCAcDCabcd"]],["0120345265137647:100",[6,8,12,13],["daDbcABC","ABCabDcd"]],["0120345267431576:34",[12,13,14,15],["aDbcBACd","CdABDDabcd"]],["0120345617426375:45",[12,13,14,15],["BdbcACDa","BdbcACdcaCBDDACDabcd"]]];
if(words!==65346||JSON.stringify(out.map(r=>[r.id,r.B,r.words]))!==JSON.stringify(expected))
  throw Error("exact chart roster");
console.log(words,out.length,"exact marked four-generator charts");
console.log(JSON.stringify(out));
~~~