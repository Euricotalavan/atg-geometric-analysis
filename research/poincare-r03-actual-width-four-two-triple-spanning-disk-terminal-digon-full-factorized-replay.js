// R648 necessary labeled source-disk ribbon skeleton and factorized all nesting placements, t_Delta=2,w=4, positive majority signs. No realizability assertion.
// Labels visits (triple, unordered pair): 0=A01,1=A02,2=A12,3=B01,4=B02,5=B12.
// Mark0 negative, 1,2,3 positive. Preserved interval starts0 ends p.
// Exchanged interval starts min remaining mark, ends max. Closed components parameter direction fixed positive cross.
// Each arrangement is a labeled ordered enumeration (closed components have chosen start and order, intentionally repeated).
const pairs=[[0,1],[0,2],[1,2]];
const perm=[];function gen(a,used){if(a.length===6){perm.push(a.slice());return;}for(let i=0;i<6;i++)if(!(used>>i&1)) {a.push(i);gen(a,used|1<<i);a.pop();}}gen([],0)
function compositions(n){if(!n)return [[]];let z=[];for(let d=2;d<=n;d+=2)for(let t of compositions(n-d))z.push([d,...t]);return z}
function signCross(a,b){if(a===b)throw Error();const k=3-a-b;return [k, ((a+1)%3===b)?1:-1]}
function det(a,b,c){if(a===b||b===c||a===c)return 0;return (a+1)%3===b?1:-1}
function makeCfg(seq,lP,lE,cl,p,mask,dMask){
  let arcs=[],vinfo=Array.from({length:6},()=>[]),ends=Array(8).fill(-1),rots=Array(14),traces=[];
  let dartsV=[];
  function edge(v,w){let d=dartsV.length;dartsV.push(v,w);return [d,d+1]}
  let rem=[1,2,3].filter(x=>x!==p),start=0;
  let lens=[lP,lE,...cl];
  for(let ci=0;ci<lens.length;ci++){
    let l=lens[ci],list=seq.slice(start,start+l);start+=l;
    for(let role=0;role<2;role++){
      let vs=[],ids=[];
      if(ci<2)vs.push(ci===0?(role===0?6:10):(role===0?6+rem[0]:10+rem[0]));
      for(let q of list){let a=pairs[q%3][0],b=pairs[q%3][1];if(mask>>q&1)[a,b]=[b,a];vs.push((q/3|0)*3+(role===0?a:b));ids.push([q,a,b]);}
      if(ci<2)vs.push(ci===0?(role===0?6+p:10+p):(role===0?10+rem[1]:6+rem[1]));
      let closed=ci>=2,ins=[],outs=[];
      for(let i=0;i<vs.length-(closed?0:1);i++){let j=(i+1)%vs.length,[d,e]=edge(vs[i],vs[j]);outs[i]=d;ins[j]=e;}
      let s=ci===0?-1:1;
      for(let i=0;i<l;i++){let off=i+(closed?0:1),[q,a,b]=ids[i];let [dir,sgn]=signCross(a,b);vinfo[vs[off]].push([outs[off],ins[off],dir,sgn*s,q,ci,role]);}
      if(!closed){ends[vs[0]-6]=outs[0];ends[vs[vs.length-1]-6]=ins[vs.length-1];}
      traces.push({ci,role,closed,vs,ds:outs});
    }
  }
  let boundaryOut=[],boundaryIn=[];
  for(let i=0;i<4;i++){let [d,e]=edge(6+i,6+(i+1)%4);boundaryOut[i]=d;boundaryIn[(i+1)%4]=e}
  for(let i=0;i<4;i++){rots[6+i]=[boundaryOut[i],ends[i],boundaryIn[i]];rots[10+i]=[ends[4+i]]}
  for(let v=0;v<6;v++){let z=vinfo[v];if(z.length!==2)throw Error('incidence');let [x,y]=z,[ox,ix,dx,sx]=x,[oy,iy,dy,sy]=y;let dr=det(dx,dy,v%3)*sx*sy*((dMask>>(v/3|0)&1)?-1:1);if(!dr)throw Error('rotation');rots[v]=dr>0?[ox,oy,ix,iy]:[ox,iy,ix,oy]}
  let next=Array(dartsV.length),parent=Array.from({length:14},(_,i)=>i);
  function find(i){while(parent[i]!==i){i=parent[i]}return i}
  for(let i=0;i<14;i++){let r=rots[i];for(let j=0;j<r.length;j++)next[r[j]]=r[(j+1)%r.length]}
  for(let i=0;i<dartsV.length;i+=2){let x=find(dartsV[i]),y=find(dartsV[i+1]);parent[x]=y}
  let chi=Array(14).fill(0);
  for(let v=0;v<14;v++)chi[find(v)]++;
  for(let i=0;i<dartsV.length;i+=2)chi[find(dartsV[i])]--;
  let seen=Array(dartsV.length).fill(false),faces=[];
  for(let d=0;d<dartsV.length;d++)if(!seen[d]){let j=d,cy=[];do{seen[j]=true;cy.push(j);j=next[j^1]}while(j!==d);chi[find(dartsV[d])]++;faces.push(cy)}
  let ncomp=0;
  for(let v=0;v<14;v++)if(find(v)===v){ncomp++;if(chi[v]!==2)return null;}
  // With positive vertex rotation the face walk next(reverse(d)) traverses the exterior face of + oriented R cycle.
  let of=faces.find(f=>f.includes(boundaryOut[0]));if(of.length!==4||boundaryOut.some(d=>!of.includes(d)))throw Error('R exterior rotation');
  let pSimple=(new Set(traces[0].vs)).size===traces[0].vs.length;
  let simpleClosed=traces.filter(t=>t.closed).every(t=>new Set(t.vs).size===t.vs.length);
  let recurs=traces.filter(t=>new Set(t.vs).size<t.vs.length).length;
  return {ncomp,pSimple,simpleClosed,recurs,rots,dartsV,traces,faces,of,vinfo,boundaryOut,ends};
}

// R648 — exact necessary disconnected ribbon placement, after actual target-alternation restriction.
function eps(q,mask,ds,s){
  let [a,b]=pairs[q%3];if(mask>>q&1)[a,b]=[b,a];
  return s*det(a,b,3-a-b)*((ds>>(q/3|0)&1)?-1:1)
}
function alternating(seq,lens){
  let at=0;for(let i=0;i<lens.length;i++){
    let l=lens[i];for(let k=1;k<l;k++)if((seq[at+k-1]/3|0)===(seq[at+k]/3|0))return false;
    if(i>=2&&l&&((seq[at]/3|0)===(seq[at+l-1]/3|0)))return false;
    at+=l;
  }return true
}
function setup(z,seq,lP,lE,cl,p,mask,ds){
  const {faces,dartsV,of,traces,boundaryOut,rots}=z;
  let par=Array.from({length:14},(_,i)=>i);
  function find(i){while(par[i]!==i)i=par[i];return i}
  for(let d=0;d<dartsV.length;d+=2)par[find(dartsV[d])]=find(dartsV[d+1]);
  let roots=[find(6)];
  for(let v=0;v<14;v++)if(!roots.includes(find(v)))roots.push(find(v));
  let vc=par.map((_,i)=>roots.indexOf(find(i))),N=roots.length;
  let cf=Array.from({length:N},()=>[]),fc=[],fo=[];
  for(let i=0;i<faces.length;i++){let c=vc[dartsV[faces[i][0]]];fc[i]=c;cf[c].push(i);for(let d of faces[i])fo[d]=i}
  let fOut=faces.indexOf(of);
  if(N!==z.ncomp||fc[fOut]!==0)throw Error('component');
  let vFace=rots.map(r=>fo[r[0]]),ep=[],at=0;
  for(let l of [lP,lE,...cl]){
    let es=[];for(let k=0;k<l;k++,at++)es.push(eps(seq[at],mask,ds,ep.length===0?-1:1));ep.push(es)
  }
  let cons=[];
  function makeWalk(darts,c,type,want,tag){
    if(darts.some(d=>vc[dartsV[d]]!==c))throw Error('walk noncomponent');
    let weight=Object.create(null);
    for(let d of darts){let e=d&~1;weight[e]=(weight[e]||0)+(d%2?-1:1);}
    // The actual directed walks are closed graph one-cycles. Check signed vertex boundary.
    let boundary=Array(14).fill(0);
    for(let d of darts){boundary[dartsV[d]]--;boundary[dartsV[d^1]]++}
    if(boundary.some(x=>x!==0))throw Error('nonclosed actual walk');
    // Integrate potential: left face minus right face = coefficient in even-dart direction.
    let pot=Object.create(null),adj=Object.create(null);for(let f of cf[c])adj[f]=[];
    for(let d=0;d<dartsV.length;d+=2)if(vc[dartsV[d]]===c){
      let right=fo[d],left=fo[d+1],w=weight[d]||0;
      adj[right].push([left,w]);adj[left].push([right,-w]);
    }
    let q=[cf[c][0]];pot[q[0]]=0;
    for(let i=0;i<q.length;i++){let f=q[i];for(let [g,d] of adj[f]){let x=pot[f]+d;if(pot[g]===undefined){pot[g]=x;q.push(g)}else if(pot[g]!==x)throw Error('nonintegrable planar cycle')}}
    if(q.length!==cf[c].length)throw Error('disconnected dual');
    cons.push({c,type,want,tag,pot});
  }
  for(let tr of traces){
    let vs=tr.vs,L=vs.length,c=vc[vs[0]];
    // Every actual same-role recurrence, simple or not: winding in actual punctured disk.
    for(let i=0;i<L;i++)for(let d=1;d<(tr.closed?L:L-i);d++){
      let j=(i+d)%L;if(vs[i]!==vs[j])continue;
      let darts=Array.from({length:d},(_,q)=>tr.ds[(i+q)%L]);
      let sum=0;for(let k=1;k<d;k++){let ei=(i+k)%L-(tr.closed?0:1);if(ei<0||ei>=ep[tr.ci].length)throw Error('endpoint in recurrence');sum+=ep[tr.ci][ei]}
      if(sum%2===0)throw Error('alternation recurrence parity');
      makeWalk(darts,c,'repeat',sum,[tr.ci,tr.role,i,d]);
    }
    if(tr.closed)makeWalk(tr.ds,c,'closed',ep[tr.ci].reduce((a,b)=>a+b,0),[tr.ci,tr.role]);
  }
  if(z.pSimple){let ds=traces[0].ds.slice();for(let i=p;i<4;i++)ds.push(boundaryOut[i]);makeWalk(ds,0,'preserved',ep[0].reduce((a,b)=>a+b,0)+3-p,[p])}
  return {N,vc,cf,fc,fOut,vFace,ep,cons}
}
// Exact factorization of planar nesting placements into local child-face choices for each fixed rooted tree.
// Exact local empty-face quotient on a planar graph component, for actual closed point tracks.
function nullSetup(z,st){
  const {vc,cf,fc,vFace}=st,{faces,dartsV,traces}=z;
  const fo=[];for(let f=0;f<faces.length;f++)for(let d of faces[f])fo[d]=f;
  let data=[];
  for(let c=0;c<st.N;c++){
    let uf=Array.from({length:14},(_,i)=>i);
    function find(i){while(uf[i]!==i)i=uf[i];return i}
    let net=new Set();
    for(let d=0;d<dartsV.length;d+=2)if(vc[dartsV[d]]===c){
      let a=find(dartsV[d]),b=find(dartsV[d+1]);
      if(a===b)net.add(d);else uf[a]=b;
    }
    function word(ds){return ds.filter(d=>net.has(d&~1)).map(d=>(d%2?-1:1)*((d>>1)+1))}
    let rel=Object.create(null),adj=Object.create(null);
    for(let f of cf[c]){rel[f]=word(faces[f]);adj[f]=[];}
    for(let d of net){let a=fo[d],b=fo[d+1],g=(d>>1)+1;if(a===b)throw Error('dual self edge');adj[a].push([b,g]);adj[b].push([a,g])}
    if(net.size!==cf[c].length-1)throw Error('dual edge count')
    let tracks=[];
    for(let ti=4;ti<traces.length;ti++)if(vc[traces[ti].vs[0]]===c){if(!traces[ti].closed)throw Error('track index');tracks.push([ti-4,word(traces[ti].ds)])}
    let cache=new Map();
    function status(outer,occupied){
      if(!tracks.length)return 0;
      let key=outer+'|'+cf[c].filter(f=>occupied.has(f)).join(',');
      if(cache.has(key))return cache.get(key);
      let q=[outer],childFor=new Map(),up=new Map([[outer,-1]]);
      for(let i=0;i<q.length;i++)for(let [g,e] of adj[q[i]])if(!up.has(g)){up.set(g,q[i]);childFor.set(e,g);q.push(g)}
      if(q.length!==cf[c].length||childFor.size!==net.size)throw Error('dual not tree');
      function inv(w){return w.slice().reverse().map(x=>-x)}
      function append(r,w){for(let x of w)if(r.length&&r[r.length-1]===-x)r.pop();else r.push(x)}
      let memo=new Map();
      function gen(g){
        if(memo.has(g))return memo.get(g);
        let f=childFor.get(g);if(f===undefined)throw Error('bad generator');
        let r=[];
        if(occupied.has(f))r=[g];
        else{
          let rw=rel[f],ix=rw.findIndex(x=>Math.abs(x)===g);
          if(ix<0||rw.filter(x=>Math.abs(x)===g).length!==1)throw Error('bad parent occurrence');
          let u=rw.slice(0,ix),v=rw.slice(ix+1);
          let expr=rw[ix]>0?[...inv(u),...inv(v)]:[...v,...u];
          for(let x of expr){
            let child=childFor.get(Math.abs(x));if(up.get(child)!==f)throw Error('nonchild relation');
            let a=gen(Math.abs(x));append(r,x>0?a:inv(a));
          }
        }
        memo.set(g,r);return r
      }
      let mask=0;
      for(let [ti,w] of tracks){let r=[];for(let x of w){let a=gen(Math.abs(x));append(r,x>0?a:inv(a))}if(!r.length)mask|=1<<ti}
      cache.set(key,mask);return mask
    }
    data.push({status,trackBits:tracks.reduce((s,t)=>s|1<<t[0],0)});
  }
  return data
}


/* Forced ordinary sheet transport on each actual component's face boundary
 * after singleton cuff insertion, as in the physical connected proof. */
function ordinaryFaceSigns(z){
 const I=[0,1,2],S=[1,0,2],dv=z.dartsV,trans=Array(dv.length).fill(null);
 const lab=v=>v<6?v%3:v<10?0:2;
 const comp=(a,b)=>a.map(x=>b[x]);
 function inv(a){let r=[];for(let i=0;i<3;i++)r[a[i]]=i;return r}
 function set(d,q){
   if(trans[d]!==null||trans[d^1]!==null||new Set(q).size!==3)throw Error("bad dart permutation");
   trans[d]=q;trans[d^1]=inv(q)
 }
 for(let ci=0;ci<z.traces.length/2;ci++){
   let a=z.traces[2*ci],b=z.traces[2*ci+1];
   for(let i=0;i<a.ds.length;i++){
     let rr=Array(3).fill(-1),es=[a.ds[i],b.ds[i]];
     for(let d of es){let u=lab(dv[d]),v=lab(dv[d^1]);if(rr[u]>=0)throw Error("same physical source label");rr[u]=v}
     let u=rr.indexOf(-1);if(u<0||new Set(rr.filter(x=>x>=0)).size!==2)throw Error("different source end labels");
     rr[u]=I.find(x=>!rr.includes(x));for(let d of es)set(d,rr)
   }
 }
 for(let d of z.boundaryOut)set(d,I);
 if(trans.some((q,d)=>q===null||q[lab(dv[d])]!==lab(dv[d^1])))throw Error("unassigned or wrong physical transport");
 return z.faces.map(f=>{
   let q=I;for(let d of f){
     q=comp(q,trans[d]);
     // Old dangling singleton leaf turn becomes predecessor -> backward real cuff
     // (meridian transposition S) -> original outgoing track after cuff insertion.
     if(dv[d^1]>=10)q=comp(q,S)
   }
   let start=lab(dv[f[0]]);if(q[start]!==start)throw Error("old physical face loop must fix actual starting sheet");
   let parity=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(q[i]>q[j])parity^=1;
   return parity
 })
}

// The face test concerns the displayed physical graph, not an abstract lower graph.
function terminalDigons(z,st){
 const ret=Array.from({length:st.N},()=>[]),pairEdge=[];
 for(let k=0;k<z.traces.length;k+=2){
   let a=z.traces[k],b=z.traces[k+1];if(a.ds.length!==b.ds.length)throw Error('paired length');
   for(let j=0;j<a.ds.length;j++){pairEdge[a.ds[j]>>1]=pairEdge[b.ds[j]>>1]=k+':'+j;}
 }
 for(let i=0;i<z.faces.length;i++){
   let f=z.faces[i];if(f.length!==2||(f[0]>>1)===(f[1]>>1))continue;
   let [a,b]=f.map(d=>z.dartsV[d]);if(a>=6||b>=6||a===b||Math.floor(a/3)===Math.floor(b/3))continue;
   if(z.dartsV[f[0]^1]!==b||z.dartsV[f[1]^1]!==a)throw Error('physical cyclic face');
   let [u,v]=f.map(d=>pairEdge[d>>1]);
   if(u===undefined||v===undefined||u===v)throw Error('not genuine distinct normalized segments');
   let c=st.fc[i];if([0,1,2,3].some(j=>st.vc[10+j]===c&&st.vFace[10+j]===i))throw Error('singleton in actual digon face');
   if(z.of===f)throw Error('outer cuff digon');
   ret[c].push(i)
 }
 return ret;
}
function placements(z,st,p,lP,detail){
  const {N,vc,cf,fOut,vFace,cons}=st;
  let parent=Array(N).fill(-1),counts={placements:0,basePass:0,shortPass:0,nullBase:0,nullShort:0,fail:{},shortFail:0,monoBase:0,monoShort:0,monoNullBase:0,monoNullShort:0,digonMonoNullShort:0},passing=[]; const nd=nullSetup(z,st),monos=ordinaryFaceSigns(z),digons=terminalDigons(z,st);
  const ownJ=Array(N).fill(0),ownT=Array(N).fill(0),byC=Array.from({length:N},()=>[]);
  for(let j=0;j<4;j++)ownJ[vc[10+j]]|=1<<j;
  for(let v=0;v<6;v++)ownT[vc[v]]|=1<<v;
  for(let con of cons)byC[con.c].push(con);
  function pop(x){let n=0;while(x){x&=x-1;n++}return n}
  function reachable(){
    for(let i=1;i<N;i++){let at=i,seen=new Set();while(at!==0){if(seen.has(at)||at<0)return false;seen.add(at);at=parent[at]}}return true
  }
  function runTree(){
    let children=Array.from({length:N},()=>[]);
    for(let i=1;i<N;i++)children[parent[i]].push(i);
    let subJ=ownJ.slice(),subT=ownT.slice();
    function desc(i){for(let j of children[i]){desc(j);subJ[i]|=subJ[j];subT[i]|=subT[j]}}desc(0);
    if(subJ[0]!==15||subT[0]!==63)throw Error('tree masks');
    let local=[],ntotal=1,nbase=1,nshort=1,dpB=new Map([[0,1]]),dpS=new Map([[0,1]]),dpMB=new Map([[0,1]]),dpMS=new Map([[0,1]]),dpD=new Map([[0,1]]),nMB=1,nMS=1,nD=1;
    for(let c=0;c<N;c++){
      let ch=children[c],assign=Array(ch.length).fill(-1),t=0,b=0,s=0,mb=0,ms=0,ds=0,groups=new Map();
      function test(outer){
        let oi=t++;let shortOK=true;
        for(let con of byC[c]){
          let ob=con.pot[outer],wind=0,n=0,nt=0;
          function add(index,jm,tm){
            if(con.type==='preserved'&&index!==0&&index!==1)throw Error('simple positive cap has nonunit index');
            wind+=index*(pop(jm)-2*(jm&1));
            if(con.type==='preserved'&&index===1){n+=pop(jm);nt+=pop(tm);}
          }
          for(let j=0;j<4;j++)if(ownJ[c]>>j&1)add(con.pot[vFace[10+j]]-ob,1<<j,0);
          if(con.type==='preserved'&&lP===0)for(let k=0;k<6;k++)if(ownT[c]>>k&1)add(con.pot[vFace[k]]-ob,0,1<<k);
          for(let i=0;i<ch.length;i++)add(con.pot[assign[i]]-ob,subJ[ch[i]],subT[ch[i]]);
          if(con.type==='repeat'&&wind!==con.want)return;
          if(con.type==='closed'&&wind!==con.want)return;
          if(con.type==='preserved'){
            if(n!==2||wind!==con.want)return;
            if(lP===0){
              if(p!==1&&p!==3)throw Error('clean parity');
              let shortTrip=p===3?nt:6-nt;if(!shortTrip)shortOK=false;
            }
          }
        }
        b++;if(shortOK)s++;
        let expected=new Map(cf[c].map(f=>[f,0]));
        // The chosen exterior boundary encloses this whole child subtree on
        // its other side. Each bounded old face has just the descendant
        // punctures of its actual directly assigned child subtrees.
        expected.set(outer,pop(subJ[c])&1);
        for(let i=0;i<ch.length;i++)expected.set(assign[i],expected.get(assign[i])^(pop(subJ[ch[i]])&1));
        let monoOK=cf[c].every(f=>monos[f]===expected.get(f));let digonOK=!digons[c].some(f=>f!==outer&&!assign.includes(f));if(monoOK&&shortOK&&digonOK)ds++;
        if(monoOK){mb++;if(shortOK)ms++}
        let occ=new Set();for(let j=0;j<4;j++)if(ownJ[c]>>j&1)occ.add(vFace[10+j]);for(let i=0;i<ch.length;i++)if(subJ[ch[i]])occ.add(assign[i]);
        let sig=nd[c].status(outer,occ),g=groups.get(sig);if(!g){g={sig,b:0,s:0,bm:0n,sm:0n,mb:0,ms:0,mbm:0n,msm:0n,d:0,dm:0n};groups.set(sig,g)}g.b++;if(shortOK)g.s++;if(monoOK){g.mb++;if(shortOK){g.ms++;if(digonOK)g.d++}}if(detail){g.bm|=1n<<BigInt(oi);if(shortOK)g.sm|=1n<<BigInt(oi);if(monoOK){g.mbm|=1n<<BigInt(oi);if(shortOK){g.msm|=1n<<BigInt(oi);if(digonOK)g.dm|=1n<<BigInt(oi)}}}
      }
      function assignWhere(outer,i){if(i===ch.length){test(outer);return}for(let f of cf[c])if(f!==outer){assign[i]=f;assignWhere(outer,i+1)}}
      for(let out of (c===0?[fOut]:cf[c]))assignWhere(out,0);
      if(!t)throw Error('empty local placements');
      ntotal*=t;nbase*=b;nshort*=s;nMB*=mb;nMS*=ms;nD*=ds;
      let nb=new Map(),ns=new Map(),nmb=new Map(),nms=new Map(),ndg=new Map();for(let g of groups.values()){for(let [x,v] of dpB){if(x&nd[c].trackBits)throw Error('nonlocal signature');let k=x|g.sig;nb.set(k,(nb.get(k)||0)+v*g.b)}for(let [x,v] of dpS){let k=x|g.sig;ns.set(k,(ns.get(k)||0)+v*g.s)}for(let [x,v] of dpMB){let k=x|g.sig;nmb.set(k,(nmb.get(k)||0)+v*g.mb)}for(let [x,v] of dpMS){let k=x|g.sig;nms.set(k,(nms.get(k)||0)+v*g.ms)}for(let [x,v] of dpD){let k=x|g.sig;ndg.set(k,(ndg.get(k)||0)+v*g.d)}}dpB=nb;dpS=ns;dpMB=nmb;dpMS=nms;dpD=ndg;
      if(detail)local.push({t,b,s,mb,ms,ds,digons:digons[c],groups:[...groups.values()].map(g=>[g.sig,g.b,g.s,g.bm.toString(16),g.sm.toString(16),g.mb,g.ms,g.mbm.toString(16),g.msm.toString(16),g.d,g.dm.toString(16)])});
    }
    counts.placements+=ntotal;counts.basePass+=nbase;counts.shortPass+=nshort;counts.shortFail+=nbase-nshort;counts.monoBase+=nMB;counts.monoShort+=nMS;
    function compat(x){for(let i=0;i<z.traces.length-4;i+=2)if((x>>i&1)!==(x>>(i+1)&1))return false;return true}
    let nb=0,ns=0,nmb=0,nms=0,ndg=0;for(let [k,v] of dpD)if(compat(k))ndg+=v;for(let [k,v] of dpMB)if(compat(k))nmb+=v;for(let [k,v] of dpMS)if(compat(k))nms+=v;for(let [k,v] of dpB)if(compat(k))nb+=v;for(let [k,v] of dpS)if(compat(k))ns+=v;
    if([...dpB.values()].reduce((a,b)=>a+b,0)!==nbase||[...dpS.values()].reduce((a,b)=>a+b,0)!==nshort)throw Error('signature product');
    if([...dpMB.values()].reduce((a,b)=>a+b,0)!==nMB||[...dpMS.values()].reduce((a,b)=>a+b,0)!==nMS)throw Error('mono signature product');counts.nullBase+=nb;counts.nullShort+=ns;counts.monoNullBase+=nmb;counts.monoNullShort+=nms;counts.digonMonoNullShort+=ndg;if([...dpD.values()].reduce((a,b)=>a+b,0)!==nD||ndg>nms)throw Error('digon signature product');
    if(detail&&nbase)passing.push({parent:parent.slice(),total:ntotal,base:nbase,short:nshort,nullBase:nb,nullShort:ns,monoBase:nMB,monoShort:nMS,monoNullBase:nmb,monoNullShort:nms,digonMonoNullShort:ndg,local});
  }
  function assignParent(i){
    if(i===N){if(reachable())runTree();return}
    for(let j=0;j<N;j++)if(j!==i&&cf[j].length>=2){parent[i]=j;assignParent(i+1);}
  }
  assignParent(1);
  counts.fail.base=counts.placements-counts.basePass;counts.fail.null=counts.basePass-counts.nullBase;
  return {counts,passing}
}
// Execute all strata when ONLY=null, or one declared key. DETAIL controls full placement records.
let all={total:0,alternating:0,planar:0,placements:0,basePass:0,shortPass:0,baseSkeletons:0,shortSkeletons:0,nullBase:0,nullShort:0,nullBaseSkeletons:0,nullShortSkeletons:0,monoBase:0,monoShort:0,monoNullBase:0,monoNullShort:0,monoNullShortSkeletons:0,digonMonoNullShort:0,digonMonoNullShortSkeletons:0,fail:{},shortFail:0},summaries=[];
for(let p of [1,2,3]){
  for(let lP=0;lP<=6;lP++)for(let lE=0;lE<=6-lP;lE++){
    let parity=p===2?1:0;if((lP&1)!==parity||(lE&1)!==parity)continue;
    for(let cl of compositions(6-lP-lE)){
      let key=[p,lP,lE,cl.join('+')].join('/');if(ONLY!==null&&ONLY!==key)continue;
      let count={total:0,alternating:0,planar:0,placements:0,basePass:0,shortPass:0,baseSkeletons:0,shortSkeletons:0,nullBase:0,nullShort:0,nullBaseSkeletons:0,nullShortSkeletons:0,monoBase:0,monoShort:0,monoNullBase:0,monoNullShort:0,monoNullShortSkeletons:0,digonMonoNullShort:0,digonMonoNullShortSkeletons:0,fail:{},shortFail:0,byComponents:{}},records=[];
      for(let seq of perm){
        if(seq[0]!==0)continue;let qB=seq.find(q=>q>=3);if(qB!==3)continue;
        let alt=alternating(seq,[lP,lE,...cl]);
        for(let mask=0;mask<64;mask++){
          if((mask&1)||(mask>>3&1))continue;
          for(let ds=0;ds<4;ds++){
            count.total++;if(!alt)continue;
            count.alternating++;
            let z=makeCfg(seq,lP,lE,cl,p,mask,ds);if(!z)continue;
            count.planar++;count.byComponents[z.ncomp]=(count.byComponents[z.ncomp]||0)+1;
            let st=setup(z,seq,lP,lE,cl,p,mask,ds),q=placements(z,st,p,lP,DETAIL);
            for(let k of ['placements','basePass','shortPass','nullBase','nullShort','shortFail','monoBase','monoShort','monoNullBase','monoNullShort','digonMonoNullShort'])count[k]+=q.counts[k];
            for(let k of Object.keys(q.counts.fail))count.fail[k]=(count.fail[k]||0)+q.counts.fail[k];
            if(q.counts.basePass)count.baseSkeletons++;
            if(q.counts.monoNullShort)count.monoNullShortSkeletons++;if(q.counts.digonMonoNullShort)count.digonMonoNullShortSkeletons++;if(q.counts.shortPass)count.shortSkeletons++;if(q.counts.nullBase)count.nullBaseSkeletons++;if(q.counts.nullShort)count.nullShortSkeletons++;
            if(DETAIL&&q.passing.length)records.push({seq,mask,ds,tracks:z.traces.map(t=>t.vs),vc:st.vc,cf:st.cf,fOut:st.fOut,passing:q.passing});
          }
        }
      }
      summaries.push({key,count});
      if(DETAIL==='changed')records=records.filter(x=>x.passing.some(y=>y.monoNullShort>y.digonMonoNullShort));
      if(DETAIL){console.log(JSON.stringify({key,count,nRecords:records.length}));for(let record of records)console.log(JSON.stringify({key,record}));}
      for(let k of ['total','alternating','planar','placements','basePass','shortPass','baseSkeletons','shortSkeletons','nullBase','nullShort','nullBaseSkeletons','nullShortSkeletons','shortFail','monoBase','monoShort','monoNullBase','monoNullShort','monoNullShortSkeletons','digonMonoNullShort','digonMonoNullShortSkeletons'])all[k]+=count[k];
      for(let k of Object.keys(count.fail))all.fail[k]=(all.fail[k]||0)+count.fail[k];
    }
  }
}
console.log(JSON.stringify({all,summaries}));
