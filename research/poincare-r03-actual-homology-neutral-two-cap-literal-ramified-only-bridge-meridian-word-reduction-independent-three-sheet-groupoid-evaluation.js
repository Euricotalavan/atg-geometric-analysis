// Independent evaluation in the true R-only three-sheet graph groupoid, no expanded puncture words.
// Each groupoid action has endpoint permutation p and 3 freely reduced generator words w.
const id=()=>({p:[0,1,2],w:[[],[],[]]});
function free(w){let q=[];for(let x of w){if(q.length&&q[q.length-1]===-x)q.pop();else q.push(x)}return q}
function times(x,y){return {p:x.p.map(s=>y.p[s]),w:x.p.map((s,i)=>free(x.w[i].concat(y.w[s])))}}
const prod=(...w)=>w.reduce(times,id());
function inv(x){let p=[0,0,0],w=[[],[],[]];for(let i=0;i<3;i++){p[x.p[i]]=i;w[x.p[i]]=x.w[i].slice().reverse().map(v=>-v)}return {p,w}}
function pow(x,k){let q=id();while(k>0){q=times(q,x);k--}while(k<0){q=times(q,inv(x));k++}return q}
const conj=(t,x)=>prod(t,x,inv(t));
// Spanning tree uses positive A 0->1 and positive Y 1->2. Other moving edges are generators.
// Fixed-sheet A at 2 and Y at 0 are deleted by the two actual singleton fillings.
const A={p:[1,0,2],w:[[],[1],[]]},Y={p:[0,2,1],w:[[],[],[2]]};
let M=[inv(A),A,Y,inv(Y)],R=[id(),id(),id(),id()];
const seq=[["E",3],["D",1],["E",1],["D",-1],["E",-3],["D",1],["E",-1],["D",-1]];
for(let [k,m] of seq){
 let [p,a,b,c]=M,t,N,S;
 if(k==="D"){t=pow(times(a,b),m);N=[p,conj(t,a),conj(t,b),c];S=[id(),t,t,id()]}
 else {t=pow(times(a,c),m);let cc=conj(t,c),bp=prod(inv(c),b,c);N=[p,conj(t,a),conj(cc,bp),cc];S=[id(),t,prod(cc,inv(c)),t]}
 R=R.map((r,i)=>times(S[i],r));M=N;
}
const P=[times(inv(R[1]),R[0]),times(inv(R[3]),R[2])];
for(let k of [0,1])for(let s of k===0?[0,1]:[1,2])console.log(JSON.stringify({strand:k+1,start:s,end:P[k].p[s],word:P[k].w[s]}));