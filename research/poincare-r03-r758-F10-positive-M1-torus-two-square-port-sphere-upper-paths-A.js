
let Q=Function("maps","nativeSource","cfg",stateSource)(maps,nativeSource,cfg),{R,V,ports,open,states,high}=Q,keys=[...states].sort(),HS=new Set(high),HN=new Set(high.map(i=>V[i])),start=Array(18).fill(-1);for(let d=0;d<38;d++)if(start[V[d]]<0)start[V[d]]=d;
function match(A){if(!A.length)return[[]];let [a,...L]=A,O=[];for(let b of L)for(let W of match(L.filter(i=>i!==b)))O.push([[a,b],...W]);return O}
let port=new Int8Array(38).fill(-1);ports.forEach((L,i)=>L.forEach(d=>port[d]=i));
let M=match(open).map(p=>{let X=new Int8Array(38).fill(-1),z=[-1];p.forEach(([a,b],i)=>{X[a]=X[b]=i;if(port[a]!==port[b])z.push(i)});return{p,X,z}});
let out={states:states.size,match:0,highShape:0,normalShape:0,assign:0},pass=[],h=new Int8Array(38),T=new Int8Array(18),H=new Int8Array(38),pop=Array.from({length:16},(_,i)=>i.toString(2).split('1').length-1);
function fit(base,mask,target,z){let q=pop[mask]-Number(z>=0&&!!(mask>>z&1)),d=target-base;return d>=q&&(q>0||d===0)}
for(let [si,key]of keys.entries()){for(let i=0;i<38;i++)h[i]=key.charCodeAt(i)-66;
for(let [mi,{p,X,z}] of M.entries()){out.match++;for(let[a,b]of p)h[a]=b,h[b]=a;T.fill(-1);for(let v of HN)T[v]=0;H.fill(-1);let edges=[],bad=false;
for(let a of high)if(H[a]<0){let j=a,n=0,k=0;for(;;){if(X[j]>=0)k|=1<<X[j];j=h[j];n++;if(HS.has(j))break;let v=V[j];if(T[v]>=0||n>=3){bad=true;break}T[v]=0;j=R[j]}if(bad||H[j]>=0||a===j){bad=true;break}H[a]=j;H[j]=a;edges.push({a,b:j,n,k,loop:V[a]===V[j]})}
if(bad||edges.length!==3)continue;let loops=edges.filter(e=>e.loop).length;if(loops!==0&&loops!==2)continue;
let seen=new Set,f=0;for(let d of high)if(!seen.has(d)){let j=d;f++;do{seen.add(j);j=R[H[j]]}while(j!==d)}if(f!==3)continue;let targets=loops?[edges.map(e=>e.loop?1:2)]:[[1,3,3],[3,1,3],[3,3,1]];targets=targets.filter(A=>A.every((n,i)=>n>=edges[i].n));if(!targets.length)continue;out.highShape++;
let N=[],NM=[],nT=1;for(let v=0;v<18;v++)if(T[v]<0){let d=start[v],j=d,len=0,mask=0;do{let w=V[j];if(T[w]>=0){bad=true;break}T[w]=nT;len++;if(X[j]>=0)mask|=1<<X[j];j=R[h[j]];if(len>4){bad=true;break}}while(j!==d);if(bad)break;N.push(len);NM.push(mask);nT++}if(bad)continue;out.normalShape++;
let zs=[];for(let q of z){if(!targets.some(A=>A.every((n,i)=>fit(edges[i].n,edges[i].k,n,q))))continue;let mono=loops?1:0,ok=true;for(let i=0;i<N.length;i++){if(fit(N[i],NM[i],4,q))continue;if(fit(N[i],NM[i],1,q))mono++;else{ok=false;break}}if(ok&&mono<=4)zs.push(q)}if(zs.length){out.assign++;pass.push([si,mi,zs])}
}}
return{init:Q.stats,C:Q.C,ports,statesSha:hash(keys.join('\n')),out,pass}