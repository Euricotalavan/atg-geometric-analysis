"use strict";
function check(c,m){if(!c)throw Error(m)}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function span(N){
 let e=[],basis=new Map();for(let j=1n;2n*j<N;j++)if(gcd(j,N)===1n)e.push(j);
 let m=e.length;
 function reduce(x){for(let i=m-1;i>=0;i--)if((x>>BigInt(i))&1n){if(basis.has(i))x^=basis.get(i);else return [x,i];}return [0n,-1];}
 function put(x){let [y,i]=reduce(x);if(y)basis.set(i,y);}
 put((1n<<BigInt(m))-1n);
 for(let d=3n;d<=N;d++)if(N%d===0n)for(let a=1n;a<2n*d;a+=2n)if(gcd(a,d)===1n){
   let mask=0n;for(let i=0;i<m;i++){let j=e[i];check((a*j)%d!==0n&&j%d!==0n,"unit signs regular");
    if((a*j/d-j/d)&1n)mask|=1n<<BigInt(i);}
   put(mask);
 }
 return {m,rank:basis.size,contains:x=>reduce(x)[0]===0n};
}
function run(modular,parity){
 let orders=[6n,14n,42n,20n],expected=[1,3,5,3],B=new Map();
 for(let i=0;i<orders.length;i++){let N=orders[i],b=span(N);check(b.rank===expected[i],"unit span");B.set(String(N),b);}
 let row=modular.run().find(r=>r.p==="83"),passes=parity.run(modular).find(r=>r.p==="83").pass,output=[];
 for(let sig of passes){
   let blocks=orders.map(N=>sig.split("").filter((_,i)=>row.upper[i].split("/")[1]===String(N)).join(""));
   let mixedAllNegative=blocks.slice(0,3).every(s=>/^[-]+$/.test(s));
   for(let i=0;i<orders.length;i++){
    let b=B.get(String(orders[i])),sign=blocks[i],mask=0n;
    check(sign.length===b.m,"actual block angle count");
    for(let j=0;j<b.m;j++)if(sign[j]!== (j%2===0?"-":"+"))mask|=1n<<BigInt(j);
    if(!mixedAllNegative||i===3)check(b.contains(mask),"actual isolated control sign");
   }
   check(blocks[3]==="----"||blocks[3]==="--++","actual chosen Casson-unit handle");
   output.push({sig,blocks,mixed:mixedAllNegative?"T(2,21)":"integral trace direct sum"});
 }
 check(output.filter(x=>x.mixed==="T(2,21)").length===1,"mixed control count");
 return {ranks:orders.map((N,i)=>[String(N),expected[i]]),output};
}
module.exports={run};