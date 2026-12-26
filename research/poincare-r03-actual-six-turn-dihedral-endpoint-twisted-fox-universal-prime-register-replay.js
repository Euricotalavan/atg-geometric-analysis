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
function key(a,b){return a+","+b}
function uv(k){return k.split(",").map(Number)}
const poly=(a=0,b=0,c=1)=>new Map(c?[[key(a,b),c]]:[]);
function add(A,B,k=1){const C=new Map(A);for(let [s,v] of B){let n=(C.get(s)||0)+k*v;if(n)C.set(s,n);else C.delete(s)}return C}
function mul(A,B){let C=new Map;for(let [s,u] of A){let [a,b]=uv(s);for(let [t,v] of B){let [c,d]=uv(t),z=key(a+c,b+d),q=(C.get(z)||0)+u*v;if(q)C.set(z,q);else C.delete(z)}}return C}
function shift(A,e){if(!A.size)return new Map;let C=new Map;for(let [k,v] of A){let [a,b]=uv(k);C.set(key(a+e[0],b+e[1]),v)}return C}
const pId={perm:[0,1],ex:[[0,0],[0,0]]};
function matmul(a,b){return {perm:a.perm.map(k=>b.perm[k]),ex:a.ex.map((e,i)=>e.map((x,j)=>x+b.ex[a.perm[i]][j]))}}
function matinverse(a){let perm=[a.perm.indexOf(0),a.perm.indexOf(1)];return {perm,ex:perm.map(i=>a.ex[i].map(x=>-x))}}
function zpoly(){return [Array.from({length:14},()=>poly(0,0,0)),Array.from({length:14},()=>poly(0,0,0))]}
function pmatrixR(a,D){return a.perm.map((k,i)=>D[k].map(p=>shift(p,a.ex[i])))}
function padd(A,B){return A.map((r,i)=>r.map((p,j)=>add(p,B[i][j])))}
const symG=Array.from({length:7},(_,i)=>{let e=[2*phase1[i],2*phase2[i]];return {perm:deg[i+1]%2?[1,0]:[0,1],ex:[e,e.map(x=>-x)]}});
function sword(w){let P=pId,D=zpoly();for(let x of w){let i=Math.abs(x)-1;if(x<0)P=matmul(P,matinverse(symG[i]));for(let j=0;j<2;j++){let k=P.perm[j],e=P.ex[j];D[j][2*i+k]=add(D[j][2*i+k],poly(...e),x>0?1:-1)}if(x>0)P=matmul(P,symG[i])}return {R:P,D}}
const DX=add(poly(),poly(24,0),-1), DY=add(poly(),poly(0,24),-1), common=mul(DX,DY);
function sscaler(e,k){let idx=e[0]!==0?0:1,n=e[idx];if(Math.abs(n)!==24||e[1-idx]!==0)throw Error("bad real power form "+e);
 let en=[0,0];en[idx]=Math.sign(n)*k;let numerator=add(poly(),poly(...en),-1),other=idx===0?DY:DX;
 let out=mul(numerator,other);
 if(n<0){let ex=[0,0];ex[idx]=24;out=shift(out,ex);out=new Map([...out].map(([k,v])=>[k,-v]));}
 return {out,en}
}
function symbolic(){let M=[];
 for(let ff of [...F,[[[4,4],0]]]){let P=pId,D=zpoly();for(let [w,k] of ff){let a=sword(w);
  if(k===0){a.D=a.D.map(r=>r.map(p=>mul(p,common)))}
  else{if(a.R.perm[0]!==0)throw Error("odd power");let d0=sscaler(a.R.ex[0],k),d1=sscaler(a.R.ex[1],k);a={R:{perm:[0,1],ex:[d0.en,d1.en]},D:[a.D[0].map(p=>mul(p,d0.out)),a.D[1].map(p=>mul(p,d1.out))]};}
  D=padd(D,pmatrixR(P,a.D));P=matmul(P,a.R)
 }
 if(JSON.stringify(P)!==JSON.stringify(pId))throw Error("symbolic relator not identity");M.push(...D)
 }
 return M
}
function val(P,x,y,q){let n=0;for(let [k,c] of P){let [a,b]=uv(k),X=a>=0?powmod(x,a,q):invm(powmod(x,-a,q),q),Y=b>=0?powmod(y,b,q):invm(powmod(y,-b,q),q);n=mod(n+mod(c,q)*mod(X*Y,q),q)}return n}
function pivot(M,q){let a=M.map(r=>r.slice()),ids=M.map((_,i)=>i),R=[],C=[],i=0;const n=a[0].length;for(let j=0;j<n;j++){let k=a.findIndex((r,k)=>k>=i&&r[j]);if(k<0)continue;[a[i],a[k]]=[a[k],a[i]];[ids[i],ids[k]]=[ids[k],ids[i]];R.push(ids[i]);C.push(j);let z=invm(a[i][j],q);a[i]=a[i].map(x=>x*z%q);for(let k=i+1;k<a.length;k++)if(a[k][j]){let c=a[k][j];for(let l=j;l<n;l++)a[k][l]=mod(a[k][l]-c*a[i][l],q)}i++;if(i===a.length)break}return {R,C}}
function bounds(A){let n=A.length;return [0,1].map(axis=>{let dp=new Map([[0,[0,0]]]);for(let i=0;i<n;i++){let next=new Map;for(let [mask,[lo,hi]] of dp){for(let j=0;j<n;j++)if(!(mask>>j&1)&&A[i][j].size){let e=[...A[i][j].keys()].map(k=>uv(k)[axis]),k=mask|(1<<j),min=lo+Math.min(...e),max=hi+Math.max(...e),old=next.get(k);next.set(k,old?[Math.min(min,old[0]),Math.max(max,old[1])]:[min,max])}}dp=next}return dp.get((1<<n)-1)})}
function inspect(){let M=symbolic(),q=65537,x=3,y=5;let V=M.map(r=>r.map(p=>val(p,x,y,q)));let {R,C}=pivot(V,q),A=R.map(i=>C.map(j=>M[i][j]));return {R,C,bounds:bounds(A),maxsize:Math.max(...M.flat().map(p=>p.size)),sizes:A.map(r=>r.map(p=>p.size)),M}}
module.exports.symbolic={symbolic,val,pivot,bounds,inspect};
function quotCommon(P){let A=new Map(P),Q=poly(0,0,0),cnt=0;while(A.size){if(++cnt>50)throw Error("common divide loop");let k=[...A.keys()].sort((a,b)=>{let x=uv(a),y=uv(b);return x[0]-y[0]||x[1]-y[1]}).at(-1),e=uv(k).map(x=>x-24),v=A.get(k);Q=add(Q,poly(...e,v));A=add(A,shift(common,e),-v);}return Q}
function reduceSix(){const M=symbolic(),R=[2,3,4,5,6,7,8,9,0,10,11,16],A=R.map(i=>M[i].slice(0,6)),C=R.map(i=>M[i].slice(6,12).map(quotCommon));
 const p=[2,3,4,5,9,10],cols=[0,1,4,5,3,2];
 for(let t=0;t<p.length;t++){let i=p[t],k=cols[t],v=C[i][k];if(v.size!==1)throw Error("not monomial pivot "+t+" "+JSON.stringify([...v]));let [key0,coef]=[...v][0],e=uv(key0);if(Math.abs(coef)!==1)throw Error("not unit");for(let h=0;h<12;h++)if(h!==i&&C[h][k].size){let q=shift(C[h][k],e.map(x=>-x));if(coef<0)q=new Map([...q].map(([k,v])=>[k,-v]));for(let j=0;j<6;j++){C[h][j]=add(C[h][j],mul(q,C[i][j]),-1);A[h][j]=add(A[h][j],mul(q,A[i][j]),-1)}}}
 let left=[0,1,6,7,8,11];for(let i of left)if(C[i].some(x=>x.size))throw Error("nonzero C residual");return left.map(i=>A[i]);
}
module.exports.six={reduceSix};
const Q=65537,G=3,N=512,TOT=N*N;
const root=powmod(G,(Q-1)/N,Q), rootI=invm(root,Q), invN=invm(N,Q);
if(powmod(root,N,Q)!==1||powmod(root,N/2,Q)===1)throw Error("not primitive");
const rev=Array.from({length:N},(_,i)=>{let j=0;for(let k=0;k<9;k++)j=j*2+(i>>k&1);return j});
const tw=(r)=>Array.from({length:9},(_,k)=>{let len=2<<k,z=powmod(r,N/len,Q),w=[1];for(let i=1;i<len/2;i++)w[i]=w[i-1]*z%Q;return w});
const W=tw(root),WI=tw(rootI);
function ntt(a,off,stride,inv){let ww=inv?WI:W;for(let i=0;i<N;i++){let j=rev[i];if(i<j){let x=off+i*stride,y=off+j*stride,t=a[x];a[x]=a[y];a[y]=t}}for(let k=0;k<9;k++){let len=2<<k,half=len/2,w=ww[k];for(let i=0;i<N;i+=len){let l=off+i*stride;for(let j=0;j<half;j++){let a1=l+j*stride,a2=a1+half*stride,u=a[a1],v=a[a2]*w[j]%Q,s=u+v,t=u-v;if(s>=Q)s-=Q;if(t<0)t+=Q;a[a1]=s;a[a2]=t}}}if(inv)for(let i=0;i<N;i++){let k=off+i*stride;a[k]=a[k]*invN%Q}}
function transform(a,inv){for(let i=0;i<N;i++)ntt(a,i*N,1,inv);for(let i=0;i<N;i++)ntt(a,i,N,inv);return a}
function nttEval(p){let a=new Uint32Array(TOT);for(let [k,c] of p){let [x,y]=uv(k),i=mod(x,N)*N+mod(y,N);a[i]=mod(a[i]+c,Q)}return transform(a,false)}
const invlist=new Uint32Array(Q);invlist[1]=1;for(let i=2;i<Q;i++)invlist[i]=Q-(Math.floor(Q/i)*invlist[Q%i])%Q;
function detAt(V,t,A){for(let i=0;i<36;i++)A[i]=V[i][t];let d=1;for(let i=0;i<6;i++){let k=i;while(k<6&&A[k*6+i]===0)k++;if(k===6)return 0;if(k!==i){for(let l=i;l<6;l++){let x=A[i*6+l];A[i*6+l]=A[k*6+l];A[k*6+l]=x}d=Q-d}
 let z=A[i*6+i],zi=invlist[z];d=d*z%Q;for(let k=i+1;k<6;k++){let c=A[k*6+i]*zi%Q;if(!c)continue;for(let l=i+1;l<6;l++){let v=(A[k*6+l]-c*A[i*6+l])%Q;if(v<0)v+=Q;A[k*6+l]=v}}}
 return d;}
function getSupport(){let A=reduceSix(),b=bounds(A);if(b[0][1]-b[0][0]>=N||b[1][1]-b[1][0]>=N)throw Error("alias");
 let V=A.flat().map(nttEval),D=new Uint32Array(TOT),tmp=new Float64Array(36);for(let t=0;t<TOT;t++)D[t]=detAt(V,t,tmp);transform(D,true);
 let support=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(D[i*N+j]){let a=i< b[0][0]+N?i:i-N,c=j<b[1][0]+N?j:j-N;if(a<b[0][0]||a>b[0][1]||c<b[1][0]||c>b[1][1])throw Error("exponent outside proved box "+a+","+c);support.push([a,c,D[i*N+j]])}
 // Independent point evaluation checks of recovered determinant (non-FFT).
 for(let [x,y] of [[3,5],[7,11],[17,19]]){let V=A.flat().map(p=>[val(p,x,y,Q)]),want=detAt(V,0,new Float64Array(36)),got=val(new Map(support.map(([a,b,c])=>[key(a,b),c])),x,y,Q);if(want!==got)throw Error("support verification")}
 return {prime:Q,N,bounds:b,support};
}
module.exports.ntt={getSupport};
function sp(P,axis){let Q=new Map;for(let [k,c] of P){let e=uv(k);e[axis]=0;Q=add(Q,poly(...e,c))}return Q}
function axisMat(axis,J){const C0=axis===0?DY:DX,M=[];
 for(let ff of [...F,[[[4,4],0]]]){let P=pId,D=zpoly();for(let [w,k] of ff){let a=sword(w);a={R:{perm:a.R.perm,ex:a.R.ex.map(e=>e.map((x,i)=>i===axis?0:x))},D:a.D.map(r=>r.map(p=>sp(p,axis)))};
  if(k===0){a.D=a.D.map(r=>r.map(p=>mul(p,C0)))}
  else{if(a.R.perm[0]!==0)throw Error("odd power");let sol=a.R.ex.map(e=>{let n=e[1-axis],en=[0,0];if(n===0)return {out:new Map([...C0].map(([z,v])=>[z,k*J*v]).filter(([,v])=>v)),en};
   if(Math.abs(n)!==24)throw Error("bad axis power");en[1-axis]=Math.sign(n)*k;let out=add(poly(),poly(...en),-1);if(n<0){let z=[0,0];z[1-axis]=24;out=shift(out,z);out=new Map([...out].map(([k,v])=>[k,-v]));}return {out,en}});
   a={R:{perm:[0,1],ex:sol.map(z=>z.en)},D:a.D.map((r,i)=>r.map(p=>mul(p,sol[i].out)))};
  }D=padd(D,pmatrixR(P,a.D));P=matmul(P,a.R)
 }
 if(JSON.stringify(P)!==JSON.stringify(pId))throw Error("axis relator not identity");M.push(...D)
 }return M
}
function axisInspect(){let q=65537,t=3,out=[];
 for(let a=0;a<=1;a++){let M0=axisMat(a,0),M1=axisMat(a,1),V=M1.map(r=>r.map(P=>val(P,a===0?1:t,a===0?t:1,q))),{R,C}=pivot(V,q);
 if(R.length!==12)throw Error("axis-formal sample missing rank "+a);
 let U=R.map(i=>C.map(j=>{let u=new Map(M0[i][j]);for(let k of M1[i][j].keys())u.set(k,1);return u}));out.push({axis:a,rows:R,columns:C,bounds:bounds(U),at:q,variable:t,J:1,rank:R.length})
 }return out
}
function exceptionalInspect(){let M=symbolic(),q=65537,t=3,out=[];for(let s of [1,-1]){let V=M.map(r=>r.map(P=>val(P,t,s===1?t:invm(t,q),q)));
 let {R,C}=pivot(V,q),{R:R0,C:C0}=pivot(V.slice(0,16),q);
 let union=(rows,cols)=>rows.map(i=>cols.map(j=>{let P=new Map;for(let [k,c] of M[i][j]){let e=uv(k),z=key(e[0]+s*e[1],0);P=add(P,poly(e[0]+s*e[1],0,c))}return P}));
 if(R.length<11||R0.length<10)throw Error("bad exceptional formal rank");
 out.push({s,rows:R,columns:C,bounds:bounds(union(R,C)),rank:R.length,full:{rows:R0,columns:C0,bounds:bounds(union(R0,C0)),rank:R0.length}})}
return out}
module.exports.axis={axisMat,axisInspect,exceptionalInspect};
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a}
function egcd(a,b){if(!b)return [Math.abs(a),Math.sign(a),0];let [g,x,y]=egcd(b,a%b);return[g,y,x-Math.trunc(a/b)*y]}
function quotientBinomial(P,u,v){const [g,a,b]=egcd(u,v);if(g!==gcd(u,v)||a*u+b*v!==g)throw Error("bad Bezout");
 let Gs=new Map;for(let [x,y,c] of P){let z=(v*x-u*y)/g,t=a*x+b*y,k=key(z,mod(t,g));let L=Gs.get(k)||[];L.push([t,x,y,c]);Gs.set(k,L)}
 let out=[];for(let L of Gs.values()){L.sort((a,b)=>a[0]-b[0]);const last=L.at(-1)[0],one=L[0];let [t,x,y]=one,idx=0,s=0;for(;t<=last;t+=g,x+=u,y+=v){while(idx<L.length&&L[idx][0]===t){s=mod(s+L[idx][3],Q);idx++}if(t<last&&s)out.push([x,y,s])}if(s||idx!==L.length)throw Error("nondivisible binomial "+u+","+v)}return out}
function factorDet(S){let P=S;const seq=[[24,0,4],[0,24,4],[1,0,2],[0,1,6],[1,-1,1],[1,1,1]],sizes=[];
 for(let [u,v,k] of seq)for(let i=0;i<k;i++){P=quotientBinomial(P,u,v);sizes.push(P.length)}
 return {P,seq,sizes}}
function span(P){return [0,1].map(i=>{let lo=Infinity,hi=-Infinity;for(let a of P){lo=Math.min(lo,a[i]);hi=Math.max(hi,a[i])}return[lo,hi]})}
function collision(P){let anchor=[4,53,21207];if(!P.some(a=>a.every((v,i)=>v===anchor[i])))throw Error("anchor missing");
 let S=new Set;for(let [x,y] of P){let u=y-anchor[1],v=anchor[0]-x,g=gcd(u,v);if(!g)continue;u/=g;v/=g;if(u<0||u===0&&v<0){u=-u;v=-v}S.add(key(u,v))}
 let tested=0,maxSpan=0;
 for(let k of S){let [u,v]=uv(k);if(!u||!v||Math.abs(u)===Math.abs(v))continue;let M=new Map,lo=Infinity,hi=-Infinity;for(let [x,y,c] of P){let e=u*x+v*y;lo=Math.min(lo,e);hi=Math.max(hi,e);let s=mod((M.get(e)||0)+c,Q);if(s)M.set(e,s);else M.delete(e)}if(!M.size)throw Error("vanishing on collision direction "+k);tested++;maxSpan=Math.max(maxSpan,hi-lo)}
 return {anchor,directions:S.size,tested,maxSpan}
}
function runUniversal(){let c=baseCheck();if(JSON.stringify(c.powerForms)!=="[[12,0],[12,0],[0,-12],[0,12]]")throw Error("bad geometric power forms");
 let I=module.exports.symbolic.inspect();if(I.R.length!==12||I.R.toString()!=="2,3,4,5,6,7,8,9,0,10,11,16"||I.C.toString()!=="0,1,2,3,4,5,6,7,8,9,10,11")throw Error("selected minor changed");
 let S=getSupport(),f=factorDet(S.support),C=collision(f.P),axes=axisInspect(),exceptions=exceptionalInspect();
 if(S.support.length!==38895||f.P.length!==10873||C.directions!==5737||C.tested!==5733||C.maxSpan!==12120)throw Error("unexpected determinant register");
 return {base:c,minor:{rows:I.R,columns:I.C,bounds:I.bounds},modularNTT:{prime:S.prime,grid:S.N,support:S.support.length,bounds:S.bounds},factors:{list:f.seq,sizes:f.sizes,residual:f.P.length,bounds:span(f.P)},collision:C,axes,exceptions};
}
module.exports.runUniversal=runUniversal;
