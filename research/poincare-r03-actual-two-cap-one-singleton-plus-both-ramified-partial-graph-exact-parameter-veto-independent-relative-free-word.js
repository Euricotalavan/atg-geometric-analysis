// Independent exact actual puncture free substitution and three-sheet partial graph.
// Finite samples independently check symbolic polynomial; n=2 is the exceptional root and thus explicitly freed.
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
return old(mul(inv(R[1]),R[0]));
}
const act=(s,x)=>Math.abs(x)===1?[1,0,2][s]:[0,2,1][s];
function graph(w,mask){let s=0,ans=[];for(let x of w){let t=act(s,x),u=x>0?s:t;let k=Math.abs(x)===1?(u===1?1:u===2&&mask===1?3:0):(u===2?2:u===0&&mask===2?3:0);if(k)ans.push(Math.sign(x)*k);s=t}
if(s!==0)throw Error("not closed");return red(ans);}
function mag(w){let A=new Map([["",1n]]);for(const x of w){let B=new Map(A),t=""+(Math.abs(x)-1);
for(const[s,v]of A){let j=s;for(let h=1;h+s.length<=3;h++){j+=t;if(x>0&&h>1)break;let d=x<0&&h%2?-v:v;B.set(j,(B.get(j)||0n)+d)}}A=B}return A;}
for(const n of[-3,-2,-1,0,1,2,3]){let p=transport(n);for(let mask of[1,2]){
let w=graph(p,mask),a=mag(w),h=BigInt(n*(2-n));
let expected=new Map([["",1n],["022",h],["122",-h],["202",-2n*h],["212",2n*h],["220",h],["221",-h]]);
for(let k of new Set([...a.keys(),...expected.keys()]))if((a.get(k)||0n)!==(expected.get(k)||0n))throw Error("symbolic check failed");
if(n===2&&w.length===0)throw Error("exceptional exact free word trivial");
console.log(JSON.stringify({n,mask,start:0,end:0,freeLength:w.length,coefficient022:Number(a.get("022")||0n),...(n===2?{word:w}:{})}));
}}