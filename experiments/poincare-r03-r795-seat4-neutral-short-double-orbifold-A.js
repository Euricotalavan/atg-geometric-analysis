function calc(mask){
let E=[],rot={},ports={};function ed(u,v){let id=E.length;E.push({u,v});return id+1}
let roots=[["p","x0","x1","q"],["q","x1","x0","r"]],cap=[];
for(let i=0;i<2;i++){let es=[],seq=roots[i];for(let j=0;j<3;j++){let u=seq[j],v=seq[j+1],e=ed(u,v);es.push(e);if(u[0]==="x")((ports[u]??={})[i]??={}).o=e;else(rot[u]??=[]).push(e);if(v[0]==="x")((ports[v]??={})[i]??={}).i=-e;else(rot[v]??=[]).push(-e)}cap.push(es)}
for(let k=0;k<2;k++){let x="x"+k,a=ports[x][0],b=ports[x][1];rot[x]=mask&(1<<k)?[a.i,b.o,a.o,b.i]:[a.i,b.i,a.o,b.o]}
function faces(E,rot){let next={},f={},F=[];for(let r of Object.values(rot))for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let i=1;i<=E.length;i++)for(let d of [i,-i])if(f[d]===undefined){let q=d,w=[];do{f[q]=F.length;w.push(q);q=next[-q]}while(q!==d);F.push(w)}return {f,F}}
let old=faces(E,rot);if(old.F.length!==3)throw Error("old");
let edges=E.map(e=>({...e})),r=Object.fromEntries(Object.entries(rot).map(([k,v])=>[k,v.slice()]));edges[2].v="qL";edges[3].u="qR";delete r.q;r.qL=[-3];r.qR=[4];
let tips=[[7],[8,9],[10]],ps=[["p"],["qL","qR"],["r"]];for(let j=0;j<3;j++)for(let k=0;k<ps[j].length;k++){let u=ps[j][k],v=ps[j][(k+1)%ps[j].length],id=edges.length+1;edges.push({u,v});r[u].push(id);r[v].push(-id)}
// q port cyclic stem,next,previous; push order at qR currently previous then next
r.qR=[4,9,-8];
let F=faces(edges,r),faceWords=F.F.map(w=>({w,labels:[...new Set(w.filter(e=>Math.abs(e)<=6).map(e=>old.f[e]))]}));if(F.F.length!==6||faceWords.some(x=>x.labels.length>1))throw Error("face");
let T=[],par=new Map(Object.keys(r).map(v=>[v,v]));function f(v){if(par.get(v)!==v)par.set(v,f(par.get(v)));return par.get(v)}for(let e of [8,1,2,3,4,5,6]){let x=f(edges[e-1].u),y=f(edges[e-1].v);if(x!==y){par.set(x,y);T.push(e)}}let gen={},g=2;for(let e=1;e<=6;e++)if(!T.includes(e))gen[e]=g++;for(let j=0;j<3;j++)gen[tips[j].find(e=>!T.includes(e))]=4+j;
let inv=w=>w.slice().reverse().map(x=>-x),red=w=>{let a=[];for(let x of w){if(Math.abs(x)===1)x=1;if(a.length&&(x===-a.at(-1)||x===1&&a.at(-1)===1))a.pop();else a.push(x)}return a},col=w=>w.filter(e=>!T.includes(Math.abs(e))).map(e=>Math.sign(e)*gen[Math.abs(e)]),Y=[[1]],v=[];
for(let es of cap){v=red(v.concat(col(es)));Y.push(red(inv(v).concat([1],v)))}
let sub=w=>red(w.flatMap(e=>Math.abs(e)>=4?(e>0?Y[e-4]:inv(Y[-e-4])):[e]));
let marked=faceWords.filter(x=>x.labels.length).map(x=>({f:x.labels[0],w:sub(col(x.w))})).sort((a,b)=>a.f-b.f);return {mask,old,edges,r,T,gen,capWords:cap.map(col),Y,faceWords,marked}}
return [calc(2),calc(1)].map(x=>({mask:x.mask,T:x.T,gen:x.gen,capWords:x.capWords,Y:x.Y,marked:x.marked,bounded:x.marked.filter(y=>y.f!==0)}));