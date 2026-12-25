"use strict";
// Actual old J incidences: e1,e2 positive on J, e3 positive at left chord end.
// S_i is the old span just preceding J corner i. V has the other sides of e1,e2.
// The oriented minus permutation uses empty scar intervals only, not the return arcs.
// A surviving trajectory alternates the actual positive reversal and signed negative move.

function perm(a){if(a.length<=1)return [a];return a.flatMap((x,i)=>perm(a.filter((_,k)=>k!==i)).map(t=>[x,...t]));}
function degree2(j,lex=false){
let res=[];let n=j+6,mid=j>>1;
for(let r=1;r<j-1;r++){let s=r+1;if(Math.min(r,j-r,s,j-s)<(lex&&j%2===0?mid:Math.ceil(j/2-1)))continue;for(let p=1;p<j;p++)for(let q=p;q<j;q++){
if(p!==q&& (q-p>2||Math.min(p,j-p,q,j-q)<(lex&&j%2===0?mid-1:Math.ceil(j/2-2))))continue;
if(p===q&&p!==r&&p!==s)continue;
let init=Array.from({length:j},()=>[]);init[p].push(1);init[q].push(2);init[r].push(3);init[s].push(-3);
let parts=init.map(perm);let combos=[[]];for(let part of parts)combos=combos.flatMap(prefix=>part.map(part=>[...prefix,part]));
for(let row of combos){let succ={},cl={};let a=[0,0];let vv=[null,[1,0],[-1,0],[0,1]];let shift=e=>vv[Math.abs(e)].map(v=>v*Math.sign(e));let join=([a,b],[c,d])=>[a+c,b+d];let nm=e=>e>0?['a'+e,'b'+e]:['b'+(-e),'a'+(-e)];let link=(start,ss,end)=>{for(let e of ss){let [i,k]=nm(e);succ[start]=i;start=k;}succ[start]=end;};
for(let k=0;k<j;k++){cl['S'+k]=a;for(let e of row[k])a=join(a,shift(e));link('S'+k,row[k],'S'+((k+1)%j));}
let nm1=nm(-1),nm2=nm(-2);succ[nm1[1]]=nm2[0];succ[nm2[1]]=nm1[0];
let cyc=[],x='S'+Math.min(r,p);
while(!cyc.includes(x)&&x!==undefined){cyc.push(x);x=succ[x];}
if(cyc.length!==n)continue;
let pairs={};for(let e=1;e<=3;e++){let [a,b]=nm(e);pairs[a]=[b,shift(e)];pairs[b]=[a,shift(-e)];}
let windows=[];
for(let w=0;w<n;w++){let P=Array.from({length:6},(_,i)=>cyc[(w+i)%n]);if([1,2,3].some(e=>!P.includes('a'+e)&&!P.includes('b'+e)))continue;let g={};P.forEach((x,i)=>g[x]=P[5-i]);let out={},used=new Set(),routes=[],ok=true;
for(let i=0;i<j;i++){let st='S'+i,x=st,v=cl[st],route=[];let seen=new Set();while(x in g){let z=g[x];if(!(z in pairs)||seen.has(x)||used.has(z[1])){ok=false;break}seen.add(x);let [y,w]=pairs[z];used.add(z[1]);v=join(v,w);route.push([x,z,y]);x=y;}if(route.length)routes.push([st,route,v]);out[v]=(out[v]||0)+1;}
if(!ok||used.size!==3)continue;
windows.push([w,out,routes]);}
let sids=row.map((e,i)=>e.length?[i-mid,e]:null).filter(Boolean);
res.push({r:r-mid,p:p-mid,q:q-mid,row:sids,cyc,windows});
}
}}
return res;
}

const expect = [
  [10,28,2,14,12], [22,58,4,24,30], [10,28,2,12,14], [22,58,4,24,30],
  [10,28,2,12,14], [22,58,4,24,30], [10,28,2,12,14], [22,58,4,24,30],
];
function run() {
  return expect.map((pred,index)=>{
    const j = index+5;
    const rows = degree2(j);
    const out = [rows.length,0,0,0,0];
    for (const {r,p,q,row,windows} of rows) for (const [w,count] of windows) {
      const size = Object.keys(count).length;
      if (size < 2 || size > 4) throw Error("unexpected number of classes");
      out[1]++; out[size]++;
      if (size === 2) {
        if (p !== r || q !== r+1 || count["0,0"] !== j-1 || count["-1,2"] !== 1)
          throw Error("wrong singleton block");
        if (!((w===2 && String(row[0][1])==="1,3" && String(row[1][1])==="2,-3") ||
              (w===1 && String(row[0][1])==="3,1" && String(row[1][1])==="-3,2")))
          throw Error("wrong singleton address");
      }
    }
    if (String(out) !== String(pred)) throw Error("wrong signed table at j="+j+": "+out);
    if (j%2===0 && degree2(j,true).length!==0) throw Error("secondary even chord");
    return {j, scarOrders:out[0], windows:out[1], twoClasses:out[2], threeClasses:out[3],
      fourClasses:out[4], nonprimitivePlanarWindows:0};
  });
}
module.exports = {run};