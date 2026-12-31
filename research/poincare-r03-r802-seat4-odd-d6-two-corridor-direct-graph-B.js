const KEYS=[{"rim":[0,4,1,2,5,6,3,7],"m":31199},{"rim":[0,4,1,5,2,3,6,7],"m":15327},{"rim":[0,5,1,6,7,2,3,4],"m":29663},{"rim":[0,5,6,1,2,7,3,4],"m":31647}];
let lens=[3,3,2,2,2],offs=[0,3,6,8,10],pre="ABCDE",free=[true,true,false,false,false],canonical=[0,null,null,4,null,null,1,5,2,6,3,7],rimMap={"A0":0,"B0":4,"C0":1,"C2":5,"D0":2,"D2":6,"E0":3,"E2":7},depth=lens.map(()=>0),all=0,regs=new Map;
function label(z){let t=offs.findLastIndex(q=>q<=z);return[t,z-offs[t]]}function act(z){return canonical[z]!==null}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y])):[[]]}
function graph(P,R,rim){let ports=new Map,rev={},info={},edgeList=[],rot={};function add(u,v,d,s,p){let e=d+"+",f=d+"-";rev[e]=f;rev[f]=e;info[e]={v:u,s,p,plus:true};info[f]={v,s,p,plus:false};for(let [a,b] of [[u,e],[v,f]]){if(!ports.has(a))ports.set(a,[]);ports.get(a).push(b)}edgeList.push(e)}
for(let t=0;t<lens.length;t++)for(let j=0;j<P[t].length;j++){let i=offs[t]+j,vs=[pre[t]+j,...P[t][j],pre[t]+(j+1)];for(let p=0;p+1<vs.length;p++)add(vs[p],vs[p+1],i+"_"+p,i,p)}
for(let j=0;j<rim.length;j++)add(rim[j],rim[(j+1)%rim.length],"r_"+j,-1,j);
for(let [v,ds] of ports){if(v.includes(":")){let [a,b]=v.split(":").map(Number),get=(s,p)=>ds.find(d=>info[d].s===s&&info[d].plus===p);let r=[get(a,false),get(b,false),get(a,true),get(b,true)];if(r.some(x=>!x))throw Error("cross");rot[v]=R[v]?[r[0],r[3],r[2],r[1]]:r}else if(rim.includes(v)){let j=rim.indexOf(v),r1="r_"+((j+rim.length-1)%rim.length)+"-",r2="r_"+j+"+";rot[v]=[r1,...ds.filter(d=>info[d].s>=0),r2]}else rot[v]=ds}
let next={},face={},loc={},faces=[];Object.values(rot).forEach(r=>r.forEach((x,i)=>next[x]=r[(i+1)%r.length]));
for(let d of [...edgeList,...edgeList.map(x=>rev[x])])if(face[d]===undefined){let w=[],u=d;while(face[u]===undefined){face[u]=faces.length;loc[u]=w.length;w.push(u);u=next[rev[u]]}if(u!==d)throw Error("face");faces.push(w)}
if(faces.length!==edgeList.length-ports.size+2)throw Error("nonplanar");let outside=face["r_0-"];if(faces[outside].some(d=>info[d].s!==-1))throw Error("rim");return{ports,rot,info,rev,face,loc,faces,outside}
}

let output=[];for(let key of KEYS){let rim=key.rim.map(x=>Object.keys(rimMap).find(k=>rimMap[k]===x)),W=Array.from({length:6},()=>[]),cross=[];
for(let j=1;j<=3;j++)for(let i=1;i<=3;i++)if(key.m>>(i+4*j)&1){let a=2*i+4,b=2*j+5,k=[a,b].sort((x,y)=>x-y).join(":");W[a-6].push(k);W[b-6].push(k);cross.push(k)}
let tested=0,states=[];for(let a of perms(W[0]))for(let b of perms(W[1]))for(let c of perms(W[2]))for(let d of perms(W[3]))for(let e of perms(W[4]))for(let f of perms(W[5])){let P=[[],[],[a,b],[c,d],[e,f]];for(let m=0;m<2**cross.length;m++){tested++;let R=Object.fromEntries(cross.map((k,i)=>[k,m>>i&1])),G;try{G=graph(P,R,rim)}catch(err){if(!/nonplanar|rim/.test(String(err)))throw err;continue}states.push({P,R,G})}}
if(states.length!==1)throw Error("not unique");let {P,R,G}=states[0],w=P.flat();
function tok(d){let e=G.info[d];return e.s+":"+e.p+":"+(e.plus?0:1)}
function least(F){let a=F.map(tok);let k=a.join(",");for(let i=1;i<a.length;i++){let v=a.slice(i).concat(a.slice(0,i)).join(",");if(v<k)k=v}return k}
let canon=G.faces.map((F,f)=>({f,k:least(F)})).sort((a,b)=>a.k.localeCompare(b.k)),id=Object.fromEntries(canon.map((z,i)=>[z.f,i])),faces=canon.map(x=>x.k),start=id[G.face[G.rot.A0.at(-1)]],end=id[G.face[G.rot.B0.at(-1)]],ar=[];
for(let {f} of canon)for(let s of [0,1])for(let seq of perms([6+(1-s),8+(1-s),10+(1-s)])){let todo=[{g:f,path:[],regions:[id[f]]}];for(let z of seq){let next=[];for(let q of todo)for(let d of G.faces[q.g])if(G.info[d].s===z){let h=G.face[G.rev[d]];next.push({g:h,path:q.path.concat(tok(d)),regions:q.regions.concat(id[h])})}todo=next}for(let q of todo)ar.push({a:2*id[f]+s,b:2*id[q.g]+1-s,path:q.path,faces:q.regions})}
let left=new Set([2*start]),right=new Set([2*end]),changed=true;while(changed){changed=false;for(let r of ar){if(left.has(r.a)&&!left.has(r.b)){left.add(r.b);changed=true}if(right.has(r.b)&&!right.has(r.a)){right.add(r.a);changed=true}}}
let good=ar.filter(z=>left.has(z.a)&&right.has(z.b)).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))),pairs=[];
function rev(t){return t.substring(0,t.length-1)+(t.endsWith("0")?"1":"0")}
for(let p of good.filter(z=>!(z.a&1)))for(let n of good.filter(z=>z.a&1)){let same=p.a/2===n.b/2,common=p.faces.filter(f=>n.faces.includes(f)),cross=[];for(let f of common){let i=p.faces.indexOf(f),j=n.faces.indexOf(f);if(i===0||j===0||i===3||j===3)continue;let port=[rev(p.path[i-1]),p.path[i],rev(n.path[j-1]),n.path[j]],F=faces[f].split(","),a=F.indexOf(port[0]),b=F.indexOf(port[1]),c=F.indexOf(port[2]),d=F.indexOf(port[3]),N=F.length;function bet(x){return ((x-a+N)%N)<((b-a+N)%N)}cross.push({f,port,alt:bet(c)!==bet(d)})}pairs.push({pos:p.a/2,neg:n.b/2,same,common,cross})}
output.push({key,tested,w,R:Object.entries(R).sort(),faces,start,end,good,pairs})}return output
