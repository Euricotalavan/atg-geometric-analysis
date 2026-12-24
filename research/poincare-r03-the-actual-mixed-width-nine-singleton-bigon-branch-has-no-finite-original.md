# The actual mixed width-nine singleton-bigon branch has no finite original

Keep the actual \(29\)-contact no-two-contact diagram, the original strong genus-three integral-homology-sphere splitting, and its actual mixed width-nine/width-nine corner. Suppose that of the two true bigon cuffs of the corner, one is the actual singleton boundary component in the disconnected interface, so its complementary side is a once-holed torus and the other two true cuffs cobound the actual complementary annulus. Then the original group is infinite. The [exact order-seven router](poincare-r03-the-actual-mixed-width-nine-singleton-bigon-has-only-order-seven-as-a-finite-residual.md) and [actual orders \(1,3,5\) finite veto](poincare-r03-the-actual-mixed-width-nine-singleton-bigon-cannot-have-a-finite-original-at-orders-one-three-or-five.md) leave only \(p=7\) with one or both non-singleton bigon tracks of length two. We rule out that distance by actual annulus endpoints and a bounded integer test. This does not cover a singleton octagon, a \(9/10\) mixed pair, a connected complement, or the entire \(29\)-contact branch.

## 1. Read each genuine annulus arc from its signed physical endpoints

Write \(c\) for the actual singleton bigon and \(d,e\) for the other bigon and the octagon. Use the [genuine mixed theta boundary walk](poincare-r03-the-no-two-contact-twenty-nine-branch-has-a-marked-three-contact-theta-block.md#3-small-literal-neighbourhood-replay) with signs \(++-\), \(a\)-order \(012\), and \(b\)-order \(012\) or \(021\). A corner neighbourhood may be shrunk away from all retained–retained rim intersections and from all retained contacts except the separate crossing strips on its stated \(a,b\) intervals. At every retained \(A\)-rim crossing of \(b\), its real piece in the neighbourhood is one short transverse interval across that \(b\)-strip; the corresponding statement for a retained \(B\)-rim holds along \(a\). This is a local thickening of the actual embedded curves, not a reassignment of contacts. The real incidence at \(c\) and at \(d\) uses one side of the respective tracked strip, with the other side at \(e\). On either rim, the remaining interval has both sides at \(e\), as the two bigon boundary orbits already use the other two different intervals.

There are two retained names on each side. Along the \(c\)-track their signed linear order is a cyclic rotation of \((1,2,-1,-2)\) or \((1,-2,-1,2)\), by the genuine four-contact product argument. This list includes every reversal and both name directions. Each name has exactly one further contact. Independently orient each retained complete rim so its sign at that further contact is positive for the intersection of the directed retained rim with the chosen directed \(a\) or \(b\). On \(d\) one gets either one of the two names, or the two names in either order. If \(d\) uses one name then the other lies on the third track. The code reads the word in each physical forward direction, reverses the ordering on the reverse dart, and uses the same contact sign for its two ends. In the positive rotation around a vertex the contour rule reverse-then-next follows the right side of a forward directed edge; the reverse dart follows its left side. Thus a positive crossing enters the \(N\)-strip from its left side (the ordered tangent pair of retained rim, selected rim is positive), and leaves it on its right. All endpoints and directions are determined for both \(d\) and \(e\).

For any one retained name, combine its two \(c\)-to-\(e\) strip intervals with its true arc in the singleton. This gives one directed exterior segment between two \(e\)-ends outside the complementary annulus. Its other exterior segment is its unique further track interval, reading \(d\)-to-\(e\) or \(e\)-to-\(e\), with the appropriate orientation. The actual whole retained rim is a single circle. Therefore the annulus arcs must pair the outgoing end of each of the two exterior segments to the incoming end of the **other** one. Pairing the ends of each exterior segment to itself would give two separate circles. Directions give exactly one allowed pairing. A name using \(d\) has one spanning annulus arc and one return at \(e\); a name not using \(d\) has two returns at \(e\). There are no other components of this actual rim in the annulus.

## 2. Extract the two geometric lower bounds without assuming minimum annulus twisting

An embedded same-boundary return in the actual annulus cuts off a disk. The interval on \(e\) on that disk side cannot contain any same-family spanning endpoint, since such a span would have to cross the return to reach the other boundary. Each family has at least one span. Of the two intervals on \(e\) between a given return's ends, at most one avoids all its family's spanning endpoints; if neither does the actual record is impossible. Thus the true disk interval of every return is fixed. Any other proper arc has at least one intersection with that return if precisely one of its ends is in that disk interval. Apply this to every pair on the same side as a necessary disjointness check, and for each opposite pair add all such lower bounds over the separate component arcs (a return–return pair is counted just once). This gives the matrix \(L\) of lower bounds from pairs involving a return.

If \(d\) uses one name on one bank and two on the other, the preceding order-seven router requires the real bridge-only retained rim on the first side to put **all** of its two opposite retained contact budgets inside the singleton. Its corresponding annulus row or column must vanish. The finite endpoint check below finds no such possibility even in the lower-bound matrix \(L\).

For two length-two tracks there are two spans of each family. To bound their crossings, give the universal strip of the actual annulus real angular coordinates with the \(e\) endpoints increasing in their \(N\)-boundary order and the \(d\) endpoints decreasing in their \(N\)-boundary order. These opposite cyclic orders are necessary because the two oriented boundary circles of the real annulus have opposite directions around it, and both traced \(N\)-boundary orders are opposite to the corresponding annulus boundary orders. Choose all representative angular positions in \([0,1)\) with those orders. A span with ends at \(E,D\) has a lift from \(E\) to \(D+h\), where \(h\in\mathbb Z\). In each family, lifts of the two spans are disjoint. If \(r\) is its reference span, translate the \(e\)-end of its second span \(s\) uniquely into the open interval \((E_r,E_r+1)\). Its \(d\)-end must then lie in \((D_r+h_r,D_r+h_r+1)\), between the same two reference lifts. Consequently
\[
 h_s-h_r=\mathbf 1_{D_s<D_r}-\mathbf 1_{E_s<E_r}.
\]
A common annulus twist shifts all four integers together, so use zero for the reference in the first family (equivalently subtract its integer from all four). Let \(h\) be the reference integer in the second. For an \(A\)-span and \(B\)-span, a lift of the first must cross every translate of the second whose ends are on opposite sides of the first's two endpoints. Those translate intersections give different physical intersections of the two spans. The number of reversals is
\[
 \left|\lfloor D_B-D_A\rfloor+h_B-h_A-\lfloor E_B-E_A\rfloor\right|.
\]
All \(d\) endpoints and all \(e\) endpoints are distinct; the two floors of the unshifted differences are determined by their endpoint orders alone. For the two reference spans the floor difference is in \(\{-1,0,1\}\), and the actual crossing budget between their full rims is at most four. Hence \(|h|\le5\). Add these span lower bounds to \(L\), using actual separate arc pairs, to obtain a necessary lower bound in the annulus for each retained name pair.

In this two-by-two case both signs along \(d\) are equal in each actual bank after the above orientation choice: both further contacts are positive and \(d\) runs with one direction along the entire relevant track. Thus the two algebraic pairings with the product arcs have equal absolute value one **and equal signs** in each product orientation. The true slope in each page arc basis has opposite coefficients, up to one common sign, by the alternating intersection form. Hence if the singleton capped page matrix is \(C=(C_{ij})\), the actual distance is
\[
                 p=|C_{11}-C_{12}-C_{21}+C_{22}|.
\]
The genuine integral bases give \(|\det C|=1\). By the two disjoint closing intervals on the actual bigon \(c\), \(C_{ij}\) is the signed sum of the retained pair's crossings inside the singleton. Its absolute value is bounded by the total retained budget \(\begin{psmallmatrix}4&3\\3&4\end{psmallmatrix}_{ij}\) minus all the annulus lower bounds just found. This uses neither a prescribed twist of the actual complement nor any additional slope congruence. Every actual chart at distance seven must pass the resulting small integer test.

## 3. Reproduce the bounded endpoint and integer test

The four cases are the two genuine \(b\)-orders and the index (0 or 1) of the selected actual singleton among the two bigon boundary cycles (order by first unvisited dart). For one double track report raw local sign/order choices, those passing the necessary same-family disjointness tests, then those whose saturated rim can have zero annulus cost. For two double tracks report raw choices, those passing same-family disjointness, twist phases within the raw annulus budget, integer page matrices at distance seven in those residual entry bounds, and those with determinant of magnitude one. The following standalone replay gives \((512,48,0)\) and \((256,36,74,32,0)\) in every case. It enumerates local endpoint choices and a necessary matrix box, not complete diagrams. The exact zeros exclude every possible actual \(p=7\) row. Together with the prior small-order exclusions this proves the stated finite veto, only in the supplied singleton-bigon width-nine/width-nine branch.

~~~js
function orbit(ord){
 const next=[],rev=[],paths=[];
 const a=[0,1,2],b=ord;
 for(let i=0;i<3;i++){
  const cyc=i===2?[0,3,2,1]:[0,1,2,3];
  for(let j=0;j<4;j++)next[4*i+cyc[j]]=4*i+cyc[(j+1)%4];
  for(let F=0;F<2;F++){
   const order=F?a:b, k=F?0:1;
   const x=4*order[i]+k, y=4*order[(i+1)%3]+k+2;
   rev[x]=y;rev[y]=x;
  }
 }
 const seen=new Set();
 for(let i=0;i<12;i++)if(!seen.has(i)){
  let u=i, path=[];do{seen.add(u);path.push(u);u=next[rev[u]]}while(u!==i);paths.push(path);
 }
 return {paths,rev};
}
const cWords=[];
for(const w of [[1,2,-1,-2],[1,-2,-1,2]])for(let r=0;r<4;r++)cWords.push(w.slice(r).concat(w.slice(0,r)));
function chart(ord,ci,wa,wb,da,db){
 const {paths,rev}=orbit(ord),c=paths.filter(p=>p.length===2)[ci], d=paths.filter(p=>p.length===2)[1-ci],e=paths.find(p=>p.length===8);
 const strips=Array.from({length:12},()=>[]);
 for(let F=0;F<2;F++){
  const k=F?0:1, cw=F?wb:wa, dw=F?db:da, E=(dw.length===1)?[3-dw[0]]:[];
  for(const [bd,word] of [[c,cw],[d,dw]]){
   const x=bd.find(x=>x%2===k%2);
   const f=x%4===k?x:rev[x];
   strips[f]=word;
   strips[rev[f]]=word.slice().reverse();
  }
  const f=[k,4+k,8+k].find(f=>!strips[f].length);
  strips[f]=E;strips[rev[f]]=E.slice().reverse();
 }
 const er=[],dr=[],cr=[];
 const ann=Array.from({length:4},()=>({F:[],T:[]}));
 for(const [D,lis] of [[e,er],[d,dr],[c,cr]]){
  for(let x of D){
   const k=x%2,F=k?0:1;
   for(let s of strips[x]){
    const name=2*F+Math.abs(s)-1, face=x%4<2?'right':'left', sign=s>0?1:-1;
    const tail=(face==='left')===(sign===1);
    const seg=c.includes(x)||c.includes(rev[x])?'F':'T';
    const u={name,seg,tail,bd:D===e?'e':D===d?'d':'c',n:lis.length};
    lis.push(u);if(D!==c)ann[name][u.seg].push(u);
   }
  }
 }
 const arc=ann.map(({F,T})=>{
  if(F.length!==2||T.length!==2)throw Error("actual two outside segments");
  const piece=[];
  for(const [from,to] of [[F,T],[T,F]]){
   const start=from.find(u=>!u.tail), end=to.find(u=>u.tail);
   if(!start||!end)throw Error("orientation");
   piece.push({start,end,isReturn:start.bd===end.bd});
  }
  return piece;
 });
 const spans=arc.map(p=>p.filter(s=>!s.isReturn));
 const ret=arc.map(p=>p.filter(s=>s.isReturn));
 function inside(start,end,i){const m=er.length;return (i-start+m)%m>0&&(i-start+m)%m<(end-start+m)%m}
 for(let k=0;k<4;k++){
  const own=spans.slice(k<2?0:2,k<2?2:4).flat().map(s=>[s.start,s.end].find(x=>x.bd==='e').n);
  if(!own.length)throw Error("no actual spanning end");
  for(let s of ret[k]){
   if(s.start.bd!=='e'||s.end.bd!=='e')throw Error("return type");
   let l=s.start.n,r=s.end.n, a=own.some(i=>inside(l,r,i)),b=own.some(i=>inside(r,l,i));
   if(a&&b)return null;
   s.side=a?[r,l]:[l,r];
  }
 }
 function lower(S,T){ // no spans/spans or signed data in this simple lower
  if(S.isReturn){
   const I=x=>x.bd==='e'&&inside(...S.side,x.n);
   return Number(I(T.start)!==I(T.end));
  }
  if(T.isReturn)return lower(T,S);
  return 0;
 }
 for(let F=0;F<2;F++){
  const ps=arc.slice(2*F,2*F+2).flat();
  for(let i=0;i<ps.length;i++)for(let j=0;j<i;j++)if(lower(ps[i],ps[j]))return null;
 }
 const mini=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>arc[i].reduce((s,p)=>s+arc[j+2].reduce((t,q)=>t+lower(p,q),0),0)));
 return {mini,spans};
}
function spanBounds(spans,h){
 const sp=spans.map(x=>x[0]);
 const E=s=>[s.start,s.end].find(x=>x.bd==='e').n;
 const D=s=>[s.start,s.end].find(x=>x.bd==='d').n;
 const lt=(x,y)=>x<y?1:0, gt=(x,y)=>x>y?1:0;
 // e coordinate increases in its N-boundary order; d coordinate decreases.
 const sh=(s,r)=>gt(D(s),D(r))-lt(E(s),E(r));
 const twist=[0,sh(sp[1],sp[0]),h,h+sh(sp[3],sp[2])];
 const ans=[];
 for(let i=0;i<2;i++){ ans[i]=[];
  for(let j=2;j<4;j++){
   const z=-gt(D(sp[j]),D(sp[i]))+lt(E(sp[j]),E(sp[i]))+twist[j]-twist[i];
   ans[i][j-2]=Math.abs(z);
  }
 }
 return ans;
}
const tags=[[1],[2],[1,2],[2,1]], R=[[4,3],[3,4]], out=[];
for(const ord of [[0,1,2],[0,2,1]])for(let ci=0;ci<2;ci++){
 const one=[0,0,0], two=[0,0,0,0,0];
 for(const wa of cWords)for(const wb of cWords)for(const da of tags)for(const db of tags){
  const k=da.length+db.length-2;if(k===0)continue;
  const record=k===1?one:two;record[0]++;
  const r=chart(ord,ci,wa,wb,da,db);if(!r)continue;
  const {mini,spans}=r;record[1]++;
  if(k===1){
   const possible=da.length===1?mini[2-da[0]].every(n=>!n):mini.every(row=>!row[2-db[0]]);
   if(possible)record[2]++;
   continue;
  }
  for(let h=-5;h<=5;h++){
   const B=spanBounds(spans,h);
   const [[f,g],[j,l]]=R.map((row,i)=>row.map((u,k)=>u-mini[i][k]-B[i][k]));
   if(Math.min(f,g,j,l)<0)continue;
   record[2]++;
   for(let a=-f;a<=f;a++)for(let b=-g;b<=g;b++)
   for(let c=-j;c<=j;c++)for(let d=-l;d<=l;d++){
    if(Math.abs(a-b-c+d)!==7)continue;
    record[3]++;
    if(Math.abs(a*d-b*c)===1)record[4]++;
   }
  }
 }
 out.push([ord.join(''),ci,one,two]);
}
const expected=[
 ["012",0,[512,48,0],[256,36,74,32,0]], ["012",1,[512,48,0],[256,36,74,32,0]],
 ["021",0,[512,48,0],[256,36,74,32,0]], ["021",1,[512,48,0],[256,36,74,32,0]]
];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error(JSON.stringify(out));
return out;
~~~