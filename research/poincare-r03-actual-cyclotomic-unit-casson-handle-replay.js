"use strict";
function check(c,m){if(!c)throw Error(m)}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function run(){
 const specs=[
  [12,[1,0,-1,0,1],"-+",1,1,[2],[0],[-1,0,-1,-1]],
  [20,[1,0,-1,0,1,0,-1,0,1],"--++",5,3,[0,-5],[0,-3],[-3,-1,-2,-1]],
  [20,[1,0,-1,0,1,0,-1,0,1],"----",20,7,[0,-2],[2,-4],[-1,0,-1,-1]],
  [18,[1,0,0,-1,0,0,1],"-+-",1,1,[0],[0,-4],[-1,0,-1,-1]],
  [18,[1,0,0,-1,0,0,1],"--+",9,7,[0,2],[3,-6],[-7,-2,-3,-1]]
 ];
 let output=[];
 for(let [N0,f0,sign,d0,a0,xs,ys,want] of specs){
  let N=BigInt(N0),d=BigInt(d0),a=BigInt(a0),f=f0.map(BigInt),n=f.length-1,m=n/2;
  const red=v=>{v=v.slice();while(v.length<n)v.push(0n);for(let i=v.length-1;i>=n;i--){let c=v[i];for(let j=0;j<n;j++)v[i-n+j]-=c*f[j];}return v.slice(0,n)};
  const mul=(v,w)=>{let z=Array(v.length+w.length-1).fill(0n);v.forEach((x,i)=>w.forEach((y,j)=>z[i+j]+=x*y));return red(z)};
  const mon=k=>{k=Number((BigInt(k)%N+N)%N);let z=Array(k+1).fill(0n);z[k]=1n;return red(z)};
  const add=(v,w)=>v.map((x,i)=>x+w[i]),neg=v=>v.map(x=>-x),one=mon(0);
  const poly=xs=>xs.reduce((v,k)=>add(v,k<0?neg(mon(-k-1)):mon(k)),red([]));
  const bar=v=>v.reduce((z,x,k)=>add(z,mon(-k).map(y=>y*x)),red([]));
  let u=one;
  if(d!==1n){let q=red([]);for(let j=0n;j<a;j++)q=add(q,mon(j*N/d));u=mul(q,mon((1n-a)/2n*N/d));}
  let inv=red([]);for(let k=1;k<=n;k++)for(let j=0;j<k;j++)inv=add(inv,mon(j).map(x=>x*f[k]));
  check(mul(inv,add(one,neg(mon(1)))).every((x,j)=>x===one[j]),"actual inverse");
  let b=mul(mon(m-1),u);
  const om=(x,y)=>mul(mul(b,x),bar(y))[n-1],sf=(x,y)=>om(x,mul(inv,y));
  let x=poly(xs),y=poly(ys);
  check(om(x,y)===1n&&om(y,x)===-1n&&om(x,x)===0n&&om(y,y)===0n,"primitive symplectic handle");
  let mat=[sf(x,x),sf(x,y),sf(y,x),sf(y,y)];
  check(mat.every((q,i)=>q===BigInt(want[i])),"marked Seifert entries");
  check(mat[0]*mat[3]-mat[1]*mat[2]===1n,"unit Casson handle");
  let signs="";for(let j=1n;2n*j<N;j++)if(gcd(j,N)===1n){
    let uNeg=d===1n?false:Boolean((a*j/d-j/d)&1n);let refNeg=signs.length%2===0;
    signs+=(uNeg!==refNeg)?"-":"+";
  }
  check(signs===sign,"genuine block signs");
  output.push({N:N0,sign,d:d0,a:a0,Omega:"1",matrix:mat.map(String),det:"1"});
 }
 return output;
}
module.exports={run};