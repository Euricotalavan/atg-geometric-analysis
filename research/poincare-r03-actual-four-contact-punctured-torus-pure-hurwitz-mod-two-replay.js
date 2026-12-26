// Exact finite Hurwitz and matrix replay for the actual four-contact torus note.
const T=[[1,0,2],[0,2,1],[2,1,0]];
const compose=(a,b)=>a.map(i=>b[i]);
const permProduct=word=>word.reduce((p,j)=>compose(p,T[j]),[0,1,2]).join("");
function step(word,i){
 const out=word.slice(), a=word[i],b=word[i+1];
 const c=compose(compose(T[b],T[a]),T[b]).join("");
 out[i]=b;out[i+1]=T.findIndex(t=>t.join("")===c);return out;
}
const pow=(word,i,k)=>{let w=word.slice();for(let j=0;j<k;j++)w=step(w,i);return w};
function orbit(start){
 const todo=[start],keys=new Set([start.join("")]);
 for(let i=0;i<todo.length;i++)for(let j=0;j<3;j++){
   const w=pow(todo[i],j,4),key=w.join("");
   if(!keys.has(key)){keys.add(key);todo.push(w);}
 }
 return [...keys].sort();
}
const M=(a,b)=>[
  (a[0]*b[0]+a[1]*b[2])%2,(a[0]*b[1]+a[1]*b[3])%2,
  (a[2]*b[0]+a[3]*b[2])%2,(a[2]*b[1]+a[3]*b[3])%2,
];
const mult=(a,b,k)=>{let c=a;for(let i=0;i<k;i++)c=M(c,b);return c};
const I=[1,0,0,1], A=[1,1,0,1], B=[1,0,1,1];
const p4=[0,1,2,3];
const trans=(w,i)=>{let z=w.slice();[z[i],z[i+1]]=[z[i+1],z[i]];return z};
function run(){
  const all=[];
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){
    let w=[a,b,c,d];if(permProduct(w)==="120")all.push(w.join(""));
    for(let i=0;i<3;i++)if(pow(w,i,4).join("")!==step(w,i).join(""))throw Error("purity colour replay");
  }
  const roster=orbit([0,0,0,2]);
  if(roster.length!==27||JSON.stringify(roster)!==JSON.stringify(all.sort()))throw Error("tuple orbit");
  const pure=[1,2,2,2,1,2,2,2,1,2,2,2].reduce(trans,p4);
  if(pure.join("")!==p4.join(""))throw Error("not pure");
  const u=mult(I,B,3), v=M(M(A,u),A);
  if(u.join("")===I.join("")||v.join("")===u.join(""))throw Error("distinct transvections required");
  const matrices=[I],seen=new Set([I.join("")]);
  for(let i=0;i<matrices.length;i++)for(const s of [u,v]){const c=M(matrices[i],s),k=c.join("");if(!seen.has(k)){seen.add(k);matrices.push(c);}}
  if(seen.size!==6)throw Error("not onto SL2(F2)");
  return {count:roster.length,roster,purePermutation:pure,first:u,second:v,modTwoGroup:[...seen].sort(),pass:true};
}
module.exports={run};