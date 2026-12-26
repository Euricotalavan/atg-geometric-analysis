"use strict";
const affine=[[-3,3,0,1],[-3,5,-1,-1],[-2,-2,-1,-3],[-2,-1,4,12],[-2,0,-8,-21],[-2,1,8,20],[-2,2,-4,-8],[-2,3,0,-2],[-2,4,0,2],[-1,-2,4,10],[-1,-1,-12,-30],[-1,0,16,40],[-1,1,-12,-29],[-1,2,4,10],[-1,3,-1,-1],[0,-4,-1,-1],[0,-3,4,10],[0,-2,-12,-29],[0,-1,16,40],[0,0,-12,-30],[0,1,4,10],[1,-5,0,2],[1,-4,0,-2],[1,-3,-4,-8],[1,-2,8,20],[1,-1,-8,-21],[1,0,4,12],[1,1,-1,-3],[2,-6,-1,-1],[2,-4,0,1]];
const test=(a,msg)=>{if(!a)throw Error(msg);}, eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
const S=[1,1,1,1,1,1], mul=(A,B)=>{const C=Array(A.length+B.length-1).fill(0);A.forEach((a,i)=>B.forEach((b,j)=>C[i+j]+=a*b));return C;};
function specialize(a,b){
 const F=new Map();
 for(const [x,y,c,d]of affine){const k=a*x+b*y,[u,v]=F.get(k)||[0,0];F.set(k,[u+c,v+d]);}
 return F;
}
function factor(A,L,k,p0,p1){
 const B=mul(L,p0), C=mul(L,p1);
 const E=new Map(B.map((x,i)=>[k+i,[-x,-(C[i]||0)]]).filter(([,v])=>v.some(Boolean)));
 const V=new Map([...A].filter(([,v])=>v.some(Boolean)));
 test(V.size===E.size&&[...V].every(([k,w])=>eq(w,E.get(k))),"exact Laurent specialization/factor");
}
function qr(v,p){
 let a=v.slice();const q=Array(Math.max(0,a.length-p.length+1)).fill(0n);
 for(let j=q.length-1;j>=0;j--){let c=a[j+p.length-1];q[j]=c;for(let i=0;i<p.length;i++)a[j+i]-=c*p[i];}
 return [q,a.slice(0,p.length-1)];
}
function cyclo(n){
 const F=[[]];for(let k=1;k<=n;k++){
  let v=Array(k+1).fill(0n);v[0]=-1n;v[k]=1n;
  for(let d=1;d<k;d++)if(k%d===0){const [q,r]=qr(v,F[d]);test(!r.some(Boolean),"exact cyclotomic division");v=q;}
  F[k]=v;
 }return F;
}
const J0=[1,-1,1,-1,1,-1,1],J1=[1,-3,4,-4,4,-3,1],K0=[1,-5,9,-5,1],K1=[3,-15,24,-15,3];
function oppositeAtExceptionalJ1(){
 const P=[2,-1,-2,1,-2,-1,2,1,-2,1],Q=[2,-1,2,1,-2,-1,2,-1,-2,1],perm=[null,[0,2,1],[1,0,2]],mark=[[1,0],[0,3],[2,4]];
 const w=Array.from({length:4},()=>P).flat().concat(Array.from({length:4},()=>Q).flat());
 const r=[1,...w,-2,...w.slice().reverse().map(x=>-x)], wt=[0,1,0,0,1];
 const pow=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
 const M=[0,1,2].map(start=>{
  let sheet=start,y=0;const row=[[0,0],[0,0],[0,0]];
  for(const x of r){let g=Math.abs(x),d=perm[g][sheet],z=x>0?mark[sheet][g-1]:-mark[d][g-1];sheet=d;
   if(z<0)y-=wt[-z];
   if(Math.abs(z)>=2){const v=pow[(y%6+6)%6],u=row[Math.abs(z)-2];u[0]+=Math.sign(z)*v[0];u[1]+=Math.sign(z)*v[1];}
   if(z>0)y+=wt[z];
  }
  test(sheet===start&&y===0,"actual lifted relator closes with zero monodromy weight");return row;
 });
 test(eq(M,[[[2,0],[0,-2],[0,0]],[[-1,2],[1,-2],[0,0]],[[2,-2],[0,2],[0,0]]]),"exact j1 J-deleted Fox matrix over Q(ζ6)");
 const m=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]];
 const A=m(M[0][0],M[1][1]),B=m(M[0][1],M[1][0]),d=A.map((x,i)=>x-B[i]);
 test(eq(d,[-2,-2]),"true rank-two minor at the double cyclotomic root");return {matrix:M,minor:d};
}
function run(){
 factor(specialize(1,0),S,-3,[1],[0]);
 factor(specialize(0,1),S,-6,J0,J1);
 factor(specialize(2,1),S,-6,K0,K1);
 const F=cyclo(72), out=[];
 for(const [name,A,B]of [["J",J0,J1],["K",K0,K1]])for(let n=1;n<F.length;n++)if(F[n].length<=A.length){
  const [,a]=qr(A.map(BigInt),F[n]),[,b]=qr(B.map(BigInt),F[n]);const z=b.findIndex(x=>x!==0n);
  test(z>=0||a.some(Boolean),"no identically vanishing cyclotomic residue");
  if(z>=0&&a[z]%b[z]===0n){
   const x=-a[z]/b[z];
   if(x>=0n&&a.every((v,i)=>v+x*b[i]===0n))out.push([name,n,x.toString()]);
  }
 }
 test(eq(out,[["J",6,"1"],["J",14,"0"]]),"exact nonnegative parameter cyclotomic exceptions");
 return {J0,J1,K0,K1,cyclotomicExceptions:out,exceptionalJ1:oppositeAtExceptionalJ1()};
}
module.exports={run};