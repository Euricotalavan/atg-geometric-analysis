// Direct side-occurrence route, independent of the signed-dart rotations.
const v=x=>x/3|0,k=x=>x%3,sl=(w,i)=>3*w+i,lower=man.lower;
const trans=(x,j,y)=>sl(v(y),(k(y)+3-(j-k(x)+3)%3)%3);
function canonD(ds){let opts=[];for(let q of [ds,ds.slice().reverse().map(x=>({...x,dir:x.dir.slice().reverse()}))])for(let i=0;i<q.length;i++)opts.push(q.slice(i).concat(q.slice(0,i)));return opts.sort((a,b)=>JSON.stringify(a.map(x=>x.edge)).localeCompare(JSON.stringify(b.map(x=>x.edge))))[0]}
function readResult(key,D,U,rows){let groups=new Map;for(let f of D){let a=groups.get(f.node)||[];a.push(f);groups.set(f.node,a)}let bridge=[...groups].filter(x=>x[1].length===2).map(x=>x[0]).sort((a,b)=>a-b);if(bridge.length!==2||bridge.some(x=>new Set(groups.get(x).map(z=>z.U)).size!==2))throw Error("not two bridges");let filtered=D.filter(x=>bridge.includes(x.node));if(filtered.length!==4||filtered[0].node!==filtered[2].node||filtered[1].node!==filtered[3].node||filtered[0].U===filtered[2].U)throw Error("not alternating bridge closures");
 const self=rows.bands.filter(b=>!rows.otherBands.includes(b.id)).map(b=>b.id).sort((a,b)=>a-b),s=rows.otherBands.slice().sort((a,b)=>a-b);
 const rights=[];
 for(let i=0;i<2;i++){let q=U[i],start=D.find(f=>f.U===i&&f.node===bridge[i%2]),end=D.find(f=>f.U===i&&f.node===bridge[1-i%2]);let a=q.findIndex(f=>f.edge===start.edge),b=q.findIndex(f=>f.edge===end.edge),R=[];for(let j=(a+1)%q.length;;j=(j+1)%q.length){R.push(q[j].band);if(j===b)break}R.sort((a,b)=>a-b);rights.push(R)}
 if(!((JSON.stringify(rights[0])===JSON.stringify(s)&&JSON.stringify(rights[1])===JSON.stringify(self))||(JSON.stringify(rights[1])===JSON.stringify(s)&&JSON.stringify(rights[0])===JSON.stringify(self))))throw Error("signed side groups");
 return {key,D,U,bridge,self,s,rights}}


let out=[];
for(let r of rows.filter(x=>x.bi)){
 let rr=r.rows[0],M=rr.mate,native=r.native.map(a=>a.split(",").map(Number)),owner=new Map(native.flatMap((a,i)=>a.map(s=>[s,i]))),uowner=new Map(rr.U.flatMap((f,i)=>f.map(x=>[x[0],i]))),D=r.D.split(",").map(Number),ds=[],s=D[0],seen=new Set;
 do{let x=s/3|0,j=s%3,o=3-k(x)-j,y=M[x],j1=k(trans(x,j,y)),s1=3*y+j1;if(!D.includes(s1)||seen.has(s)||seen.has(s1))throw Error("D h1 route");seen.add(s);seen.add(s1);ds.push({edge:Math.min(x,y),dir:[v(x),v(y)],node:owner.get(3*x+o),U:uowner.get(sl(v(x),o))});
 let h=sl(v(y),3-k(y)-j1),w=lower[h],z=trans(h,k(y),w),j2=k(trans(h,j1,w));s=3*z+j2;if(!D.includes(s))throw Error("D h0 route");
 }while(s!==D[0]);
 if(seen.size!==D.length)throw Error("D exhaustion");ds=canonD(ds);
 let U=rr.U.map((f,i)=>{let opts=[f,f.map((a,j)=>[a[0],f[(j+f.length-1)%f.length][1]]).reverse()].map(q=>q.map(([z,e],j)=>{
  let w=q[(j+1)%q.length][0],x=v(e)===v(z)?e:M[e],y=M[x];if(v(x)!==v(z)||v(y)!==v(w)||trans(x,k(z),y)!==w)throw Error("bad directed corner");return{edge:e,dir:[v(z),v(w)],band:Math.min(z,lower[z])}
 }));let valid=opts.filter(q=>ds.filter(f=>f.U===i).every(f=>{let g=q.find(z=>z.edge===f.edge);return g&&g.dir[0]===f.dir[1]&&g.dir[1]===f.dir[0]}));if(valid.length!==1)throw Error("orientation not unique");let q=valid[0],j=q.findIndex(x=>x.edge===Math.min(...q.map(z=>z.edge)));return q.slice(j).concat(q.slice(0,j))});
 out.push(readResult(r.key,ds,U,{bands:rr.bands,otherBands:r.opps.map(x=>x.id)}))
}
return out;
