"use strict";
// Literal group-presentation certificate for the four genuine genus-three v=13 residues.
const rows=[
 ["XXyyXYXXyyxYY","PRPrrpQQPqq","QQpqRRprr",0],
 ["XXyXYYXXyyxYY","PRRPrrpQQPq","QpqqRprrQ",1],
 ["XXYYXyXXYYxyy","PQQPrPRRpqq","QrrpRRqqp",1],
 ["XXYXyyXXYYxyy","PQPrrPRRpqq","QQrpRRqqp",0],
];
const targets=[
 "ABAbbaBBAbbABBabaBBAbbABBabbABAbbaBBabb",
 "ABBAbbaBBAbABBabbaBBAbABBabbABBAbbaBabb",
];
const inv=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const iw=w=>[...w].reverse().map(inv).join("");
function red(w){
 let a=[];for(const x of w)if(a.at(-1)===inv(x))a.pop();else a.push(x);
 while(a.length>1&&a[0]===inv(a.at(-1)))a=a.slice(1,-1);return a.join("");
}
function can(w){return [w,iw(w)].flatMap(s=>[...s].map((_,i)=>s.slice(i)+s.slice(0,i))).sort()[0]??"";}
function lift(w,j){let a=[];const s=j;for(const x of w){
 if(x==="y"||x==="Y")a.push(j?(x==="y"?"r":"R"):(x==="y"?"q":"Q"));
 else{if(j&&x==="x")a.push("p");if(!j&&x==="X")a.push("P");j=1-j;}
 }if(j!==s)throw Error("nonclosed lift");return red(a);
}
function sub(w,D){return red([...w].map(c=>D[c]??iw(D[inv(c)])).join(""));}
// Schubert upper presentation of K(7/25).
function schubert(){const w=Array.from({length:24},(_,j)=>{
 const i=j+1,c=i%2?"b":"a";return Math.floor(7*i/25)%2?inv(c):c;
 }).join("");return "a"+w+"B"+iw(w);
}
function run(){
 const k=schubert(),iso=[
  can(sub(k,{a:"a",b:"bA"})),
  can(sub(sub(k,{a:"a",b:"B"}),{a:"a",b:"ab"})),
 ];
 if(iso.some((w,i)=>w!==targets[i]))throw Error("Schubert Nielsen certificate");
 const out=[];
 for(const [w,u,v,i] of rows){
  const L=[lift(w,0),lift(w,1)].map(can).sort();
  if(JSON.stringify(L)!==JSON.stringify([can(u),can(v)].sort()))throw Error("Schreier lifts");
  const R=red(u+v);if([...R].filter(c=>c.toLowerCase()==="q").length!==1)throw Error("Tietze eliminator");
  const j=R.toLowerCase().indexOf("q"),S=R.slice(j+1)+R.slice(0,j),val=R[j]==="q"?iw(S):S;
  const W=can(sub(sub(v,{p:"p",q:val,r:"r"}),{p:"a",r:"b"}));
  if(W!==targets[i])throw Error("not the certified Schubert relator");
  out.push({w,L,slide:R,eliminate:val,relator:W,cert:i});
 }
 return {schubert:k,iso,out};
}
module.exports={run};
