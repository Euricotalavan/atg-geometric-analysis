// R732 intrinsic unmarked M2 r2 actual ribbon necessity. A all perfect mate recursion.
const tables=[];
function trace(deg){
 const n=8,rho=[],nd=[];let p=0;deg.forEach((d,i)=>{for(let j=0;j<d;j++){rho[p+j]=p+(j+1)%d;nd[p+j]=i}p+=d});
 let m=Array(n).fill(-1),cnt=[0,0,0],raw=[],pass=[];
 function check(){
  cnt[0]++;let key=m.join(","),stage=0;
  if(m.some((x,i)=>nd[x]!==nd[i])){cnt[1]++;stage=1;let seen=new Set,F=[],cl=[];
   for(let i=0;i<n;i++)if(!seen.has(i)){let f=[],x=i;do{seen.add(x);cl[x]=F.length;f.push(x);x=rho[m[x]]}while(x!==i);F.push(f)}
   if(F.length===2&&F.every(f=>f.length===4)){cnt[2]++;stage=2;let edges=[];
    for(let i=0;i<n;i++)if(i<m[i])edges.push([i,m[i],nd[i],nd[m[i]],cl[i],cl[m[i]]]);
    pass.push({key,m:m.slice(),F,edges,nativeLoops:edges.filter(x=>x[2]===x[3]).length,dualLoops:edges.filter(x=>x[4]===x[5]).length});
   }
  }raw.push([key,stage]);
 }
 function rec(){let i=m.indexOf(-1);if(i<0){check();return}for(let j=i+1;j<n;j++)if(m[j]<0){m[i]=j;m[j]=i;rec();m[j]=m[i]=-1}}rec();
 raw.sort((a,b)=>a[0].localeCompare(b[0]));pass.sort((a,b)=>a.key.localeCompare(b.key));return{deg,cnt,raw,pass}
}
return [[6,2],[5,3],[4,4]].map(trace);