const C0=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F0=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,21],[13,19,15,28],[14,22,30,18],[17,20,31,23]],v0=(f,i)=>8*(f/6|0)+C0[f%6][(i%4+4)%4],edge=(f,i)=>[v0(f,i),v0(f,i+1)].sort((a,b)=>a-b).join(),OS=[];for(let q of F0)q.forEach((x,i)=>OS[x]=q[(i+2)%4]);const native=[3,3,3,3,3,3,3,3,2,2,2,2];
function testOne(row,E){
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,21],[13,19,15,28],[14,22,30,18],[17,20,31,23]];
const mod=x=>(x%4+4)%4,V=(f,i)=>8*(f/6|0)+C[f%6][mod(i)],face=f=>Array.from({length:4},(_,i)=>V(f,i)),opp=(f,i)=>{for(let g=6*(f/6|0);g<6*(f/6|0)+6;g++)if(g!==f)for(let t=0;t<4;t++)if(V(f,i)===V(g,t+1)&&V(f,i+1)===V(g,t))return[g,t];throw Error('opp')};
let S=[];for(let f=0;f<8;f++){let [c,g,r]=row.P[f];for(let j=0;j<4;j++)S[F[f][j]]=[6*c+g,mod(r+j)]}
const rho=Array.from({length:32},(_,i)=>i<24?3*(i/3|0)+(i+1)%3:i^1);
const U0=Array.from({length:24},(_,i)=>i).filter(i=>!row.P.some(([c,f])=>6*c+f===i)&&!row.external.some(([f,g])=>i===f||i===g));
function rootGroups(verts,edges){let P=new Map(verts.map(v=>[v,v]));function root(x){while(P.get(x)!==x)x=P.get(x);return x}for(let[a,b]of edges)P.set(root(a),root(b));let G=new Map;for(let v of verts){let r=root(v);if(!G.has(r))G.set(r,[]);G.get(r).push(v)}return [...G.values()]}
function state(extra){
 let h1=[];for(let i=0;i<32;i++)h1.push([S[i],1,S[rho[i]],0]);
 for(let[f,g,p]of row.external.concat(extra)){for(let i=0;i<4;i++){let j=face(g).indexOf(p[i]),w=face(g).indexOf(p[(i+1)%4]),sgn=mod(w-j)===1?1:-1;h1.push([[f,i],0,[g,sgn===1?j:w],sgn===1?0:1]);h1.push([[f,i],1,[g,sgn===1?j:w],sgn===1?1:0]);}}
 let rm=new Map,em=new Map,adj=new Map,pe=new Map;
 function ep([f,k],e,s){let v=V(f,k+e),a=(f%6)>>1,b=(opp(f,k)[0]%6)>>1;if(s)b=3-a-b;let g=6*(f/6|0)+2*b+((v>>b)&1),j=face(g).indexOf(v),h=opp(g,mod(j-1))[0]===f?0:1;return 8*g+2*j+h}
 for(let[a,ea,b,eb]of h1){let u=V(a[0],a[1]+ea),v=V(b[0],b[1]+eb),x=a[0]+':'+u,y=b[0]+':'+v,K=[u,v].sort((a,b)=>a-b).join(),D=[x,y].sort().join('|');
 if(x===y||rm.has(x)&&rm.get(x)!==y||rm.has(y)&&rm.get(y)!==x)return {error:'ray'};rm.set(x,y);rm.set(y,x);
 if(em.has(K)&&em.get(K)!==D)return {error:'parallel'};if(!em.has(K)){em.set(K,D);if(!adj.has(u))adj.set(u,[]);if(!adj.has(v))adj.set(v,[]);adj.get(u).push(v);if(u!==v)adj.get(v).push(u)}
 for(let i=0;i<2;i++){let x=ep(a,ea,i),y=ep(b,eb,i);if(x===y||pe.has(x)&&pe.get(x)!==y||pe.has(y)&&pe.get(y)!==x)return {error:'physray'};pe.set(x,y);pe.set(y,x)}}
 let vc=1+Math.max(...row.P.map(x=>x[0]),...extra.flatMap(([f,g])=>[f/6|0,g/6|0])),verts=Array.from({length:8*vc},(_,i)=>i);for(let v of verts)if(!adj.has(v))adj.set(v,[]);
 let groups=rootGroups(verts,[...em.keys()].map(k=>k.split(',').map(Number))).map(vs=>({vs,deg:vs.map(v=>adj.get(v).length+Number(adj.get(v).includes(v))),edge:[...em.keys()].map(k=>k.split(',').map(Number)).filter(([v])=>vs.includes(v))}));
 for(let g of groups){let loop=g.edge.some(([a,b])=>a===b);if(g.vs.length>(loop?2:8)||g.deg.some(d=>d>3))return {error:'upperSize'};
 let pos=new Map;function emb(j,used){if(j===g.vs.length)return true;let u=g.vs[j];for(let v=0;v<(loop?2:8);v++){if(j===0&&v!==0||used&(1<<v))continue;if(adj.get(u).some(w=>w===u?!loop:pos.has(w)&&!loop&&![1,2,4].includes(pos.get(w)^v)))continue;pos.set(u,v);if(emb(j+1,used|(1<<v)))return true;pos.delete(u)}return false}if(!emb(0,0))return {error:'upperFit'};if(g.deg.every(d=>d===3)&&g.vs.length!==(loop?2:8))return{error:'closedUpper'}}
 let pd=new Map;for(let a of pe.keys()){let f=a>>3;if(!pd.has(f))pd.set(f,[]);pd.get(f).push(a)}let pg=rootGroups([...pd.keys()],[...pe].map(([a,b])=>[a>>3,b>>3])),rot=new Map;
 for(let q of pd.values()){q.sort((a,b)=>a-b);for(let i=0;i<q.length;i++)rot.set(q[i],q[(i+1)%q.length])}
 let seen=new Set,b=0;for(let a of pe.keys())if(!seen.has(a)){b++;let z=a;do{seen.add(z);z=rot.get(pe.get(z))}while(z!==a)}let defect=2*pg.length-pd.size+pe.size/2-b;
 if(defect!==0)return {error:'physical',defect};

 let cg=new Map;for(let a=0;a<24*vc;a++)cg.set(a,[]);for(let[a,b]of pe)cg.get(a>>1).push(b>>1);
 let UG=new Set(cg.keys()),paths=[],closedCaps=[];while(UG.size){let x=UG.values().next().value,q=[x];UG.delete(x);for(let v of q)for(let w of cg.get(v))if(UG.delete(w))q.push(w);let op=q.flatMap(v=>[2*v,2*v+1]).filter(v=>!pe.has(v));if(q.length>4||!op.length&&![1,4].includes(q.length)||op.length>2)return {error:'upperCorner'};if(op.length&&q.length===4)paths.push({q,op:op.sort((a,b)=>a-b)});if(!op.length)closedCaps.push(q)}
 if(paths.length){for(let{op}of paths){if(op.length!==2)throw Error('path');}}
 return {groups,pe:[...pe],paths,closedCaps,phys:[pg.length,pd.size,pe.size/2,b],vc,open:Array.from({length:6*vc},(_,i)=>i).filter(i=>!row.P.some(([c,f])=>6*c+f===i)&&!row.external.concat(extra).some(([f,g])=>i===f||i===g))}
}

return state(E);}

function polygon(r,vc){let S=[],SM=new Map;for(let f=0;f<8;f++)for(let i=0;i<4;i++){let s=F0[f][i],a=r.P[f][0],b=(r.P[f][1]+i)%4;S[s]=[a,b];SM.set(a+":"+b,s)}let keys=[...new Set(Array.from({length:6*vc},(_,f)=>Array.from({length:4},(_,i)=>edge(f,i))).flat())],adj=new Map(keys.map(e=>[e,[]])),ends=new Map(keys.map(e=>[e,[]])),used=new Set;
for(let[f,g,k]of r.E)for(let i=0;i<4;i++){let j=(k-i-1+8)%4,a=edge(f,i),b=edge(g,j);adj.get(a).push(b);adj.get(b).push(a);for(let s of [f+":"+i,g+":"+j]){if(used.has(s)||SM.has(s))throw Error("same cap assignment");used.add(s)}}
for(let f=0;f<6*vc;f++)for(let i=0;i<4;i++){let q=f+":"+i;if(!used.has(q))ends.get(edge(f,i)).push(SM.has(q)?SM.get(q):32+4*f+i)}
let G=[],seen=new Set;for(let a of keys){if(adj.get(a).length+ends.get(a).length!==2)throw Error("degree");if(seen.has(a))continue;let q=[a];seen.add(a);for(let x of q)for(let y of adj.get(x))if(!seen.has(y)){seen.add(y);q.push(y)}let ep=q.flatMap(e=>ends.get(e)).sort((a,b)=>a-b);if(ep.some(x=>x<32)){if(ep.length!==2)throw Error("endpoint");G.push({ep,edges:q.sort()})}}
G.sort((a,b)=>a.ep[0]-b.ep[0]);
return finish(r,G);
}
function finish(r,G){let m=Array(32).fill(-1);for(let g of G){let[x,y]=g.ep;if(y<32){m[x]=y;m[y]=x}}if(m.slice(0,24).some((x,i)=>x!==r.mate[i]))throw Error("known high path");for(let i=24;i<32;i++)if(m[i]>=0&&m[i]<24)throw Error("mixed");
let rem=[...Array(8).keys()].map(x=>x+24).filter(x=>m[x]<0),cases=[];
function test(){let seen=new Set,cy=[],g=Array(32);for(let i=0;i<32;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let x of q)for(let y of [m[x],OS[x]])if(!seen.has(y)){seen.add(y);q.push(y)}q.sort((a,b)=>a-b);q.forEach(v=>g[v]=cy.length);cy.push(q)}let eq=[],st=0;for(let n of native){let v=0;for(let i=st;i<st+n;i++)v^=1<<g[i];eq.push(v);st+=n}let P=new Map;for(let v of eq){while(v){let z=v&-v;if(P.has(z))v^=P.get(z);else{P.set(z,v);break}}}let low=[],seen2=new Set;for(let i=24;i<32;i++)if(!seen2.has(i)){let q=[i];seen2.add(i);for(let x of q)for(let y of [m[x],x^1])if(!seen2.has(y)){seen2.add(y);q.push(y)}low.push(q.sort((a,b)=>a-b))}let chi=6-low.length,b=cy.length,e=P.size,k=Math.ceil((chi+b)/2);cases.push({mate:m.slice(24),cycles:cy,eq,low,chi,b,e,k,veto:k>e})}
function perm(a){if(!a.length){test();return}let x=a[0];for(let y of a.slice(1)){m[x]=y;m[y]=x;perm(a.filter(z=>z!==x&&z!==y));m[x]=m[y]=-1}}perm(rem);return{fragments:G,rem,cases}}

let hist={},polyHist={},out=[];for(let [ii,r]of input.pass.entries()){let row={P:r.P.map(([f,k])=>[f/6|0,f%6,k]),external:[]},E=r.E.map(([f,g,k])=>[f,g,[0,1,2,3].map(i=>v0(g,k-i))]),q=testOne(row,E),ok=!q.error,kind=r.over.length+"|"+(q.error||'fit');hist[kind]=(hist[kind]||0)+1;let poly=null;if(ok&&r.over.length===0){poly=polygon(r,q.vc);for(let x of poly.cases){let h=[x.low.length,x.b,x.e,x.k,x.veto?1:0].join("|");polyHist[h]=(polyHist[h]||0)+1}}out.push({ii,ok,poly})}return{hist,polyHist,out};