# Two exact marked finite targets force infinite group on 704 charge-zero residues

Keep a genuine labelled reference of the actual charge-zero mixed family. Its two independently checked exact finite-target registers are the [binary-icosahedral kernel count](poincare-r03-thirty-eight-actual-charge-zero-phase-residues-force-infinite-group-by-binary-quotient-multiplicity.md) and the [actual \(PSL_2(\mathbb F_7)\) witness register](poincare-r03-an-exact-psl-two-seven-register-leaves-at-most-seven-finite-charge-zero-phases.md). In each of their 32 aligned actual convention rows, using the same oriented two-phase coordinates, the union forces infinite group on exactly **704 of \(1575\)** marked residues through these two criteria. The remaining \(543\) residues have exactly one binary-icosahedral quotient kernel and no \(PSL_2(\mathbb F_7)\) witness; \(328\) have no witness of either kind. These latter \(328\) are not a finite or trivial group assertion. This is a periodic refinement on the supplied genuine family, not a placement of the original old diagram or an improvement of the separate at-most-seven cardinality bound.

## 1. Combine only identically labelled physical references

The two finite calculations use the same \(P\)-side slit page marks, the same actual \(Q\)-side collar trees and phase signs, and the same discrete row \((r,s,c,j,\epsilon)\) for an actual marked convention. In particular merely finding two tables with matching sizes would not suffice to combine them. Match the entire five-entry row of the two replays, and use the **same integers** \((a,b)\) on the \(c\) and other-bigon phases in both tests. Their periods give the common grid \((a\bmod105,b\bmod15)\), where \(105=\operatorname{lcm}(15,7)\) and \(15=\operatorname{lcm}(15,3)\). The independent change to signed reciprocal denominators is the same genuine collar conversion for both tests.

At a true phase residue let the binary digit \(i\in\{0,1,2,3\}\) be the number of its \(2I\) quotient kernels, and let \(j\in\{0,1\}\) record whether the actual \(PSL_2(\mathbb F_7)\) witness exists. If \(i\ge2\) or \(j=1\), the actual group is infinite: the first case gives different onto-kernels to \(2I\), and the second gives a quotient of order \(168\). Neither can happen in a nontrivial finite integral homology-sphere group, which would itself be \(2I\) by the actual group-only classification. Triviality is excluded in either case by the existence of a nontrivial quotient. If \(i=1,j=0\), a finite group would have to be nontrivial and is not recognized by these tests. If \(i=j=0\), there is no such witness; finiteness or triviality is not inferred. In particular only this last case could contain a trivial group, while a nontrivial finite group could occur only in the \(i=1,j=0\) case.

Across every actual common grid, the binary multiplicity alone forces infinity at \(266\) positions and the \(PSL_2(\mathbb F_7)\) witness alone does so at \(450\); their actual overlap is \(12\). Thus their union contains \(704\) positions. For each fixed \(c\) phase the count of remaining \(d\)-residues capable of a nontrivial finite group ranges from \(4\) to \(8\), and that of remaining residues which could be trivial from \(2\) to \(6\). Those are filters only, not existence statements about either subgroup type. The upper-bound tests from the actual Casson lines and actual cusp distances are separate.

## 2. Exact derived replay

Run the preceding binary multiplicity and PSL(2,7) standalone bodies unchanged, obtaining their returned objects \(B,P\). Evaluate the following function on \((B,P)\). It rejects missing or mismatched actual convention labels and checks all counts over the full common marked grid, preserving each exact row for further use. The letters \(I,N,T\) stand for forced infinite, nontrivial-finite-only-if-finite, and no two stated witnesses, respectively.

~~~js
function jointMarkedRegister(binary,psl) {
 const ck=(ok,l)=>{if(!ok)throw Error(l);};
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const rowkey=v=>JSON.stringify(v.row);
 ck(binary.out.length===32&&psl.out.length===32,'both marked convention rosters');
 const bm=new Map(binary.out.map(v=>[rowkey(v),v]));
 ck(bm.size===32&&new Set(psl.out.map(rowkey)).size===32,'distinct actual convention labels');
 const out=[];
 for(const p of psl.out){
  const br=bm.get(rowkey(p));ck(br&&same(br.row,p.row),'same actual mark');
  const bv=binary.grids[br.grid],pv=psl.grids[p.grid];
  ck(bv.length===15&&bv.every(s=>s.length===15),'binary period');
  ck(pv.length===7&&pv.every(s=>s.length===3),'PSL period');
  const grids=[],hist=[0,0,0],source=[0,0,0],fixed=[];
  for(let a=0;a<105;a++){
   let row='',dh=[0,0];
   for(let b=0;b<15;b++){
    const i=bv[a%15][b%15],j=pv[a%7][b%3];
    ck('0123'.includes(i)&&'01'.includes(j),'actual groups digits');
    const byBin=i==='2'||i==='3',byPSL=j==='1';
    if(byBin)source[0]++;
    if(byPSL)source[1]++;
    if(byBin&&byPSL)source[2]++;
    if(byBin||byPSL){hist[0]++;row+='I';}
    else if(i==='1'){hist[1]++;dh[0]++;row+='N';}
    else{ck(i==='0','remaining group phase');hist[2]++;dh[1]++;row+='T';}
   }
   grids.push(row);fixed.push(dh);
  }
  const mi=[0,1].map(i=>Math.min(...fixed.map(x=>x[i]))),ma=[0,1].map(i=>Math.max(...fixed.map(x=>x[i])));
  ck(same(hist,[704,543,328])&&same(source,[266,450,12]),'exact joint count');
  ck(same(mi,[4,2])&&same(ma,[8,6]),'fixed c extrema');
  out.push({row:p.row,grids,hist,source,minActualD:mi,maxActualD:ma});
 }
 return out;
}
~~~
