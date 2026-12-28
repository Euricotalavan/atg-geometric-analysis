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
function cv(w){let cc=[-3,-2,-1];return mul(...w.map(x=>Math.abs(x)===4?(x>0?cc:inv(cc)):[x]))}
// True sphere minus R punctures graph: p:0->1,b:1->2 tree; kill singleton p2,a2,b0,c0 (last kills a1).
const perm=(s,a)=>Math.abs(a)<=2?(s===0?1:s===1?0:2):(s===1?2:s===2?1:0);
function ev(w,s){let p=s,word=[];for(let x of cv(w)){let t=perm(p,x),start=x>0?p:t,g=Math.abs(x)===1&&start===1?1:Math.abs(x)===2&&start===0?2:Math.abs(x)===3&&start===2?3:0;if(g)word.push(x>0?g:-g);p=t;}return {end:p,word:red(word)}}
const c0=apply(e,D(1));for(let s=0;s<3;s++)console.log(JSON.stringify({sheet:s,e:ev(pow(e,3),s),C:ev(c0,s)}));