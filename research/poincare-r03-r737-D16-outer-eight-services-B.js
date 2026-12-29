
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[8,3,15,0],[16,18,10,1],[9,19,17,2],[14,4,11,7],[20,22,13,5],[12,23,21,6]];
const mod=i=>(i%4+4)%4,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i)],A=f=>C[f%6].map(v=>8*(f/6|0)+v),rev=[];
for(let f=0;f<6;f++)for(let k=0;k<4;k++)for(let g=0;g<6;g++)if(g!==f)for(let j=0;j<4;j++)if(V(f,k)===V(g,j+1)&&V(f,k+1)===V(g,j))rev[4*f+k]=[g,j];
const opp=(f,i)=>6*(f/6|0)+rev[4*(f%6)+i][0];
let S=[],rho=[];for(let i=0;i<6;i++){let[c,f,k]=row.P[i];F[i].forEach((a,j)=>S[a]=[6*c+f,mod(k+j)])}
let st=0;for(let n of [8,3,3,2,2,2,2,2]){for(let i=0;i<n;i++)rho[st+i]=st+(i+1)%n;st+=n}
const ord=(a,b)=>a<b?[a,b]:[b,a],ks=(a,b)=>ord(a,b).join('|'),U0=[1,4,7,9,13,15,19,23],pair=(f,g,s,k)=>[f,g,A(g).map((_,i)=>V(g,k+s*i))];
function comp(V,E){let adj=new Map(V.map(v=>[v,[]]));for(let[a,b]of E){adj.get(a).push(b);if(a!==b)adj.get(b).push(a)}let seen=new Set,G=[];for(let x of V)if(!seen.has(x)){let q=[x];seen.add(x);for(let y of q)for(let z of adj.get(y))if(!seen.has(z)){seen.add(z);q.push(z)}G.push(q.sort((a,b)=>a-b))}return [G,adj]}
function port(f,k,e,s){let v=V(f,k+e),a=(f%6)>>1,b=(opp(f,k)%6)>>1;if(s)b=3-a-b;let g=6*(f/6|0)+2*b+((v>>b)&1),j=A(g).indexOf(v),l=Number(opp(g,j)===f);if(!l&&opp(g,mod(j-1))!==f)throw Error('endpoint');return 8*g+2*j+l}
function test(E){const vc=1+Math.max(3,...E.flatMap(([f,g])=>[f/6|0,g/6|0]));
 const R=new Map,P=new Map,GG=new Map;
 function add(M,a,b){if(a===b||M.has(a)&&M.get(a)!==b||M.has(b)&&M.get(b)!==a)return false;M.set(a,b);M.set(b,a);return true}
 function h(a,ea,b,eb){let va=V(a[0],a[1]+ea),vb=V(b[0],b[1]+eb),u=a[0]+':'+va,v=b[0]+':'+vb;
 if(!add(R,u,v))return false;let key=ks(va,vb),id=ks(u,v);if(GG.has(key)&&GG.get(key)!==id)return false;GG.set(key,id);
 for(let s of [0,1])if(!add(P,port(...a,ea,s),port(...b,eb,s)))return false;return true}
 for(let i=0;i<24;i++)if(!h(S[i],1,S[rho[i]],0))return [];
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

const NS=[...Array(8).fill('D'),...Array(3).fill('HA'),...Array(3).fill('HB'),'q0','q0','q1','q1','q2','q2','q3','q3','q4','q4'],initial=new Map(S.map((q,i)=>[q.join(),NS[i]]));
const oppSide=(f,k)=>[opp(f,k),rev[4*(f%6)+k][1]];
function addN(M,f,g,m,z){for(let i=0;i<4;i++){let k=A(g).indexOf(m[(i+1)%4]);M.set([f,i].join(),z+i);M.set([g,k].join(),z+i)}}
row.external.forEach(([f,g,p],i)=>addN(initial,f,g,p,'b'+i+'_'));
let special=new Set(['D','HA','HB']);for(let[Q,start]of [[row.W,8],[row.V,6]])for(let i=start;i<12;i+=2){let a=initial.get(Q[i].join()),b=initial.get(Q[i+1].join());if(a!==b)throw Error('special');special.add(a)}
function low(E){let M=new Map(initial);E.forEach(([f,g,p],i)=>addN(M,f,g,p,'e'+i+'_'));let names=[...new Set(M.values())].filter(z=>!special.has(z)),edges=[],open=new Map(names.map(z=>[z,0]));
 for(let[k,z]of M)if(!special.has(z)){let y=M.get(oppSide(...k.split(',').map(Number)).join());if(special.has(y))return null;if(y===undefined)open.set(z,open.get(z)+1);else edges.push([z,y])}
 let seen=new Set,G=[];for(let z of names)if(!seen.has(z)){let q=[z];seen.add(z);for(let x of q)for(let[a,b]of edges){let y=a===x?b:b===x?a:null;if(y!==null&&!seen.has(y)){seen.add(y);q.push(y)}}let o=q.reduce((s,z)=>s+open.get(z),0);if(q.length>4||q.length===4&&o||!o&&![1,4].includes(q.length))return null;G.push([q.sort(),o])}return G.sort((a,b)=>a[0][0].localeCompare(b[0][0]))}
let initialLow=low([]),old=[];for(let [q,o]of initialLow)if(o){if(q.length!==1||o!==2)throw Error('old path');let z=q[0],r=[];for(let[k,u]of initial)if(u===z){let p=oppSide(...k.split(',').map(Number));if(U0.includes(p[0]))r.push(p)}r.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(r.length!==2)throw Error('old two');old.push([z,r])}
const free=new Map(U0.map(f=>[f,[0,1,2,3].find(i=>U0.includes(opp(f,i)))])),P=new Map,stat={nodes:0,choices:0,forceFit:0,upperPhysFit:0,full:0},out=[];
function getPairs(){
 let match=new Map;
 function insert(f,g,p){if(f===g)return false;let q=A(g).map(v=>A(f)[p.indexOf(v)]),r=[g,...p],s=[f,...q];if(match.has(f)&&match.get(f).join()!==r.join()||match.has(g)&&match.get(g).join()!==s.join())return false;match.set(f,r);match.set(g,s);return true}
 for(let[f,[g,p]]of P)if(!insert(f,g,p))return null;
 // Actual endpoint transport, independent direct side search for forced C native.
 function transported([f,k]){let[g,p]=P.get(f),x=p[k],y=p[(k+1)%4];for(let h=6*(g/6|0);h<6*(g/6|0)+6;h++)if(h!==g)for(let i=0;i<4;i++)if(V(h,i)===x&&V(h,i+1)===y)return[h,i];throw Error('lost side')}
 for(let[z,[a,b]]of old)if(P.has(a[0])&&P.has(b[0])){let[f,k]=transported(a),[g,l]=transported(b),m=null;for(let s of [-1,1])for(let t=0;t<4;t++){let p=A(g).map((_,i)=>V(g,t+s*i));if(p[k]===V(g,l+1)&&p[(k+1)%4]===V(g,l))m=p}if(!m||!insert(f,g,m))return null}
 return [...match].filter(([f,v])=>f<v[0]).map(([f,[g,...p]])=>[f,g,p]).sort((a,b)=>a[0]-b[0]);
}

function lowPath(E){let M=new Map(initial);E.forEach(([f,g,p],i)=>addN(M,f,g,p,'e'+i+'_'));let names=[...new Set(M.values())].filter(z=>!special.has(z)),edges=[],open=new Map(names.map(z=>[z,[]]));
for(let[k,z]of M)if(!special.has(z)){let o=oppSide(...k.split(',').map(Number)),y=M.get(o.join());if(special.has(y))return null;if(y===undefined)open.get(z).push(o);else edges.push([z,y])}
let [G]=comp(names,edges),ans=[];for(let q of G){let op=q.flatMap(z=>open.get(z)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(q.length>4||q.length===4&&op.length||!op.length&&![1,4].includes(q.length))return null;ans.push({q:q.sort(),op})}return ans.sort((a,b)=>a.q[0].localeCompare(b.q[0]));}

function force(op){let data=op.map(e=>{let f=e>>3,t=(e%8)>>1,k=e%2,g=opp(f,k?t:mod(t-1)),v=V(f,t),j=A(g).indexOf(v);return[g,j]});let[[f,i],[g,j]]=data;if(f===g)return null;let map=null;for(let k=0;k<4;k++){let p=A(g).map((_,t)=>V(g,k-t));if(p[i]===V(g,j))map=p}if(!map)throw Error("phase");return[f,g,map]}

const outer=[25,31,61,67,73,74,91,93],N={nodes:0,reject:0,capForce:0,low3:0,ex:0,branch:0,terminal:0},term=[],trace=[],seen=new Set;
function rec(E,step){
 N.nodes++;let q=test(E),L=lowPath(E);if(!q.g||!L){N.reject++;trace.push([step,"reject"]);return}
 let key=JSON.stringify(E.map(([f,g,p])=>f<g?[f,g,p]:[g,f,A(g).map(v=>A(f)[p.indexOf(v)])]).sort((a,b)=>a[0]-b[0]));if(seen.has(key)){trace.push([step,"duplicate"]);return}seen.add(key);
 if(q.paths.length){let path=q.paths[0],e=force(path.op);N.capForce++;if(!e||!q.open.includes(e[0])||!q.open.includes(e[1])){N.reject++;trace.push([step,"capMissing",path.op,e]);return}let x=test(E.concat([e]));if(!x.g||new Map(x.pe).get(path.op[0])!==path.op[1]){N.reject++;trace.push([step,"capFail",path.op,e]);return}trace.push([step,"cap4",path.op,e]);rec(E.concat([e]),step.concat([["cap4",path.op,e]]));return}
 let z=L.find(g=>g.q.length===3);if(z){let[[f,k],[g,l]]=z.op;if(f===g){N.reject++;trace.push([step,"lowSame",f,g]);return}N.low3++;trace.push([step,"low3",f,g,k+l+1]);rec(E.concat([pair(f,g,-1,k+l+1)]),step.concat([["low3",f,g,k+l+1]]));return}
 let gr=q.g,G=new Map,ex=[];gr.forEach(([v,d,e],i)=>{v.forEach(x=>G.set(x,i));ex[i]=v.length===8||v.length===2&&e.some(([a,b])=>a===b)});let f=q.open.find(f=>A(f).some(v=>ex[G.get(v)]));if(f!==undefined){N.ex++;trace.push([step,"ex",f]);let a=A(f);for(let g of q.open)if(g!==f)for(let k=0;k<4;k++){let b=pair(f,g,-1,k);if(a.some((v,i)=>{let x=G.get(v),y=G.get(b[2][i]);return (ex[x]||ex[y])&&x!==y}))continue;rec(E.concat([b]),step.concat([["ex",f,g,k]]))}return}
 f=outer.find(f=>q.open.includes(f));if(f===undefined){N.terminal++;trace.push([step,"terminal"]);term.push({E,step,vc:q.vc,open:q.open,groups:gr,low:L,path:q.paths});return}
 N.branch++;trace.push([step,"branch",f]);for(let g of q.open)if(g!==f)for(let k=0;k<4;k++)rec(E.concat([pair(f,g,-1,k)]),step.concat([["internal",f,g,k]]));rec(E.concat([pair(f,6*q.vc,-1,0)]),step.concat([["external",f,6*q.vc,0]]))
}
rec(start.E,[]);return {N,term,trace};