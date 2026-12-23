// Exact certificate for the original q=2 unipotent-dihedral family.
const p=17,mod=x=>(x%p+p)%p, A=(c,m)=>{if(!c)throw Error(m);};
function determinant(M){M=M.map(r=>r.map(BigInt));let s=1n,t=1n,N=M.length;for(let i=0;i<N-1;i++){if(!M[i][i]){let j=i+1;while(j<N&&!M[j][i])j++;if(j===N)return 0n;[M[i],M[j]]=[M[j],M[i]];s=-s;}for(let j=i+1;j<N;j++)for(let k=i+1;k<N;k++)M[j][k]=(M[j][k]*M[i][i]-M[j][i]*M[i][k])/t;t=M[i][i];}return s*M[N-1][N-1];}
function res(a,b){let n=a.length-1,m=b.length-1,M=Array.from({length:m+n},()=>Array(m+n).fill(0));for(let i=0;i<m;i++)for(let j=0;j<a.length;j++)M[i][i+j]=a[j];for(let i=0;i<n;i++)for(let j=0;j<b.length;j++)M[m+i][i+j]=b[j];return determinant(M);}
const pol=[[[1,-1,-2,-1],[1,3,3,2,1]],[[1,-3,3,-2,1],[1,1,-2,1]]];
const inv=a=>{for(let c=1;c<p;c++)if(mod(a*c)===1)return c;throw Error('zero inverse');};
const trim=a=>{while(a.length&&a[0]===0)a.shift();return a;};
const rem=(a,b)=>{a=[...a];while(a.length>=b.length){let c=mod(a[0]*inv(b[0]));for(let i=0;i<b.length;i++)a[i]=mod(a[i]-c*b[i]);trim(a);}return a;};
const pgcd=(a,b)=>{a=a.map(mod);b=b.map(mod);while(b.length)[a,b]=[b,rem(a,b)];return a.map(x=>mod(x*inv(a[0])));};
const mm=(a,b)=>[mod(a[0]*b[0]+a[1]*b[2]),mod(a[0]*b[1]+a[1]*b[3]),mod(a[2]*b[0]+a[3]*b[2]),mod(a[2]*b[1]+a[3]*b[3])];
const minv=a=>{let d=inv(mod(a[0]*a[3]-a[1]*a[2]));return [mod(d*a[3]),mod(-d*a[1]),mod(-d*a[2]),mod(d*a[0])];};
const Mpow=(a,j)=>j<0?Mpow(minv(a),-j):Array.from({length:j}).reduce(b=>mm(b,a),[1,0,0,1]);
const u=x=>[1,mod(x),0,1],S=[1,0,0,16],ad=(a,b)=>mm(mm(a,b),minv(a));
const proj=(a,b)=>{let i=b.findIndex(x=>x);let c=mod(a[i]*inv(b[i]));return c!==0&&a.every((x,j)=>x===mod(c*b[j]));};
const comm=(a,b)=>mm(mm(mm(a,b),minv(a)),minv(b)),E=[];
for(const [j,k,e,b] of [[0,2,9,-1],[1,-2,8,1]]){
   A(res(...pol[j])===17n,'resultant');
   A(pgcd(...pol[j]).join(',')==='1,'+mod(-e),'monic gcd');
   const J=[1,16,mod(-e),mod(e-1)],H=mm(Mpow(J,k),S),stable=mm(H,H),xp=mm(u(b),S);
   A(stable[0]===0&&mod(stable[2]**2)===e&&proj(ad(stable,xp),S),'stable');
   A(proj(mm(J,Mpow(mm(H,u(-2)),2)),stable),'last physical relation');
   for(const [t,tp] of [[u(1),mm(u(b+1),S)],[mm(u(1),S),u(1)]]){
      A(proj(comm(t,minv(S)),u(2))&&proj(comm(tp,minv(xp)),u(2)),'literal rim');
      A(proj(mm(ad(stable,tp),minv(t)),J),'physical accessory');
   }
   E.push({k,e,b,stable,upperOffsetUntwisted:mod(b+16*k)});
}
// Full finite orbit, no phase-depth cap. Matrices in D are (translation,reflection-bit).
const enc=(a,b)=>2*mod(a)+b, prod=(x,y)=>enc((x>>1)+((x&1)?-1:1)*(y>>1),(x&1)^(y&1));
const iD=x=>enc((x&1?1:-1)*(x>>1),x&1);
const product=(...xs)=>xs.reduce(prod,0), iAd=(r,x)=>product(r,x,iD(r));
const cD=(x,y)=>product(x,y,iD(x),iD(y)), gamma=enc(2,0),pairs=[];
for(let x=0;x<34;x++)for(let t=0;t<34;t++)if(cD(t,iD(x))===gamma)pairs.push([x,t]);
A(pairs.length===51,'all marked pairs');
const lookup=new Map(pairs.map((v,i)=>[v.join(','),i])), at=(x,t)=>lookup.get(x+','+t);
const L=pairs.map(([x,t])=>at(x,prod(t,x))),R=pairs.map(([x,t])=>at(prod(t,x),t));
const PInv=P=>{let out=[];P.forEach((j,i)=>out[j]=i);return out;};
const U=pairs.map(([x,t])=>at(prod(iD(t),x),product(t,iD(x),t)));
const states=[U],done=new Set([U.join(',')]),steps=[L,R,PInv(L),PInv(R)].map(P=>[P,PInv(P)]);
for(let i=0;i<states.length;i++)for(const [P,Q] of steps){const C=Q.map(j=>P[states[i][j]]),key=C.join(',');if(!done.has(key)){done.add(key);states.push(C);}}
A(states.length===578,'exhaustive state count');
let hit=E.map(({upperOffsetUntwisted:b})=>states.map(C=>{
   let z=[];
   for(let i=0;i<pairs.length;i++){const x=pairs[i][0],xp=pairs[C[i]][0];if((x&1)&&(xp&1))z.push(mod((xp>>1)-(x>>1)));}
   A(z.length===17&&z.every(v=>v===z[0]),'one qualifying parity type');
   return z[0]===b;
}));A(hit.every(r=>r.filter(Boolean).length===34)&&!hit[0].some((v,i)=>v&&hit[1][i]),'hit/disjoint counts');
const out={resultants:[17,17],fields:17,states:states.length,hits:hit.map(r=>r.filter(Boolean).length),admissible:E};
if (typeof console !== 'undefined') console.log(JSON.stringify(out));
