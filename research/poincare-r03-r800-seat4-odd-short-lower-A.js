
let L=[0,1,2,3],stats={builds:0,paths:0,visits:0,full:0};
function build(W,R,rim,D){
 stats.builds++;let edges=[],at=new Map,occ={};
 function add(u,v,s,p){let e=edges.length;edges.push({u,v,s,p});at.set(u,(at.get(u)||[]).concat(2*e));at.set(v,(at.get(v)||[]).concat(2*e+1));return e}
 for(let s=0;s<8;s++){if(!W[s])continue;let tip=s<4?"T"+s:(D[s-4]>=0?"T"+D[s-4]:"N"+(s-4));let seq=["B"+s,...W[s],tip];for(let p=0;p<seq.length-1;p++){let u=seq[p],v=seq[p+1],e=add(u,v,s,p);if(u.includes(":"))(occ[u]??={})[s]={...occ[u][s],o:2*e};if(v.includes(":"))(occ[v]??={})[s]={...occ[v][s],i:2*e+1}}}
 let rimE=[];for(let i=0;i<rim.length;i++)rimE.push(add("B"+rim[i],"B"+rim[(i+1)%rim.length],-1,i))
 for(let [x,os] of Object.entries(occ)){let [a,b]=x.split(":").map(Number),ra=os[a],rb=os[b+4];if(!ra||!rb)throw Error("missing cross");let r=[ra.i,rb.i,ra.o,rb.o];if(R[x])r.reverse();at.set(x,r)}
 for(let i=0;i<rim.length;i++){let v="B"+rim[i],rin=2*rimE[(i-1+rim.length)%rim.length]+1,rout=2*rimE[i],inD=at.get(v).filter(d=>edges[d>>1].s!==-1);at.set(v,[rin,...inD,rout])}
 let next=[],face=[],p=[],fs=[];for(let r of at.values())for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let d=0;d<2*edges.length;d++)if(face[d]===undefined){let ls=[],q=d;while(face[q]===undefined){face[q]=fs.length;p[q]=ls.length;ls.push(q);q=next[q^1]}if(q!==d)return null;fs.push(ls)}
 if(fs.length!==edges.length-at.size+2)return null;
 let outer=face[2*rimE[0]+1];if(!fs[outer].every(d=>edges[d>>1].s===-1))return null;return{edges,at,face,p,fs,outer}
}
function alt(a,b,c,d){let x=Math.min(a,b),y=Math.max(a,b);return(x<c&&c<y)!==(x<d&&d<y)}
function rareOK(G,W,D){let i0=L.find(i=>!D.includes(i)),j0=D.indexOf(-1);if(i0===undefined||j0<0)throw Error("rare guard");let choices=[],pars=[],edsFinal;
for(let sign of [0,1]){let target=sign===0?"N"+j0:"T"+i0,adj=G.fs.map(()=>[]),edgeCt=0;
 for(let e=0;e<G.edges.length;e++){let z=G.edges[e].s;if(z<0||((z<4)!==(sign===1)))continue;let a=G.face[2*e],b=G.face[2*e+1];if(a===b)continue;if(a===G.outer||b===G.outer)throw Error("rare edge outer");adj[a].push([b,e]);adj[b].push([a,e]);edgeCt++}
 let start=G.face[G.at.get(target)[0]],par=new Map([[start,0n]]),stack=[start];while(stack.length){let a=stack.pop();for(let [b,e] of adj[a])if(!par.has(b)){par.set(b,par.get(a)^(1n<<BigInt(e)));stack.push(b)}}
 if(par.size!==G.fs.length-1||edgeCt!==G.fs.length-2)throw Error("not cut disk dual tree "+[par.size,edgeCt,G.fs.length]);
 let eds=Array.from({length:8},()=>[]);for(let e=0;e<G.edges.length;e++){let x=G.edges[e];if(x.s>=0)eds[x.s][x.p]=e}
 let good=[];for(let [f,m] of par){let ok=true;for(let s=sign===0?4:0;s<(sign===0?8:4)&&ok;s++){
  let st=0,w=W[s];for(let p=0;p<=w.length;p++){
   let e=eds[s][p];if((m>>BigInt(e))&1n)st=st===0?2:st===2?0:1;
   if(p<w.length){if((st!==0)!==w[p].endsWith(":U")){ok=false;break}if(st!==0)st=3-st}
  }if(st!==((s===i0||s===j0+4)?1:0))ok=false
 }if(ok)good.push(f)}
 choices.push(good);pars.push(par);edsFinal=eds
}
let q=choices[0].filter(f=>choices[1].includes(f));return {ok:q.length>0,choices,common:q,pars,eds:edsFinal}}
function fullWord(rt,g){let W=[];for(let i of [...Array.from({length:4},(_,k)=>(g+k+1)%4),...rt.w,...rt.t,rt.m,...rt.t.slice().reverse(),...rt.w.slice().reverse()]){if(W.at(-1)===i)W.pop();else W.push(i)}return W.join()}
function physicalUpperWords(W,D,row,ra){let tuples=[];for(let f of ra.common){let m=ra.pars[0].get(f);for(let gauge of [0,1]){let T=[];for(let j of L){let s=j+4,w=W[s],l=(row.gaps[j]&1)^gauge,A=[],B=[];for(let p=0;p<=w.length;p++){let e=ra.eds[s][p];if((m>>BigInt(e))&1n){if(l!==0)l=3-l}if(p<w.length){let i=+w[p].split(":")[0],u=w[p].endsWith(":U");if(!u){A.push(i);B.push(i)}else(l<2?A:B).push(i);if(l<2)l=1-l}}T.push(A.concat(D[j]>=0?[D[j]]:[],B.reverse()).join())}
 if(!ROUTES||T.every((w,j)=>ROUTES[row.gaps[j]+":"+row.S[j]+":"+j].some(rt=>rt.mask===row.masks[j]&&fullWord(rt,row.gaps[j])===w)))tuples.push({W:T,f,gauge})}}
return tuples}
function solve(row,D){
 let {rim,S,masks}=row,U=L.map(j=>L.filter(i=>i!==S[j]&&i!==D[j])),E=L.map(j=>L.filter(i=>!(masks[j]>>i&1)&&!(j&&i===j)));
 let reqs=L.map(j=>[...U[j].map(i=>i+":"+j+":U"),...E[j].map(i=>i+":"+j+":E")]);
 let totals=L.map(i=>U.filter(a=>a.includes(i)).length),order=L.slice().sort((a,b)=>reqs[a].length-reqs[b].length),sol=[];
 function piece(W,R,k){
  stats.paths++;if(k===4){stats.full++;let G=build(W,R,rim,D),ra=rareOK(G,W,D);if(!ra.ok)return false;let tuples=physicalUpperWords(W,D,row,ra);if(!tuples.length)return false;sol.push({W,R,order,ra:{choices:ra.choices,common:ra.common,masks:Object.fromEntries(ra.common.map(f=>[f,ra.pars[0].get(f).toString()])),eds:ra.eds},tuples});return false}
  let j=order[k],G=build(W,R,rim,D);if(!G)return false;let sd=G.at.get("B"+(j+4)).at(-1),sf=G.face[sd];if(sf===G.outer)throw Error("start outer");
  let need=new Set(reqs[j]),sel=[],ch=G.fs.map(()=>[]),edOrd=new Map;
  function pv(p){if(p.t==="v")return 2*G.p[p.d];let seq=edOrd.get(p.d>>1),rank=seq.indexOf(p.x);if(rank<0)throw Error("missing port");if(p.d&1)rank=seq.length-1-rank;return 2*G.p[p.d]+2*(rank+1)/(seq.length+1)}
  function check(f,extra){let cs=extra?ch[f].concat([extra]):ch[f],vals=cs.map(([a,b])=>[pv(a),pv(b)]);for(let i=0;i<vals.length;i++)for(let k=0;k<i;k++)if(alt(...vals[i],...vals[k]))return false;return true}
  function partial(W2){for(let i of L){let seen=0,totalSeen=W2[i].filter(x=>x.endsWith(":U")).length;for(let x of W2[i]){if(x.endsWith(":U"))seen++;else if(seen+totals[i]-totalSeen<2)return false}}return true}
  function done(f,p){let td;if(D[j]>=0){let a=G.at.get("T"+D[j]);if(a.length!==1)throw Error("tip reused");td=a[0];if(G.face[td]!==f||!check(f,[p,{t:"v",d:td}]))return false}
   let Q=W.map(x=>x?x.slice():null),O={...R};for(let [e,ls] of [...edOrd].sort((a,b)=>G.edges[b[0]].p-G.edges[a[0]].p)){let ed=G.edges[e];Q[ed.s].splice(ed.p,0,...ls)}
   Q[j+4]=sel.map(x=>x.x);for(let x of sel)O[x.x]=x.d&1;
   if(!partial(Q))return false;let g=build(Q,O,rim,D);if(!g)return false;
   return piece(Q,O,k+1)
  }
  function route(f,p,uSeen){
   stats.visits++;if(!need.size)return done(f,p);
   for(let key of [...need]){
    let [i,_,typ]=key.split(":");i=+i;if(typ==="E"&&uSeen<2)continue;
    for(let d of G.fs[f]){let e=d>>1;if(G.edges[e].s!==i)continue;let old=edOrd.get(e)||[];for(let pos=0;pos<=old.length;pos++){let q=old.slice();q.splice(pos,0,key);edOrd.set(e,q);let pp={t:"e",d,x:key},pair=[p,pp];if(!check(f,pair)){if(old.length)edOrd.set(e,old);else edOrd.delete(e);continue}
     need.delete(key);sel.push({d,x:key});ch[f].push(pair);route(G.face[d^1],{t:"e",d:d^1,x:key},uSeen+(typ==="U"));ch[f].pop();sel.pop();need.add(key);if(old.length)edOrd.set(e,old);else edOrd.delete(e)
    }}
   }return false
  }
  return route(sf,{t:"v",d:sd},0)
 }
 piece([[],[],[],[],null,null,null,null],{},0);return [...new Map(sol.map(x=>[JSON.stringify(x),x])).values()]
}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}
function EDs(S){let out=[];for(let p of perms(L))for(let j0 of L){let x=p.slice();x[j0]=-1;if(x.every((i,j)=>i<0||(i!==S[j]&&(!j||i!==j)))){let y=x.slice();y[j0]=p[j0];let z=0,seen=new Set;while(!seen.has(z)){seen.add(z);z=y[z]}if(seen.size===4)out.push(x)}}return [...new Map(out.map(x=>[x.join(),x])).values()]}
let out=[],k=0;for(let row of REC){for(let D of EDs(row.S)){k++;let sol=solve(row,D);if(sol.length)out.push({row,D,lower:sol})}}
return {k,out,stats}
