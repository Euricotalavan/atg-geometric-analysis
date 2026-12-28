// Independent direct group-evaluation replay in C2*C3, avoiding long puncture words.
// Use U=0, V=1, V^2=2. Same-factor products represented by addition mod 2 or 3.
function times(x,y){
 let X=x.slice(),Y=y.slice();
 while(X.length&&Y.length&&((X[X.length-1]===0)===(Y[0]===0))){
  let a=X.pop(),b=Y.shift();
  if(a!==0&&(a+b)%3){X.push((a+b)%3);break}
 }
 return X.concat(Y)
}
const chain=(...w)=>w.reduce(times,[]),inverse=w=>w.slice().reverse().map(x=>x===0?0:3-x);
function power(w,k){let r=[];for(let j=0;j<Math.abs(k);j++)r=times(r,k<0?inverse(w):w);return r}
const C=(x,t)=>chain(t,x,inverse(t));
const initial=[[0,1],[2,0],[0,2],[1,0]]; // p=A^-1, a=A, b=Y, c=Y^-1
// A tuple records the actual quotient evaluation of p,a,b,c AFTER the
// preceding composed substitutions. Right-compose by each next free automorphism.
function rightD(M,k){let [p,a,b,c]=M,t=power(times(a,b),k);return [p,C(a,t),C(b,t),c]}
function rightE(M,k){let [p,a,b,c]=M,t=power(times(a,c),k),cc=C(c,t),bp=chain(inverse(c),b,c);return [p,C(a,t),C(bp,cc),cc]}
function value(sequence){
 let M=initial;
 for(let [kind,k] of sequence)M=kind==="D"?rightD(M,k):rightE(M,k);
 // rightmost D(1) takes ac to the true c0; evaluate ac.
 return times(M[1],M[3])
}
const results=[
 ["c0",value([["D",1]])],
 ["C3",value([["E",3],["D",1]])],
 ["T_C3(c0)",value([["E",3],["D",1],["E",1],["D",-1],["E",-3],["D",1]])],
 ["T_C0(c0)",value([["D",1],["E",1],["D",-1],["D",1]])]
];
for(let [label,w] of results)console.log(JSON.stringify({label,length:w.length,word:w.map(x=>x+1).join("")}));