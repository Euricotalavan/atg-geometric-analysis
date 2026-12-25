"use strict";
const references=[[[-1,-1,-2,-3,-1,3,1,2,3],[-1,-2,-1,3,1,2,3,1,-3,-2,-3],[-1,-2,-1,3,3,2,1,-2,-3]],[[-1,-1,-2,-3,-1,3,1,2,3],[-1,-2,-1,3,3,2,1,-2,-3],[-1,-2,-3,2,1,3,-1,-3,1,3,2]],[[-1,-1,-1,-2,-3,-3,1,2,3,1,2,3],[-1,-2,-1,3,3,2,1,-2,-3],[-1,-2,-3,1,2,3,1,-3]],[[-1,-1,-2,-3,-2,1,-3,2,3],[-1,-2,-3,1,3,-1,2,1,-2,-1,2,3],[-1,-2,1,-3,-2,-1,3,2]],[[-1,-1,-2,-1,-3,-2,-3,2,3],[-1,-2,-3,-2,-1,3,1,2],[-1,-2,-3,2,3,-1,-3,-2,1,2]],[[-1,-1,-2,-1,-3,-2,-3,2,3],[-1,-2,-1,-3,-2,-3,1,2,-1,3,1,2],[-1,-2,-3,-2,-1,3,1,2]],[[-1,-1,-2,-3,-1,3,1,-3,-2,-1,2,3],[-1,-1,-2,-3,-2,-1,-3,2,3],[-1,-2,-1,-3,1,3,2,3]],[[-1,-1,-2,-3,-1,-3,-2,3,2,1,-2],[-1,-2,-3,-1,-3,-2,-2,1,3],[-1,-2,-3,2,-1,-2,1,3,2]],[[-1,-1,-2,-1,-3,1,-2,-1,-3,-3,2,3],[-1,-1,-2,-3,-2,-1,-3,2,3],[-1,-2,-1,-3,1,3,2,3]],[[-1,-1,-2,-3,-2,-1,-3,2,3],[-1,-2,-1,-3,1,3,2,3],[-1,-2,-3,-2,-1,-3,-1,3,1,2,-1,3]],[[-1,-1,-2,-1,-3,-3,2,3],[-1,-2,-1,-3,1,3,-1,-3,-2,3,1,2],[-1,-2,-3,2,-1,3,1,-3,2]]],named=[[[0,1,12,4],[0,2,6,1],[6,7,12,12]],[[0,1,12,4],[0,2,6,1],[6,7,12,12]],[[0,1,12,4],[0,2,6,1],[6,7,12,12]],[[0,1,12,5],[1,6,4,12],[4,0,11,10]],[[0,1,12,4],[0,3,4,8],[2,12,2,6]],[[0,1,12,4],[0,3,4,8],[2,12,2,6]],[[0,1,12,4],[0,2,6,1],[3,5,10,4]],[[0,1,12,6],[1,5,4,8],[2,12,3,12]],[[0,1,12,4],[0,2,6,1],[3,5,10,4]],[[0,1,12,4],[0,2,6,1],[3,5,10,4]],[[0,1,12,2],[0,4,3,1],[2,9,0,7]]];

const mod=x=>(x%13+13)%13,I=[1,0,0,1];
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const prod=([a,b,c,d],[e,f,g,h])=>[mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)];
const invert=([a,b,c,d])=>[d,mod(-b),mod(-c),a];
const pn=w=>w.find(Boolean)<=6?w:w.map(x=>mod(-x));
const iv=w=>w.slice().reverse().map(x=>-x);
function cyclic(w){
 const z=[];for(const x of w){if(z.at(-1)===-x)z.pop();else z.push(x);}
 while(z.length>1&&z[0]===-z.at(-1)){z.pop();z.shift();}
 return z;
}
const rc=w=>{const a=cyclic(w);return [a,iv(a)].flatMap(v=>v.map((_,i)=>v.slice(i).concat(v.slice(0,i)).join())).sort()[0]??"";};
const sl=(W,p)=>W.map(w=>rc(w.map(x=>Math.sign(x)*p[Math.abs(x)-1]))).sort().join(";");
const S=[];for(const p of [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]])for(let i=0;i<8;i++)S.push(p.map((x,j)=>(i>>j&1)?-x:x));
function mark(W){
 const a=S.map(p=>[sl(W,p),p]);a.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);return a[0];
}
const keys=references.map(q=>sl(q,[1,2,3]));if(new Set(keys).size!==11)throw Error("distinct exact normalized tuples");
const at=(A,x)=>x>0?A[x-1]:invert(A[-x-1]);
function evalW(W,A){return W.map(w=>pn(w.reduce((p,t)=>prod(p,at(A,t)),I)));}
function order(A){
 const seen=new Set([I.join()]),L=[I],M=A.concat(A.map(invert));
 for(const [a,b,c,d] of A)if(mod(a*d-b*c)!==1)throw Error("actual determinant-one generator");
 for(let i=0;i<L.length;i++)for(const m of M){const w=pn(prod(L[i],m)),k=w.join();if(!seen.has(k)){seen.add(k);L.push(w);}}
 return seen.size;
}
module.exports=function(geometry){
 let total=0;
 const counts=Array(11).fill(0),out={};
 for(const [tr,L] of Object.entries(geometry.left)){
   if(L.length!==44)throw Error("exact actual opposite physically unbanded register");
   out[tr]=L.map(q=>{
     const [k,p]=mark(q.bw),j=keys.indexOf(k);
     if(j<0)throw Error("no exact canonical old relator tuple");
     const A=p.map(x=>at(named[j],x)),value=evalW(q.bw,A),sz=order(A);
     if(!value.every(x=>eq(x,I))||sz!==1092)throw Error("actual original relator fails or projective image is not full");
     counts[j]++;total++;
     return {actualLabel:q.label,type:j+1,signedPermutation:p,actualRelators:q.bw,actualMatrices:A,projectiveValues:value,imageOrder:sz};
   });
 }
 if(total!==176||Object.keys(out).length!==4||counts.some(x=>x!==16))throw Error("each exact type appears in sixteen actual labelled settings");
 return {types:references.map((w,i)=>({type:i+1,canonicalRelators:w,projectiveGenerators:named[i]})),counts,out};
};
