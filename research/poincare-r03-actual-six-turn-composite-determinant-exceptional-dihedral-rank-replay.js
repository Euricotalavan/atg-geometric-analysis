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
module.exports.symbolic={symbolic,val,pivot,bounds,inspect};function exceptionalInspect(){let M=symbolic(),q=65537,t=3,out=[];for(let s of [1,-1]){let V=M.map(r=>r.map(P=>val(P,t,s===1?t:invm(t,q),q)));
 let {R,C}=pivot(V,q),{R:R0,C:C0}=pivot(V.slice(0,16),q);
 let union=(rows,cols)=>rows.map(i=>cols.map(j=>{let P=new Map;for(let [k,c] of M[i][j]){let e=uv(k),z=key(e[0]+s*e[1],0);P=add(P,poly(e[0]+s*e[1],0,c))}return P}));
 if(R.length<11||R0.length<10)throw Error("bad exceptional formal rank");
 out.push({s,rows:R,columns:C,bounds:bounds(union(R,C)),rank:R.length,full:{rows:R0,columns:C0,bounds:bounds(union(R0,C0)),rank:R0.length}})}
return out}

function runExceptional(){let c=baseCheck(),E=exceptionalInspect();if(c.powerForms.toString()!=="12,0,12,0,0,-12,0,12")throw Error("bad phase forms");if(E.some(x=>x.rank!==11))throw Error("bad lower rank");return {base:c,exceptional:E}}
module.exports.runExceptional=runExceptional;
