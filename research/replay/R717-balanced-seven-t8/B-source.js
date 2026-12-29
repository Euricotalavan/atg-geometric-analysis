// R717 B compact: independent column-composition, h0 port transport, analytic physical predecessor, DSU.
function run(){
 function DS(n){const p=Int16Array.from({length:n},(_,i)=>i);let root=x=>{while(x!==p[x]){p[x]=p[p[x]];x=p[x]}return x};return{join(a,b){p[root(a)]=root(b)},groups(){let m=new Map;for(let i=0;i<n;i++){let k=root(i);if(!m.has(k))m.set(k,[]);m.get(k).push(i)}return [...m.values()].sort((a,b)=>a[0]-b[0])}}}
 const M=[],arr=[];
 function fill(col,left){if(col===4){if(left.every(x=>x===0))M.push(Array.from({length:16},(_,k)=>arr[k%4][k/4|0]));return}for(let x=0;x<=Math.min(3,left[0]);x++)for(let y=0;y<=Math.min(3-x,left[1]);y++)for(let z=0;z<=Math.min(3-x-y,left[2]);z++){let w=3-x-y-z;if(w>left[3])continue;let f=[x,y,z,w];arr.push(f);fill(col+1,left.map((a,i)=>a-f[i]));arr.pop()}}fill(0,[3,3,3,3]);
 M.sort((a,b)=>a.join('').localeCompare(b.join('')));
 const V=x=>x/3|0,K=x=>x%3,N=(v,k)=>3*v+k,H=(v,k,s)=>6*v+2*k+s,W=x=>x/6|0,A=x=>x%6>>1,B=x=>x%2;
 function trav(n,step,act=Array.from({length:n},(_,i)=>i)){let used=new Uint8Array(n),R=[];for(let x of act)if(!used[x]){let q=x,F=[];do{if(used[q])throw Error("not permutation");used[q]=1;F.push(q);q=step(q)}while(q!==x);R.push(F)}return R}
 const norm=f=>{let i=f.indexOf(Math.min(...f));return [...f.slice(i),...f.slice(0,i)].join(',')},len=F=>F.map(f=>f.length).sort((a,b)=>a-b).join(',');
 const rules=[[10,2,["2|0:2,2,2","6|1:2,8,8"]],[49,2,["8|0:2,2,2,2,8,8"]],[28,4,["6|0:2,2,4,4,6","2|1:6"]],[12,6,["2|1:6","2|1:6","4|0:2,2,4,4"]],[22,6,["2|1:6","6|0:2,2,4,4,6"]],[40,6,["4|0:2,2,4,4","4|1:6,6"]],[50,6,["8|0:2,2,4,4,6,6"]]];
 const shapes=new Map;for(let [id,h,L] of rules){let k=L.slice().sort().join(';');if(!shapes.has(k))shapes.set(k,[]);shapes.get(k).push([id,h])}
 const init=()=>({ribbon:0,phases:0,loop:0,upper:0,middle:0,projection:0,planar:0,c3:0,marks:0,path:0});
 const C={matrices:M.length,rotations:0,rows:Object.fromEntries(rules.map(([id])=>[id,init()]))},registry=[],passing=[];
 const abc="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkl";
 function matches(F,kind){let gs=new Map;for(let i=0;i<F.length;i++){let k=kind[i]+":"+F[i].length;if(!gs.has(k))gs.set(k,[]);gs.get(k).push(i)}
  function one(a){if(!a.length)return [[]];let R=[];for(let j=1;j<a.length;j++)for(let x of one(a.slice(1,j).concat(a.slice(j+1))))R.push([[a[0],a[j]],...x]);return R}
  let out=[[]];for(let g of gs.values())out=out.flatMap(x=>one(g).map(y=>[...x,...y]));return out.map(x=>x.sort((a,b)=>a[0]-b[0])).sort((a,b)=>a.flat().join(',').localeCompare(b.flat().join(',')))
 }
 for(let mat of M){
  const ds=DS(8),edges=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<mat[4*i+j];k++){ds.join(i,4+j);edges.push([i,4+j])}
  const G=ds.groups();if(!rules.some(([id,h,L])=>L.map(z=>parseInt(z)).sort((a,b)=>a-b).join(',')===G.map(g=>g.length).sort((a,b)=>a-b).join(',')))continue;
  const port=Array.from({length:8},()=>[]);for(let e=0;e<edges.length;e++){let[v,w]=edges[e];port[v].push(2*e);port[w].push(2*e+1)}
  const key=mat.join('');
  for(let bits=0;bits<256;bits++){
   C.rotations++;
   const fr=port.map((p,v)=>bits>>v&1?p:[...p].reverse()),dn=new Int8Array(24),nd=new Int8Array(24);
   for(let v=0;v<8;v++)for(let k=0;k<3;k++){let n=N(v,k),d=fr[v][k];dn[d]=n;nd[n]=d}
   const l0=Int8Array.from({length:24},(_,i)=>dn[nd[i]^1]);
   const low=trav(24,x=>{let y=l0[x];return N(V(y),(K(y)+2)%3)});
   const shape=G.map(g=>{let L=low.filter(f=>g.includes(V(f[0]))).map(f=>f.length).sort((a,b)=>a-b);return g.length+"|"+(2+g.length/2-L.length)/2+":"+L.join(',')}).sort().join(';');
   let ts=shapes.get(shape);if(!ts)continue;
   let F=low.map(f=>{let p=f.map(x=>nd[x]),i=p.indexOf(Math.min(...p));return f.slice(i).concat(f.slice(0,i))}).sort((a,b)=>nd[a[0]]-nd[b[0]]);
   let P=F.map(f=>f.map(x=>N(V(x),(K(x)+2)%3)));if(new Set(P.flat()).size!==24)throw Error("opposite corner");
   let lowerS=F.map(f=>f.map(x=>H(V(x),K(x),0))),lowkeys=lowerS.map(norm);
   for(let [id,h] of ts){
    let stats=init();stats.ribbon++;C.rows[id].ribbon++;
    let kind=F.map(f=>f.length===2||f.length===h?1:0);
    for(let Q of matches(F,kind)){
     const radix=Q.map(([i])=>F[i].length*(F[i].length===2?1:2)),size=radix.reduce((a,b)=>a*b,1);
     for(let code=0;code<size;code++){
      let z=code,phases=[],l1=new Int8Array(24).fill(-1),loops=new Uint8Array(8),non=new Uint8Array(8);
      for(let j=0;j<Q.length;j++){let [u,v]=Q[j],l=F[u].length,q=z%radix[j];z=z/radix[j]|0;let rev=q/l|0,shift=q%l;phases.push([rev,shift]);for(let i=0;i<l;i++){let x=P[u][i],y=P[v][(shift+(rev?l-i:i))%l];if(x===y||l1[x]>=0||l1[y]>=0)throw Error("mate");l1[x]=y;l1[y]=x;if(V(x)===V(y))loops[V(x)]++;else non[V(x)]++,non[V(y)]++}}
      stats.phases++;
      if(loops.some(x=>x!==1)||non.some(x=>x!==1))continue;stats.loop++;
      let U=DS(8);for(let i=0;i<24;i++)U.join(V(i),V(l1[i]));
      let up=trav(24,x=>{let y=l1[x];return N(V(y),(K(y)+2)%3)}),UG=U.groups();
      if(UG.length!==4||UG.some(g=>g.length!==2||len(up.filter(f=>g.includes(V(f[0]))))!=="1,1,4"))continue;stats.upper++;
      const mate=Int8Array.from({length:48},(_,x)=>{let y=(B(x)?l1:l0)[N(W(x),A(x))];return H(V(y),K(y),B(x))});
      let mid=trav(48,x=>{let y=mate[x];return H(W(y),(A(y)+1)%3,1-B(y))});if(mid.length!==12||mid.some(f=>f.length!==4))continue;stats.middle++;
      const pa=[];for(let x=0;x<48;x++)for(let j=0;j<3;j++)if(j!==A(x))pa.push(3*x+j);
      const pm=new Int16Array(144).fill(-1),D=DS(24);
      for(let z of pa){let x=z/3|0,j=z%3,y=mate[x],j2=(A(y)+(j===(A(x)+1)%3?2:1))%3;pm[z]=3*y+j2;D.join(3*W(x)+j,3*W(y)+j2)}
      if(pa.some(x=>pm[pm[x]]!==x))throw Error("physical mate");
      const pred=z=>{let x=z/3|0,j=z%3,k=A(x),s=B(x),a=(j+1)%3,other=(k===a?(j+2)%3:a);return 3*H(W(x),other,k===a?1-s:s)+j};
      let phys=trav(144,z=>pred(pm[z]),pa),proj=[[],[],[]],R=[],ok=true;
      for(let f of phys){let l=f.map((z,i)=>B(z/3|0)+B(pm[f[(i+f.length-1)%f.length]]/3|0));if(l.some(x=>x!==l[0])){ok=false;break}let k=norm(f.map(z=>z/3|0));proj[l[0]].push(k);R.push({l:l[0],k,n:f.length,v:3*W(f[0]/3|0)+f[0]%3})}
      let upperS=up.map(f=>f.map(x=>H(V(x),K(x),1)));
      if(!ok||!proj.every((q,i)=>q.sort().join('|')===[lowerS,mid,upperS][i].map(norm).sort().join('|')))continue;stats.projection++;
      let PC=D.groups(),which=new Int8Array(24);PC.forEach((g,i)=>g.forEach(x=>which[x]=i));let geo=PC.map((g,i)=>{let n=g.length,r=R.filter(f=>which[f.v]===i).length;return[n,2*n,r,(2+n-r)/2]});
      if(geo.some(g=>g[3]!==0))continue;stats.planar++;if(PC.length!==3)continue;stats.c3++;
      let marks=[0,0,0];for(let f of R)if(f.l===2&&f.n===1)marks[which[f.v]]++;
      if(marks.slice().sort((a,b)=>a-b).join(',')!=="2,2,4")continue;stats.marks++;
      let inc=new Set(lowkeys.filter((_,i)=>kind[i])),I=[[],[],[]];for(let f of R)if(f.l===0&&inc.has(f.k))I[which[f.v]].push(f.n);
      if(I.some((a,i)=>a.sort((x,y)=>x-y).join(',')!==(marks[i]===4?h+","+h:"2")))continue;stats.path++;
      passing.push([id,key+":"+bits+":"+Q.map(x=>x.join('-')).join('.')+":"+phases.map(x=>x.join('-')).join('.'),Array.from(mate,x=>abc[x]).join(''),Array.from(which).join(''),marks.join(''),I.map(q=>q.join(',')).join('/'),geo.map(q=>q.join(',')).join('/')]);
     }
    }
    for(let z in stats)if(z!=="ribbon")C.rows[id][z]+=stats[z];registry.push([id,key,bits,Object.values(stats).slice(1)]);
   }
  }
 }
 return {counts:C,registry,passing}
}
return run();