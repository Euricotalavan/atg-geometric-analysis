const rev=d=>d[0]==="+"?"-"+d.slice(1):"+"+d.slice(1),sn=d=>Number(d.slice(1))*(d[0]==="+"?1:-1);
function walks(E,R){let nxt={},f={},F=[];for(let r of Object.values(R))for(let j=0;j<r.length;j++)nxt[r[j]]=r[(j+1)%r.length];for(let i=1;i<=E.length;i++)for(let d of ["+"+i,"-"+i])if(f[d]===undefined){let w=[],q=d;do{f[q]=F.length;w.push(q);q=nxt[rev(q)]}while(q!==d);F.push(w)}return {F,f}}
function calc(mask){let E=[["p","x0"],["x0","x1"],["x1","q"],["q","x1"],["x1","x0"],["x0","r"]],R={};E.forEach(([u,v],i)=>{let d=String(i+1);(R[u]??=[]).push("+"+d);(R[v]??=[]).push("-"+d)});
R.x0=mask&1?["-1","+6","+2","-5"]:["-1","-5","+2","+6"];R.x1=mask&2?["-2","+5","+3","-4"]:["-2","-4","+3","+5"];let old=walks(E,R);
let e=E.map(x=>x.slice()),r=Object.fromEntries(Object.entries(R).map(([k,v])=>[k,v.slice()]));e[2][1]="qL";e[3][0]="qR";delete r.q;r.qL=["-3"];r.qR=["+4"];
let ps=[["p"],["qL","qR"],["r"]],tips=[];for(let p of ps){let ids=[];for(let k=0;k<p.length;k++){ids.push(e.length+1);e.push([p[k],p[(k+1)%p.length]])}tips.push(ids);for(let k=0;k<p.length;k++)r[p[k]].push("+"+ids[k],"-"+ids[(k+p.length-1)%p.length])}
let F=walks(e,r),faceWords=F.F.map(w=>({w:w.map(sn),labels:[...new Set(w.filter(d=>Math.abs(sn(d))<=6).map(d=>old.f[d]))]}));if(F.F.length!==6||faceWords.some(x=>x.labels.length>1))throw Error("face");
let groups=new Map(Object.keys(r).map((v,i)=>[v,i])),T=[];for(let id of [tips[1][0],1,2,3,4,5,6]){let [u,v]=e[id-1],a=groups.get(u),b=groups.get(v);if(a===b)continue;T.push(id);for(let [k,c]of groups)if(c===b)groups.set(k,a)}
let gen={},n=2;for(let i=1;i<=6;i++)if(!T.includes(i))gen[i]=n++;for(let i=0;i<3;i++)gen[tips[i].find(x=>!T.includes(x))]=4+i;
let inv=w=>w.slice().reverse().map(x=>-x),red=w=>w.reduce((s,x)=>{if(x===-1)x=1;if(s.length&&(s.at(-1)===-x||s.at(-1)===1&&x===1))s.pop();else s.push(x);return s},[]),col=w=>w.flatMap(d=>T.includes(Math.abs(d))?[]:[Math.sign(d)*gen[Math.abs(d)]]);
let caps=[[1,2,3],[4,5,6]],capWords=caps.map(col),Y=[[1]],v=[];for(let w of capWords){v=red(v.concat(w));Y.push(red(inv(v).concat([1],v)))}let sub=w=>red(w.flatMap(e=>Math.abs(e)>=4?e>0?Y[e-4]:inv(Y[-e-4]):[e])),marked=faceWords.filter(x=>x.labels.length).map(x=>({f:x.labels[0],w:sub(col(x.w))})).sort((a,b)=>a.f-b.f);
return {mask,T,gen,capWords,Y,marked,bounded:marked.filter(x=>x.f!==0)}}
return [calc(2),calc(1)];