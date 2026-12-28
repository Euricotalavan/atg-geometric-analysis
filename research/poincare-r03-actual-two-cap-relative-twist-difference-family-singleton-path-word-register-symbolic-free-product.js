// Exact all-parameter R-only groupoid in G=(Z^2<u,q>)*Z<Y>, q specializes to u^n.
// Syllable [0,m,k]=u^m q^k; [1,m,0]=Y^m. The actual moving edge X=uY.
const red=w=>{let a=[];for(let [t,x,y]of w){if(a.length&&a.at(-1)[0]===t){let b=a.pop();x+=b[1];y+=b[2]}if(x||y)a.push([t,x,y])}return a};
const mul=(...w)=>red(w.flat()),inv=w=>w.slice().reverse().map(([t,x,y])=>[t,-x,-y]);
const U=[[0,1,0]],Q=[[0,0,1]],Y=[[1,1,0]],X=mul(U,Y),I={q:[0,1,2],v:[[],[],[]]};
const product=(a,b)=>({q:a.q.map(x=>b.q[x]),v:a.v.map((x,s)=>mul(x,b.v[a.q[s]]))});
const gm=(...g)=>g.reduce(product,I);
const gi=a=>{let q=Array(3),v=Array(3);for(let s=0;s<3;s++){q[a.q[s]]=s;v[a.q[s]]=inv(a.v[s])}return{q,v}};
const pow=(a,k)=>{if(k<0)return pow(gi(a),-k);let b=I;while(k--)b=product(b,a);return b};
const conj=(a,b)=>gm(a,b,gi(a)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const expectedCube={q:I.q,v:[mul(inv(Y),U,Y),U,U]};
function varpow(a,sg,step){let b=pow(a,3);if(!eq(b,expectedCube))throw Error("unexpected actual cube "+JSON.stringify(b));
let Qs=sg===1?Q:inv(Q),t={q:I.q,v:[mul(inv(Y),Qs,Y),Qs,Qs]};
console.log(JSON.stringify({step,cube:b,parameterPower:t}));return t}
let A={q:[1,0,2],v:[[],X,[]]},B={q:[0,2,1],v:[[],[],Y]},M0=[gi(A),A,B,gi(B)];
let M=M0,R=[I,I,I,I];
const seq=[["E",0,-1],["D",1,0],["E",0,2],["D",-1,0]];
for(let step=0;step<seq.length;step++){let[k,m,sg]=seq[step];let t0=gm(M[1],M[k==="D"?2:3]),t=sg===2?((()=>{let expected={q:I.q,v:[[],U,[]]};if(!eq(t0,expected))throw Error("unexpected actual single-power "+JSON.stringify(t0));let t={q:I.q,v:[[],Q,[]]};console.log(JSON.stringify({step:step+1,base:t0,parameterPower:t}));return t})()):sg?varpow(t0,sg,step+1):pow(t0,m),r,N;
if(k==="D"){r=[I,t,t,I];N=[M[0],conj(t,M[1]),conj(t,M[2]),M[3]]}
else{let c=conj(t,M[3]);r=[I,t,gm(c,gi(M[3])),t];N=[M[0],conj(t,M[1]),conj(c,gm(gi(M[3]),M[2],M[3])),c]}
R=R.map((v,i)=>gm(r[i],v));M=N;
if(!M.every((v,i)=>eq(v,conj(R[i],M0[i]))))throw Error("actual access conjugation mismatch at step "+step);
}

let P1=gm(gi(R[1]),R[0]),P2=gm(gi(R[3]),R[2]);let Q2=mul(Q,Q);if(!eq(P1,{q:I.q,v:[[],[],Q2]})||!eq(P2,{q:I.q,v:[mul(inv(Y),Q2,Y),[],[]]}))throw Error("unexpected true bridge words");console.log(JSON.stringify({finalAccess:R,finalPunctures:M,P1,P2}));