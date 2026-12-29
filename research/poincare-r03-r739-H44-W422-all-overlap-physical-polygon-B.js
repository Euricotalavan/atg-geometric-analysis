const C0=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F0=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,21],[13,19,15,28],[14,22,30,18],[17,20,31,23]],v0=(f,i)=>8*(f/6|0)+C0[f%6][(i%4+4)%4],edge=(f,i)=>[v0(f,i),v0(f,i+1)].sort((a,b)=>a-b).join(),OS=[];for(let q of F0)q.forEach((x,i)=>OS[x]=q[(i+2)%4]);const native=[3,3,3,3,3,3,3,3,2,2,2,2];
function testOne(row,E){
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,21],[13,19,15,28],[14,22,30,18],[17,20,31,23]];
const mod=i=>(i%4+4)%4,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i)],A=f=>C[f%6].map(v=>8*(f/6|0)+v),rev=[];
for(let f=0;f<6;f++)for(let k=0;k<4;k++)for(let g=0;g<6;g++)if(g!==f)for(let j=0;j<4;j++)if(V(f,k)===V(g,j+1)&&V(f,k+1)===V(g,j))rev[4*f+k]=[g,j];
const opp=(f,i)=>6*(f/6|0)+rev[4*(f%6)+i][0];
let S=[],rho=[];for(let i=0;i<8;i++){let[c,f,k]=row.P[i];F[i].forEach((a,j)=>S[a]=[6*c+f,mod(k+j)])}
let st=0;for(let n of [3,3,3,3,3,3,3,3,2,2,2,2]){for(let i=0;i<n;i++)rho[st+i]=st+(i+1)%n;st+=n}
const ord=(a,b)=>a<b?[a,b]:[b,a],ks=(a,b)=>ord(a,b).join('|'),U0=[1,4,7,9,13,15,19,23],pair=(f,g,s,k)=>[f,g,A(g).map((_,i)=>V(g,k+s*i))];
function comp(V,E){let adj=new Map(V.map(v=>[v,[]]));for(let[a,b]of E){adj.get(a).push(b);if(a!==b)adj.get(b).push(a)}let seen=new Set,G=[];for(let x of V)if(!seen.has(x)){let q=[x];seen.add(x);for(let y of q)for(let z of adj.get(y))if(!seen.has(z)){seen.add(z);q.push(z)}G.push(q.sort((a,b)=>a-b))}return [G,adj]}
function port(f,k,e,s){let v=V(f,k+e),a=(f%6)>>1,b=(opp(f,k)%6)>>1;if(s)b=3-a-b;let g=6*(f/6|0)+2*b+((v>>b)&1),j=A(g).indexOf(v),l=Number(opp(g,j)===f);if(!l&&opp(g,mod(j-1))!==f)throw Error('endpoint');return 8*g+2*j+l}
function test(E){const vc=1+Math.max(...row.P.map(x=>x[0]),...E.flatMap(([f,g])=>[f/6|0,g/6|0]));
 const R=new Map,P=new Map,GG=new Map;
 function add(M,a,b){if(a===b||M.has(a)&&M.get(a)!==b||M.has(b)&&M.get(b)!==a)return false;M.set(a,b);M.set(b,a);return true}
 function h(a,ea,b,eb){let va=V(a[0],a[1]+ea),vb=V(b[0],b[1]+eb),u=a[0]+':'+va,v=b[0]+':'+vb;
 if(!add(R,u,v))return false;let key=ks(va,vb),id=ks(u,v);if(GG.has(key)&&GG.get(key)!==id)return false;GG.set(key,id);
 for(let s of [0,1])if(!add(P,port(...a,ea,s),port(...b,eb,s)))return false;return true}
 for(let i=0;i<32;i++)if(!h(S[i],1,S[rho[i]],0))return [];
 for(let[f,g,m]of row.external.concat(E))for(let i=0;i<4;i++){let j=A(g).indexOf(m[i]),k=A(g).indexOf(m[(i+1)%4]),rev=mod(k-j)!==1;if(!h([f,i],0,[g,rev?k:j],Number(rev))||!h([f,i],1,[g,rev?k:j],Number(!rev)))return []}
 let edge=[...GG.keys()].map(k=>k.split('|').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),[groups,adj]=comp(Array.from({length:8*vc},(_,i)=>i),edge),out=[];
 for(let u of groups){let ee=edge.filter(([a])=>u.includes(a)),dd=u.map(v=>adj.get(v).length+Number(adj.get(v).includes(v))),loop=ee.some(([a,b])=>a===b);
 if(dd.some(d=>d>3)||u.length>(loop?2:8)||dd.every(d=>d===3)&&u.length!==(loop?2:8))return [];
 if(!loop){let assign=new Map;function recurse(i){if(i===u.length)return true;for(let v=0;v<8;v++){if(i===0&&v!==0||[...assign.values()].includes(v))continue;if(adj.get(u[i]).some(w=>assign.has(w)&&![1,2,4].includes(assign.get(w)^v)))continue;assign.set(u[i],v);if(recurse(i+1))return true;assign.delete(u[i])}return false}if(!recurse(0))return []}out.push([u,dd,ee])}
 let disks=new Map;for(let a of P.keys()){let f=a>>3;if(!disks.has(f))disks.set(f,[]);disks.get(f).push(a)}
 let [components]=comp([...disks.keys()],[...P].map(([a,b])=>[a>>3,b>>3])),rot=new Map;
 for(let q of disks.values()){q.sort((a,b)=>a-b);q.forEach((x,i)=>rot.set(x,q[(i+1)%q.length]))}
 let Z=new Set(P.keys()),b=0;while(Z.size){let x=Z.values().next().value,y=x;do{Z.delete(y);y=P.get(rot.get(y))}while(y!==x);b++}
 if(2*components.length-disks.size+P.size/2-b!==0)return [];let paths=[],closed=[],[corners]=comp(Array.from({length:24*vc},(_,i)=>i),[...P].filter(([a,b])=>a<b).map(([a,b])=>[a>>1,b>>1]));for(let u of corners){let op=u.flatMap(v=>[2*v,2*v+1]).filter(v=>!P.has(v)).sort((a,b)=>a-b);if(u.length>4||!op.length&&![1,4].includes(u.length)||op.length>2)return [];if(op.length&&u.length===4)paths.push({q:u,op});if(!op.length)closed.push(u)}return {paths,pe:[...P],g:out,phys:[components.length,disks.size,P.size/2,b],vc,open:Array.from({length:6*vc},(_,i)=>i).filter(i=>!row.P.some(([c,f])=>6*c+f===i)&&!row.external.concat(E).some(([f,g])=>i===f||i===g))};
}


return test(E);}

function polygon(r,vc){let SM=new Map;for(let f=0;f<8;f++)for(let i=0;i<4;i++)SM.set(r.P[f][0]+":"+((r.P[f][1]+i)%4),F0[f][i]);let keys=[];for(let c=0;c<vc;c++)for(let x=0;x<8;x++)for(let a of [1,2,4])if(!(x&a))keys.push(key(8*c+x,8*c+(x^a)));function key(a,b){return a<b?a+","+b:b+","+a}
let id=new Map(keys.map((e,i)=>[e,i])),P=keys.map((_,i)=>i),root=x=>P[x]===x?x:P[x]=root(P[x]),join=(a,b)=>P[root(a)]=root(b),D=keys.map(()=>0),used=new Set;for(let[f,g,k]of r.E)for(let i=0;i<4;i++){let j=(k-i-1+8)%4,x=id.get(edge(f,i)),y=id.get(edge(g,j));join(x,y);D[x]++;D[y]++;for(let s of [f+":"+i,g+":"+j]){if(used.has(s)||SM.has(s))throw Error("reuse");used.add(s)}}
let M=new Map;for(let i=0;i<keys.length;i++){let p=root(i);if(!M.has(p))M.set(p,{ep:[],edges:[]});M.get(p).edges.push(keys[i])}
for(let f=0;f<6*vc;f++)for(let i=0;i<4;i++){let q=f+":"+i;if(!used.has(q)){let x=id.get(edge(f,i));D[x]++;M.get(root(x)).ep.push(SM.has(q)?SM.get(q):32+4*f+i)}}if(D.some(x=>x!==2))throw Error("degree");
let G=[...M.values()].filter(x=>x.ep.some(y=>y<32));G.forEach(x=>{x.ep.sort((a,b)=>a-b);x.edges.sort();if(x.ep.length!==2)throw Error("path")});G.sort((a,b)=>a.ep[0]-b.ep[0]);return finish(r,G)}
function groups(N,edges,offset=0){let p=Array.from({length:N},(_,i)=>i),f=x=>p[x]===x?x:p[x]=f(p[x]);for(let[a,b]of edges)p[f(a-offset)]=f(b-offset);let g=new Map;for(let i=0;i<N;i++){let x=f(i);if(!g.has(x))g.set(x,[]);g.get(x).push(i+offset)}return[...g.values()].sort((a,b)=>a[0]-b[0])}
function finish(r,G){let m=Array(32).fill(-1);for(let {ep:[x,y]}of G)if(y<32){m[x]=y;m[y]=x}if(m.slice(0,24).some((x,i)=>x!==r.mate[i]))throw Error("high actual path");for(let i=24;i<32;i++)if(m[i]>=0&&m[i]<24)throw Error("mixed");let rem=[...Array(8).keys()].map(x=>x+24).filter(x=>m[x]<0),cases=[];
function test(){let cy=groups(32,m.map((x,i)=>[i,x]).concat(OS.map((x,i)=>[i,x]))),g=Array(32);cy.forEach((q,i)=>q.forEach(x=>g[x]=i));let eq=[],st=0;for(let n of native){let a=Array(cy.length).fill(0);for(let i=st;i<st+n;i++)a[g[i]]^=1;eq.push(a.reduce((s,x,i)=>s+(x<<i),0));st+=n}let P=new Map;for(let x of eq){while(x){let k=31-Math.clz32(x);if(P.has(k))x^=P.get(k);else{P.set(k,x);break}}}let low=groups(8,m.slice(24).flatMap((x,i)=>[[24+i,x],[24+i,(24+i)^1]]),24),chi=6-low.length,b=cy.length,e=P.size,k=Math.ceil((chi+b)/2);cases.push({mate:m.slice(24),cycles:cy,eq,low,chi,b,e,k,veto:k>e})}
function perm(a){if(!a.length){test();return}let x=a[0];for(let j=1;j<a.length;j++){let y=a[j];m[x]=y;m[y]=x;perm(a.slice(1,j).concat(a.slice(j+1)));m[x]=m[y]=-1}}perm(rem);return{fragments:G,rem,cases}}

let hist={},polyHist={},out=[];for(let [ii,r]of input.pass.entries()){let row={P:r.P.map(([f,k])=>[f/6|0,f%6,k]),external:[]},E=r.E.map(([f,g,k])=>[f,g,[0,1,2,3].map(i=>v0(g,k-i))]),q=testOne(row,E),ok=!!q.g,kind=r.over.length+"|"+(ok?'fit':'reject');hist[kind]=(hist[kind]||0)+1;let poly=null;if(ok&&r.over.length===0){poly=polygon(r,q.vc);for(let x of poly.cases){let h=[x.low.length,x.b,x.e,x.k,x.veto?1:0].join("|");polyHist[h]=(polyHist[h]||0)+1}}out.push({ii,ok,poly})}return{hist,polyHist,out};