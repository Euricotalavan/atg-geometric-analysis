// O4 all-toroidal M2 positive allocations. Actual native cyclic slots fixed.
// Each local torus with k O has k square cap face walks; no other natives.
const partitions=a=>{if(!a.length)return [[]];let out=[];for(let s=1;s<1<<a.length;s+=2){let x=a.filter((_,i)=>s>>i&1),y=a.filter((_,i)=>!(s>>i&1));for(let q of partitions(y))out.push([x,...q])}return out};
function match(k){let n=4*k,m=Array(n).fill(-1),out=[],total=0;const rho=x=>(x&~3)+((x+1)&3);
function go(U){if(!U){total++;let seen=0,F=[];for(let i=0;i<n;i++)if(!(seen>>i&1)){let x=i,q=[];do{if(seen>>x&1)throw"cycle";seen|=1<<x;q.push(x);x=rho(m[x])}while(x!==i);if(q.length!==4)return;F.push(q)}if(F.length!==k)return;let Q=[0],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let j=0;j<4;j++){let b=m[4*Q[i]+j]>>2;if(!S.has(b)){S.add(b);Q.push(b)}}if(S.size===k)out.push({m:m.slice(),F});return}
let bit=U&-U,x=31-Math.clz32(bit),T=U^bit;for(let z=T;z;z&=z-1){let b=z&-z,y=31-Math.clz32(b);m[x]=y;m[y]=x;go(T^b)}}go((1<<n)-1);return {k,total,out}}
let local=Array.from({length:4},(_,i)=>match(i+1));return {local,parts:partitions([0,1,2,3])};