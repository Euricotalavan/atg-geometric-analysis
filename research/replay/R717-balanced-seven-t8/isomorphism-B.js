// B: independently propagate actual ray-coordinate isomorphism to one supplied canonical representative, checking each relation.
const A="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkl",decode=p=>Array.from(p,x=>A.indexOf(x)),
 R=(x,s)=>6*(x/6|0)+2*(((x%6>>1)+s+3)%3)+(x&1);
function countMaps(pack,target){
 const M=decode(pack),N=decode(target);
 let count=0;
 for(let y=0;y<48;y+=2)for(let dir of [1,-1]){
  let f=new Int8Array(48).fill(-1),g=new Int8Array(48).fill(-1),stack=[[0,y]],ok=true,ct=0;
  while(stack.length&&ok){let [a,b]=stack.pop();if(f[a]>=0){if(f[a]!==b)ok=false;continue}if(g[b]>=0||((a^b)&1)){ok=false;break}f[a]=b;g[b]=a;ct++;
    stack.push([M[a],N[b]],[a^1,b^1],[R(a,1),R(b,dir)]);
  }
  if(ok&&ct===48)count++;
 }
 return count;
}
return countMaps;