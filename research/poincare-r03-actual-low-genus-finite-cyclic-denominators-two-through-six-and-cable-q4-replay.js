"use strict";
const B=10n**24n, C=10n**15n, abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function fdiv(a,b){return a>=0n?a/b:-((-a+b-1n)/b);}
function rat(a,b=1n){if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const add=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],
      mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]);
function atan(z,K){let x=[0n,1n];for(let j=0;j<K;j++)x=add(x,rat(j%2?-1n:1n,BigInt(2*j+1)*z**BigInt(2*j+1)));return x;}
function piBox(){
 const lower=add(mul(atan(5n,24),[16n,1n]),mul(atan(239n,9),[-4n,1n]));
 const upper=add(mul(atan(5n,25),[16n,1n]),mul(atan(239n,8),[-4n,1n]));
 return [fdiv(lower[0]*B,lower[1]),fdiv(upper[0]*B,upper[1])+1n];
}
const FAC=[1n];for(let k=1;k<=46;k++)FAC.push(BigInt(k)*FAC[k-1]);
function cosPartial(a,b,K){
 let a2=a*a,b2=b*b,p=b2**BigInt(K-1),q=1n,F=FAC[2*K-2],den=p*F,s=0n;
 for(let j=0;j<K;j++){let t=p*q*(F/FAC[2*j]);s+=j%2?-t:t;if(j+1<K){p/=b2;q*=a2;}}
 return[2n*s,den];
}
function cosBox(j,p,P){
 if(P[1]*BigInt(2*j)>=P[0]*BigInt(p))throw Error("cos monotonic interval");
 const l=cosPartial(P[1]*BigInt(2*j),B*BigInt(p),22),u=cosPartial(P[0]*BigInt(2*j),B*BigInt(p),23);
 return[fdiv(l[0]*C,l[1]),fdiv(u[0]*C,u[1])+1n];
}
function evalZ(P,a,b){
 let X=P.at(-1),q=b;for(let i=P.length-2;i>=0;i--){X=X*a+P[i]*q;q*=b;}return X;
}
function primitive(P){let b=P.reduce((b,x)=>b*x[1]/gcd(b,x[1]),1n),Q=P.map(x=>x[0]*(b/x[1]));let d=Q.reduce(gcd,0n);return Q.map(x=>x/d);}
function sturm(P){
 let a=P,b=P.slice(1).map((x,i)=>x*BigInt(i+1)),S=[a,b];
 while(b.length){let A=a.map(x=>rat(x)),D=b.map(x=>rat(x));
 while(A.length>=D.length){let c=div(A.at(-1),D.at(-1)),k=A.length-D.length;
 for(let i=0;i<D.length;i++)A[i+k]=add(A[i+k],neg(mul(c,D[i])));
 while(A.length&&A.at(-1)[0]===0n)A.pop();}
 if(!A.length)break;let n=primitive(A).map(x=>-x);S.push(n);a=b;b=n;}
 return S;
}
function varAt(S,a,b){let old=0,N=0;for(const P of S){let z=evalZ(P,a,b),s=z<0n?-1:z>0n?1:0;if(s){if(old&&old!==s)N++;old=s;}}return N;}
const CY=new Map();
function pdiv(P,F){
 let R=P.slice(),Q=Array(Math.max(P.length-F.length+1,0)).fill(0n);
 for(let i=R.length-1;i>=F.length-1;i--){let j=i-F.length+1,q=R[i];Q[j]=q;
 for(let k=0;k<F.length;k++)R[j+k]-=q*F[k];}
 return R.some(x=>x!==0n)?null:Q;
}
function cyclo(n){
 if(CY.has(n))return CY.get(n);let F=Array(n+1).fill(0n);F[n]=1n;F[0]=-1n;
 for(let d=1;d<n;d++)if(n%d===0){F=pdiv(F,cyclo(d));if(!F)throw Error("cyclo division");}
 CY.set(n,F);return F;
}
function product(A,B){
 const F=Array(A.length+B.length-1).fill(0n);A.forEach((x,i)=>B.forEach((y,j)=>F[i+j]+=x*y));return F;
}
function supports(g){
 const R=[[2n],[0n,1n]],out=[];
 for(let k=2;k<=g;k++){let Q=[0n,...R[k-1]];R[k-2].forEach((x,i)=>Q[i]-=x);R.push(Q);}
 for(let z=0;z<2**(g-2);z++){
 let a=[g,g-1,...Array.from({length:g-2},(_,i)=>g-2-i).filter((_,i)=>z>>i&1)],P=Array(g+1).fill(0n),ordinary=Array(2*g+1).fill(0n);P[0]=1n;ordinary[g]=1n;let D=0;
 a.forEach((x,i)=>{let s=i%2?-1:1;D+=s*x*x;P[0]-=BigInt(2*s);ordinary[g]-=BigInt(2*s);ordinary[g+x]=ordinary[g-x]=BigInt(s);R[x].forEach((v,i)=>P[i]+=BigInt(s)*v);});
 let S=sturm(P), extra=0;
 if(S.at(-1).length!==1){
  if(!["-1,1","1,-1"].includes(S.at(-1).map(String).join(",")))throw Error("unexpected repeated factor "+[g,a,S.at(-1)]);
  let Q=Array(g).fill(0n);for(let i=g;i>=1;i--)Q[i-1]=P[i]+(Q[i]||0n);
  if(P[0]+Q[0]!==0n)throw Error("factor division");
  S=sturm(Q);extra=1;
 }
 if(S.at(-1).length!==1||evalZ(P,-2n,1n)===0n||evalZ(P,2n,1n)===0n)throw Error("squarefree or endpoint guard "+[g,a,S.at(-1).length,evalZ(P,-2n,1n),evalZ(P,2n,1n)]);
 const key=a.join(""), labeled={"541":[12,14],"652":[10,20],"6532":[21],"6521":[6,12,18],"762":[15,18],"8731":[10,12,24]}[key];
 if(labeled){const F=labeled.map(cyclo).reduce(product,[1n]);
 if(F.length!==ordinary.length||F.some((x,i)=>x!==ordinary[i]))throw Error("cyclotomic label");}
 out.push({key,D,S,extra,ordinary});
 }
 return out;
}
function resultant(F,p){
 const d=F.length-1, columns=[];
 for(let j=0;j<d;j++){
   let a=Array(d).fill(0n);a[j]=1n;
   for(let i=0;i<p;i++){let x=a.at(-1);a=[0n,...a.slice(0,-1)];for(let k=0;k<d;k++)a[k]-=x*F[k];}
   a[j]-=1n;columns.push(a);
 }
 let A=Array.from({length:d},(_,i)=>columns.map(v=>v[i])),prev=1n,sign=1n;
 for(let k=0;k<d-1;k++){
  let i=k;while(i<d&&A[i][k]===0n)i++;if(i===d)return 0n;
  if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign;}
  const pivot=A[k][k];
  for(let i=k+1;i<d;i++)for(let j=k+1;j<d;j++){let x=pivot*A[i][j]-A[i][k]*A[k][j];if(x%prev!==0n)throw Error("Bareiss division");A[i][j]=x/prev;}
  for(let i=k+1;i<d;i++)A[i][k]=0n;prev=pivot;
 }
 return abs(sign*A.at(-1).at(-1));
}

function addZ(A,B){return Array.from({length:Math.max(A.length,B.length)},(_,i)=>(A[i]||0n)+(B[i]||0n));}
function slots(orders,d){
  let A=[];
  for(let m of orders) for(let j=1;2*j<m;j++)if(gcd(BigInt(j),BigInt(m))===1n)A.push({j,m});
  A.sort((a,b)=>a.j*b.m-b.j*a.m);
  for(let i=1;i<A.length;i++)if(A[i-1].j*A[i].m>=A[i].j*A[i-1].m)throw Error("bad primitive root order");
  return A.map((x,i)=>x.m===d?i:-1).filter(x=>x>=0);
}
function sign(mask,i){return (mask>>i)&1?1:-1;}
function run(){
 const Pi=piBox(),cache=new Map(),rows=[],repeated=[];
 const J=addZ(product([1n,1n,0n,-2n,-2n,-1n],cyclo(15)),
              product([0n,0n,1n,1n,0n,0n,1n,1n],cyclo(18)));
 if(J[0]!==1n||J.slice(1).some(x=>x!==0n))throw Error("explicit Phi15/Phi18 Bezout control");
 const phi12=slots([12,14],12),phi15=slots([15,18],15);
 if(phi12.join(",")!=="1,4"||phi15.join(",")!=="1,2,3,6")throw Error("parity slots");
 for(let g=2;g<=9;g++){
  const shapes=supports(g);
  for(let R of shapes)if(R.extra)repeated.push({g,key:R.key});
  for(let q=(g===9?4:2);q<=(g===9?4:6);q++){
  const row={g,q,supports:shapes.length,tested:0,resonant:0,signed:0,unit:[],kept:[]};
  for(const {key,D,S,extra,ordinary} of shapes){
   const vTop=varAt(S,2n,1n),vBot=varAt(S,-2n,1n);
   for(let m=2*g-1;m<=4*g-2;m++)for(let e of [-1,1]){
    if(m===2*g-1&&e===-1)continue;
    const p=q*m+e;if(131*p>=900*(2*g-1))continue;
    const b=p%2?1:2,N=p/b;let res=false;
    for(let d=2;d<=p;d++)if(p%d===0&&pdiv(ordinary,cyclo(d)))res=true;
    if(res){row.resonant++;continue;}
    if(!cache.has(N))cache.set(N,Array.from({length:Math.floor((N-1)/2)},(_,i)=>cosBox(i+1,N,Pi)));
    let oldV=vTop,counts=[];
    cache.get(N).forEach(([l,u],j)=>{
      const v=varAt(S,l,C),vU=varAt(S,u,C);
      if(v!==vU||evalZ(S[0],l,C)===0n||evalZ(S[0],u,C)===0n||v<oldV||v>vBot)throw Error("uncertified angular cut "+[g,key,p,N,j+1]);
      for(let k=oldV;k<v;k++)counts.push(N-1-2*j);oldV=v;
    });
    // For even N the skipped midpoint is an actual single sample.
    for(let k=oldV;k<vBot;k++)counts.push(N%2?0:1);
    if(counts.length!==vBot-vTop)throw Error("missed root");
    // Duplicate the unique allowed double-root angle, i.e. y=1 at 1/6,
    // at its actual angular location.  Equal weights cover half-jumps -2,0,+2.
    if(extra){
      const C0=N-1-2*Math.floor(N/6);
      const k=counts.lastIndexOf(C0);if(k<0)throw Error("missing repeated root slot");
      counts.splice(k,0,C0);
    }
    // Exact slot order for split factors, because all these rational angles are known.
    if(key==="541"||key==="762"){
      const orders=key==="541"?[12,14]:[15,18], rational=[];
      for(let o of orders)for(let z=1;2*z<o;z++)if(gcd(BigInt(o),BigInt(z))===1n)rational.push({z,o});
      rational.sort((a,b)=>a.z*b.o-b.z*a.o);
      if(rational.length!==counts.length||rational.some((x,i)=>N-1-2*Math.floor(N*x.z/x.o)!==counts[i]))throw Error("actual rational angular mark mismatch");
    }
    row.tested++;
    for(let s=0;s<2**counts.length;s++)if(counts.reduce((z,c,i)=>z+sign(s,i)*c,0)===-4*q*D/b){
      row.signed++;
      if(resultant(ordinary,p)!==1n)continue;
      const pass=(key!=="541"||phi12.reduce((z,i)=>z*sign(s,i),1)===-1)
              && (key!=="762"||phi15.reduce((z,i)=>z*sign(s,i),1)===1);
      const r={p,m,e,key,s,counts,pass};
      row.unit.push(r);
      if(pass)row.kept.push(r);
    }
   }
  }
  rows.push(row);
  }
 }
 
 if(repeated.map(x=>x.key).join(",")!=="6541,876542,8761")throw Error("unexpected repeated roster");
 return{phi12,phi15,bezout:J.map(String),repeated,rows};
}
module.exports={run};
