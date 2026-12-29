// A: vertex traversal canonical packed mate, sign and common orientation reversal.
const abc="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkl";
function canonical(pack){
  let m=Array.from(pack,x=>abc.indexOf(x)),best=null;
  for(let v0=0;v0<8;v0++)for(let a0=0;a0<3;a0++)for(let eps of [1,-1]){
    let old=new Int8Array(8).fill(-1),offset=new Int8Array(8).fill(-1),order=[v0];old[v0]=0;offset[v0]=a0;
    let out=[];
    for(let v=0;v<order.length;v++)for(let k=0;k<3;k++)for(let s=0;s<2;s++){
      let nv=order[v],x=6*nv+2*((offset[nv]+eps*k+3)%3)+s,y=m[x],w=y/6|0,b=y%6>>1;
      if(old[w]<0){old[w]=order.length;offset[w]=b;order.push(w)}
      let z=6*old[w]+2*((eps*(b-offset[w])+3)%3)+s;
      out.push(abc[z]);
    }
    if(order.length!==8)return null;if(out.length!==48)throw Error("output");
    let z=out.join('');if(best===null||z<best)best=z;
  }
  return best;
}
return canonical;