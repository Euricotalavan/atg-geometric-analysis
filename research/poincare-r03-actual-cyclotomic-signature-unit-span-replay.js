"use strict";
function check(c,m){if(!c)throw Error(m)}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function spans(N){
 let emb=[],basis=new Map(),gens=[{d:1n,a:1n,minus:true}];
 for(let j=1n;2n*j<N;j++)if(gcd(j,N)===1n)emb.push(j);
 const m=emb.length,all=(1n<<BigInt(m))-1n;
 const insert=x=>{for(let i=m-1;i>=0;i--)if((x>>BigInt(i))&1n){if(basis.has(i))x^=basis.get(i);else{basis.set(i,x);return;}}};
 insert(all);
 for(let d=3n;d<=N;d++)if(N%d===0n)
  for(let a=1n;a<2n*d;a+=2n)if(gcd(a,d)===1n){
   let mask=0n;for(let i=0;i<m;i++){let j=emb[i];
     check((a*j)%d!==0n&&j%d!==0n,"actual real-unit nonzero");
     if((a*j/d-j/d)&1n)mask|=1n<<BigInt(i);
   }insert(mask);gens.push({d,a,mask});
 }
 const contains=x=>{for(let i=m-1;i>=0;i--)if((x>>BigInt(i))&1n){if(!basis.has(i))return false;x^=basis.get(i);}return x===0n};
 return {N,emb,m,rank:basis.size,contains,count:gens.length};
}
function run(modular,parity){
 let table=[[12,1],[20,3],[51,15],[57,17],[22,5],[26,6],[38,9],[18,3]],B=new Map();
 for(let [n,r] of table){let b=spans(BigInt(n));check(b.rank===r,"unit sign rank");B.set(String(n),b)}
 let rows=modular.run(),patterns=parity.run(modular),checked=[];
 for(let {p,pass} of patterns.filter(x=>x.p!=="83")){
   let row=rows.find(r=>r.p===p),orders=[...new Set(row.upper.map(s=>s.split("/")[1]))];
   check(orders.length===2,"two isolated orders");
   for(let pattern of pass)for(let N of orders){
    let b=B.get(N),sign=pattern.split("").filter((_,j)=>row.upper[j].split("/")[1]===N);
    check(sign.length===b.m,"actual block size");
    let mask=0n;for(let j=0;j<b.m;j++){let ref=j%2===0?"-":"+";if(sign[j]!==ref)mask|=1n<<BigInt(j);}
    check(b.contains(mask),"actual signed pattern realizable in integral lattice");
   }
   checked.push({p,patterns:pass.length});
 }
 return {spans:[...B.values()].map(b=>({N:String(b.N),degree:b.m,unitCount:b.count,rank:b.rank})),checked};
}
module.exports={run};