// R34 sanity checks of analytic all-m first-layer classification.
// Each fixed m test derives its rotation system from rational crossing coordinates.
function replay(m){
 const C=[[[2,1],[3,1]],[[2*m+1,m],[3*m+1,m]]], spots=[[],[],[],[]],edges=[];
 for(let color=0;color<C.length;color++){
  const xs=[];
  for(let t=0;t<2;t++){
   const [p,q]=C[color][t];
   for(let j=0;j<p;j++)xs.push({t,y:q*(2*j+1)%(2*p),d:2*p});
  }
  const word=xs.map(x=>x.t===0?'a':'B').join('');
  for(let k=0;k<xs.length;k++){
   const a=xs[k],b=xs[(k+1)%xs.length],e=edges.length;
   edges.push({color,w:word.slice(k+1)+word.slice(0,k+1)});
   spots[2*a.t+(a.t?1:0)].push({h:2*e,x:a});
   spots[2*b.t+(b.t?0:1)].push({h:2*e+1,x:b});
  }
 }
 const rho=[];
 spots.forEach((v,i)=>{
  v.sort((a,b)=>(i%2?1:-1)*(a.x.y*b.x.d-b.x.y*a.x.d));
  v.forEach(({h},j)=>rho[h]=v[(j+1)%v.length].h);
 });
 const seen=new Set(),faces=[];
 for(let h=0;h<rho.length;h++)if(!seen.has(h)){
  const f=[];let k=h;
  do{if(seen.has(k))throw Error('bad face permutation');seen.add(k);f.push(k);k=rho[k^1];}while(k!==h);
  faces.push(f);
 }
 const inv=x=>({a:'A',A:'a',b:'B',B:'b'})[x];
 const flip=w=>Array.from(w).reverse().map(inv).join('');
 function red(w){
  const s=[];for(const x of w)if(s.at(-1)===inv(x))s.pop();else s.push(x);
  let i=0,j=s.length;while(i+1<j&&s[i]===inv(s[j-1])){i++;j--;}return s.slice(i,j).join('');
 }
 let plus=0,minus=0;
 for(const f of faces)for(const h of f)if(edges[h>>1].color===0)for(const k of f)if(edges[k>>1].color===1){
  const add=h%2===k%2,x=edges[h>>1].w,y=edges[k>>1].w;
  if(add)plus++;else minus++;
  const want='a'.repeat(add?2*m+3:2*m-1)+'B'.repeat(add?3*m+4:3*m-2);
  const got=red(x+(add?y:flip(y)));
  if(got.length!==want.length||!( (got+got).includes(want)||(flip(got)+flip(got)).includes(want)))throw Error(`m=${m}, bank pair ${h},${k}`);
 }
 if(plus!==2||minus!==12||4-edges.length+faces.length!==2)throw Error(`bad counts m=${m}`);
 return plus+minus;
}
let tapes=0;for(let m=2;m<=250;m++)tapes+=replay(m);
console.log(JSON.stringify({instances:249,unorderedPairChecks:tapes,lastParameter:250,observed:'2 plus and 12 minus unordered bank pairs per instance'}));
