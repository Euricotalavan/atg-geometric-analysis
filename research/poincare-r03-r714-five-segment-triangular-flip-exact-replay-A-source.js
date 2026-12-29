function run(rows,input){
const key=(idx,ord)=>JSON.stringify([idx,ord]), map=new Map(rows.map((r,i)=>[key(r.idx,r.ord),i]));
function between(a,x,b){return a<b?a<x&&x<b:a<x||x<b}
function triangles(r){
 const {o,E}=input[r.idx],c=E.length,N=30+4*c,pos=[];o.forEach((x,i)=>pos[x]=i);
 const alpha=Array(N).fill(-1),sigma=Array(N).fill(-1);
 const pair=(a,b)=>{alpha[a]=b;alpha[b]=a};
 for(let i=0;i<10;i++){let x=o[i],y=o[(i+1)%10];pair(3*x+1,3*y);sigma[3*x]=3*x+1;sigma[3*x+1]=3*x+2;sigma[3*x+2]=3*x;}
 const crossIn=(j,a)=>30+4*j+2*E[j].indexOf(a);
 for(let j=0;j<c;j++){const [a,b]=E[j],d=30+4*j;let s=between(pos[2*a],pos[2*b],pos[2*a+1])?[d,d+2,d+1,d+3]:[d,d+3,d+1,d+2];s.forEach((x,i)=>sigma[x]=s[(i+1)%4]);}
 for(let a=0;a<5;a++){let p=3*(2*a)+2;for(let j of r.ord[a]){let d=crossIn(j,a);pair(p,d);p=d+1;}pair(p,3*(2*a+1)+2)}
 let visited=new Set(),ts=[];
 for(let d=0;d<N;d++)if(!visited.has(d)){let D=[],x=d;do{D.push(x);visited.add(x);x=sigma[alpha[x]]}while(x!==d);if(D.length===3&&D.every(x=>x>=30)){let jjs=D.map(x=>Math.floor((x-30)/4));if(new Set(jjs).size!==3)throw Error("weird triangle");ts.push(jjs.sort((a,b)=>a-b));}}
 return ts.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))
}
const k=r=>r.P.reduce((s,p)=>s+p.v.length-2,0);
const adj=rows.map(r=>triangles(r).map(js=>{
 let ord=r.ord.map(p=>p.slice());
 for(let a=0;a<5;a++){const ii=ord[a].map((j,i)=>js.includes(j)?i:-1).filter(i=>i>=0);if(!ii.length)continue;if(ii.length!==2||ii[1]!==ii[0]+1)throw Error("wrong face arcs");[ord[a][ii[0]],ord[a][ii[1]]]=[ord[a][ii[1]],ord[a][ii[0]]];}
 return {js,to:map.get(key(r.idx,ord))};}));
if(adj.some(x=>x.some(y=>y.to===undefined)))throw Error("missing target");
let out=[],hist={};for(let i=0;i<rows.length;i++)if(k(rows[i])===5){let Q=[{i,d:0,path:[]}],S=new Set([i]),hit;while(Q.length){let a=Q.shift();if(k(rows[a.i])<=4){hit=a;break}for(let ed of adj[a.i])if(!S.has(ed.to)){S.add(ed.to);Q.push({i:ed.to,d:a.d+1,path:[...a.path,ed]})}}
if(!hit){hist.none=(hist.none||0)+1;out.push({i,hit:null});}else{hist[hit.d]=(hist[hit.d]||0)+1;out.push({i,hit});}}
return {adj,out,hist,directed:adj.reduce((n,x)=>n+x.length,0)};}
return run(rows,input);