// R653 independent V8 3-target p=2 restricted-fragment direct alternate ordered local naming.
const words=[];function gen(s,c,m){if(s.length===9){words.push(s.slice());return}for(let j=0;j<=Math.min(2,m+1);j++)if(c[j]<3){c[j]++;gen(s.concat(j),c,Math.max(m,j));c[j]--;}}gen([], [0,0,0],-1);
function cp(n){if(!n)return [[]];return Array.from({length:n/2},(_,i)=>2*(i+1)).flatMap(l=>cp(n-l).map(x=>[l,...x]))}
const shapes=[];for(let l=1;l<=9;l+=2)for(let c of cp(9-l))if(c.filter(x=>x===2).length<=1)shapes.push([l,...c]);
function valid(w,lens){let p=0,part=[0,1,2],seen=0;for(let k=0;k<lens.length;k++){let s=w.slice(p,p+lens[k]),par=[-1,-1,-1],m=0;for(let j=0;j<s.length;j++){let x=s[j];if(par[x]>=0&&par[x]!==j%2)return false;par[x]=j%2;m|=1<<x;}if(k>0&&s.length===2){if(seen&m)return false;seen|=m}if(s.length){let x=part[s[0]];for(let t of s){let z=part[t];for(let j=0;j<3;j++)if(part[j]===z)part[j]=x}}p+=s.length;}return part.every(x=>x===part[0]);}
function maskGraph(w,lens,g,m){
 let pos=0,dv=[],inc=Array.from({length:9},()=>[]),ends=[],bo=[],bi=[],cnt=[0,0,0],local=[];
 // Alternative local naming: first ordered pair 01, remaining unordered pair order and second/third direction bits.
 for(let t=0;t<3;t++){let p=[[0,1],[0,2],[1,2]];if(m[t]&1)[p[1],p[2]]=[p[2],p[1]];if(m[t]&2)p[1].reverse();if(m[t]&4)p[2].reverse();local.push(p);}
 let occ=w.map(t=>local[t][cnt[t]++]);
 function add(a,b){let d=dv.length;dv.push(a,b);return d;}
 for(let ci=0;ci<lens.length;ci++){
  let l=lens[ci],closed=ci>0,sg=ci===0&&g===0?-1:1;
  for(let role=0;role<2;role++){
   let vs=[],ins=[],outs=[];
   if(!closed)vs.push(g===0?(role===0?9:13):(role===0?10:14));
   for(let k=0;k<l;k++)vs.push(3*w[pos+k]+occ[pos+k][role]);
   if(!closed)vs.push(g===0?(role===0?11:15):(role===0?16:12));
   for(let j=0;j<vs.length-(closed?0:1);j++){let k=(j+1)%vs.length,d=add(vs[j],vs[k]);outs[j]=d;ins[k]=d+1;}
   if(!closed){ends[vs[0]-9]=outs[0];ends[vs.at(-1)-9]=ins.at(-1);}
   for(let j=0;j<l;j++){let [a,b]=occ[pos+j],k=j+(closed?0:1);inc[vs[k]].push([outs[k],ins[k],3-a-b,((a+1)%3===b?1:-1)*sg]);}
  }pos+=l;
 }
 for(let j=0;j<4;j++){let d=add(9+j,9+(j+1)%4);bo[j]=d;bi[(j+1)%4]=d+1;}
 if(dv.length!==48||inc.some(x=>x.length!==2))throw Error('actual incidence');
 let adj=Array.from({length:17},()=>[]);for(let d=0;d<48;d+=2){adj[dv[d]].push(dv[d+1]);adj[dv[d+1]].push(dv[d]);}
 let vc=Array(17).fill(-1),N=0;for(let v of [9,...Array.from({length:17},(_,i)=>i)])if(adj[v].length&&vc[v]<0){let q=[v];vc[v]=N;for(let j=0;j<q.length;j++)for(let x of adj[q[j]])if(vc[x]<0){vc[x]=N;q.push(x)}N++;}
 if(g===1?N!==1:N>2||N===2&&(vc[13]!==1||vc[15]!==1))return null;
 let chi=Array(N).fill(0);for(let c of vc)if(c>=0)chi[c]++;for(let d=0;d<48;d+=2)chi[vc[dv[d]]]--;
 let rots=[];for(let j=0;j<4;j++){rots[9+j]=ends[j]===undefined?[bo[j],bi[j]]:[bo[j],ends[j],bi[j]];if(ends[j+4]!==undefined)rots[13+j]=[ends[j+4]];}
 return {dv,vc,N,chi,inc,rots,bo};
}
function sphere(z,ds){
 let rots=z.rots.slice();
 for(let i=0;i<9;i++){let [a,b]=z.inc[i],sg=((a[2]+1)%3===b[2]?1:-1)*a[3]*b[3]*(ds>>(i/3|0)&1?-1:1);if(a[2]===b[2])throw Error('cross');rots[i]=sg>0?[a[0],b[0],a[1],b[1]]:[a[0],b[1],a[1],b[0]];}
 let f=[],seen=Array(48).fill(false),chi=z.chi.slice(),faceOf=[],faces=[];
 for(let r of rots)if(r)for(let k=0;k<r.length;k++)f[r[k]^1]=r[(k+1)%r.length];
 for(let d=0;d<48;d++)if(!seen[d]){let j=d,a=[];do{if(seen[j])throw Error('face');seen[j]=true;faceOf[j]=faces.length;a.push(j);j=f[j];}while(j!==d);chi[z.vc[z.dv[d]]]++;faces.push(a);}
 const ex=faceOf[z.bo[0]];if(faces[ex].length!==4||z.bo.some(d=>faceOf[d]!==ex))throw Error('actual boundary order');
 return chi.every(c=>c===2);
}
for(let g of [0,1])for(let lens of shapes){let count={g,lens,word:0,masks:0,rots:0,planar:0};for(let w of words)if(valid(w,lens)){count.word++;for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){let z=maskGraph(w,lens,g,[a,b,c]);if(!z)continue;count.masks++;for(let ds=0;ds<8;ds++){count.rots++;if(sphere(z,ds))count.planar++;}}}console.log(JSON.stringify(count));}
