// R704 actual D-pants zero-small T/cube-port mirror replay.
// Input: exact R703 true positive-ray refinement 576 rows; select 144 marked-pair.
function run(inp){
 const mats=[];
 for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3-c;d++){
  const X=[a,b,3-a-b],Y=[c,d,3-c-d],Z=X.map((x,i)=>3-x-Y[i]);if(Z.some(x=>x<0))continue;
  const M=[X,Y,Z],adj=Array.from({length:6},()=>[]);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j]){adj[i].push(j+3);adj[j+3].push(i)}
  const seen=new Set([0]),Q=[0];while(Q.length)for(let w of adj[Q.pop()])if(!seen.has(w)){seen.add(w);Q.push(w)}
  if(seen.size===6)mats.push(M);
 }
 const G=[6,7,11,10],K=[14,15,19,18],known=[[7,14],[6,15],[8,17],[9,16],[10,19],[11,18],[13,20],[12,21]];
 const h=(v,k,s)=>6*v+2*k+s,lv=a=>a/6|0,lk=a=>a%6>>1,ls=a=>a&1;
 const P=(v,j,i,s)=>18*v+6*j+2*i+s,V=d=>d/18|0,J=d=>d%18/6|0,I=d=>d%6>>1,S=d=>d&1;
 const counts={input:inp.length,marked:0,gaugeRows:0,partialNonplanar:0,partialPlanar:0,planarSwaps:0},hist={},rows=[];
 function graph(N,alpha,rot0,mappedPorts={}){
  const keep=[];
  for(let v=0;v<N;v++)for(let j=0;j<3;j++)for(let i=0;i<3;i++)if(i!==j)for(let s=0;s<2;s++){let d=P(v,j,i,s);if(alpha[d]!==undefined)keep.push(d)}
  const rot=Array(18*N);
  for(let d of keep){let q=rot0[d];while(alpha[q]===undefined)q=rot0[q];rot[d]=q;}
  const seen=new Set(),faces=[];
  for(let d of keep)if(!seen.has(d)){
   let c=[],q=d;while(!seen.has(q)){seen.add(q);c.push(q);q=rot[alpha[q]]}
   if(q!==d)throw Error("noncycle");
   let ps=[];
   for(let x of c){let z=rot0[alpha[x]];while(alpha[z]===undefined){if(mappedPorts[z]!==undefined)ps.push(mappedPorts[z]);z=rot0[z]}}
   faces.push({c,ps});
  }
  seen.clear();let C=[];
  for(let d of keep)if(!seen.has(d)){
   const q=[d];seen.add(d);for(let j=0;j<q.length;j++)for(let w of [rot[q[j]],alpha[q[j]]])if(!seen.has(w)){seen.add(w);q.push(w)}
   const st=new Set(q),v=new Set(q.map(d=>3*V(d)+J(d))).size,e=q.length/2,fs=faces.filter(f=>st.has(f.c[0])),f=fs.length;
   C.push({v,e,f,g:(2-v+e-f)/2,ports:fs.map(r=>r.ps).filter(p=>p.length)});
  }
  if(C.reduce((a,c)=>a+c.v,0)!==3*N)throw Error("missing vertex");
  return C;
 }
 for(const row of inp.filter(x=>x[4]==="marked-pair")){
  counts.marked++;
  const key=row[0],[mi,rot,fd,fp,dir,phase]=key,M=mats[mi],stars=Array.from({length:6},()=>[]),v=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<M[i][j];k++){let d=v.length;v.push(i,j+3);stars[i].push(d);stars[j+3].push(d+1)}
  const sig=Array(18);for(let i=0;i<6;i++){let a=[...stars[i]];if(rot>>i&1)a.reverse();for(let j=0;j<3;j++)sig[a[j]]=a[(j+1)%3]}
  const done=new Set(),F=[];
  for(let d=0;d<18;d++)if(!done.has(d)){let c=[],x=d;while(!done.has(x)){done.add(x);c.push(x);x=sig[x^1]}if(x!==d)throw Error("true lower cycle");F.push(c)}
  const frame=stars.map((a,i)=>{a=[...a];if(!(rot>>i&1))a.reverse();return a}),ray=d=>frame[v[d]].indexOf(d);
  const base=[];
  for(let d=0;d<18;d+=2)base.push([h(v[d],ray(d),0),h(v[d^1],ray(d^1),0)]);
  for(let n of [6,14])for(let b=0;b<8;b++)for(let i=0;i<3;i++)if(!(b>>i&1))base.push([h(n+b,i,0),h(n+(b^(1<<i)),i,0)]);
  const f=F.find(c=>c.length===10),sq=F.filter(c=>c.length===4),Q=[0,1,5,6,7,1,0,2,3,4],tile=Array(18);
  f.forEach((d,i)=>tile[d]=Q[((fd*(i-fp)%10)+10)%10]);
  for(let i=0;i<4;i++)tile[sq[0][i]]=tile[sq[1][(phase+dir*i+4)%4]]=8+i;
  const bands=new Map(),bk=(a,b)=>[a,b].sort((x,y)=>x-y).join(",");
  for(let c of F)for(let i=0;i<c.length;i++){let d=c[i],e=c[(i+1)%c.length],ax=3-ray(d^1)-ray(e),b=bk(tile[d],tile[e]);if(v[d^1]!==v[e]||ax<0||ax>2)throw Error("actual corner");if(!bands.has(b))bands.set(b,[]);bands.get(b).push(h(v[e],ax,1))}
  for(let [cap,cv] of [[[0,2,3,4],G],[[1,5,6,7],K]])for(let j=0;j<4;j++){const z=bands.get(bk(cap[(j+3)%4],cap[j]));if(z.length!==1)throw Error("external bands");z.push(h(cv[j],1,1))}
  for(let m of bands.values()){if(m.length!==2)throw Error("band order");base.push(m)}
  for(let [a,b] of known)base.push([h(a,2,1),h(b,2,1)]);
  // Genuine common orientation relative to displayed oriented G/H lists is one simultaneous bit.
  for(let fl=0;fl<2;fl++){
   counts.gaugeRows++;
   const eps=v=>{if(v<6)return 0;let b=v-(v<14?6:14);return 1^(b&1)^((b>>1)&1)^((b>>2)&1)^fl;};
   const alpha=Array(396),partial=Array(108),rot=Array(396),ports={},mirror=Array(16),portNames=Array(16),used=new Set();
   for(let v=0;v<22;v++)for(let j=0;j<3;j++){
    let a=(j+1)%3,b=(j+2)%3,seq=[P(v,j,a,1),P(v,j,b,1),P(v,j,a,0),P(v,j,b,0)];if(eps(v))seq.reverse();seq.forEach((d,i)=>rot[d]=seq[(i+1)%4])
   }
   for(const m of base){
    let [a,b]=m;if(lv(a)>=6&&lv(b)<6)[a,b]=[b,a];
    if(used.has(a)||used.has(b)||a===b||ls(a)!==ls(b))throw Error("actual lower rays");
    used.add(a);used.add(b);
    let i=lk(a),j=lk(b),L=(i+(eps(lv(a))?1:2))%3,R=(i+(eps(lv(a))?2:1))%3,L2=(j+(eps(lv(b))?1:2))%3,R2=(j+(eps(lv(b))?2:1))%3;
    for(let [x,y] of [[L,R2],[R,L2]]){
     let d=P(lv(a),x,i,ls(a)),e=P(lv(b),y,j,ls(b));
     if(alpha[d]!==undefined||alpha[e]!==undefined)throw Error("actual physical ray repeated");
     alpha[d]=e;alpha[e]=d;
     if(lv(a)<6&&lv(b)<6){partial[d]=e;partial[e]=d}
     else if(lv(a)<6&&lv(b)>=6){
      let cube=lv(b)<14?0:1,begin=cube?14:6,cap=cube?K:G,ii=cap.indexOf(lv(b)),jj=cap.indexOf(begin+((lv(b)-begin)^(1<<y)));
      if(ii<0||jj<0||j!==1||![0,2].includes(y))throw Error("actual port");
      let q=8*cube+2*ii+(y===0?0:1),q2=8*cube+2*jj+(y===0?0:1);
      if(portNames[q]!==undefined)throw Error("duplicate port");
      ports[d]=q;mirror[q]=q2;portNames[q]=[d,lv(b),y];
     }
    }
   }
   if(used.size!==108||Object.keys(ports).length!==16||mirror.length!==16||mirror.some((j,i)=>mirror[j]!==i||j===i))throw Error("partial port roster");
   const t=graph(6,partial,rot,ports),whole=graph(22,alpha,rot).map(c=>[c.v,c.e,c.f,c.g]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
   const planar=whole.every(c=>c[3]===0);
   if(t.length!==2||t.some(c=>c.g!==0||c.ports.length!==2||c.ports.some(p=>p.length!==4)))throw Error("T planar two-port-rim structure");
   if(t.flatMap(c=>c.ports.flat()).slice().sort((a,b)=>a-b).join(",")!==Array.from({length:16},(_,i)=>i).join(","))throw Error("all ports");
   const n=a=>a.slice().sort((x,y)=>x-y).join(",");
   const swap=t.every(c=>n(c.ports[0].map(d=>mirror[d]))===n(c.ports[1])&&n(c.ports[1].map(d=>mirror[d]))===n(c.ports[0]));
   if(planar){counts.partialPlanar++;if(swap)counts.planarSwaps++;else throw Error("unexpected planar nonswap")}
   else counts.partialNonplanar++;
   let sig=JSON.stringify(whole);hist[sig]=(hist[sig]||0)+1;
   rows.push({key,fl,t,mirror,portNames,whole,planar,swap});
  }
 }
 return {counts,hist,rows};
}
return run;