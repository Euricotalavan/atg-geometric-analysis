// R640 exact real-upper-cusp Schreier word / local residue replay.
// c=(ab)^-1. Paths from real reference sheet 0 are proved in the paper.
const a=[1],b=[2],c=[-2,-1];
const inv=w=>[...w].reverse().map(x=>-x);
function reduce(w){let s=[];for(let x of w){if(s.at(-1)===-x)s.pop();else s.push(x)}return s}
const L=[
 [2,2,2],
 [-2,...c,2],
 [-2,1,1,1,2],
 [...c,2,...inv(c)],
 [...c,...c,...c],
 a
].map(reduce);
const N=[
 [...L[0],...inv(L[3])],
 [...L[1],...inv(L[4])],
 [...L[2],...inv(L[5])],
 [...L[0],...L[1],...L[2]]
].map(reduce);
function assert(c,s){if(!c)throw Error(s)}
assert(reduce(L.flat()).length===0,'six peripheral product');
function calc(e){
 const M=3**e,mod=x=>((x%M)+M)%M,A=[1,2,0,1],B=[1,0,-2,1],I=[1,0,0,1];
 function mul(X,Y){return [X[0]*Y[0]+X[1]*Y[2],X[0]*Y[1]+X[1]*Y[3],X[2]*Y[0]+X[3]*Y[2],X[2]*Y[1]+X[3]*Y[3]].map(mod)}
 function inverse(X){return [X[3],-X[1],-X[2],X[0]].map(mod)}
 // The marked local subgroup reduces to upper unipotents up to sign.
 function norm(X){X=X.map(mod);assert(X[0]%3!==0,'nonunit first entry');return X[0]%3===1?X:X.map(x=>mod(-x))}
 function evalWord(w){let x=I;for(let g of w){let y=Math.abs(g)===1?A:B;if(g<0)y=inverse(y);x=mul(x,y)}return norm(x)}
 let ls=L.map(evalWord),ns=N.map(evalWord);
 function key(X){return X.join(',')}
 function group(gens){let arr=[I],seen=new Set([key(I)]);for(let i=0;i<arr.length;i++){for(let g of gens){let z=norm(mul(arr[i],g)),k=key(z);if(!seen.has(k)){seen.add(k);arr.push(z)}}}return {arr,seen}}
 let LG=group(ls),NG=group(ns);
 // For these finite comparisons the four ordinary generators already generate
 // their normal closure in the actual six-generator subgroup.
 for(let g of ls)for(let h of ns)assert(NG.seen.has(key(norm(mul(mul(g,h),inverse(g))))),'normal closure test');
 const q=x=>((x[2]/3-x[1])%3+3)%3; // x normalized sign diag=1 mod3
 let qzero=null;
 if(e>=2){
   assert(LG.arr.every(x=>x[2]%3===0&&x[0]%3===1&&x[3]%3===1),'marked L mod3');
   qzero=LG.arr.filter(x=>q(x)===0).length;
   assert(NG.arr.every(x=>q(x)===0),'ramified kernel mod9 condition');
   assert(qzero===NG.arr.length,'full inverse image of mod9 condition');
 }
 assert(LG.arr.length===3*27**(e-1),'L order');
 assert(NG.arr.length===(e===1?3:27**(e-1)),'N order');
 return {exponent:e,modulus:M,Lgenerators:ls,Ngenerators:ns,Lorder:LG.arr.length,Norder:NG.arr.length,qzero}
}
console.log(JSON.stringify({peripheralWords:L,kernelWords:N,rows:[1,2,3,4].map(calc)}));
