// Native-labelled exact necessary ribbon register; all 945 perfect pairings per list.
const lists=[[2,2,6],[2,3,5],[2,4,4],[3,3,4]],out={};
for(const ds of lists){const v=[],rho=[];let base=0;for(let i=0;i<3;i++){for(let j=0;j<ds[i];j++){v.push(i);rho.push(base+(j+1)%ds[i])}base+=ds[i]}
const R={matchings:0,count:0,hist:{},raw:[],noSelf:[]};const tau=Array(10).fill(-1);
function run(){let a=tau.indexOf(-1);if(a>=0){for(let b=a+1;b<10;b++)if(tau[b]<0){tau[a]=b;tau[b]=a;run();tau[a]=tau[b]=-1}return}R.matchings++;
let reached=new Set([0]);for(let p=0;p<3;p++)for(let j=0;j<10;j++)if(reached.has(v[j]))reached.add(v[tau[j]]);if(reached.size!==3)return;
const cycles=[],seen=Array(10).fill(false);for(let i=0;i<10;i++)if(!seen[i]){let c=[],j=i;do{seen[j]=true;c.push(j);j=rho[tau[j]]}while(j!==i);cycles.push(c)}
if(cycles.map(c=>c.length).sort((a,b)=>a-b).join()!=="4,6")return;
const F=cycles.find(c=>c.length===6),C=cycles.find(c=>c.length===4),E=[0,1,2].map(i=>[v[F[i]],v[F[i+3]]].sort().join("")).sort(),CP=[0,1].map(i=>[v[C[i]],v[C[i+2]]].sort().join("")).sort(),key=E.join("/")+"|"+CP.join("/");
R.count++;R.hist[key]=(R.hist[key]||0)+1;R.raw.push([tau.join(""),key]);if(E.every(e=>e[0]!==e[1]))R.noSelf.push([tau.join(""),key]);
}run();out[ds.join()]=R;}return out;