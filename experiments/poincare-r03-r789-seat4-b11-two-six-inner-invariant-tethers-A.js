function candidates(pos,row,a){let place=[0,pos,...[1,2,3].filter(z=>z!==pos)],names=["A","B","C","D"],offs=[0,8,16,18],ends=[7,15,17,19],ph=x=>place[names.indexOf(x[0])],P=row.rim.filter(x=>!x.endsWith("0")).map(x=>ph(x)),out=[];
for(let t of row.rim.filter(x=>x.endsWith("0"))){let j=ph(t),m=(j+3)%4,r=row.rim.indexOf(t),prev;for(let k=1;k<=8;k++){let x=row.rim[(r-k+8)%8];if(!x.endsWith("0")){prev=ph(x);break}}let h=P.indexOf(prev),neg=names.indexOf(t[0]),mate=place.indexOf(m),p=ends[mate],q=offs[neg],label=[p,q].sort((a,b)=>a-b).join(":"),want=row.R[label]!==undefined?1:3,opts=[];
for(let dir of [-1,1])for(let L=0;L<=8;L++){if(L===0&&dir===1)continue;if(L>0&&dir!==-Math.sign(a))continue;let W=[],hi=h;for(let k=0;k<L;k++){if(dir===1){hi=(hi+1)%4;W.push(P[hi])}else{W.push(P[hi]);hi=(hi+3)%4}}if(L&&W.at(-1)===m)continue;let next=P[(hi+1)%4],pn=P[hi],f=[next,pn].includes(m),cd=m===next?1:-1;let counts=Array(4).fill(0);W.forEach(i=>counts[i]++);let R=counts.map(n=>-dir*n);if(f)R[m]=-(L?dir:cd)*(counts[m]+1);let test=counts.map((n,i)=>n+(i===m&&!f?1:0)+Math.abs(R[i]-a));if(test.some((x,i)=>x!==(i===m?want:2)))continue;opts.push({dir:L?dir:0,W,free:f,inc:test,mate:m,j,L,hi})}
out.push({j,m,want,opts})
}return out}
function solve(row,cand,a){let edges=[],rot={},AL={};function add(u,v,kind,i){edges.push({u,v,kind,i});return edges.length}
let place=[0,row.pos,...[1,2,3].filter(z=>z!==row.pos)],ph=x=>place["ABCD".indexOf(x[0])],R=row.rim;
for(let k=0;k<8;k++)add("r"+k,"r"+((k+1)%8),"rim",k);
for(let k=0;k<8;k++)rot["r"+k]=[-((k+7)%8+1),k+1];
let gp={},tp={};for(let k=0;k<8;k++){let t=R[k],i=ph(t);if(t.endsWith("0"))gp[i]="r"+k;else{let e=add("r"+k,"p"+i,"a",i);rot["r"+k].splice(1,0,e);rot["p"+i]=[-e];tp[i]="p"+i}}
function faces(G){let nx={},f={},F=[];for(let [v,r] of Object.entries(G.rot))for(let k=0;k<r.length;k++)nx[r[k]]=r[(k+1)%r.length];for(let e=1;e<=G.edges.length;e++)for(let s of [1,-1])if(f[e*s]===undefined){let d=e*s,w=[];do{if(f[d]!==undefined)throw Error("face");f[d]=F.length;w.push(d);d=nx[-d]}while(d!==e*s);F.push(w)}if(F.length!==G.edges.length-Object.keys(G.rot).length+2)return null;if(F[f[-1]].some(d=>G.edges[Math.abs(d)-1].kind!=="rim"))return null;return{f,F}}
function clone(G){return {edges:G.edges.map(x=>({...x})),rot:Object.fromEntries(Object.entries(G.rot).map(([k,v])=>[k,v.slice()]))}}
function insert(G,u,e,before){let r=G.rot[u],i=r.indexOf(before);if(i<0)throw Error("corner");r.splice(i,0,e)}
let G0={edges,rot};let found=null,order=cand.slice().sort((x,y)=>x.opts.length-y.opts.length),trace=[];
function next(G,k){if(found)return;if(k===4){found=trace.slice();return}let q=order[k],u=gp[q.j],r=G.rot[u],corner=r.at(-1);for(let opt of q.opts)route(G,k,opt,0,u,corner,[])}
function route(G,k,opt,i,u,corner,log){if(found)return;let F=faces(G);if(!F)throw Error("bad graph");let face=F.f[corner];
if(i===opt.W.length){let v=tp[opt.mate],r=G.rot[v];if(r.length!==1||F.f[r[0]]!==face)return;let H=clone(G),e=H.edges.length+1;H.edges.push({u,v,kind:"g",i:opt.j});insert(H,u,e,corner);H.rot[v].push(-e);if(!faces(H))throw Error("final nonplanar");trace.push({j:opt.j,W:opt.W,dir:opt.dir,free:opt.free,log});next(H,k+1);trace.pop();return}
for(let p of F.F[face]){if(p*opt.dir<=0)continue;let old=G.edges[Math.abs(p)-1];if(old.kind!=="a"||old.i!==opt.W[i])continue;
let H=clone(G),id=Math.abs(p),v=old.v,w="x"+opt.j+"-"+i,z="t"+opt.j+"-"+i;
let e2=H.edges.length+1,g=e2+1,h=e2+2;H.edges[id-1].v=w;H.edges.push({u:w,v,kind:"a",i:old.i},{u,v:w,kind:"g",i:opt.j},{u:w,v:z,kind:"g",i:opt.j});
let r=H.rot[v],idx=r.indexOf(-id);if(idx<0)throw Error("old dart");r[idx]=-e2;insert(H,u,g,corner);H.rot[w]=p>0?[-id,-g,e2,h]:[-id,h,e2,-g];H.rot[z]=[-h];let chk=faces(H);if(!chk){continue}
route(H,k,opt,i+1,z,-h,[...log,p]);if(found)break}
}
next(G0,0);return found
}
function compact(c){return c.map(x=>({j:x.j,m:x.m,want:x.want,o:x.opts.map(z=>[z.dir*z.L,z.free?1:0])}))}
let test={pos:1,rim:["B0","A8","C0","B8","D0","C2","A0","D2"],R:{}};
const ctl=!!solve(test,candidates(1,test,2),2);if(!ctl)throw Error("positive control");
return {ctl,charts:S.map((x,j)=>({j,rows:x.occ.map(([pos,k])=>{let row=EXT.find(z=>z.pos===pos).rows[k];return{pos,k,q:[-2,2].map(a=>{let c=candidates(pos,row,a);return{a,c:compact(c),found:!!solve({...row,pos},c,a)}})}})}))};