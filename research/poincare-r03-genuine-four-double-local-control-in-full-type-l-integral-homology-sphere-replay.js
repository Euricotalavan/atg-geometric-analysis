"use strict";
// Row 8 of the genuine one-sided four-double control: actual original marking.
const D=[2,3,-1,-2,-3,4,4,-1],J=[1,4,2,-3,1,4,2,-3,1,-4,3,2];
const inv=w=>[...w].reverse().map(x=>-x);
function lift(w,p){
 const s=p,a=[];
 for(const x of w){if(x<0)p^=1;const r=2*(Math.abs(x)-1)+p;
  if(r)a.push(Math.sign(x)*r);if(x>0)p^=1;}
 if(s!==p)throw Error("odd actual lift");return a;
}
function magn(w,n){
 const Q=Array.from({length:n},()=>Array(n).fill(0)),v=Array(n).fill(0);
 for(const x of w){const j=Math.abs(x)-1,s=Math.sign(x);
  for(let i=0;i<n;i++)Q[i][j]+=s*v[i];if(s<0)Q[j][j]++;v[j]+=s;}
 return {Q,v};
}
const same=(a,b)=>a.join()===b.join();
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const d0=lift(D,0),d1=lift(D,1),j0=lift(J,0),j1=lift(J,1);
const d=magn(d0,7).v,J0=magn(j0,7).v,J1=magn(j1,7).v;
if(!same(d,magn(d1,7).v))throw Error("old lifts differ");
const i=3,j=4,k=6;
const minor=d[i]*(J0[j]*J1[k]-J0[k]*J1[j])-J0[i]*(d[j]*J1[k]-d[k]*J1[j])+J1[i]*(d[j]*J0[k]-d[k]*J0[j]);
if(minor!==1)throw Error("dependent in capped old horizontal");
const dA=magn(D,4).v,jA=magn(J,4).v;
if(!same(dA,[-2,0,0,2])||!same(jA,[3,3,-1,1]))throw Error("wrong original marking");

// Annex a genuine annulus between the two old cuffs; T=8 is its comparison.
const cap=magn([...d0,-8,...inv(d1),8],8),jj=magn(j0,8).v;
if(cap.v.some(Boolean)||cap.Q.some((a,i)=>a.some((x,j)=>x!==-cap.Q[j][i])))throw Error("bad cap tensor");
const B=cap.Q.map((a,i)=>[...a,jj[i]]);
for(let i=0;i<8;i++){
 const k=B.findIndex((r,t)=>t>=i&&Math.abs(r[i])===1);
 if(k<0)throw Error("missing integral pivot");
 [B[i],B[k]]=[B[k],B[i]];const u=B[i][i];B[i]=B[i].map(v=>v*u);
 for(let l=0;l<8;l++)if(l!==i){const w=B[l][i];B[l]=B[l].map((v,j)=>v-w*B[i][j]);}
}
if(B.some((a,i)=>a.slice(0,8).some((x,j)=>x!==+(i===j))))throw Error("not reduced");
const cov=B.map(a=>a[8]);
if(!same(cov,[3,-3,-1,-1,5,0,3,1]))throw Error("wrong integral j covector");
function free(r){
 const i=r>>1,p=r&1,a=[2*p-1,0,0,0];a[i]++;
 // d/2 gives A4=A1; j gives A3=4A1+3A2 in the torsion-free quotient.
 return [a[0]+4*a[2]+a[3],a[1]+3*a[2]];
}
const V=Array.from({length:7},(_,k)=>free(k+1));
const c=cov.findIndex((x,i)=>i<7&&Math.abs(x)===1);
const im=V.flatMap((v,i)=>i===c?[]:[[v[0]-cov[i]*cov[c]*V[c][0],v[1]-cov[i]*cov[c]*V[c][1]]]);
let index=0;for(const a of im)for(const b of im)index=gcd(index,a[0]*b[1]-a[1]*b[0]);
if(index!==2)throw Error("wrong actual cap free index");
console.log(JSON.stringify({oldMark:dA,foreignMark:jA,actualCoverMinor:minor,cov,im,index}));
