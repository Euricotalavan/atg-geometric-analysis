# Exact replay of the four residual marked theta orbits

Load the verified JSON output from the [919-prefix bulk verifier](poincare-r03-twelve-hit-theta-bulk-third-and-final-slope-rational-verifier.md) and the verified JSON output from the [additional 85 verifier](poincare-r03-twelve-hit-theta-reference-free-eighty-five-exact-verifier.md). The program takes the former and latter JSON files in that order, or use `verifyFour(bulk,new85)`. It computes actual determinant-one Eisenstein congruence deck maps for every needed column alignment, exact signed cusp maps, and explicit maps from each newly eliminated prefix to a previously excluded one. It emits real action witnesses and all residual marked representatives and transport words. All divisions used for cusp-basis assertions are exact integer divisibility tests; the outputs are not approximate hyperbolic calculations.

```javascript
function trueActions(){

const O=[0,0],I=[1,0],w=[0,1],P=[2,1],J=[4,2],w2=[-1,-1],a=([x,y],[z,t])=>[x+z,y+t],m=([x,y],[z,t])=>[x*z-y*t,x*t+y*z-y*t],neg=x=>x.map(y=>-y),s=(x,y)=>a(x,neg(y)),c=([x,y])=>[x-y,-y],n=([x,y])=>x*x+y*y-x*y,v=(x,y)=>{const z=m(x,c(y)),d=n(y);return z.map(t=>t/d);},bad=x=>x.some(z=>!Number.isSafeInteger(z)),eq=(x,y)=>x.every((a,i)=>a===y[i]),z=x=>eq(x,O);
const A=(Q,W)=>Q.map(r=>[0,1].map(i=>a(m(r[0],W[0][i]),m(r[1],W[1][i])))),det=Q=>s(m(Q[0][0],Q[1][1]),m(Q[0][1],Q[1][0])),adj=Q=>[[Q[1][1],neg(Q[0][1])],[neg(Q[1][0]),Q[0][0]]];
const names=["U","V","W","Wp"],PP={U:[[I,O],[O,I]],V:[[O,neg(I)],[I,O]],W:[[I,O],[[2,0],I]],Wp:[[I,O],[P,I]]},BB={U:[I,w],V:[neg(J),m(w,J)],W:[[-1,-2],[1,-1]],Wp:[[2,0],[0,-2]]};
function big(k){return Array.from({length:k*2+1},(_,i)=>i-k).flatMap(x=>Array.from({length:k*2+1},(_,i)=>[x,i-k]));}
const size=big(12),sm=big(5),mod=x=>!bad(v(x,J));const isG=Q=>mod(Q[1][0])&&[I,neg(I)].some(x=>mod(s(Q[0][0],x))&&mod(s(Q[1][1],x)));
const TT=d=>[[I,d],[O,I]],Y=[[O,neg(I)],[J,O]],W2=[[[2,0],w2],[J,[0,-2]]],WP=[[P,w2],[J,m(P,w2)]],WW=[[w,O],[O,I]],K=[[I,O],[O,I]];
function compCol(X,C){for(const b of sm)for(const d of sm)if(eq(s(m(X,d),m(C,b)),I))return [[X,b],[C,d]];return null;}
function action(M,conj){
 const out={};for(const x of names){const p=A(M,conj?PP[x].map(a=>a.map(c)):PP[x]),L=[p[0][0],p[1][0]],d=det(M);let got=null;
 for(const k of size.filter(x=>!z(x)&&n(x)<=n(L[0])+n(L[1])).sort((x,y)=>n(y)-n(x))){
 let [A0,C0]=L.map(x=>v(x,k));if(bad([A0[0],A0[1],C0[0],C0[1]]))continue;
 const V=compCol(A0,C0);if(!V)continue;
 let xs=null;
 for(const p of names){for(const t of big(4)){let g=A(A(V,TT(t)),adj(PP[p]));if(isG(g)){
 const N=m(m(k,k),c(d)),den=n(d);
 const image=BB[x].map(z=>m(N,conj?c(z):z)),[e,f]=BB[p];
 const D=den*(e[0]*f[1]-e[1]*f[0]),B=image.map(([u,v])=>[(u*f[1]-v*f[0])/D,(v*e[0]-u*e[1])/D]);if(B.some(bad))throw [x,p,B,N,den];
 xs={p,B,g,k,scale:[N,den]};break;}
 }if(xs)break;}
 if(xs){got=xs;break;}
 }
 if(!got)throw [x,L];out[x]=got;}
 if(new Set(Object.values(out).map(v=>v.p)).size!==4)throw out;return out;
}


return [W2,WP,Y,WW,K].map((M,i)=>action(M,i===4));
}

function verifyFour(bulk,new85){
const A=trueActions(),F=bulk.stage,B=bulk.ans.concat(new85.cert.map(x=>({i:x.i,port:x.p,s:x.s})));
const P=["U","V","W","Wp"],k=s=>JSON.stringify(P.map(p=>s[p]??null)),mark=x=>Object.fromEntries([["U",F[x.i].nm===3?[1,2]:[3,1]],[F[x.i].port,F[x.i].slope],[x.port,x.s]]);
const n=([m,b])=>b<0||b===0&&m<0?[-m,-b]:[m,b],nrm=(k,[m,n])=>m*m+n*n+(k==="U"?-1:1)*m*n;
for(const a of A)for (const g of P){
const w=a[g],Q=w.B;if(Math.abs(Q[0][0]*Q[1][1]-Q[0][1]*Q[1][0])!==1)throw "nonintegral primitive slope action";
for(const x of [[1,0],[0,1],[1,1]])if(nrm(g,x)!==nrm(w.p,Q[0].map((a,j)=>a*x[0]+Q[1][j]*x[1])))throw "actual norm";
}
const id=x=>JSON.stringify([x.i,x.port,x.s]),known=new Set(B.map(id)),good=new Map(B.map(x=>[k(mark(x)),x]));
if(F.length!==33||B.length!==1004||known.size!==1004)throw "input counts";
function orb(s){const S=[[s,[]]],seen=new Set([k(s)]);for(const [q,h] of S)for(let i=0;i<A.length;i++){
 const a=A[i],r=Object.fromEntries(Object.entries(q).map(([p,x])=>{const v=a[p];return [v.p,n(v.B[0].map((y,j)=>y*x[0]+v.B[1][j]*x[1]))];}));
 if(!seen.has(k(r))){seen.add(k(r));S.push([r,h.concat(i)]);}
}return S;}
let byOrder=[],byIsom=[],left=[];
for(let i=0;i<F.length;i++)for(const [p,L] of Object.entries(F[i].R))for(const [s] of L){
 const x={i,port:p,s};if(known.has(id(x)))continue;
 const S=mark(x),key=k(S);
 if(good.has(key)){byOrder.push({x,y:good.get(key)});continue;}
 const O=orb(S),y=O.find(([z])=>good.has(k(z)));if(y){byIsom.push({x,y:good.get(k(y[0])),word:y[1]});continue;}left.push(x);
}
if(byOrder.length!==15||byIsom.length!==84||left.length!==20)throw ["remaining counts",byOrder.length,byIsom.length,left.length];
const groups=[];while(left.length){const rep=left[0],O=orb(mark(rep));const S=new Map(O.map(([x,p])=>[k(x),p]));
const p=left.filter(x=>S.has(k(mark(x))));left=left.filter(x=>!S.has(k(mark(x))));groups.push({rep,order:O.length,l:p.map(x=>({...x,word:S.get(k(mark(x)))}))});}
const tt=groups.map(x=>x.l.length);
if(tt.join()!=="6,6,5,3"||groups.some(x=>x.order!==24))throw ["actual four orbit counts",tt];
return {acts:A,byOrder,byIsom,groups};
}
if(typeof require==="function"&&require.main===module){
 const fs=require("fs");
 const A=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),B=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));
 console.log(JSON.stringify(verifyFour(A,B)));console.log("15 identical + 84 isometric exclusions, 20 labeled rows in four real marked orbits.");
}

```
