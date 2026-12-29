// R731 actual lower cube marked-M2 D20 local signed necessity replay A.
// No arbitrary h1 outside the sixteen true slots of this M1 torus.
const H=(v,k,s)=>6*v+2*k+s,V=x=>x/6|0,K=x=>x%6>>1,S=x=>x&1;
const eps=v=>(v^(v>>1)^(v>>2))&1,coh=(v,k)=>eps(v)?(3-k)%3:k;
const L=Array(48).fill(-1),R0=[],R1=[],R2=[],I1=[];
for(let v=0;v<8;v++){
 for(let k=0;k<3;k++){let w=v^(1<<coh(v,k));L[H(v,k,0)]=H(w,(3-k)%3,0)}
 for(let [cyc,R] of [[[0,2,4],R0],[[1,4,3,0,5,2],R1],[[1,3,5],R2]]) for(let i=0;i<cyc.length;i++)R[6*v+cyc[i]]=6*v+cyc[(i+cyc.length-1)%cyc.length];
}
for(let i=0;i<48;i++) I1[R1[i]]=i;
function norm(f){let i=f.indexOf(Math.min(...f));return f.slice(i).concat(f.slice(0,i))}
function faces(m,p,starts){let seen=new Set,F=[];for(let d of starts)if(!seen.has(d)){let f=[],x=d;do{if(x==null||x<0||seen.has(x)||m[x]<0||p[m[x]]==null)return null;seen.add(x);f.push(x);x=p[m[x]]}while(x!==d);F.push(norm(f))}return F.sort((a,b)=>a[0]-b[0])}
const F=faces(L,R0,Array.from({length:24},(_,i)=>2*i));
const E=F.map(f=>f.map(x=>Math.min(x,L[x]))), X=F.map(f=>f.map((d,i)=>H(V(d),3-K(d)-K(L[f[(i+f.length-1)%f.length]]),1)));
function pair(m,A,cb){if(!A.length){cb();return}let u=A[0];for(let i=1;i<A.length;i++){let v=A[i];m[u]=v;m[v]=u;pair(m,A.filter((x,j)=>j&&j!==i),cb);m[u]=m[v]=-1}}
function bij(m,A,B,cb){if(!A.length){cb();return}let u=A[0];for(let i=0;i<B.length;i++){let v=B[i];m[u]=v;m[v]=u;bij(m,A.slice(1),B.filter((x,j)=>j!==i),cb);m[u]=m[v]=-1}}
const out=[];
for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
 let sel=Array.from({length:6},(_,i)=>i).filter(i=>i!==a&&i!==b),cnt=new Map;for(let i of sel)for(let x of E[i])cnt.set(x,(cnt.get(x)||0)+1);
 let D0=[...cnt.keys()].filter(x=>cnt.get(x)===2).flatMap(x=>[x,L[x]]).sort((a,b)=>a-b);if(D0.length!==10)continue;
 let A=D0.map(x=>R1[L[x]]).sort((a,b)=>a-b),B=D0.map(x=>I1[x]).sort((a,b)=>a-b),I=A.filter(x=>B.includes(x)),AA=A.filter(x=>!I.includes(x)),BB=B.filter(x=>!I.includes(x)),T=sel.flatMap(i=>X[i]).sort((a,b)=>a-b),C=T.filter(x=>!A.includes(x)&&!B.includes(x)),m=L.slice();
 if(I.length!==6||AA.length!==4||BB.length!==4||C.length!==2||T.length!==16||new Set(T).size!==16||[...A,...B].some(x=>!T.includes(x)))throw Error("actual slots");
 m[C[0]]=C[1];m[C[1]]=C[0];
 let counts=[0,0,0,0,0],raw=[],pass=[];
 function test(){let key=T.map(x=>m[x]).join(","),stage=0;counts[0]++;let MF=faces(m,R1,T),D=MF?.find(f=>f.length===20&&f.filter(x=>!S(x)).sort((a,b)=>a-b).join()===D0.join());
  if(D){stage=1;counts[1]++;if(MF.map(x=>x.length).sort((a,b)=>a-b).join()==="4,4,4,20"){stage=2;counts[2]++;let UF=faces(m,R2,I);
   if(UF&&UF.map(x=>x.length).sort((a,b)=>a-b).join()==="1,1,4"){stage=3;counts[3]++;let U=faces(m,R2,AA);
    if(U&&U.length===1&&U[0].length===4&&U[0].slice().sort((a,b)=>a-b).join()===AA.join()){stage=4;counts[4]++;
     let cap=[...UF,...U],lab=x=>cap.findIndex(f=>f.includes(x)),dual=[];
     for(let i=0;i<D.length;i++)if(!S(D[i])&&D[i]<m[D[i]]){let d=D[i],e=Math.min(d,m[d]),j=D.indexOf(m[d]),ends=[lab(D[(i+19)%20]),lab(D[(i+1)%20])].sort((a,b)=>a-b),opp=[lab(D[(j+19)%20]),lab(D[(j+1)%20])].sort((a,b)=>a-b);if(ends[0]<0||ends.join()!==opp.join())throw Error("cap ends");
      let caps=sel.filter(f=>E[f].includes(e));if(caps.length!==2)throw Error("true lower faces");
      dual.push([e,ends,caps,coh(V(d),K(d))]);}
     dual.sort((a,b)=>a[0]-b[0]);pass.push({key,MF,UF,U,dual});
    }
   }
  }}
  raw.push([key,stage]);
 }
 pair(m,I,()=>bij(m,AA,BB,test));
 raw.sort((a,b)=>a[0].localeCompare(b[0]));pass.sort((a,b)=>a.key.localeCompare(b.key));out.push({sel,D0,A,B,I,C,T,counts,raw,pass});
}
return {L,F,X,out};