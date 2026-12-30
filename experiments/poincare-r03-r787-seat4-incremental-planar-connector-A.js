function solve(n,limit=Infinity,progress=false){
let states=Array(n+1).fill(0),out=[],start=Date.now(),stop=false,nodes=0;
function build(words,rot){
  let edges=[],R=new Map(),occ={};const k=words.length;
  function add(u,v,s,p){let e=edges.length;edges.push({u,v,s,p});R.set(u,(R.get(u)||[]).concat(2*e));R.set(v,(R.get(v)||[]).concat(2*e+1));return e}
  for(let s=0;s<k;s++){let seq=["Y"+s,...words[s],"Y"+(s+1)];for(let p=0;p<seq.length-1;p++){let u=seq[p],v=seq[p+1],e=add(u,v,s,p);if(u[0]!=="Y")(occ[u]??={})[s]={...occ[u][s],out:2*e};if(v[0]!=="Y")(occ[v]??={})[s]={...occ[v][s],in:2*e+1}}}
  for(let [x,os] of Object.entries(occ)){let [a,b]=x.split(":").map(Number),A=os[a],B=os[b];let r=[A.in,B.in,A.out,B.out];if(rot[x])r=r.slice().reverse();R.set(x,r)}
  let next=[],fs=[],face=[],pos=[];for(let r of R.values())for(let j=0;j<r.length;j++)next[r[j]]=r[(j+1)%r.length];
  for(let d=0;d<edges.length*2;d++)if(face[d]===undefined){let q=d,f=fs.length,L=[];while(face[q]===undefined){face[q]=f;pos[q]=L.length;L.push(q);q=next[q^1]}if(q!==d)throw Error("bad face");fs.push(L)}
  if(fs.length!==edges.length-R.size+2)throw Error("nonplanar state");
  return {edges,R,fs,face,pos}
}
function isAlt(a,b,c,d){if(a===b||c===d||new Set([a,b,c,d]).size!==4)throw Error("coincident port");let x=Math.min(a,b),y=Math.max(a,b);return (x<c&&c<y)!==(x<d&&d<y)}
function rec(words,rot){
  if(stop)return;let k=words.length;states[k]++;nodes++;if(nodes>limit){stop=true;return}if(progress&&nodes%10000===0)notify({n,nodes,states,ms:Date.now()-start,sol:out.length});
  let G=build(words,rot);if(k===n){let a=G.face[G.R.get("Y0")[0]],b=G.face[G.R.get("Y"+k)[0]];if(a===b)out.push({words,rot});return}
  let target=[];for(let s=0;s<k;s++)if((s+k)%2&&!(s===0&&k===n-1))target.push(s);let required=new Set(target),selected=[],ch=Array.from({length:G.fs.length},()=>[]);
  let sd=G.R.get("Y"+k)[0],sf=G.face[sd],sp=2*G.pos[sd];let prevCross=(k>1)?words[k-1].indexOf((k-2)+":"+(k-1)):-1;
  function route(f,p){
    if(!required.size){
      let W=words.map(x=>x.slice());let nr={...rot},w=[];
      for(let q of selected){let {s,j,bit}=q,x=s+":"+k;W[s].splice(j,0,x);nr[x]=bit;w.push(x)}W.push(w);rec(W,nr);return
    }
    for(let d of G.fs[f]){let ed=G.edges[d>>1],s=ed.s;if(!required.has(s))continue;
      if(s===k-1&&k>1&&ed.p>prevCross)continue;
      let p2=2*G.pos[d]+1; // edge midpoint
      if(ch[f].some(([a,b])=>isAlt(a,b,p,p2)))continue;
      let bit=d&1;if(k===1&&bit)continue; // quotient global reflection by first crossing
      required.delete(s);selected.push({s,j:ed.p,bit});ch[f].push([p,p2]);let nd=d^1;route(G.face[nd],2*G.pos[nd]+1);ch[f].pop();selected.pop();required.add(s);
    }
  }
  route(sf,sp)
}
rec([[]],{});return{n,states,nodes,count:out.length,out,stop,ms:Date.now()-start}
};function canonical(r){let E=[];for(let a=0;a<r.n;a++)for(let b=a+1;b<r.n;b++)if((a+b)%2&&!(a===0&&b===r.n-1))E.push(a+":"+b);let rows=r.out.map(x=>({word:x.words.flat().map(y=>E.indexOf(y)),rotation:E.map(y=>x.rot[y]).join("")}));rows.sort((a,b)=>{for(let i=0;i<a.word.length;i++)if(a.word[i]!==b.word[i])return a.word[i]-b.word[i];return a.rotation.localeCompare(b.rotation)});return {n:r.n,states:r.states,E,rows}}return [7,8,9,10,11,12,13,14,15,16].map(n=>canonical(solve(n)))