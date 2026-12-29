function main(){
const specs=[[2,2,6],[2,3,5],[2,4,4],[3,3,4]], out={};
for(const spec of specs){
 const v=[],rho=[];let n=0;for(let i=0;i<3;i++){let d=spec[i];for(let k=0;k<d;k++){v.push(i);rho.push(n+(k+1)%d)}n+=d}
 let tau=Array(n).fill(-1),cnt=0,hist={},raw=[];
 function rec(){let i=tau.indexOf(-1);if(i<0){
 let s=new Set([0]);for(let k=0;k<3;k++)for(let d=0;d<n;d++)if(s.has(v[d]))s.add(v[tau[d]]);if(s.size!==3)return;
 let q=Array(n).fill(-1),L=[],R=[];for(let d=0;d<n;d++)if(q[d]<0){let x=d,f=[];do{q[x]=L.length;f.push(x);x=rho[tau[x]];}while(x!==d);L.push(f.length);R.push(f)}
 if(L.slice().sort((a,b)=>a-b).join(',')!=='4,6')return;cnt++;
 let key=spec.map((d,i)=>d===2?v.flatMap((a,k)=>a===i?[L[q[k]]]:[]).sort().join(''):'').filter(Boolean).join('/');
 hist[key]=(hist[key]||0)+1;raw.push([tau.join(''),key]);return}
 for(let j=i+1;j<n;j++)if(tau[j]<0){tau[i]=j;tau[j]=i;rec();tau[i]=tau[j]=-1}}
 rec();out[spec.join(',')]={cnt,hist,raw}
}
return out;}return main();