"use strict";
const rows=[
 [43,7,11,2,3,2,8,1],
 [53,8,13,2,3,2,8,1],
 [77,13,19,2,5,2,12,-1],
 [83,14,21,2,5,2,13,1],
 [103,19,17,3,3,2,18,1],
 [113,21,19,3,3,2,18,1]
];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function check(cond,msg){if(!cond)throw Error(msg)}
function frac(a,b){let d=gcd(a,b);return [a/d,b/d]}
function roots(A,B){let m=A*B,r=[];for(let a=1n;a<m;a++)if(a%A!==0n&&a%B!==0n)r.push(frac(a,m));return r}
function run(){
 let out=[];
 for(const row of rows){
  const [p,g,A,B,u,v,r,eps]=row.map(BigInt);
  const rr=roots(A,B);
  for(const [a,d] of roots(u,v))for(let j=0n;j<B;j++)rr.push(frac(a+j*d,d*B));
  const unique=new Set(rr.map(v=>v.join("/")));
  check(BigInt(rr.length)===2n*g&&unique.size===rr.length,"actual simple roots");
  check(rr.every(([a,b])=>p*a%b!==0n),"no sampled root");
  const upper=rr.filter(([a,b])=>2n*a<b).sort(([a,b],[c,d])=>a*d<c*b?-1:a*d>c*b?1:0);
  check(BigInt(upper.length)===g,"root half count");
  const weights=upper.map(([a,b])=>(p-1n)/2n-(p*a/b));
  const Dn=(A*A-1n)*(B*B-1n)+B*B*(u*u-1n)*(v*v-1n);
  check(Dn%12n===0n,"actual derivative integrality");
  const D=Dn/12n,delta=p-6n*r;
  check(delta===5n||delta===-5n,"actual I cone mark");
  const lambda=-eps*(delta>0n?1n:-1n)-D;
  let counts=new Map([[0n,1n]]);
  for(let w of weights){let next=new Map();for(let [s,c] of counts)for(const e of [-1n,1n]){
      let y=s+e*w;next.set(y,(next.get(y)||0n)+c);
   }counts=next;}
  const total=[...counts.values()].reduce((x,y)=>x+y,0n);
  check(total===2n**g,"full sign assignments");
  const matches=[...counts].filter(([s])=>(s-2n*lambda)%(4n*p)===0n).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
  check(matches.every(([s])=>s%2n===0n),"integral equivariant Casson");
  const vals=matches.map(([s,c])=>[(s/2n).toString(),c.toString()]);
  const count=matches.reduce((x,y)=>x+y[1],0n);
  let patterns=[];
  if(g<=8n){
    for(let m=0n;m<2n**g;m++){
     let s=0n,sign="";
     for(let i=0;i<weights.length;i++){let e=(m>>BigInt(i))&1n?1n:-1n;s+=e*weights[i];sign+=e===1n?"+":"-"}
     if((s-2n*lambda)%(4n*p)===0n)patterns.push(sign);
    }
    check(BigInt(patterns.length)===count,"small patterns");
  }
  out.push({p:String(p),g:String(g),upper:upper.map(x=>x.join("/")),weights:weights.map(String),
    lambda:String(lambda),possibleSignatureEighthAndCounts:vals,patterns,pass:String(count),total:String(total)});
 }
 return out;
}
module.exports={run};
