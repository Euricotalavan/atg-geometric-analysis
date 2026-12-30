let base=I.find(x=>x.n===8),A=[];let k=0;for(let i=0;i<8;i++){let d=i===0||i===7?3:4;A.push(base.rows[0].word.slice(k,k+d).map(x=>base.E[x]));k+=d}
let ar=Object.fromEntries(base.E.map((e,i)=>[e,+base.rows[0].rotation[i]])),B= A.map(w=>w.map(e=>e.split(":").map(x=>+x+8).join(":"))),br=Object.fromEntries(Object.entries(ar).map(([e,b])=>[e.split(":").map(x=>+x+8).join(":"),b]));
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
function canon(P,R,rim){let V=Object.fromEntries(Object.keys(R).sort((a,b)=>a.localeCompare(b)).map(x=>[x,R[x]]));return{W:P,R:V,rim}}
function solve(pos){let place=[0,pos,...[1,2,3].filter(z=>z!==pos)],first=0,out=[];
function advance(P,R,rim,t,j,mirror){if(t===4){out.push(canon(P,R,rim));return}if(j===lens[t]){if(t===1)first++;advance(P,R,rim,t+1,0,mirror);return}if(j===0){for(let p=0;p<rim.length;p++){let r=rim.slice();r.splice(p+1,0,pre[t]+"0");piece(P,R,r,t,j,mirror)}}else piece(P,R,rim,t,j,mirror)}
function piece(P,R,rim,t,j,mirror){let i=offs[t]+j,G=graph(P,R,rim),oldLabel=Array.from({length:i},(_,z)=>z).filter(z=>(z-i)%2!==0),targets=new Map;
for(let z of oldLabel){let[a,h]=label(z);if(a===t){if(t!==1||j===7&&h===0)continue;targets.set(z,true)}else if(!act(z)||!act(i))targets.set(z,true);else if((j===0&&(place[a]+1)%4===place[t])||(j===lens[t]-1&&(place[t]+1)%4===place[a]))targets.set(z,false)}
let oldVisits=t===1?B[j].filter(e=>+e.split(":")[0]<i):[],nOld=0,path=[],used=new Set,faceSeg=G.faces.map(()=>[]);
let start=pre[t]+j,d=G.rot[start][j===0?G.rot[start].length-1:0],sf=G.face[d];
if(sf===G.outside)throw Error("bad terminal");
function safe(f,a,b){let l=2*G.faces[f].length;function between(u,v,x){return ((x-u+l)%l)<((v-u+l)%l)}for(let [u,v] of faceSeg[f]){if(new Set([a,b,u,v]).size!==4)throw Error("port collision");if(between(a,b,u)!==between(a,b,v))return false}return true}
function done(p){let PP=P.map(v=>v.map(w=>w.slice())),RR={...R},rw=[];for(let H of path){let [a,h]=label(H.z),x=key(H.z,i);PP[a][h].splice(H.p,0,x);RR[x]=H.bit;rw.push(x)}PP[t].push(rw);let r=rim.slice();if(j===lens[t]-1)r.splice(p+1,0,pre[t]+(j+1));graph(PP,RR,r);advance(PP,RR,r,t,j+1,mirror)}
function route(f,p){let complete=[...targets].every(([z,required])=>!required||used.has(z));if(complete){if(j!==lens[t]-1)done(-1);else for(let d of G.faces[f]){let h=G.info[d];if(h.s===-1&&h.plus&&safe(f,p,2*G.loc[d]+1))done(h.p)}}for(let [z] of targets){if(used.has(z))continue;let [a,h]=label(z),x=key(z,i);if(a===t&&oldVisits[nOld]!==x)continue;for(let d of G.faces[f]){let H=G.info[d];if(H.s!==z)continue;let bit=H.plus?0:1;if(a===t){if(bit!==(br[x]^mirror))continue;let before=PPrefix(P[t][h],H.p),expected=B[h].slice(0,B[h].indexOf(x)).filter(y=>+y.split(":")[1]<i);if(before.join()!==expected.join())continue}let q=2*G.loc[d]+1;if(!safe(f,p,q))continue;used.add(z);path.push({z,p:H.p,bit});faceSeg[f].push([p,q]);if(a===t)nOld++;let e=G.rev[d];route(G.face[e],2*G.loc[e]+1);if(a===t)nOld--;faceSeg[f].pop();path.pop();used.delete(z)}}}
function PPrefix(w,p){return w.slice(0,p).filter(x=>+x.split(":")[0]>=8)}
route(sf,2*G.loc[d])}
for(let mirror of [0,1])advance([A,[],[],[]],ar,["A0","A8"],1,0,mirror);
out.sort((a,b)=>JSON.stringify(a)<JSON.stringify(b)?-1:JSON.stringify(a)>JSON.stringify(b)?1:0);return {pos,first,complete:out.length,rows:out}
}
return [1,2,3].map(solve)