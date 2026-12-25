"use strict";
// The only input is the already exact unsigned no-short N30 register.
const expect=[[11,0,1,[3,3],[5,4]],[14,0,1,[3,3],[7,2]],[15,1,0,[7,2],[3,4]],[16,0,1,[3,3],[7,2]],[17,0,1,[3,3],[7,2]],[18,0,1,[3,3],[9,2]],[20,0,1,[3,3],[3,6]],[21,0,1,[3,3],[3,8]],[23,0,1,[3,3],[3,6]],[26,0,1,[3,3],[3,6]],[30,0,1,[3,3],[5,4]],[32,0,1,[3,3],[5,4]],[36,0,1,[3,3],[7,2]],[44,0,1,[3,3],[3,6]],[48,0,1,[3,3],[5,4]],[49,1,2,[4,5],[3,3]],[51,0,1,[3,3],[5,4]],[58,0,1,[3,3],[3,6]],[65,0,1,[3,3],[3,6]],[79,0,1,[3,4],[7,3]],[80,0,1,[3,4],[7,2]],[82,0,1,[3,4],[3,6]],[92,0,1,[3,4],[5,4]],[96,0,1,[3,4],[7,3]],[103,0,1,[3,4],[3,6]],[108,0,1,[3,4],[5,4]],[116,0,1,[3,6],[5,3]]];
function run(selector){
 const out=[],counts={thin:0,four:0},Q=selector().exception;
 const end=xs=>{
  const [a,b]=xs.slice().sort((x,y)=>x-y);
  if(a+b+2<=10)return "short";
  if(a<=3)return "thin";
  if(a===4&&b===5)return "four";
  return null;
 };
 for(const q of Q){
  let found;
  for(let i=0;i<9;i++){
   if(q.a[i]!==2)continue;
   const r=i/3|0,c=i%3;
   const row=q.a.slice(3*r,3*r+3).filter((_,k)=>k!==c);
   const col=[q.a[c],q.a[3+c],q.a[6+c]].filter((_,k)=>k!==r);
   const a=end(row),b=end(col);
   if((a==="short")=== (b==="short")||a===null||b===null)continue;
   const long=a==="short"?b:a;counts[long]++;
   found=[q.id,r,c,row,col];break;
  }
  if(!found)throw Error("no whole actual two-contact position meets both local bounds: "+q.id);
  out.push(found);
 }
 if(counts.thin!==19||counts.four!==8||JSON.stringify(out)!==JSON.stringify(expect))throw Error("exact safe short-long pair register");
 return {counts,out};
}
if(typeof module==="object")module.exports={run};
if(typeof require==="function"&&typeof module==="object"&&require.main===module){
 const old=require("./poincare-r03-n30-two-contact-unsigned-and-short-pair-selector.js");
 console.log(JSON.stringify(run(old.run),null,2));
}