# Exact Laurent reduction and mod-four marked cusp calculation

This standalone BigInt JavaScript checks the genuine marked phase-four LL holonomy identities, the collapsed Gaussian alternative, and the finite ring computation of the order-32 subgroup and exclusive upper cusp column. It takes no inputs. In the short word literals a capital letter denotes the corresponding inverse. The last computation uses exact integer coordinates for the units and congruence matrices.

```javascript

const I=[[new Map([["0,0",1n]]),new Map()],[new Map(),new Map([["0,0",1n]])]],Z=new Map(),one=I[0][0],t=new Map([["1,0",1n]]),b=new Map([["0,1",1n]]),tb=new Map([["1,1",1n]]);
const pn=P=>new Map([...P].map(([k,v])=>[k,-v]));
function pa(...A){const B=new Map();for(const P of A)for(const[k,c]of P){const t=(B.get(k)??0n)+c;if(t)B.set(k,t);else B.delete(k);}return B;}
function pm(A,B){const C=new Map();for(const [k,a] of A)for(const[l,b]of B){const j=k.split(",").map((v,i)=>+v+ +l.split(",")[i]).join(",");const t=(C.get(j)??0n)+a*b;if(t)C.set(j,t);else C.delete(j);}return C;}
const P=z=>[[one,z],[Z,one]],L=z=>[[one,Z],[z,one]],mm=(A,B)=>A.map(q=>[0,1].map(j=>pa(pm(q[0],B[0][j]),pm(q[1],B[1][j])))),iv=M=>[[M[1][1],pn(M[0][1])],[pn(M[1][0]),M[0][0]]],tr=M=>pa(M[0][0],M[1][1]),V={x:P(one),y:P(t),u:L(b),v:L(tb)};
function word(w){return Array.from(w).reduce((A,k)=>mm(A,k==k.toLowerCase()?V[k]:iv(V[k.toLowerCase()])),I);}
const R=word("xVYuYVyv"),S=word("vyVYuYVx"),W=["vyUyvYV","vyVUy vX".replace(" ",""),"vXy","YvyUyvX"].map(word);
const qtrace=new Map([["0,0",2n],["1,1",-1n],["2,1",1n]]);
if(pa(tr(W[0]),pn(qtrace)).size||pa(tr(R),pn(tr(S))).size||pa(R[0][1],pn(S[0][1])).size||pa(R[1][0],pn(S[1][0])).size)throw "literal parabolic words";
function trim(p){while(p.at(-1)===0n)p.pop();return p;}
const plus=(A,B)=>trim(Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]??0n)+(B[i]??0n)));
function prod(A,B){if(!A.length||!B.length)return [];let q=Array(A.length+B.length-1).fill(0n);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)q[i+j]+=A[i]*B[j];return trim(q);}
const pow=(P,n)=>n?prod(P,pow(P,n-1)):[1n];
function sub(P,N){let Q=[];for(const[k,v]of P){const [i,j]=k.split(",").map(Number);if(j>N)throw "denominator";Q=plus(Q,[...Array(i).fill(0n),...pow([0n,-1n,1n],N-j).map(x=>x*v*(-4n)**BigInt(j))]);}return Q;}
const A=sub(pa(R[0][0],pn(S[0][0])),4),B=prod([0n,0n,0n,4n],prod([1n,2n,5n],prod([1n,1n],[1n,0n,3n])));
if(A.join()!==B.join())throw "diagonal factor";
function rem(A,B){A=trim(A.slice());while(A.length>=B.length){const a=A.at(-1),b=B.at(-1),d=A.length-B.length;A=plus(A.map(x=>x*b),[...Array(d).fill(0n),...B.map(x=>-x*a)]);}return A;}
for(const [i,j] of [[0,1],[2,3]])for(let x=0;x<2;x++)for(let y=0;y<2;y++)
 if(rem(sub(pa(W[i][x][y],W[j][x][y]),4),[1n,2n,5n]).length)throw "Gaussian cusp collapse";

const O=[0,0],e=[1,0],w=[0,1],d=[1,2],w2=[-1,-1],a=([x,y],[z,t])=>[x+z,y+t],m=([x,y],[z,t])=>[x*z-y*t,x*t+y*z-y*t],n=x=>x.map(y=>-y),sc=(x,k)=>x.map(y=>y*k),zero=x=>x.every(y=>y===0);
const P0=x=>[[e,x],[O,e]],L0=x=>[[e,O],[x,e]],E=[[e,O],[O,e]],mat=(Q,R)=>Q.map(u=>[0,1].map(i=>a(m(u[0],R[0][i]),m(u[1],R[1][i])))),inv=M=>[[M[1][1],n(M[0][1])],[n(M[1][0]),M[0][0]]];
const G=[P0(d),P0(n(e)),L0(sc(m(w,d),2)),L0(sc(w,-2))],en=["x","y","u","v"];
function W0(z){return Array.from(z).reduce((X,k)=>{const j=en.indexOf(k.toLowerCase()),N=G[j];return mat(X,k===k.toLowerCase()?N:inv(N));},E);}
const C=[[e,O],[O,e],[[2,1],[0,-2]],[[0,-1],[-1,-1]]];
for(const [k,w] of [[2,"vyUyvYV"],[3,"vXy"]]){
const V=W0(w),r=V.map(x=>a(m(x[0],C[k][0]),m(x[1],C[k][1])));
if(r.some((x,i)=>!zero(a(x,C[k][i]))))throw "actual fixed column";
}
const U=[e,w,w2,n(e),n(w),n(w2)],names=[];
for(const p of [2,4]){
const md=x=>x.map(z=>((z%p)+p)%p),red=M=>M.map(r=>r.map(md)),key=M=>M.flat(2).join(","),G0=G.map(red),T=[E],S=new Set([key(E)]);
for(let X of T)for(let R of G0){let M=red(mat(X,R)),k=key(M);if(!S.has(k)){S.add(k);T.push(M);}}
if(p===2&&(!S.has(key(P0(e)))||S.size!==2))throw "mod two";
if(p===4){
const D=new Set(T.flatMap(X=>U.map(u=>X.map(r=>md(m(r[0],u))).flat().join(","))));
if(T.length!==32||S.has(key(red([[n(e),O],[O,n(e)]])))||C.map(x=>D.has(x.map(md).flat().join(","))).join()!=="true,false,false,false")throw "mod four actual cusp orbit";
}
}
console.log("LL phase four: exact parabolic identities, collapsed alternative, and index-60 cusp test verified.");

```
