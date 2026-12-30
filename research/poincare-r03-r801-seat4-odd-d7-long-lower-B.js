
const L=[0,1,2,3],stats={graphs:0,visits:0,complete:0};
const inv=x=>L.map(i=>x.indexOf(i));
function graph(W,R,rim,D){
 stats.graphs++;let ports=new Map,rev={},info={},edgeList=[],rot={};
 function add(u,v,d,s,p){let e=d+"+",f=d+"-";rev[e]=f;rev[f]=e;info[e]={v:u,s,p,plus:true,edge:d};info[f]={v,s,p,plus:false,edge:d};for(let [a,b] of [[u,e],[v,f]]){if(!ports.has(a))ports.set(a,[]);ports.get(a).push(b)}edgeList.push(e)}
 for(let s=0;s<8;s++)if(W[s]){let tip=s<4?"T"+s:(D[s-4]>=0?"T"+D[s-4]:"N"+(s-4)),vs=["B"+s,...W[s],tip];for(let p=0;p+1<vs.length;p++)add(vs[p],vs[p+1],s+"_"+p,s,p)}
 for(let j=0;j<rim.length;j++)add("B"+rim[j],"B"+rim[(j+1)%rim.length],"r_"+j,-1,j)
 for(let [v,ds] of ports){if(v.includes(":")){let[a,b]=v.split(":").map(Number);b+=4;let get=(s,p)=>ds.find(d=>info[d].s===s&&info[d].plus===p),r=[get(a,false),get(b,false),get(a,true),get(b,true)];if(r.some(x=>!x))throw Error("cross");rot[v]=R[v]?[r[0],r[3],r[2],r[1]]:r}
 else if(v.startsWith("B")){let j=rim.indexOf(+v.slice(1)),r1="r_"+((j+rim.length-1)%rim.length)+"-",r2="r_"+j+"+";rot[v]=[r1,...ds.filter(d=>info[d].s>=0),r2]}else rot[v]=ds}
 let next={},face={},loc={},faces=[];Object.values(rot).forEach(r=>r.forEach((x,i)=>next[x]=r[(i+1)%r.length]));
 for(let d of [...edgeList,...edgeList.map(x=>rev[x])])if(face[d]===undefined){let w=[],u=d;while(face[u]===undefined){face[u]=faces.length;loc[u]=w.length;w.push(u);u=next[rev[u]]}if(u!==d)return null;faces.push(w)}
 if(faces.length!==edgeList.length-ports.size+2)return null;let outside=face["r_0-"];if(faces[outside].some(d=>info[d].s!==-1))return null;return{ports,rot,info,rev,face,loc,faces,outside,edgeList}
}
function rares(G,W,D){let missing=[L.find(i=>!D.includes(i)),D.indexOf(-1)],all=[];
 for(let side=0;side<2;side++){let v=side?"T"+missing[0]:"N"+missing[1],a0=G.face[G.ports.get(v)[0]],adj=G.faces.map(()=>[]),cnt=0;
 for(let e of G.edgeList){let q=G.info[e];if(q.s<0||(q.s<4)!==Boolean(side))continue;let a=G.face[e],b=G.face[G.rev[e]];if(a===b)continue;if(a===G.outside||b===G.outside)throw Error("outer");adj[a].push([b,q.edge]);adj[b].push([a,q.edge]);cnt++}
 let paths=new Map([[a0,[]]]),queue=[a0];while(queue.length){let f=queue.shift();for(let [g,e] of adj[f])if(!paths.has(g)){paths.set(g,[...paths.get(f),e]);queue.push(g)}}if(paths.size!==G.faces.length-1||cnt!==G.faces.length-2)throw Error("dual tree");
 let good=new Map;for(let [f,p] of paths){let ok=true,set=new Set(p);for(let s=side?0:4;s<(side?4:8)&&ok;s++){let color=0;for(let i=0;i<=W[s].length;i++){if(set.has(s+"_"+i)&&color!==1)color=2-color;if(i<W[s].length){if((color!==0)!==W[s][i].endsWith(":U")){ok=false;break}if(color)color=3-color}}
 if(color!==((s===missing[0]||s===missing[1]+4)?1:0))ok=false}if(ok)good.set(f,p)}
 all.push(good)}
 return [...all[0]].filter(([f])=>all[1].has(f)).map(([f,p])=>({f,positiveRare:p,negativeRare:all[1].get(f)}))
}
function solve(row,D){
 let {rim,S,masks}=row,U=L.map(j=>L.filter(i=>i!==S[j]&&i!==D[j])),E=L.map(j=>L.filter(i=>!(masks[j]>>i&1)&&!(j&&i===j))),req=L.map(j=>[...U[j].map(i=>i+":"+j+":U"),...E[j].map(i=>i+":"+j+":E")]),tot=L.map(i=>U.filter(x=>x.includes(i)).length),ord=L.slice().sort((a,b)=>req[a].length-req[b].length),answers=[];
 function insert(W,R,k){let G=graph(W,R,rim,D);if(!G)return;if(k===4){stats.complete++;answers.push({W,R});return}
 let j=ord[k],arm=j+4,st=G.rot["B"+arm].at(-1),sf=G.face[st],used=new Set,path=[],seg=G.faces.map(()=>[]),orders=new Map;
 function vp(d){return "v|"+d}function ep(d,x){return "e|"+d+"|"+x}
 function safe(f,extra){let ls=[];for(let d of G.faces[f]){ls.push(vp(d));let h=G.info[d],q=orders.get(h.edge)||[];for(let x of (h.plus?q:q.slice().reverse()))ls.push(ep(d,x))}
 let pos=new Map(ls.map((x,i)=>[x,i])),cs=extra?seg[f].concat([extra]):seg[f];for(let i=0;i<cs.length;i++){let [a,b]=cs[i].map(x=>pos.get(x));if(a===undefined||b===undefined)throw Error("port");let u=Math.min(a,b),v=Math.max(a,b);for(let j=0;j<i;j++){let[c,d]=cs[j].map(x=>pos.get(x));if((u<c&&c<v)!==(u<d&&d<v))return false}}return true}
 function complete(f,p){if(D[j]>=0){let ds=G.ports.get("T"+D[j]);if(ds.length!==1||G.face[ds[0]]!==f||!safe(f,[p,vp(ds[0])]))return}
 let Q=W.map(a=>a?a.slice():null),RR={...R};for(let [key,ls] of [...orders].sort((a,b)=>G.info[b[0]+"+"].p-G.info[a[0]+"+"].p)){let h=G.info[key+"+"];Q[h.s].splice(h.p,0,...ls)}
 Q[arm]=path.map(x=>x.x);for(let x of path)RR[x.x]=G.info[x.d].plus?0:1;
 for(let i of L){let seen=0,left=tot[i]-Q[i].filter(x=>x.endsWith("U")).length;for(let x of Q[i]){if(x.endsWith("U"))seen++;else if(seen+left<2)return}}
 insert(Q,RR,k+1)}
 function walk(f,p,u){stats.visits++;if(used.size===req[j].length){complete(f,p);return}
 for(let d of G.faces[f]){let h=G.info[d];if(h.s<0||h.s>=4)continue;for(let x of req[j]){if(used.has(x)||+x.split(":")[0]!==h.s||x.endsWith("E")&&u<2)continue;let old=orders.get(h.edge)||[];for(let q=0;q<=old.length;q++){let ar=old.slice();ar.splice(q,0,x);orders.set(h.edge,ar);let b=ep(d,x);if(safe(f,[p,b])){used.add(x);path.push({x,d});seg[f].push([p,b]);walk(G.face[G.rev[d]],ep(G.rev[d],x),u+Number(x.endsWith("U")));seg[f].pop();path.pop();used.delete(x)}if(old.length)orders.set(h.edge,old);else orders.delete(h.edge)} }}
 }
 walk(sf,vp(st),0)
 }
 insert([[],[],[],[],null,null,null,null],{},0);return answers
}
function possiblePositiveRare(G,W){let adj=G.faces.map(()=>[]),cnt=0;for(let e of G.edgeList){let q=G.info[e];if(q.s<4)continue;let a=G.face[e],b=G.face[G.rev[e]];if(a===b)continue;if(a===G.outside||b===G.outside)throw Error("outer");adj[a].push([b,q.edge]);adj[b].push([a,q.edge]);cnt++}
for(let start=0;start<G.faces.length;start++)if(start!==G.outside){let paths=new Map([[start,[]]]),queue=[start];while(queue.length){let f=queue.shift();for(let [g,e] of adj[f])if(!paths.has(g)){paths.set(g,[...paths.get(f),e]);queue.push(g)}}if(paths.size!==G.faces.length-1||cnt!==G.faces.length-2)throw Error("dual tree");
for(let p of paths.values()){let ok=true,set=new Set(p);for(let s=4;s<8&&ok;s++){let color=0;for(let i=0;i<=W[s].length;i++){if(set.has(s+"_"+i)&&color!==1)color=2-color;if(i<W[s].length){if((color!==0)!==W[s][i].endsWith(":U")){ok=false;break}if(color)color=3-color}}if(color!==0)ok=false}if(ok)return true}}
return false}
function transposeRow(r){let rim=r.rim.map(x=>(x+4)%8),k=rim.indexOf(0);rim=rim.slice(k).concat(rim.slice(0,k));return{rim,S:inv(r.S),masks:L.map(j=>L.reduce((s,i)=>s|(((r.masks[i]>>j)&1)<<i),0))}}
function transposeW(a){let W=Array(8),R={};function flip(x){let[i,j,t]=x.split(":");return j+":"+i+":"+t}for(let i=0;i<8;i++)W[(i+4)%8]=a.W[i].map(flip);for(let [x,b] of Object.entries(a.R))R[flip(x)]=b^1;return{W,R}}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}
function EDs(S){return perms(L).filter(p=>p.every((i,j)=>i!==S[j]&&(!j||i!==j))).filter(p=>{let z=0,s=new Set;while(!s.has(z)){s.add(z);z=p[z]}return s.size===4})}
let out=[],checks=0;for(let row of REC){for(let D of EDs(row.S)){checks++;let rr=transposeRow(row),dd=inv(D),res=solve(rr,dd);if(res.length){let lower=[];for(let a of res){let {W,R}=transposeW(a),G=graph(W,R,row.rim,D);if(!G)throw Error("transpose planar");if(possiblePositiveRare(G,W))lower.push({W,R})}
 let uniq=[...new Map(lower.map(x=>[JSON.stringify({W:x.W,R:Object.fromEntries(Object.entries(x.R).sort())}),x])).values()];if(uniq.length)out.push({row,D,lower:uniq})}}}
return {checks,out,stats}