// R170 static ideal-anchor endpoint: 25 wires, finite analytic lift.
const S=10n**54n;
function q(s){s=String(s);if(s[0]=='-')return -q(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=s=>[q(s),q(s)],z=I(0),one=I(1),two=I(2),three=I(3);
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-d,b-c];
function lo(n,d){if(d<=0n)throw Error('divisor');return(n-(n<0n?d-1n:0n))/d}
const hi=(n,d)=>-lo(-n,d);
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((u,v)=>u<v?-1:u>v?1:0);return[lo(p[0],S),hi(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('denom');return[lo(a*S,a<0n?c:d),hi(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return[lo(a*a,S),hi(b*b,S)];if(b<=0n)return[lo(b*b,S),hi(a*a,S)];return[0n,hi(a*a>b*b?a*a:b*b,S)]}
function rs(n){if(n<0n)throw Error('sqrt');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
const sqrt=([a,b])=>[rs(a*S),rs(b*S)+1n];

const sinhc=x=>{
 if(x[0]<0n||x[1]>6n*S)throw Error('series range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I(2*j*(2*j+1)));v=add(v,p);}
 const tail=div(mul(p,a),I(106*107));
 return [v[0],v[1]+2n*tail[1]];
};
const pos=(x,msg)=>{if(x[0]<=0n)throw Error(msg+': '+x.map(v=>Number(v)/1e54));return x;};
function cosh(x){
 if(x[0]<0n||x[1]>6n*S)throw Error('cosh range');
 const a=sq(x);let p=one,v=one;
 for(let j=1;j<=52;j++){p=div(mul(p,a),I((2*j-1)*(2*j)));v=add(v,p);}
 const tail=div(mul(p,a),I(105*106));
 return [v[0],v[1]+2n*tail[1]];
}
const sinh=x=>mul(x,sinhc(x));

const neg=x=>sub(z,x),out=x=>x.map(v=>Number(v)/1e54);
function inv(q){
 let a=0n,b=6n*S;
 while(b-a>10n**14n){const m=(a+b)/2n,t=cosh([m,m]);
   if(t[1]<q)a=m;
   else if(t[0]>q)b=m;
   else {const e=10n**19n,l=m-e,r=m+e;if(l>0n&&cosh([l,l])[1]<q&&cosh([r,r])[0]>q)return[l,r];throw Error('acosh inversion undecided');}}
 return [a,b];
}
function acosh(v){if(v[0]<=S||v[1]>cosh(I(6))[0])throw Error('acosh domain');return [inv(v[0])[0],inv(v[1])[1]]}
const K=x=>[I(x),z], VV=(x,d)=>[x,d], aa=([x,dx],[y,dy])=>[add(x,y),add(dx,dy)],
 sa=([x,dx],[y,dy])=>[sub(x,y),sub(dx,dy)], na=([a,da])=>[neg(a),neg(da)],
 ma=([x,dx],[y,dy])=>[mul(x,y),add(mul(x,dy),mul(dx,y))],
 da=([x,dx],[y,dy])=>{if(y[1]<0n)return da([neg(x),neg(dx)],[neg(y),neg(dy)]);
   return [div(x,y),div(sub(mul(dx,y),mul(x,dy)),sq(y))]},
 sqD=a=>[sq(a[0]),mul(two,mul(a[0],a[1]))],
 sr=([x,d])=>{const a=sqrt(x);return[a,div(d,mul(two,a))]},
 ca=([x,d])=>x[1]<0n?[cosh(neg(x)),neg(mul(sinh(neg(x)),d))]:[cosh(x),mul(sinh(x),d)], sha=([x,d])=>x[1]<0n?[neg(sinh(neg(x))),mul(cosh(neg(x)),d)]:[sinh(x),mul(cosh(x),d)],
 aca=([x,d])=>[acosh(x),div(d,sqrt(sub(sq(x),one)))];
const Vadd=(a,b)=>a.map((t,i)=>aa(t,b[i])), Vsub=(a,b)=>a.map((t,i)=>sa(t,b[i])),
 Vmul=(a,b)=>a.map(t=>ma(t,b)), sum=a=>a.reduce(aa,K(0)), dot=(a,b)=>sum(a.map((t,i)=>ma(t,b[i]))),
 ln=(a,b)=>sa(dot(a,b),ma(K(2),ma(a[0],b[0]))), norm=a=>sr(sum(a.map(sqD)));



const Aidx=[0,2,3,4,6,7,8,9,10,11,12,13], pins=["0.179366124436","-1.133993071052"], Omitted=new Set([8,11,13]);
const C0=["0.19070963589106441","2.29604242466585484","-1.78864409289760529","1.03041374912150818","0.99432787644525300","-0.08508337898480921","0.72486678882840372","-0.08007956568120286","0.28534234248804630","-0.34042248678845299","3.35053530679464462","0.28012781804540776"];
const pp=[0,0,1,1,2,2], edges=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edges.push([i,j]);
function ex(x){return aa(ca(x),sha(x));}
function absSqBounds(x){return sub(sq(x),z);}
let FAR=null;
function expNegativeHuge(A){
 if(A[0][0]<=q(1900))throw Error('tiny exp argument not huge');
 const val=[0n,1n]; 
 return [val,neg(mul(val,A[1]))];
}
function model(X,k=-1,whole=false){
 let F=X.map((a,i)=>[a,i===k?one:z]),t=[],j=0;
 for(let i=0;i<14;i++)t.push(i===1?K(pins[0]):i===5?K(pins[1]):F[j++]);
 let [s,h,...P]=t;P=Array.from({length:6},(_,i)=>P.slice(2*i,2*i+2));
 const nrm=sr(aa(K(1),sqD(s))), dep=P.map(([x,y],i)=>da(sa(aa(x,ma(s,y)),h),nrm));
 dep.forEach((x,i)=>pos(x[0],'positive exterior height '+i));
 pos(h[0],'near anchor on original side');
 const U=P.map(([x,y],i)=>{
   const u0=ca(norm([x,y]));
   let c;
   if(FAR===null)c=ex(x);
   else{
    const L=K(FAR),lx=aa(L,x),rf=norm([lx,y]), e2=expNegativeHuge(ma(K(2),L)),
       z0=aa(x,da(sqD(y),aa(rf,lx))),
       num=sa(aa(ex(z0),expNegativeHuge(aa(rf,L))),ma(K(2),ma(e2,u0)));
    c=da(num,sa(K(1),e2));
   }
   const d=sa(ma(K(2),u0),c), rad=sa(ma(c,d),K(1));
   pos(rad[0],'positive hyperbolic radicand '+i);return {c,d,z:sr(rad),u0};
 });
 const residual=edges.map(([i,j])=>{
   let a=P[i],b=P[j],A=U[i],B=U[j];
   let sq0=sum(Vsub(a,b).map(sqD)), sq1=pp[i]===pp[j]?sq0:aa(sq0,ma(K(4),ma(dep[i],dep[j])));
   let db=sr(sq1), cc=sa(ma(K('.5'),aa(ma(A.c,B.d),ma(B.c,A.d))),ma(A.z,B.z));
   return {r:sa(ca(db),cc), db,cc};
 });
 return whole?{U,dep,residual,s,h}:residual.filter((_,i)=>!Omitted.has(i)).map(z=>z.r);
}
const Rs=n=>[n,n], ctr=([a,b])=>Rs((a+b)/2n), absN=a=>a<0n?-a:a;
const maxAbs=([a,b])=>absN(a)>absN(b)?absN(a):absN(b);
const sumN=a=>a.reduce(add,z), normM=A=>A.reduce((v,r)=>{const x=r.reduce((a,b)=>a+maxAbs(b),0n);return x>v?x:v},0n);
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>sumN(r.map((a,i)=>mul(a,B[i][j])))));
const jac=X=>{
 const d=X.map((_,i)=>model(X,i).map(a=>a[1]));
 return d[0].map((_,i)=>d.map(col=>col[i]));
};
function toInverse(A){
 const D=A.map((r,i)=>[...r.map(x=>out(x).reduce((a,b)=>a+b,0)/2),...A.map((_,j)=>i===j?1:0)]);
 for(let j=0;j<D.length;j++){
   let k=j;for(let i=j+1;i<D.length;i++)if(Math.abs(D[i][j])>Math.abs(D[k][j]))k=i;
   [D[j],D[k]]=[D[k],D[j]];
   const v=D[j][j];if(Math.abs(v)<1e-14)throw Error('preconditioner numeric pivot');
   D[j]=D[j].map(x=>x/v);
   for(let i=0;i<D.length;i++)if(i!==j){const v=D[i][j];D[i]=D[i].map((x,k)=>x-v*D[j][k]);}
 }
 return D.map(r=>r.slice(D.length).map(x=>I(x.toFixed(15))));
}
function certify(far){
FAR=far;
let C=(far===null?C0:["0.19034645312521387","2.30204786707793518","-1.79372485583576080","1.02884660535203531","0.99416215335393510","-0.08502622849730611","0.72463173452817642","-0.08001028815334620","0.28522209227670592","-0.34049717793247053","3.34473071189780757","0.27995538730431196"]).map(I);
const M=toInverse(jac(C));
for(let k=0;k<5;k++){
 const F=model(C).map(r=>[r[0]]),V=mm(M,F);
 C=C.map((a,i)=>ctr(sub(a,V[i][0])));
}
const rad=q('.000000000001'),B=C.map(([a,b])=>[a-rad,b+rad]),
 R0=normM(mm(M,model(C).map(r=>[r[0]]))), JX=jac(B),
 E=normM(mm(M,JX).map((r,i)=>r.map((v,j)=>sub(I(i===j?1:0),v))));
if(E>=q('.0001')||R0>=rad/4n)throw Error('root contraction check '+[out(Rs(R0)),out(Rs(E))]);
const G=model(B,-1,true);
for(const d of G.dep)pos(sub(d[0],I('.040')),'strict actual depth at ideal limit');
pos(sub(G.s[0],I('.190')),'tilted spine');
for(const r of G.residual){pos(sub(r.db[0],I('.26')),'book distinct');pos(sub(r.cc[0],I('1.03')),'hyperbolic distinct');}
for(const i of Omitted)pos(sub(G.residual[i].r[0],I('1')),'strict book-long omitted cosh gap '+i);
const U1=W=>ma(K('.5'),sa(W.c,W.d)), det=sa(ma(U1(G.U[0]),G.U[2].z),ma(G.U[0].z,U1(G.U[2])));
pos(sub(neg(det[0]),I('1')),'near anchor, P- and Q- noncollinear');
function decimal(v){
 const sig=v<0n?'-':'',x=(v<0n?-v:v).toString().padStart(55,'0');
 return sig+x.slice(0,-54)+'.'+x.slice(-54);
}
console.log(JSON.stringify({far,active:Aidx,pins,center:C.map(v=>decimal(v[0])),boxRadius:decimal(rad),contraction:out(Rs(E)),centerShift:out(Rs(R0)),depth:G.dep.map(d=>out(d[0])),omitted:[...Omitted].map(i=>out(G.residual[i].r[0]))}));
}
certify(null);
certify('1000');
