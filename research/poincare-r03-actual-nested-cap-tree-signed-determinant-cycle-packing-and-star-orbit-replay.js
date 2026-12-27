/* R650 exact integer replay for nested cap tree determinant. No topology realization assumed. */
function detBareiss(A){
  A=A.map(r=>r.slice()); const n=A.length; if(n===0)return 1;
  let sign=1,prev=1;
  for(let k=0;k<n-1;k++){
    let r=k;while(r<n&&A[r][k]===0)r++;
    if(r===n)return 0;
    if(r!==k){[A[k],A[r]]=[A[r],A[k]];sign=-sign;}
    const pivot=A[k][k];
    for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
      const x=A[i][j]*pivot-A[i][k]*A[k][j];
      if(x%prev!==0)throw Error('nonintegral Bareiss');
      A[i][j]=x/prev;
    }
    for(let i=k+1;i<n;i++)A[i][k]=0;
    prev=pivot;
  }
  return sign*A[n-1][n-1];
}
function makeM(par,tau){
 const n=par.length,M=Array.from({length:n},()=>Array(n).fill(0));
 for(let j=0;j<n;j++)for(let v=tau[j];v>=0;v=par[v])M[v][j]=1;
 return M;
}
function mats(par,tau,eps){
 const n=par.length,M=makeM(par,tau);
 const A=M.map((r,i)=>r.map((x,j)=>x+(i===j?eps[i]:0)));
 const T=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>
    Number(i===j)-Number(i===par[j])+Number(i===tau[j])*eps[j]));
 return {A,T};
}
function cycles(par,tau,eps){
 const n=par.length,out=[];
 const edges=Array.from({length:n},(_,v)=>[
     ...(par[v]>=0?[{to:par[v],q:1}]:[]),
     {to:tau[v],q:-eps[v]}
 ]);
 for(let s=0;s<n;s++){
   function dfs(v,mask,prod){
     for(const edge of edges[v]){
       const to=edge.to;
       if(to===s)out.push({mask,w:-prod*edge.q});
       else if(to>s&&!(mask&(1<<to)))dfs(to,mask|(1<<to),prod*edge.q);
     }
   }
   dfs(s,1<<s,1);
 }
 return out;
}
function packs(cys){
 let dp=new Map([[0,[1,1]]]);
 for(const c of cys){
   const next=new Map([...dp].map(([m,x])=>[m,x.slice()]));
   for(const [m,[sum,cnt]] of dp){
     if(m&c.mask)continue;
     const nm=m|c.mask,arr=next.get(nm)||[0,0];
     arr[0]+=sum*c.w;arr[1]+=cnt;next.set(nm,arr);
   }
   dp=next;
 }
 return [...dp.values()].reduce(([s,c],[x,y])=>[s+x,c+y],[0,0]);
}
function eachArray(n,choices,fn,prefix=[]){
 if(prefix.length===n){fn(prefix);return;}
 for(const x of choices(prefix.length))eachArray(n,choices,fn,[...prefix,x]);
}
function epsList(n,fn){eachArray(n,()=>[-1,1],fn);}
let generals=[];
for(let n=1;n<=4;n++){
 let total=0,unit=0,odd=0,magnitude=0;
 eachArray(n,i=>i===0?[-1]:Array.from({length:i},(_,j)=>j),par=>{
  eachArray(n,()=>Array.from({length:n},(_,j)=>j),tau=>{
   epsList(n,eps=>{
    const {A,T}=mats(par,tau,eps),d=detBareiss(A),t=detBareiss(T);
    const [sum,cnt]=packs(cycles(par,tau,eps));
    if(t!==sum||Math.abs(d)!==Math.abs(t)||((Math.abs(t)%2)!==(cnt%2)))throw Error('general mismatch');
    total++;if(Math.abs(d)===1)unit++;if(Math.abs(d)%2)odd++;
    magnitude=Math.max(magnitude,Math.abs(d));
   });
  });
 });
 generals.push({n,total,unit,odd,maxAbs:magnitude});
}
console.log(JSON.stringify({generic:generals}));
let stars=[];
for(let n=1;n<=6;n++){
 const par=[-1,...Array(n-1).fill(0)];
 let placements=0,allOrbit=0,unitPlacements=0,oddPlacements=0,tests=0,unitTests=0,oddTests=0,maxAbs=0,bothRootModes=[0,0];
 eachArray(n,()=>Array.from({length:n},(_,j)=>j),tau=>{
  const indeg=Array(n).fill(0);for(const v of tau)indeg[v]++;
  if(indeg[0]>1||indeg.slice(1).some(x=>x===0))return;
  placements++;bothRootModes[indeg[0]]++;
  const orbit=[],seen=new Map();let v=0;
  while(!seen.has(v)){seen.set(v,orbit.length);orbit.push(v);v=tau[v];}
  const l=seen.get(v),m=orbit.length;
  if(m===n)allOrbit++;
  let u=false,o=false;
  epsList(n,eps=>{
   const {A,T}=mats(par,tau,eps),d=detBareiss(A),t=detBareiss(T);
   if(Math.abs(d)!==Math.abs(t))throw Error('star transform');
   if(m===n){
    const p=[1];for(const x of orbit)p.push(-eps[x]*p[p.length-1]);
    const sum=(a,b)=>p.slice(a,b+1).reduce((s,x)=>s+x,0);
    const form=l===0?1-sum(1,n):(1-p[n]/p[l])*(1-sum(1,l-1))-sum(l,n-1);
    if(t!==form)throw Error('star path formula');
    const expected=(l===0?n%2===0:(n-l)%2===1);
    if((Math.abs(t)%2===1)!==expected)throw Error('star parity');
   }else if(Math.abs(t)%2!==0)throw Error('outside root orbit odd');
   tests++;maxAbs=Math.max(maxAbs,Math.abs(d));
   if(Math.abs(d)===1){unitTests++;u=true;}
   if(Math.abs(d)%2===1){oddTests++;o=true;}
  });
  if(u)unitPlacements++;
  if(o)oddPlacements++;
 });
 stars.push({n,placements,rootEmpty:bothRootModes[0],rootOne:bothRootModes[1],allOrbit,unitPlacements,oddPlacements,tests,unitTests,oddTests,maxAbs});
}
console.log(JSON.stringify({stars}));
