// Independent direct J-punctured sphere groupoid, then double-branch torus slope calculation.
const id={p:[0,1,2],w:[[],[],[]]};
function free(w){let q=[];for(let x of w){if(q.at(-1)===-x)q.pop();else q.push(x)}return q}
function times(x,y){return {p:x.p.map(s=>y.p[s]),w:x.p.map((s,j)=>free(x.w[j].concat(y.w[s])))}}
const prod=(...w)=>w.reduce(times,id);
function inv(x){let p=[0,0,0],w=[[],[],[]];for(let i=0;i<3;i++){p[x.p[i]]=i;w[x.p[i]]=x.w[i].slice().reverse().map(v=>-v)}return {p,w}}
const p={p:[1,0,2],w:[[],[],[1]]},a={p:[1,0,2],w:[[-2,-1],[1,2],[2]]},b={p:[0,2,1],w:[[3],[],[]]},c=inv(prod(p,a,b));
const f=times(a,c),d=times(a,b),E=prod(f,f,f),C=prod(d,a,inv(d),c),M=times(p,a);
function lift(w){let s=0,z=[0,0];for(let x of w){let before=s;s=1-s;let start=x>0?before:s;let t=Math.abs(x);if(t===2)z[0]+=(start===0?1:-1)*(x>0?1:-1);if(t===3)z[1]+=(start===0?1:-1)*(x>0?1:-1)}if(s)throw Error("not loop");return z}
for(let [label,T,j] of [["e",E,0],["C",C,0],["meridian",M,2]]){if(T.p[j]!==j)throw Error("not closed");let w=T.w[j];console.log(JSON.stringify({label,word:w,slope:lift(w)}))}
const v=lift(E.w[0]).map(BigInt),z=lift(C.w[0]).map(BigInt);
const add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,t)=>a.map(x=>x*t),det=(a,b)=>a[0]*b[1]-a[1]*b[0],twist=(x,u,k)=>add(x,scale(u,k*det(x,u)));
// Polynomial arithmetic in n of degree <=2, directly applying the commutator to (1,0).
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],multConst=(a,k)=>a.map(x=>x*k);
const pdet=(X,u)=>plus(multConst(X[0],u[1]),multConst(X[1],-u[0]));
function ptwist(X,u,k,degree){let t=pdet(X,u);if(degree){if(t[2]!==0n)throw Error("degree");t=[0n,t[0],t[1]]}return X.map((x,i)=>plus(x,multConst(t,k*u[i])))}
for(let s of [1n,-1n]){let X=[[1n,0n,0n],[0n,0n,0n]];for(let [u,k,degree] of [[z,-6n*s,0],[v,-2n*s,1],[z,6n*s,0],[v,2n*s,1]])X=ptwist(X,u,k,degree);console.log(JSON.stringify({sign:Number(s),quadratic:Number(X[1][2]),linear:Number(X[1][1]),constant:Number(X[1][0])}))}