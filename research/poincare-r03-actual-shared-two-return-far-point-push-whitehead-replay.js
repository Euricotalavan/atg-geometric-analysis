"use strict";
// Arithmetic-only check after the actual Far point-push register. Each true m yields two
// allowed first-spot access reads. No geometric occurrence or case beyond the analytic proof.

const inv=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
function inverse(w){return [...w].reverse().map(inv).join("");}
function reduce(w){const a=[];for(const x of w){if(a.at(-1)===inv(x))a.pop();else a.push(x);}while(a.length>1&&a.at(-1)===inv(a[0])){a.pop();a.shift();}return a.join("");}
function subst(w,b){return [...w].map(x=>b[x]??(b[inv(x)]?inverse(b[inv(x)]):x)).join("");}
const mod=(x,n)=>(x%n+n)%n;
function cycle(w,c){const E=new Set(),e=(x,y)=>[x,y].sort().join("");for(let i=0;i<w.length;i++)E.add(e(inv(w[i]),w[(i+1)%w.length]));return [...c].every((x,i)=>E.has(e(x,c[(i+1)%c.length])));}
function rotateEq(a,b){return a.length===b.length&&(a+a).includes(b);}
function one(m){
 if(!Number.isSafeInteger(m)||m<4||m%2||m%3===0)throw Error("requires even m>=4 coprime to 3");
 const j=2*m,q=[...Array(j).keys()].find(n=>mod((3-m)*n,j)===1),neg=q>m,s=j-q;
 let W="",n=0,inds=[];
 for(let i=0;i<j;i++,n=mod(n+q,j)){
  const k=neg?mod(-n-1,j):n;
  const z=neg?(k<2*s?"a":k<3*s?"b":"c"):(k<2*q?"a":k<=m?"b":"c");
  W+=z;inds.push(n);
 }
 if(new Set(inds).size!==j)throw Error("bad successor "+m);
 const mer=neg?"bA":"aB",acc=neg?["ca","aa"]:["aa","ca"];
 const actual=acc.map(l=>reduce(l+mer+inverse(l)+W));
 let words,cls;
 if(!neg){
  const k=(q-3)/2;
  words=actual.map(w=>reduce(subst(w,{b:"AApCC"})));
  // Letter case denotes inverse. The first route is already cyclic in the new basis.
  const L=("pc").repeat(k)+"p"+("pc").repeat(k)+"p";
  if(!rotateEq(words[0],"aaaccc"+L)||!rotateEq(words[1],"caaccPaCpc"+L))throw Error("positive formulas "+m);
  cls=["AcCpPa","AapcPC"];
 } else {
  words=actual.map(w=>reduce(subst(w,{b:"AApCCC"})));
  const idealA=reduce(subst(words[0],{a:"U"}));
  if(m===4&&!rotateEq(actual[0],"abbccccc"))throw Error("primitive order-eight ideal route");
  // Conjugate the actual U=A^-1 by c: old U = c(new u)C.
  const otherU=reduce(subst(subst(words[1],{a:"U"}),{u:"cuC"}));
  words=[idealA,otherU];
  if(m===4){
   if(!rotateEq(words[1],"uuupcpCC"))throw Error("order-eight other route");
  } else {
   let L="",r=mod(s-3,s);
   for(let i=1;i<s;i++,r=mod(r-2,s))L+=r<2?"pc":"p";
   if(!L.endsWith("c"))throw Error("last full motif");
   const L0=L.slice(0,-1);
   if(!rotateEq(words[0],"upCCCuup"+L)||!rotateEq(words[1],"uuup"+L0+"pCC"))throw Error("negative formulas "+m);
  }
  cls=m===4?[null,"UucPCp"]:["UpPCcu","UucCPp"];
 }
 return {m,q,actual,words,cls,cycles:cls.map((c,i)=>c===null?null:cycle(words[i],c))};
}
module.exports={one,run(maxM=512){const first=[4,8,10,14].map(one);let tested=0,cycles=0,primitive=0;for(let m=4;m<=maxM;m+=2)if(m%3){const t=one(m);tested++;if(t.cycles.some(x=>x===false))throw Error("cycle failed at m="+m);cycles+=t.cycles.filter(x=>x===true).length;primitive+=t.cycles.filter(x=>x===null).length;}return {tested,cycles,primitive,first};}};