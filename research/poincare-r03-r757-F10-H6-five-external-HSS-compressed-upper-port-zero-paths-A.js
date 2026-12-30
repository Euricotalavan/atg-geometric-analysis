
let Q=Function("maps",stateSource)(maps),{R,V,P,ports,open,states}=Q,keys=[...states].sort();
function pairs(A){if(!A.length)return[[]];let [a,...R]=A,O=[];for(let b of R)for(let Q of pairs(R.filter(c=>c!==b)))O.push([[a,b],...Q]);return O}
let port=new Int8Array(38).fill(-1);ports.forEach((A,i)=>A.forEach(d=>port[d]=i));
let MP=pairs(open).map(p=>({p,z:[-1,...p.flatMap(([a,b],i)=>port[a]!==port[b]?[i]:[])],E:new Int8Array(38).fill(-1)}));for(let M of MP)M.p.forEach(([a,b],i)=>M.E[a]=M.E[b]=i);
let stats={states:states.size,match:0,theta:0,normal:0,assign:0},pass=[],si=0,h=new Int8Array(38),T=new Int8Array(18),highEnd=new Int8Array(6),hv=new Int8Array(18),pop=Array.from({length:16},(_,i)=>i.toString(2).split('1').length-1);
function feasible(base,mask,target,z){let diff=target-base,n=pop[mask],zero=z>=0&&(mask>>z&1);let k=n-Number(zero);return diff>=k&&(k>0||diff===0)}
for(let key of keys){
 for(let i=0;i<38;i++)h[i]=key.charCodeAt(i)-66;

 for(let mi=0;mi<MP.length;mi++){let M=MP[mi],{p,z,E:X}=M;stats.match++;for(let [a,b]of p)h[a]=b,h[b]=a;
  T.fill(-1);T[0]=T[1]=0;hv.fill(0);let L=[],masks=[],ok=true;
  for(let a=0;a<3;a++){let j=a,steps=0,mask=0;for(;;){if(X[j]>=0)mask|=1<<X[j];j=h[j];steps++;if(j<6)break;let v=V[j];if(hv[v]||steps>=3){ok=false;break}hv[v]=1;T[v]=0;j=R[j]}if(!ok||j<3){ok=false;break}highEnd[a]=j;highEnd[j]=a;L.push(steps);masks.push(mask)}
  if(!ok||new Set(highEnd.slice(0,3)).size!==3||!L.includes(1))continue;
  let k=0,S=0;for(let d=0;d<6;d++)if(!(S>>d&1)){let j=d;k++;do{S|=1<<j;j=R[highEnd[j]]}while(j!==d)}if(k!==3)continue;stats.theta++;
  let nT=1,N=[],NN=[];
  for(let v=2;v<18;v++)if(T[v]<0){let d=6+2*(v-2),j=d,mask=0,len=0;do{let w=V[j];if(T[w]>=0){ok=false;break}T[w]=nT;len++;if(X[j]>=0)mask|=1<<X[j];j=R[h[j]];if(len>4){ok=false;break}}while(j!==d);if(!ok)break;N.push(len);NN.push(mask);nT++}if(!ok)continue;stats.normal++;
  let zs=[];for(let zz of z){let high=false;for(let a=0;a<3;a++)if(L[a]===1&&L.every((x,i)=>feasible(x,masks[i],i===a?1:3,zz))){high=true;break}if(!high)continue;let mono=0,valid=true;for(let j=0;j<N.length;j++){if(feasible(N[j],NN[j],4,zz))continue;if(feasible(N[j],NN[j],1,zz))mono++;else{valid=false;break}}if(valid&&mono<=4)zs.push(zz)}if(!zs.length)continue;stats.assign++;
  pass.push([si,mi,zs,L,masks,N,NN]);
 }si++;
}
return{init:Q.stats,C:Q.C,ports,statesSha:hash(keys.join("\n")),out:{states:stats.states,match:stats.match,theta:stats.theta,normal:stats.normal,assign:stats.assign},pass}
