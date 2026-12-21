// R91 exact interval certificate for a box of radius triples; run with Node.js.
const Q=10n**40n, fd=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),cu=(a,b)=>-fd(-a,b),N=n=>[Q*BigInt(n),Q*BigInt(n)];
function dec(s){s=String(s);let k=s.startsWith('-');if(k)s=s.slice(1);let[a,b='']=s.split('.');let n=BigInt(a||0)*Q+BigInt(b.padEnd(40,'0'));return k?-n:n;}
const I=(l,r=l)=>[dec(l),dec(r)],A=(l,r)=>[l[0]+r[0],l[1]+r[1]],S=(l,r)=>[l[0]-r[1],l[1]-r[0]],neg=x=>[-x[1],-x[0]],sort=x=>x.sort((a,b)=>a<b?-1:a>b?1:0);
const M=(l,r)=>{let p=sort(l.flatMap(a=>r.map(b=>a*b)));return[fd(p[0],Q),cu(p[3],Q)];};
const D=(l,r)=>{if(r[0]<=0n)throw Error('den');let lo=sort(l.flatMap(a=>r.map(b=>fd(a*Q,b)))),hi=sort(l.flatMap(a=>r.map(b=>cu(a*Q,b))));return[lo[0],hi[3]];},sq=x=>x[0]<0n&&x[1]>0n?[0n,cu(sort(x.map(z=>z*z))[1],Q)]:M(x,x);
function ir(x){if(x<0n)throw Error('sqrt');if(x<2n)return x;let h=1n<<BigInt((x.toString(2).length+1)>>1);for(;;){let k=(h+x/h)>>1n;if(k>=h)return h;h=k;}}
const rt=x=>[ir(x[0]*Q),ir(x[1]*Q)+1n],vm=(v,k)=>v.map(a=>M(a,k)),va=(u,v,k=N(1))=>[A(u[0],M(v[0],k)),A(u[1],M(v[1],k))],vs=(u,v)=>va(u,v,N(-1)),perp=v=>[neg(v[1]),v[0]],dot=(u,v)=>A(M(u[0],v[0]),M(u[1],v[1])),norm=v=>rt(A(sq(v[0]),sq(v[1]))),unit=v=>vm(v,D(N(1),norm(v))),det=(u,v)=>dot(perp(u),v);
function cosh(x){if(x<0n||x>7n*Q)throw Error('cosh range');let xx=sq([x,x]),t=N(1),a=t;for(let j=1;j<=45;j++){t=D(M(t,xx),N(2*j*(2*j-1)));a=A(a,t);}return[a[0],a[1]+t[1]];}
function acosh(x){let l=Q,r=7n*Q;if(!(cosh(l)[1]<x&&x<cosh(r)[0]))throw Error('bracket');while(r-l>10n**13n){let m=(l+r)/2n,v=cosh(m);if(v[1]<x)l=m;else if(v[0]>x)r=m;else throw Error('unresolved');}return[l,r];}
const ch=r=>[cosh(r[0])[0],cosh(r[1])[1]],H=(r,s)=>{let p=M(ch(r),ch(s));return[acosh(p[0])[0],acosh(p[1])[1]];};
function atan(n){let z=D(N(1),N(n)),zz=sq(z),t=z,a=t;for(let j=1;j<=50;j++){t=M(t,zz);const u=D(t,N(2*j+1));a=j%2?S(a,u):A(a,u);}return[a[0]-t[1],a[1]+t[1]];}
const pi=S(M(N(16),atan(5)),M(N(4),atan(239)));
function trig(k,s){let x=M(pi,D(I(k),N(180))),xx=sq(x),t=s?x:N(1),a=t;for(let j=1;j<=35;j++){t=D(M(t,xx),N(s?2*j*(2*j+1):2*j*(2*j-1)));a=j%2?S(a,t):A(a,t);}return[a[0]-t[1],a[1]+t[1]];}
const dir=k=>[trig(k,0),trig(k,1)];
function ell(P,W,d,k){const D0=vs(W,P),l=norm(D0),e=vm(D0,D(N(1),l)),c=vm(va(P,W),I('.5')),a=D(d,N(2)),b=D(rt(S(sq(d),sq(l))),N(2)),[co,si]=dir(k);return{p:va(c,va(vm(e,M(a,co)),perp(e),M(b,si))),u:va(vm(e,D(co,a)),perp(e),D(si,b))};}
function run(exp=11){
 const dq=10n**BigInt(40-exp),rr=[1,2,3].map(i=>[Q*BigInt(i)-dq,Q*BigInt(i)+dq]),[a,b,d]=rr,delta=S(d,b);
 const [L,J12,J13,H22,J23,H33]=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]].map(([i,j])=>H(rr[i],rr[j]));
 const U=I('.16064385722042063'),V=I('.9775828890241682'),tx=I('1.853160025135148'),ty=I('1.2445453758677467'),su=rt(S(N(1),sq(U))),sv=rt(S(N(1),sq(V))),h=D(S(M(a,A(U,V)),rt(S(sq(L),sq(M(a,A(su,sv)))))),N(2));
 const x=r=>[M(su,r),S(h,M(U,r))],y=r=>[neg(M(sv,r)),S(M(V,r),h)],P=x(tx),B0=y(ty),v=vs(B0,P),len=norm(v),e=unit(v),old=p=>[dot(vs(p,P),e),dot(vs(p,P),perp(e))],X1=old(x(a)),Y1=old(y(a));
 const lx=S(b,tx),ly=S(b,ty),g=D(S(S(sq(J23),sq(H22)),sq(delta)),M(M(N(2),H22),delta)),Yp=[neg(M(g,H22)),M(rt(S(N(1),sq(g))),H22)],O=[N(0),N(0)],B=[len,N(0)],Ap=[neg(lx),N(0)],D0=vs(Yp,Ap),dl=norm(D0),r=D(S(A(sq(len),sq(dl)),sq(ly)),M(N(2),dl)),z=rt(S(sq(len),sq(r))),Bp=va(Ap,va(vm(D0,D(r,dl)),perp(D0),D(z,dl))),en=vm(vs(Bp,Ap),D(N(1),len)),fn=vm(perp(en),N(-1)),nn=p=>[dot(vs(p,Ap),en),dot(vs(p,Ap),fn)];
 const X2=nn(O),X3=nn([delta,N(0)]),Y2=nn(Yp),ga=va(vm(X1,D(N(-1),S(tx,a))),X2,D(N(-1),lx)),gb=va(vm(vs(B,Y1),D(N(1),S(ty,a))),vs(Y2,B),D(N(-1),ly));
 const p=[ell(X1,Y2,J12,256.5),ell(Y1,X2,J12,70.5),ell(Y1,X3,J13,124.5)],K=[O,B,...p.map(a=>a.p)],m1=[];for(let i=0;i<3;i++)for(let j=0;j<5;j++)if(j!==i+2)m1.push(dot(p[i].u,vs(K[j],p[i].p)));for(let j=0;j<5;j++){if(j!==0)m1.push(dot(ga,K[j]));if(j!==1)m1.push(dot(gb,vs(K[j],B)));}
 const C=Y2,vv=dir(348),W=va(C,vv,delta),gamma=vs(unit(vs(C,B)),vv),p0=p[0].p,edge=vs(p[2].p,p0),side=x=>det(edge,vs(x,p0)),ref=va(X1,perp(edge),D(M(N(-2),side(X1)),dot(edge,edge))),u=dir(174),qb=vs(W,ref),rho=D(S(sq(J13),dot(qb,qb)),M(N(2),A(J13,dot(qb,u)))),p1=va(W,u,rho),ff=D(side(ref),S(side(ref),side(p1))),Z=va(ref,vs(p1,ref),ff),frac=D(dot(vs(Z,p0),edge),dot(edge,edge));
 const pp=[{p:p1,u:va(unit(vs(p1,ref)),unit(vs(p1,W)))},ell(X2,W,J23,95.25),ell(X3,W,H33,84.75)],K2=[C,...pp.map(x=>x.p)],m2=[];for(let i=0;i<3;i++)for(let j=0;j<4;j++)if(j!==i+1)m2.push(dot(pp[i].u,vs(K2[j],pp[i].p)));for(let j=1;j<4;j++)m2.push(dot(gamma,vs(K2[j],C)));
 const E=I('.01'),F=I('.05'),min=xs=>xs.reduce((l,r)=>l[0]<r[0]?l:r),checks=[min(m1),min(m2),h,S(M(a,U),h),S(M(a,V),h),S(h,M(F,U)),S(h,M(F,V)),S(N(1),A(sq(U),sq(V))),S(a,F),S(S(tx,a),E),S(S(ty,a),E),S(lx,E),S(ly,E),S(delta,E),neg(side(X1)),neg(side(p1)),side(O),side(B),side(p[1].p),ff,S(N(1),ff),frac,S(N(1),frac),S(rho,E),S(J13,rho),S(norm(vs(p1,Z)),E)];
 for(let j=0;j<checks.length;j++)if(checks[j][0]<=0n)throw Error('gate '+j+' failed');
 return {exp,checks:checks.length,directedLower:[checks[0][0],checks[1][0],frac[0]].map(String)};
}
console.log(JSON.stringify(run()));