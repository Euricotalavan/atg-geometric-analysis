// Prospective twisted-Fox endpoint scout. True point labels 1..8, A basis x,y,z,
// C basis X,Y,P,Q, actual old native meridian X (central two-arc solid torus).
const T=[1,1,-2,1,4,-3],back=T.slice().reverse().map(x=>-x);
const A=[0,0,1,1,2,2,3,3],deg=[0,1,1,0,1,0,1,0],cm=[[],[7],[],[4],[6],[6],[4,5],[5],[7]];
const w=[3,4,5],d=[7,8,1];
function red(w,cyc=false){let a=[];for(let x of w){if(a.at(-1)===-x)a.pop();else a.push(x)}if(cyc){let i=0,j=a.length;while(j-i>1&&a[i]===-a[j-1]){i++;j--}a=a.slice(i,j)}return a}
const inv=w=>w.slice().reverse().map(x=>-x);
function tr(w,i,s){let a=i+1,b=(i+1)%8+1,g=s>0?[a,b,-a]:[b],h=s>0?[a]:[-b,a,b];return red(w.flatMap(x=>Math.abs(x)===a?(x>0?g:inv(g)):Math.abs(x)===b?(x>0?h:inv(h)):[x]))}
function pair(w,s){let i=Math.abs(s)-1;return tr(tr(w,i,Math.sign(s)),i+4,-Math.sign(s))}
const H=x=>T.reduce(pair,x);
function Aread(w,par=0){const r=[];for(const x of w){const y=A[Math.abs(x)-1];if(y)r.push(par?-y:y);par^=1;}return {w:red(r),par}}
function pow(w,j){if(j<0)return pow(inv(w),-j);return Array.from({length:j},()=>w).flat()}
function directExpr(g,j){let a=back.reduce(pair,g),wc=pow(w,2*j),wd=pow(d,-2*j);let b=red(a.flatMap(x=>{const k=Math.abs(x),c=w.includes(k)?wc:d.includes(k)?wd:[];return [...c,x,...inv(c)]}));const z=Aread(H(b));if(z.par)throw Error("parity");return z.w;}
const WC=H([...w,...w]),WD=H([...d,...d]);
function build(){
 const R=[[[[4,5,-4,-5],0]]]; // exponent tagged 0 -> one copy, +1 -> j, -1 -> -j
 for(let i=2;i<=8;i++){let a=back.reduce(pair,[i,1]),fac=[],par=0;for(const x of a){const k=Math.abs(x),v=w.includes(k)?WC:d.includes(k)?WD:null,e=w.includes(k)?1:d.includes(k)?-1:0;
  if(v){let z=Aread(v,par);if(z.par!==par)throw Error("even");fac.push([z.w,e]);}
  let s=Aread(H([x]),par);fac.push([s.w,0]);par=s.par;
  if(v){let z=Aread(v,par);if(z.par!==par)throw Error("even");fac.push([z.w,-e]);}
 }
 if(par)throw Error("closed parity");
 fac.push([inv(red([...cm[i],...cm[1].map(x=>-x)])),0]);R.push(fac)
 }
 return R
}
const F=build();const exp=(k,j)=>k===0?1:k*j;
function expanded(f,j){return red(f.flatMap(([w,k])=>pow(w,exp(k,j))))}
function scalar(w){let a=Array(7).fill(0),s=1;for(let x of w){let k=Math.abs(x),sg=deg[k]%2?-1:1;if(x>0){a[k-1]+=s;s*=sg}else{s*=sg;a[k-1]-=s}}if(s!==1)throw Error("odd relator");return a}
const phase1=[2,-1,0,0,0,2,0],phase2=[1,1,-3,0,0,0,2];
function baseCheck(){
 let count=0;for(let j=-2;j<=2;j++){for(let i=2;i<=8;i++){let b=red([...cm[i],...cm[1].map(x=>-x)]);let a=red([...directExpr([i,1],j),...inv(b)]);if(JSON.stringify(a)!==JSON.stringify(expanded(F[i-1],j)))throw Error("straight-line mismatch");count++}}
 const M0=F.map(f=>scalar(expanded(f,0))),M1=F.map(f=>scalar(expanded(f,1))),N=M0.map((r,i)=>r.map((x,k)=>23*x+M1[i][k]));
 for(let r of N)for(let v of [phase1,phase2])if(r.reduce((a,x,i)=>a+x*v[i],0)!==0)throw Error("phase basis not exact");
 const powerForms=[WC,WD].flatMap(v=>[0,1].map(par=>{const z=Aread(v,par);return [phase1,phase2].map(ph=>scalar(z.w).reduce((a,x,i)=>a+x*ph[i],0))}));
 return {count,N,phase1,phase2,powerForms}
}
const mod=(a,p)=>(a%p+p)%p;
function powmod(x,n,p){let a=1;x=mod(x,p);while(n>0){if(n%2===1)a=a*x%p;x=x*x%p;n=Math.floor(n/2)}return a}
function invm(x,p){return powmod(mod(x,p),p-2,p)}
function rank(M,p){let a=M.map(r=>r.map(x=>mod(x,p))),i=0;const n=a[0].length;for(let j=0;j<n;j++){let k=a.findIndex((r,k)=>k>=i&&r[j]);if(k<0)continue;[a[i],a[k]]=[a[k],a[i]];let z=invm(a[i][j],p);a[i]=a[i].map(x=>x*z%p);for(let k=i+1;k<a.length;k++)if(a[k][j]){let c=a[k][j];for(let l=j;l<n;l++)a[k][l]=mod(a[k][l]-c*a[i][l],p)}i++;if(i===a.length)break}return i}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function fp(D){for(let k=1;;k++){let q=k*D+1;if(q>10000000)throw Error("too big for exact JS number product");if(!prime(q))continue;for(let x=2;x<q;x++){let z=powmod(x,k,q);if(z!==1)return {q,z}}}}
const Id=[1,0,0,1];
function mult(A,B,q){return [mod(A[0]*B[0]+A[1]*B[2],q),mod(A[0]*B[1]+A[1]*B[3],q),mod(A[2]*B[0]+A[3]*B[2],q),mod(A[2]*B[1]+A[3]*B[3],q)]}
function inverse(A,q){let d=mod(A[0]*A[3]-A[1]*A[2],q);return [A[3],-A[1],-A[2],A[0]].map(x=>mod(x*invm(d,q),q))}
const zero=()=>[Array(14).fill(0),Array(14).fill(0)];
function newId(){return {R:Id,D:zero()}}
function compose(a,b,q){const C=zero();for(let v=0;v<14;v++){C[0][v]=mod(a.D[0][v]+a.R[0]*b.D[0][v]+a.R[1]*b.D[1][v],q);C[1][v]=mod(a.D[1][v]+a.R[2]*b.D[0][v]+a.R[3]*b.D[1][v],q)}return {R:mult(a.R,b.R,q),D:C}}
function invert(a,q){const R=inverse(a.R,q),D=zero();for(let v=0;v<14;v++){D[0][v]=mod(-R[0]*a.D[0][v]-R[1]*a.D[1][v],q);D[1][v]=mod(-R[2]*a.D[0][v]-R[3]*a.D[1][v],q)}return {R,D}}
function power(a,n,q){if(n<0)return power(invert(a,q),-n,q);let z=newId();while(n>0){if(n%2===1)z=compose(z,a,q);a=compose(a,a,q);n=Math.floor(n/2)}return z}
function ranks(j,D,u,{q,z}){let g=u.map((e,i)=>{let x=powmod(z,mod(2*e,D),q),y=invm(x,q),D1=zero();D1[0][2*i]=1;D1[1][2*i+1]=1;return {R:deg[i+1]%2?[0,x,y,0]:[x,0,0,y],D:D1}}),gi=g.map(A=>invert(A,q)),cache=new Map();
 const word=w=>{let k=w.join(","),v=cache.get(k);if(v)return v;v=newId();for(let x of w)v=compose(v,x>0?g[x-1]:gi[-x-1],q);cache.set(k,v);return v};
 let R=[];for(let ff of F){let a=newId();for(let [w,k] of ff)a=compose(a,power(word(w),exp(k,j),q),q);if(JSON.stringify(a.R)!=="[1,0,0,1]")throw Error("not actual representation");R.push(...a.D)}
 const full=rank(R,q),traceless=rank([...R,...power(g[3],2,q).D],q);
 return [full,traceless]
}
function run(js){const check=baseCheck(),results=[];for(let j of js){let D=24*j-1;if(!prime(D))continue;let field=fp(D),hist={},bad=[];for(let t=0;t<=D;t++){let u=phase1.map((x,i)=>mod(t===D?phase2[i]:x+t*phase2[i],D));let k=ranks(j,D,u,field),s=k.join(",");hist[s]=(hist[s]||0)+1;if(k[1]<12)bad.push({t,ranks:k})}results.push({j,D,field,hist,bad})}return {check,results}}
module.exports={run};
// Independent first-order actual orientation-reversing symmetry certificate.
// All arithmetic mod an odd prime q; constant + epsilon first derivative.
function nrm(a,q){return a.map(x=>mod(x,q))}
function madd(a,b,q,k=1){return a.map((x,i)=>mod(x+k*b[i],q))}
function mscale(a,k,q){return a.map(x=>mod(k*x,q))}
const M0=[0,0,0,0],Jm=[0,1,-1,0],Tm=[1,0,0,-1];
function jet0(R=Id,q=65537){return {R:nrm(R,q),D:M0.slice()}}
function jmul(a,b,q){return {R:mult(a.R,b.R,q),D:madd(mult(a.D,b.R,q),mult(a.R,b.D,q),q)}}
function jinv(a,q){let R=inverse(a.R,q);return {R,D:mscale(mult(mult(R,a.D,q),R,q),-1,q)}}
function jpow(a,n,q){if(n<0)return jpow(jinv(a,q),-n,q);let z=jet0(Id,q);while(n){if(n%2===1)z=jmul(z,a,q);a=jmul(a,a,q);n=Math.floor(n/2)}return z}
function powerT(t,n,q){return n<0?invm(powmod(t,-n,q),q):powmod(t,n,q)}
function formalPower(a,k,t,J0,q){let l=a.R[0],li=a.R[3],lp=powmod(t,24,q),lm=invm(lp,q),s=l===lp?1:l===lm?-1:0;
 if(!s||a.R[1]||a.R[2]||li!==invm(l,q)||lp===lm)throw Error("bad actual power base");
 let p=powerT(t,s*k,q),pi=invm(p,q),n=mod(k*J0,q),off=mod(mod(p-pi,q)*invm(mod(l-li,q),q),q);
 return {R:[p,0,0,pi],D:[mod(mod(n*p,q)*mod(li*a.D[0],q),q),mod(off*a.D[1],q),mod(off*a.D[2],q),mod(mod(n*pi,q)*mod(l*a.D[3],q),q)]}
}
const coordinates=[];for(let i=0;i<7;i++)for(let h=0;h<3;h++)if(i!==3&&!(i===5&&h===1))coordinates.push([i,h]); // h,e,f; X fixed; P0 e=0.
function gens(v,sgn,t,q){let L=Array.from({length:7},()=>[0,0,0]);coordinates.forEach(([i,h],k)=>L[i][h]=v[k]);return L.map(([h,e,f],i)=>{
 let b=powerT(t,2*(phase1[i]+sgn*phase2[i]),q),bi=invm(b,q),R=deg[i+1]?[0,b,mod(-bi,q),0]:[b,0,0,bi];
 return {R,D:mult(nrm([h,e,f,-h],q),R,q)}
})}
function equations(v,sgn,t,J0,q,formal=true){let G=gens(v,sgn,t,q),Gi=G.map(g=>jinv(g,q)),cache=new Map(),out=[];
 const word=w=>{let k=w.join(","),z=cache.get(k);if(z)return z;z=jet0(Id,q);for(let x of w)z=jmul(z,x>0?G[x-1]:Gi[-x-1],q);cache.set(k,z);return z};
 for(let ff of F){let a=jet0(Id,q);for(let [w,k] of ff){let z=word(w);if(k!==0)z=formal?formalPower(z,k,t,J0,q):jpow(z,k*J0,q);a=jmul(a,z,q)}if(a.R.toString()!==Id.toString())throw Error("nonidentity genuine relator");out.push(...a.D)}return out
}
function jacobian(sgn,t,J0,q,formal=true){const cols=coordinates.map((_,i)=>equations(coordinates.map((_,k)=>+(k===i)),sgn,t,J0,q,formal));return cols[0].map((_,i)=>cols.map(c=>c[i]))}
function selected(M,q){let a=M.map(r=>r.slice()),ids=M.map((_,i)=>i),R=[],C=[],i=0;const n=a[0].length;for(let j=0;j<n;j++){let k=a.findIndex((r,k)=>k>=i&&r[j]);if(k<0)continue;[a[i],a[k]]=[a[k],a[i]];[ids[i],ids[k]]=[ids[k],ids[i]];R.push(ids[i]);C.push(j);let z=invm(a[i][j],q);a[i]=a[i].map(x=>x*z%q);for(let k=i+1;k<a.length;k++)if(a[k][j]){let c=a[k][j];for(let l=j;l<n;l++)a[k][l]=mod(a[k][l]-c*a[i][l],q)}i++;if(i===a.length)break}return {R,C}}
function solveM(M,b,q){let a=M.map((r,i)=>[...r,mod(b[i],q)]),n=a.length;for(let j=0;j<n;j++){let k=a.findIndex((r,k)=>k>=j&&r[j]);if(k<0)throw Error("singular chosen minor");[a[j],a[k]]=[a[k],a[j]];let z=invm(a[j][j],q);a[j]=a[j].map(x=>x*z%q);for(let k=0;k<n;k++)if(k!==j&&a[k][j]){let c=a[k][j];for(let l=j;l<=n;l++)a[k][l]=mod(a[k][l]-c*a[j][l],q)}}return a.map(r=>r[n])}
function conjugate(T,a,q){return jmul(jmul(T,a,q),jinv(T,q),q)}
function tauDerivative(sgn,t,J0,q=65537,formal=true){
 let M=jacobian(sgn,t,J0,q,formal),{R,C}=selected(M,q);if(R.length!==16)throw Error("unexpected rank "+R.length);
 let free=coordinates.findIndex((_,i)=>!C.includes(i));if(free!==16)throw Error("unexpected free coordinate");
 let v=coordinates.map(()=>0);v[free]=1;let u=solveM(R.map(i=>C.map(j=>M[i][j])),R.map(i=>-M[i][free]),q);C.forEach((j,k)=>v[j]=u[k]);
 if(M.some(r=>mod(r.reduce((s,c,j)=>mod(s+c*v[j],q),0),q)))throw Error("not tangent");
 let G=gens(v,sgn,t,q),X=G[3],Y=G[4],P=G[5],Q=G[6];
 // alpha' after the actual inner change: X^-1,Y,X^-1 Q^-1 Y,P^-1 X Y.
 let PP=jmul(jmul(jinv(X,q),jinv(Q,q),q),Y,q),QQ=jmul(jmul(jinv(P,q),X,q),Y,q);
 let T=jet0(Tm,q);if(sgn===-1)T=jmul(X,T,q);
 PP=conjugate(T,PP,q);QQ=conjugate(T,QQ,q);
 if(PP.R.toString()!==P.R.toString()||QQ.R.toString()!==Q.R.toString())throw Error("wrong phase normalization");
 // Correct first-order centralizer-J conjugation to restore P11=0.
 let commP=madd(mult(X.R,P.R,q),mult(P.R,X.R,q),q,-1);
 if(!commP[0])throw Error("slice not transverse");
 let k=mod(-PP.D[0]*invm(commP[0],q),q),gauge={R:Id,D:mscale(X.R,k,q)};
 PP=conjugate(gauge,PP,q);QQ=conjugate(gauge,QQ,q);
 if(PP.D[0])throw Error("failed slice gauge");
 let Qleft=mult(QQ.D,inverse(Q.R,q),q),Pleft=mult(PP.D,inverse(P.R,q),q);
 if(Qleft[2]!==1)throw Error("unexpected involution eigenvalue");
 return {sgn,t,J0,q,rank:R.length,rows:R,columns:C,free,coordinates,tangent:v,gauge:k,eigenvalue:Qleft[2],Qleft,Pleft};
}
// Genuine based C target group normal form. Translation pair Z^2 plus free P0,Q0.
function cNormal(w){let L=[];for(let g of w){let a=Math.abs(g);if(a===4||a===5){let last=L.at(-1);if(!Array.isArray(last)){last=[0,0];L.push(last)}last[a-4]+=Math.sign(g);if(!last[0]&&!last[1])L.pop()}else if(L.at(-1)===-g)L.pop();else L.push(g)}return L}
const pRead=[[7],[],[4],[6],[6],[4,5],[5],[7]];
function parityC(w){let a=[],p=0;for(let i of w){a.push(...(p?pRead[i].map(x=>-x):pRead[i]));p^=1}return{a,p}}
function antipodalWord(i){let p=Array.from({length:i},(_,k)=>(k+4)%8);return [...p,(i+4)%8,...p.reverse()]}
function verifyPhysicalC(){
 let imgs=Array.from({length:8},(_,i)=>{let {a,p}=parityC(antipodalWord(i));if(!p)throw Error("odd loop lost");return cNormal(a)});
 for(let [i,j] of [[0,7],[3,4]])if(JSON.stringify(imgs[i])!==JSON.stringify(imgs[j]))throw Error("pocket mark not preserved");
 const bases=[[2,1],[6,1],[3,1],[7,1]],wants=[[-4],[5],[-4,-7,5],[-6,4,5]];
 let results=bases.map((w,i)=>{let {a,p}=parityC(w.flatMap(antipodalWord));if(p)throw Error("even loop lost");let r=cNormal([-6,...a,6]),b=cNormal(wants[i]);if(JSON.stringify(r)!==JSON.stringify(b))throw Error("wrong genuine antipodal C word");return {w,normal:r,wanted:wants[i]}});
 return {imgs,results}
}
function runSymmetry(){
 let check=baseCheck(),physical=verifyPhysicalC(),formal=[],specializations=[];
 for(let s of [1,-1])for(let t of [3,5])for(let j of [1,2])formal.push(tauDerivative(s,t,j));
 for(let j of [1,2,3,7]){let D=24*j-1,{q,z:t}=fp(D);for(let s of [1,-1]){let A=jacobian(s,t,j,q,true),B=jacobian(s,t,j,q,false);if(JSON.stringify(A)!==JSON.stringify(B))throw Error("actual integer-power derivative mismatch");let v=tauDerivative(s,t,j,q,true);specializations.push({j,D,q,t,s,entries:A.length*A[0].length,rank:v.rank,eigenvalue:v.eigenvalue})}}
 return {check,physical,formal,specializations};
}
module.exports.runSymmetry=runSymmetry;

// Exact integer Laurent symbolic rank upper, no modular vanishing inference.
const lp=(e=0,c=1n)=>new Map(c?[[e,BigInt(c)]]:[]);
function pa(A,B,k=1n){let C=new Map(A);for(let[e,c]of B){let v=(C.get(e)||0n)+k*c;if(v)C.set(e,v);else C.delete(e)}return C}
function pm(A,B){let C=new Map;for(let[e,c]of A)for(let[f,d]of B){let v=(C.get(e+f)||0n)+c*d;if(v)C.set(e+f,v);else C.delete(e+f)}return C}
function pk(A,k){return new Map([...A].map(([e,c])=>[e,c*k]).filter(([,c])=>c))}
const zeroP=()=>lp(0,0n);
const oneP=()=>lp();
const piM=()=>[oneP(),zeroP(),zeroP(),oneP()];
const pzeroM=()=>[zeroP(),zeroP(),zeroP(),zeroP()];
function pMadd(A,B,k=1n){return A.map((x,i)=>pa(x,B[i],k))}
function pMmul(A,B){return [pa(pm(A[0],B[0]),pm(A[1],B[2])),pa(pm(A[0],B[1]),pm(A[1],B[3])),pa(pm(A[2],B[0]),pm(A[3],B[2])),pa(pm(A[2],B[1]),pm(A[3],B[3]))]}
function pMinv(A){let d=pa(pm(A[0],A[3]),pm(A[1],A[2]),-1n);if(d.size!==1||d.get(0)!==1n)throw Error("bad exact matrix inverse");return[A[3],pk(A[1],-1n),pk(A[2],-1n),A[0]]}
function pjmul(A,B){return{R:pMmul(A.R,B.R),D:pMadd(pMmul(A.D,B.R),pMmul(A.R,B.D))}}
function pjinv(A){let R=pMinv(A.R);return {R,D:pMmul(pMmul(R,A.D),R).map(x=>pk(x,-1n))}}
const baseDen=pa(lp(24),lp(-24),-1n);
function pjpower(A,k,J0){
 let W=A.R[0];if(W.size!==1||A.R[1].size||A.R[2].size)throw Error("bad power base");
 let [e,c]=[...W][0],sgn=e/24;if(Math.abs(sgn)!==1||c!==1n||A.R[3].size!==1||A.R[3].get(-e)!==1n)throw Error("bad true phase");
 let h=sgn*k,off=pa(lp(k),lp(-k),-1n),n=BigInt(k*J0);
 return {R:[lp(h),zeroP(),zeroP(),lp(-h)],D:[pm(pm(A.D[0],lp(h-e,n)),baseDen),pm(A.D[1],off),pm(A.D[2],off),pm(pm(A.D[3],lp(-h+e,n)),baseDen)]}
}
function pjgens(i,sgn){
 let G=Array.from({length:7},(_,g)=>{let p=2*(phase1[g]+sgn*phase2[g]);let R=deg[g+1]?[zeroP(),lp(p),lp(-p,-1n),zeroP()]:[lp(p),zeroP(),zeroP(),lp(-p)];return{R,D:pzeroM()}});
 let [g,h]=coordinates[i],L=pzeroM();if(h===0){L[0]=lp();L[3]=lp(0,-1n)}else if(h===1)L[1]=lp();else L[2]=lp();
 G[g].D=pMmul(L,G[g].R);return G
}
function symbolicJac(sgn,J0){
 let cols=coordinates.map((_,i)=>{let G=pjgens(i,sgn),Gi=G.map(pjinv),cache=new Map(),out=[];
  const word=w=>{let k=w.join(","),a=cache.get(k);if(a)return a;a={R:piM(),D:pzeroM()};for(let x of w)a=pjmul(a,x>0?G[x-1]:Gi[-x-1]);cache.set(k,a);return a};
  for(let ff of F){let a={R:piM(),D:pzeroM()};for(let[w,k]of ff){let v=word(w);v=k?pjpower(v,k,J0):{R:v.R,D:v.D.map(x=>pm(x,baseDen))};a=pjmul(a,v)}if(a.R.some((p,j)=>pa(p,piM()[j],-1n).size))throw Error("nonidentity symbolic genuine relator");out.push(...a.D)}return out
 });return cols[0].map((_,i)=>cols.map(c=>c[i]))
}
function pd(A,B){if(!B.size)throw Error("division by zero Laurent");let r=new Map(A),out=new Map;let blo=Math.min(...B.keys()),bhi=Math.max(...B.keys()),bv=B.get(bhi);
 if(!r.size)return out;let alo=Math.min(...r.keys()),lo=alo-blo;while(r.size){let h=Math.max(...r.keys()),e=h-bhi,c=r.get(h);if(e<lo||c%bv)throw Error("nonexact polynomial division");c/=bv;out.set(e,c);r=pa(r,pm(lp(e,c),B),-1n)}return out
}
function determinant(A){let a=A.map(r=>r.map(p=>new Map(p))),n=a.length,d=oneP(),s=1n;for(let j=0;j<n-1;j++){let i=a.findIndex((r,i)=>i>=j&&r[j].size);if(i<0)return zeroP();if(i!==j){[a[i],a[j]]=[a[j],a[i]];s=-s}
 let p=a[j][j];for(let i=j+1;i<n;i++)for(let k=j+1;k<n;k++)a[i][k]=pd(pa(pm(p,a[i][k]),pm(a[i][j],a[j][k]),-1n),d);for(let i=j+1;i<n;i++)a[i][j]=zeroP();d=p;
 }return pk(a[n-1][n-1],s)}
function pval(a,t,q){let c=0;for(let[e,b]of a)c=mod(c+Number(b%BigInt(q))*powerT(t,e,q),q);return c}
function symbolicKernel(sgn){
 let M=symbolicJac(sgn,0),M1=symbolicJac(sgn,1),C=[1,2,4,5,7,8,13,15,16],K=M.map(r=>C.map(i=>r[i])),K1=M1.map(r=>C.map(i=>r[i]));
 // independent numerical check of every entry against exact earlier first-order sample.
 for(let J0 of [0,1]){let A=J0?M1:M,t=3,q=65537,L=pval(baseDen,t,q),B=jacobian(sgn,t,J0,q,true);
 for(let i=0;i<A.length;i++)for(let k=0;k<A[i].length;k++)if(pval(A[i][k],t,q)!==mod(B[i][k]*L,q))throw Error("integer Laurent construction mismatch")}
 let {R,C:CC}=selected(K.map(r=>r.map(p=>pval(p,3,65537))),65537);if(R.length!==8||CC.toString()!=="0,1,2,3,4,5,6,7")throw Error("bad offaxis slice pivot");
 const A=R.map(i=>K[i]);let U=C.map((_,j)=>pk(determinant(A.map(r=>r.filter((_,k)=>k!==j))),j%2?-1n:1n));if(!U[8].size)throw Error("free coordinate zero");
 const check=A=>{for(let r of A){let s=zeroP();for(let i=0;i<U.length;i++)s=pa(s,pm(r[i],U[i]));if(s.size)throw Error("not symbolic kernel")}};check(K);check(K1);
 return {sgn,rows:R,columns:C,vector:U.map(p=>[...p].sort((a,b)=>a[0]-b[0]).map(([e,c])=>[e,c.toString()])),lengths:U.map(p=>p.size),ranges:U.map(p=>p.size?[Math.min(...p.keys()),Math.max(...p.keys())]:[]),nonzeroFreeAt3:pval(U[8],3,65537)};
}
module.exports.symbolicKernel=symbolicKernel;
