"use strict";
const reference=[[[-1,-1,-2,-2,-3,-3,1,2,3],[-1,-1,-2,1,1,2,3,2,-3],[-1,-2,-1,-2,1,3,3,2,-3,-3,-2]],[[-1,-1,-2,-3,1,2,2,3,3],[-1,-1,2,-3,-2,-3,1,1,3],[-1,2,2,3,-2,-2,-3,1,-3,1,-3]]],given=[[0,1,6,1],[0,1,6,6],[2,4,0,4]];

const mod=x=>(x%7+7)%7,I=[1,0,0,1],invM=([a,b,c,d])=>[d,mod(-b),mod(-c),a];
const prod=([a,b,c,d],[e,f,g,h])=>[mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)];
const norm=m=>{const a=m.find(Boolean);return a<=3?m:m.map(x=>mod(-x));};
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const iv=a=>a.slice().reverse().map(x=>-x);
function cy(a){
 const w=[];for(const x of a)if(w.at(-1)===-x)w.pop();else w.push(x);
 while(w.length>1&&w[0]===-w.at(-1)){w.pop();w.shift();}
 return w;
}
function rc(w){const a=cy(w);return [a,iv(a)].flatMap(y=>y.map((_,i)=>y.slice(i).concat(y.slice(0,i)).join())).sort()[0]??"";}
const pk=W=>W.map(rc).sort().join(";");
const bases=[given,[invM(given[0]),given[2],given[1]]],rel=reference.map(pk),sub=[-1,3,2];
const transform=w=>w.map(y=>Math.sign(y)*sub[Math.abs(y)-1]);
if(pk(reference[0].map(transform))!==rel[1]||pk(reference[1].map(transform))!==rel[0])throw Error("actual inverse signed free-basis permutation");
function test(word,m){return norm(word.reduce((a,b)=>prod(a,b>0?m[b-1]:invM(m[-b-1])),I));}
function gen(A){
 const q=[I],seen=new Set([I.join()]);
 for(const m of A)if(mod(m[0]*m[3]-m[1]*m[2])!==1)throw Error("honest SL(2,7) generator");
 const B=A.concat(A.map(invM));
 for(let i=0;i<q.length;i++)for(const a of B){const x=norm(prod(q[i],a)),k=x.join();if(!seen.has(k)){seen.add(k);q.push(x);}}
 return seen.size;
}
module.exports=function(actual){
 const out={},counts=[0,0];
 for(const [k,L] of Object.entries(actual.left)){
   if(L.length!==4)throw Error("all four actual unbanded settings in each physical traversal");
   out[k]=L.map(x=>{
     const type=rel.indexOf(pk(x.bw));if(type<0)throw Error("missing actual relator class");
     counts[type]++;const A=bases[type],v=x.bw.map(w=>test(w,A)),order=gen(A);
     if(!v.every(y=>eq(y,I))||order!==168)throw Error("true actual relation failed or image not all PSL(2,7)");
     return {marked:x.label,type:type+1,matrices:A,actualRelators:x.bw,projectiveValues:v,imageOrder:order};
   });
 }
 if(!eq(counts,[8,8])||Object.keys(out).length!==4)throw Error("complete all sixteen genuine residual phase marks");
 return {counts,out};
};
