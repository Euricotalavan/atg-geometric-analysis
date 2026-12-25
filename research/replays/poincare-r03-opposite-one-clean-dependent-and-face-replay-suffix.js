
const bb=(s,k,w=1)=>s[k]=(s[k]??0)+w;
const ds=(u,v)=>u[0]*v[1]-u[1]*v[0];
const sides=[1,2],flatten=M=>sides.flatMap(i=>sides.map(j=>M[i][j]));
const lc=(a,b)=>Math.abs(a*b)/gcd(a,b);
const aa=(s,r)=>Math.max(Math.abs(s),r)+(Math.abs(s-Math.max(Math.abs(s),r))%2);
function uniformE(t,budget){
 const f=t.cutSeam,reverse=f.dd===0,P=reverse?inv(f.r):f.p,Q=reverse?inv(f.p):f.r,w=t.word(f,[0,0,0]).length,p=P.length,q=Q.length,h=t.hh[0];
 const exp=w=>[1,2].map(k=>w.reduce((s,x)=>s+(x===k)-(x===-k),0));
 ck((f.cc===0)!==(f.dd===0)&&p>0&&q>0&&h>0&&ds(exp(P),exp(Q))!==0,"two distinct actual pants-cuff periods have independent abelian slopes");
 ck(P.every((x,i)=>x!==-P[(i+1)%p])&&Q.every((x,i)=>x!==-Q[(i+1)%q]),"actual periodic port words cyclically reduced");
 const bound=1+Math.floor(budget/h)+Math.floor((w+lc(p,q)-1)/p);
 ck(Number.isSafeInteger(bound)&&bound>=1&&bound<200,"actual uniform integer e bound");
 return bound;
}
function dpiv(q){
 const [e,c,d]=q.cc.map(u=>u[0]),[ve,vc,vd]=q.cc.map(u=>u[1].slice(1)),i=e.findIndex(Boolean);
 ck(i>0&&e.every((x,j)=>x+c[j]+d[j]===0)&&Number.isInteger(e[i]/3),"actual narrow rank-one e primitive direction");
 const x=c[i]/(-e[i]/3),y=d[i]/(-e[i]/3);
 ck((x===1&&y===2||x===2&&y===1)&&e.every((s,j)=>c[j]===-s*x/3&&d[j]===-s*y/3),"actual narrow generator coefficients 3,-1,-2");
 const U=ve.map(t=>t*e[i]),V=vc.map(t=>t*c[i]),W=vd.map(t=>t*d[i]),K=ds(V,W);
 ck(K!==0&&q.quad.every(x=>x===0),"actual wide rank two and common narrow direction makes determinant affine");
 return {i,U,V,W,K,b:q.M[i].slice(1)};
}
function solveD(k,e,s,t){
 const I=s-k.b[0]-k.U[0]*e,J=t-k.b[1]-k.U[1]*e,
 x=I*k.W[1]-J*k.W[0],y=k.V[0]*J-k.V[1]*I;
 return x%k.K||y%k.K?null:[e,x/k.K,y/k.K];
}
function chartD(q,k,e,ret,S,H){
 for(let s=-13;s<=13;s++)for(let t=-(13-Math.abs(s));t<=13-Math.abs(s);t++){
   const n=solveD(k,e,s,t);if(!n)continue;
   ck(n.every(Number.isSafeInteger)&&turnUpdate(q,n,k.i,1)===s&&turnUpdate(q,n,k.i,2)===t,"exact marked signed row Cramer solution at fixed e");
   const x=q.d0+q.delta.reduce((s,t,j)=>s+t*n[j],0);
   if(Math.abs(x)!==1)continue;
   const lower=sides.reduce((z,i)=>z+sides.reduce((u,j)=>u+aa(turnUpdate(q,n,i,j),ret[i][j]),0),0);
   if(lower<=13)S.push(n);
 }
}
function splitGaugeD(q,w,t,p,k){
 const b=uniformE(t,w.contacts),V=w.M[k.i].slice(1),S=[];
 ck(p.F.length===t.F.length,"actual same relative arcs in independent reference");
 for(let e=-b;e<=b;e++){
   const n=solveD(k,e,V[0],V[1]);if(!n)continue;
   if(!sides.every(i=>sides.every(j=>turnUpdate(q,n,i,j)===w.M[i][j])))continue;
   if(t.F.every((f,i)=>{
     const g=p.F[i];return f.x===g.x&&f.y===g.y&&f.i===g.i&&eq(t.word(f,n),p.word(g,[0,0,0]));
   }))S.push(n);
 }
 ck(S.length===1,"unique actual phase change in all relative B words, bounded via physical reference budget");
 return {n:S[0],b};
}
function registerD(N,W,m,n){
 const A=N[m].p,B=W[n].p,H={dep:0,ok:0,refs:0,arithmeticRefs:0,necessary:0,ranges:{},maxGauge:0,gauge:{},geomRefs:0,geom:0,seen:0,weak:0,both:0,remain:0,hist:{},byC:{},types:{},max:0,pos:null,neg:null},rows=[];
 for(const [aI,aq] of A.entries()){
   const a=aq.rec,vv=a.cusp.map(u=>v(u,a));
   if(ds(vv[1],vv[2]))continue;
   for(const [bI,bq] of B.entries()){
     const b=bq.rec,P=isos(a,b);
     for(const [pI,p] of P.entries()){
       H.dep++;
       const z=data(a,b,p);if(!z.ok)continue;H.ok++;if(z.n>13)continue;H.refs++;
       const q=control(a,b,p),K=dpiv(q),t=polygonDep(a,q),b0=uniformE(t,13);
       bb(H.ranges,b0);H.seen+=2*b0+1;
       const S=[];
       for(let e=-b0;e<=b0;e++)chartD(q,K,e,z.ret,S,H);
       ck(new Set(S.map(a=>a.join())).size===S.length,"exact dependent three-parameter enumeration");
       if(!S.length)continue;
       H.arithmeticRefs++;H.necessary+=S.length;
       const qa=control(a,b,p,true),u=polygonDep(a,qa),G=splitGaugeD(q,qa,t,u,K);
       H.maxGauge=Math.max(H.maxGauge,G.b);bb(H.gauge,G.n.join());
       ck(eq(flatten(t.evaluate([0,0,0]).M),flatten(q.M)),"exact short actual geometry starts in its signed reference");
       let hit=false;
       for(const nn of S){
         const f=t.evaluate(nn),f0=flatten(f.M),Z=flatten(f.Q),R=flatten(z.ret);
         ck(f0.every((x,h)=>Math.abs(x)<=Z[h]&&(Z[h]-x)%2===0&&Z[h]>=R[h])&&
            sides.every(i=>sides.every(j=>f.M[i][j]===turnUpdate(q,nn,i,j))),"true relative contact counts agree with actual signed affine matrix");
         if(f.contacts>13)continue;
         H.geom++;hit=true;H.max=Math.max(H.max,...nn.map(Math.abs));bb(H.hist,f.contacts);bb(H.types,b.tag);
         const dn=nn.map((x,i)=>x-G.n[i]),ff=u.evaluate(dn);
         ck(eq(f0,flatten(ff.M))&&eq(Z,flatten(ff.Q)),"true contact matrix in both independently marked references");
         const X=realBwords(t,nn,q,b,p),Y=realBwords(u,dn,qa,b,p);
         ck(X.every((a,i)=>eq(a,Y[i]))&&X[0].length+X[1].length===f.contacts+b.names.length,"same actual whole B rim letters in both reference gauges");
         const wi=X.map(witness),g=wi.filter(Boolean).length;H.weak+=Number(g>0);H.both+=Number(g===2);H.remain+=Number(g===0);bb(H.byC,f.contacts+":"+g);
         const rec={aI,bI,pI,nn,n:f.contacts,M:f.M,Q:f.Q,W:X,wit:wi,btag:b.tag};
         if(g)H.pos??=rec;else H.neg??=rec;
         rows.push(rec);
       }
       if(hit)H.geomRefs++;
     }
   }
 }
 ck(H.dep===528&&H.ok===240&&H.refs===216&&H.geom===H.weak+H.remain,"exact inherited determinant-zero branch only");
 return [H,rows];
}
const outD={},allD={};
for(const m of ["012","021"])for(const n of ["012","021"]){const [A,B]=registerD(N,W,m,n);outD[m+":"+n]=A;allD[m+":"+n]=B;}
const rankOne={outD,allD};

function combinedTarget(N,W,p0,p1){
 const reg={},rest={};
 for(const [tag,F] of Object.entries(p0.all)){
   const A=p1.allD[tag],S2=F.filter(s=>s.wit.every(t=>!t));ck(S2.length===32&&A.length===4,"whole exact prior opposite-case residual");
   const [m,n]=tag.split(":"),stats={aWeak:[0,0],aBoth:[0,0],band:[0,0],both:[0,0],left:[0,0],sym:[{},{}],pos:null,leftRows:[],allRows:[]};
   for(const [j,U] of [S2,A].entries())for(const rec of U){
     const {aI,bI,pI,nn}=rec,a=N[m].p[aI].rec,b=W[n].p[bI].rec,p=isos(a,b)[pI],q=control(a,b,p),w=control(a,b,p,true),o=polygonDep(a,q),t=polygonDep(a,w);
     const d=j===0?gauge4(q,w,o,t,pivot4(q)):splitGaugeD(q,w,o,t,dpiv(q)).n,
       X=chronology(a,b,p,q,o,nn),Y=chronology(a,b,p,w,t,nn.map((v,i)=>v-d[i]));
     ck(JSON.stringify(X)===JSON.stringify(Y)&&o.evaluate(nn).contacts===13&&X.faces===25&&X.R.length===116,"exact actual closed full ribbon of both independently drawn phases");
     const ids=[...X.A.flat()].sort(),u=new Map(ids.map((s,i)=>[s,i])),op=new Map(X.B.flatMap((a,i)=>a.map(t=>[t,i])));
     const AW=X.A.map(A=>A.map(s=>{const x=4*u.get(s);return (X.R[x]===x+2?-1:1)*(1+op.get(s));}));
     for(const [i,w] of AW.entries()){
       const ex=[1,2,3].map(y=>w.reduce((s,x)=>s+(x===y)-(x===-y),0));
       ck(ex.every((x,k)=>x===-X.M[i][k]),"exact actual A words agree with oriented signed matrix in genuine opposite basis");
     }
     const x=AW.map(witness),h=x.slice(1).filter(Boolean).length;stats.aWeak[j]+=Number(Boolean(h));stats.aBoth[j]+=Number(h===2);
     const z0=exactFaceBand(X,0,13),z1=exactFaceBand(X,1,13),bcert=z0.yes||z1.yes;
     if(!h&&bcert){stats.band[j]++;stats.both[j]+=Number(z0.yes&&z1.yes);}
     if(!h&&!bcert){
        stats.left[j]++;stats.leftRows.push({rank:j===0?2:1,aI,bI,pI,nn,sym:X.sym});
        for(const [i,y] of X.sym.entries())bb(stats.sym[j],i+":"+y[1]);
     }else{stats.pos??={rank:j===0?2:1,aI,bI,pI,nn,AW,x,z0,z1};}
     stats.allRows.push({rank:j===0?2:1,aI,bI,pI,nn,AW,x,z0,z1,C:X,W:rec.W});
   }
   ck(stats.left[0]+stats.aWeak[0]+stats.band[0]===32&&stats.left[1]+stats.aWeak[1]+stats.band[1]===4,"partition of all actual combined residual phases");
   reg[tag]=stats;
 }
 return reg;
}

const targets=combinedTarget(N,W,rankTwo,rankOne);
const labels=[
 [[143,1,1,[0,0,-1]],[143,11,0,[0,1,-1]],[143,12,1,[0,0,-1]],[143,19,0,[0,1,-1]],[152,1,0,[0,-1,0]],[152,11,1,[0,-1,1]],[152,12,0,[0,-1,0]],[152,19,1,[0,-1,1]]],
 [[143,18,0,[-1,0,1]],[143,23,0,[-1,0,0]],[143,35,1,[0,0,0]],[143,43,1,[0,0,-1]],[152,18,1,[-1,1,0]],[152,23,1,[-1,0,0]],[152,35,0,[0,0,0]],[152,43,0,[0,-1,0]]],
 [[20,1,0,[0,1,1]],[20,11,1,[0,1,0]],[20,12,0,[0,1,1]],[20,19,1,[0,1,0]],[67,1,1,[0,1,1]],[67,11,0,[0,0,1]],[67,12,1,[0,1,1]],[67,19,0,[0,0,1]]],
 [[20,18,1,[0,0,0]],[20,23,1,[0,1,0]],[20,35,0,[0,0,-1]],[20,43,0,[0,1,-1]],[67,18,0,[0,0,0]],[67,23,0,[0,0,1]],[67,35,1,[0,-1,0]],[67,43,1,[0,-1,1]]]
];
let j=0;for(const [tag,z] of Object.entries(targets)){
 const H=rankOne.outD[tag];
 ck(H.dep===528&&H.ok===240&&H.refs===216&&H.arithmeticRefs===196&&H.necessary===[4464,4550,4464,4518][j]&&H.geom===4&&H.geomRefs===4&&H.weak===0&&H.remain===4&&H.hist[13]===4&&H.types[121]===2&&H.types[211]===2,"exact true rank-one register and its distinct four geometric phases");
 ck(z.aWeak.join()==="4,0"&&z.aBoth.join()==="0,0"&&z.band.join()==="20,4"&&z.both.join()==="0,0"&&z.left.join()==="8,0","exact real direct A and single-face band positive certificate counts");
 ck(z.allRows.filter(t=>!t.x[1]&&!t.x[2]&&(t.z0.yes||t.z1.yes)).every(t=>t.z0.yes&&!t.z1.yes),"same actual A-direction one-face bands only needed");
 ck(JSON.stringify(z.leftRows.map(x=>[x.aI,x.bI,x.pI,x.nn]))===JSON.stringify(labels[j])&&z.leftRows.every(x=>x.rank===2&&x.sym.every(y=>y[1]===0)),"eight exact rank-two labels have no nonidentity full ribbon symmetry");
 j++;
}
return {rankOne,targets};

