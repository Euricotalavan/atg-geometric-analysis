/* Exact six-contact old genus-three bounding-pair certificate.
   Saved for independent replay: node <this-file> prints the summary;
   node <this-file> --json prints all 78 source rows with signed word witnesses. */
function replay() {
  const contact=[0,1,2,3,4,5];
  const sigmaPlus=[1,0,3,2,5,4], sigmaMinus=[5,2,1,4,3,0];
  const labelPlus=[0,0,1,1,2,2], labelMinus=[2,0,0,1,1,2];
  const three="abc", basis="xyuv", oriented=[..."xyuvXYUV"];
  const ok=(p,msg)=>{if(!p)throw Error(msg);};
  const inv=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase();
  const inverse=w=>[...w].reverse().map(inv).join("");
  const sum=x=>x.reduce((a,b)=>a+b,0);
  const gcd=(a,b)=>b===0?Math.abs(a):gcd(b,a%b);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const perms=a=>a.length===0?[[]]:a.flatMap(x=>perms(a.filter(y=>y!==x)).map(t=>[x,...t]));
  const interval=(a,b)=>Math.min(a,b)*6+Math.max(a,b);
  const rotations=w=>[...w].map((_,i)=>w.slice(i)+w.slice(0,i));

  function reduce(w,cyclic=false) {
    const a=[];
    for(const x of w) {if(a.length&&inv(x)===a[a.length-1])a.pop();else a.push(x);}
    if(cyclic)while(a.length>1&&a[0]===inv(a[a.length-1])){a.shift();a.pop();}
    return a.join("");
  }
  function substitute(w,map) {
    return reduce([...w].map(x=>{
      const y=map[x.toLowerCase()];
      ok(typeof y==="string","undefined signed substitution");
      return x===x.toLowerCase()?y:inverse(y);
    }).join(""));
  }

  function faces(rotation,pair,label,tailParity) {
    const next=contact.map(h=>rotation[pair[h]]);
    const remaining=new Set(contact),answer=[];
    while(remaining.size){
      let h=[...remaining][0], cycle=[], intervals=[], v=[0,0,0],word="";
      while(remaining.has(h)){
        remaining.delete(h);cycle.push(h);intervals.push(interval(pair[h],next[h]));
        const i=label[h], positive=h%2===tailParity;
        v[i]+=positive?1:-1;
        word+=positive?three[i]:inv(three[i]); h=next[h];
      }
      answer.push({cycle,intervals,vector:v,word});
    }
    return answer;
  }

  // Complement regions are grouped by their incident marked face numbers;
  // outer is the region containing the unique real old c1 rim on this page.
  function assignments(F) {
    const out=[], ids=F.map((_,i)=>i), cand=ids.filter(i=>F[i].cycle.length>1);
    if(F.length===2){
      for(const d of cand){
        const v=F[d].vector;
        if(Math.abs(v[0])===1&&v.every(x=>x===v[0]))
          out.push({type:"R",rank:2,regions:[[d],[1-d]],chi:[1,0],outer:1,disks:[d]});
      }
      return out;
    }
    ok(F.length===4,"a three-band page has genus at most one");
    for(const d of cand)for(const o of ids)if(d!==o){
      const v=cross(F[d].vector,F[o].vector);
      if(v.some(x=>x!==0)&&sum(v)===0){
        const inner=ids.filter(i=>i!==d&&i!==o);
        out.push({type:F[d].cycle.length===3?"A":"B",rank:1,regions:[[d],[o],inner],
                  chi:[1,0,0],outer:1,disks:[d],inner});
      }
    }
    for(const d of cand)for(const e of cand)if(d<e)for(const o of ids)if(o!==d&&o!==e){
      const inside=ids.find(i=>i!==d&&i!==e&&i!==o);
      out.push({type:"Z",rank:0,regions:[[d],[e],[o],[inside]],chi:[1,1,0,-1],
                outer:2,disks:[d,e]});
    }
    return out;
  }

  function incidence(edgeKeys,Fp,Fm,P,M) {
    const intervals=(F,A)=>A.regions.map(g=>g.flatMap(j=>F[j].intervals));
    const p=intervals(Fp,P),m=intervals(Fm,M);
    const edge=edgeKeys.map(k=>{
      const u=p.map((a,i)=>a.includes(k)?i:-1).filter(i=>i>=0);
      const v=m.map((a,i)=>a.includes(k)?i:-1).filter(i=>i>=0);
      ok(u.length===1&&v.length===1,"one real rim interval on each page");
      return [u[0],p.length+v[0]];
    });
    const left=new Set([...p,...m].map((_,i)=>i)),components=[];
    while(left.size){
      const s=new Set([[...left][0]]);
      for(let j=0;j<p.length+m.length;j++)for(const [i,k]of edge){
        if(s.has(i))s.add(k);if(s.has(k))s.add(i);
      }
      s.forEach(x=>left.delete(x));components.push([...s].sort((a,b)=>a-b));
    }
    const chi=[...P.chi,...M.chi];
    if(components.length!==2)return null;
    const outer=[P.outer,p.length+M.outer];
    if(components[0].includes(outer[0])===components[0].includes(outer[1]))return null;
    const E=components.map(c=>sum(c.map(v=>chi[v]))-edge.filter(([a])=>c.includes(a)).length);
    return E.every(x=>x===-2)?{edge,components,euler:E}:null;
  }

  // For a cyclic disk-face relation, solve for an edge occurring once.
  function solveDisk(w) {
    const a=[...three].find(c=>[...w].filter(x=>x.toLowerCase()===c).length===1);
    ok(a!==undefined,"actual disk face needs an edge occurring once");
    const i=[...w].findIndex(x=>x.toLowerCase()===a);
    const tail=w.slice(i+1)+w.slice(0,i);
    const change=Object.fromEntries([...three].map(c=>[c,c]));
    change[a]=w[i]===a?inverse(tail):tail;
    ok(substitute(w,change)==="","exact disk relation");
    return {change, remaining:[...three].filter(c=>c!==a)};
  }

  // Exhibit the two surviving rose generators as explicit words in the two
  // based pants rims. This is a witness search with exact free reduction,
  // not an absence assertion. A row is certified only if both are exhibited.
  function inverseBasis(U,V,remaining) {
    const letters=[["p",U],["q",V],["P",inverse(U)],["Q",inverse(V)]];
    const queue=[["",""]], seen=new Set([""]),found={};
    for(let j=0;j<queue.length;j++){
      const [w,g]=queue[j];
      if(remaining.includes(g))found[g]=w;
      if(Object.keys(found).length===2){
        for(const c of remaining)ok(substitute(found[c],{p:U,q:V})===c,"pant-rim basis witness");
        return found;
      }
      if(w.length===6)continue;
      for(const [x,y]of letters){
        const n=reduce(g+y);
        if(!seen.has(n)){seen.add(n);queue.push([w+x,n]);}
      }
    }
    return null;
  }

  function page(A,F,side){
    const [s,t]=side===0?["x","y"]:["u","v"],S=inv(s),T=inv(t);
    const D=A.disks.map(i=>F[i]);
    if(A.rank===0){
      const z=cross(D[0].vector,D[1].vector), nz=gcd(gcd(z[0],z[1]),z[2]);
      ok(nz===1&&z.every(n=>Math.abs(n)===1),"primitive paired-digons annular core");
      const c=s+t+S+T;
      return {words:z.map(i=>i===1?c:inverse(c)),annularCharges:z};
    }
    const {change,remaining}=solveDisk(D[0].word);
    if(A.rank===2){
      const dict={[remaining[0]]:s,[remaining[1]]:t};
      return {words:[...three].map(c=>substitute(change[c],dict)),disk:D[0].word,change};
    }
    const [i,j]=A.inner;
    for(const a of rotations(F[i].word))for(const b of rotations(F[j].word)){
      const U=substitute(a,change),V=substitute(b,change);
      const rev=inverseBasis(U,V,remaining);
      if(rev){
        const HNN={p:s,q:t+S+T};
        return {words:[...three].map(c=>substitute(substitute(change[c],rev),HNN)),
                disk:D[0].word,change,innerFaces:[a,b],pantsBasis:[U,V],inverse:rev,HNN};
      }
    }
    throw Error("no explicit true pant-rim basis witness");
  }

  function neighbours(w,missing) {
    const vertices=oriented.filter(x=>x!==missing),edges=[...w].map((x,i)=>[x,inv(w[(i+1)%w.length])]);
    const reached=new Set([vertices[0]]);
    for(let j=0;j<oriented.length;j++)for(const [a,b]of edges){
      if(a===missing||b===missing)continue;
      if(reached.has(a))reached.add(b); if(reached.has(b))reached.add(a);
    }
    return reached.size===vertices.length;
  }

  const automorphisms=[];
  for(const m of oriented){
    const others=oriented.filter(x=>x!==m&&x!==inv(m));
    for(let mask=0;mask<64;mask++){
      const selected=others.filter((_,i)=>(mask&(1<<i))!==0),B=new Set(selected);
      const map=Object.fromEntries([...basis].map(x=>[x,x===m||inv(x)===m?x:
        (B.has(inv(x))?inv(m):"")+x+(B.has(x)?m:"")]));
      automorphisms.push({m,selected,map});
    }
  }
  function certify(w) {
    const start=w,steps=[];
    while(!neighbours(w,null)||oriented.some(x=>!neighbours(w,x))){
      let next=null;
      for(const {m,selected,map}of automorphisms){
        const u=reduce(substitute(w,map),true);
        if(u.length<w.length){next={m,selected,w:u};break;}
      }
      ok(next!==null,"no signed shortening before spanning no-cut graph");
      steps.push(next);w=next.w;
    }
    ok(w.length>0&&oriented.every(x=>w.includes(x)||w.includes(inv(x))),"full actual graph");
    return {start,steps,word:w,edges:[...w].map((x,i)=>x+"-"+inv(w[(i+1)%w.length]))};
  }

  const rows=[],counts={},lengths={};
  for(const t of perms(contact.slice(1))){
    const order=[0,...t],r=[],ri=[];
    order.forEach((x,i)=>r[x]=order[(i+1)%6]);r.forEach((x,i)=>ri[x]=i);
    const Fp=faces(r,sigmaPlus,labelPlus,0),Fm=faces(ri,sigmaMinus,labelMinus,1);
    const intervals=contact.map(i=>interval(i,r[i]));
    for(const P of assignments(Fp))for(const M of assignments(Fm)){
      const cut=incidence(intervals,Fp,Fm,P,M);
      if(!cut)continue;
      const p=page(P,Fp,0),m=page(M,Fm,1);
      const start=reduce(p.words.map((x,i)=>x+m.words[i]).join(""),true);
      const witness=certify(start),type=P.type+M.type;
      counts[type]=(counts[type]||0)+1;
      lengths[type]??={};lengths[type][witness.word.length]=(lengths[type][witness.word.length]||0)+1;
      rows.push({source:rows.length+1,order,Fp,Fm,P,M,cut,p,m,witness});
    }
  }
  const expected={AA:18,BB:12,BZ:12,ZB:12,ZZ:12,AR:6,RA:6};
  ok(rows.length===78,"78 fully marked source rows");
  ok(Object.keys(counts).length===7&&Object.keys(expected).every(k=>counts[k]===expected[k]),
     "exact type counts");
  const summary={rotations:120,survivingRotations:new Set(rows.map(r=>r.order.join(""))).size,
                 sources:rows.length,certified:rows.length,counts,lengths,
                 maxSteps:Math.max(...rows.map(r=>r.witness.steps.length))};
  return {summary,rows};
}
function compact(result) {
  const columns=["source","rotation","plusType","plusRegions","plusOuter","minusType","minusRegions","minusOuter",
                 "plusWords","minusWords","initial","signedShortenings","noCutWord"];
  const rows=result.rows.map(r=>[
    r.source,r.order,r.P.type,r.P.regions,r.P.outer,r.M.type,r.M.regions,r.M.outer,
    r.p.words,r.m.words,r.witness.start,r.witness.steps.map(s=>[s.m,s.selected,s.w]),r.witness.word
  ]);
  return JSON.stringify({columns,summary:result.summary})+"\n"+rows.map(r=>JSON.stringify(r)).join("\n")+"\n";
}
if(typeof process!=="undefined"&&typeof module!=="undefined"&&require.main===module) {
  const result=replay();
  process.stdout.write(process.argv.includes("--ledger")?compact(result):JSON.stringify(process.argv.includes("--json")?result:result.summary,null,2)+"\n");
}
if(typeof module!=="undefined")module.exports={replay,compact};
