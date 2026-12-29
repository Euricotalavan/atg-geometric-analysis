// R703 genuinely independent D-pants all-three-cap domain: endpoint stubs, actual cap corner h1 pairing,
// direct local octant DSU, true Y relative handle rim words, free traversal cancellation.
function dsu(n){
 const p=Array.from({length:n},(_,i)=>i);
 function root(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}
 return {root,join(a,b){p[root(a)]=root(b)}}
}
function assert(x,m){if(!x)throw Error(m)}
const mk=(v,k,s)=>6*v+2*k+s,lv=h=>h/6|0,lk=h=>h%6>>1,ls=h=>h&1;
const P=(v,i,k,s)=>18*v+6*i+2*k+s,V=x=>x/18|0,I=x=>x%18/6|0,K=x=>x%6>>1,S=x=>x&1,H=x=>mk(V(x),K(x),S(x));
const physOrder=[];
for(let v=0;v<6;v++)for(let i=0;i<3;i++){const j=(i+1)%3,k=(i+2)%3;physOrder.push(P(v,i,j,1),P(v,i,k,1),P(v,i,j,0),P(v,i,k,0))}
const prev=Array(108);
for(let z=0;z<physOrder.length;z+=4)for(let j=0;j<4;j++)prev[physOrder[z+j]]=physOrder[z+(j+3)%4];
function physical(low){
 const mate=Array(36),perm=Array(36);
 for(let [a,b] of low){
  assert(mate[a]===undefined&&mate[b]===undefined&&a!==b&&ls(a)===ls(b),"paired actual h-rays");
  mate[a]=b;mate[b]=a;
  const i=lk(a),j=lk(b),p=Array(3),q=Array(3);
  p[i]=j;p[(i+1)%3]=(j+2)%3;p[(i+2)%3]=(j+1)%3;
  p.forEach((x,k)=>q[x]=k);perm[a]=p;perm[b]=q;
 }
 assert(mate.every(x=>x!==undefined)&&mate.length===36,"exhaust h");
 const alpha=Array(108);
 for(const x of physOrder){const a=H(x),b=mate[a];alpha[x]=P(lv(b),perm[a][I(x)],lk(b),ls(b))}
 for(const x of physOrder)assert(alpha[alpha[x]]===x,"physical involution");
 const conn=dsu(18);
 for(const x of physOrder)conn.join(3*V(x)+I(x),3*V(alpha[x])+I(alpha[x]));
 if(Array.from({length:18},(_,i)=>conn.root(i)).some(x=>x!==conn.root(0)))return null;
 const seen=new Set,faces=[];
 for(const x of physOrder)if(!seen.has(x)){
  const f=[];let z=x;
  while(!seen.has(z)){seen.add(z);f.push(z);z=prev[alpha[z]]}
  assert(z===x,"face cycle");
  const d=S(f[0])+S(alpha[f[f.length-1]]);
  assert(f.every((w,j)=>S(w)+S(alpha[f[(j+f.length-1)%f.length]])===d),"selected level");
  faces.push({f,d,marked:f.length===1});
 }
 if(faces.length!==20)return null;
 return {faces,mate,perm,alpha};
}
function cellB(G,key){
 const {faces,mate,perm,alpha}=G;
 assert(faces.length===20&&faces.filter(f=>f.marked).length===6&&faces.every(f=>!f.marked||f.d===2),"six upper marks");
 const lift=[];
 for(let F=0;F<faces.length;F++){
  const {f,d,marked}=faces[F],used=new Set;
  for(let U=0;U<3;U++)if(!used.has(U)){
   let u=U,a=[];
   do{assert(!used.has(u),"lift orbit");used.add(u);
    for(const x of f){a.push([x,u]);u=perm[H(x)][u]}
   }while(u!==U);
   const deg=a.length/f.length;assert(deg===1||marked&&deg===2,"true disk cover");lift.push({F,a,deg});
  }
 }
 assert(lift.length===54,"face disk lifts");
 const append=(M,k,x)=>{if(!M.has(k))M.set(k,[]);M.get(k).push(x)};
 // For each actual lifted (or lower) face SIDE, union its corner octants; not face-side DSU.
 function bankData(upper){
  const octN=upper?144:48,D=dsu(octN),sides=[],corners=new Map,quads=new Map;
  const poly=upper?lift:faces.map((f,F)=>({F,a:f.f.map(x=>[x,0]),deg:1}));
  for(let e=0;e<poly.length;e++)for(let b=0;b<2;b++){
   const {F,a,deg}=poly[e],face=faces[F],d=face.d,t=sides.length,L=a.length,verts=[];
   for(let j=0;j<L;j++){
    const [x,u]=a[j],[w,z]=a[(j+L-1)%L],back=alpha[w];
    assert(V(x)===V(back)&&I(x)===I(back)&&K(x)!==K(back),"true corner");
    if(upper)assert(perm[H(w)][z]===u,"lift continuation");
    const mask=(b<<I(x))|(S(x)<<K(x))|(S(back)<<K(back));
    const c=upper?24*V(x)+3*mask+u:8*V(x)+mask;
    verts.push(c);append(corners,c,t);
    let h=H(x),o=mate[h],m=(b<<I(x))|(S(x)<<K(x))|((d-S(x))<<(3-I(x)-K(x))),U=u,axis=I(x);
    assert(d-S(x)===0||d-S(x)===1,"real edge quadrant");
    const canon=Math.min(h,o),dir=h===canon?1:-1;
    if(h!==canon){let mm=0;for(let k=0;k<3;k++)mm|=((m>>k)&1)<<perm[h][k];m=mm;U=perm[h][u];axis=perm[h][axis]}
    const q0=canon*8+m,q=upper?3*q0+U:q0;
    append(quads,q,{t,axis,sgn:dir*(2*b-1)});
   }
   for(let j=1;j<verts.length;j++)D.join(verts[0],verts[j]);
   sides.push({e,b,k:d+b,F,deg,v:verts[0],marked:face.marked});
  }
  assert(corners.size===octN,"all local octants");
  for(const [c,ts] of corners)assert(ts.length===3&&ts.every(t=>D.root(sides[t].v)===D.root(c)),"true octant collar");
  for(const qs of quads.values())assert(qs.length===2&&qs[0].sgn===-qs[1].sgn&&D.root(sides[qs[0].t].v)===D.root(sides[qs[1].t].v),"true paired quadrant side");
  // canonical boundary component ids by first genuine polygon-side index.
  const map=new Map,comps=[],label=[];
  for(let t=0;t<sides.length;t++){
   const a=sides[t],r=D.root(a.v);
   if(!map.has(r)){map.set(r,comps.length);comps.push({k:a.k,F:0,E:0,V:0,marks:[]})}
   const j=map.get(r),c=comps[j];label[t]=j;assert(c.k===a.k,"occupancy");c.F++;if(a.marked)c.marks.push(a.F);
  }
  for(const c of corners.keys())comps[map.get(D.root(c))].V++;
  for(const q of quads.values())comps[label[q[0].t]].E++;
  for(const c of comps)c.chi=c.V-c.E+c.F;
  return {comps,label,quads};
 }
 const low=bankData(false),up=bankData(true);
 const lower=low.comps.map(c=>[c.k,c.chi,c.marks.length]),upper=up.comps.map(c=>[c.k,c.chi,c.marks.length]);
 function roster(a,expected){const count={};for(const x of a){const k=x.join("/");count[k]=(count[k]||0)+1}return JSON.stringify(Object.entries(count).sort())===JSON.stringify(Object.entries(expected).sort())}
 assert(roster(lower,{"0/0/0":1,"1/2/0":1,"2/2/0":1,"2/2/2":3,"3/2/2":3}),"lower roster");
 assert(roster(upper,{"0/0/0":1,"1/2/0":3,"2/2/0":3,"2/2/2":6,"3/2/2":6}),"upper roster");
 const markInc=new Map,Ktree=dsu(low.comps.length);
 low.comps.forEach((c,j)=>c.marks.forEach(F=>append(markInc,F,j)));
 for(const a of markInc.values()){assert(a.length===2,"mark pair");Ktree.join(...a)}
 assert(new Set([...markInc.values()].flat().map(x=>Ktree.root(x))).size===1,"connected K graph");
 const pid=up.comps.findIndex(c=>c.k===0),newV=x=>x<pid?x:x-1,emap=Array(lift.length),edges=[];
 for(let e=0;e<lift.length;e++){
  const a=up.label[2*e],b=up.label[2*e+1];
  if(a!==pid&&b!==pid){emap[e]=edges.length+1;edges.push([newV(a),newV(b)])}
 }
 assert(edges.length===45,"internal face handles");
 const rims=[];
 for(let a=1;a<36;a+=2)if(a<mate[a])for(let u=0;u<3;u++){
  const k=lk(a),j=(k+1)%3,l=(k+2)%3;
  const masks=[1<<k,(1<<k)|(1<<j),7,(1<<k)|(1<<l)],ring=[];
  for(let r=0;r<4;r++){
   const m=masks[r],n=masks[(r+1)%4],delta=m^n,occ=up.quads.get(3*(8*a+m)+u);
   assert(occ&&occ.length===2,"four true interior quadrants");
   const q=occ.find(x=>delta===1<<x.axis);assert(q,"true toggle axis");
   const t=q.t,e=t>>1,b=t%2,s=t^1;
   assert(up.quads.get(3*(8*a+n)+u).some(x=>x.t===s),"adjacent actual corridor");
   assert(emap[e]&&edges[emap[e]-1][b]===newV(up.label[t])&&edges[emap[e]-1][1-b]===newV(up.label[s]),"internal face endpoints");
   ring.push((b===0?1:-1)*emap[e]);
  }
  for(let r=0;r<4;r++){const x=ring[r],y=ring[(r+1)%4];assert(edges[Math.abs(x)-1][x>0?1:0]===edges[Math.abs(y)-1][y>0?0:1],"true closed rim")}
  rims.push(ring);
 }
 assert(rims.length===27,"internal edge handles");
 // Free cancellation independently using incidence sets of each original rim occurrence.
 let activeE=Array(46).fill(true),activeR=Array(27).fill(true),steps=[];
 while(true){
  const count=Array(46).fill(0),owner=Array(46);
  for(let r=0;r<27;r++)if(activeR[r])for(const x of rims[r]){const e=Math.abs(x);assert(activeE[e],"no retained rim crosses deleted handle");count[e]++;owner[e]=r}
  let e=1;while(e<46&&(!activeE[e]||count[e]!==1))e++;
  if(e===46)break;
  steps.push([e,owner[e]]);activeE[e]=false;activeR[owner[e]]=false;
 }
 const final=[];for(let e=1;e<46;e++)if(activeE[e])final.push(e);
 const connect=dsu(18);for(const e of final)connect.join(...edges[e-1]);
 const vis=Array.from({length:18},(_,k)=>k).filter(k=>connect.root(k)===connect.root(0)).length;
 return [key,lower,upper,edges,rims,steps,final,vis];
}
function runB(){
 const parts=[];for(let i=0;i<=3;i++)for(let j=0;j<=3;j++)for(let k=0;k<=3;k++)if(i+j+k===3)parts.push([i,j,k]);
 const mats=[];
 for(const a of parts)for(const b of parts)for(const c of parts){
  if(a.some((x,j)=>x+b[j]+c[j]!==3))continue;
  const M=[a,b,c],D=dsu(6);for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j])D.join(i,j+3);
  if(Array.from({length:6},(_,i)=>D.root(i)).every(x=>x===D.root(0)))mats.push(M);
 }
 const counts={matrices:mats.length,rotations:0,D:0,cyclicParity:0,candidates:0,pass:0},rows=[],st={loops:0};
 for(let mi=0;mi<mats.length;mi++){
  const M=mats[mi],stubs=Array.from({length:6},()=>[]),at=[],across=[];
  let m=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=M[i][j];k>0;k--){stubs[i].push(2*m);stubs[j+3].push(2*m+1);at[2*m]=i;at[2*m+1]=j+3;across[2*m]=2*m+1;across[2*m+1]=2*m;m++}
  for(let rot=0;rot<64;rot++){
   counts.rotations++;const seen=new Set,region=[];
   for(let a=0;a<18;a++)if(!seen.has(a)){
    const rim=[];let z=a;while(!seen.has(z)){seen.add(z);rim.push(z);const b=across[z],v=at[b],k=stubs[v].indexOf(b);z=stubs[v][(k+(rot>>v&1?2:1))%3]}
    assert(z===a,"true face cycle");region.push(rim);
   }
   if(region.map(f=>f.length).sort((a,b)=>a-b).join()!=="4,4,10")continue;counts.D++;
   let ri=new Map;region.forEach((f,j)=>f.forEach((d,k)=>ri.set(d,[j,k%2])));
   const val=Array(3);let good=true;
   for(let j=0;j<3;j++)if(val[j]===undefined){val[j]=0;const queue=[j];while(queue.length){const q=queue.pop();for(const d of region[q]){const [a,p]=ri.get(d),[b,s]=ri.get(across[d]),want=val[a]^p^s^1;if(val[b]===undefined){val[b]=want;queue.push(b)}else if(val[b]!==want)good=false}}}
   if(!good)continue;counts.cyclicParity++;
   const F=region.find(x=>x.length===10),sq=region.filter(x=>x.length===4),fo=[0,1,5,6,7,1,0,2,3,4],g=[0,2,3,4],hh=[1,5,6,7];
   const frame=stubs.map((s,v)=>{let a=[...s];if(!(rot>>v&1))a.reverse();return a}),ray=d=>frame[at[d]].indexOf(d);
   const zero=[];for(let d=0;d<18;d+=2)zero.push([mk(at[d],ray(d),0),mk(at[d+1],ray(d+1),0)]);
   for(let sw=0;sw<2;sw++)for(const fd of [1,-1])for(let fp=0;fp<10;fp++)for(const gd of [1,-1])for(let gp=0;gp<4;gp++)for(const hd of [1,-1])for(let hp=0;hp<4;hp++){
    counts.candidates++;const tile=Array(18);
    for(const [rim,pattern,k,d] of [[F,fo,fp,fd],[sq[sw],g,gp,gd],[sq[1-sw],hh,hp,hd]])for(let i=0;i<rim.length;i++)tile[rim[(k+d*i+rim.length)%rim.length]]=pattern[i];
    // Direct actual h1 corner matching, independently of any M2 tile graph.
    const bands=new Map;
    for(const rim of region)for(let j=0;j<rim.length;j++){
     const side=rim[j],next=rim[(j+1)%rim.length],v=at[next];
     assert(at[across[side]]===v,"cap corner endpoint");
     const e=[tile[side],tile[next]].sort((a,b)=>a-b).join(","),k=3-ray(across[side])-ray(next);
     assert(k>=0&&k<3,"remaining positive ray");
     if(!bands.has(e))bands.set(e,[]);bands.get(e).push(mk(v,k,1));
    }
    const pos=[...bands.values()];assert(pos.length===9&&pos.every(p=>p.length===2),"nine actual bands");
    if(pos.filter(p=>lv(p[0])===lv(p[1])).length!==6)continue;st.loops++;
    const G=physical(zero.concat(pos));if(!G)continue;
    // Upper and lower genuine boundary face roster found below, not assumed by a local M2 tile filter.
    if(G.faces.filter(f=>f.marked).length!==6||G.faces.some(f=>f.marked&&f.d!==2))continue;
    const key=[mi,rot,sw,fd,fp,gd,gp,hd,hp];
    const row=cellB(G,key);rows.push(row);counts.pass++;
   }
  }
 }
 const stats={};for(const r of rows){const k=[r[5].length,r[6].length,r[7]].join("/");stats[k]=(stats[k]||0)+1}
 return {counts,st,stats,rows};
}
return runB();