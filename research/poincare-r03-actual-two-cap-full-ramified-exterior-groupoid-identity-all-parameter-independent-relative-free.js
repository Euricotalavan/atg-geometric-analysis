// Independent full free puncture substitution and actual R-only three-sheet graph.
// Finite sample verification of the separately proved all-parameter formal identity; no extrapolation.
const red=w=>{let s=[];for(let x of w){if(s.at(-1)===-x)s.pop();else s.push(x)}return s};
const inv=w=>w.slice().reverse().map(x=>-x);
const mul=(...w)=>red(w.flat()),pow=(w,n)=>mul(...Array(Math.abs(n)).fill(n<0?inv(w):w));
const conj=(t,x)=>mul(t,x,inv(t));
const p=[1],a=[2],b=[3],c=[4],d=mul(a,b),e=mul(a,c),identity=[p,a,b,c];
function substitutions(k,m){let t=pow(k==="D"?d:e,m);if(k==="D")return{M:[p,conj(t,a),conj(t,b),c],R:[[],t,t,[]]};
let cc=conj(t,c);return{M:[p,conj(t,a),conj(cc,mul(inv(c),b,c)),cc],R:[[],t,mul(cc,inv(c)),t]}}
const apply=(w,M)=>mul(...w.map(x=>x>0?M[x-1]:inv(M[-x-1])));
function transport(n){
const seq=[["E",3*n],["D",1],["E",1],["D",-1],["E",-3*n],["D",1],["E",-1],["D",-1]];
let M=identity,R=[[],[],[],[]];
for(let [k,m] of seq){let q=substitutions(k,m);R=R.map((v,i)=>mul(apply(q.R[i],M),v));M=q.M.map(w=>apply(w,M));
if(!M.every((w,i)=>JSON.stringify(w)===JSON.stringify(conj(R[i],identity[i]))))throw Error("access mismatch");}
const old=w=>red(w.map(x=>Math.sign(x)*[-1,1,2,-2][Math.abs(x)-1]));
return {M:M.map(old),R:R.map(old)};
}
const act=(s,x)=>Math.abs(x)===1?[1,0,2][s]:[0,2,1][s];
function graph(w,s){let st=s,ans=[];for(let x of w){let t=act(s,x),u=x>0?s:t;let k=Math.abs(x)===1?(u===1?1:0):(u===2?2:0);if(k)ans.push(Math.sign(x)*k);s=t}return{start:st,end:s,word:red(ans)}}
let base=[[-1],[1],[2],[-2]].map(w=>[0,1,2].map(s=>graph(w,s)));
for(let n of [-5,-3,-2,-1,0,1,2,3,5]){let {M,R}=transport(n);let a=R.map(w=>[0,1,2].map(s=>graph(w,s))),b=M.map(w=>[0,1,2].map(s=>graph(w,s)));
if(a.some(v=>v.some(o=>o.end!==o.start||o.word.length))||JSON.stringify(b)!==JSON.stringify(base))throw Error("actual full groupoid not identity");
console.log(JSON.stringify({n,access:a,allPuncturesInitial:true}));}