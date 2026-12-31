const KEEP=[{"rim":[0,4,1,2,5,6,3,7],"m":31199},{"rim":[0,4,1,5,2,3,6,7],"m":15327},{"rim":[0,5,1,6,7,2,3,4],"m":29663},{"rim":[0,5,6,1,2,7,3,4],"m":31647}];
let lens=[3,3,2,2,2],offs=[0,3,6,8,10],pre="ABCDE",free=[true,true,false,false,false],canonical=[0,null,null,4,null,null,1,5,2,6,3,7],rimMap={"A0":0,"B0":4,"C0":1,"C2":5,"D0":2,"D2":6,"E0":3,"E2":7},depth=lens.map(()=>0),all=0,regs=new Map,full=[];
function label(z){let t=offs.findLastIndex(q=>q<=z);return[t,z-offs[t]]}function act(z){return canonical[z]!==null}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y])):[[]]}
function local(t){if(lens[t]===2)return [{words:[[],[]],rot:{}}];let u=offs[t],x=u+":"+(u+1),y=(u+1)+":"+(u+2);return [0,1].flatMap(a=>[0,1].map(b=>({words:[[x],[y,x],[y]],rot:{[x]:a,[y]:b}})))}
let locals=lens.map((_,t)=>local(t)),allowed=new Set,subs=[17,19,51,55,119,127,255];
function relevant(mask){let m=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++)if((mask>>i&1)&&(mask>>(j+4)&1))m|=1<<(i+4*j);return m}
if(VALID)for(let rr of VALID){let m=rr.masks.reduce((s,v,j)=>s|(v<<(4*j)),0);for(let sub of subs){let r=rr.rim.filter(x=>sub>>x&1);allowed.add(r.join()+":"+(m&relevant(sub)))}}
function norm(P,R,rim){let m=0;for(let key of Object.keys(R)){let[u,v]=key.split(":").map(Number),a=canonical[u],b=canonical[v];if(a!==null&&b!==null){if(a>=4)[a,b]=[b,a];m|=1<<(a+4*(b-4))}}return {rim:rim.map(x=>rimMap[x]),m}}
function prune(P,R,rim){let {rim:r,m}=norm(P,R,rim);if(!VALID)return r.filter(x=>x<4).every((x,i,a)=>!i||a[i-1]<x);return allowed.has(r.join()+":"+m)}
function key(z,i){return z+':'+i}
function graph(P,R,rim){let ports=new Map,rev={},info={},edgeList=[],rot={};function add(u,v,d,s,p){let e=d+"+",f=d+"-";rev[e]=f;rev[f]=e;info[e]={v:u,s,p,plus:true};info[f]={v,s,p,plus:false};for(let [a,b] of [[u,e],[v,f]]){if(!ports.has(a))ports.set(a,[]);ports.get(a).push(b)}edgeList.push(e)}
for(let t=0;t<lens.length;t++)for(let j=0;j<P[t].length;j++){let i=offs[t]+j,vs=[pre[t]+j,...P[t][j],pre[t]+(j+1)];for(let p=0;p+1<vs.length;p++)add(vs[p],vs[p+1],i+"_"+p,i,p)}
for(let j=0;j<rim.length;j++)add(rim[j],rim[(j+1)%rim.length],"r_"+j,-1,j);
for(let [v,ds] of ports){if(v.includes(":")){let [a,b]=v.split(":").map(Number),get=(s,p)=>ds.find(d=>info[d].s===s&&info[d].plus===p);let r=[get(a,false),get(b,false),get(a,true),get(b,true)];if(r.some(x=>!x))throw Error("cross");rot[v]=R[v]?[r[0],r[3],r[2],r[1]]:r}else if(rim.includes(v)){let j=rim.indexOf(v),r1="r_"+((j+rim.length-1)%rim.length)+"-",r2="r_"+j+"+";rot[v]=[r1,...ds.filter(d=>info[d].s>=0),r2]}else rot[v]=ds}
let next={},face={},loc={},faces=[];Object.values(rot).forEach(r=>r.forEach((x,i)=>next[x]=r[(i+1)%r.length]));
for(let d of [...edgeList,...edgeList.map(x=>rev[x])])if(face[d]===undefined){let w=[],u=d;while(face[u]===undefined){face[u]=faces.length;loc[u]=w.length;w.push(u);u=next[rev[u]]}if(u!==d)throw Error("face");faces.push(w)}
if(faces.length!==edgeList.length-ports.size+2)throw Error("nonplanar");let outside=face["r_0-"];if(faces[outside].some(d=>info[d].s!==-1))throw Error("rim");return{ports,rot,info,rev,face,loc,faces,outside}
}
function canon(P,R,rim){let V=Object.fromEntries(Object.keys(R).sort((a,b)=>a.localeCompare(b)).map(x=>[x,R[x]]));return{W:P,R:V,rim}}
function advance(P,R,rim,t,j,mirror,pat){if(!prune(P,R,rim))return;if(t===lens.length){all++;let p=norm(P,R,rim),s=JSON.stringify(p);regs.set(s,(regs.get(s)||0)+1);if(KEEP.some(z=>z.rim.join()===p.rim.join()&&z.m===p.m)){let eps=R['0:1']?1:-1,term=R['0:3']?-1:1;if(R['0:3']===undefined)throw Error('terminal absent');full.push(JSON.stringify({key:p,P,R:Object.entries(R).sort((a,b)=>a[0].localeCompare(b[0])),rim,eps,term}))}return}if(j===lens[t]){depth[t]++;startPath(P,R,rim,t+1);return}if(j===0){for(let p=0;p<rim.length;p++){let r=rim.slice();r.splice(p+1,0,pre[t]+"0");piece(P,R,r,t,j,mirror,pat)}}else piece(P,R,rim,t,j,mirror,pat)}
function piece(P,R,rim,t,j,mirror,pat){let i=offs[t]+j,G=graph(P,R,rim),oldLabel=Array.from({length:i},(_,z)=>z).filter(z=>(z-i)%2!==0),targets=new Map;
for(let z of oldLabel){let[a,h]=label(z);if(a===t){if(lens[t]===2)continue;targets.set(z,true)}else if(!act(z)||!act(i))targets.set(z,true);else targets.set(z,false)}
let oldVisits=pat.words[j].filter(e=>+e.split(":")[0]<i),nOld=0,path=[],used=new Set,faceSeg=G.faces.map(()=>[]);
let start=pre[t]+j,d=G.rot[start][j===0?G.rot[start].length-1:0],sf=G.face[d];
if(sf===G.outside)throw Error("bad terminal");
function safe(f,a,b){let l=2*G.faces[f].length;function between(u,v,x){return ((x-u+l)%l)<((v-u+l)%l)}for(let [u,v] of faceSeg[f]){if(new Set([a,b,u,v]).size!==4)throw Error("port collision");if(between(a,b,u)!==between(a,b,v))return false}return true}
function done(p){let PP=P.map(v=>v.map(w=>w.slice())),RR={...R},rw=[];for(let H of path){let [a,h]=label(H.z),x=key(H.z,i);PP[a][h].splice(H.p,0,x);RR[x]=H.bit;rw.push(x)}PP[t].push(rw);let r=rim.slice();if(j===lens[t]-1&&!free[t])r.splice(p+1,0,pre[t]+(j+1));graph(PP,RR,r);advance(PP,RR,r,t,j+1,mirror,pat)}
function route(f,p){let complete=[...targets].every(([z,required])=>!required||used.has(z));if(complete){if(j!==lens[t]-1||free[t])done(-1);else for(let d of G.faces[f]){let h=G.info[d];if(h.s===-1&&h.plus&&safe(f,p,2*G.loc[d]+1))done(h.p)}}for(let [z] of targets){if(used.has(z))continue;let [a,h]=label(z),x=key(z,i);if(a===t&&oldVisits[nOld]!==x)continue;for(let d of G.faces[f]){let H=G.info[d];if(H.s!==z)continue;let bit=H.plus?0:1;if(a===t){if(bit!==(pat.rot[x]^mirror))continue;let before=PPrefix(P[t][h],H.p),expected=pat.words[h].slice(0,pat.words[h].indexOf(x)).filter(y=>+y.split(":")[1]<i);if(before.join()!==expected.join())continue}let q=2*G.loc[d]+1;if(!safe(f,p,q))continue;used.add(z);path.push({z,p:H.p,bit});faceSeg[f].push([p,q]);if(a===t)nOld++;let e=G.rev[d];route(G.face[e],2*G.loc[e]+1);if(a===t)nOld--;faceSeg[f].pop();path.pop();used.delete(z)}}}
function PPrefix(w,p){return w.slice(0,p).filter(x=>+x.split(":")[0]>=offs[t])}
route(sf,2*G.loc[d])}
function startPath(P,R,rim,t){if(t===lens.length){advance(P,R,rim,t,0,0,null);return}for(let pat of locals[t])for(let mir of [0])advance(P,R,rim,t,0,mir,pat)}

let initial=0;for(let pat of locals[0]){let P=[pat.words,[],[],[],[]],r=["A0"];try{graph(P,pat.rot,r)}catch(e){if(String(e).includes("nonplanar")||String(e).includes("rim"))continue;throw e}if(!prune(P,pat.rot,r))continue;initial++;startPath(P,pat.rot,r,1)}return{initial,depth,all,full:full.sort(),regs:[...regs.entries()].map(([s,n])=>({row:JSON.parse(s),n}))}