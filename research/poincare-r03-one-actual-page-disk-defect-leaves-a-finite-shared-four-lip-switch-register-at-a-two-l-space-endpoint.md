# One actual page disk defect leaves a finite shared four-lip switch register at a two-L-space endpoint

Keep the actual injected nonunit opposite-lid comparison, both supplied L-space sides, and the same true covered page and ordered moduli \(x<y\) of the [signed three-pair theorem](poincare-r03-the-two-actual-directed-covers-and-signed-charge-leave-only-three-two-l-space-modulus-pairs.md). The actual four-holed-sphere cuts of an actual minimum page, after removing inessential circles as in the old covered-page proof, can have no circle cuts at all. All cut page pieces are disks, and exactly one genuine vertex has one less disk than its per-vertex bound. Their actual chord types can therefore be encoded in a single binary matrix, not two independently chosen directed partitions. The exact finite register below gives \(4/2\), \(2/2\), \(2/2\) normalized matrices, for \((x,y)=(3,23),(5,17),(9,11)\) with defect at a larger/smaller vertex respectively. These are necessary states of the marked local pairing model, not a realization of their disks in the actual 3-manifold, a classification of the opposite, or a proof that any branch occurs.

## 1. Actual chords and the unique disk deficit

As in the [actual complete bipartite cover, §§1–3](poincare-r03-the-actual-general-nonunit-opposite-lid-has-a-complete-bipartite-meridional-cover-and-a-two-girth-genus-bound.md), each actual cut sphere meets the oriented inverse core in four points. The chosen page meets it in exactly two proper interval chords across its true four punctures, and possible essential circles. The four lip names, with positive directions as in the [actual four-interval circuit, §1](poincare-r03-the-actual-opposite-lid-common-two-slope-quotient-is-one-marked-length-four-relator-product.md#1-the-physical-plate-circuit-and-its-exact-cyclic-word), are lower right \(a\), lower left \(u\), upper right \(v\), upper left \(w\). The R core intervals run \(a\to u\) and \(w\to v\); the H intervals run \(u\to w\) and \(v\to a\). These are the same four actual labels on either side of every true lifted \(S\), via the one inherited based lift. In each piece the oriented page boundary uses each of its real K-intervals once, in its given direction. Thus the two chords pair an incoming endpoint to an outgoing endpoint. The only options are
\[
 (u,a),(v,w) \quad\hbox{or}\quad (u,w),(v,a).
\]
In the first option the R type continues and the H type switches, and in the second the R type switches and the H type continues. This is a physical complement, not an orientation choice for an abstract matching. Reversing the common core direction exchanges incoming with outgoing on both sides and leaves the same two continuation/switch classifications.

In one true cover vertex, the chords therefore induce a permutation of its directed edge uses: follow an actual K-interval and the paired chord to the next interval. Its cycles are exactly the cut boundary components that use K-intervals, including the boundaries of all disk pieces. A boundary component without K-intervals is a closed circle cut: any chord endpoint on that boundary would continue along a K-interval. Splitting repeated vertices of a directed closed walk into simple cycles only raises or preserves their count and never adds a used edge. Thus the total number of these boundary cycles at this vertex is at most its directed packing bound \(B_v\), not just the number \(D_v\) of disk pieces.

The [exact one-disk slack, §3](poincare-r03-the-two-actual-directed-covers-and-signed-charge-leave-only-three-two-l-space-modulus-pairs.md#3-the-resulting-one-disk-slack-in-the-actual-lifted-page) says \(\sum_v(B_v-D_v)+E_-=1\), where \(E_-\) is the total absolute negative Euler characteristic. If \(E_-=1\), every vertex has its maximal \(B_v\) disk pieces, so no nondisk component can have a K-interval boundary. Any circle-only pieces then glue only to each other, away from the disk pieces, and would give a closed component of the connected original page. This is impossible and there are disk pieces since the page has its one K-boundary. Therefore \(E_-=0\) and exactly one vertex has one missing disk. All nondisk components would be annuli, because the cut pieces are orientable, no cut piece can be closed, and their Euler characteristic is zero. There is at most one boundary cycle with K-intervals on a nondisk component in the whole cover. If there is none, the same connectedness argument excludes all nondisk pieces. If there is one, its annulus has one circle-only boundary, and every other annulus contributes two circle-only boundaries. This is odd, whereas each actual closed circle intersection contributes exactly two such cut boundaries. Thus there is none, and all pieces are disks. In particular the exact deficits of the actual transfer permutations, not just upper bounds on their disk counts, are zero everywhere except one vertex with deficit one.

## 2. The finite grid and what is normalized

Label true S-copies by the cyclic deck group of order \(xy\). The two reductions give the two classes of incident vertices by the actual Chinese remainder identification. Use coordinate \(i\in\mathbb Z/x\) on the smaller-sheet graph and \(j\in\mathbb Z/y\) on the larger-sheet graph, independently scaling them by the units that put the genuine steps in \(\{2,-1\}\) and \(\{k,-1\}\), with \(k=4,3,3\), respectively. This changes only sheet labels; multiplying by a cyclic unit and exchanging both incoming and outgoing type names preserve continuation versus switching. The actual graph has one S-copy for each \((i,j)\). The large-vertex graphs are the rows indexed by \(i\), each with local labels \(j\); its row bit is \(1\) if the actual large graph switches. At the small-vertex graph, the column indexed by \(j\), the switch bit is its complement at every local label \(i\), by §1. Translating either cyclic coordinate simultaneously through the matrix preserves the exact tests for all rows and columns.

The reusable directed permutation takes state \((v,t)\) along the \(t\)-edge out of \(v\), to \(v'=v+\Delta_t\), and then to state \((v',t\mathbin{\mathrm{xor}}m_{v'})\), where \(m\) is that vertex's switch mask. It has two cycles at zero mask because both steps are units. Toggling a bit composes with a single transposition, so its number of cycles modulo two equals the mask weight modulo two. This determines the last large row from the other rows by the exact column count parity. In a row-defect state translate its row to \(x-1\), then choose row zero numerically least among its rotations by translating the column direction. In a column-defect state translate its column to zero, then choose row zero to have numerically least value among row values by translating in the row direction. We do not quotient other symmetries or resolve every possible normalization tie. The table counts exactly the matrices satisfying these specified conditions. This normalization is complete for covering all possible actual pairings; no change to which of the four actual punctures is which is performed.

The exact standalone below checks all \(2^n\) local switch masks at each of the six actual moduli. It then checks compatible column prefixes for each eligible row sequence, rejecting a prefix only if it agrees with no full column of the required count. Column parity gives the last row exactly, and it is tested against both its local register and all full columns. All normalized surviving row masks are shown in the replay output.

| smaller \(x\) | larger \(y\) | defect in a larger-vertex row | defect in a smaller-vertex column |
|---:|---:|---:|---:|
| 3 | 23 | 4 | 2 |
| 5 | 17 | 2 | 2 |
| 9 | 11 | 2 | 2 |

## 3. Untouched exact replay

```javascript
"use strict";
const check=(x,s)=>{if(!x)throw Error(s);};
const pairs=[[3,23,4,2,8,4,2],[5,17,3,3,7,2,2],[9,11,3,5,5,2,2]];
function local(n,k,B){
  const nE=2*n,lim=2**n;
  const next=Array.from({length:nE},(_,e)=>2*(((e>>1)+(e&1?n-1:k))%n));
  const seen=new Int32Array(nE), normal=[],defect=[];
  for(let mask=0;mask<lim;mask++){
    const stamp=mask+1;let C=0;
    for(let j=0;j<nE;j++)if(seen[j]!==stamp){
      C++;let e=j;
      do{seen[e]=stamp;const v=next[e];e=v+((e&1)^((mask>>>(v>>1))&1));}while(e!==j);
    }
    if(C===B)normal.push(mask);if(C===B-1)defect.push(mask);
    check(C<=B,"exact proven local bound");
  }
  return {n,k,B,normal,defect};
}
function coupled(small,large,mode){
  const x=small.n,y=large.n,fullX=(1<<x)-1,fullY=(1<<y)-1;
  const endOK=new Uint8Array(1<<y);
  for(const v of mode==="row"?large.defect:large.normal)endOK[v]=1;
  const rotate=v=>((v<<1)&fullY)|(v>>(y-1));
  const cols=[];
  for(let j=0;j<y;j++){
    const subset=mode==="col"&&j===0?small.defect:small.normal;
    const pref=Array.from({length:x+1},(_,i)=>new Uint8Array(1<<i));
    for(const v of subset){const w=fullX^v;for(let i=0;i<=x;i++)pref[i][w&((1<<i)-1)]=1;}
    cols.push(pref);
  }
  let xor=(small.B&1)?0:fullY;if(mode==="col")xor^=1;
  const partial=new Uint16Array(y),seq=new Int32Array(x),sol=[];
  function admissible(mask,i){
    for(let j=0;j<y;j++)if(!cols[j][i+1][partial[j]|(((mask>>>j)&1)<<i)])return false;
    return true;
  }
  function dfs(i,preXor,min){
    if(i===x-1){
      const mask=xor^preXor;
      if(mask>=min&&endOK[mask]&&admissible(mask,i)){seq[i]=mask;sol.push(Array.from(seq));}
      return;
    }
    for(const mask of large.normal){
      if(mask<min)continue;
      if(i===0&&mode==="row"){
        let v=rotate(mask),yes=true;
        while(v!==mask){if(v<mask){yes=false;break;}v=rotate(v);}
        if(!yes)continue;
      }
      if(!admissible(mask,i))continue;
      seq[i]=mask;const bit=1<<i;
      for(let j=0;j<y;j++)partial[j]|=(((mask>>>j)&1)<<i);
      dfs(i+1,preXor^mask,i===0&&mode==="col"?mask:min);
      for(let j=0;j<y;j++)partial[j]&=~bit;
    }
  }
  dfs(0,0,0);return sol;
}
const result=[];
for(const [x,y,k,Bx,By,r,c] of pairs){
  const small=local(x,2,Bx),large=local(y,k,By);
  const row=coupled(small,large,"row"),col=coupled(small,large,"col");
  check(row.length===r&&col.length===c,"exact normalized joint count");
  result.push({x,y,small:[small.normal.length,small.defect.length],large:[large.normal.length,large.defect.length],row,col});
}
return result;
```
