let lens=[8,8,2,2],offs=[0,8,16,18],pre="ABCD";
function label(z){let t=offs.findLastIndex(q=>q<=z);return [t,z-offs[t]]}function act(z){let [t,j]=label(z);return j===0||j===lens[t]-1}function key(z,i){return z+":"+i}
function graph(P,R,rim){let ports=new Map,rev={},info={},edgeList=[],rot={};function add(u,v,d,s,p){let e=d+"+",f=d+"-";rev[e]=f;rev[f]=e;info[e]={v:u,s,p,plus:true};info[f]={v,s,p,plus:false};for(let [a,b] of [[u,e],[v,f]]){if(!ports.has(a))ports.set(a,[]);ports.get(a).push(b)}edgeList.push(e)}
for(let t=0;t<4;t++)for(let j=0;j<P[t].length;j++){let i=offs[t]+j,vs=[pre[t]+j,...P[t][j],pre[t]+(j+1)];for(let p=0;p+1<vs.length;p++)add(vs[p],vs[p+1],i+"_"+p,i,p)}
for(let j=0;j<rim.length;j++)add(rim[j],rim[(j+1)%rim.length],"r_"+j,-1,j);
for(let [v,ds] of ports){if(v.includes(":")){let [a,b]=v.split(":").map(Number),get=(s,p)=>ds.find(d=>info[d].s===s&&info[d].plus===p);let r=[get(a,false),get(b,false),get(a,true),get(b,true)];if(r.some(x=>!x))throw Error("cross");rot[v]=R[v]?[r[0],r[3],r[2],r[1]]:r}else if(rim.includes(v)){let j=rim.indexOf(v),r1="r_"+((j+rim.length-1)%rim.length)+"-",r2="r_"+j+"+";rot[v]=[r1,...ds.filter(d=>info[d].s>=0),r2]}else rot[v]=ds}
let next={},face={},loc={},faces=[];Object.values(rot).forEach(r=>r.forEach((x,i)=>next[x]=r[(i+1)%r.length]));
for(let d of [...edgeList,...edgeList.map(x=>rev[x])])if(face[d]===undefined){let w=[],u=d;while(face[u]===undefined){face[u]=faces.length;loc[u]=w.length;w.push(u);u=next[rev[u]]}if(u!==d)throw Error("face");faces.push(w)}
if(faces.length!==edgeList.length-ports.size+2)throw Error("nonplanar");let outside=face["r_0-"];if(faces[outside].some(d=>info[d].s!==-1))throw Error("rim");return{ports,rot,info,rev,face,loc,faces,outside}
}

let S=[],active=z=>z===-1||act(z);
for(let p of T)for(let j=0;j<p.rows.length;j++){
let row=p.rows[j],G=graph(row.W,row.R,row.rim),f0=G.outside,f1=G.face[G.rot.C1[0]],f2=G.face[G.rot.D1[0]];
let pockets=G.faces.map(x=>new Set);for(let [d,H] of Object.entries(G.info))if(active(H.s))pockets[G.face[d]].add(G.face[G.rev[d]]);
let classes=[],C={};function fill(f){if(C[f]!==undefined)return C[f];let q=[f],a=classes.length;classes.push(q);C[f]=a;for(let i=0;i<q.length;i++)for(let g of pockets[q[i]])if(C[g]===undefined){C[g]=a;q.push(g)}return a}
let outer=fill(f0),hole=fill(f1);if(outer===hole||fill(f2)!==hole)throw Error("through face");let W=[[],[]],R={},map=[];
for(let t=0;t<2;t++)for(let j=1;j<7;j++){let i=offs[t]+j,old=row.W[t][j],sub=[],lr=[],last=null;for(let p=0;p<=old.length;p++){let e=i+"_"+p+"+",f=G.rev[e],a=fill(G.face[e]),b=fill(G.face[f]),q=JSON.stringify([a,b]);if(last===null){lr.push([a,b]);last=q}else if(q!==last)throw Error("crossing deletion");if(p<old.length&&!old[p].split(":").map(Number).some(act)){sub.push(old[p]);last=null}}W[t].push(sub);map.push(lr)}
for(let k of Object.keys(row.R).sort())if(k.split(":").map(Number).every(z=>!act(z)))R[k]=row.R[k];let sig={outer,hole,W,R,map},z=JSON.stringify(sig),r=S.find(x=>x.key===z);if(!r){r={sig,key:z,occ:[]};S.push(r)}r.occ.push([p.pos,j])}
return S.map(({sig,occ})=>({sig,occ}));