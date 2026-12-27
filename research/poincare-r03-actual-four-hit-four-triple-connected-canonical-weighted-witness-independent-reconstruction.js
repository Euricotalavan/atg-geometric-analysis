// R653 independent literal witness reconstruction from each canonical A weighted row.
// Inputs: exact JSONL string OUT; independently recompute actual tracks, rotations, all faces and all terminal digon certificates.
const pair=[[0,1],[0,2],[1,2]],sign=(a,b)=>((a+1)%3===b?1:-1),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const table=OUT.trimEnd().split("\n").map(JSON.parse),records=table.filter(x=>x.kind==="weighted"),sum=table.filter(x=>x.kind==="shape");
let hist={},checked=0;
for(const x of records){
 const {p,lens,word,mask,ds}=x;
 let n=[0,0,0,0],seq=Array.from(word,ch=>3*Number(ch)+n[Number(ch)]++);if(n.some(v=>v!==3))throw Error("target multiplicity");
 let dv=[],seg=[],inc=Array.from({length:12},()=>[]),ends=[],bo=[],bi=[],tr=[],at=0,si=0,rem=[1,2,3].filter(k=>k!==p);
 let edge=(v,w,s)=>{let d=dv.length;dv.push(v,w);seg.push(s);return [d,d+1]};
 for(let ci=0;ci<lens.length;ci++){
  let list=seq.slice(at,at+lens[ci]);at+=list.length;let closed=ci>=2,sg=ci===0?-1:1,L=lens[ci],start=si;si+=L+(closed?0:1);
  let ordered=list.map(q=>{let a=pair[q%3].slice();if(mask[q/3|0]>>(q%3)&1)a.reverse();return a;});
  for(let role=0;role<2;role++){
   let vs=[],ins=[],outs=[];
   if(!closed)vs.push(ci===0?(role===0?12:16):(role===0?12+rem[0]:16+rem[0]));
   for(let j=0;j<L;j++)vs.push(3*(list[j]/3|0)+ordered[j][role]);
   if(!closed)vs.push(ci===0?(role===0?12+p:16+p):(role===0?16+rem[1]:12+rem[1]));
   for(let j=0;j<vs.length-(closed?0:1);j++){let [a,b]=edge(vs[j],vs[(j+1)%vs.length],start+j);outs[j]=a;ins[(j+1)%vs.length]=b;}
   if(!closed){ends[vs[0]-12]=outs[0];ends[vs.at(-1)-12]=ins[vs.length-1];}
   for(let j=0;j<L;j++){let [a,b]=ordered[j],k=j+(closed?0:1);inc[vs[k]].push([outs[k],ins[k],3-a-b,sg*sign(a,b)]);}
   tr.push(vs);
  }
 }
 if(at!==12||inc.some(x=>x.length!==2))throw Error("true triple incidence");
 for(let k=0;k<4;k++){let [a,b]=edge(12+k,12+(k+1)%4,-1);bo[k]=a;bi[(k+1)%4]=b;}
 let rots=[];
 for(let v=0;v<12;v++){
  let [a,b]=inc[v],sg=sign(a[2],b[2])*a[3]*b[3]*(ds>>(v/3|0)&1?-1:1);
  rots[v]=sg>0?[a[0],b[0],a[1],b[1]]:[a[0],b[1],a[1],b[0]];
 }
 for(let j=0;j<4;j++){rots[12+j]=[bo[j],ends[j],bi[j]];rots[16+j]=[ends[j+4]];}
 let f=[],seen=new Set(),fs=[],fo=[];
 for(let r of rots)for(let i=0;i<r.length;i++)f[r[i]^1]=r[(i+1)%r.length];
 for(let d=0;d<64;d++)if(!seen.has(d)){let j=d,ar=[];do{if(seen.has(j))throw Error("broken orbit");ar.push(j);seen.add(j);fo[j]=fs.length;j=f[j];}while(j!==d);fs.push(ar);}
 let out=fo[bo[0]];if(fs.length!==14||!bo.every(d=>fo[d]===out)||fs[out].length!==4)throw Error("actual root face register");
 let adj=Array.from({length:20},()=>[]);for(let d=0;d<64;d+=2){adj[dv[d]].push(dv[d+1]);adj[dv[d+1]].push(dv[d]);}let q=[12],vs=new Set(q);for(let i=0;i<q.length;i++)for(let w of adj[q[i]])if(!vs.has(w)){vs.add(w);q.push(w)}if(q.length!==20)throw Error("connected row");
 let excess=0,dg=[];for(let i=0;i<fs.length;i++)if(i!==out){let w=fs[i],m=w.filter(d=>dv[d]<12||dv[d]>=16).length;if(!m||m%2)throw Error("weight");excess+=Math.max(0,m-4);if(w.length===2){let [a,b]=w,v=dv[a],u=dv[b];if(v<12&&u<12&&v!==u&&(v/3|0)!==(u/3|0)&&(a>>1)!==(b>>1)&&seg[a>>1]>=0&&seg[b>>1]>=0&&seg[a>>1]!==seg[b>>1]){if(dv[a^1]!==u||dv[b^1]!==v)throw Error("actual corner");dg.push([i,a,b,v,u,seg[a>>1],seg[b>>1]]);}}}
 if(excess>8||!dg.length)throw Error("not forbidden actual weighted row");
 if(!same(dv,x.vertices)||!same(seg,x.segments)||!same(fs,x.faces)||out!==x.rootExterior||!same(dg,x.digons))throw Error("literal reconstruction mismatch");
 hist[dg.length]=(hist[dg.length]||0)+1;checked++;
}
const totals={};for(let s of sum)for(let [k,v] of Object.entries(s))if(typeof v==="number"&&k!=="i"&&k!=="p")totals[k]=(totals[k]||0)+v;
if(checked!==totals.weighted||totals.terminal!==0||sum.length!==114)throw Error("summary/witness count");
console.log(JSON.stringify({records:checked,shapes:sum.length,hist,totals}));
