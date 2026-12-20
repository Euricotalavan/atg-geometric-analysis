// R36: exact one-crossing word superset for m=2.
// It makes no claim that every rooted word below is realised by an embedded band.
const S="aaBBB",T="aaaaaBBBBBBB",rev=w=>[...w].reverse().map(x=>({a:"A",A:"a",b:"B",B:"b"})[x]).join("");
const rot=(w,i)=>w.slice(i)+w.slice(0,i), orbit=w=>Array.from(w,(_,i)=>rot(w,i)).concat(Array.from(w,(_,i)=>rot(rev(w),i))).sort()[0];
function red(w){const s=[];for(const x of w)if(rev(x)===s.at(-1))s.pop();else s.push(x);while(s.length>1&&rev(s[0])===s.at(-1)){s.shift();s.pop()}return s.join("");}
const hist=new Map(),length7=new Set(),target=orbit("aBaBaBB"),bad=orbit("aaaBBBB");let tested=0;
for(let i=0;i<S.length;i++)for(let j=0;j<T.length;j++)for(const t of "aABb"){
 const w=red(rot(S,i)+t+rev(rot(T,j))+rev(t));
 tested++;hist.set(w.length,1+(hist.get(w.length)??0));
 if(w.length===7)length7.add(orbit(w));
 if(w.length<7||orbit(w)===target)throw Error("unexpected primitive candidate");
}
const expect=[[7,28],[11,30],[13,32],[15,24],[17,64],[19,62]];
if(tested!==240||length7.size!==1||!length7.has(bad)||expect.some(([l,n])=>hist.get(l)!==n)||hist.size!==expect.length)throw Error("unexpected census");
console.log(JSON.stringify({minusSlots:tested,cyclicLengths:expect,onlyLengthSeven:bad,primitiveWord:target}));
