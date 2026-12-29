// Native-labelled retained 2,3,5 inputs, exact all opposite-color matchings.
// Input rows are the stage-one A.noSelf array of [tau0Key, type].
const degrees=[2,3,5,4,2,2,2,2],v=[],rho=[];let base=0;
for(let i=0;i<degrees.length;i++){for(let j=0;j<degrees[i];j++){v.push(i);rho.push(base+(j+1)%degrees[i])}base+=degrees[i]}
const out={rows:[],rawSurvivors:[]};
for(const [key,reg] of rows){const tau0=[...key].map(Number),seen=new Set,cyc=[];
for(let i=0;i<10;i++)if(!seen.has(i)){let c=[],j=i;do{seen.add(j);c.push(j);j=rho[tau0[j]]}while(j!==i);cyc.push(c)}
const F=cyc.find(c=>c.length===6),C=cyc.find(c=>c.length===4),Cs=new Set(C),Os=new Set([10,11,12,13]),fixed=Array(22).fill(-1);
for(let i=0;i<3;i++){fixed[F[i]]=F[i+3];fixed[F[i+3]]=F[i]}
const row={key,F,C,counts:[]};
for(let colorO=0;colorO<2;colorO++){
let c=[1,1,0,colorO,1,1,1,1],nplus=(11-5-(colorO===0?4:0))/2;for(let i=0;i<nplus;i++)c[4+i]=0;
let P=[],M=[];for(let i=0;i<22;i++)if(fixed[i]<0)(c[v[i]]===0?P:M).push(i);if(P.length!==8||M.length!==8)throw Error("color");
let tau=fixed.slice(),R={total:0,noCC:0,max1CO:0,connected:0,sphere:0,connectedCapHist:{}};
function run(j,unused,cc,nOC){if(j===P.length){R.total++;if(cc)return;R.noCC++;if(nOC>1)return;R.max1CO++;
let reach=new Set([0]);for(let t=0;t<8;t++)for(let i=0;i<22;i++)if(reach.has(v[i]))reach.add(v[tau[i]]);if(reach.size!==8)return;R.connected++;
let seen=Array(22).fill(false),cycles=[];for(let i=0;i<22;i++)if(!seen[i]){let a=i,cd=[];do{seen[a]=true;cd.push(a);a=rho[tau[a]]}while(a!==i);cycles.push(cd)}
const rim=cycles.map(c=>c.length).sort((a,b)=>a-b).join();R.connectedCapHist[rim]=(R.connectedCapHist[rim]||0)+1;
if(rim==="4,4,4,4,6"){R.sphere++;out.rawSurvivors.push([key,colorO,tau.join(",")])}return}
const a=P[j];for(let k=0;k<unused.length;k++){let b=unused[k];tau[a]=b;tau[b]=a;run(j+1,unused.slice(0,k).concat(unused.slice(k+1)),cc||Cs.has(a)&&Cs.has(b),nOC+(Cs.has(a)&&Os.has(b)||Cs.has(b)&&Os.has(a)?1:0));tau[a]=tau[b]=-1;}}
run(0,M,false,0);row.counts.push(R);
}out.rows.push(row);}return out;