// Exact t=3, nu=4, N=6 cellular negative screen; no geometric tolerances.

const N=6,S=2*N,stat={};
function count(k){stat[k]=(stat[k]||0)+1;}
function test(ns,pair,masks) {
 const col=[],next=[];let k=0;for(let c=0;c<3;c++){for(let i=0;i<ns[c];i++){col[k+i]=c;next[k+i]=k+(i+1)%ns[c];}k+=ns[c];}
 const ph=Array(S), rot=[];for(let i=0;i<N;i++){const a=pair[2*i],b=pair[2*i+1];ph[a]=0;ph[b]=1;
  if(masks&(1<<i))rot.push([2*a,2*b,2*a+1,2*b+1]);else rot.push([2*a,2*b+1,2*a+1,2*b]);}
 const u=Array(4*S),v=Array(4*S);function join(m,a,b){m[a]=b;m[b]=a;}
 for(const R of rot)for(let i=0;i<4;i++)join(u,2*R[i],2*R[(i+1)%4]+1);
 for(let i=0;i<S;i++){const j=next[i],tw=ph[i]^ph[j];join(v,4*i,4*j+2+(tw?0:1));join(v,4*i+1,4*j+2+(tw?1:0));}
 const f=Array(4*S).fill(-1),fan=[];for(let a=0;a<4*S;a++)if(f[a]<0){let x=a,len=0;do {f[x]=f[v[x]]=fan.length; x=u[v[x]];len++;}while(x!==a);fan.push(len);}
 if(fan.length!==4||fan.filter(x=>x===2).length!==1||fan.some(x=>x%2||x<2))return null;
 count('boundaries');
 const O=fan.indexOf(2),du=Array.from({length:4},()=>[]), Ed=[];
 for(let i=0;i<S;i++){const g=f[4*i],h=f[4*i+1];Ed.push([g,h,col[i],i]);du[g].push([h,col[i],i]);du[h].push([g,col[i],i]);}
 if(du[O].map(o=>o[2]).sort((x,y)=>x-y).join(",")!==[0,ns[0]].join(","))return null;
 count('actual-old-bigon');
 const [a,b]=du[O].map(e=>e[0]); if(a===O||b===O||a===b)return null;const sa=du[O][0][1],sb=du[O][1][1],sf=3-sa-sb;if(sa===sb)return null;
 count('simple-old-star');
 const deep=[0,1,2,3].find(x=>x!==O&&x!==a&&x!==b);
 if(du[a].some(([f,c])=>f===a||(f===b&&c!==sf))||du[b].some(([f,c])=>f===b||(f===a&&c!==sf))||!du[a].some(([f,c])=>f===b))return null;
 count('colored-first-ring');
 const potentials=Array(4),queue=[O];potentials[O]=0;let X=[];
 for(let q=0;q<queue.length;q++)for(const [y,c] of du[queue[q]]){
   let z=potentials[queue[q]]^(1<<c);
   if(potentials[y]===undefined){potentials[y]=z;queue.push(y);}else{
     z^=potentials[y];for(const x of X)z=Math.min(z,z^x);if(z)X.push(z);
   }
 }
 count('transfer-rank-'+X.length);
 if(X.length!==3)return null;
 return {ns,pair,masks,fan,O,a,b,deep,Ed,ph};
}
function matchings(v, y=[],out=[]) {
 if(!v.length){out.push(y.slice());return out;}
 for(let i=1;i<v.length;i++){y.push(v[0],v[i]);matchings(v.filter((_,j)=>j!==0&&j!==i),y,out);y.pop();y.pop();}
 return out;
}
const ms=matchings(Array.from({length:S-4},(_,i)=>i));
let ct=0,res=[];
for(let n=2;n<=S-3;n++)for(let m=2;n+m<=S-1;m++){
 const ns=[n,m,S-n-m],head=[0,n,1,n+1],v=Array.from({length:S},(_,i)=>i).filter(i=>!head.includes(i));
 for(const l of ms)for(let o=0;o<1<<N;o++){ct++;const t=test(ns,head.concat(l.map(i=>v[i])),o);if(t)res.push(t);}
}
console.log({ct,stat,accepted:res.length});
if (ct!==241920 || stat['colored-first-ring']!==32 || stat['transfer-rank-2']!==32 || res.length) throw Error('bad exact receipt');
