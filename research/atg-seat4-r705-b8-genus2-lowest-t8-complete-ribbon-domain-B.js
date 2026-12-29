// R705 independent B: column-composition generator, local port matching and
// direct positive opposite corner rule; analytic physical predecessor, DSU, vertex-frame orbit canonicalization.
function run(){
 function DSU(n){const p=Int16Array.from({length:n},(_,i)=>i);function root(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}return {root,join(a,b){p[root(a)]=root(b)},groups(){const R={};for(let k=0;k<n;k++)(R[root(k)]??=[]).push(k);return Object.values(R)}}}
 const M=[],arr=[];
 function fill(col,left){
  if(col===4){if(left.every(a=>a===0))M.push(Array.from({length:16},(_,k)=>arr[k%4][k/4|0]));return}
  for(let x=0;x<=Math.min(3,left[0]);x++)for(let y=0;y<=Math.min(3-x,left[1]);y++)for(let z=0;z<=Math.min(3-x-y,left[2]);z++){
   let w=3-x-y-z;if(w>left[3])continue;const f=[x,y,z,w];arr.push(f);fill(col+1,left.map((a,i)=>a-f[i]));arr.pop();
  }
 }fill(0,[3,3,3,3]);
 M.sort((a,b)=>a.join('').localeCompare(b.join('')));
 const V=x=>x/3|0,K=x=>x%3,neg=(v,a)=>3*v+a,H=(v,k,s)=>6*v+2*k+s,W=x=>x/6|0,A=x=>x%6>>1,B=x=>x%2;
 const C={matrices:M.length,connected:0,rotations:0,twelveRims:0,balanced:0,phases:0,loop:0,upper:0,middle:0,projection:0,planar:0,physicalConnected:0},loHist={},loopHist={},miHist={},phHist={},registry=[],balanced=[],packed=[],classes={};
 function traverse(n,step,act=Array.from({length:n},(_,i)=>i)){
  const used=new Uint8Array(n),out=[];for(const x of act)if(!used[x]){let q=x;const L=[];do{if(used[q])throw Error("not permutation");used[q]=1;L.push(q);q=step(q)}while(q!==x);out.push(L)}return out;
 }
 const seqkey=f=>f.slice(f.indexOf(Math.min(...f))).concat(f.slice(0,f.indexOf(Math.min(...f)))).join(',');
 const len=fs=>fs.map(f=>f.length).sort((x,y)=>x-y).join(',');
 function axisCanonical(m){
  let best=null;
  for(let v0=0;v0<8;v0++)for(let a0=0;a0<3;a0++)for(let dir of [1,2]){
   const q=[v0],node=new Int8Array(8).fill(-1),frame=new Int8Array(8).fill(-1);node[v0]=0;frame[v0]=a0;const key=[];
   for(let t=0;t<q.length;t++){
    let v=q[t];
    for(let k=0;k<3;k++)for(let s=0;s<2;s++){
     let x=H(v,(frame[v]+dir*k)%3,s),y=m[x],w=W(y),a=A(y);
     if(node[w]<0){node[w]=q.length;q.push(w);frame[w]=a}
     key.push(node[w],((a-frame[w]+3)*dir)%3);
    }
   }
   if(q.length!==8)throw Error("rooted frame coverage");let str=key.join(',');if(best===null||str<best)best=str;
  }return best
 }
 for(const mat of M){
  const D=DSU(8),edges=[];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<mat[4*i+j];k++){D.join(i,4+j);edges.push([i,4+j])}
  if(D.groups().length!==1)continue;C.connected++;
  const key=mat.join(''),flags=[];
  // Independent half-edge port map: incident edge ordinal lists sorted by row-major edge occurrence index.
  const port=Array.from({length:8},()=>[]);for(let e=0;e<edges.length;e++){const [v,w]=edges[e];port[v].push(2*e);port[w].push(2*e+1)}
  for(let bits=0;bits<256;bits++){
   C.rotations++;
   const fr=port.map((p,v)=>bits>>v&1?p:[...p].reverse()),dn=new Int8Array(24),nd=new Int8Array(24);
   for(let v=0;v<8;v++)for(let k=0;k<3;k++){let n=neg(v,k),d=fr[v][k];dn[d]=n;nd[n]=d}
   const l0=Int8Array.from({length:24},(_,i)=>dn[nd[i]^1]);
   const low=traverse(24,x=>{let y=l0[x];return neg(V(y),(K(y)+2)%3)});
   const ls=len(low);loHist[ls]=(loHist[ls]||0)+1;
   if(ls!=="12,12"){flags.push(0);continue}C.twelveRims++;
   // Align each directed actual face to the original least row-major outgoing edge dart.
   const F=low.map(f=>{let p=f.map(x=>nd[x]),i=p.indexOf(Math.min(...p));return f.slice(i).concat(f.slice(0,i))}).sort((a,b)=>nd[a[0]]-nd[b[0]]);
   const count=Array(8).fill(0);for(let x of F[0])count[V(x)]++;
   if(count.some(x=>x!==1&&x!==2)){flags.push(1);continue}flags.push(2);C.balanced++;
   const P=F.map(f=>f.map(x=>neg(V(x),(K(x)+2)%3)));if(new Set(P.flat()).size!==24)throw Error("one opposite corner per h1 ray");
   const phase=[];
   for(let rev=0;rev<2;rev++)for(let shift=0;shift<12;shift++){
    C.phases++;
    const l1=new Int8Array(24).fill(-1),loops=new Uint8Array(8),non=new Uint8Array(8),U=DSU(8);
    for(let i=0;i<12;i++){
     let x=P[0][i],y=P[1][(shift+(rev?12-i:i))%12];
     if(l1[x]>=0||l1[y]>=0||x===y)throw Error("h1 pair");
     l1[x]=y;l1[y]=x;U.join(V(x),V(y));if(V(x)===V(y))loops[V(x)]++;else non[V(x)]++,non[V(y)]++;
    }
    const n=Array.from(loops).filter(x=>x===1).length;loopHist[n]=(loopHist[n]||0)+1;
    if(n!==8||non.some(x=>x!==1)){phase.push(0);continue}C.loop++;
    const upper=traverse(24,x=>{let y=l1[x];return neg(V(y),(K(y)+2)%3)}),UG=U.groups();
    if(UG.length!==4||UG.some(c=>c.length!==2||len(upper.filter(f=>c.includes(V(f[0]))))!=="1,1,4")){phase.push(1);continue}C.upper++;
    const m=Int8Array.from({length:48},(_,x)=>{let y=(B(x)?l1:l0)[neg(W(x),A(x))];return H(V(y),K(y),B(x))});
    if(m.some((y,x)=>m[y]!==x))throw Error("actual signed mates");
    // Median predecessor is shift axis +1 and flip sign in the genuine cyclic frame.
    const middle=traverse(48,x=>{let y=m[x];return H(W(y),(A(y)+1)%3,1-B(y))}),ms=len(middle);
    miHist[ms]=(miHist[ms]||0)+1;
    if(middle.length!==12||middle.some(f=>f.length!==4)){phase.push(2);continue}C.middle++;
    // Actual physical dart packed with selected sheet in last base-3 digit. Exclude its own missing axis.
    const pa=[];for(let x=0;x<48;x++)for(let j=0;j<3;j++)if(j!==A(x))pa.push(3*x+j);
    const pMate=new Int16Array(144).fill(-1),pDSU=DSU(24);
    for(let z of pa){
     const x=z/3|0,j=z%3,y=m[x],j2=(A(y)+(j===(A(x)+1)%3?2:1))%3;
     pMate[z]=3*y+j2;pDSU.join(3*W(x)+j,3*W(y)+j2);
    }
    if(pa.some(x=>pMate[pMate[x]]!==x))throw Error("physical mate");
    const pred=z=>{const x=z/3|0,j=z%3,k=A(x),s=B(x),a=(j+1)%3,other=(k===a?(j+2)%3:a);return 3*H(W(x),other,k===a?1-s:s)+j};
    const phys=traverse(144,z=>pred(pMate[z]),pa),proj=[[],[],[]];let ok=true;
    for(const f of phys){
     const l=f.map((z,i)=>B(z/3|0)+B(pMate[f[(i+f.length-1)%f.length]]/3|0));
     if(l.some(x=>x!==l[0])){ok=false;break}
     proj[l[0]].push(seqkey(f.map(z=>z/3|0)));
    }
    const lowerS=F.map(f=>f.map(x=>H(V(x),K(x),0))),upperS=upper.map(f=>f.map(x=>H(V(x),K(x),1)));
    if(!ok||!proj.every((P,i)=>P.sort().join('|')===[lowerS,middle,upperS][i].map(seqkey).sort().join('|'))){phase.push(3);continue}C.projection++;
    const PG=pDSU.groups();
    const geo=PG.map(g=>{const n=g.length,r=phys.filter(f=>g.includes(3*W(f[0]/3|0)+f[0]%3)).length,z=(2+n-r)/2;if(!Number.isInteger(z)||z<0)throw Error("true genus");return [n,2*n,r,z]}).sort((a,b)=>a[0]-b[0]||a[2]-b[2]);
    const gs=geo.map(x=>x.join(',')).join(';');phHist[gs]=(phHist[gs]||0)+1;
    if(geo.some(x=>x[3]!==0)){phase.push(4);continue}C.planar++;
    if(PG.length!==1){phase.push(5);continue}phase.push(6);C.physicalConnected++;
    const q=axisCanonical(m),rkey=key+":"+bits+":"+rev+":"+shift;
    if(!classes[q])classes[q]={count:0,example:rkey,mate:Array.from(m)};
    classes[q].count++;
    // Lossless complete mate array encoded base48 characters (same actual local ray coordinates as A).
    const abc="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkl";
    const pack=Array.from(m,x=>abc[x]).join('');
    packed.push([rkey,pack,q,geo]);
   }
   balanced.push([key,bits,count,phase.join('')]);
  }
  registry.push([key,flags.join('')]);
 }
 return {counts:C,loHist,loopHist,miHist,phHist,registry,balanced,packed,classes};
}
return run();