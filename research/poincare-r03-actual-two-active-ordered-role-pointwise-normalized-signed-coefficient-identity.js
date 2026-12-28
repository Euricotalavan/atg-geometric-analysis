// R662 verify every actual distinct-role point coefficient normalized by the B column sign.
const s=(a,b)=>(a+1)%3===b?1:-1;
const pair=[],cross=[];for(let a=0;a<4;a++)for(let b=a;b<4;b++){pair.push(a+":"+b);if(a!==b)cross.push(a+":"+b);}
function run(gauge){
 const types=new Map;
 for(let i=0;i<4;i++)for(let mask=0;mask<8;mask++){
  let U=[[0,1],[0,2],[1,2]];
  if(gauge){if(mask&1)[U[1],U[2]]=[U[2],U[1]];for(let j=1;j<3;j++)if(mask>>j&1)U[j].reverse();}
  else for(let j=0;j<3;j++)if(mask>>j&1)U[j].reverse();
  let B=[0,0],V=[[],[],[]],n=Array(10).fill(0),z=Array(6).fill(0),points=Array.from({length:6},()=>[]);
  for(let j=0;j<3;j++){const [a,b]=U[j],c=+(j>=3-i);B[c]+=s(a,b);const h=3-a-b,e=(c?1:-1)*s(a,b);V[a].push([2*c,h,e]);V[b].push([2*c+1,h,e]);}
  let norm=B.find(x=>x)<0?-1:1;B=B.map(x=>x*norm);
  for(let [a,b] of V){if(a[0]>b[0])[a,b]=[b,a];let key=a[0]+":"+b[0];n[pair.indexOf(key)]++;if(a[0]!==b[0]){let j=cross.indexOf(key),x=norm*s(a[1],b[1])*a[2]*b[2];points[j].push(x);z[j]+=x;}}
  for(let j=0;j<6;j++)if(points[j].length&&points[j].some(x=>x*points[j].length!==z[j]))throw Error("unequal point coefficients");
  let t={i,n,B,z,point:points.map(a=>a.length?a[0]:0)};
  let k=[i,...n].join(",");if(types.has(k)&&JSON.stringify(types.get(k))!==JSON.stringify(t))throw Error("point-type depends on arrow order");
  types.set(k,t);
 }
 return [...types.values()].sort((a,b)=>[a.i,...a.n].join(",").localeCompare([b.i,...b.n].join(",")));
}
const A=run(0),B=run(1);if(JSON.stringify(A)!==JSON.stringify(B))throw Error("gauge dependence");
console.log(JSON.stringify({pair,cross,types:A}));
