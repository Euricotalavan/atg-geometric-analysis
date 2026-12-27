// Independent direct enumeration of all old parity-compatible tuples.
// Input SOURCE is the exact prior R650 full nested ordinary face-sign
// replay, generated with ONLY=null, DETAIL=true. This program does not
// call the new factorized digon recurrence; it rebuilds physical ribbon
// faces from old labeled tracks and enumerates all old local-mask tuples.
const lines=SOURCE.trim().split('\n').map(JSON.parse);
const truth=lines.at(-1);
if(!truth.all||!truth.summaries)throw Error('old exact summary missing');
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const basis=[[1,0,0],[0,1,0],[0,0,1]],pair=[[0,1],[0,2],[1,2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function rib(key,rec){
  const [ps,lps,les,cls]=key.split('/'),p=+ps,lengths=[+lps,+les,...(cls?cls.split('+').map(Number):[])];
  const {seq,mask,ds,tracks}=rec,ends=[],V=[],rots=Array(14),I=Array.from({length:6},()=>[]),edgeData=[];
  const offsets=lengths.map((_,i)=>lengths.slice(0,i).reduce((s,x)=>s+x,0));
  let rem=[1,2,3].filter(j=>j!==p);
  function e(a,b,tag){let k=V.length;V.push(a,b);edgeData.push(tag);return [k,k+1]}
  for(let ti=0;ti<tracks.length;ti++){
    let ci=ti>>1,role=ti&1,closed=ci>=2,vs=tracks[ti],l=lengths[ci];
    if(vs.length!==l+(closed?0:2))throw Error('length');
    let vv=[];
    if(!closed)vv.push(ci===0?(role===0?6:10):(role===0?6+rem[0]:10+rem[0]));
    for(let j=0;j<l;j++){
      let q=seq[offsets[ci]+j],aa=pair[q%3].slice();if(mask>>q&1)aa.reverse();
      vv.push(3*Math.floor(q/3)+aa[role])
    }
    if(!closed)vv.push(ci===0?(role===0?6+p:10+p):(role===0?10+rem[1]:6+rem[1]));
    if(!eq(vv,vs))throw Error('physical track label');
    let outs=[],ins=[];
    for(let j=0;j<vs.length-(closed?0:1);j++){let k=(j+1)%vs.length,[u,v]=e(vs[j],vs[k],ci+':'+j);outs[j]=u;ins[k]=v}
    if(!closed){ends[vs[0]]=outs[0];ends[vs.at(-1)]=ins[vs.length-1]}
    for(let j=0;j<l;j++){
      let q=seq[offsets[ci]+j],aa=pair[q%3].slice();if(mask>>q&1)aa.reverse();
      let k=j+(closed?0:1),sgn=ci===0?-1:1,tan=cross(basis[aa[0]],basis[aa[1]]).map(x=>x*sgn);
      I[vs[k]].push({out:outs[k],inc:ins[k],tan});
    }
  }
  let bo=[],bi=[];
  for(let j=0;j<4;j++){let [a,b]=e(6+j,6+(j+1)%4,'outer');bo[j]=a;bi[(j+1)%4]=b;}
  for(let v=0;v<6;v++){
    if(I[v].length!==2)throw Error('physical vertex crossing');
    let [a,b]=I[v],sign=dot(cross(a.tan,b.tan),basis[v%3])*(ds>>(v/3|0)&1?-1:1);
    if(Math.abs(sign)!==1)throw Error('crossing determinant');
    rots[v]=sign>0?[a.out,b.out,a.inc,b.inc]:[a.out,b.inc,a.inc,b.out];
  }
  for(let j=0;j<4;j++){rots[6+j]=[bo[j],ends[6+j],bi[j]];rots[10+j]=[ends[10+j]]}
  let nx=[];for(let r of rots)for(let k=0;k<r.length;k++)nx[r[k]]=r[(k+1)%r.length];
  let faces=[],done=new Set();
  for(let d=0;d<V.length;d++)if(!done.has(d)){let f=[],j=d;do{f.push(j);done.add(j);j=nx[j^1];}while(j!==d);faces.push(f)}
  let adj=Array.from({length:14},()=>[]);
  for(let d=0;d<V.length;d+=2){adj[V[d]].push(V[d+1]);adj[V[d+1]].push(V[d])}
  let vc=Array(14).fill(-1),co=0;
  for(let start of [6,...Array.from({length:14},(_,i)=>i)])if(vc[start]===-1){let q=[start];vc[start]=co;for(let k=0;k<q.length;k++)for(let u of adj[q[k]])if(vc[u]===-1){vc[u]=co;q.push(u)}co++}
  let cf=Array.from({length:co},()=>[]);for(let i=0;i<faces.length;i++)cf[vc[V[faces[i][0]]]].push(i);
  let fOut=faces.findIndex(f=>f.includes(bo[0]));
  if(!eq(vc,rec.vc)||!eq(cf,rec.cf)||fOut!==rec.fOut)throw Error('old actual ribbon roster mismatch');
  let digons=Array.from({length:co},()=>[]);
  for(let i=0;i<faces.length;i++){
    let f=faces[i];if(f.length!==2)continue;let [x,y]=f.map(d=>V[d]);if(x>=6||y>=6||x===y||Math.floor(x/3)===Math.floor(y/3))continue;
    let [a,b]=f.map(d=>d>>1);if(a===b||edgeData[a]===edgeData[b]||edgeData[a]==='outer'||edgeData[b]==='outer'||V[f[0]^1]!==y||V[f[1]^1]!==x||i===fOut)throw Error('not genuine terminal face');
    digons[vc[x]].push(i);
  }
  let bits=Array(co).fill(0);
  for(let ti=4;ti<tracks.length;ti++)bits[vc[tracks[ti][0]]]|=1<<(ti-4);
  return {cf,fOut,digons,bits};
}
function countMask(x){let n=0;while(x){x&=x-1n;n++}return n}
let skel=0,total=0,surv=0,ntree=0,byKey=Object.create(null);
for(let row of lines){
 if(!row.record)continue;
 const key=row.key,rec=row.record;
 if(!rec.passing.some(q=>q.monoNullShort))continue;
 let {cf,fOut,digons,bits}=rib(key,rec),N=cf.length,tracked=bits.reduce((s,x)=>s|x,0);
 let sums=[0,0],trees=[];
 for(let q of rec.passing){
   if(!q.monoNullShort)continue;
   let ch=Array.from({length:N},()=>[]);
   for(let i=1;i<N;i++)ch[q.parent[i]].push(i);
   let opts=[],ev=[];
   for(let c=0;c<N;c++){
     let optsHere=[],choice=[],ass=Array(ch[c].length);
     function enter(outer,k){
       if(k===ass.length){choice.push({outer,ass:ass.slice(),bad:digons[c].filter(f=>f!==outer&&!ass.includes(f))});return}
       for(let f of cf[c])if(f!==outer){ass[k]=f;enter(outer,k+1)}
     }
     for(let out of c===0?[fOut]:cf[c])enter(out,0);
     let local=q.local[c],seen=0n,evGroups=[];
     if(choice.length!==local.t)throw Error('old literal local choice order/count');
     for(let g of local.groups){
       let [sig,b,s,bm,sm,mb,ms,mbm,msm]=g,M=BigInt('0x'+msm),pass=0n;
       if(countMask(M)!==ms||(seen&M)!==0n||sig&~bits[c])throw Error('exact old local signature masks');
       seen|=M;
       for(let i=0;i<choice.length;i++)if(M>>BigInt(i)&1n){
         let bad=choice[i].bad.length!==0;
         optsHere.push({sig,bad});if(!bad)pass|=1n<<BigInt(i)
       }
       evGroups.push([sig,ms,msm,countMask(pass),pass.toString(16)]);
     }
     if(countMask(seen)!==local.ms)throw Error('local prior count');
     opts.push(optsHere);ev.push({t:choice.length,digons:digons[c],groups:evGroups});
   }
   // Independently enumerate actual Cartesian products of the old exact local
   // choices. No new signature DP or multiplication of filtered counts.
   let old=0,newCount=0,first=Array(N).fill(0),tuple=[];
   function go(c,sig,firstBad){
     if(c===N){
       for(let i=0;i<tracked.toString(2).length;i+=2)if((sig>>i&1)!==(sig>>(i+1)&1))return;
       old++;if(firstBad<0)newCount++;else first[firstBad]++;return
     }
     for(let x of opts[c])go(c+1,sig|x.sig,firstBad>=0?firstBad:x.bad?c:-1)
   }
   go(0,0,-1);
   if(old!==q.monoNullShort||first.reduce((a,b)=>a+b,0)+newCount!==old)throw Error('independent old count');
   sums[0]+=old;sums[1]+=newCount;ntree++;
   trees.push({parent:q.parent,old,newCount,firstBadComponent:first,local:ev});
 }
 if(!sums[0])throw Error('record expected retained');
 skel++;total+=sums[0];surv+=sums[1];(byKey[key]??=[0,0,0,0]);
 byKey[key][0]+=sums[0];byKey[key][1]+=sums[1];byKey[key][2]++;byKey[key][3]+=trees.length;
 if(DETAIL)console.log(JSON.stringify({key,seq:rec.seq,mask:rec.mask,ds:rec.ds,tracks:rec.tracks,vc:rec.vc,cf:rec.cf,fOut:rec.fOut,old:sums[0],newCount:sums[1],trees}));
}
if(total!==truth.all.monoNullShort||skel!==truth.all.monoNullShortSkeletons)throw Error('global old census');
for(let x of truth.summaries){let q=byKey[x.key]||[0,0,0,0];if(q[0]!==x.count.monoNullShort||q[2]!==x.count.monoNullShortSkeletons)throw Error('stratum old census')}
console.log(JSON.stringify({oldPlacements:total,oldSkeletons:skel,oldParentTrees:ntree,survivors:surv,byKey}));
