# Twenty-two actual genus-three contacts force the marked sphere-handle branch

An actual strongly irreducible genus-three Heegaard splitting of an integral homology sphere with exactly \(22\) physical contacts in two actual complete meridian systems has a genuine opposite-sign two-contact disk pair whose true complementary four-rim interface is disconnected. Its actual round-handle longitude restoration is the preferred-zero filling of an actual nonmeridional level knot and is standard \(S^1\times S^2\), with the marked inverse core crossing the capped pants sphere three times. Consequently a strongly irreducible genus-three splitting of an \(\mathrm{SU}(2)\)-cyclic integral homology sphere, in particular a simply connected one, must have **at least 23 physical contacts in every actual complete disk diagram**. Neither genus three nor any small contact total is asserted to be forced.

## 1. Exact signed normalization and genuine simultaneous scar rotations

The [near-extremal parity matching](poincare-r03-near-extremal-actual-strong-heegaard-diagrams-have-a-unique-parity-matching.md) gives the actual unsigned matrix
\[
 N=\begin{pmatrix}3&2&2\\2&3&2\\3&2&3\end{pmatrix}.
\]
Relabel the actual disks only as prescribed there. Orient the three diagonal odd entries of the true signed matrix \(U\) positively. Simultaneous sign choices on one matched row and column can make the extra odd entry \(U_{31}>0\) while preserving all diagonal signs. Flipping its remaining index \(2\) then gives two equivalent sign arrays, from which we choose the lexicographically smaller one. This does not assume any nonzero value for the five even entries. Testing determinant \(\pm1\) leaves \(387\) arrays with the four positives before this last flip, \(196\) after it, and \(93\) different first-two signed row pairs. Only actual reorientation is used, not arbitrary basis moves.

Cut the real \(B\)-bank on its three old disks. Use signed letters \(x,y,z\) for positive crossings and \(X,Y,Z\) for negative. In the two light \(A\)-colors take all cyclic necklaces with the actual signed multiplicities, retaining precisely the spanning-theta words with the true reversing opposite-scar occurrence match. The latter test walks the three physical paths at the cubic scars and checks that their path permutation is even: their two positive surface orders are opposite, and the physical identification of the two corresponding scar boundaries reverses circle order. The heavy last color allows all necklaces for which every signed-scar cut has at least two edges and there is no loop. In fact a loop is automatically impossible for any single color here: every individual scar has degree two or three, and a loop would isolate it or leave a bridge. Thus this word filter cannot remove an actual diagram. The same holds for the opposite cut at the final stage.

Insert the second color into the first three positive-scar rotations with all cyclic interleavings. At the two cubic scars of the first theta there are two simultaneous planar rotations, related by reflection of **all** rotations. Keep one: reflection preserves planarity, reverses the final opposite readings without changing their assigned crossing signs (which exchanges the signed vertices of their undirected cut graphs), and leaves the number of components in the gap gluings below unchanged. Every negative scar order is the true cyclic reverse of the matched positive flags. A positive gap between consecutive flags \(p,q\) lies in the old face of the arc mate \(I(p)\); its forced negative mate lies in the face of \(I(J(q))\), with \(J\) the old opposite-scar occurrence matching. The last-color actual arc must have both ends in the same old face. Enumerate every such third-word gap cycle and every order inside its selected gaps, and then check the full face count. The graph always spans the six vertices, so the genuine planar face counts for 7, 14, 22 edges are 3, 10, 18. This is the same marked ribbon method as [the coherent extremal replay](poincare-r03-the-all-coherent-off-diagonal-branch-cannot-attain-genus-three-contact-equality.md#2-exhaust-the-actual-common-cut-rotations-and-then-the-opposite-cuts), with the signed support and third color allowed here. Finally read the genuine opposite-side words at the three positive cyclic scars and check their individual cuts as well.

The exact replay gives
\[
\begin{array}{c|r}
 \text{paired rotations tried for the first two colors}&20\,597\,760\\
 \text{planar first two}&357\\
 \text{third-color compatible gap cycles}&181\\
 \text{complete rotations tried}&995\\
 \text{planar complete rotations}&111\\
 \text{passing the actual opposite-bank individual cuts}&8 .
\end{array}
\]
All eight remaining registers have \(U=I+E_{31}\). Their actual canonical row words are listed in the executable register. We count these particular normalized word-and-rotation possibilities, not distinct homeomorphism classes of manifolds. Nor is passing these necessary individual cuts being asserted to give strong irreducibility.

## 2. The real remaining complement and the local restoration

In every terminal register use the actual light pair \(a=A_1,\ b=B_2\). Their two contacts have signed sum zero. The actual retained contact counts are \(3,2\) on both sides: the row of \(A_1\) retains \(B_1,B_3\), and the column of \(B_2\) retains \(A_2,A_3\). In the corresponding orders the signed retained rows are both \((1,0)\).

We can independently read the physical complementary surface in every retained register, rather than inferring it from the signed rows. In the actual \(B\)-cut sphere retain only the \(A_1\) arc graph. Shrinking the actual spot disks to vertices for this count gives precisely three complementary face regions, since the actual graph is a spanning theta. Recover the complement of \(A_1\cup B_2\) in the genuine level by restoring the two other \(B\)-cuts, **not** the \(B_2\)-cut. In each restored scar pair the opposite cyclic gap matching glues the region of \(I(p)\) to the region of \(I(J(q))\) for consecutive \(p,q\) in that scar's restricted \(A_1\) order. This is the identification of the actual intervals between \(A_1\) endpoints, so the connected components of these three face regions joined by the specified true gaps are exactly the connected components after restoration. Leaving \(B_2\) cut is equivalent to deleting its thin annular collar, and rounding \(A_1,B_2\) corners does not change the number of components. The embedded calculation gives **two** components in each of the eight cases.

Thus the [local five-by-five opposite-sign theorem](poincare-r03-an-actual-five-by-five-opposite-two-contact-pair-has-a-local-sphere-handle-or-unit-veto.md#1-physical-words-and-disconnected-restoration) applies without any equality assumption from the earlier \(21\)-contact setting. The actual complement is the once-holed torus and pants; the exact preferred-zero restoration and its inverse core have the asserted sphere-handle marks. For an \(\mathrm{SU}(2)\)-cyclic original this configuration is forbidden by the actual nonmeridional zero-framing veto in that local theorem. Totals below \(21\) were already excluded by the colored lower bound, and total \(21\) is excluded under the same original-group hypothesis by [the coherent and opposite-sign equality analysis](poincare-r03-the-all-coherent-off-diagonal-branch-cannot-attain-genus-three-contact-equality.md). This proves the stated unconditional lower bound for diagrams in the specified class without using any general sphere recognition.

## 3. Self-contained finite replay

Use JavaScript with ordinary exact small integers. There is one integer for each old crossing and two dart IDs for each actual arc. The final positive-scar gap computation retains the actual occurrence matching even after removing the other two colors.

```js
const iv={'x':'X','y':'Y','z':'Z','X':'x','Y':'y','Z':'z'};
const arr=["x","y","z","X","Y","Z"];
function neck(s){return [...s].every((_,i)=>s<=s.slice(i)+s.slice(0,i));}
function single(w,marked='x'){
 let edges=[...w].map((a,i)=>[a,iv[w[(i+1)%w.length]]]);
 const V=Object.fromEntries(arr.map(a=>[a,[]]));
 edges.forEach(([a,b],j)=>{V[a].push(j);V[b].push(j);});
 if(V[marked].length!==3||V[iv[marked]].length!==3||arr.some(x=>![2,3].includes(V[x].length)))return null;
 const ep=Array(edges.length).fill(-1), paths=[];
 for(let k=0;k<3;k++){
   let a=marked,i=V[marked][k],p=[];
   while(true){
     if(ep[i]!==-1)return null; ep[i]=k;p.push(i);const e=edges[i];const b=e[e[0]===a?1:0];
     if(b===iv[marked])break;
     if(b===marked||V[b].length!==2)return null;
     i=V[b].find(j=>j!==i);a=b;
   }
   paths.push(p);
 }
 if(ep.includes(-1))return null;
 const M=[];
 for(let i=0;i<w.length;i++)if(w[i].toLowerCase()===marked){
   const before=(i+w.length-1)%w.length;
   if(w[i]===marked)M[ep[i]]=ep[before];else M[ep[before]]=ep[i];
 }
 let inv=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)inv+=M[i]>M[j];if(inv%2)return null;
 return {w,paths:paths.map(a=>a.length).sort(),p:M};
}
function permutations(a){if(a.length<=1)return [a];return a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[v,...p]));}
function merges(A,B){
 const ans=[];
 for(const p of permutations(B)){
  function rec(i,j,s){if(i===A.length&&j===p.length){ans.push(s);return;}
    if(i<A.length)rec(i+1,j,[...s,A[i]]); if(j<p.length)rec(i,j+1,[...s,p[j]]);
  } rec(1,0,[A[0]]);
 }
 return ans;
}

const start=[0,7,14],len=[7,7,8], N=22, Wsize=44;
function rr(k){return k<7?0:k<14?1:2;}
function caprow(R,U,key,msg=false){
 const mate=R[0], cross=R[1], O=R[2], sg=R[3];
 const row=Number(key[0]), w=key[1], a=start[row],L=len[row], out=[[],[],[]];
 for(let i=0;i<L;i++){
  const ch=w[i],j="xyz".indexOf(ch.toLowerCase()), k=a+i, sign=ch===ch.toUpperCase()?-1:1;
  if(j<0)throw Error("row letter");
  const d=2*k,e=2*(a+(i+L-1)%L)+1;
  mate[d]=e;mate[e]=d;cross[d]=k;cross[e]=k;O[k]=j;sg[k]=sign;
  out[j].push(sign>0?d:e);
 }
 return out;
}
const mk=()=>[new Int8Array(Wsize),new Int8Array(Wsize),new Int8Array(N),new Int8Array(N)];
const nxt=new Int8Array(Wsize);
function FC(P,R,last,copy=false){
 for(let j=0;j<3;j++){const S=P[j];for(let i=0;i<S.length;i++){
   const a=S[i],b=S[(i+1)%S.length];nxt[a]=b;nxt[R[0][b]]=R[0][a];
 }}
 if(copy){
  const F=new Int8Array(Wsize);F.fill(-1);let f=0;
  for(let d=0;d<last;d++)if(F[d]===-1){let e=d;do{F[e]=f;e=nxt[e^1];}while(e!==d);f++}
  return [f,F];
 }
 let lo=0,hi=0,f=0;
 for(let d=0;d<last;d++){
  if(d<32?(lo>>d&1):(hi>>(d-32)&1))continue;
  f++;let e=d;do {if(e<32)lo|=1<<e;else hi|=1<<(e-32);e=nxt[e^1];}while(e!==d);
 }
 return f;
}
function cut(w){
 const L=w.length,masks=[];
 for(let i=0;i<L;i++){
  const u=arr.indexOf(w[i]),v=arr.indexOf(iv[w[(i+1)%L]]);
  if(u===v)return false;
  masks.push([u,v]);
 }
 for(let s=1;s<32;s++){
  let n=0;
  for(const [u,v] of masks){n+=((s>>u^s>>v)&1);if(n===2)break;}
  if(n<2)return false;
 }
 return true;
}
function OW(P,R){
 return P.map(a=>a.map(d=>{const k=R[1][d],s="xyz"[rr(k)];return R[3][k]>0?s:iv[s];}).join(""));
}
function search(U,W){
 const grp=new Map();
 for(const M of U){
  const key=M.slice(0,6).join(",");
  if(!grp.has(key))grp.set(key,[]);
  grp.get(key).push(M);
 }
 const first=[0,0], B=[0,0,0,0], block=[], survives=[], partialRows=[];
 for(const [k,Ms] of grp){
  const M=Ms[0], words=Array.from({length:3},(_,r)=>W[[r,...M.slice(3*r,3*r+3)].join(",")]);
  const R=mk();let localA=0,localB=0;
  for(const w0 of words[0]){
   let P=caprow(R,M,[0,w0]);
   if(FC(P,R,14)!==3)throw Error("initial "+w0);
   for(const w1 of words[1]){
    const Q=caprow(R,M,[1,w1]), A=P.map((u,j)=>merges(u,Q[j]));
    for(const a of A[0])for(const b of A[1])for(const c of A[2]){
     localA++;const Z=[a,b,c];if(FC(Z,R,28)!==10)continue;localB++;
     const [val,F]=FC(Z,R,28,true);
     const gaps=Z.map(s=>s.map((a,j)=>[F[a^1],F[R[0][s[(j+1)%s.length]]^1]]));
     const saved=Object.fromEntries(Ms.map(k=>[k.join(","),[0,0,0,0]]));
     for(const row of Ms)for(const w2 of W[[2,...row.slice(6)].join(",")]){
      const U=caprow(R,row,[2,w2]);
      const keys=Object.fromEntries(U.flat().map(d=>[R[1][d],d]));
      let data=[];
      for(let j=0;j<8;j++){
       const k=14+j,d=keys[k],i=R[2][k],s=R[3][k]>0;
       data.push(gaps[i].map(([a,b],e)=>[i,e,d,s?b:a,s?a:b]));
      }
      const ch=[], reg=saved[row.join(",")];
      function loop(k,need,orig){
       if(k===8){
        if(need!==orig)return;
        B[0]++;reg[0]++;const bags=Z.map(s=>s.map(()=>[]));
        for(const [i,e,d] of ch)bags[i][e].push(d);
        const NN=bags.map((t,j)=>{let l=[[]];for(let e=0;e<t.length;e++){
          const q=permutations(t[e]);l=l.flatMap(a=>q.map(b=>[...a,Z[j][e],...b]));
         }return l;});
        for(const a of NN[0])for(const b of NN[1])for(const c of NN[2]){
         B[1]++;reg[1]++;const P=[a,b,c];
         if(FC(P,R,44)!==18)continue;
         B[2]++;reg[2]++;const ow=OW(P,R);
         if(!ow.every(cut))continue;
         B[3]++;reg[3]++;
         survives.push({row,w:[w0,w1,w2],P,ow});
        }
        return;
       }
       for(const o of data[k])if(k===0||o[3]===need){ch[k]=o;loop(k+1,o[4],k===0?o[3]:orig);}
      }
      loop(0,-1,-1);
     }
     partialRows.push({k,w0,w1,Z,saved});
    }
   }
  }
  block.push([k,localA,localB]);
  first[0]+=localA;first[1]+=localB;
 }
 return {grp:grp.size,first,B,block,survives,partialRows};
}

const NC=[3,2,2,2,3,2,3,2,3];
const det=a=>a[0]*(a[4]*a[8]-a[5]*a[7])-a[1]*(a[3]*a[8]-a[5]*a[6])+a[2]*(a[3]*a[7]-a[4]*a[6]);
const mat=new Map(); let rawCount=0;
function signs(i,a){
 if(i===9){
  if(Math.abs(det(a))!==1)return;rawCount++;
  const b=a.map((x,k)=>[1,3,5,7].includes(k)?-x:x);
  const k=[a.join(","),b.join(",")].sort()[0];mat.set(k,k.split(",").map(Number));return;
 }
 const U=[0,4,6,8].includes(i)?[1,3]:[-2,0,2];
 for(const x of U)signs(i+1,[...a,x]);
}
signs(0,[]);
if(rawCount!==387||mat.size!==196)throw Error("signed matrices");
const ww={};
for(const M of mat.values())for(let r=0;r<3;r++){
 const u=M.slice(3*r,3*r+3),N=NC.slice(3*r,3*r+3),k=[r,...u].join(",");
 if(ww[k])continue;
 const L=N.reduce((a,b)=>a+b,0),count=Array(6).fill(0),out=[];
 for(let j=0;j<3;j++){count[j]=(N[j]+u[j])/2;count[3+j]=N[j]-count[j];}
 function words(w){
  if(w.length===L){
   if(neck(w)&&(r<2?single(w,"xyz"[r]):cut(w)))out.push(w);
   return;
  }
  for(let i=0;i<6;i++)if(count[i]){count[i]--;words(w+arr[i]);count[i]++;}
 }
 words("");ww[k]=out;
}
function actualComplement(r,b){
 const R=mk();caprow(R,r.row,[0,r.w[0]]);
 const P=r.P.map(p=>p.filter(d=>d<14));
 const [f,F]=FC(P,R,14,true);if(f!==3)throw Error("single theta faces");
 const c=[0,1,2];
 for(let i=0;i<3;i++)if(i!==b){
  const q=P[i];
  for(let j=0;j<q.length;j++){
   const a=F[q[j]^1],d=F[R[0][q[(j+1)%q.length]]^1];
   if(c[a]!==c[d]){const t=c[d];for(let e=0;e<3;e++)if(c[e]===t)c[e]=c[a];}
  }
 }
 return new Set(c).size;
}
const expect=[
 "XyxYzxZ;XZyzYxy;XzxYzxyZ","XyxYZxz;XzyZYxy;XzxZYxzy",
 "XzxZyxY;XyxZyzY;XYzxyZxz","XzxZYxy;XyxYZyz;XyzxYZxz",
 "XYxyzxZ;XYZyzxy;XzxyzxYZ","XYxyZxz;XYzyZxy;XzxZyxzY",
 "XZxzyxY;XyxzyZY;XZYxzyxz","XZxzYxy;XyxYzyZ;XZyxzYxz"
].sort();
const rr22=search([...mat.values()],ww);
if([rr22.grp,...rr22.first,...rr22.B].join(",")!=="93,20597760,357,181,995,111,8")throw Error("full rotation counts");
const seen22=rr22.survives.map(r=>r.w.join(";")).sort();
if(seen22.join("|")!==expect.join("|"))throw Error("terminal canonical words");
for(const r of rr22.survives){
 if(r.row.join(",")!=="1,0,0,0,1,0,1,0,1"||actualComplement(r,1)!==2)
  throw Error("terminal signed or actual complement");
}
console.log("Signed types:",rawCount,mat.size,rr22.grp);
console.log("Rotation counts:",rr22.first,rr22.B);
console.log("Terminal actual complements:",seen22,rr22.survives.map(r=>actualComplement(r,1)));

```
