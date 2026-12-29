function run(rows,input) {
 // Enumerate triples of arc identities, then require successive segments and consistent exact oriented convex turns.
 const index=new Map(rows.map((r,j)=>[r.idx+"|"+r.ord.map(p=>p.join(",")).join(";"),j]));
 const adj=[];
 for(let r of rows){
   const {o,E}=input[r.idx],pos=Array(10),X=Array.from({length:5},()=>Array(5).fill(-1));o.forEach((v,j)=>pos[v]=j);
   E.forEach(([a,b],j)=>X[a][b]=X[b][a]=j);
   const sign=(a,b)=>(pos[2*b]-pos[2*a]+10)%10<(pos[2*a+1]-pos[2*a]+10)%10?1:-1;
   const edges=[];
   for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){
     let ab=X[a][b],ac=X[a][c],bc=X[b][c];
     if(Math.min(ab,ac,bc)<0)continue;
     // traverse ab -> ac along a; ac -> bc along c; bc -> ab along b.
     const da=r.ord[a].indexOf(ac)-r.ord[a].indexOf(ab),
           dc=r.ord[c].indexOf(bc)-r.ord[c].indexOf(ac),
           db=r.ord[b].indexOf(ab)-r.ord[b].indexOf(bc);
     if(Math.abs(da)!==1||Math.abs(db)!==1||Math.abs(dc)!==1)continue;
     const t1=da*dc*sign(a,c),t2=dc*db*sign(c,b),t3=db*da*sign(b,a);
     if(t1!==t2||t2!==t3)continue;
     let ord=r.ord.map(p=>[...p]);for(let [i,x,y] of [[a,ab,ac],[b,bc,ab],[c,ac,bc]]){let p=ord[i].indexOf(x),q=ord[i].indexOf(y);ord[i][p]=y;ord[i][q]=x}
     let js=[ab,ac,bc].sort((a,b)=>a-b),to=index.get(r.idx+"|"+ord.map(p=>p.join(",")).join(";"));
     if(to===undefined)throw Error("missing flip");
     edges.push({js,to});
   }
   edges.sort((x,y)=>JSON.stringify(x.js).localeCompare(JSON.stringify(y.js)));
   adj.push(edges);
 }
 // independent backward distances from every already excluded arrangement; then lex-selected decreasing path.
 let k=rows.map(r=>r.P.reduce((s,p)=>s+p.v.length-2,0)),d=k.map(v=>v<=4?0:null),pending=true;
 while(pending){pending=false;for(let i=0;i<rows.length;i++)for(let e of adj[i])if(d[e.to]!==null&&(d[i]===null||d[i]>1+d[e.to])){d[i]=1+d[e.to];pending=true}}
 let hist={},out=[];
 for(let i=0;i<rows.length;i++)if(k[i]===5){hist[d[i]===null?"none":d[i]]=(hist[d[i]===null?"none":d[i]]||0)+1;let j=i,path=[];
   while(d[j]!==null&&d[j]>0){let e=adj[j].find(e=>d[e.to]===d[j]-1);path.push(e);j=e.to}
   out.push({i,hit:d[i]===null?null:{i:j,d:d[i],path}});
 }
 return {adj,out,hist,directed:adj.reduce((n,x)=>n+x.length,0)};
}
return run(rows,input);