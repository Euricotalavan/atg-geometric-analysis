// Exact fixed diagram replay. The geometric justification is in the R29 note.
const slopes=[[[2,1],[3,1]],[[5,2],[7,2]]],vs=Array.from({length:4},()=>[]),E=[];
for(let color=0;color<2;color++){
 const xs=[];
 for(let t=0;t<2;t++){
  const [m,k]=slopes[color][t];
  for(let j=0;j<m;j++)xs.push({t,y:k*(2*j+1)%(2*m),den:2*m});
 }
 const word=xs.map(x=>x.t===0?'a':'B');
 for(let j=0;j<xs.length;j++){
  const a=xs[j],b=xs[(j+1)%xs.length],e=E.length;
  E.push({color,w:word.slice(j+1).concat(word.slice(0,j+1))});
  vs[2*a.t+(a.t?1:0)].push({h:2*e,x:a});
  vs[2*b.t+(b.t?0:1)].push({h:2*e+1,x:b});
 }
}
const rot=[];
for(let v=0;v<4;v++){
 vs[v].sort((a,b)=>(v%2?1:-1)*(a.x.y*b.x.den-b.x.y*a.x.den));
 vs[v].forEach((x,i)=>rot[x.h]=vs[v][(i+1)%vs[v].length].h);
}
const faces=[],seen=new Set();
for(let h=0;h<rot.length;h++){
 if(seen.has(h))continue;
 const f=[];let k=h;
 do{if(seen.has(k))throw Error('incorrect permutation');f.push(k);seen.add(k);k=rot[k^1];}while(k!==h);
 faces.push(f);
}
const inv=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase();
const rev=w=>w.slice().reverse().map(inv);
function reduce(xs){const s=[];for(const x of xs){if(s.at(-1)===inv(x))s.pop();else s.push(x);}while(s.length>1&&s[0]===inv(s.at(-1))){s.pop();s.shift();}return s;}
function cyclicEq(a,b){return a.length===b.length&&a.some((_,i)=>a.every((x,j)=>x===b[(j+i)%b.length]));}
const hits=[];
faces.forEach((face,f)=>{for(const h of face)for(const k of face){
 const x=E[h>>1],y=E[k>>1];if(x.color!==0||y.color!==1)continue;
 const plus=h%2===k%2; const w=reduce([...x.w,...(plus?y.w:rev(y.w))]);
 const expected=Array.from(plus?'aaaaaaaBBBBBBBBBB':'aaaBBBB');
 if(!cyclicEq(w,expected)&&!cyclicEq(rev(w),expected))throw Error('wrong bank phase');
 hits.push({f,h,k,sign:plus?'+':'-',word:w.join('')});
}});
const plus=hits.filter(x=>x.sign==='+').map(x=>[x.h,x.k]);
if(E.length!==17||seen.size!==34||faces.length!==15||hits.length!==14||JSON.stringify(plus)!=='[[3,33],[8,18]]')throw Error('wrong count');
console.log(JSON.stringify({vertices:4,edges:E.length,faces,hits}));
