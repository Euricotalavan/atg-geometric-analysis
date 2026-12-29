// ACTUAL H8 [2222]x[2222] signed positive cap placement+overlap scout.
// Fixed genuine H matcher m. No arbitrary S overlap assumption.
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],mod=(i,n)=>(i%n+n)%n;
const W=Array.from({length:8},(_,v)=>((v^(v>>1)^(v>>2))&1)?[v^1,v^4,v^2]:[v^1,v^2,v^4]);
const vtx=(f,k)=>8*(f/6|0)+C[f%6][mod(k,4)];
function opp(f,k){let u=vtx(f,k),v=vtx(f,k+1),c=f/6|0;for(let g=6*c;g<6*c+6;g++)if(f!==g)for(let j=0;j<4;j++)if(vtx(g,j)===v&&vtx(g,j+1)===u)return[g,j];throw"opposite actual side"}
function nei(f,v,d){let k=C[f%6].indexOf(v%8);if(k<0)throw"actual corner";return opp(f,d===1?k:k-1)[0]}
function native(){let N=Array.from({length:8},()=>[]);for(let h=0;h<8;h+=2){let z=N.length;N.push([h,h+1],[h,h+1],[h,h+1]);N[h]=[z,z+1,z+2];N[h+1]=[z,z+2,z+1]}
let n=0,slots=N.map(q=>q.map(()=>n++)),rho=[],tau=[],HF=[],HS=[],HN=[],F=[];N.forEach((q,i)=>q.forEach((j,k)=>{let a=slots[i][k],b=slots[j][N[j].indexOf(i)];tau[a]=b;rho[a]=slots[i][(k+1)%q.length];HN[a]=i}));let U=new Set(rho.map((_,i)=>i));while(U.size){let z=U.values().next().value,q=[],x=z;do{q.push(x);U.delete(x);x=rho[tau[x]]}while(x!==z);F.push(q)}F.forEach((q,i)=>q.forEach((x,j)=>{HF[x]=i;HS[x]=j}));return{N,slots,rho,tau,F,HF,HS,HN}}
const {rho,F,HF,HS,HN}=native();
const paths=m.map((y,x)=>x<y?[x,y]:null).filter(Boolean),ns=new Set(sub.flat()),dk=new Set(sub.map(a=>a.slice().sort((x,y)=>x-y).join(','))),isDir=(x,y)=>ns.has(x/3|0)&&ns.has(y/3|0)&&!dk.has([x/3|0,y/3|0].sort((a,b)=>a-b).join(',')),normPaths=paths.filter(([x,y])=>!isDir(x,y)),dirPaths=paths.filter(([x,y])=>isDir(x,y));
let stats={nodes:0,forced:0,badForce:0,badGraph:0,badPhys:0,badLow:0,overlap:0,normal:0,place:0,term:0},out=[],cache=new Map;
const copy=s=>({P:s.P.slice(),I:s.I.slice(),N:s.N.slice(),n:s.n,done:s.done.slice()});
function put(s,i,f,k){k=mod(k,4);let p=s.P[i];if(p!==-1)return p===4*f+k?0:-1;if(s.I[f]!==undefined&&s.I[f]>=0||s.N[f]>=0)return -1;s.P[i]=4*f+k;s.I[f]=i;return 1}
function setSide(s,i,f,k){return put(s,HF[i],f,k-HS[i])}
function side(s,i){let p=s.P[HF[i]];return p<0?null:[p/4|0,mod(p%4+HS[i],4)]}
function oside(s,i){let p=side(s,i);return p?opp(...p):null}
function get(s,f,k){let i=s.I[f];if(i===undefined||i<0)return -1;return F[i][mod(k-s.P[i]%4,4)]}
function pair(s,f,k,g,l){if(f===g||s.I[f]>=0||s.I[g]>=0)return false;let a=[0,1,2,3].find(a=>vtx(g,a-k)===vtx(g,l+1)&&vtx(g,a-k-1)===vtx(g,l));if(a===undefined)throw"reflection";let x=4*g+a,y=4*f+a;if((s.N[f]>=0&&s.N[f]!==x)||(s.N[g]>=0&&s.N[g]!==y))return false;s.N[f]=x;s.N[g]=y;return true}
function mateSide(s,f,k){let p=s.N[f];if(!(p>=0))return null;let g=p/4|0,a=p%4,u=vtx(g,a-k),v=vtx(g,a-k-1);let j=[0,1,2,3].find(j=>vtx(g,j)===v&&vtx(g,j+1)===u);return[g,j]}
function same(a,b){return a&&b&&a[0]===b[0]&&a[1]===b[1]}
function force(s){let ch=1;while(ch){ch=0;
 for(let [x,y]of dirPaths)for(let [a,b]of [[x,y],[y,x]]){let A=oside(s,a);if(!A)continue;let r=setSide(s,b,...A);if(r<0)return false;ch+=r}
 for(let i=0;i<normPaths.length;i++){let [x,y]=normPaths[i];for(let [a,b]of [[x,y],[y,x]]){let A=oside(s,a);if(!A)continue;let [f,k]=A,slot=get(s,f,k);
  if(slot>=0){if(slot<24)return false;let t=slot^1,B=oside(s,t);if(B){let r=setSide(s,b,...B);if(r<0)return false;ch+=r}let C0=oside(s,b);if(C0){let r=setSide(s,t,...C0);if(r<0)return false;ch+=r}
  }else if(s.N[f]>=0){let B=mateSide(s,f,k),D=opp(...B),r=setSide(s,b,...D);if(r<0)return false;ch+=r}
 }
 let A=oside(s,x),B=oside(s,y);if(A&&B){let [f,k]=A,[g,l]=B;if(f===g)return false;let a=get(s,f,k),b=get(s,g,l);
 if(a>=0||b>=0){if(a<24||b<24||(a^1)!==b)return false;s.done[i]=1}
 else if(s.N[f]>=0||s.N[g]>=0){if(!pair(s,f,k,g,l))return false;s.done[i]=1}
 }}
 stats.forced+=ch;}
return true}
function low(s){let adj=Array.from({length:12},()=>[]),wh=Array(12).fill(0);for(let i=24;i<48;i++){let A=oside(s,i);if(!A)continue;let t=get(s,...A),u=(i-24)/2|0;if(t<0)continue;if(t<24)wh[u]++;else adj[u].push((t-24)/2|0)}
 let seen=new Set;for(let i=0;i<12;i++){if(wh[i]&&adj[i].length)return false;if(seen.has(i))continue;let q=[i];seen.add(i);for(let j=0;j<q.length;j++)for(let u of adj[q[j]])if(!seen.has(u)){seen.add(u);q.push(u)}if(q.length>4)return false;if(q.every(u=>adj[u].length===2)&&![1,4].includes(q.length))return false;if(q.length===4&&q.some(u=>wh[u]))return false}
return true}
function geom(s){
 let D=new Map,ray=new Map,edge=new Map,bands=[];
 function ad(f,u,g,v){let a=f+":"+u,b=g+":"+v;if(a===b||ray.has(a)&&ray.get(a)!==b||ray.has(b)&&ray.get(b)!==a)return false;let key=[u,v].sort((a,b)=>a-b).join(),id=[a,b].sort().join("|");if(edge.has(key))return edge.get(key)===id;edge.set(key,id);ray.set(a,b);ray.set(b,a);if(!D.has(u))D.set(u,[]);if(!D.has(v))D.set(v,[]);D.get(u).push(v);D.get(v).push(u);if(D.get(u).length>3||D.get(v).length>3)return false;bands.push([f,u,g,v]);return true}
 for(let i=0;i<48;i++){let a=side(s,i),b=side(s,rho[i]);if(a&&b&&!ad(a[0],vtx(a[0],a[1]+1),b[0],vtx(...b)))return 1}
 for(let f=0;f<s.N.length;f++)if(s.N[f]>=0){let g=s.N[f]/4|0,k=s.N[f]%4;if(g>f)for(let j=0;j<4;j++)if(!ad(f,vtx(f,j),g,vtx(g,k-j)))return 1}
 let U=new Set(D.keys());while(U.size){let x=U.values().next().value,q=[x],loop=false,sat=true;U.delete(x);for(let i=0;i<q.length;i++){let u=q[i],a=D.get(u),L=a.filter(v=>v===u).length;if(L){if(L!==2)return 1;loop=true}if(a.length!==3)sat=false;for(let v of a)if(U.delete(v))q.push(v)}
 if(loop?q.length>2||sat&&q.length!==2:q.length>8||sat&&q.length!==8)return 1;
 if(!loop&&q.length>3){let adj=q.map(u=>D.get(u).map(v=>q.indexOf(v))),key=JSON.stringify(adj);if(!cache.has(key)){let M=new Map;function fit(i,used){if(i===q.length)return true;for(let a=0;a<8;a++)if(!(used>>a&1)&&(i||a===0)&&adj[i].every(j=>!M.has(j)||[1,2,4].includes(a^M.get(j)))){M.set(i,a);if(fit(i+1,used|1<<a))return true;M.delete(i)}return false}cache.set(key,fit(0,0))}if(!cache.get(key))return 1}}
 let ph=new Map,rot=new Map,act=new Set,CG=new Map;
 const key=(f,u,g)=>f+","+u+","+g,corner=(f,u)=>f+","+u;
 for(let[f,u,g,v]of bands)for(let sign of [-1,1]){let a=nei(f,u,sign),b=nei(g,v,-sign),x=key(a,u,f),y=key(b,v,g);if(x===y||ph.has(x)&&ph.get(x)!==y||ph.has(y)&&ph.get(y)!==x)return 2;ph.set(x,y);ph.set(y,x);act.add(a);act.add(b);
 let c=corner(a,u),d=corner(b,v);if(!CG.has(c))CG.set(c,[]);if(!CG.has(d))CG.set(d,[]);CG.get(c).push(d);CG.get(d).push(c);if(CG.get(c).length>2||CG.get(d).length>2)return 1}
 for(let f of act){let q=[];for(let k=0;k<4;k++){let u=vtx(f,k);for(let d of [-1,1]){let x=key(f,u,nei(f,u,d));if(ph.has(x))q.push(x)}}for(let i=0;i<q.length;i++)rot.set(q[i],q[(i+1)%q.length])}
 let DS=Array.from({length:6*s.n},(_,i)=>i),root=i=>DS[i]===i?i:DS[i]=root(DS[i]);for(let[x,y]of ph){let a=+x.split(",")[0],b=+y.split(",")[0];DS[root(a)]=root(b)}
 let nb=0,V=new Set(ph.keys());while(V.size){let a=V.values().next().value,x=a;nb++;do{if(!V.delete(x))return 2;x=ph.get(rot.get(x));if(x===undefined)return 2}while(x!==a)}
 if(2*new Set([...act].map(root)).size-act.size+ph.size/2-nb!==0)return 2;
 let T=new Set(CG.keys());while(T.size){let a=T.values().next().value,q=[a],closed=true;T.delete(a);for(let i=0;i<q.length;i++){let w=CG.get(q[i]);if(w.length!==2)closed=false;for(let j of w)if(T.delete(j))q.push(j)}if(q.length>4||closed&&![1,4].includes(q.length))return 1}
 return 0
}
function solve(s){stats.nodes++;
if(!force(s)){stats.badForce++;return}
if(!low(s)){stats.badLow++;return}
let g=geom(s);if(g){if(g===1)stats.badGraph++;else stats.badPhys++;return}
let i=normPaths.findIndex(([x,y],j)=>!s.done[j]&&s.P[HF[x]]>=0&&s.P[HF[y]]>=0);
if(i>=0){let [x,y]=normPaths[i],A=oside(s,x),B=oside(s,y);
let z=copy(s);if(pair(z,...A,...B)){z.done[i]=1;stats.normal++;solve(z)}
for(let a=24;a<48;a++){let b=a^1,z=copy(s);if(setSide(z,a,...A)>=0&&setSide(z,b,...B)>=0){z.done[i]=1;stats.overlap++;solve(z)}}
return}
let unknown=s.P.map((a,i)=>a<0?i:-1).filter(i=>i>=0);if(!unknown.length){stats.term++;out.push({P:s.P,N:s.N,n:s.n});return}
unknown.sort((i,j)=>{let score=i=>F[i].filter(v=>v<24&&s.P[HF[m[v]]]>=0).length;return score(j)-score(i)||i-j});let f=unknown[0];
for(let c=0;c<=s.n;c++)for(let g=0;g<(c===s.n?1:6);g++)for(let k=0;k<(c===s.n?1:4);k++){let z=copy(s),face=6*c+g;if(c===s.n){z.n++;z.I.push(...Array(6).fill(-1));z.N.push(...Array(6).fill(-1))}if(put(z,f,face,k)>=0){stats.place++;solve(z)}}
}
solve({P:Array(12).fill(-1),I:[],N:[],n:0,done:Array(normPaths.length).fill(0)});
return {stats,out,cache:cache.size,F};