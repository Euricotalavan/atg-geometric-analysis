function build(W,R,rim){
 let edges=[],at=new Map(),occ={};
 function add(u,v,s,p){let e=edges.length;edges.push({u,v,s,p});at.set(u,(at.get(u)||[]).concat(2*e));at.set(v,(at.get(v)||[]).concat(2*e+1));return e}
 for(let [V,pre,off] of [[W[0],"A",0],[W[1],"B",8],[W[2],"C",16],[W[3],"D",18]])for(let i=0;i<V.length;i++){let seq=[pre+i,...V[i],pre+(i+1)],s=i+off;for(let p=0;p<seq.length-1;p++){let u=seq[p],v=seq[p+1],e=add(u,v,s,p);if(u.includes(":"))(occ[u]??={})[s]={...occ[u][s],o:2*e};if(v.includes(":"))(occ[v]??={})[s]={...occ[v][s],i:2*e+1}}}
 let rimE=[];for(let i=0;i<rim.length;i++)rimE.push(add(rim[i],rim[(i+1)%rim.length],-1,i));
 for(let [x,os] of Object.entries(occ)){let [a,b]=x.split(":").map(Number),ra=os[a],rb=os[b];let r=[ra.i,rb.i,ra.o,rb.o];if(R[x])r.reverse();at.set(x,r)}
 for(let i=0;i<rim.length;i++){let v=rim[i],rin=2*rimE[(i-1+rim.length)%rim.length]+1,rout=2*rimE[i],int=at.get(v).filter(d=>edges[d>>1].s!==-1);if(int.length>1)throw Error("rim");at.set(v,[rin,...int,rout])}
 let next=[],face=[],p=[],fs=[];for(let r of at.values())for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let d=0;d<2*edges.length;d++)if(face[d]===undefined){let L=[],q=d;while(face[q]===undefined){face[q]=fs.length;p[q]=L.length;L.push(q);q=next[q^1]}if(q!==d)throw Error("bad face");fs.push(L)}
 if(fs.length!==edges.length-at.size+2)throw Error("nonplanar");
 let outer=face[2*rimE[0]+1];if(!fs[outer].every(d=>edges[d>>1].s===-1))throw Error("outside wrong");return {edges,at,face,p,fs,rimE,outer}
}

const res=[],Wset=[];
for(let {pos,rows} of T)for(let [j,row] of rows.entries()){
let G=build(row.W,row.R,row.rim),uf=G.fs.map((_,i)=>i),get=x=>uf[x]===x?x:uf[x]=get(uf[x]),join=(a,b)=>uf[get(a)]=get(b),active=s=>![1,2,3,4,5,6,9,10,11,12,13,14].includes(s);G.edges.forEach((e,i)=>{if(active(e.s))join(G.face[2*i],G.face[2*i+1])});let a=get(G.outer),b=get(G.face[G.at.get("C1")[0]]),c=get(G.face[G.at.get("D1")[0]]);if(a===b||b!==c)throw Error("through face");
let roots=[],idx=r=>{let i=roots.indexOf(r);if(i<0){i=roots.length;roots.push(r)}return i};let outer=idx(a),hole=idx(b),W=row.W.slice(0,2).map(w=>w.slice(1,7).map(vs=>vs.filter(x=>x.split(":").map(Number).every(s=>!active(s))))),R={};Object.keys(row.R).sort().forEach(x=>{if(x.split(":").map(Number).every(s=>!active(s)))R[x]=row.R[x]});
let map=[];
for(let t=0;t<2;t++)for(let q=0;q<6;q++){let i=(t===0?1:9)+q,old=row.W[t][q+1],nw=W[t][q],s=[-1,...nw.map(x=>old.indexOf(x)),old.length];let lr=[];for(let k=0;k<s.length-1;k++){let refs=G.edges.flatMap((e,eid)=>e.s===i&&e.p>s[k]&&e.p<=s[k+1]?[eid]:[]),cl=refs.map(e=>[idx(get(G.face[2*e])),idx(get(G.face[2*e+1]))]);if(new Set(cl.map(JSON.stringify)).size!==1)throw Error("face");lr.push(cl[0])};map.push(lr)}
let sig={outer,hole,W,R,map},k=JSON.stringify(sig),m=Wset.find(x=>x.key===k);if(!m){m={key:k,sig,occ:[]};Wset.push(m)}m.occ.push([pos,j]);
}return Wset.map(({sig,occ})=>({sig,occ}));