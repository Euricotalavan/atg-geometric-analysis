const specs=[[2,4,4],[3,3,4]],out={};
for(const ds of specs){const v=[],rho=[];let base=0;for(let i=0;i<3;i++){for(let j=0;j<ds[i];j++){v.push(i);rho.push(base+(j+1)%ds[i])}base+=ds[i]}
const tau=Array(10).fill(-1),rec=()=>{let a=tau.indexOf(-1);if(a>=0){for(let b=a+1;b<10;b++)if(tau[b]===-1){tau[a]=b;tau[b]=a;rec();tau[a]=tau[b]=-1}return;}
const seenV=new Set([0]);for(let i=0;i<3;i++)for(let j=0;j<10;j++)if(seenV.has(v[j]))seenV.add(v[tau[j]]);if(seenV.size!==3)return;
const visited=Array(10).fill(false);let F=[],C=[];for(let j=0;j<10;j++)if(!visited[j]){const cyc=[];let x=j;do{visited[x]=true;cyc.push(x);x=rho[tau[x]]}while(x!==j);if(cyc.length===6&&!F.length)F=cyc;else if(cyc.length===4&&!C.length)C=cyc;else return;}if(!F.length||!C.length)return;
let E=[0,1,2].map(i=>[v[F[i]],v[F[i+3]]].sort().join('')).sort().join('/'),Cpair=[0,1].map(i=>[v[C[i]],v[C[i+2]]].sort().join('')).sort().join('/'),Fpar=[0,1].map(i=>[v[F[i]],v[F[i+2]],v[F[i+4]]].sort().join('')).sort().join('/');let k=E+'|'+Cpair+'|'+Fpar;
out[ds.join(',')].cnt++;out[ds.join(',')].hist[k]=(out[ds.join(',')].hist[k]||0)+1;out[ds.join(',')].keys.push(tau.join(''));
};out[ds.join(',')]={cnt:0,hist:{},keys:[]};rec();out[ds.join(',')].keys.sort();}
return out;