// Default parameter certifies a half-width of 25 × 10^-7. Directed interval AD.
function checkR91AD(exponents=[10,25]){const raw=(()=>{const Q=10n**40n;
const fd=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),cu=(a,b)=>-fd(-a,b),N=n=>[Q*BigInt(n),Q*BigInt(n)];
function dec(s){s=String(s);let neg=s.startsWith("-");if(neg)s=s.slice(1);let[a,b=""]=s.split(".");let q=BigInt(a||0)*Q+BigInt(b.padEnd(40,"0"));return neg?-q:q;}
const I=(l,r=l)=>[dec(l),dec(r)],A=(l,r)=>[l[0]+r[0],l[1]+r[1]],S=(l,r)=>[l[0]-r[1],l[1]-r[0]],neg=x=>[-x[1],-x[0]];
const sort=x=>x.sort((a,b)=>a<b?-1:a>b?1:0),M=(l,r)=>{let p=sort(l.flatMap(a=>r.map(b=>a*b)));return[fd(p[0],Q),cu(p[3],Q)];};
const D=(l,r)=>{if(r[0]<=0)throw Error("nonpositive denominator");let lo=sort(l.flatMap(a=>r.map(b=>fd(a*Q,b)))),hi=sort(l.flatMap(a=>r.map(b=>cu(a*Q,b))));return[lo[0],hi[3]];};
const sq=x=>x[0]<0n&&x[1]>0n?[0n,cu(sort(x.map(z=>z*z))[1],Q)]:M(x,x);
function isqrt(x){if(x<0n)throw Error("negative sqrt");if(x<2n)return x;let h=1n<<BigInt((x.toString(2).length+1)>>1);for(;;){let k=(h+x/h)>>1n;if(k>=h)return h;h=k;}}
const sqrt=x=>[isqrt(x[0]*Q),isqrt(x[1]*Q)+1n];
function cosh1(x){let xx=sq([x,x]),t=N(1),a=t;for(let j=1;j<=45;j++){t=D(M(t,xx),N(2*j*(2*j-1)));a=A(a,t);}return[a[0],a[1]+t[1]];}
function arcosh1(x){let l=Q,r=7n*Q;if(!(cosh1(l)[1]<x&&x<cosh1(r)[0]))throw Error("bad arcosh bracket");
 for(;r-l>10n**13n;){let m=(l+r)/2n,v=cosh1(m);if(v[1]<x)l=m;else if(v[0]>x)r=m;else throw Error("arcosh comparison unresolved");}return[l,r];}
const csh=r=>[cosh1(r[0])[0],cosh1(r[1])[1]];
function dist(r,s){let p=M(csh(r),csh(s));return[arcosh1(p[0])[0],arcosh1(p[1])[1]];}
function ar(n){let z=D(N(1),N(n)),zz=sq(z),t=z,a=t;for(let j=1;j<=50;j++){t=M(t,zz);const u=D(t,N(2*j+1));a=j%2?S(a,u):A(a,u);}return[a[0]-t[1],a[1]+t[1]];}
const pi=S(M(N(16),ar(5)),M(N(4),ar(239)));
function tr(k,s){let x=M(pi,D(I(k),N(180))),xx=sq(x),t=s?x:N(1),a=t;for(let j=1;j<=35;j++){t=D(M(t,xx),N(s?2*j*(2*j+1):2*j*(2*j-1)));a=j%2?S(a,t):A(a,t);}return[a[0]-t[1],a[1]+t[1]];}
const direction=k=>[tr(k,0),tr(k,1)];
const trig=Object.fromEntries([256.5,70.5,124.5,348,174,95.25,84.75].map(k=>[k,direction(k)]));
return {Q,N,I,A,S,M,D,sq,sqrt,neg,csh,dist,trig}
})();

const {Q}=raw, {N:n0,I:i0,A:a0,S:s0,M:m0,D:d0,sq:q0,sqrt:r0,neg:ng0}=raw;
let radius;
const xyz=[0,1,2], zeros=()=>xyz.map(()=>n0(0));
function T(c,v,d){const foc=d.reduce((a,x)=>a0(a,m0(x,[-radius,radius])),c);const w=[foc[0]>v[0]?foc[0]:v[0],foc[1]<v[1]?foc[1]:v[1]];
 if(w[0]>w[1])throw Error("AD enclosure disjoint");return{c,v:w,d};}
const fixed=v=>({c:v,v,d:zeros()}),N=x=>fixed(n0(x)),I=(a,b=a)=>fixed(i0(a,b)),
 A=(u,v)=>T(a0(u.c,v.c),a0(u.v,v.v),xyz.map(i=>a0(u.d[i],v.d[i]))),
 S=(u,v)=>T(s0(u.c,v.c),s0(u.v,v.v),xyz.map(i=>s0(u.d[i],v.d[i]))),
 neg=u=>T(ng0(u.c),ng0(u.v),u.d.map(ng0)),
 M=(u,v)=>T(m0(u.c,v.c),m0(u.v,v.v),xyz.map(i=>a0(m0(u.d[i],v.v),m0(u.v,v.d[i])))),
 D=(u,v)=>T(d0(u.c,v.c),d0(u.v,v.v),xyz.map(i=>d0(s0(m0(u.d[i],v.v),m0(u.v,v.d[i])),q0(v.v)))),
 sq=u=>T(q0(u.c),q0(u.v),u.d.map(x=>m0(m0(n0(2),u.v),x))),
 sqrt=u=>{let r=r0(u.v);return T(r0(u.c),r,u.d.map(x=>d0(x,m0(n0(2),r))));};
const vm=(v,k)=>v.map(a=>M(a,k));
function varr(x,i){let c=n0(x);return{c,v:[c[0]-radius,c[1]+radius],d:xyz.map(j=>n0(i===j?1:0))};}
const trig=Object.fromEntries(Object.entries(raw.trig).map(([k,v])=>[k,v.map(fixed)]));
function dist(u,v){const a=raw.csh(u.v),b=raw.csh(v.v),p=m0(a,b),sa=r0(s0(q0(a),n0(1))),sb=r0(s0(q0(b),n0(1))),sh=r0(s0(q0(p),n0(1)));
return T(raw.dist(u.c,v.c),raw.dist(u.v,v.v),xyz.map(i=>d0(a0(m0(m0(sa,b),u.d[i]),m0(m0(a,sb),v.d[i])),sh)));}

const va=(u,v,k=N(1))=>[A(u[0],M(v[0],k)),A(u[1],M(v[1],k))],
 vs=(u,v)=>va(u,v,N(-1)),perp=v=>[neg(v[1]),v[0]],dot=(u,v)=>A(M(u[0],v[0]),M(u[1],v[1])),
 norm=v=>sqrt(A(sq(v[0]),sq(v[1]))),unit=v=>vm(v,D(N(1),norm(v))),det=(u,v)=>dot(perp(u),v);
function ell(P,W,d,k){
 const D0=vs(W,P),l=norm(D0),e=vm(D0,D(N(1),l)),c=vm(va(P,W),I("0.5")),a=D(d,N(2)),b=D(sqrt(S(sq(d),sq(l))),N(2)),[co,si]=trig[k];
 return{p:va(c,va(vm(e,M(a,co)),perp(e),M(b,si))),u:va(vm(e,D(co,a)),perp(e),D(si,b))};
}
function run(exp){
 radius=BigInt(exp)*10n**33n; const radii=[1,2,3].map(varr),[a,b,d]=radii,Del=S(d,b);
 const [L,J12,J13,H,J,H3]=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]].map(([i,j])=>dist(radii[i],radii[j]));
 const U=I("0.16064385722042063"),V=I("0.9775828890241682"),tx=I("1.853160025135148"),ty=I("1.2445453758677467"),su=sqrt(S(N(1),sq(U))),sv=sqrt(S(N(1),sq(V)));
 const h=D(S(M(a,A(U,V)),sqrt(S(sq(L),sq(M(a,A(su,sv)))))),N(2));
 const oldX=r=>[M(su,r),S(h,M(U,r))],oldY=r=>[neg(M(sv,r)),S(M(V,r),h)],P=oldX(tx),B0=oldY(ty),bvec=vs(B0,P),len=norm(bvec),e=unit(bvec);
 const old=p=>[dot(vs(p,P),e),dot(vs(p,P),perp(e))], X1=old(oldX(a)),Y1=old(oldY(a));
 const lx=S(b,tx),ly=S(b,ty),g=D(S(S(sq(J),sq(H)),sq(Del)),M(M(N(2),H),Del)),Yp=[neg(M(g,H)),M(sqrt(S(N(1),sq(g))),H)],O=[N(0),N(0)],B=[len,N(0)];
 const Ap=[neg(lx),N(0)],v=vs(Yp,Ap),l=norm(v),r=D(S(A(sq(len),sq(l)),sq(ly)),M(N(2),l)),z=sqrt(S(sq(len),sq(r))),Bp=va(Ap,va(vm(v,D(r,l)),perp(v),D(z,l))),en=vm(vs(Bp,Ap),D(N(1),len)),fn=vm(perp(en),N(-1));
 const nn=p=>[dot(vs(p,Ap),en),dot(vs(p,Ap),fn)];
 const X2=nn(O),X3=nn([Del,N(0)]),Y2=nn(Yp),ga=va(vm(X1,D(N(-1),S(tx,a))),X2,D(N(-1),lx)),gb=va(vm(vs(B,Y1),D(N(1),S(ty,a))),vs(Y2,B),D(N(-1),ly));
 const pts=[ell(X1,Y2,J12,256.5),ell(Y1,X2,J12,70.5),ell(Y1,X3,J13,124.5)],v1=[O,B,...pts.map(a=>a.p)],m1=[];
 for(let i=0;i<3;i++)for(let j=0;j<5;j++)if(j!==i+2)m1.push(dot(pts[i].u,vs(v1[j],pts[i].p)));
 for(let j=0;j<5;j++){if(j!==0)m1.push(dot(ga,v1[j]));if(j!==1)m1.push(dot(gb,vs(v1[j],B)));}
 const C=Y2,vv=trig[348],W=va(C,vv,Del),gamma=vs(unit(vs(C,B)),vv),p0=pts[0].p,edge=vs(pts[2].p,p0),side=p=>det(edge,vs(p,p0)),
 ref=va(X1,perp(edge),D(M(N(-2),side(X1)),dot(edge,edge))),u=trig[174],qb=vs(W,ref),
 rho=D(S(sq(J13),dot(qb,qb)),M(N(2),A(J13,dot(qb,u)))) ,p1=va(W,u,rho),
 ff=D(side(ref),S(side(ref),side(p1))),Z=va(ref,vs(p1,ref),ff), frac=D(dot(vs(Z,p0),edge),dot(edge,edge));
 const pp=[{p:p1,u:va(unit(vs(p1,ref)),unit(vs(p1,W)))},ell(X2,W,J,95.25),ell(X3,W,H3,84.75)], v2=[C,...pp.map(x=>x.p)],m2=[];
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)if(j!==i+1)m2.push(dot(pp[i].u,vs(v2[j],pp[i].p)));
 for(let j=1;j<4;j++)m2.push(dot(gamma,vs(v2[j],C)));
 const gates={
 "both_axes_left":m1.reduce((x,y)=>x.v[0]<y.v[0]?x:y),"second_support":m2.reduce((x,y)=>x.v[0]<y.v[0]?x:y),
 "h_positive":h,"X_before_r1":S(M(a,U),h),"Y_before_r1":S(M(a,V),h),"X_after_short_probe":S(h,M(I("0.05"),U)),"Y_after_short_probe":S(h,M(I("0.05"),V)),
 "angle":S(N(1),A(sq(U),sq(V))),"r1_after_probe":S(a,I("0.05")),
 "first_X_before_gate":S(S(tx,a),I("0.01")),"first_Y_before_gate":S(S(ty,a),I("0.01")),
 "first_X_cap_probe":S(lx,I("0.01")),"first_Y_cap_probe":S(ly,I("0.01")),"far_Y_probe":S(Del,I("0.01")),
 "X1_outside":neg(side(X1)),"p1_outside":neg(side(p1)),"A_inside":side(O),"B_inside":side(B),"contact2_inside":side(pts[1].p),
 "cross_fraction_pos":ff,"cross_fraction_lt_one":S(N(1),ff),"edge_fraction_pos":frac,"edge_fraction_lt_one":S(N(1),frac),
 "W_to_p1_probe":S(rho,I("0.01")),"reflected_sum_branch":S(J13,rho),"Z_to_p1_probe":S(norm(vs(p1,Z)),I("0.01"))
 };
 const failures=Object.entries(gates).filter(([k,v])=>v.v[0]<=0n).map(([k,v])=>[k,Number(v.v[0])/Number(Q)]);
 return{exp,pass:failures.length===0,failures,min1:Number(gates.both_axes_left.v[0])/Number(Q),min2:Number(gates.second_support.v[0])/Number(Q),edgeLower:Number(frac.v[0])/Number(Q)};
}
return exponents.map(e=>{try{return run(e)}catch(err){return{exp:e,error:err.message}}});
}
const k=process.argv[2]===undefined?25:Number(process.argv[2]);
if(!Number.isInteger(k)||k<=0)throw Error('positive integer units of 1e-7 required');
const [out]=checkR91AD([k]);
console.log(JSON.stringify({...out,halfWidth:k * 1e-7}));
if(!out.pass)process.exitCode=1;
