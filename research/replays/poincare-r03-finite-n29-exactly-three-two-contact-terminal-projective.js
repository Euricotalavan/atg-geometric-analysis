const rep206=[{"w":["YZYxxYxyz","XYxyZZyZZZ","XXyzxzzzYZ"],"bw":["xZxZYzyx","XZyyxzXXY","XZYzYYzYYzxz"],"M":[3,-2,0,0,1,-5,-1,0,3],"J":[[6,39,8,57,37,46,22,12],[17,53,30,24,14,42,3,9,19],[1,55,35,48,27,33,50,25,31,52,16,44]]},{"w":["YZYzyxYxx","XZZZyZZyxY","XXZYzzzxzy"],"bw":["xyzYZxZx","XzxyyZXYX","XzxzYYzYYzYZ"],"M":[3,-2,0,0,1,-5,-1,0,3],"J":[[10,34,52,37,39,14,57,16],[17,56,8,32,26,43,3,35,11],[1,54,6,46,23,29,48,21,27,50,19,41]]}];
const witness206=[[[0,1,6,1],[1,1,5,6],[3,6,1,0]],[[3,6,1,0],[3,3,2,0],[0,2,3,0]],[[1,6,1,0],[1,1,5,6],[0,1,6,3]],[[0,1,6,3],[0,3,2,4],[0,2,3,0]]];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const p=7,mod=x=>(x%p+p)%p,I=[1,0,0,1];
const key=([a,b,c,d])=>((a*p+b)*p+c)*p+d;
const can=A=>{const B=A.map(x=>mod(-x));return key(A)<key(B)?A:B;};
const mul=([a,b,c,d],[e,f,g,h])=>can([mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)]);
const iv=([a,b,c,d])=>can([d,mod(-b),mod(-c),a]);
const Id=key(can(I));
function verify206(rows){
 if(!eq(rows,rep206))throw Error("same actual two complete old rotations/words");
 for(const [i,r] of rows.entries())for(const [j,S] of ["w","bw"].entries()){
  const A=witness206[2*i+j];
  if(A.length!==3||!A.every(([a,b,c,d])=>[a,b,c,d].every(x=>Number.isInteger(x)&&x>=0&&x<p)&&mod(a*d-b*c)===1))throw Error("exact determinant-one original matrices");
  for(const R of r[S]){
   let a=can(I);
   for(const x of R){
    const v="xyz".indexOf(x.toLowerCase());if(v<0)throw Error("unknown actual meridian");
    a=mul(a,x===x.toLowerCase()?A[v]:iv(A[v]));
   }
   if(key(a)!==Id)throw Error("genuine original projected relator "+R);
  }
  const K=new Set([Id]),Q=[can(I)];
  for(let u=0;u<Q.length;u++)for(const x of A){
   const y=mul(Q[u],x),k=key(y);if(!K.has(k)){K.add(k);Q.push(y);}
  }
  if(K.size!==168)throw Error("actual original projective image does not have full group order");
 }
 return {settings:2,presentations:4,order:168};
}

module.exports={verify206};
