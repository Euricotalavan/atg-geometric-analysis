#!/usr/bin/env node
"use strict";
const sigma=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const det=x=>x[0]*(x[4]*x[8]-x[5]*x[7])-x[1]*(x[3]*x[8]-x[5]*x[6])+x[2]*(x[3]*x[7]-x[4]*x[6]);

function kinds29(){
 const K=new Map,counts={base:0,odd:0,rim:0};
 const N=Array(9).fill(2),P=[0,1,2];
 function orient(a){const u=[];
   for(const p of sigma)for(const q of sigma)for(const t of [false,true]){
     const z=p.flatMap(i=>q.map(j=>a[t?3*j+i:3*i+j]));
     if([0,4,8].every(i=>z[i]%2===1))u.push(z.join(","));
   }
   if(!u.length)throw Error("actual polarized odd matching");
   return u.sort()[0];
 }
 function put(){
  if(!N.includes(2))return;counts.base++;
  if(Math.abs(det(N))%2!==1)return;counts.odd++;
  const rr=P.map(i=>N.slice(3*i,3*i+3).reduce((a,b)=>a+b)),cc=P.map(i=>N[i]+N[i+3]+N[i+6]);
  if(Math.min(...rr,...cc)<7)return;counts.rim++;
  const k=orient(N),a=k.split(",").map(Number);if(!K.has(k))K.set(k,{N:a,copies:0,light:Math.min(...rr,...cc)===7,twos:N.filter(x=>x===2).length});
  K.get(k).copies++;
 }
 function doN(i,left){
   if(i===8){N[i]=2+left;put();return;}
   for(let j=0;j<=left;++j){N[i]=2+j;doN(i+1,left-j);}
 }
 doN(0,11);
 const rows=[...K.entries()].sort(([a],[b])=>a<b?-1:1).map(([,x],idx)=>({...x,idx}));
 return {counts,rows};
}

function signedKey29(N,M){
 const OK=[];
 for(const p of sigma)for(const q of sigma)for(const t of [false,true]){
   const I=p.flatMap(i=>q.map(j=>t?3*j+i:3*i+j));
   if(!I.every((u,i)=>N[u]===N[i]))continue;
   const D=[0,4,8].map(j=>Math.sign(M[I[j]]));
   if(D.some(x=>!x))throw Error("odd diagonal after actual equivalent repr");
   for(const a of [-1,1])for(const b of [-1,1]){
     const H=[1,a,b];
     OK.push(I.map((u,i)=>D[i/3|0]*H[i/3|0]*H[i%3]*M[u]).join());
   }
 }
 return OK.sort()[0];
}

function run(){
 const R=kinds29(),H={};
 for(const r of R.rows){
   const M=new Map,N=r.N;
   let signed=0;
   function next(x,i){
    if(i===9){
     if(Math.abs(det(x))!==1)return;
     signed++;const c=signedKey29(N,x);if(!M.has(c))M.set(c,c.split(",").map(Number));return;
    }
    if(N[i]===2){next(x.concat(0),i+1);return;}
    for(let a=i%4===0?1:-N[i];a<=N[i];a+=2)next(x.concat(a),i+1);
   }
   next([],0);
   r.raw=signed;r.M=[...M.keys()].sort().map(k=>M.get(k));
   if(!r.M.length)throw Error("no signed class for this expected unsigned shape");
   const k=r.twos+":"+Number(r.light),t=H[k]??=[0,0,0];
   ++t[0];t[1]+=r.copies;t[2]+=r.M.length;
 }
 const dict=x=>JSON.stringify(Object.entries(x).sort());
 const want={"6:1":[3,72,3],"5:1":[12,684,47],"4:1":[56,3528,442],"3:1":[71,4896,1904],"2:1":[16,1116,1406],"2:0":[43,2502,2504],"3:0":[30,1872,499],"1:0":[10,576,1886],"4:0":[8,342,44],"6:0":[1,18,1],"5:0":[1,36,3]};
 if(R.counts.base!==75537||R.counts.odd!==15642||R.counts.rim!==15642||R.rows.length!==251||dict(H)!==dict(want))throw Error("actual finite N29 two-contact containing matrix register");
 return {...R,H};
}
module.exports={run};
if(require.main===module){const {counts,H,rows}=run();console.log(JSON.stringify({counts,H,shapes:rows.length,signed:rows.reduce((s,x)=>s+x.M.length,0)},null,2));}
