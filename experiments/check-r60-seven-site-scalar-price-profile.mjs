// 7-site scalar certificate, arithmetic in 48^(-1) Z[sqrt(2)].
const Z=[0n,0n], A=(m,n=0)=>[BigInt(m),BigInt(n)];
const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b];
const sub=(x,y)=>add(x,neg(y)),mul=([a,b],n)=>[a*BigInt(n),b*BigInt(n)];
function sign([a,b]){
 if(a===0n)return b===0n?0:b>0n?1:-1;
 if(b===0n||(a>0n)===(b>0n))return a>0n?1:-1;
 const q=a*a-2n*b*b;
 return q===0n?0:q>0n?(a>0n?1:-1):(b>0n?1:-1);
}
const ge=(a,b)=>sign(sub(a,b))>=0, max=(a,b)=>ge(a,b)?a:b;
const half=([a,b])=>{if(a%2n||b%2n)throw Error("non-integral half");return [a/2n,b/2n]};
const abs=a=>ge(a,Z)?a:neg(a);
const X=[A(-48),A(48),A(0,-12),A(0,12)], F=[A(0,48),A(0,48),A(0,36),A(0,36)];
const mask=(xs)=>xs.reduce((m,i)=>m|(1<<i),0);
const all=[0,1,2,3,4,5,6], inds=m=>all.filter(i=>m>>i&1);
const sum=xs=>xs.reduce(add,Z);
function d(i,j){if(i===j)return Z;if(i>=4&&j>=4)return A(96);if(i<4&&j<4)return abs(sub(X[i],X[j]));return F[Math.min(i,j)];}
function profile(m,c){
 const slots=inds(m), S=slots.filter(i=>i<4), k=slots.length-S.length;
 if(k===3)return add(c,mul(sub(A(0,48),half(c)),S.filter(i=>i<2).length));
 if(S.length===0)return k===2?A(96):Z;
 const xs=S.slice().sort((i,j)=>sign(sub(X[i],X[j]))), u=xs[0],v=xs.at(-1);
 if(k===0)return sub(X[v],X[u]);
 if(k===1)return half(sum([sub(X[v],X[u]),F[u],F[v]]));
 if(ge(Z,X[u])&&ge(X[v],Z))return add(F[u],F[v]);
 return add(A(48),max(F[u],F[v]));
}
const le=(x,y,msg)=>{if(!ge(y,x))throw Error(msg)};
for(const c of [A(128),A(0,96)]){
 const p=Array.from({length:128},(_,m)=>profile(m,c));
 let inclusion=0,submod=0,whet=0,distinct=0,insertion=0;
 for(let i=0;i<128;i++)for(let j=i;j<128;j++){
   if(i!==j&&(i&j)===i){le(p[i],p[j],"monotonicity");inclusion++}
   if(i!==j&&(i&j)!==0){le(add(p[i|j],p[i&j]),add(p[i],p[j]),"overlap submodularity");submod++}
 }
 for(let a=0;a<7;a++)for(let b=a;b<7;b++)
 for(let i=0;i<7;i++)for(let j=i;j<7;j++)for(let k=j;k<7;k++){
   const R=[a,b].flatMap(x=>[i,j,k].map(y=>d(x,y)));
   le(add(d(a,b),mul(p[mask([i,j,k])],2)),sum(R),"Whetstone substitution");
   whet++;if(new Set([a,b,i,j,k]).size===5)distinct++;
 }
 for(let m=0;m<128;m++) for(let j=0;j<4;j++)if(!(m>>j&1)){
   const S=inds(m).filter(i=>i<4);
   if(S.some(i=>ge(X[j],X[i]))&&S.some(i=>ge(X[i],X[j]))){
     le(p[m],p[m|1<<j],"insertion low");le(p[m|1<<j],p[m],"insertion high");insertion++;
   }
 }
 console.log({c:c.map(String),inclusion,submod,whet,distinct,insertion});
}