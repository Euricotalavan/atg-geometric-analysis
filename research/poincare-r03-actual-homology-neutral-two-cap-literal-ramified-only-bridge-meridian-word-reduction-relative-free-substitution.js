// Actual old four-mark geometric basis p,a,b,c; signed free letters 1..4.
// D conjugates a,b by ab; E conjugates a,c by ac, fixes c^-1 b c.
// Explicit substitution in free puncture words, then actual old C2*C3 quotient.
const red=w=>{let s=[];for(let x of w){if(s.at(-1)===-x)s.pop();else s.push(x)}return s};
const inv=w=>w.slice().reverse().map(x=>-x);
const mul=(...w)=>red(w.flat()),pow=(w,n)=>mul(...Array(Math.abs(n)).fill(n<0?inv(w):w));
const conj=(t,x)=>mul(t,x,inv(t));
const p=[1],a=[2],b=[3],c=[4],d=mul(a,b),e=mul(a,c);
function D(m){let t=pow(d,m);return [p,conj(t,a),conj(t,b),c]}
function E(m){let t=pow(e,m),cc=conj(t,c);return [p,conj(t,a),conj(cc,mul(inv(c),b,c)),cc]}
function apply(w,M){return mul(...w.map(x=>x>0?M[x-1]:inv(M[-x-1])))}
function comp(w,Ms){return Ms.reduceRight((x,m)=>apply(x,m),w)}
// C2*C3 syllables 1=U, 2=V, 3=V^2.
function qr(w){let s=[];for(let x of w){let y=s.at(-1);if(y!==undefined&&(y===1)===(x===1)){s.pop();if(x!==1){let n=((x-1)+(y-1))%3;if(n)s.push(n+1)}}else s.push(x)}return s}
const qi=w=>w.slice().reverse().map(x=>x===1?1:5-x),A=[3,1],Y=[1,3],Q=[qi(A),A,Y,qi(Y)];
const q=w=>qr(w.flatMap(x=>x>0?Q[x-1]:qi(Q[-x-1])));
// Exact based access cocycle, D and E use the genuine fixed cutoff loops.
function DR(m){let t=pow(d,m);return [[],t,t,[]]}
function ER(m){let t=pow(e,m);return [[],t,mul(conj(t,c),inv(c)),t]}
const seq=[["E",3],["D",1],["E",1],["D",-1],["E",-3],["D",1],["E",-1],["D",-1]];
let M=[p,a,b,c],R=[[],[],[],[]];for(let [k,m] of seq){let mm=k==="D"?D(m):E(m),r=k==="D"?DR(m):ER(m);R=R.map((v,i)=>mul(apply(r[i],M),v));M=mm.map(w=>apply(w,M));}
if(!M.every((w,i)=>JSON.stringify(w)===JSON.stringify(conj(R[i],[i+1]))))throw Error("access-cocycle discrepancy");
// True physical lower meridian images p=A^-1,a=A,b=Y,c=Y^-1.
let rr0=[-1,1,2,-2];let old=w=>red(w.map(x=>Math.sign(x)*rr0[Math.abs(x)-1]));
function act(s,x){let a=Math.abs(x);return a===1?(s===0?1:s===1?0:2):(s===1?2:s===2?1:0)}
function ro(w,s){let x=s,ans=[];for(let a of w){let y=act(x,a),start=a>0?x:y,typ=Math.abs(a);let gen=(typ===1&&start===1)?1:(typ===2&&start===2)?2:0;if(gen)ans.push((a>0?1:-1)*gen);x=y;}return {start:s,end:x,word:red(ans)}}
let P=[old(mul(inv(R[1]),R[0])),old(mul(inv(R[3]),R[2]))];
for(let k of [0,1])for(let s of k===0?[0,1]:[1,2])console.log(JSON.stringify({strand:k+1,...ro(P[k],s)}));