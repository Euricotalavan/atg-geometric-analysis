function chronology(a,b,p,q,pol,nn){
 const {N,pos,port,ac,signed}=pol;
 const goPort=new Map([...port].map(([h,j])=>[j,h]));
 const tile=new Map([["",[]]]);
 const ad=(u,v)=>rd(u.concat(v)), key=w=>w.join();
 const ArcA=ac.map(()=>[]),Bmap=new Map,sign=new Map;
 const original=pol.trace(nn);
 for(const [fno,f] of pol.F.entries()){
   const w=pol.word(f,nn), hits=[];let from=pos.get(f.x),prefix=[];
   for(const [j,k] of w.concat(0).entries()){
     const to=k?port.get(k):pos.get(f.y), dist=x=>(x-from+N)%N,fin=dist(to);
     const L=[];
     for(const [i,c] of ac.entries()){
       const e=signed(c,from,to);if(!e)continue;
       const P=c.slice(0,2).map(dist).filter(x=>x<fin);
       ck(P.length===1&&P[0]>0,"one genuine chronological A port along B");
       const id="S"+f.x+"."+j+"."+i;
       const beg=inv(prefix),end=ad(beg,w);
       let row=beg;tile.set(key(row),row);
       for(const h of w){row=ad(row,[h]);tile.set(key(row),row);}
       ck(key(row)===key(end),"lifted B endpoint");
       const tuple={id,beg:key(beg),end:key(end),x:pos.get(f.x),y:pos.get(f.y)};
       ArcA[i].push(tuple);L.push([P[0],id,(1+c[2])*e]);
       ck(!sign.has(id),"distinct physical S crossing");sign.set(id,e);
     }
     L.sort((x,y)=>x[0]-y[0]);hits.push(...L);
     if(k){from=port.get(-k);prefix.push(k);}
   }
   ck(original[fno].x===f.x&&eq(original[fno].hits,hits.map(x=>x[2])),"old exact B chronology holds literally");
   Bmap.set(f.x,{y:f.y,i:f.i,H:hits.map(x=>x[1])});
 }
 const mod=j=>(j+N)%N,addr=(u,j)=>u+"#"+j;
 const perimeter=new Map(),startSlot=pos.get(q.A[0][0]);let u="",j=startSlot,z=0,n=0;
 do{
   const ux=tile.get(u), h=goPort.get(j),v=h?key(ad(ux,[h])):null;
   if(h&&tile.has(v)){u=v;j=mod(port.get(-h)+1);n+=1;}
   else{ck(!perimeter.has(addr(u,j)),"no repeated outer contour slot");perimeter.set(addr(u,j),z++);j=mod(j+1);}
   ck(n<=2*tile.size&&z<=N*tile.size,"finite true tile-tree perimeter");
 }while(u!==""||j!==startSlot);
 ck(n===2*(tile.size-1)&&z===N*tile.size-2*(tile.size-1),"every actual gluing side spliced once in either direction");
 const Amap=new Map();
 for(const [i,[x,y,k]] of q.A.entries()){
   const fx=perimeter.get(addr("",pos.get(x))),fy=perimeter.get(addr("",pos.get(y)));
   ck(Number.isInteger(fx)&&Number.isInteger(fy),"true A endpoints on outer boundary");
   const d=s=>(s-fx+z)%z,fi=d(fy),HH=[];
   for(const hit of ArcA[i]){
     const l=perimeter.get(addr(hit.beg,hit.x)),r=perimeter.get(addr(hit.end,hit.y));
     ck(Number.isInteger(l)&&Number.isInteger(r),"both complete true B endpoints on the outer boundary");
     const u=d(l)<fi,v=d(r)<fi;
     ck(u!==v&&(u?-1:1)===sign.get(hit.id),"lift alternation and signed contact agree with original tile");
     HH.push([d(u?l:r),hit.id]);
   }
   HH.sort((u,v)=>u[0]-v[0]);
   ck(new Set(HH.map(t=>t[0])).size===HH.length,"distinct actual lifted B boundary endpoints, no tied chronology");
   Amap.set(x,{y,i:k,H:HH.map(t=>t[1])});
 }
 const add=(id,e)=>{ck(!sign.has(id)&&Math.abs(e)===1,"distinct signed N crossing");sign.set(id,e);return id;};
 const aSigns=a.names.map((_,j)=>add("A"+j,a.signs[j]));
 const eps=p.f[2]%4===0?1:-1;
 const bSigns=b.names.map((_,j)=>add("B"+j,-p.r*eps*b.signs[j]));
 const selected=[[],[]],lifted=[];
 b.byDart.forEach((v,d)=>lifted[p.g[d]]=p.r===1?v:v.slice().reverse());
 for(let side=0;side<2;side++){
   let v=0;do{
     const d=4*v+2*side,id="C"+v;
     if(side===0)add(id,a.R[4*v]===4*v+2?1:-1);
     selected[side].push(id,...(side===0?lifted[d].map(y=>bSigns[y>>1]):a.byDart[d].map(y=>aSigns[y>>1])));
     v=a.E[d]>>2;
   }while(v!==0);
   ck(selected[side].length===3+(side===0?b.names.length:a.names.length),"literal selected rim visits each N crossing and opposite rung");
 }
 function stitch(M,idList,offset,names,i){
   const seed=[...M].find(([,f])=>f.i===i)[0], L=[];let x=seed,seen=new Set();
   do{
     const {y,i:k,H}=M.get(x),j=(y-offset)>>1;
     ck(k===i&&names[j]===i&&!seen.has(x),"real retained disc rim follows own arcs and matching old rung");
     seen.add(x);L.push(...H,idList[j]);x=offset+((y-offset)^1);
   }while(x!==seed);
   ck(seen.size===[...M.values()].filter(f=>f.i===i).length,"whole genuine retained rim");
   return L;
 }
 const A=[selected[0],1,2].map((i,k)=>k===0?i:stitch(Amap,aSigns,0,a.names,k));
 const B=[selected[1],1,2].map((i,k)=>k===0?i:stitch(Bmap,bSigns,16,b.names,k));
 const ai=new Map,bi=new Map;A.forEach((r,i)=>r.forEach(x=>{ck(!ai.has(x),"unique A contact");ai.set(x,i);}));
 B.forEach((r,i)=>r.forEach(x=>{ck(!bi.has(x),"unique B contact");bi.set(x,i);}));
 ck(ai.size===sign.size&&bi.size===sign.size&&[...sign.keys()].every(x=>ai.has(x)&&bi.has(x)),"all full actual intersections paired");
 const V=pol.evaluate(nn),M=Array.from({length:3},()=>[0,0,0]),Q=Array.from({length:3},()=>[0,0,0]);
 for(const [u,e] of sign){M[ai.get(u)][bi.get(u)]+=e;Q[ai.get(u)][bi.get(u)]++;}
 ck(M.every((r,i)=>r.every((e,j)=>e===turnUpdate(q,nn,i,j))),"all actual signed A/B intersections");
 ck([1,2].every(i=>[1,2].every(j=>Q[i][j]===V.Q[i][j])),"all four actual geometric S contact entries");
 const oldB=realBwords(pol,nn,q,b,p);
 ck(oldB.every((w,i)=>eq(w,B[i+1].map(id=>sign.get(id)*(1+ai.get(id))))),"full paired cycles recover previous B meridian words");
 const names=[...sign.keys()].sort(),vs=new Map(names.map((x,i)=>[x,i])),E=[],R=[];
 for(const [i,id] of names.entries()){
   const x=4*i,o=sign.get(id)===1?[x,x+2,x+1,x+3]:[x,x+3,x+1,x+2];
   for(let k=0;k<4;k++)R[o[k]]=o[(k+1)%4];
 }
 for(const [S,side] of [[A,0],[B,2]])for(const cycle of S){
   for(const [i,id] of cycle.entries()){
     const x=4*vs.get(id)+side,y=4*vs.get(cycle[(i+1)%cycle.length])+side+1;
     E[x]=y;E[y]=x;
   }
 }
 ck(E.length===R.length&&E.every((e,i)=>E[e]===i),"every actual directed disk arc joined with its reverse");
 const RI=[];R.forEach((x,i)=>RI[x]=i);
 function symmetry(orient,swap){
   const C=orient===1?R:RI;let n=0,c=0;
   for(let y=0;y<E.length;y++){
     if((y>>1&1)!==swap)continue;
     const f=[],g=[],todo=[[0,y]];let good=true,seen=0;
     for(let j=0;j<todo.length&&good;j++){
       const [u,v]=todo[j];
       if(f[u]===v)continue;
       if(f[u]!==undefined||g[v]!==undefined||(((u>>1)^(v>>1))&1)!==swap){good=false;break;}
       f[u]=v;g[v]=u;seen++;todo.push([E[u],E[v]],[R[u],C[v]]);
     }
     if(good){ck(seen===E.length,"connected full actual ribbon");n++;if(y!==0||orient!==1||swap!==0)c++;}
   }
   return [n,c];
 }
 const seen=new Set;let faces=0;
 for(let d=0;d<E.length;d++)if(!seen.has(d)){
   faces++;let b=d;do{ck(!seen.has(b),"full true face circuit");seen.add(b);b=R[E[b]];}while(b!==d);
 }
 return {A,B,E,R,M,Q,faces,tile:tile.size,sym:[symmetry(1,0),symmetry(-1,0),symmetry(1,1),symmetry(-1,1)]};
}



function exactFaceBand(C,side,sig){
 const {E,R}=C,D=C[side===0?"A":"B"],Q=C[side===0?"B":"A"],
       names=[...C.A.flat()].sort(),F=[],face=new Array(E.length),
       mk=d=>d>>1&1,sign=i=>R[4*i]===4*i+2?1:-1;
 ck(E.length===4*(16+sig)&&C.faces===12+sig,"actual filled genus-three ribbon before cutting into spots");
 for(let d=0;d<E.length;d++)if(face[d]==null){
   let x=d;const L=[];
   do{ck(face[x]==null,"genuine original disk face contour");face[x]=F.length;L.push(x);x=R[E[x]];}while(x!==d);
   F.push(L);
 }
 ck(F.length===C.faces,"disk face contours on actual old level");
 const H=new Map(D.flatMap((w,i)=>w.map(x=>[x,i]))),K=new Map(Q.flatMap((w,i)=>w.map(x=>[x,i])));
 const op=d=>K.get(names[d>>2]),me=d=>H.get(names[d>>2]),selected=[];
 for(let d=0;d<E.length;d++){
   ck(R[d]!=null&&E[E[d]]===d&&mk(d)===mk(E[d])&&(d&1)!==(E[d]&1),"true matched actual oriented edges");
   if(mk(d)===side)selected.push(d);
 }
 const spots=[],seen=new Set;
 for(const h of selected)if(!seen.has(h)){
   const Z=[];let s=h;
   do{ck(!seen.has(s)&&mk(s)===side&&me(s)===me(h)&&(s&1)===(h&1),"whole physical scar copy stays on its own oriented old side");
      seen.add(s);Z.push(s);s=E[s]^1;
   }while(s!==h);
   ck(Z.length===D[me(h)].length,"one complete physical scar cycle through all original contact points");
   spots.push(Z);
 }
 ck(spots.length===6&&seen.size===selected.length,"exact six actual cut disk scars");
 const spotW=new Map;
 for(const h of selected){
   const w=[],wd=h&1?-1:1;let s=h;
   do{const d=E[s];w.push((side===0?-1:1)*wd*sign(d>>2)*(1+op(d)));s=d^1;}while(s!==h);
   const k=me(h),ex=[1,2,3].map(u=>w.reduce((s,x)=>s+(x===u)-(x===-u),0));
   ck(ex.every((x,j)=>x===wd*(side===0?-C.M[k][j]:C.M[j][k])),"genuine oriented scar word signed exponents");
   spotW.set(h,w);
 }
 let tested=0;
 for(const [i,h] of selected.entries())for(const k of selected.slice(i+1)){
   if(me(h)===me(k)||face[h]!==face[k])continue;
   tested++;
   const U=spotW.get(h),V=spotW.get(k),W=U.concat(V),wit=witness(W);
   if(wit)return {yes:true,side,tested,h,k,labels:[me(h),me(k)],face:face[h],U,V,W,wit};
 }
 return {yes:false,side,tested};
}

function pairedWideGauge(C,D){
 const f=new Map;
 C.B.forEach((v,i)=>{
   ck(v.length===D.B[i].length,"all genuine B cycles have the same labelled hit addresses");
   for(const [j,u] of v.entries()){const h=D.B[i][j];ck((u[0]==="S"&&h[0]==="S")||u===h,"same true selected and old rung crossings; match exterior hits in actual B order");f.set(u,h);}
 });
 ck(f.size===C.R.length/4&&new Set(f.values()).size===f.size,"true common pairing of all crossings");
 ck(C.A.every((v,i)=>eq(v.map(u=>f.get(u)),D.A[i])),"both exact phase references have identical whole actual A chronology");
 const x=[...f.keys()].sort(), y=[...f.values()].sort(), yidx=new Map(y.map((u,i)=>[u,i])),Dart=d=>4*yidx.get(f.get(x[d>>2]))+(d&3);
 ck(C.E.every((j,i)=>D.E[Dart(i)]===Dart(j))&&C.R.every((j,i)=>D.R[Dart(i)]===Dart(j)),"same true marked directed full ribbon, not only signed words");
 ck(C.faces===D.faces&&eq(C.M.flat(),D.M.flat())&&eq(C.Q.flat(),D.Q.flat()),"exact same physical closed face and intersection data");
}
function widePhaseKey(t){return [t.aI,t.bI,t.pI,t.nn[0],t.nn[1]+t.nn[2]].join();}
function wideRimWords(C,side){
 const names=[...C.A.flat()].sort(),idx=new Map(names.map((u,i)=>[u,i])),S=side===0?"A":"B",T=side===0?"B":"A";
 const p=new Map;for(const [i,L] of C[T].entries())for(const x of L)p.set(x,i+1);
 const d=u=>{const j=4*idx.get(u);return C.R[j]===j+2?1:-1;};
 const W=C[S].map(L=>L.map(u=>(side===0?-1:1)*d(u)*p.get(u)));
 for(const [i,w] of W.entries())for(let j=0;j<3;j++){
   const ex=w.reduce((s,x)=>s+(x===1+j)-(x===-1-j),0);
   ck(ex===(side===0?-C.M[i][j]:C.M[j][i]),"exact whole marked rim sign in its own real opposite disk basis");
 }
 return W;
}

function wideRankOneGeometry(N,W,outN1){
 const report={},left={},positives={};
 for(const [tag,u] of Object.entries(outN1)){
   const [m,n]=tag.split(":"), A=N[m].p,B=W[n].p;
   const z={before:0,SA:0,SB:0,A:0,bothA:0,FaceA:0,FaceB:0,BothFace:0,tested:0,newSelected:0,newA:0,newFace:0,remain:0,hist:{},sym:{},binary:{},control:null};
   const Cleft=[],yes=[];
   for(const t of u.res){
     if(t.wit.some(Boolean))continue;
     z.before++;
     const {aI,bI,pI,nn}=t,a=A[aI].rec,b=B[bI].rec,p=isos(a,b)[pI],q=control(a,b,p),o=polygon(a,q),qa=control(a,b,p,true),oo=polygon(a,qa);
     const G=shiftW(q,qa,o,oo),C=chronology(a,b,p,q,o,nn),D=chronology(a,b,p,qa,oo,nn.map((x,i)=>x-G[i]));
     pairedWideGauge(C,D);
     ck(C.faces===12+t.n&&C.E.length===4*(16+t.n),"true marked chronology gives same physically short filled ribbon");
     const aw=wideRimWords(C,0),bw=wideRimWords(C,1);
     ck(t.W.every((w,i)=>eq(w,bw[i+1])),"old actual B chronology remains literal");
     const WA=aw.map(witness),wB=witness(bw[0]),aF=exactFaceBand(C,0,t.n),bF=exactFaceBand(C,1,t.n);
     const c=WA.slice(1).filter(Boolean).length;
     z.SA+=Number(!!WA[0]);z.SB+=Number(!!wB);z.A+=Number(c>0);z.bothA+=Number(c===2);
     z.FaceA+=Number(aF.yes);z.FaceB+=Number(bF.yes);z.BothFace+=Number(aF.yes&&bF.yes);z.tested+=aF.tested+bF.tested;
     const label=[aI,bI,pI,nn,t.n],reason=WA[0]||wB?"selected":c?"retained A":aF.yes||bF.yes?"actual face band":null;
     if(reason){
       if(reason==="selected")z.newSelected++;else if(c)z.newA++;else z.newFace++;
       const Y={label,reason,WA,wB,aF,bF};z.control??=Y;
       yes.push(Y);continue;
     }
     z.remain++;bW(z.hist,t.n);bW(z.sym,C.sym.map(x=>x[1]).join());
     Cleft.push({label,aw,bw,C});
   }
   ck(z.before===520&&z.before===z.newSelected+z.newA+z.newFace+z.remain,"all actual rank-one narrow residual phases either genuinely positive or kept");
   report[tag]=z;left[tag]=Cleft;positives[tag]=yes;
 }
 return {report,left,positives};
}

const checkedW1=wideRankOneGeometry(N,W,outW1);
const expectedW1Geometry={"012:012":{"before":520,"SA":0,"SB":0,"A":136,"bothA":0,"FaceA":320,"FaceB":360,"BothFace":240,"tested":17401,"newSelected":0,"newA":136,"newFace":340,"remain":44,"hist":{"11":4,"13":40},"sym":{"0,0,0,0":44},"binary":{}},"012:021":{"before":520,"SA":0,"SB":0,"A":136,"bothA":0,"FaceA":320,"FaceB":360,"BothFace":240,"tested":17463,"newSelected":0,"newA":136,"newFace":340,"remain":44,"hist":{"11":4,"13":40},"sym":{"0,0,0,0":44},"binary":{}},"021:012":{"before":520,"SA":0,"SB":0,"A":136,"bothA":0,"FaceA":320,"FaceB":360,"BothFace":240,"tested":18128,"newSelected":0,"newA":136,"newFace":340,"remain":44,"hist":{"11":4,"13":40},"sym":{"0,0,0,0":44},"binary":{}},"021:021":{"before":520,"SA":0,"SB":0,"A":136,"bothA":0,"FaceA":320,"FaceB":360,"BothFace":240,"tested":18111,"newSelected":0,"newA":136,"newFace":340,"remain":44,"hist":{"11":4,"13":40},"sym":{"0,0,0,0":44},"binary":{}}};
const expectedW1Labels={"012:012":[[25,25,0,[0,0,-2],13],[25,80,0,[0,1,-2],13],[25,152,1,[0,0,-2],13],[25,209,1,[1,-1,-3],13],[25,491,0,[1,-1,-4],13],[25,676,1,[1,-1,-4],13],[30,25,1,[0,-2,0],13],[30,80,1,[0,-2,1],13],[30,152,0,[0,-2,0],13],[30,209,0,[1,-3,-1],13],[30,491,1,[1,-4,-1],13],[30,676,0,[1,-4,-1],13],[69,493,0,[0,1,0],13],[69,674,1,[1,-1,-1],13],[88,493,1,[0,0,1],13],[88,674,0,[1,-1,-1],13],[110,482,0,[0,0,0],11],[110,491,0,[0,0,-1],13],[110,676,1,[0,0,-1],13],[110,678,1,[0,0,0],11],[114,482,1,[0,0,1],13],[114,489,1,[0,0,0],13],[114,490,1,[0,1,0],13],[114,491,1,[0,-1,0],13],[114,640,0,[0,0,0],13],[114,676,0,[0,-1,0],13],[114,677,0,[0,1,0],13],[114,678,0,[0,0,0],13],[122,482,1,[0,0,0],11],[122,491,1,[0,-1,0],13],[122,676,0,[0,-1,0],13],[122,678,0,[0,0,0],11],[126,482,0,[0,1,0],13],[126,489,0,[0,0,0],13],[126,490,0,[0,0,1],13],[126,491,0,[0,0,-1],13],[126,640,1,[0,0,0],13],[126,676,1,[0,0,-1],13],[126,677,1,[0,0,1],13],[126,678,1,[0,0,0],13],[143,80,0,[0,0,-2],13],[143,152,1,[0,0,-2],13],[152,80,1,[0,-2,0],13],[152,152,0,[0,-2,0],13]],"012:021":[[25,133,1,[0,1,-3],13],[25,243,1,[0,0,-2],13],[25,648,1,[0,1,-2],13],[25,712,0,[1,-1,-4],13],[25,794,0,[1,-1,-3],13],[25,899,0,[1,-1,-3],13],[30,133,0,[0,-3,1],13],[30,243,0,[0,-2,0],13],[30,648,0,[0,-2,1],13],[30,712,1,[1,-4,-1],13],[30,794,1,[1,-3,-1],13],[30,899,1,[1,-3,-1],13],[69,147,1,[0,0,0],13],[69,700,0,[0,0,-1],13],[88,147,0,[0,0,0],13],[88,700,1,[0,-1,0],13],[110,133,1,[0,0,-1],13],[110,141,1,[0,1,0],11],[110,702,0,[0,0,0],11],[110,712,0,[1,-1,-2],13],[114,132,0,[0,1,1],13],[114,133,0,[0,-1,1],13],[114,141,0,[0,0,1],13],[114,169,0,[0,0,0],13],[114,702,1,[0,0,0],13],[114,712,1,[1,-1,-1],13],[114,713,1,[1,1,-1],13],[114,716,1,[0,0,0],13],[122,133,0,[0,-1,0],13],[122,141,0,[0,0,1],11],[122,702,1,[0,0,0],11],[122,712,1,[1,-2,-1],13],[126,132,1,[0,1,1],13],[126,133,1,[0,1,-1],13],[126,141,1,[0,1,0],13],[126,169,1,[0,0,0],13],[126,702,0,[0,0,0],13],[126,712,0,[1,-1,-1],13],[126,713,0,[1,-1,1],13],[126,716,0,[0,0,0],13],[143,648,1,[0,1,-2],13],[143,794,0,[0,0,-2],13],[152,648,0,[0,-2,1],13],[152,794,1,[0,-2,0],13]],"021:012":[[20,80,1,[0,2,-1],13],[20,152,0,[0,2,1],13],[33,482,0,[0,-1,0],13],[33,489,0,[0,0,0],13],[33,490,0,[0,0,-1],13],[33,491,0,[0,0,1],13],[33,640,1,[0,0,0],13],[33,676,1,[0,0,1],13],[33,677,1,[0,0,-1],13],[33,678,1,[0,0,0],13],[37,482,1,[0,0,0],11],[37,491,1,[0,1,0],13],[37,676,0,[0,1,0],13],[37,678,0,[0,0,0],11],[67,80,0,[0,-1,2],13],[67,152,1,[0,1,2],13],[97,493,1,[0,1,-1],13],[97,674,0,[0,1,0],13],[106,482,1,[0,0,-1],13],[106,489,1,[0,0,0],13],[106,490,1,[0,-1,0],13],[106,491,1,[0,1,0],13],[106,640,0,[0,0,0],13],[106,676,0,[0,1,0],13],[106,677,0,[0,-1,0],13],[106,678,0,[0,0,0],13],[110,482,0,[0,0,0],11],[110,491,0,[0,0,1],13],[110,676,1,[0,0,1],13],[110,678,1,[0,0,0],11],[120,493,0,[0,-1,1],13],[120,674,1,[0,0,1],13],[135,25,1,[0,2,0],13],[135,80,1,[0,2,-1],13],[135,152,0,[0,2,0],13],[135,209,0,[-1,3,1],13],[135,491,1,[-1,4,1],13],[135,676,0,[-1,4,1],13],[140,25,0,[0,0,2],13],[140,80,0,[0,-1,2],13],[140,152,1,[0,0,2],13],[140,209,1,[-1,1,3],13],[140,491,0,[-1,1,4],13],[140,676,1,[-1,1,4],13]],"021:021":[[20,648,0,[0,2,0],13],[20,794,1,[0,2,0],13],[33,132,1,[0,-1,-1],13],[33,133,1,[0,-1,1],13],[33,141,1,[0,-1,0],13],[33,169,1,[0,0,0],13],[33,702,0,[0,0,0],13],[33,712,0,[-1,1,1],13],[33,713,0,[-1,1,-1],13],[33,716,0,[0,0,0],13],[37,133,0,[0,1,0],13],[37,141,0,[0,0,-1],11],[37,702,1,[0,0,0],11],[37,712,1,[-1,2,1],13],[67,648,1,[0,0,2],13],[67,794,0,[0,0,2],13],[97,147,0,[0,1,0],13],[97,700,1,[0,0,0],13],[106,132,0,[0,-1,-1],13],[106,133,0,[0,1,-1],13],[106,141,0,[0,0,-1],13],[106,169,0,[0,0,0],13],[106,702,1,[0,0,0],13],[106,712,1,[-1,1,1],13],[106,713,1,[-1,-1,1],13],[106,716,1,[0,0,0],13],[110,133,1,[0,0,1],13],[110,141,1,[0,-1,0],11],[110,702,0,[0,0,0],11],[110,712,0,[-1,1,2],13],[120,147,1,[0,0,1],13],[120,700,0,[0,0,0],13],[135,133,0,[0,3,-1],13],[135,243,0,[0,2,0],13],[135,648,0,[0,2,-1],13],[135,712,1,[-1,4,1],13],[135,794,1,[-1,3,1],13],[135,899,1,[-1,3,1],13],[140,133,1,[0,-1,3],13],[140,243,1,[0,0,2],13],[140,648,1,[0,-1,2],13],[140,712,0,[-1,1,4],13],[140,794,0,[-1,1,3],13],[140,899,0,[-1,1,3],13]]};
for(const [tag,z] of Object.entries(checkedW1.report)){
 ck(Object.entries(expectedW1Geometry[tag]).every(([k,x])=>equalW1(z[k],x)),"same exact actual opposite A/face and full ribbon symmetry histograms");
 ck(equalW1(checkedW1.left[tag].map(q=>q.label),expectedW1Labels[tag]),"all actual wide rank-one remaining marked old pairs, ribbon maps and phases");
}
return checkedW1;