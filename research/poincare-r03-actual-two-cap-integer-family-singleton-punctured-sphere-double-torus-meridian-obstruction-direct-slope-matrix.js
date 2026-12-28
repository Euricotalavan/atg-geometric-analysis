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
// Restore actual ramified endpoint holes on the upper sphere, retaining singleton P,A,B.
function cv(w){let cc=[-3,-2,-1];return mul(...w.map(x=>Math.abs(x)===4?(x>0?cc:inv(cc)):[x]))}
const perm=(s,a)=>Math.abs(a)<=2?(s===0?1:s===1?0:2):(s===1?2:s===2?1:0);const table=[null,[[],[],[1]],[[-2,-1],[1,2],[2]],[[3],[],[]]];
function ev(w,s){let p=s,word=[];for(let x of cv(w)){let t=perm(p,x),start=x>0?p:t,g=table[Math.abs(x)][start];word=mul(word,x>0?g:inv(g));p=t;}if(p!==s)throw Error("not closed");return word}
function slope(w){let z=[0,0],s=0;for(let a of w){if(Math.abs(a)>1)z[Math.abs(a)-2]+=s?-1:1;s^=1;}if(s)throw Error("odd");return z}
const c0=apply(e,D(1));let E0=ev(pow(e,3),0),C0=ev(c0,0),M0=ev(mul(p,a),2);for(let [label,w] of [["e",E0],["C",C0],["meridian",M0]])console.log(JSON.stringify({label,word:w,slope:slope(w)}));
const v=slope(E0).map(BigInt),z=slope(C0).map(BigInt);function M(v,k){let [p,q]=v;return [[1n+k*p*q,-k*p*p],[k*q*q,1n-k*p*q]]}function mp(a,b){return a.map(r=>[0,1].map(j=>r[0]*b[0][j]+r[1]*b[1][j]))}function B(s,n){return [M(v,2n*s*n),M(z,6n*s),M(v,-2n*s*n),M(z,-6n*s)].reduce(mp)[1][0]}
for(let s of [1n,-1n]){let a=B(s,1n),b=B(s,-1n),c=B(s,0n);let l=(a-b)/2n,q=(a+b-2n*c)/2n;console.log(JSON.stringify({sign:Number(s),quadratic:Number(q),linear:Number(l),constant:Number(c)}))}