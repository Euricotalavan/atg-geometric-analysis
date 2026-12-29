// Independent direct compositions, XOR class parity, column-elimination rank, triangular pair.
// Return complete ordered group tuples and per-first-group right rank mask and canonical pivot witnesses.
const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const comp={};
for(const j of [3,4,5]){
 comp[j]=[];
 for(let x=0;x<=j;x++)for(let y=0;y<=j-x;y++)for(let z=0;z<=j-x-y;z++){
  let a=[x,y,z,j-x-y-z],m=a.reduce((p,v,i)=>p|((v&1)<<i),0);
  comp[j].push({a,m});
 }
}
function group(js){
 let out=[];
 function rec(i,m,a){
  if(i===js.length){if(!m)out.push(a.slice());return;}
  for(let c of comp[js[i]]){a.push(c);rec(i+1,m^c.m,a);a.pop();}
 }
 rec(0,0,[]);return out;
}
function rank(q){
 let bas=[0,0,0,0],r=0;
 for(let c of q){
  let x=c.m;
  for(let k=3;k>=0;k--)if((x>>k)&1){if(bas[k])x^=bas[k];else{bas[k]=x;r++;break;}}
 }
 return r;
}
function pivot(q){
 for(let a=0;a<4;a++)for(let b=0;b<6;b++)if(q[b].a[a]===1){
  for(let u=0;u<4;u++)if(u!==a)for(let v=0;v<6;v++)if(v!==b&&q[v].a[u]===1&&(!q[b].a[u]||!q[v].a[a])){
    return [6*a+b,6*u+v];
  }
 }
// No preserved once pair. Try genuine post-pivot genus-three weak reduction.
 for(let a=0;a<4;a++)for(let b=0;b<6;b++)if(q[b].a[a]===1){
  for(let v=0;v<6;v++)if(v!==b){
   let row=[];for(let u=0;u<4;u++)if(u!==a)row.push([u,q[v].a[u]+q[b].a[u]*q[v].a[a]]);
   if(row.some(x=>x[1]%2===1))for(let [u,x] of row)if(x===0)return [6*a+b,24+6*u+v];
  }
 }
 return null;
}
let result=[];
for(const menu of [[[5,3],[3,3,3,3]]]){
 let G=group(menu[0]),H=group(menu[1]),rows=[],full=0,fail=0;
 for(let g of G){
   let bits="",acc=0,k=0,w="",r=0,f=0,weak=0;
   for(let h of H){
    let q=g.concat(h),ok=rank(q)===4;
    if(ok){acc|=1<<k;r++;let p=pivot(q);if(p){if(p[1]>=24)weak++;w+=alphabet[p[0]]+alphabet[p[1]];}else{f++;w+="__";}}
    k++;if(k===6){bits+=alphabet[acc];acc=0;k=0;}
   }
   if(k)bits+=alphabet[acc];rows.push([r,f,bits,w,weak]);full+=r;fail+=f;
 }
 result.push({menu,left:G.map(g=>g.map(c=>c.a.join("")).join("")),right:H.map(g=>g.map(c=>c.a.join("")).join("")),rows,full,fail});
}
return result;