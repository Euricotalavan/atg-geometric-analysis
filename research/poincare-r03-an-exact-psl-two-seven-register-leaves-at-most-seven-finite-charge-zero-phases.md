# An exact PSL(2,7) register leaves at most seven finite charge-zero phases

Keep any one genuinely marked compatible charge-zero mixed reference and its real two-cuff phase coordinates. For each of the 32 named convention rows of the [verified actual based reference](poincare-r03-the-actual-charge-zero-mixed-cap-has-an-exact-two-phase-binary-icosahedral-register.md), the existence of an onto map of the actual filled group to \(PSL_2(\mathbb F_7)\) has exact periods dividing \(7\) in the \(c\) phase and \(3\) in the other-bigon phase. Six of its 21 residues have such a quotient. In every marked row one \(c\bmod7\) class has no witness, and each of the other six has exactly one witnessed \(d\bmod3\) class. Every witnessed residue forces infinite group. Together with the [actual finite-phase distance register](poincare-r03-the-actual-charge-zero-reciprocal-grid-has-at-most-eight-finite-group-phases.md), this improves its total upper bound to seven. No residue of the supplied original old strong diagram is identified by this calculation.

## 1. Use the same actual cap gluing, with just one new finite target

The old true \(P\) words, two actual \(Q\) pants, \(c\)-tree, separately marked transverse spans, and geometric first-lollipop corrections are unchanged from the exact binary register. In particular these are the same oriented given gluing conventions, not the outcome of new free choices of conjugates. We use the labelled rows \((r,s,c,j,\epsilon)\) and genuine reference phases \((a,b)\) of that register. As before \(P\) maps onto each filled group, so a candidate representation is onto exactly when the three true \(P\) generators generate the finite target. The genuine equality equations first determine the \(c\)-power from the \(e\)-span in the \(e=0\) representative, then check both true upper cuff values, then determine allowable other-bigon powers from the same remaining transverse span. Every allowable pair of powers in the target lifts to all the listed corresponding integer phases of this exact marked reference.

This time use the actual finite matrices in \(SL_2(\mathbb F_7)/\{\pm I\}\): choose the lexicographically smaller of the two representatives for every determinant-one matrix, normalize every product by that rule, and check the resulting order \(168\) and that all element orders divide \(84\). In the \(84^2\) phase grid, for each of the 32 rows there are \(39{,}312\) tuple matches of the two actual lower words, then \(2{,}016\) satisfying the octagon-plus-upper requirements, and precisely those \(2{,}016\) also pass the remaining true bigon span test. These are finite assignment tuples, not conjugacy classes. Each successful tuple has order three on the true \(x\). Enumerate all compatible phase residues from the actual orders of the two powers; the untyped occupancy has \(2{,}016\) residues over \(84^2\). Exact comparisons of entries on the full grid verify the smaller periods \((7,3)\) and the promised six marked positions. There are eight distinct named \(7\times3\) matrices. The executable outputs them and a literal five-matrix witness in each of the 32 physical convention rows.

For example the first marked row has an onto map at \((a,b)=(1,0)\), represented on the old \((x,y,t)\) and actual \(Q\) basis by
\[
 \left(
 \begin{pmatrix}0&1\\6&1\end{pmatrix},\
 \begin{pmatrix}0&2\\3&1\end{pmatrix},\
 \begin{pmatrix}2&3\\4&3\end{pmatrix}
 \right),\qquad
 \left(
 \begin{pmatrix}2&2\\5&2\end{pmatrix},\
 \begin{pmatrix}0&1\\6&1\end{pmatrix}
 \right)
 \quad\text{modulo signs over }\mathbb F_7 .
\]
This quotient forces an infinite group because every member of the actual marked family is an integral homology sphere and the [PC-free finite original classification](poincare-r03-a-nontrivial-finite-original-homology-sphere-group-is-binary-icosahedral-without-sphere-recognition.md) says a nontrivial finite group there is \(2I\), of order \(120\). It cannot surject onto order \(168\). No simplicity theorem for the new target is needed. Failure of this test is not a recognition of either a trivial or a finite group.

## 2. At most seven actual phases can be finite

The exact surgery sign from the actual two-cusp family identifies \(m=\pm a\), \(n=\pm b\) in the chosen right-twist convention (with the concrete signs given by the real collar coordinates). Thus the new witness pattern for fixed \(m\) also gives one \(n\bmod3\) class of infinite groups for all but exactly one \(m\bmod7\) class. Reversing either sign does not affect this counting conclusion.

The genuine Casson polynomial has admissible \(m\)'s with \(|C+mA|\le1\) and \(|A|=2\) or \(6\); there can be at most two, and if there are two they are consecutive integers. On any such true \(c\)-line, the independently proved genuine finite \(n\)-positions have diameter at most three. If there is only one line there are at most four positions. If there are two lines they cannot both be in the single exceptional \(m\bmod7\) class. On at least one of the lines a true \(n\bmod3\) class is ruled out by the exact \(PSL_2(\mathbb F_7)\) quotient. Any four consecutive integers contain a member of that class. Thus at most three of the possible positions on that line can be finite, and the other line has at most four. The total upper bound is seven, for the actual marked family only.

## 3. Standalone exact replay

The input row labels and actual based path formulas are those of the preceding binary register. The following executable function body returns all marked grids and literal witnesses, using this one fixed finite target only.

~~~js

const ck=(x,l)=>{if(!x)throw Error(l)};
const rev=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase();
const iw=w=>[...w].reverse().map(rev).join('');
const rw=w=>[...w].reduce((s,c)=>s.at(-1)===rev(c)?s.slice(0,-1):s+c,'');
const raw=[
 [['YxYXX','XYxYX','x'],['xxyX','yx','xx'],['y','xyX','X']],
 [['YXYxyx','YxyxYX','YX'],['X','YXy','xy'],['YXyxy','xyX','YXYX']]
];
const mod=x=>(x%7+7)%7;
const canon=g=>{const a=g.join(''),b=g.map(x=>mod(-x)).join('');return a<b?a:b;};
const G=[];for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)for(let d=0;d<7;d++)if(mod(a*d-b*c)===1){
 const g=[a,b,c,d];if(canon(g)===g.join(''))G.push(g);
}
const id=new Map(G.map((g,i)=>[g.join(''),i])),one=id.get('1001'),N=G.length,LIM=84;
ck(N===168,'PSL2F7 quotient order');
const mul=G.map(([a,b,c,d])=>G.map(([e,f,g,h])=>id.get(canon([mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)]))));
const inv=mul.map(R=>R.indexOf(one)),m=(...v)=>v.reduce((a,b)=>mul[a][b],one),con=(a,b)=>m(a,b,inv[a]);
const powers=G.map((_,x)=>{const a=[one];for(let q=x;q!==one;q=m(q,x))a.push(q);return a});
const ord=x=>powers[x].length;
for(let x=0;x<N;x++)ck(inv[x]>=0&&m(x,inv[x])===one&&LIM%ord(x)===0,'matrix order');
const gen=(...a)=>{const H=new Set([one]),L=[one]; for(let j=0;j<L.length;j++)for(const g of a){const h=mul[L[j]][g];if(!H.has(h)){H.add(h);L.push(h);}}return H.size;};
const ev=(w,x,y)=>m(...Array.from(w,c=>({x,y,X:inv[x],Y:inv[y]})[c]));
const slots=x=>Array.from({length:x},(_,i)=>i), all=slots(N);
const P=[];
for(const x of all)for(const y of all){
 const h=m(y,y),U=m(x,y,x,inv[y]),H=m(h,x,inv[y]),C=inv[m(x,h,inv[x],inv[h])];
 const L=[x,con(h,inv[x]),C],B=[U,con(H,inv[U]),C];
 ck(m(...L)===one&&m(...B)===one,'P pants');
 for(const t of all)if(con(t,x)===U&&gen(x,y,t)===N){
  const S=[inv[t],m(h,inv[t],inv[H])];
  ck(con(S[0],B[0])===L[0]&&con(S[1],B[1])===L[1],'true P span');
  P.push({x,y,t,L,B,S});
 }
}
const tally=new Map;for(const p of P){const o=ord(p.x);tally.set(o,(tally.get(o)||0)+1);}
const R=[];
for(const rot of [0,1])for(const swap of [0,1])for(const c of [1,2])for(const dLip of [0,1])for(const sign of [1,-1]){
 const dd=3-c, q=dLip===0?[dd,0,c]:[0,dd,c];
 const A=q.map(i=>raw[rot][i][swap]),B=q.map(i=>raw[rot][i][1-swap]),V=q.map(i=>swap?iw(raw[rot][i][2]):raw[rot][i][2]);
 if(sign<0)for(let i=0;i<3;i++){A[i]=iw(A[i]);B[i]=iw(B[i]);}
 for(const end of [0,1]){
  const O=end?B:A;
  if(rw(O[2]+O[0]+O[1])!==''){
   ck(rw(O[2]+O[1]+O[0])==='','actual pre-slide order');
   O[1]=rw(iw(O[0])+O[1]+O[0]);
   V[1]=end?rw(V[1]+O[0]):rw(iw(O[0])+V[1]);
  }
  ck(rw(O[2]+O[0]+O[1])==='','actual post-slide order');
 }
 for(let i=0;i<3;i++)ck(rw(V[i]+B[i]+iw(V[i]))===A[i],'Q collar equality');
 const T=B.map(w=>rw(V[2]+w+iw(V[2]))),S=V.slice(0,2).map(v=>rw(v+iw(V[2])));
 const ix=new Map;
 for(const x of all)for(const y of all){
  const L=A.map(w=>ev(w,x,y)),key=N*L[0]+L[1];
  const z={B:T.map(w=>ev(w,x,y)),S:S.map(w=>ev(w,x,y)),x,y};
  ix.set(key,[...(ix.get(key)||[]),z]);
 }
 let lower=0,upper=0,finish=0;
 const occupied=new Set,W=[],orders=new Map,lambda=new Map;
 for(const p of P){
  const bs=ix.get(N*p.L[0]+p.L[1])||[];
  lower+=bs.length;
  for(const q of bs){
   const ep=1-dLip, cPow=m(inv[q.S[ep]],p.S[ep]);
   if(!powers[p.L[2]].includes(cPow))continue;
   if(!p.B.every((a,i)=>con(cPow,a)===q.B[i]))continue;
   upper++;
   const dPow=m(q.S[dLip],cPow,inv[p.S[dLip]]);
   if(!powers[p.L[dLip]].includes(dPow))continue;
   ck(m(p.S[ep],inv[cPow])===q.S[ep]&&m(dPow,p.S[dLip],inv[cPow])===q.S[dLip],'actual phase equations');
   finish++;const ok=[ord(p.x),ord(p.y),ord(p.t),ord(p.L[2])].join();orders.set(ok,(orders.get(ok)||0)+1);
   const i=powers[p.L[2]].indexOf(cPow),j=powers[p.L[dLip]].indexOf(dPow);
   for(let a=i;a<LIM;a+=ord(p.L[2]))for(let b=j;b<LIM;b+=ord(p.L[dLip])){const k=a*LIM+b;occupied.add(k);const h=lambda.get(k)||0;lambda.set(k,h|(1<<ord(p.x)));}
   if(!W.length)W.push({x:G[p.x],y:G[p.y],t:G[p.t],r:G[q.x],s:G[q.y],exponents:[i,j],orders:[ord(p.L[2]),ord(p.L[dLip])],cutWord:[A,T,S]});
  }
 }
 R.push({rot,swap,c,dLip,sign,lower,upper,finish,occupied:occupied.size,W,orders:[...orders],mat:slots(LIM).map(a=>slots(LIM).map(b=>lambda.get(a*LIM+b)||0))});
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
ck(P.length===35952&&same([...tally].sort((a,b)=>a[0]-b[0]),[[1,19152],[3,6048],[4,10752]]),'exact old PSL assignment count');
ck(R.length===32,'marked input rows');
const grids=[],index=new Map,out=[];
for(const v of R){
 const {rot,swap,c,dLip,sign,lower,upper,finish,occupied,W,orders,mat}=v;
 ck(same([lower,upper,finish,occupied,W.length],[39312,2016,2016,2016,1]),'marked PSL tuple counts');
 ck(orders.every(([label,n])=>label.startsWith('3,')) && orders.reduce((s,x)=>s+x[1],0)===2016,'exact old x order on successes');
 let missing=0;
 for(let a=0;a<LIM;a++)for(let b=0;b<LIM;b++)
  ck((mat[a][b]>0)===(mat[a%7][b%3]>0),'exact apparent periods');
 const rows=mat.slice(0,7).map(s=>s.slice(0,3).map(x=>+!!x).join(''));
 for(const q of rows){const k=[...q].filter(c=>c==='1').length;ck(k<=1,'one true d residue per nonempty c residue');if(!k)missing++;}
 ck(missing===1,'unique empty c residue');
 const key=rows.join('');if(!index.has(key)){index.set(key,grids.length);grids.push(rows);}
 out.push({row:[rot,swap,c,dLip,sign],grid:index.get(key),counts:[lower,upper,finish],witness:W[0]});
}
ck(grids.length===8,'number of distinct marked grids');
ck(grids[0][1][0]==='1','fixed explicit marked witness phase');
return {grids,out};

~~~
