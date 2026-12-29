// R705 genuine finite conservative t8 lower cellular genus2 register A.
// Matrix row recursion, directed dart faces, actual opposite local slot physical darts.
function run(){
 const mats=[],comps3=[];
 for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3-a-b;c++)comps3.push([a,b,c,3-a-b-c]);
 const rec=(rows,rem)=>{
  if(rows.length===4){if(rem.every(x=>x===0))mats.push(rows.flat());return;}
  for(const z of comps3)if(z.every((x,j)=>x<=rem[j]))rec([...rows,z],rem.map((x,j)=>x-z[j]));
 };rec([], [3,3,3,3]);
 function connected(V,E){const adj=Array.from({length:V},()=>[]);for(const [a,b] of E)adj[a].push(b),adj[b].push(a);const seen=new Uint8Array(V),C=[];for(let v=0;v<V;v++)if(!seen[v]){let c=[],todo=[v];seen[v]=1;while(todo.length){let w=todo.pop();c.push(w);for(let z of adj[w])if(!seen[z])seen[z]=1,todo.push(z)}C.push(c.sort((a,b)=>a-b))}return C}
 function walk(mate,pred,act){const done=new Set,faces=[];for(const x of act)if(!done.has(x)){const f=[];let d=x;while(!done.has(d)){done.add(d);f.push(d);d=pred[mate[d]];if(d===undefined||d<0)throw Error("invalid face walk")}if(d!==x)throw Error("not a cycle");faces.push(f)}return faces}
 const norm=f=>{let k=f.indexOf(Math.min(...f));return [...f.slice(k),...f.slice(0,k)].join(',')};
 const lengths=fs=>fs.map(f=>f.length).sort((a,b)=>a-b).join(',');
 const h=(v,k,s)=>6*v+2*k+s,V=x=>x/6|0,K=x=>x%6>>1,S=x=>x&1;
 const r0=new Int8Array(48).fill(-1),r2=new Int8Array(48).fill(-1),rm=new Int8Array(48).fill(-1),a0=[],a2=[],am=[];
 for(let v=0;v<8;v++)for(const [cyc,r,act] of [[[0,2,4],r0,a0],[[1,3,5],r2,a2],[[1,4,3,0,5,2],rm,am]])for(let i=0;i<cyc.length;i++){r[6*v+cyc[i]]=6*v+cyc[(i+cyc.length-1)%cyc.length];act.push(6*v+cyc[i])}
 // Genuine physical selected dart coordinates and true rotation at each physical sheet.
 const pd=[],idx=new Map,pact=[],pr=new Int16Array(96);
 const pk=(v,j,k,s)=>3*h(v,k,s)+j;
 for(let v=0;v<8;v++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(k!==j)for(let s=0;s<2;s++){idx.set(pk(v,j,k,s),pd.length);pact.push(pd.length);pd.push([v,j,k,s])}
 for(let v=0;v<8;v++)for(let j=0;j<3;j++){const a=(j+1)%3,b=(j+2)%3,L=[[a,1],[b,1],[a,0],[b,0]].map(([k,s])=>idx.get(pk(v,j,k,s)));for(let i=0;i<4;i++)pr[L[i]]=L[(i+3)%4]}
 const C={matrices:mats.length,connected:0,rotations:0,twelveRims:0,balanced:0,phases:0,loop:0,upper:0,middle:0,projection:0,planar:0,physicalConnected:0},loHist={},loopHist={},miHist={},phHist={},registry=[],balanced=[],pre=[],survivors=[];
 for(const M of mats){
  const tail=[],alpha=[],stars=Array.from({length:8},()=>[]),E=[];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<M[4*i+j];k++){
   const d=tail.length;tail.push(i,4+j);alpha.push(d+1,d);stars[i].push(d);stars[4+j].push(d+1);E.push([i,4+j]);
  }
  if(tail.length!==24||stars.some(f=>f.length!==3))throw Error('degree');
  if(connected(8,E).length!==1)continue;C.connected++;
  const mkey=M.join(''),rotFlags=[];
  for(let mask=0;mask<256;mask++){
   C.rotations++;
   const sig=new Int8Array(24);
   for(let v=0;v<8;v++){const st=stars[v],step=(mask>>v&1)?2:1;for(let i=0;i<3;i++)sig[st[i]]=st[(i+step)%3];}
   const visited=new Uint8Array(24),F=[];
   for(let d=0;d<24;d++)if(!visited[d]){const f=[];let x=d;while(!visited[x]){visited[x]=1;f.push(x);x=sig[alpha[x]]}if(x!==d)throw Error("lower dart cycle");F.push(f)}
   const ls=lengths(F);loHist[ls]=(loHist[ls]||0)+1;
   if(ls!=="12,12"){rotFlags.push(0);continue}
   C.twelveRims++;
   const A=F[0].map(d=>tail[d]),B=F[1].map(d=>tail[d]),N=Array(8).fill(0);for(const v of A)N[v]++;
   if(!N.every(x=>x===1||x===2)){rotFlags.push(1);continue}rotFlags.push(2);C.balanced++;
   const key=mkey+":"+mask,phaseFlags=[];
   // Choose local true cyclic frames so predecessor equals sig. Orientation epsilon=0 at every vertex.
   const frame=stars.map((st,v)=>(mask>>v&1)?st:[...st].reverse()),ray=d=>frame[tail[d]].indexOf(d);
   const base=new Int8Array(48).fill(-1);
   for(let d=0;d<24;d+=2){const x=h(tail[d],ray(d),0),y=h(tail[d+1],ray(d+1),0);base[x]=y;base[y]=x;}
   const H=F.map(f=>f.map((d,i)=>h(tail[d],3-ray(alpha[f[(i+11)%12]])-ray(d),1)));
   if(new Set(H.flat()).size!==24||H.flat().some(x=>!(x&1)))throw Error("actual opposite corner rays");
   for(let rev=0;rev<2;rev++)for(let shift=0;shift<12;shift++){
    C.phases++;
    const loop=Array(8).fill(0),non=Array(8).fill(0),mate=base.slice(),UE=[];
    for(let i=0;i<12;i++){
     const j=(shift+(rev?12-i:i))%12,a=A[i],b=B[j],x=H[0][i],y=H[1][j];
     if(x===y||mate[x]>=0||mate[y]>=0)throw Error("h1 halfray matching");
     mate[x]=y;mate[y]=x;UE.push([a,b]);
     if(a===b)loop[a]++;else non[a]++,non[b]++;
    }
    if(mate.some(x=>x<0))throw Error("all lower rays paired");
    const n=loop.filter(x=>x===1).length;loopHist[n]=(loopHist[n]||0)+1;
    if(n!==8||!non.every(x=>x===1)){phaseFlags.push(0);continue}C.loop++;
    const f0=walk(mate,r0,a0),f2=walk(mate,r2,a2),UC=connected(8,UE);
    if(lengths(f0)!=="12,12")throw Error("frame lower rim mismatch");
    if(UC.length!==4||!UC.every(c=>c.length===2&&lengths(f2.filter(f=>c.includes(V(f[0]))))==="1,1,4")){phaseFlags.push(1);continue}C.upper++;
    const fm=walk(mate,rm,am),ms=lengths(fm);miHist[ms]=(miHist[ms]||0)+1;
    if(fm.length!==12||fm.some(f=>f.length!==4)){phaseFlags.push(2);continue}C.middle++;
    // Physical lift rule: opposite slots of the genuine two selected labels across each real lower seam.
    const pm=new Int16Array(96).fill(-1),PE=[];
    for(let x=0;x<48;x++)if(x<mate[x]){
     const y=mate[x],v=V(x),w=V(y),k=K(x),l=K(y),s=S(x);
     for(const [j,jj] of [[(k+2)%3,(l+1)%3],[(k+1)%3,(l+2)%3]]){
      const a=idx.get(pk(v,j,k,s)),b=idx.get(pk(w,jj,l,s));
      if(a===undefined||b===undefined||a===b||pm[a]>=0||pm[b]>=0)throw Error("physical opposite-slot pair");
      pm[a]=b;pm[b]=a;PE.push([3*v+j,3*w+jj]);
     }
    }
    if(pm.some(x=>x<0))throw Error("all actual physical darts paired");
    const pf=walk(pm,pr,pact),proj=[[],[],[]];let good=true;
    for(const f of pf){
     const lev=f.map((d,i)=>pd[d][3]+pd[pm[f[(i+f.length-1)%f.length]]][3]);
     if(lev.some(x=>x!==lev[0])){good=false;break}
     proj[lev[0]].push(norm(f.map(d=>h(pd[d][0],pd[d][2],pd[d][3]))));
    }
    if(!good||!proj.every((P,i)=>P.sort().join('|')===[f0,fm,f2][i].map(norm).sort().join('|'))){phaseFlags.push(3);continue}C.projection++;
    const PC=connected(24,PE),geo=PC.map(c=>{
     const E=PE.filter(([a,b])=>c.includes(a)).length,r=pf.filter(f=>c.includes(3*pd[f[0]][0]+pd[f[0]][1])).length,V=c.length,g=(2-V+E-r)/2;
     if(!Number.isInteger(g)||g<0)throw Error("physical ribbon genus");return [V,E,r,g]
    }).sort((a,b)=>a[0]-b[0]||a[2]-b[2]);
    const gs=geo.map(x=>x.join(',')).join(';');phHist[gs]=(phHist[gs]||0)+1;
    const record={key:key+":"+rev+":"+shift,geo,PC,UC,f0,fm,f2,pf:pf.map(f=>f.map(d=>pd[d]))};
    pre.push(record);
    if(geo.some(x=>x[3]!==0)){phaseFlags.push(4);continue}C.planar++;
    if(PC.length!==1){phaseFlags.push(5);continue}C.physicalConnected++;phaseFlags.push(6);survivors.push(record);
   }
   balanced.push([mkey,mask,N,phaseFlags.join('')]);
  }
  registry.push([mkey,rotFlags.join('')]);
 }
 return {counts:C,loHist,loopHist,miHist,phHist,registry,balanced,pre,survivors};
}
return run();