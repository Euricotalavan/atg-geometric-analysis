// Exact necessary-domain driver for actual connected loopless cubic bipartite lowest cellular tori and H-type M1 exceptional cap.
function matrices(n){
 const out=[];
 function row(i,cols,a){
  if(i===n){if(cols.every(x=>x===0))out.push(a);return}
  function gen(j,rem,v){
   if(j===n){if(rem===0)row(i+1,cols.map((x,k)=>x-v[k]),[...a,v]);return}
   for(let x=0;x<=Math.min(rem,cols[j]);x++)gen(j+1,rem-x,[...v,x]);
  }
  gen(0,3,[]);
 }
 row(0,Array(n).fill(3),[]);return out;
}
function cycles(p){
 const seen=new Set(),out=[];
 for(let i=0;i<p.length;i++)if(!seen.has(i)){
  let c=[],j=i;while(!seen.has(j)){seen.add(j);c.push(j);j=p[j]}
  if(j!==i)throw Error("not a permutation");out.push(c);
 }
 return out;
}
function connected(n,edges){
 const a=[0];
 for(let i=0;i<a.length;i++)for(let [x,y] of edges){
  if(x===a[i]&&!a.includes(y))a.push(y);
  else if(y===a[i]&&!a.includes(x))a.push(x);
 }
 return a.length===n;
}
function matchings(n){
 const out=[];
 function rec(p){
  let i=p.indexOf(-1);
  if(i<0){out.push(p);return}
  for(let j=i+1;j<n;j++)if(p[j]===-1){let q=p.slice();q[i]=j;q[j]=i;rec(q)}
 }
 rec(Array(n).fill(-1));return out;
}

const match10=matchings(10).map(t=>({t,c:cycles(t.map(x=>(x+1)%10))})).filter(({c})=>["2,2,2,4","2,2,3,3"].includes(c.map(x=>x.length).sort((a,b)=>a-b).join(",")));
const lower=[],iReg=[],eReg=[],externalSurvivors=[],iHist={},eHist={};
const stat={rotations:0,match10:match10.length,internal:0,internalSixLoops:0,internalPlanar:0,external:0,externalUpper:0,externalPhysical:0,externalOpenPairings:0,externalOneException:0,externalM2:0};
function graphComponents(rot,alpha,H){
 const seen=new Set(),out=[];
 for(let d of H)if(!seen.has(d)){let st=[d];seen.add(d);for(let i=0;i<st.length;i++)for(let x of [rot[st[i]],alpha[st[i]]])if(!seen.has(x)){seen.add(x);st.push(x)}out.push(st)}
 return out;
}
function physical(r,h){
 const R=d=>r[r[d]],a=Array(72).fill(-1),rot0=Array.from({length:72},(_,i)=>(i&~3)+(i+1)%4);
 function link(i,j){if(a[i]>=0||a[j]>=0)throw Error("duplicate");a[i]=j;a[j]=i}
 function h0(l,d){if(d===l)return 4*l;if(d===R(l))return 4*l+1;throw Error("bad h0")}
 function h1(l,d){if(d===R(l))return 4*l+2;if(d===r[l])return 4*l+3;throw Error("bad h1")}
 for(let d=0;d<18;d+=2){let e=d^1;link(h0(d,d),h0(r[e],e));link(h0(r[d],d),h0(e,e))}
 for(let [d,e] of h){link(h1(R(d),d),h1(r[e],e));link(h1(r[d],d),h1(R(e),e))}
 const H=a.map((x,i)=>i).filter(i=>a[i]>=0),rot=Array(72).fill(-1);
 for(let d of H){let q=rot0[d];while(a[q]<0)q=rot0[q];rot[d]=q}
 const seen=new Set(),F=[];
 for(let d of H)if(!seen.has(d)){let c=[],q=d;while(!seen.has(q)){seen.add(q);c.push(q);q=rot[a[q]]}if(q!==d)throw Error("not cyclic");F.push(c)}
 return graphComponents(rot,a,H).map(st=>{let S=new Set(st),V=new Set(st.map(d=>d>>2)).size,E=st.length/2,f=F.filter(cy=>S.has(cy[0])).length;return [V,E,f,(2-V+E-f)/2]}).sort((a,b)=>a[0]-b[0]);
}
function graphUpperOkay(v,h){
 let adj=Array.from({length:6},()=>[]),loop=Array(6).fill(0),good=true;
 for(let [d,e] of h){let a=v[d],b=v[e];if(a===b)loop[a]++;else{if(adj[a].includes(b))good=false;adj[a].push(b);adj[b].push(a)}}
 for(let a=0;a<6;a++)if(loop[a]>1||(loop[a]&&adj[a].length>1)||adj[a].some(b=>!!loop[a]!==!!loop[b]))good=false;
 let col=Array(6).fill(-1);
 for(let a=0;a<6;a++)if(col[a]<0){col[a]=0;let st=[a];for(let i=0;i<st.length;i++)for(let b of adj[st[i]])if(col[b]<0){col[b]=col[st[i]]^1;st.push(b)}else if(col[b]===col[st[i]])good=false}
 return good;
}
function openM2(A,BC,w,t,c){
 let rot=Array(26).fill(-1),turnLoop=Array(26).fill(false),owner=Array(26).fill(-1);
 c.forEach((cy,i)=>{let d=cy.map(k=>A[t[k]]);d.forEach((x,j)=>{rot[x]=d[(j+1)%d.length];owner[x]=i;let ip=cy[(j+1)%cy.length];turnLoop[x]=w[ip]===w[t[ip]]})});
 BC.flat().forEach((d,i)=>{let k=18+i;rot[d]=k;rot[k]=d;owner[d]=owner[k]=4+i});
 if(rot.some(x=>x<0))throw Error("rot");
 const out=[],digits=[];
 for(let [pair,p] of matchings(8).entries()){
  stat.externalOpenPairings++;
  let alpha=rot.map((_,d)=>d<18?d^1:18+p[d-18]);
  const R=cycles(rot.map((_,d)=>rot[alpha[d]])),comps=graphComponents(rot,alpha,rot.map((_,d)=>d));
  let flag=0;
  if(comps.filter(st=>st.some(d=>rot[rot[d]]!==d)).length!==1){digits.push(flag);continue}
  stat.externalOneException++;flag=1;
  let yes=true,witness=[];
  for(let st of comps){
   let S=new Set(st),Rs=R.filter(cy=>S.has(cy[0])),f=new Set(st.map(d=>owner[d])).size;
   let exception=st.some(d=>rot[rot[d]]!==d),oct=st.some(d=>rot[rot[d]]!==d&&rot[rot[rot[rot[d]]]]===d);
   let targets=exception?(oct?[[4],[4,4,4]]:[[1,1,4],[4,4,4]]):[[1,1],[4,4]];
   const edges=st.filter(d=>d>=18&&d<alpha[d]),allowed=[];
   for(let target of targets){
    let F=exception?(target.join(",")==="4"?1:target.join(",")==="1,1,4"?2:5):target[0];
    if(Rs.length!==target.length||f>F||Rs.some(cy=>cy.length>Math.max(...target)))continue;
    let sol=null,vals=Array(edges.length).fill(0);
    function go(i,rem){
     if(sol)return;
     if(i===edges.length){
      if(rem)return;
      let len=Rs.map(cy=>cy.length+cy.reduce((s,d)=>{let k=edges.indexOf(Math.min(d,alpha[d]));return s+(k<0?0:vals[k])},0));
      if(len.slice().sort((a,b)=>a-b).join(",")!==target.join(","))return;
      if(Rs.some((cy,z)=>len[z]===1&&!(cy.length===1&&turnLoop[alpha[cy[0]]])))return;
      sol={target,vals:vals.slice(),len};return;
     }
     for(let a=0;a<=rem;a++){vals[i]=a;go(i+1,rem-a)}
    }
    go(0,F-f);if(sol)allowed.push(sol);
   }
   if(!allowed.length){yes=false;break}
   witness.push({f,Rs,edges,allowed});
  }
  if(yes){stat.externalM2++;flag=2;out.push({pair,p,witness})}
  digits.push(flag);
 }
 return {out,digits:digits.join("")};
}
for(let [mi,M] of matrices(3).entries()){
 const e=[];M.forEach((row,i)=>row.forEach((n,j)=>{for(let x=0;x<n;x++)e.push([i,j+3])}));if(!connected(6,e))continue;
 const v=e.flat(),ds=Array.from({length:6},()=>[]);v.forEach((x,d)=>ds[x].push(d));
 for(let mask=0;mask<64;mask++){
  const r=Array(18);ds.forEach((xs,i)=>xs.forEach((x,j)=>r[x]=xs[(j+((mask>>i)&1?2:1))%3]));
  let F=cycles(r.map((_,d)=>r[d^1]));if(F.map(c=>c.length).sort((a,b)=>a-b).join(",")!=="4,4,10")continue;
  stat.rotations++;let A=F.find(c=>c.length===10),BC=F.filter(c=>c.length===4),w=A.map(d=>v[d]);
  lower.push({mi,mask,M,A,BC,w});
  for(let [j,{t,c}] of match10.entries()){
   let h=[];for(let i=0;i<10;i++)if(i<t[i])h.push([A[i],A[t[i]]]);
   for(let sign of [-1,1])for(let shift=0;shift<4;shift++){
    stat.internal++;let hh=h.slice();for(let i=0;i<4;i++)hh.push([BC[0][i],BC[1][(sign*i+shift+4)%4]]);
    let loops=Array(6).fill(0);hh.forEach(([a,b])=>{if(v[a]===v[b])loops[v[a]]++});
    let flag=0,sig=[];
    if(loops.every(n=>n===1)){stat.internalSixLoops++;flag=1;sig=physical(r,hh);let k=JSON.stringify(sig);iHist[k]=(iHist[k]||0)+1;if(sig.every(x=>x[3]===0)){stat.internalPlanar++;flag=2}}
    iReg.push([mi,mask,j,sign,shift,flag,sig]);
   }
   stat.external++;
   let flag=0,sig=[],digits="";
   if(graphUpperOkay(v,h)){
    stat.externalUpper++;flag=1;sig=physical(r,h);
    if(sig.every(x=>x[3]===0)){
     stat.externalPhysical++;flag=2;
     let res=openM2(A,BC,w,t,c);digits=res.digits;
     if(res.out.length){flag=3;for(let ob of res.out)externalSurvivors.push({mi,mask,j,t,c,h:h.map(([a,b])=>[v[a],v[b]]),sig,...ob})}
    }
   }
   eReg.push([mi,mask,j,flag,sig,digits]);
  }
 }
}
return {stat,match10,lower,iHist,iReg,eReg,externalSurvivors};