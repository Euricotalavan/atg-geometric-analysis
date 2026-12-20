import assert from "node:assert/strict";
const p=2,q=3,vs=Array.from({length:4},()=>[]),darts=[],edges=[];
function attach(side,x,dir){
 const h={id:darts.length,v:2*x.region+(dir===1?side:1-side),yn:x.yn,yd:x.yd};
 darts.push(h);vs[h.v].push(h.id);return h.id;
}
for(let color=0;color<2;color++){
 const xs=[];
 for(let r=0;r<2;r++){const m=(r===0?p:q)+color;for(let j=0;j<m;j++)xs.push({region:r,yn:2*j+1,yd:2*m});}
 for(let j=0;j<xs.length;j++){
   const a=xs[j],b=xs[(j+1)%xs.length],e=edges.length;
   edges.push({e,color,out:attach(0,a,a.region?-1:1),into:attach(1,b,b.region?-1:1)});
 }
}
const rot=[];
for(let v=0;v<4;v++){
 const ds=vs[v];ds.sort((h,k)=>{const a=darts[h],b=darts[k];return (v%2?1:-1)*(a.yn*b.yd-b.yn*a.yd);});
 ds.forEach((h,i)=>rot[h]=ds[(i+1)%ds.length]);
}
const ff=[],faces=[];
for(const {id:h} of darts){
 if(ff[h]!==undefined)continue;
 const f=[];let k=h;
 do{ff[k]=faces.length;f.push(k);k=rot[k^1];}while(k!==h);
 faces.push(f);
}
const interleaves=([a,b],[c,d])=>(a<c&&c<b)!==(a<d&&d<b);
assert.equal(interleaves([0,2],[1,3]),true);
assert.equal(interleaves([0,3],[1,2]),false);
function check(es,pos,bits){
 const out=es.map((e,i)=>2*e+((bits>>i)&1)),arcs=faces.map(()=>[]);
 for(let i=0;i<4;i++){
  const j=(i+1)%4,a=out[i],b=out[j]^1;
  if(ff[a]!==ff[b])return "differentFace";
  const f=ff[a],key=(h,j)=>3*faces[f].indexOf(h)+(h%2?-1:1)*pos[j];
  const x=key(a,i),y=key(b,j);arcs[f].push([Math.min(x,y),Math.max(x,y)]);
 }
 for(const list of arcs)for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++)
  if(interleaves(list[i],list[j]))return "interleave";
 const parity=edges.map(({e})=>es.filter(x=>x===e).length%2),c=[0,undefined,undefined,undefined];
 for(let pass=0;pass<4;pass++)for(const {e,out,into} of edges){
  const u=darts[out].v,v=darts[into].v,w=parity[e];
  if(c[u]!==undefined&&c[v]!==undefined){if((c[u]^c[v])!==w)throw Error("inconsistent seam parity");}
  else if(c[u]!==undefined)c[v]=c[u]^w;
  else if(c[v]!==undefined)c[u]=c[v]^w;
 }
 if(c.includes(undefined))throw Error("disconnected graph");
 return c[0]===c[1]&&c[2]===c[3]&&c[0]!==c[2]?"accept":"rejectSpots";
}
const count={differentFace:0,interleave:0,rejectSpots:0,accept:0},accepted=[];
for(let a=0;a<5;a++)for(let b=5;b<12;b++)for(let c=0;c<5;c++)for(let d=5;d<12;d++)
 for(let s=0;s<(a===c?2:1);s++)for(let t=0;t<(b===d?2:1);t++)for(let k=0;k<16;k++){
 const es=[a,b,c,d],pos=[s,t,a===c?1-s:0,1-t],r=check(es,pos,k);
 count[r]++;if(r==="accept")accepted.push({es,k});
}
const bankFlip=check([1,7,4,11],[0,0,0,1],13);
assert.deepEqual([edges.length,faces.length,count.differentFace,count.interleave,count.rejectSpots,count.accept,bankFlip],[12,10,26876,0,0,4,"differentFace"]);
assert.deepEqual(accepted,[{es:[1,7,4,11],k:12},{es:[1,11,4,7],k:9},{es:[4,7,1,11],k:6},{es:[4,11,1,7],k:3}]);
console.log(JSON.stringify({V:4,E:edges.length,F:faces.length,rot:vs,count,accepted,bankFlip}));
