// Actual necessary phase replay A: 40 nonpivot D16 split rows, propagation, exact cap and physical ribbon tests.
const F=[[8,3,15,0],[16,18,10,1],[9,19,17,2],[14,4,11,7],[20,22,13,5],[12,23,21,6]],HF=Array(24),HS=Array(24);F.forEach((q,f)=>q.forEach((i,s)=>{HF[i]=f;HS[i]=s}));
const C=[];for(let f=0;f<6;f++){let a=f>>1,b=f&1,u=(a+1)%3,v=(a+2)%3;let q=[[0,0],[1,0],[1,1],[0,1]];if(!b)q.reverse();C.push(q.map(([x,y])=>(b<<a)|(x<<u)|(y<<v)))}
const mod=(x,m)=>(x%m+m)%m;
function neigh(f,s){let a=C[f][s],b=C[f][(s+1)%4],g=C.findIndex((cc,i)=>i!==f&&cc.includes(a)&&cc.includes(b)),t=C[g].findIndex((v,i)=>v===b&&C[g][(i+1)%4]===a);return[g,t]}
function mk(c,f,t){return {face:6*c+f,t,a:8*c+C[f][t],b:8*c+C[f][(t+1)%4]}}
function opp(o){let [f,t]=neigh(o.face%6,o.t);return mk(o.face/6|0,f,t)}
const srho=[1,2,3,4,5,6,7,0,9,10,8,12,13,11,15,14,17,16,19,18,21,20,23,22];
const wrho=[1,2,3,4,5,6,7,0,9,8,11,10],vrho=[1,2,0,4,5,3,7,6,9,8,11,10];
let vMate=[];for(let k=0;k<3;k++){let m=Array(12);for(let i=0;i<3;i++)for(let [a,b]of [[i,6+2*i],[3+mod(k-i,3),7+2*i]]){m[a]=b;m[b]=a}vMate.push(m)}
function capwalk(m,rho){let cap=[],U=new Set(Array.from({length:m.length},(_,i)=>i));while(U.size){let x=U.values().next().value,q=[];do{q.push(x);U.delete(x);x=rho[m[x]]}while(x!==q[0]);cap.push(q)}return cap}
let stat={rows:0,places:0,tests:0,slot:0,normal:0,upper:0,physical:0,forced:0},raw=[];
for(let r of R.raw)if(r.pair&&!r.choices.some(c=>c.seq.length)){stat.rows++;
let adj=Array.from({length:6},()=>[]);for(let [i,j,a,b]of r.E){adj[a].push([b,HS[i],HS[j]]);adj[b].push([a,HS[j],HS[i]])}
let P=Array(6).fill(null),used=new Set;
function del(list){for(let i of list){used.delete(P[i][0]*6+P[i][1]);P[i]=null}}
function put(root,cube,f,rot){let todo=[[root,cube,f,rot]],newly=[];for(let[i,c,f,s]of todo){if(P[i]){if(P[i].join()!==[c,f,s].join()){del(newly);return null}continue}let key=c*6+f;if(used.has(key)){del(newly);return null}used.add(key);P[i]=[c,f,s];newly.push(i);for(let[j,si,sj]of adj[i]){let[g,t]=neigh(f,(s+si)%4);todo.push([j,c,g,mod(t-sj,4)])}}return newly}
function test(){stat.places++;let S=Array(24),lookup=new Map(P.map(([c,f,s],i)=>[c*6+f,i]));for(let i=0;i<24;i++){let[c,f,s]=P[HF[i]];S[i]=mk(c,f,(s+HS[i])%4)}
for(let vm of vMate){let W0=S.slice(0,8),V=S.slice(8,14);for(let i=8;i<12;i++)if(r.m[i]<8)W0[i]=opp(W0[r.m[i]]);for(let i=6;i<12;i++)V[i]=opp(V[vm[i]]);
let Wlist=[];let miss=Array.from({length:4},(_,i)=>8+i).filter(i=>!W0[i]);if(!miss.length)Wlist.push(W0);else{if(miss.length!==2||r.m[miss[0]]!==miss[1])throw "unknown slot pair";let nc=1+Math.max(...P.map(q=>q[0]));for(let c=0;c<=nc;c++)for(let f=0;f<(c===nc?1:6);f++)for(let t=0;t<(c===nc?1:4);t++){let W=W0.slice();W[miss[0]]=mk(c,f,t);W[miss[1]]=opp(W[miss[0]]);Wlist.push(W)}}
for(let W of Wlist){stat.tests++;
let knownS=new Set([...Array(14).keys()]),overlap=[],ext=[],bad=false;
function square(Q,i){let q=[Q[i],Q[i+1]],s=q.map(o=>lookup.has(o.face)?F[lookup.get(o.face)][mod(o.t-P[lookup.get(o.face)][2],4)]:-1);if(s[0]>=0||s[1]>=0){if(s[0]<14||s[1]<14||(s[0]^1)!==s[1]||s.some(x=>knownS.has(x))){bad=true;return}knownS.add(s[0]);knownS.add(s[1]);overlap.push(s[0]>>1);return;}
if(q[0].face===q[1].face){bad=true;return}ext.push(q)}
for(let i=8;i<12;i+=2)square(W,i);for(let i=6;i<12;i+=2)square(V,i);if(bad)continue;stat.slot++;
// True outside D0 cap pairing and entire dihedral phase from oriented two-side corner ends.
let pairs=new Map,phase=new Map;
function addpair(a,b){let x=a.face,y=b.face;if(pairs.has(x)&&pairs.get(x)!==y||pairs.has(y)&&pairs.get(y)!==x){bad=true;return}pairs.set(x,y);pairs.set(y,x);
let A=C[x%6].map(v=>8*(x/6|0)+v),B=C[y%6].map(v=>8*(y/6|0)+v),map=[1,-1].flatMap(s=>A.map((_,k)=>A.map((_,i)=>B[mod(k+s*i,4)]))).find(q=>q[A.indexOf(a.a)]===b.b&&q[A.indexOf(a.b)]===b.a);if(!map){bad=true;return}let inv=B.map(v=>A[map.indexOf(v)]);if(phase.has(x)&&phase.get(x).join()!==map.join()||phase.has(y)&&phase.get(y).join()!==inv.join()){bad=true;return}phase.set(x,map);phase.set(y,inv)}
for(let [a,b]of ext)addpair(a,b);if(bad)continue;
// no two separate actual native side slots can use same true physical corner on a cap
let slots=new Set;for(let q of ext)for(let o of q){let k=o.face*4+o.t;if(slots.has(k))bad=true;slots.add(k)}if(bad)continue;stat.normal++;const rec={m:r.m,vm,P:P.map(q=>q.slice()),W:W.map(o=>[o.face,o.t]),V:V.map(o=>[o.face,o.t]),overlap,external:[...pairs].filter(([a,b])=>a<b).sort((a,b)=>a[0]-b[0]).map(([a,b])=>[a,b,phase.get(a)]),upperGraph:false,upperCap:false,planar:false};raw.push(rec);
// known actual upper positive rays from every S native h1 edge and every full external D0 cap pair, one per actual cap corner.
let E=new Map,ray=new Map;
function edge(a,b){let ka=a.face+":"+a.v,kb=b.face+":"+b.v;if(ka===kb||ray.has(ka)&&ray.get(ka)!==kb||ray.has(kb)&&ray.get(kb)!==ka){bad=true;return}ray.set(ka,kb);ray.set(kb,ka);let key=[a.v,b.v].sort((a,b)=>a-b).join(","),id=[ka,kb].sort().join("|");if(!E.has(key))E.set(key,new Set);E.get(key).add(id)}
// native h1 side end of given h0 slot -> start of successor. Need dedup true native h1 crossing via exact rays.
for(let i=0;i<24;i++){let u=S[i],v=S[srho[i]];edge({face:u.face,v:u.b},{face:v.face,v:v.a})}
for(let [x,y]of pairs)if(x<y){let A=C[x%6].map(v=>8*(x/6|0)+v),B=phase.get(x);for(let i=0;i<4;i++)edge({face:x,v:A[i]},{face:y,v:B[i]})}
if(bad||[...E.values()].some(q=>q.size>1))continue;
let adjU=new Map;for(let key of E.keys()){let[a,b]=key.split(",").map(Number);if(!adjU.has(a))adjU.set(a,[]);if(!adjU.has(b))adjU.set(b,[]);adjU.get(a).push(b);if(a!==b)adjU.get(b).push(a)}
let U=new Set(adjU.keys()),groups=[];while(U.size){let root=U.values().next().value,q=[root];U.delete(root);for(let x of q)for(let y of adjU.get(x))if(U.delete(y))q.push(y);let loop=q.some(x=>adjU.get(x).includes(x));if(q.length>8||q.some(x=>adjU.get(x).length+Number(adjU.get(x).includes(x))>3)||loop&&q.length>2){bad=true;break}if(!loop){let P=new Map,seen=new Set;function go(i){if(i===q.length)return true;let x=q[i];for(let f=0;f<8;f++){if(i===0&&f!==0||seen.has(f))continue;if(adjU.get(x).some(y=>P.has(y)&&![1,2,4].includes(f^P.get(y))))continue;P.set(x,f);seen.add(f);if(go(i+1))return true;P.delete(x);seen.delete(f)}return false}if(!go(0)){bad=true;break}}groups.push(q)}if(bad)continue;stat.upper++;rec.upperGraph=true;
// actual upper cap vertices from W/V actual h0 slot starts. Fully known all four values.
let upper=[];for(let [Q,m,rho]of [[W,r.m,wrho],[V,vm,vrho]])for(let q of capwalk(m,rho)){let v=q.map(i=>Q[i].a),e=q.map(i=>{let j=m[i],k=rho[j];return [[Q[j].face,Q[j].b],[Q[k].face,Q[k].a]]});upper.push({v,e})}
for(let {v,e}of upper){let n=new Set(v).size;if(n===4)continue;if(n!==2||!(v[0]===v[1]&&v[2]===v[3]||v[1]===v[2]&&v[3]===v[0])){bad=true;break}let bridge=e.filter((_,i)=>v[i]!==v[(i+1)%4]);if(bridge[0].map(x=>x.join()).sort().join("|")!==bridge[1].map(x=>x.join()).sort().join("|")){bad=true;break}}
for(let i=0;i<upper.length&&!bad;i++)for(let j=i+1;j<upper.length&&!bad;j++){let u=upper[i],v=upper[j],sh=[...new Set(u.v.filter(x=>v.v.includes(x)))];if(!sh.length)continue;if(new Set(u.v).size!==4||new Set(v.v).size!==4||sh.length!==2){bad=true;break}let ES=new Set(u.e.map(e=>e.map(x=>x.join()).sort().join("|")));if(!v.e.some(e=>ES.has(e.map(x=>x.join()).sort().join("|"))))bad=true}
if(bad)continue;stat.physical++;rec.upperCap=true;

// Partial literal physical d0 disk ribbon test on actual sphere, both actual h1 selected lifts.
function physical(history){
 let Ph=new Map,bad=false;
 function endpoint(o,end,comp){let c=o.face/6|0,f=o.face%6,p=neigh(f,o.t)[0]>>1,u=end?o.b:o.a,v=u%8;if(comp)p=3-p-(f>>1);let g=2*p+((v>>p)&1),t=C[g].indexOf(v),prev=neigh(g,mod(t-1,4))[0],next=neigh(g,t)[0],j=prev===f?0:next===f?1:-1;if(j<0)throw "physical";return (6*c+g)*8+2*t+j}
 function pedge(a,b){if(a===b||Ph.has(a)&&Ph.get(a)!==b||Ph.has(b)&&Ph.get(b)!==a){bad=true;return}Ph.set(a,b);Ph.set(b,a)}
 // each S h1 native side known, dedup actual physical pair via its literal endpoints.
 for(let i=0;i<24;i++){let u=S[i],v=S[srho[i]];for(let comp=0;comp<2;comp++)pedge(endpoint(u,true,comp),endpoint(v,false,comp))}
 let ps=[];for(let [x,y]of pairs)if(x<y)ps.push([x,y,phase.get(x)]);
 for(let [f,h,sig,off]of history)ps.push([f,h,C[f%6].map((_,i)=>8*(h/6|0)+C[h%6][mod(off+sig*i,4)])]);
 for(let [x,y,map]of ps){let A=C[x%6].map(v=>8*(x/6|0)+v),B=C[y%6].map(v=>8*(y/6|0)+v);
 for(let i=0;i<4;i++){let a=mk(x/6|0,x%6,i),v=map[i],w=map[(i+1)%4],j=B.indexOf(v),rev=B[(j+1)%4]!==w,k=rev?B.indexOf(w):j,b=mk(y/6|0,y%6,k);if((rev?b.a:b.b)!==w)return false;
 for(let comp=0;comp<2;comp++){pedge(endpoint(a,false,comp),endpoint(b,rev,comp));pedge(endpoint(a,true,comp),endpoint(b,!rev,comp))}
 }}
 if(bad)return false;
 let PG=new Map;for(let d of Ph.keys()){let v=d/8|0;if(!PG.has(v))PG.set(v,[]);PG.get(v).push(d)}let R=new Map;for(let q of PG.values()){q.sort((a,b)=>a-b);for(let i=0;i<q.length;i++)R.set(q[i],q[(i+1)%q.length])}
 let U=new Set(PG.keys()),nc=0;while(U.size){nc++;let q=[U.values().next().value];U.delete(q[0]);for(let v of q)for(let d of PG.get(v)){let w=Ph.get(d)/8|0;if(U.delete(w))q.push(w)}}
 let D=new Set(Ph.keys()),nb=0;while(D.size){nb++;let i=D.values().next().value,d=i;do{D.delete(d);d=R.get(Ph.get(d))}while(d!==i)}
 return 2*nc-PG.size+Ph.size/2-nb===0;
}

const fitted=physical([]);if(fitted)stat.forced++;rec.planar=fitted;
}
}
}
function rec(cubes){let i=P.findIndex(x=>x===null);if(i<0){test();return}for(let c=0;c<=cubes;c++)if(c===cubes){let a=put(i,c,0,0);if(a){rec(cubes+1);del(a)}}else for(let f=0;f<6;f++)for(let t=0;t<4;t++){let a=put(i,c,f,t);if(a){rec(cubes);del(a)}}}rec(0)
}raw.sort((a,b)=>JSON.stringify([a.m,a.vm,a.P,a.W]).localeCompare(JSON.stringify([b.m,b.vm,b.P,b.W])));return{stat,raw};