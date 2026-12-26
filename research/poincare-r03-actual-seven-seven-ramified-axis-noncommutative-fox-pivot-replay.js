"use strict";
// Literal certificate for the genuine (p,q)=(21,13) ramified-axis character.
// Integer signed letters 1,2,3,4 mean J,U,V,K at the initial presentation.
// Only free reduction is used in the group ring. All coefficients are BigInt.
const check=(b,msg)=>{if(!b)throw Error(msg);};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const inverse=w=>w.slice().reverse().map(x=>-x);
function multiplyWords(u,v){
  const w=u.slice();
  for(const a of v){if(w.at(-1)===-a)w.pop();else w.push(a);}
  return w;
}
function cyclicReduce(w){
  const a=multiplyWords([],w);
  let i=0;while(i+1<a.length-i&&a[i]===-a[a.length-1-i])i++;
  return a.slice(i,a.length-i);
}
const show=w=>w.map(x=>(x>0?"JUVK":"juvk")[Math.abs(x)-1]).join("")||"1";
const rot=(w,i)=>w.slice(i).concat(w.slice(0,i));
function canon(w){
  const W=cyclicReduce(w);
  let best=W,k=W.join(",");
  for(const V of [W,inverse(W)])for(let i=0;i<V.length;i++){
    const z=rot(V,i),s=z.join(",");
    if(s<k){best=z;k=s;}
  }
  return best;
}
const tidy=R=>R.map(canon).sort((a,b)=>a.length-b.length||a.join(",").localeCompare(b.join(","),"en-US"));
function seed(){
  const perm=[null,[0,2,1],[1,0,2]];
  const mark=[[1,0],[0,3],[2,4]];
  const w=Array.from({length:20},(_,j)=>(j%2?1:2)*(Math.floor((j+1)*13/21)%2?-1:1));
  const r=[1,...w,-2,...inverse(w)];
  const R=[0,1,2].map(s0=>{
    let s=s0, out=[];
    for(const x of r){
      const a=Math.abs(x),d=perm[a][s],y=x>0?mark[s][a-1]:-mark[d][a-1];
      if(y)out.push(y);s=d;
    }
    check(s===s0,"actual lifted relator must close");
    return multiplyWords([],out);
  });
  check(eq(R.map(show),["JukUjkUVjkVjvkVJvKJvuKJuKU","KJvuKUJuKUjukUjkUVjvkVjvKVJv","UVjvkVJvKVJvuKJvuKUJukUjukUVjk"]),"Schubert Schreier seed");
  return tidy(R);
}
const letters=[1,2,3,4,-1,-2,-3,-4];
function redo(R,weight,operation){
  if(operation[0]==="W"){
    const [,a,bits]=operation;
    const other=letters.filter(x=>Math.abs(x)!==Math.abs(a));
    const S=new Set(other.filter((x,i)=>bits&(1<<i)));
    const image=x=>Math.abs(x)===Math.abs(a)?[x]:[...(S.has(-x)?[-a]:[]),x,...(S.has(x)?[a]:[])];
    const t=weight[Math.abs(a)]*Math.sign(a);
    const newWeight=weight.map((v,x)=>x===0||x===Math.abs(a)?v:v+((S.has(-x)?1:0)-(S.has(x)?1:0))*t);
    for(let x=1;x<=4;x++)check(image(x).reduce((a,y)=>a+Math.sign(y)*newWeight[Math.abs(y)],0)===weight[x],"Whitehead character transport");
    return [tidy(R.map(w=>w.flatMap(image))),newWeight];
  }
  const [,i,j,ia,ja,type,expected]=operation;
  check(i!==j,"retain the first actual relator");
  const u=rot(type>0?R[i]:inverse(R[i]),ia),v=rot(R[j],ja);
  let c=0;while(c<u.length&&c<v.length&&u[c]===v[c])c++;
  check(c===expected,"actual shared prefix length");
  const out=R.map((r,k)=>k===j?multiplyWords(inverse(u),v):r);
  return [tidy(out),weight];
}
const common=[["W",1,2],["W",2,11],["W",4,34],
              ["D",1,2,20,21,1,13],["D",1,2,15,2,-1,12],["W",2,16]];
const exactWords={
  "1":[[-1,-3,4,-3,-2,4,1,2,-1,4,-1,-4,2,3,-4],
       [-1,-2,-3,-1,4,-1,-4,-3,-1,4,1,-4,1,3,2,4,2],
       [-1,-2,-3,-2,-1,-4,2,3,2,1,-2,-4,3,-4,-1,-3,4,2,-1,-2,-4,3,1,4,-3,4,2]],
  "-1":[[-1,-1,-3,4,1,-4,-1,-4,3,2,2,4,-2,-3,4,1,4],
        [-1,-1,2,3,3,1,-4,-3,-2,1,1,-4,-1,-4,-2,1,4],
        [-1,-1,2,3,2,-4,-2,3,4,-1,-3,2,4,-2,3,1,-4,-3,2,4,-2,-3,-2,1,4]]
};
function term(P,w,d,c){
  if(c===0n)return;
  const k=w.join(","),old=P.get(k);
  if(old)check(old.d===d,"weight must agree on the same free word");
  const v=(old?.c||0n)+c;
  if(v===0n)P.delete(k);else P.set(k,{w,d,c:v});
}
function add(P,Q,c=1n){for(const t of Q.values())term(P,t.w,t.d,c*t.c);return P;}
const cut=(P,T)=>new Map([...P].filter(([,a])=>a.d<=T));
const value=P=>[...P.values()].reduce((d,a)=>Math.min(d,a.d),Infinity);
const lead=P=>[...P.values()].filter(a=>a.d===value(P));
function single(P){const L=lead(P);check(L.length===1&&(L[0].c===1n||L[0].c===-1n),"least term must be a signed free-word monomial");return L[0];}
function product(P,Q,T){
  const r=new Map;
  for(const a of P.values())for(const b of Q.values())if(a.d+b.d<=T)term(r,multiplyWords(a.w,b.w),a.d+b.d,a.c*b.c);
  return r;
}
// Exact portion of the two-sided geometric-series inverse through degree T.
function inverseThrough(P,T){
  const a=single(P), b=new Map, I=new Map;
  term(b,inverse(a.w),-a.d,a.c);term(I,[],0,1n);
  if(T< -a.d)return new Map;
  const N=T+a.d,C=product(b,P,N);
  check(C.get("")?.c===1n,"normalize pivot by its left leading monomial");
  C.delete("");
  check(value(C)>0,"all correction weights must be positive integers");
  let S=add(new Map,I),Q=I;
  for(let i=1;i<=N;i++){Q=product(Q,C,N);add(S,Q,i%2?-1n:1n);}
  return product(S,b,T);
}
function fox(R,weight,sign){
  return R.map(w=>{
    const row=[new Map,new Map,new Map];
    let v=[],d=0;
    for(const a of w){
      const g=Math.abs(a),k=[1,3,4].indexOf(g),e=sign*weight[g];
      if(a<0){v=multiplyWords(v,[a]);d-=e;}
      if(k>=0)term(row[k],v,d,a>0?1n:-1n);
      if(a>0){v=multiplyWords(v,[a]);d+=e;}
    }
    check(d===0,"actual character must kill every relator");
    return row;
  });
}
// Exact through degree T in each Schur entry for the supplied finite matrix.
function schur(A,i,j,T){
  const a=A[i][j], L=single(a), B=[];
  for(let x=0;x<A.length;x++)if(x!==i){
    const row=[];
    for(let y=0;y<A.length;y++)if(y!==j){
      const c=A[x][j],b=A[i][y],h=cut(A[x][y],T);
      if(c.size&&b.size){
        const ai=inverseThrough(a,T-value(c)-value(b));
        const C=product(product(c,ai,T-value(b)),b,T);
        add(h,C,-1n);
      }
      row.push(h);
    }
    B.push(row);
  }
  return {B,L};
}
const print=a=>({weight:a.d,coefficient:Number(a.c),word:show(a.w)});
function runOne(s){
  let R=seed(),w=[0,0,1,1,0],trace=[];
  const ops=common.concat(s===1?[["W",1,32],["W",4,35]]:[["W",4,62]]);
  for(const a of ops){[R,w]=redo(R,w,a);trace.push([R.map(x=>x.length),w.slice()]);}
  check(eq(R,exactWords[s]),"final marked presentation");
  check(eq(w,[0,0,1,1,0]),"actual ramified character");
  const A=fox(R,w,s),first=s===1?[0,0,-2]:[0,2,0], second=s===1?[1,0,-2]:[0,0,-1];
  const [i,j,T]=first,[k,l,S]=second;
  const a=schur(A,i,j,T),b=schur(a.B,k,l,S);
  const c=single(b.B[0][0]),P=T+1,d=b.L.d;
  // True first Schur entries differ from a.B by errors of weight at least P.
  // Invertible second pivot: the omitted weights cannot change its initial term.
  check(d<=T,"second pivot term not beyond first precision");
  const vc=Math.min(P,value(a.B[1-k][l]));
  const vb=Math.min(P,value(a.B[k][1-l]));
  // Difference of inverses has weight at least P-2d, by A^-1-(A+E)^-1.
  const tail=Math.min(P,P+vc-d,P+vb-d,P+vc+vb-2*d);
  check(c.d<=S&&c.d<tail,"final monomial must precede every uncomputed tail");
  return {sign:s,trace,weight:w,p1:print(a.L),p2:print(b.L),p3:print(c),firstCut:T,secondCut:S,offDiagonalBounds:[vc,vb],tail};
}
function run(){
  const p=runOne(1),m=runOne(-1);
  check(eq([p.p1.weight,p.p2.weight,p.p3.weight,p.tail],[-3,-2,-3,-2]),"positive exact pivot register");
  check(eq([m.p1.weight,m.p2.weight,m.p3.weight,m.tail],[-2,-3,-1,1]),"negative exact pivot register");
  check(eq([p.p1,p.p2,p.p3,m.p1,m.p2,m.p3].map(a=>[a.coefficient,a.word]),
    [[1,"jvKvuK"],[-1,"juv"],[-1,"juvjKjkvj"],[1,"jjvKJkjkVUU"],[1,"jjUVV"],[1,"jjUVUkuVKjvv"]]),"all six exact signed free-word pivots");
  return [p,m];
}
module.exports={run};
