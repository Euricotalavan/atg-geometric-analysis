// The real northern fan uses positive one-based labels 1,...,8 for u_0,...,u_7.
function reduce(w){const a=[];for(const x of w){if(a.at(-1)===-x)a.pop();else a.push(x)}return a}
function inverse(w){return w.slice().reverse().map(x=>-x)}
function half(w,i,s){
 const a=i+1,b=(i+1)%8+1,p=s>0?[a,b,-a]:[b],q=s>0?[a]:[-b,a,b];
 return reduce(w.flatMap(x=>Math.abs(x)===a?(x>0?p:inverse(p)):Math.abs(x)===b?(x>0?q:inverse(q)):[x]));
}
function pair(w,s){const i=Math.abs(s)-1;return half(half(w,i,Math.sign(s)),i+4,-Math.sign(s))}
const turns=[1,1,-2,1,4,-3];
const bases=[[[4,3],[5,3]],[[8,7],[1,7]]];
const g=[
 [0,0,0,0,0,0],[-1,0,0,0,0,0],[-1,-1,0,0,0,0],[-1,-1,-1,0,0,0],
 [-1,-1,-1,-1,0,0],[-1,-1,-1,-1,-1,0],[-1,-1,-1,-1,-1,-1],[0,-1,0,-1,0,-1]
];
function hom(w){
 if(w.length%2)throw Error("not an actual even word");
 const r=[0,0,0,0,0,0];
 for(let i=0;i<w.length;i++)for(let k=0;k<6;k++)r[k]+=(i%2?-1:1)*g[Math.abs(w[i])-1][k];
 return r;
}
const pairing=(a,b)=>a.reduce((s,x,i)=>s+(i===5?0:x*b[i+1]-a[i+1]*b[i]),0);
const bpart=a=>a.map((x,i)=>i%2?x:0);
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function run(){
 for(let i=0;i<6;i++)if(!equal(hom([i+1,i+2]),Array.from({length:6},(_,k)=>k===i?1:0)))throw Error("old chain basis");
 if(!equal(hom([1,2,3,4,5,6,7,8]),[0,0,0,0,0,0]))throw Error("true sphere relator");
 const rows=bases.map(ws=>{
   const words=ws.map(w=>turns.reduce(pair,w)),vectors=words.map(hom);
   const intersection=pairing(...vectors),V=vectors.map(a=>vectors.map(b=>pairing(bpart(a),b)));
   const determinant=V[0][0]*V[1][1]-V[0][1]*V[1][0];
   if(intersection!==1||V[0][1]-V[1][0]!==1)throw Error("true page symplectic pair");
   return {words,vectors,intersection,V,determinant};
 });
 if(!equal(rows.map(r=>[r.V,r.determinant]),[[[[-3,-10],[-11,54]],-272],[[[3,-4],[-5,-84]],-272]]))throw Error("real Seifert matrix replay");
 return {turns,bases,rows};
}
module.exports={run};
