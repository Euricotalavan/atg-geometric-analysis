# Exact Casson signs force dense image at one formerly eligible actual charge-zero phase

Keep exactly the first genuine marked charge-zero row \((0,0,1,0,+)\) reconstructed in the [actual three-meridian amalgamation](poincare-r03-the-first-actual-charge-zero-reference-has-an-explicit-three-meridian-heegaard-amalgamation.md) and its [corrected oriented dual/phase calculation](poincare-r03-the-first-actual-charge-zero-amalgamation-has-exact-oriented-dual-and-phase-words.md) (the version with the free outer-ribbon derivative and **no assigned third dual**). At the **one actual phase** \((a,b)=(-1,0)\) in the signed binary substitution coordinates the exact two finite-image characters have equal local Casson signs. Since this actual phase bounds the earlier genuine homology ball, it has even Casson invariant. Its group is therefore infinite, and there is an actual dense honest \(SU(2)\) character. This is a new obstruction at one previously eligible actual parameter, not an assertion about its whole residue class, the other genuine marked rows, or the position of an original contact diagram.

## 1. Take one genuine survivor and its two exact binary tuples

Run the existing [common marked binary-cover sieve](poincare-r03-actual-binary-cover-homology-leaves-at-most-four-finite-charge-zero-phases.md#4-exact-replay) with first-row selection \([0]\), using its literal binary and PSL input replays. The exact cell is \((839,0)\bmod(840,120)\), with label 3, precisely one binary quotient kernel, and no earlier infinitude witness. To probe this cell without changing its tests, immediately after the computed \texttt{label} inside \texttt{coverRow}, add
`if(a===839 && b===0) ck(label===3 && n===1 && !prior && !cover, "literal first-row survivor");`
The first row still gives the verified full partition \((20{,}208,24{,}848,25{,}552,9{,}200,20{,}992)\). The sign calculation below uses the **integer** \((-1,0)\), not \((839,0)\); residue equivalence was only used for the old quotient sieve.

One actual representative on the genuine \((x,y,t,r,s)\) words is, as matrices in \(SL_2(\mathbb F_5)\) read row-major,
\[
 [0,1,4,3],\quad [1,4,1,0],\quad [3,2,1,1],\quad
 [3,2,4,3],\quad [0,1,4,3].
\]
The fully standalone check below verifies that the first three generate all 120 matrices, verifies the true \(P\) relator and the actual natural boundary equalities at these precise exponents, and checks every actual pre-cap meridian relation at the tuple. Its second tuple uses the actual outer automorphism given by conjugation by \(\operatorname{diag}(2,1)\) modulo five. The exact isomorphism with the unit-quaternion subgroup is checked on every binary group product, using real coordinates in \(\mathbb Q(\phi)\), \(\phi=(1+\sqrt5)/2\). The two images of the same actual \(x\) have traces \(\phi\) and \(1-\phi\), so they are distinct genuine original conjugacy classes. Since there is only one quotient kernel in this physical phase, all epimorphisms to a fixed \(2I\) differ by its 120 automorphisms and conjugation identifies its 60 inner ones, giving exactly these two finite-image conjugacy classes. A finite nontrivial perfect subgroup of \(SU(2)\) is binary icosahedral, so these exhaust the finite nontrivial image sector, not the whole character space.

## 2. Determine the relative signs from actual oriented, nondegenerate matrices

At the actual phase tuple, compute the true oriented \(P^0\)-bank meridian derivative \(F\) in the free \(x,y,t\) coordinates, using its three **based** words from the corrected geometry. On this residue the \(B\)-frame conjugates the evaluated old \(Q\)-dual values \(q_1,q_2\) by the prescribed \(W_*^{-a}\); there is no need for a third guessed dual. In the \((p_0,p_1,p_2)\) coordinates use the exact normal row
\[
 {\cal R}=
 [\,\operatorname{Ad}_{x^{-1}}-\operatorname{Ad}_y\mid
    \operatorname{Ad}_{q_1^{-1}}-I\mid\operatorname{Ad}_{q_2^{-1}}-I\,].
\]
The two old scar blocks are the actual normal blocks of the oriented cut-sphere relation. The raw computation checks that these six columns span the three-dimensional target in both representations, and that \({\cal R}F=0\) and \(FK_A=0\) exactly. A nonzero nine-column determinant below gives rank at least six of \(F\); the exact normal row gives rank at most six. Therefore \({\cal R}\) is the genuine full oriented normal row by the corrected cut-surface argument (actual and computed rows share the rank-six kernel and agree on columns which span the target). These exact guards are indispensable.

In the raw code the displayed matrices for \(F,K_A,{\cal R}\) are scaled by the **positive** factor two, so their entries are integral pairs \(A+B\phi\). Choose six standard columns \(U\) complementary to \(K_A\) and three standard columns \(E\) projecting to a basis of the normal target. Relative to one common intersection convention, the sign is
\[
   \operatorname{sgn}\det[\,FU,E\,]\;
   \operatorname{sgn}\det[\,K_A,U\,]\;
   \operatorname{sgn}\det({\cal R} E).
\]
The second factor corrects the bank quotient orientation to positive. The third corrects the chosen three normal lifts to a positive basis of the relator target (inversion of their transition matrix has the same determinant sign). This is the [actual oriented relator determinant](poincare-r03-two-acyclic-actual-casson-signs-compare-by-an-exact-marked-relator-determinant.md) after removing the positive dual block; the overall diagram convention cancels between points. Exact outputs are
\[
\begin{array}{c|rrr|c}
&\det[\,FU,E\,]&\det[\,K_A,U\,]&\det({\cal R}E)&\text{product sign}\\
0 & -1728+1216\phi & 8 & 16\phi & +\\
1 & 704+512\phi & -8 & -32+16\phi & +
\end{array}
\]
and the independent old-column indices (zero based) may be taken as \((3,4,6)\), \((3,5,6)\) respectively. No floating sign decision is used. Thus both points are nondegenerate and their actual local Casson signs agree, without deciding the absolute global sign convention.

If these two points were the entire irreducible character space, the actual half-signed count would be odd. This contradicts the [genuine Mazur-type filling parity](poincare-r03-every-actual-charge-zero-reciprocal-phase-bounds-a-marked-mazur-type-homology-ball.md) for this actual labelled phase. Another honest irreducible character exists. It cannot have finite image by the single-quotient-kernel count, and an infinite perfect subgroup of \(SU(2)\) is dense (its proper infinite closed subgroups lie in circle normalizers). This gives the stated conclusion at this one actual phase.

## 3. Standalone exact sign replay

~~~js
const quaternion=(()=>{
const ck=(x,m)=>{if(!x)throw Error(m);};
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-a,-b], sub=(x,y)=>add(x,neg(y));
const mul=([a,b],[c,d])=>[a*c+b*d,a*d+b*c+b*d], Z=[0n,0n], U=[1n,0n], TWO=[2n,0n];
const scale=(x,m)=>[x[0]*m,x[1]*m], same=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const rez=x=>x.join(","), key=q=>q.flat().join(",");
const qi=[TWO,Z,Z,Z], half=x=>{ck(x[0]%2n===0n&&x[1]%2n===0n,"integer quaternion numerator closure");return [x[0]/2n,x[1]/2n];};
function prod(q,h){
 const [a,b,c,d]=q,[e,f,g,i]=h;
 return [sub(sub(sub(mul(a,e),mul(b,f)),mul(c,g)),mul(d,i)),
  add(add(mul(a,f),mul(b,e)),sub(mul(c,i),mul(d,g))),
  add(add(mul(a,g),mul(c,e)),sub(mul(d,f),mul(b,i))),
  add(add(mul(a,i),mul(d,e)),sub(mul(b,g),mul(c,f)))
 ].map(half);
}
const conj=q=>[q[0],neg(q[1]),neg(q[2]),neg(q[3])];
const H=[];
for(let i=0;i<4;i++)for(const n of [1n,-1n])H.push(qi.map((_,j)=>j===i?scale(TWO,n):Z));
for(let mask=0;mask<16;mask++)H.push([0,1,2,3].map(i=>scale(U,(mask>>i&1)?-1n:1n)));
function perm(a){return !a.length?[[]]:a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(t=>[x,...t]));}
for(const p of perm([0,1,2,3]))if(p.flatMap((x,i)=>p.slice(i+1).filter(y=>y<x)).length%2===0)for(let k=0;k<8;k++){
 const base=[Z,scale(U,(k&1)?-1n:1n),scale([0n,1n],(k&2)?-1n:1n),scale([-1n,1n],(k&4)?-1n:1n)];
 H.push(p.map(i=>base[i]));
}
const hid=new Map(H.map((q,i)=>[key(q),i])), e=hid.get(key(qi));
ck(H.length===120&&hid.size===120,"binary unit group count");
const T=H.map(x=>H.map(y=>hid.get(key(prod(x,y)))));
ck(T.every(row=>row.every(z=>z!==undefined)),"all binary quaternion products exact closed");
const iv=H.map(q=>hid.get(key(conj(q))));ck(H.every((q,i)=>T[i][iv[i]]===e),"exact quaternion inverses");
const of=(M,a,i)=>{let j=1,x=a;while(x!==i){x=M[x][a];j++;ck(j<=M.length,"order");}return j;};
const HQ=H.map((_,i)=>of(T,i,e));
const s=(x)=>((x%5)+5)%5;
const G=[];for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++)if(s(a*d-b*c)===1)G.push([a,b,c,d]);
const id=new Map(G.map((g,i)=>[g.join(""),i])),one=id.get("1001");
const M=G.map(([a,b,c,d])=>G.map(([e,f,g,h])=>id.get([s(a*e+b*g),s(a*f+b*h),s(c*e+d*g),s(c*f+d*h)].join(""))));
const u=id.get("1101"),v=id.get("0410");
ck(of(M,u,one)===5&&of(M,v,one)===4&&of(M,M[u][v],one)===6,"marked SL2 generators");
let iso=null, images=null;
for(let i=0;i<120&&!iso;i++)if(HQ[i]===5)for(let j=0;j<120&&!iso;j++)if(HQ[j]===4&&HQ[T[i][j]]===6){
 let d=Array(120).fill(-1), q=[one];d[one]=e;let consistent=true;
 for(let k=0;k<q.length&&consistent;k++)for(const [g,h] of [[u,i],[v,j]]){const x=M[q[k]][g],y=T[d[q[k]]][h]; if(d[x]<0){d[x]=y;q.push(x);}else if(d[x]!==y){consistent=false;break;}}
 if(consistent&&q.length===120&&new Set(d).size===120){iso=d;images=[i,j];}
}
ck(iso&&M.every((R,x)=>R.every((z,y)=>iso[z]===T[iso[x]][iso[y]])),"exact full SL2 → quaternions isomorphism");
const outer=G.map(([a,b,c,d])=>id.get([a,s(2*b),s(3*c),d].join("")));
ck(new Set(outer).size===120&&M.every((R,x)=>R.every((z,y)=>outer[z]===M[outer[x]][outer[y]])),"exact outer automorphism");
ck(!M.some((_,g)=>{const inv=M[g].indexOf(one);return M.every((__,x)=>M[M[g][x]][inv]===outer[x]);}),"outer not inner");
const E=[0,1,2].map(i=>qi.map((_,j)=>j===i+1?TWO:Z));
const Ad=H.map(q=>E.map(Ej=>{const w=prod(prod(q,Ej),conj(q));ck(same(w[0],Z),"adjoint preserves imaginaries");return w.slice(1);}));
return {H,Ad,M,id,one,iso,images,outer,HQ,T,e,key};
})();
const determinants=((data)=>{
const ck=(x,m)=>{if(!x)throw Error(m);};
const {Ad,M,id,iso,outer,one}=data;
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-a,-b], sub=(x,y)=>add(x,neg(y));
const mul=([a,b],[c,d])=>[a*c+b*d,a*d+b*c+b*d], Z=[0n,0n], U=[1n,0n],TWO=[2n,0n];
const is0=q=>q[0]===0n&&q[1]===0n, sg=x=>x===0n?0:x>0n?1:-1;
const sign=([a,b])=>{const u=2n*a+b,v=b;if(!u)return sg(v);if(!v||sg(u)===sg(v))return sg(u);return u*u>5n*v*v?sg(u):sg(v);};
const tr=m=>m[0].map((_,j)=>m.map(row=>row[j]));
const det=m=>{
 const n=m.length,sz=1<<n,d=Array.from({length:sz},()=>Z); d[0]=U;
 for(let q=0;q<sz-1;q++){if(is0(d[q]))continue;let z=0;
  for(let t=q;t;t&=t-1)z++;
  for(let j=0;j<n;j++)if(!(q&(1<<j))){let t=q>>(j+1),v=mul(d[q],m[z][j]);for(;t;t&=t-1)v=neg(v);const b=q|(1<<j);d[b]=add(d[b],v);}
 }
 return d[sz-1];
};
const prod=(A,B)=>A.map(row=>B[0].map((_,j)=>row.map((v,k)=>mul(v,B[k][j])).reduce(add,Z)));
const idm=M.map((R,i)=>R.indexOf(one));
const flip=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase();
const iw=w=>[...w].reverse().map(flip).join(""), rw=w=>[...w].reduce((s,c)=>s.at(-1)===flip(c)?s.slice(0,-1):s+c,"");
const pow=(w,n)=>n>=0?w.repeat(n):iw(w).repeat(-n);
const ev=(w,v)=>[...w].reduce((q,l)=>M[q][l===l.toLowerCase()?v[l]:idm[v[l.toLowerCase()]]],one);
const base={a:"X",b:"t",c:"yyxYY",d:"ytYY"}, rewrite=(w,m)=>rw([...w].map(x=>x===x.toLowerCase()?m[x]:iw(m[x.toLowerCase()])).join(""));
const cutRows=phase=>{
 const {a:m,b:n}=phase,C="ca",W="ac";
 const P={a:"a",b:pow(C,m)+"b"+pow("a",n),c:"c",d:pow(W,m)+"d"};
 const T=Object.fromEntries(Object.entries(P).map(([l,w])=>[l,rw(pow(W,-m)+w+pow(W,m))]));
 return ["txTyXYX", ...["abABcdAdcAdcBA","abCDBcdcdcdcBA"].map(w=>rewrite(rewrite(w,T),base))];
};
const q0base=base, qW=rewrite("ac",q0base);
const all3=Array.from({length:9},(_,i)=>i), trip=[];
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++)trip.push([i,j,k]);
const J=[0,1,2].map(i=>[0,1,2].map(j=>i===j?TWO:Z));
const adj=x=>tr(Ad[iso[x]]);
const diff=x=>J.map((row,i)=>row.map((v,j)=>sub(v,adj(x)[i][j])));
function compute(phase,mode){
 let vals=phase.tuple.map(m=>id.get(m.join("")));
 ck(vals.every(x=>x!==undefined),"normalized true matrix tuple");
 if(mode)vals=vals.map(x=>outer[x]);
 const [x,y,t,r,s]=vals,A={x,y,t}, B={r,s};
 {const seen=new Set([one]), todo=[one];for(let j=0;j<todo.length;j++)for(const k of [x,y,t]){const h=M[todo[j]][k];if(!seen.has(h)){seen.add(h);todo.push(h);}}ck(seen.size===120,"actual old tuple onto");}
 // exact equivalent comparison on the four true boundary generators, using the pre-cap phase formula
 const m=phase.a,n=phase.b,sp=ev(pow(qW,-m),A), cv=z=>M[M[sp][z]][idm[sp]];
 const Bnat={a:"S",b:"rrr",c:"rrsRs",d:"SrSrSRR"}, Cw="ca",W="ac";
 const T={a:"a",b:pow(Cw,m)+"b"+pow("a",n),c:"c",d:pow(W,m)+"d"};
 const Tw=Object.fromEntries(Object.entries(T).map(([k,u])=>[k,pow(W,-m)+u+pow(W,m)]));
 for(const w of "abcd"){const z=ev(rewrite(rewrite(w,Tw),base),A);
  ck(z===cv(ev(Bnat[w],B)),"true matching on natural boundary generator "+w);}
 ck(ev("txTyXYX",A)===one,"actual P relation");
 const q=[cv(ev("Srs",B)),cv(ev("SrrsRRRs",B))];
 const rows=cutRows(phase);
 const F=[];
 for(const w of rows){
  let prefix=one,D=[0,1,2].map(()=>Array(9).fill(Z));
  for(const l of w){
   const g=A[l.toLowerCase()], positive=l===l.toLowerCase(),a=positive?prefix:M[prefix][idm[g]], H=adj(a), j="xyt".indexOf(l.toLowerCase());
   for(let i=0;i<3;i++)for(let k=0;k<3;k++)D[i][3*j+k]=add(D[i][3*j+k],positive?H[i][k]:neg(H[i][k]));
   prefix=M[prefix][positive?g:idm[g]];
  }ck(prefix===one,"true actual meridian relator");
  F.push(...D);
 }
 const K=[...diff(x),...diff(y),...diff(t)], R=J.map((_,i)=>adj(idm[x])[i].map((v,k)=>sub(v,adj(y)[i][k])).concat(q.flatMap(z=>diff(idm[z])[i].map(neg))));
 const rf=prod(R,F),fk=prod(F,K);
 const zx=M[x][idm[x]];
 if(!rf.flat().every(is0)||!fk.flat().every(is0))return {a:m,b:n,mode,fail:"R F or F K",rf:rf.map(r=>r.map(v=>v.map(String))),fk:fk.map(r=>r.map(v=>v.map(String))),q, rows};
 const tK=trip.find(rows=>!is0(det(rows.map(i=>K[i]))));ck(tK,"orbit rank");
 const oldRank=trip.find(js=>js[0]>=3&&!is0(det(R.map(row=>js.map(j=>row[j])))));ck(oldRank,"the two direct actual old scar blocks span");
 const tR=trip.find(js=>!is0(det(R.map(row=>js.map(j=>row[j])))));ck(tR,"target rank");
 const comp=all3.filter(i=>!tK.includes(i));
 const matE=all3.map(i=>tR.map(j=>i===j?U:Z)), matU=all3.map(i=>comp.map(j=>i===j?U:Z));
 const D0=det(F.map((row,i)=>comp.map(j=>row[j]).concat(matE[i]))), DK=det(K.map((row,i)=>row.concat(matU[i]))), DR=det(R.map(row=>tR.map(j=>row[j])));
 const f=v=>v.map(String);
 return {a:m,b:n,mode,dets:[f(D0),f(DK),f(DR)],sign:sign(D0)*sign(DK)*sign(DR),tK,tR,oldRank,ql:q,traceX:f(data.H[data.iso[x]][0])};
}
return {compute,cutRows};
})(quaternion);
const fixedPhase={"a":-1,"b":0,"orders":[6,10],"tuple":[[0,1,4,3],[1,4,1,0],[3,2,1,1],[3,2,4,3],[0,1,4,3]]};
const exact=determinants.compute(fixedPhase,0), outerExact=determinants.compute(fixedPhase,1);
const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y), ck=(z,m)=>{if(!z)throw Error(m);};
ck(!exact.fail&&!outerExact.fail,"actual normal and gauge equations exact");
ck(eq(exact.dets,[["-1728","1216"],["8","0"],["0","16"]])&&
   eq(outerExact.dets,[["704","512"],["-8","0"],["-32","16"]]),"exact oriented determinants");
ck(exact.sign===1&&outerExact.sign===1&&eq(exact.traceX,["0","1"])&&
   eq(outerExact.traceX,["1","-1"]),"relative sign and distinct true traces");
return [exact,outerExact];
~~~
