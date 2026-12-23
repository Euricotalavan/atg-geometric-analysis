
"use strict";
const assert=require("node:assert/strict");
// F9 elements a+3b denote a+b*r, r^2=-1.
const m3=x=>(x%3+3)%3;
const fadd=(x,y)=>m3(x%3+y%3)+3*m3((x/3|0)+(y/3|0));
const fneg=x=>m3(-x%3)+3*m3(-(x/3|0));
const fsub=(x,y)=>fadd(x,fneg(y));
const fmul=(x,y)=>{
 const a=x%3,b=x/3|0,c=y%3,d=y/3|0;
 return m3(a*c-b*d)+3*m3(a*d+b*c);
};
const rho=3, a0=8,b0=6,k=4; // -1-r, -r, 1+r
assert([...Array(9).keys()].every(z=>fadd(fsub(fmul(z,z),fmul(a0,z)),1)!==0));
// F81 elements a+9b denote a+b*P0, P0^2=a0*P0-1.
const add=(x,y)=>fadd(x%9,y%9)+9*fadd((x/9|0),(y/9|0));
const neg=x=>fneg(x%9)+9*fneg(x/9|0);
const sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>{
 const a=x%9,b=x/9|0,c=y%9,d=y/9|0,z=fmul(b,d);
 return fsub(fmul(a,c),z)+9*fadd(fadd(fmul(a,d),fmul(b,c)),fmul(a0,z));
};
function pow(x,n){
 let z=1;
 while(n){if(n%2)z=mul(z,x);n=Math.floor(n/2);x=mul(x,x);}
 return z;
}
function inv(x){assert(x!==0);return pow(x,79)}
const div=(x,y)=>mul(x,inv(y));
const tr=M=>add(M[0],M[3]);
const det=M=>sub(mul(M[0],M[3]),mul(M[1],M[2]));
const mm=(A,B)=>[
 add(mul(A[0],B[0]),mul(A[1],B[2])),add(mul(A[0],B[1]),mul(A[1],B[3])),
 add(mul(A[2],B[0]),mul(A[3],B[2])),add(mul(A[2],B[1]),mul(A[3],B[3]))
];
const mi=A=>[A[3],neg(A[1]),neg(A[2]),A[0]].map(x=>div(x,det(A)));
const I=[1,0,0,1];
function mp(A,n){
 let Z=I;
 if(n<0){A=mi(A);n=-n}
 while(n){if(n%2)Z=mm(Z,A);n=Math.floor(n/2);A=mm(A,A);}
 return Z;
}
const scalar=A=>A[0]===A[3]&&A[1]===0&&A[2]===0;
function model(a,b){
 const P=[...Array(81).keys()].find(x=>add(sub(mul(x,x),mul(a,x)),1)===0);
 assert(P!==undefined);
 const X=[P,0,0,inv(P)], g=div(b,add(P,1));
 const Y=[g,1,sub(mul(P,mul(g,g)),1),mul(P,g)];
 const P2=pow(P,2), R=add(sub(P2,P),1);
 const S=[1,P,P2,pow(P,3),pow(P,4)].reduce(add);
 const V=[inv(P),neg(div(mul(mul(P,add(P,1)),R),mul(sub(P,1),S))),
          neg(div(sub(P,1),mul(add(P,1),R))),1];
 assert.equal(det(X),1);assert.equal(det(Y),1);assert(det(V)!==0);
 assert.deepEqual(mm(V,X),mm(mm(mm(X,Y),X),V));
 assert.deepEqual(mm(V,Y),mm(mm(Y,X),V));
 const L=mm(mm(mm(X,Y),mi(X)),mi(Y));
 assert.equal(tr(L),k);assert(!scalar(L));assert.deepEqual(mp(L,5),I);
 assert.deepEqual([tr(X),tr(Y),tr(mm(X,Y))],[a,b,b]);
 return {V,L};
}
function signedFarey(a,b){
 const work=[],seen=new Set();
 function add(a,b,c){const k=a+9*b+81*c;if(!seen.has(k)){seen.add(k);work.push([a,b,c]);}}
 add(a,b,b);add(a,b,fsub(fmul(a,b),b));
 for(let i=0;i<work.length;i++){
  const [a,b,c]=work[i];
  add(a,c,fsub(fmul(a,c),b));add(c,b,fsub(fmul(b,c),a));
 }
 const S=[...new Set(work.flat())].sort((x,y)=>x-y);
 assert.equal(work.length,40);
 assert.deepEqual(S,[0,3,4,6,8]);
 for(const A of S)if(A!==0){
  const d=fsub(2,fmul(fsub(2,k),fmul(A,A)));
  assert([rho,fneg(rho)].includes(d));
  assert.equal(fsub(fmul(d,d),2),0);
 }
 return work.length;
}
for(const q of [8,12])for(const eps of [1,-1]){
 const [a,b]=((q===8)===(eps===1))?[a0,b0]:[b0,a0];
 const {V,L}=model(a,b);
 assert(scalar(mm(V,mp(L,eps*4*q))));
 assert(!scalar(mm(V,mp(L,-eps*4*q))));
 console.log(JSON.stringify({q,eps,a,b,states:signedFarey(a,b),traces:[0,3,4,6,8]}));
}
