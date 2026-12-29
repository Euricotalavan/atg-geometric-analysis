const C0=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F0=[[0,4,15,13],[1,6,10,3],[2,14,20,8],[5,11,23,17],[7,18,22,9],[12,16,21,19]],v0=(f,k)=>8*(f/6|0)+C0[f%6][(k%4+4)%4],face0=f=>Array.from({length:4},(_,i)=>v0(f,i)),nbr=[],out=[],hist={};
for(let f=0;f<6;f++)for(let i=0;i<4;i++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(v0(f,i)===v0(g,j+1)&&v0(f,i+1)===v0(g,j))nbr[4*f+i]=[g,j];
let opposite=(f,k)=>{let[g,j]=nbr[4*(f%6)+k];return[6*(f/6|0)+g,j]};
function testOne(row,E){
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,4,15,13],[1,6,10,3],[2,14,20,8],[5,11,23,17],[7,18,22,9],[12,16,21,19]];
const mod=i=>(i%4+4)%4,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i)],A=f=>C[f%6].map(v=>8*(f/6|0)+v),rev=[];
for(let f=0;f<6;f++)for(let k=0;k<4;k++)for(let g=0;g<6;g++)if(g!==f)for(let j=0;j<4;j++)if(V(f,k)===V(g,j+1)&&V(f,k+1)===V(g,j))rev[4*f+k]=[g,j];
const opp=(f,i)=>6*(f/6|0)+rev[4*(f%6)+i][0];
let S=[],rho=[];for(let i=0;i<6;i++){let[c,f,k]=row.P[i];F[i].forEach((a,j)=>S[a]=[6*c+f,mod(k+j)])}
let st=0;for(let n of [3,3,3,3,3,3,3,3]){for(let i=0;i<n;i++)rho[st+i]=st+(i+1)%n;st+=n}
const ord=(a,b)=>a<b?[a,b]:[b,a],ks=(a,b)=>ord(a,b).join('|'),U0=[1,4,7,9,13,15,19,23],pair=(f,g,s,k)=>[f,g,A(g).map((_,i)=>V(g,k+s*i))];
function comp(V,E){let adj=new Map(V.map(v=>[v,[]]));for(let[a,b]of E){adj.get(a).push(b);if(a!==b)adj.get(b).push(a)}let seen=new Set,G=[];for(let x of V)if(!seen.has(x)){let q=[x];seen.add(x);for(let y of q)for(let z of adj.get(y))if(!seen.has(z)){seen.add(z);q.push(z)}G.push(q.sort((a,b)=>a-b))}return [G,adj]}
function port(f,k,e,s){let v=V(f,k+e),a=(f%6)>>1,b=(opp(f,k)%6)>>1;if(s)b=3-a-b;let g=6*(f/6|0)+2*b+((v>>b)&1),j=A(g).indexOf(v),l=Number(opp(g,j)===f);if(!l&&opp(g,mod(j-1))!==f)throw Error('endpoint');return 8*g+2*j+l}
function test(E){const vc=1+Math.max(...row.P.map(x=>x[0]),...E.flatMap(([f,g])=>[f/6|0,g/6|0]));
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


return test(E);}
for(let [ii,r]of input.pass.entries()){let S=[];for(let f=0;f<6;f++)for(let j=0;j<4;j++)S[F0[f][j]]=[r.P[f][0],(r.P[f][1]+j)%4];let E=[],seen=new Map;
for(let i=0;i<24;i++){let j=r.mate[i];if(j<i)continue;let[a,k]=opposite(...S[i]),[b,l]=opposite(...S[j]);if(a===b)throw Error("same cap");let offset=[0,1,2,3].find(z=>v0(b,z-k)===v0(b,l+1)&&v0(b,z-k-1)===v0(b,l));let p=Array.from({length:4},(_,i)=>v0(b,offset-i));let u=face0(b).map(v=>face0(a)[p.indexOf(v)]);if(seen.has(a)){if(JSON.stringify(seen.get(a))!==JSON.stringify([b,p]))throw Error("inconsistent");continue}if(seen.has(b))throw Error("repeat");seen.set(a,[b,p]);seen.set(b,[a,u]);E.push(a<b?[a,b,p]:[b,a,u]);}E.sort((a,b)=>a[0]-b[0]);
let row={P:r.P.map(([f,k])=>[f/6|0,f%6,k]),external:[]},q=testOne(row,E),ok=!!q.g,kind=ok?'fit':'reject';hist[kind]=(hist[kind]||0)+1;out.push({ii,E,ok})}
return{hist,out};