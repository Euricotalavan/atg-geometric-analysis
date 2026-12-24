/* Eight actual contacts in the original sole-join genus-three bounding-pair chart.
   node <this-file> gives the replay summary; --part1 and --part2
   print byte-exact JSONL ledgers, with 245 consecutive marked source rows each. */
function assert(condition,message){if(!condition)throw Error(message);}

function enumerate(N=8) {
const cs=Array.from({length:N},(_,i)=>i), n=N/2, iP=h=>Math.floor(h/2), iM=h=>Math.floor(((h-1+N)%N)/2);
const pp=cs.map(h=>h%2?h-1:h+1),mp=cs.map(h=>h%2?(h+1)%N:(h-1+N)%N);
const perms=a=>a.length===0?[[]]:a.flatMap(x=>perms(a.filter(y=>y!==x)).map(p=>[x,...p]));
const subsets=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>subsets(a.slice(i+1),k-1).map(t=>[x,...t]));
const interval=(i,j)=>Math.min(i,j)*N+Math.max(i,j), sum=x=>x.reduce((a,b)=>a+b,0);
function faces(r,p,ii,k){let pool=new Set(cs),F=[];while(pool.size){let h=[...pool][0],d=[],I=[],v=Array(n).fill(0),w="";while(pool.has(h)){pool.delete(h);d.push(h);I.push(interval(p[h],r[p[h]]));v[ii(h)]+=h%2===k?1:-1;const x="abcdef"[ii(h)];w+=h%2===k?x:x.toUpperCase();h=r[p[h]];}F.push({d,I,v,w});}return F;}
function rk(A){A=A.map(r=>r.slice());let i=0;for(let j=0;j<n&&i<A.length;j++){const p=A.findIndex((r,k)=>k>=i&&r[j]!==0);if(p<0)continue;[A[i],A[p]]=[A[p],A[i]];for(let k=i+1;k<A.length;k++)if(A[k][j]){const q=A[k][j],u=A[i][j];A[k]=A[k].map((v,l)=>{const w=u*v-q*A[i][l];assert(Number.isSafeInteger(w),"exact integer rank pivot");return w;});}i++;}return i;}
const ones=Array(n).fill(1), choices=2**(n-1);
function assign(F){const a=[],ids=F.map((_,i)=>i),poss=ids.filter(j=>F[j].d.length>=2);
const store=(s,D,R,C,O,v=null)=>a.push({s,D,R,C,O,v});
for(const D of subsets(poss,n-2)){const vz=D.map(i=>F[i].v),rem=ids.filter(i=>!D.includes(i));if(F.length===n-1){
if(rk(vz)===n-2&&rk([...vz,ones])===n-2)store("R",D,[...D.map(i=>[i]),rem],[...D.map(()=>1),0],D.length);
}else if(F.length===n+1){for(const o of rem){const t=[...vz,F[o].v];if(rk(t)===n-1&&rk([...t,ones])===n-1)store("A",D,[...D.map(i=>[i]),[o],rem.filter(i=>i!==o)],[...D.map(()=>1),0,0],D.length);}}
}
if(F.length===n+1)for(const D of subsets(poss,n-1)){const vz=D.map(i=>F[i].v);if(rk(vz)!==n-1)continue;const rem=ids.filter(i=>!D.includes(i));let good=null;
for(let i=0;i<choices;i++){const v=[1,...Array.from({length:n-1},(_,j)=>i&(1<<j)?1:-1)];if(vz.some(u=>sum(u.map((x,k)=>x*v[k]))!==0))continue;good=v;break;}
if(!good)continue;
if(sum(good)===0)store("S",D,[...D.map(i=>[i]),rem],[...D.map(()=>1),-1],D.length,good);
for(const o of rem)store("Z",D,[...D.map(i=>[i]),[o],rem.filter(i=>i!==o)],[...D.map(()=>1),0,-1],D.length,good);
}
return a;}
function cut(keys,A,B,P,M){const K=[...P.R.map(r=>r.flatMap(i=>A[i].I)),...M.R.map(r=>r.flatMap(i=>B[i].I))],l=P.R.length,orig=[P.O,l+M.O];
const e=keys.map(k=>{
  const plus=K.flatMap((v,i)=>i<l&&v.includes(k)?[i]:[]);
  const minus=K.flatMap((v,i)=>i>=l&&v.includes(k)?[i]:[]);
  assert(plus.length===1&&minus.length===1,"unique real common interval in both page region lists");
  return [plus[0],minus[0]];
}), seen=new Set(), G=[];
for(let i=0;i<K.length;i++)if(!seen.has(i)){const h=new Set([i]);for(let k=0;k<K.length;k++)for(const [x,y] of e){if(h.has(x))h.add(y);if(h.has(y))h.add(x);}h.forEach(x=>seen.add(x));G.push(h);}
if(G.length!==2||orig.every(x=>G[0].has(x))||orig.every(x=>G[1].has(x)))return false;
const C=[...P.C,...M.C];
return G.every(g=>sum([...g].map(i=>C[i]))-e.filter(([i])=>g.has(i)).length===-2);
}
let rows=[],counts={},rot=new Set(),raw={};
for(const t of perms(cs.slice(1))){const x=[0,...t],r=[],s=[];x.forEach((h,i)=>{r[h]=x[(i+1)%N];s[r[h]]=h;});const A=faces(r,pp,iP,0),B=faces(s,mp,iM,1),keys=cs.map(i=>interval(i,r[i]));
if(![n-1,n+1].includes(A.length)||![n-1,n+1].includes(B.length))continue;
const ap=assign(A), am=assign(B);
for(const P of ap)for(const M of am)if(cut(keys,A,B,P,M)){const kind=P.s+M.s;counts[kind]=(counts[kind]||0)+1;rot.add(x.join(""));rows.push({x,A,B,P,M});}}
return {counts,rot:rot.size,rows};}


function deriveAll(rows,n=4) {
const basis="xyuv", vals=Array.from("abcd").slice(0,n), orient=Array.from("xyuvXYUV");
const inv=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase();
const inverse=w=>[...w].reverse().map(inv).join("");
const rotations=w=>[...w].map((_,i)=>w.slice(i)+w.slice(0,i));
function red(w,cyclic=false){let a=[];for(const x of w){if(a.length&&inv(x)===a.at(-1))a.pop();else a.push(x);}if(cyclic)while(a.length>1&&a[0]===inv(a.at(-1))){a.shift();a.pop();}return a.join("");}
const sub=(w,m)=>red([...w].map(x=>x===x.toLowerCase()?(m[x]??x):inverse(m[inv(x)]??inv(x))).join(""));
function solv(A,F){let m=Object.fromEntries(vals.map(c=>[c,c])), D=A.D.map(i=>F[i].w),steps=[],left=[...vals];while(D.length){let yes=false;for(let i=0;i<D.length&&!yes;i++){const d=red(D[i],true);for(const x of left){const l=[...d].flatMap((c,i)=>c.toLowerCase()===x?[i]:[]);if(l.length!==1)continue;const k=l[0],tail=d.slice(k+1)+d.slice(0,k),p={ [x]:d[k]===x?inverse(tail):tail};if(sub(d,p)!=="")throw Error("bad elimination");D=D.filter((_,j)=>i!==j).map(w=>sub(w,p));for(const c of vals)m[c]=sub(m[c],p);left=left.filter(c=>c!==x);steps.push([d,x,p[x]]);yes=true;break;}}if(!yes)return null;}return{m,left,steps};}
function reverseBasis(U,V,L){const ls=[["p",U],["q",V],["P",inverse(U)],["Q",inverse(V)]], got={},seen=new Set([""]),queue=[["",""]];
for(let i=0;i<queue.length;i++){const [w,g]=queue[i];if(L.includes(g))got[g]=w;if(Object.keys(got).length===2){
 assert(L.every(c=>sub(got[c],{p:U,q:V})===c),"pants inverse in genuine remaining basis");
 assert(sub(U,got)==="p"&&sub(V,got)==="q","genuine pants basis both ways");
 return got;
 }if(w.length===7)continue;for(const [x,y] of ls){const t=red(g+y);if(!seen.has(t)){queue.push([w+x,t]);seen.add(t);}}}return null;}
function page(A,F,B){if(A.s==="S"||A.s==="Z"){const p=A.s==="S"?B[0]:B+[...B].map(inv).join("");return{map:A.v.map(e=>e===1?p:inverse(p))};}
const d=solv(A,F);if(!d)return {err:"disk pivot"};
if(A.s==="R"){return{...d,map:vals.map(c=>sub(d.m[c],{[d.left[0]]:B[0],[d.left[1]]:B[1]}))};}
const [i,j]=A.R.at(-1);for(const a of rotations(F[i].w))for(const b of rotations(F[j].w)){const U=sub(a,d.m),V=sub(b,d.m),s=reverseBasis(U,V,d.left);if(!s)continue;const [x,y]=B,H={p:x,q:y+inv(x)+inv(y)};return{...d,basis:[a,b],inverse:s,H,map:vals.map(c=>sub(sub(d.m[c],s),H))};}
return {err:"no pants inverse"};}
const auto=[];for(const m of orient) {const t=orient.filter(x=>x!==m&&x!==inv(m));for(let j=0;j<2**t.length;j++){const B=new Set(t.filter((_,i)=>j&(1<<i)));const map=Object.fromEntries([...basis].map(x=>[x,x===m||inv(x)===m?x:(B.has(inv(x))?inv(m):"")+x+(B.has(x)?m:"")]));auto.push({m,B:[...B],map});}}
function graph(w){const o=orient.filter(x=>w.toLowerCase().includes(x.toLowerCase())),E=[...w].map((x,i)=>[x,inv(w[(i+1)%w.length])]);function c(omit){const l=o.filter(x=>x!==omit);if(l.length<=1)return true;const got=new Set([l[0]]);for(let i=0;i<l.length;i++)for(const [x,y] of E)if(x!==omit&&y!==omit){if(got.has(x))got.add(y);if(got.has(y))got.add(x);}return got.size===l.length;}return{rank:o.length/2,nocut:c(null)&&o.every(c),edges:E.map(x=>x.join("-"))};}
function cert(w){let g=graph(w),s=[];while(!g.nocut){let next=false;for(const {m,B,map} of auto){const x=red(sub(w,map),true);if(x.length<w.length){s.push([m,B,x]);w=x;g=graph(w);next=true;break;}}if(!next)return {w,g,s,err:"stalled"};}return{w,g,s};}
const C={},T={},E=[],data=[];for(const [i,r] of rows.entries()){const P=page(r.P,r.A,"xy"),M=page(r.M,r.B,"uv"),kind=r.P.s+r.M.s;
if(P.err||M.err){E.push({i:i+1,kind,err:P.err||M.err,A:P.err?r.A:r.B,mark:P.err?r.P:r.M});continue;}
const start=red(P.map.map((x,i)=>x+M.map[i]).join(""),true), z=cert(start);
if(z.err)E.push({i:i+1,kind,err:z.err,start,z});
const k=kind+":"+z.g.rank, item={i:i+1,r,P,M,start,z};C[k]=(C[k]||0)+1;T[k]??=new Set();T[k].add(z.w);data.push(item);}
const count=Object.fromEntries(Object.entries(T).map(([k,v])=>[k,v.size]));
return{C,count,E,data};}

function proved(){
 const old4=enumerate(4),old6=enumerate(6),r=enumerate(8),cert=deriveAll(r.rows);
 const expected={AA:152,AR:48,RA:48,AS:24,AZ:48,SA:24,SS:8,SZ:16,ZA:48,ZS:16,ZZ:32,RR:26};
 assert(old4.rot===2&&old4.rows.length===20,"old four-contact source check");
 assert(old6.rot===12&&old6.rows.length===78,"old six-contact source check");
 assert(r.rot===122&&r.rows.length===490&&cert.E.length===0&&cert.data.length===490,"complete eight-contact signed witnesses");
 assert(Object.keys(r.counts).length===Object.keys(expected).length&&
        Object.entries(expected).every(([k,v])=>r.counts[k]===v),"exact marked source counts");
 for(const y of cert.data){
   const rank=4-(y.r.P.s==="S")-(y.r.M.s==="S");
   assert(y.z.g.nocut&&y.z.g.rank===rank&&y.z.w.length>0,"physical support lower/upper witness at source "+y.i);
 }
 const stepMax=Math.max(...cert.data.map(y=>y.z.s.length));
 assert(stepMax===6,"six explicit signed shortenings at most");
 const summary={initialRotations:5040,survivingRotations:r.rot,markedRows:490,
                oldSourceChecks:[20,78],sourceCounts:r.counts,
                supportCounts:cert.C,stepMax};
 return {summary,data:cert.data};
}
function ledger(result,part){
 const columns=["id","rotation","types","plusRegions","minusRegions","plusReturns","minusReturns",
                "start","signedShortenings","noCutWord","supportRank"];
 const root=[(part-1)*245,part*245];
 const rows=result.data.slice(...root).map(y=>[
  y.i,y.r.x.join(""),y.r.P.s+y.r.M.s,y.r.P.R,y.r.M.R,y.P.map,y.M.map,
  y.start,y.z.s,y.z.w,y.z.g.rank
 ]);
 return JSON.stringify({columns,part,sourceInterval:[root[0]+1,root[1]],summary:result.summary})+"\n"+
        rows.map(r=>JSON.stringify(r)).join("\n")+"\n";
}
if(typeof process!=="undefined"&&typeof module!=="undefined"&&require.main===module) {
 const result=proved();
 process.stdout.write(process.argv.includes("--part1")?ledger(result,1):
  process.argv.includes("--part2")?ledger(result,2):JSON.stringify(result.summary,null,2)+"\n");
}
if(typeof module!=="undefined")module.exports={proved,ledger};
