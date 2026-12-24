# Every finite-group actual strong genus-three diagram has at least twenty-seven contacts

Let a genuine strongly irreducible genus-three Heegaard splitting of an integral homology sphere have finite original group. Then **every actual complete meridian diagram has at least 27 geometric contacts**. This uses the full finite-group branch, not \(\mathrm{SU}(2)\)-cyclicity, and it does not suppose that seven-contact rims are impossible for finite groups.

## 1. Normalize the shapes and keep only genuine local unit vetoes

The [previous finite contact bound](poincare-r03-every-actual-finite-group-strong-genus-three-diagram-has-at-least-twenty-six-contacts.md) excludes total at most 25. Thus a hypothetical 26-contact finite diagram has no actual scar loop, since the old one-slot wave would strictly lower the count on the same genuine splitting. The [actual coherent two-contact finite veto](poincare-r03-a-finite-actual-genus-three-strong-original-cannot-have-a-coherent-two-contact-pair.md) makes every two-contact pair genuinely opposite. No connectedness assumption from the separate \(\mathrm{SU}(2)\)-cyclic analysis is made.

As in the [full actual shape enumeration](poincare-r03-twenty-five-actual-genus-three-contacts-cannot-keep-all-opposite-two-contact-interfaces-connected.md), each entry is at least two and the signed unimodular matrix modulo two has some odd perfect matching. Name it the diagonal. Start at the unsigned array with diagonal 3 and off-diagonal 2 (sum 21); choose a subset of off-diagonal places to receive one extra odd unit, then distribute the remaining even increments among all nine entries. At 26 contacts the size of that subset is \(1,3,5\). Filter by odd determinant and divide only by simultaneous diagonal-name permutations and exchange of the two actual banks. The respective raw counts are \(270,54,0\), giving \(27,6,0\) normalizations. For each actual signed matrix the diagonals can be oriented positively; the remaining signs retain actual unimodular determinant, and the signed sum at each entry of size two is exactly zero.

Seven normalizations have a light seven-contact rim whose **two** two-contact partners both have at most eight total contacts, on either side of the diagram. These seven are excluded analytically. Indeed the [genuine seven-contact theta proof, §§1–2](poincare-r03-a-strong-genus-three-su2-cyclic-homology-sphere-has-no-actual-seven-contact-meridian-rim.md) shows that both its opposite two-contact complements cannot be connected: the paths of the actual theta have two forward and one reverse directions, and the actual branch-scar matching is the even permutation fixing the reverse path. Asking for both connected complements would leave that reverse path as its own original circle. That implication uses the genuine opposite signs and unimodular row, not an \(\mathrm{SU}(2)\)-cyclic group hypothesis. Consequently one of the two actual complementary surfaces is disconnected.

In any actual disconnected chart at 26 contacts, use the [two-port and four-cycle unit test](poincare-r03-a-disconnected-actual-genus-three-opposite-two-contact-pair-has-two-ports-and-a-four-cycle-unit-test.md). The only possible genuine complementary type is \(F_{1,1}\sqcup P_{0,3}\). The two actual foot trace words on each shore are the two literal open intervals between the selected actual crossings, with their true zero-contact scar closures. Both intervals are nonempty: consecutive opposite-sign matches would be a scar loop. Neither interval has adjacent inverse letters, also by scar loops. The separating foot has signed abelian row zero, hence positive even length at least four (length two would have consecutive inverse letters). If the corresponding whole rim has at most eight contacts, the two intervals contain at most six total letters, so the actual separating foot has length exactly four. In the light-veto cases both banks meet this condition. Two four-letter separators give the genuine marked unit/Mazur parent, which has no finite homology-sphere filling.

## 2. Complete the other actual rotations, with only the justified unit shortcuts

Use the same exact word, ribbon, and paired-gap arrays as the cited full physical calculation. On a chosen normalized shape, one may transpose to reduce the largest row length, then break a tie by the smaller shortest row. This only exchanges the two actual banks. Take lexicographically least cyclic words and discard adjacent inverse letters. For a longer starting row test every positive scar rotation modulo simultaneous mirror; for a seven-contact starting row the literal planar theta forces its rotation up to that same mirror. At each insertion use the actual old complementary disk faces and actual signed matching of incoming and outgoing gaps. The optional speed filter only rejects two putative arcs in the same old face whose four distinct boundary slots alternate: these arcs cannot be disjoint in that actual disk face. No filter is applied to coincidences of boundary slots. The actual two-bank cut test at completion is the old six-spot no-loop/all-cuts test.

After a row is inserted we can already compute the true complement for each two-contact pair using just its single-color restriction: remove the other colors from the recorded scar rotations and restore all gaps other than the chosen scar. Other rows that are inserted later do not change the restriction. We veto such a partial completion **only** when the known complement is disconnected and the opposite column rim has at most eight total contacts, and when we also know the row's actual separator has length four. This last test is automatic for row length at most eight, and otherwise we require that some zero-row interval have length four and every zero-row interval have length four. We do not identify an arbitrary zero-row interval with the true separating foot. This is the same genuine unit veto on every possible completion, not the former blanket connected-complement prune.

Among the 26 remaining unsigned normalizations the completed tally passing both actual cuts **before** the last short unit test is zero except for shapes \(\mathtt{322234343}\) (2) and \(\mathtt{323333243}\) (14). The final short unit test vetoes \(2,6\), respectively. On the eight remaining complete registrations of the latter shape, checking **all** genuinely disconnected pairs and the exact raw zero-row length-four test in both banks certifies a unit witness in each. Thus every completing registration is eliminated, either earlier by a genuine unit witness or at the end. These are finite labelled rotation counts, not counts of mutually nonisotopic diagrams. No claim is made at total 27.

## 3. Standalone exact replay

The engine repeats the earlier physical rotations with the stated unit-only gate and exact actual word intervals. The recorded rows include shape, orientation choice, signed orbit counts, initial planar counts, partial short-unit vetoes, terminal both-cut counts and the final exact unit counts.

~~~js
function engine(){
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

const perms=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(v=>[x,...v]));
const cyc=Array.from({length:6},(_,i)=>i);
const det=a=>a[0]*(a[4]*a[8]-a[5]*a[7])-a[1]*(a[3]*a[8]-a[5]*a[6])+a[2]*(a[3]*a[7]-a[4]*a[6]);
const sigma=perms([0,1,2]);
const pp=[1,-1];
function act(M,p,t,sg){return p.flatMap((v,i)=>p.map((w,j)=>M[t?w*3+v:v*3+w]*sg[i]*sg[j]));}
function screenM(N,keep=()=>true){
 const sym=[];
 for(const p of sigma)for(const t of [false,true])if(act(N,p,t,[1,1,1]).join()===N.join())
  for(const b of pp)for(const c of pp)sym.push([p,t,[1,b,c]]);
 const M=new Map();let raw=0;
 function rec(A,i){if(i===9){
   if(Math.abs(det(A))!==1||!keep(A))return;raw++;
   const k=sym.map(([p,t,sg])=>act(A,p,t,sg).join()).sort()[0];
   if(!M.has(k))M.set(k,k.split(",").map(Number));return;
  }
  for(let x=i%4===0?1:-N[i];x<=N[i];x+=2)rec([...A,x],i+1);
 }rec([],0);
 return {raw,M:[...M.values()]};
}
function noLoopCut(w){
 const q=[...w].map((x,i)=>[arr.indexOf(x),arr.indexOf(iv[w[(i+1)%w.length]])]);
 if(q.some(([a,b])=>a===b))return false;
 for(let m=1;m<32;m++){
   let h=0;for(const [a,b] of q){h+=(m>>a^m>>b)&1;if(h===2)break;}if(h<2)return false;
 }
 return true;
}
function doShape(N,quiet=false,config={}){
 const lens=[0,1,2].map(i=>N[3*i]+N[3*i+1]+N[3*i+2]);
 const lcols=[0,1,2].map(i=>N[i]+N[i+3]+N[i+6]);
 const ix=[0,lens[0],lens[0]+lens[1]],L=lens.reduce((a,b)=>a+b,0);
 const ct=screenM(N,config.keep), mat=config.mats||ct.M;
 const rowsAt=[...new Set([0,1,2].filter(i=>lens[i]===7))];
 let rorder=config.rorder||[0,1,2].sort((i,j)=>lens[i]-lens[j]||i-j);
 const [r0,r1,r2]=rorder;

 const tab=new Map();
 function wordsFor(M,r){
   const v=M.slice(3*r,3*r+3), n=N.slice(3*r,3*r+3), k=[r,...v].join(".");
   if(tab.has(k))return tab.get(k);
   const m=Array(6).fill(0), Z=[], R=lens[r];
   for(let j=0;j<3;j++){m[j]=(n[j]+v[j])/2;m[j+3]=n[j]-m[j];}
   function list(w){
    if(w.length===R){
     if(iv[w[0]]!==w.at(-1)&&neck(w)&&(R===7?single(w,"xyz"[n.indexOf(3)]):noLoopCut(w)))Z.push(w);
     return;
    }
    const lo=w.length===0?m.findIndex((x,i)=>x&&arr.every((y,j)=>!m[j]||arr[i]<=y)):0;
    for(let i=lo;i<(w.length?6:lo+1);i++)if(m[i]&&w.at(-1)!==iv[arr[i]]){m[i]--;list(w+arr[i]);m[i]++;}
   }
   list("");tab.set(k,Z);return Z;
 }
 const D=Array.from({length:3},(_,r)=>Array.from({length:2*lens[r]},(_,k)=>2*ix[r]+k));
 const ID=Array.from({length:L},(_,k)=>k<ix[1]?0:k<ix[2]?1:2);
 const darts=[D[r0],[...D[r0],...D[r1]],[...D[r0],...D[r1],...D[r2]]];
 const faceWant=darts.map(q=>q.length/2-4);
 const nxt=new Int16Array(2*L), which=new Int16Array(2*L), mate=new Int16Array(2*L);
 const letter=new Int8Array(L), sign=new Int8Array(L);
 function loadRow(row,w){
  const P=[[],[],[]];
  for(let i=0;i<w.length;i++){
   const a=w[i],v=arr.indexOf(a),y=v%3,sg=v<3?1:-1,k=ix[row]+i;
   const out=2*k,inc=2*(ix[row]+(i+w.length-1)%w.length)+1;
   mate[out]=inc;mate[inc]=out;which[out]=k;which[inc]=k;letter[k]=y;sign[k]=sg;
   P[y].push(sg>0?out:inc);
  }
  return P;
 }
 function FC(P,D){
  for(const q of P)for(let i=0;i<q.length;i++){
   const a=q[i],b=q[(i+1)%q.length];nxt[a]=b;nxt[mate[b]]=mate[a];
  }
  const F=new Int16Array(2*L);F.fill(-1);let f=0;
  for(const d of D)if(F[d]<0){let a=d;do{F[a]=f;a=nxt[a^1];}while(a!==d);f++;}
  return [f,F];
 }
 function gap(P,F,r,Q,use){
  const pos=Array.from({length:lens[r]});
  Q.flat().forEach(d=>{pos[which[d]-ix[r]]=d;});
  const gaps=P.map(q=>q.map((d,k)=>[F[d^1],F[mate[q[(k+1)%q.length]]^1]]));
  const options=pos.map((d,u)=>{
   const k=ix[r]+u,j=letter[k],sg=sign[k]>0;
   return gaps[j].map(([a,b],h)=>[j,h,d,sg?b:a,sg?a:b]);
  });
   const ord=new Int16Array(2*L); ord.fill(-1); const localNext=new Int16Array(2*L);
   for(const h of P)for(let i=0;i<h.length;i++){const a=h[i],b=h[(i+1)%h.length];localNext[a]=b;localNext[mate[b]]=mate[a];}
   for(const h of P)for(const d0 of h)for(const d of [d0,mate[d0]])if(ord[d]<0){
     let a=d,i=0;do{ord[a]=i++;a=localNext[a^1];}while(a!==d);
   }
   const slot=P.map(h=>h.map((d,i)=>[ord[d^1],ord[mate[h[(i+1)%h.length]]^1]]));
   const between=(x,a,b)=>a<b?(a<x&&x<b):(a<x||x<b);
   const possible=lst=>{
     const n=lst.length, pts=[];
     for(let i=0;i<n;i++){
       const [j,h,d,fi,fo]=lst[i], sg=sign[ix[r]+i]>0, [a,b]=slot[j][h];
       pts.push([sg?b:a, sg?a:b,fo]);
     }
     for(let i=0;i<n;i++){const [u,v]=[pts[i][1],pts[(i+1)%n][0]];if(u===v)continue;
       for(let j=i+1;j<n;j++)if(pts[j][2]===pts[i][2]){
         const [x,y]=[pts[j][1],pts[(j+1)%n][0]];
         if(x!==y&&x!==u&&x!==v&&y!==u&&y!==v&&(between(x,u,v)!==between(y,u,v)))return false;
       }
     }
     return true;
   };
  const q=[];
  function path(k,last,init){
   if(k===lens[r]){
    if(last!==init)return;
    use(null);
    if(!possible(q))return;
    const sets=P.map(q=>q.map(()=>[]));
    q.forEach(([i,h,d])=>sets[i][h].push(d));
    const ops=P.map((q,i)=>q.reduce((u,d,j)=>{const z=perms(sets[i][j]);return u.flatMap(a=>z.map(b=>[...a,d,...b]));},[[]]));
    for(const a of ops[0])for(const b of ops[1])for(const c of ops[2])use([a,b,c]);
    return;
   }
   for(const a of options[k])if(k===0||a[3]===last){q[k]=a;path(k+1,a[4],k===0?a[3]:init);}
  }
  path(0,-1,-1);
 }

 function joined(P,r,w,unitOnly=false){
  const Q=P.map(a=>a.filter(d=>ID[which[d]]===r));
  const [f,F]=FC(Q,D[r]);if(f!==lens[r]-4)throw Error("actual single-color planar restriction");
  for(let remove=0;remove<3;remove++)if(N[3*r+remove]===2){
   if(unitOnly&&(lcols[remove]>8||(lens[r]>8&&!unit(int(w,remove)))))continue;
   const q=[];for(let i=ix[r];i<ix[r]+lens[r];i++)if(letter[i]===remove)q.push(sign[i]);
   if(q.length!==2||q[0]+q[1]!==0)throw Error("genuine opposite 2-count");
   const c=Array.from({length:f},(_,k)=>k);
   for(let j=0;j<3;j++)if(j!==remove){const p=Q[j];for(let k=0;k<p.length;k++){
     const a=F[p[k]^1],b=F[mate[p[(k+1)%p.length]]^1];
     if(c[a]!==c[b]){const target=c[b];for(let i=0;i<f;i++)if(c[i]===target)c[i]=c[a];}
   }}
   if(new Set(c).size>1)return remove;
  }
  return -1;
 }
 function BW(P){return P.map(q=>q.map(d=>{const k=which[d],r=ID[k];return arr[r+(sign[k]>0?0:3)];}).join(""));}
 const grp=new Map();
 for(const M of mat){
  const key=[r0,r1].flatMap(r=>M.slice(r*3,r*3+3)).join();
  if(!grp.has(key))grp.set(key,[]);grp.get(key).push(M);
 }
 const tally=[0,0,0,0,0,0,0], survivors=[];
 let initialTrial=0,initialPlanar=0; const veto=[0,0,0];
 for(const fullM of grp.values()){
  const base=fullM[0];
  for(const a of wordsFor(base,r0)){
   const orig=loadRow(r0,a);
   let first=[];
   if(lens[r0]===7)first=[orig];
   else {
    const options=orig.map(Q=>perms(Q.slice(1)).map(q=>[Q[0],...q]));
    const p=orig.findIndex(Q=>Q.length>=3);if(p<0)throw Error("first mirror");
    for(const A of options[0])for(const B of options[1])for(const C of options[2]){
      const T=[A,B,C],Q=T[p];if(Q[1]<Q.at(-1))first.push(T);
    }
   }
   for(const Q of first){
    initialTrial++;
    const [f0,F0]=FC(Q,darts[0]);
    if(f0!==faceWant[0]){
     if(lens[r0]===7)throw Error("first theta orientations");
     continue;
    }
    initialPlanar++;
    if((config.connected||config.earlyUnit)&&joined(Q,r0,a,config.earlyUnit)!==-1){veto[0]++;continue;}
    for(const b of wordsFor(base,r1)){
    const W=loadRow(r1,b);
    gap(Q,F0,r1,W,H=>{
     if(H===null){tally[0]++;return;}
     tally[1]++;
     const [f1,F1]=FC(H,darts[1]);if(f1!==faceWant[1])return;tally[2]++;
     if((config.connected||config.earlyUnit)&&joined(H,r1,b,config.earlyUnit)!==-1){veto[1]++;return;}
     for(const M of fullM)for(const c of wordsFor(M,r2)){
      const P=loadRow(r2,c);
      gap(H,F1,r2,P,J=>{
       if(J===null){tally[3]++;return;}
       tally[4]++;
       if(FC(J,darts[2])[0]!==faceWant[2])return;
       tally[5]++;
       const bw=BW(J);if(!bw.every(noLoopCut))return;tally[6]++;
       if((config.connected||config.earlyUnit)&&joined(J,r2,c,config.earlyUnit)!==-1){veto[2]++;return;}
       const aw=[];aw[r0]=a;aw[r1]=b;aw[r2]=c;
       survivors.push({w:aw,bw,M,J});
      });
     }
    });
   }
  }
  }
 }
 return {N,tally,veto,initialTrial,initialPlanar,mat:mat.length,raw:ct.raw,["light"]:[rowsAt,lcols],rorder,groups:grp.size,survivors};
}

const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const shape0=[3,2,2,2,3,2,2,2,3], off=[1,2,3,5,6,7];
function keyShape(a){
 const R=sigma.flatMap(p=>[false,true].map(t=>act(a,p,t,[1,1,1]).join(",")));
 return R.sort()[0];
}
function allShapes(){
 let ret={};
 for(const k of [1,3,5]){
  let raw=0;const A=new Map();
  for(let m=0;m<64;m++){
   const set=off.filter((_,i)=>m>>i&1);if(set.length!==k)continue;
   const N=shape0.map((a,i)=>a+Number(set.includes(i)));
   if(!(det(N.map(a=>a%2))&1))continue;
   function add(a,n,lo){
    if(n===0){const key=keyShape(a);A.set(key,key.split(",").map(Number));raw++;return;}
    for(let i=lo;i<9;i++){const t=[...a];t[i]+=2;add(t,n-1,i);}
   }
   add(N,(5-k)/2,0);
  }
  ret[k]={raw,rows:[...A.keys()].sort().map(key=>A.get(key))};
 }
 return ret;
}
const permit=N=>M=>M.every((x,i)=>N[i]!==2||x===0);

function comp(N,R,r,b){
 const L=[0,1,2].map(i=>N[3*i]+N[3*i+1]+N[3*i+2]);
 const start=[0, L[0], L[0]+L[1]][r],end=start+L[r];
 const a=R.w[r], part=R.J.map(q=>q.filter(d=>d>=2*start&&d<2*end));
 const mate=[], next=[], F=[];
 for(let i=0;i<a.length;i++){const k=2*(start+i),l=2*(start+(i+a.length-1)%a.length)+1;mate[k]=l;mate[l]=k;}
 for(const q of part)for(let j=0;j<q.length;j++){const d=q[j],e=q[(j+1)%q.length];next[d]=e;next[mate[e]]=mate[d];}
 let c=0;
 for(let i=2*start;i<2*end;i++)if(F[i]===undefined){let d=i;do{F[d]=c;d=next[d^1];}while(d!==i);c++;}
 if(c!==a.length-4)throw Error("active coloured graph");
 const C=Array.from({length:c},(_,i)=>i);for(let j=0;j<3;j++)if(j!==b){
   const q=part[j];
   for(let k=0;k<q.length;k++){
   const u=F[q[k]^1],v=F[mate[q[(k+1)%q.length]]^1];if(C[u]!==C[v]){const d=C[v];for(let i=0;i<c;i++)if(C[i]===d)C[i]=C[u];}
   }
 }
 return new Set(C).size;
}



const int=(w,j)=> {let q=w+w;let k="xyz"[j], a=[...w].map((c,i)=>c.toLowerCase()===k?i:-1).filter(i=>i>=0);if(a.length!==2||w[a[0]]===w[a[1]])throw Error('not opposite');return [q.slice(a[0]+1,a[1]),q.slice(a[1]+1,a[0]+w.length)]};
const az=w=>[...'xyz'].every(k=>[...w].reduce((n,c)=>n+(c===k?1:c===k.toUpperCase()?-1:0),0)===0);
const unit=r=>r.some(w=>w.length===4&&az(w))&&r.every(w=>!az(w)||w.length===4);
const run=N=>{
 const R=doShape(N,false,{keep:permit(N),earlyUnit:true}),
 X=R.survivors.map(q=>{
 let cs=[];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(N[3*a+b]===2&&q.M[3*a+b]===0&&comp(N,q,a,b)===2)cs.push({a,b,AW:int(q.w[a],b),BW:int(q.bw[b],a)});
 const U=cs.some(c=>unit(c.AW)&&unit(c.BW));
 return {W:q.w,Q:q.bw,cs,U};
 });
return {X,N,t:R.tally,m:R.mat,raw:R.raw,groups:R.groups,veto:R.veto,first:R.initialPlanar};
};
return {run,allShapes,doShape,permit};
}
const {run,allShapes}=engine();

const rows=allShapes(), got=[];
if(JSON.stringify([rows[1].raw,rows[3].raw,rows[5].raw])!=="[270,54,0]"||
   JSON.stringify([rows[1].rows.length,rows[3].rows.length,rows[5].rows.length])!=="[27,6,0]")
   throw Error("complete unsigned normalizations");
const tr=n=>[0,1,2].flatMap(i=>[n[i],n[i+3],n[i+6]]);
const ls=n=>[0,1,2].map(i=>n.slice(3*i,3*i+3).reduce((a,b)=>a+b));
function light(n){
 const l=ls(n),c=ls(tr(n));
 return l.findIndex((s,i)=>s===7&&n.slice(3*i,3*i+3).every((b,j)=>b!==2||c[j]<=8));
}
for(const k of [1,3])for(const N of rows[k].rows){
 const M=tr(N),a=light(N),b=light(M),nm=N.join("");
 if(a>=0||b>=0){got.push([k,nm,"light",a,b]);continue;}
 const l=ls(N), c=ls(M);
 const swap=Math.max(...c)<Math.max(...l) ||
       Math.max(...c)===Math.max(...l)&&Math.min(...c)<Math.min(...l);
 const R=run(swap?M:N);
 const U=R.X.filter(x=>x.U).length;
 if(U!==R.X.length)throw Error("a complete record missed the marked unit test");
 got.push([k,nm,Number(swap),R.raw,R.m,R.first,R.veto,R.t[6],R.X.length,U]);
}
const wanted=[[1,"322232237",1,4,2,48,[32,8,0],0,0,0],[1,"322232255",1,6,3,24,[16,0,0],0,0,0],[1,"322232273","light",1,2],[1,"322232345",1,20,6,420,[96,76,0],0,0,0],[1,"322232363","light",1,2],[1,"322232453","light",-1,2],[1,"322233245",1,18,9,120,[80,4,0],0,0,0],[1,"322233263",0,14,5,48,[32,8,0],0,0,0],[1,"322233425",1,20,6,72,[48,4,0],0,0,0],[1,"322233443",1,70,21,582,[96,76,0],0,0,0],[1,"322233623","light",0,-1],[1,"322234253",0,18,7,96,[0,24,0],0,0,0],[1,"322234343",1,68,18,700,[0,126,2],2,0,0],[1,"322234433",1,70,21,582,[96,0,0],0,0,0],[1,"322234523",0,30,9,72,[48,0,0],0,0,0],[1,"322252235",0,4,2,24,[0,0,0],0,0,0],[1,"322252325",1,4,2,140,[0,0,0],0,0,0],[1,"322252343",0,20,6,24,[16,0,0],0,0,0],[1,"322252433",0,20,6,24,[16,0,0],0,0,0],[1,"322252523",0,6,3,24,[16,0,0],0,0,0],[1,"322253423",1,20,6,420,[96,0,0],0,0,0],[1,"322254323",1,20,6,140,[0,0,0],0,0,0],[1,"322272323",0,4,2,48,[32,0,0],0,0,0],[1,"322332443","light",-1,2],[1,"322334423",0,100,18,120,[80,0,0],0,0,0],[1,"323252423",0,14,5,140,[0,0,0],0,0,0],[1,"323432243",0,72,11,646,[0,106,0],0,0,0],[3,"322332335",1,64,16,1120,[256,0,0],0,0,0],[3,"322332353","light",-1,2],[3,"322332533","light",0,2],[3,"322333325",0,64,12,96,[64,0,0],0,0,0],[3,"322333343",1,224,56,1552,[256,0,0],0,0,0],[3,"323333243",0,192,32,1442,[0,0,6],14,8,8]];
if(JSON.stringify(got)!==JSON.stringify(wanted))throw Error(JSON.stringify(got));
console.log({unsigned:[27,6,0],analytic:got.filter(r=>r[2]==="light").length,
 actualFinalBothCuts:got.filter(r=>r[2]!=="light").map(r=>r[7]).reduce((a,b)=>a+b),
 finalShortUnitVeto:got.filter(r=>r[2]!=="light").map(r=>r[6][2]).reduce((a,b)=>a+b),
 finalLongUnitWitness:got.filter(r=>r[2]!=="light").map(r=>r[9]).reduce((a,b)=>a+b)});
~~~
