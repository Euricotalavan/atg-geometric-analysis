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
const Phi=[E(3),D(1),E(1),D(-1),E(-3),D(1),E(-1),D(-1)];
const tests=[["pa",mul(p,a)],["bc",mul(b,c)],["outer",mul(p,a,b,c)]];
for(let [label,w] of tests){let before=q(w),after=q(comp(w,Phi));console.log(JSON.stringify({label,before:before.join(""),length:after.length,after:after.join("")}));}