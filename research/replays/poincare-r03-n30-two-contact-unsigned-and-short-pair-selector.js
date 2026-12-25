"use strict";
const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const tr=[0,1,2];
function determinant(x){return x[0]*(x[4]*x[8]-x[5]*x[7])-x[1]*(x[3]*x[8]-x[5]*x[6])+x[2]*(x[3]*x[7]-x[4]*x[6]);}
function widths(x){return [tr.map(i=>x[3*i]+x[3*i+1]+x[3*i+2]),tr.map(i=>x[i]+x[i+3]+x[i+6])];}
function canonical(N){
 const options=[];
 for(const swap of [false,true])for(const p of permutations)for(const q of permutations){
  const a=p.flatMap(i=>q.map(j=>N[swap?3*j+i:3*i+j]));
  if((a[0]&1)&&(a[4]&1)&&(a[8]&1))options.push(a.join(","));
 }
 if(options.length===0)throw Error("odd fitting of actual row-col labels");
 return options.sort()[0];
}
function run(){
 const N=Array(9).fill(2),shapes=new Map, labels=[0,0,0];
 function many(i,left){
  if(i<8){for(let x=0;x<=left;x++){N[i]=2+x;many(i+1,left-x);}return;}
  N[i]=2+left;
  if(!N.includes(2))return;
  labels[0]++;
  if(Math.abs(determinant(N))%2!==1)return;
  labels[1]++;
  const [r,c]=widths(N);if(Math.min(...r,...c)<8)return;
  labels[2]++;
  const k=canonical(N);
  if(!shapes.has(k))shapes.set(k,k.split(",").map(Number));
 }
 many(0,12);
 const total=[0,0,0,0,0],long=[0,0,0,0,0],exception=[],longIds=[];
 let maxChosenWidth=0;
 for(const [id,k] of [...shapes.keys()].sort().entries()){
  const a=shapes.get(k),[r,c]=widths(a);
  const w=a.flatMap((m,i)=>m===2?[[r[i/3|0],c[i%3]]]:[]);
  if(w.length<1||w.length>5)throw Error("exact unsigned entry count");
  total[w.length-1]++;
  if(!w.some(z=>Math.min(...z)<=10))throw Error("some actual short end");
  if(w.some(z=>Math.max(...z)<=10))continue;
  long[w.length-1]++;
  longIds.push(id);exception.push({id,a,r,c,w});
  maxChosenWidth=Math.max(maxChosenWidth,...w.flat());
 }
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 if(labels[0]!==125805||!equal(total,[16,51,37,17,3])||
    !equal(long,[4,13,6,4,0])||maxChosenWidth!==13||
    !equal(longIds,[11,14,15,16,17,18,20,21,23,26,30,32,36,44,48,49,51,58,65,79,80,82,92,96,103,108,116]))
     throw Error("literal unsigned selector counts");
 return {labels,types:shapes.size,total,long,longIds,exception};
}
if(typeof module==="object")module.exports={run};
if(typeof require==="function"&&typeof module==="object"&&require.main===module)
 console.log(JSON.stringify(run(),null,2));