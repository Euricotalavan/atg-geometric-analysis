function run(mode,r,eq){
 let L=2*r+1,R=L+1+(mode===2?2:0),sg=Array.from({length:R},(_,i)=>i<=L?i%2:i===L+1?1:0);
 let ps=[];for(let i=0;i<L;i++)ps.push([i,i+1]);if(mode===1){ps.push([0,L]);ps.push([0,L])}else{ps.push([0,L+1]);ps.push([0,L+1]);ps.push([L+2,L]);ps.push([L+2,L])}
 let U=ps.length;if(eq)ps.push([0,L]);let K=ps.length,DD=4*K+2*R,DD2=DD+2*R,V=K+2*R,E=DD/2,goal=E-V+2;
 function perm(a){return a.length?a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(q=>[x,...q])):[[]]}
 let choices=[];for(let i=0;i<R;i++){let u=ps.slice(0,U).flatMap((p,j)=>p.includes(i)?[j]:[]),a=perm(u);if(i===0)a=a.filter(w=>w.indexOf(L)<w.indexOf(L+1));if(mode===2&&i===L)a=a.filter(w=>w.indexOf(L+2)<w.indexOf(L+3));if(eq&&(i===0||i===L))a=a.map(w=>[w[0],w[1],U,w[2]]);choices.push(a)}
 let mate=new Int16Array(DD2),rot=new Int16Array(DD2),F=new Int8Array(DD2),order=[],edgeD=new Int16Array(DD),Dedge=new Int16Array(DD2),edSign=new Int8Array(E),requirements=[[],[]],wordsTest=0,total=0,planar=0,outer=0,par=0,rows=[];
 let leafR=i=>4*K+2*i,leafT=i=>leafR(i)+1;
 function setpair(a,b){mate[a]=b;mate[b]=a}
 function setrot(a,b,c){rot[a]=b;rot[b]=c;rot[c]=a}
 function scan(n){F.fill(-1);let count=0;for(let d=0;d<n;d++)if(F[d]<0){let q=d;do{F[q]=count;q=rot[mate[q]]}while(q!==d);count++}return count}
 function wordtest(){
  wordsTest++;let cur=0;requirements=[[],[]];let tipFace=[];
  for(let i=0;i<R;i++){let w=order[i],s=sg[i],e0=cur;let a=leafR(i);for(let j=0;j<=w.length;j++){let b=j===w.length?leafT(i):4*w[j]+s;setpair(a,b);edgeD[2*cur]=a;edgeD[2*cur+1]=b;Dedge[a]=2*cur;Dedge[b]=2*cur+1;edSign[cur]=s;cur++;if(j<w.length)a=4*w[j]+2+s}
   requirements[s].push({edges:[e0],need:1});
   let a1=ps[w[0]].find(v=>v!==i),a2=ps[w[1]].find(v=>v!==i);if(a1===a2)requirements[s].push({edges:[e0+1],need:1});
   if(i===0||i===L)requirements[s].push({edges:eq?[e0+2,e0+3]:[e0+2],need:0})
  }
  for(let i=0;i<R;i++){rot[leafR(i)]=leafR(i);rot[leafT(i)]=leafT(i)}
  for(let mask=0;mask<1<<K;mask++){
   total++;for(let i=0;i<K;i++){let d=mask>>i&1?3:1;for(let j=0;j<4;j++)rot[4*i+j]=4*i+((j+d)&3)}
   if(scan(DD)!==goal)continue;planar++;let root=mate[leafR(0)],of=F[root];let valid=true;for(let i=1;i<R;i++)if(F[mate[leafR(i)]]!==of){valid=false;break}if(!valid)continue;outer++;
   let rim=[],q=rot[mate[root]];while(true){let v=mate[q];if(v>=4*K&&(v-4*K)%2===0)rim.push((v-4*K)/2);if(q===root)break;q=rot[v]}
   if(rim.length!==R||rim.at(-1)!==0)throw Error("rim");
   // Build the genuine physical rim circle explicitly with new darts. Restore leaf rotations after testing.
   for(let i=0;i<R;i++){setpair(DD+2*i,DD+2*i+1);setrot(leafR(rim[i]),DD+2*((i+R-1)%R)+1,DD+2*i)}
   let nf=scan(DD2),bad=F[DD];if(nf!==goal+R||!Array.from({length:R},(_,i)=>DD+2*i).every(d=>F[d]===bad))throw Error("rim planar");
   let nfReal=nf-1,candidates=Array.from({length:nf},(_,i)=>i).filter(i=>i!==bad),adj=[[],[]];for(let s=0;s<2;s++)adj[s]=Array.from({length:nf},()=>[]);
   for(let e=0;e<E;e++){let a=F[edgeD[2*e]],b=F[edgeD[2*e+1]],s=edSign[e];if(a===b)continue;adj[s][a].push([b,e]);adj[s][b].push([a,e])}
   for(let s=0;s<2;s++){
    let start=F[leafT(s===0?0:L)],A=adj[s];if(A.reduce((z,a)=>z+a.length,0)!==2*(nfReal-1))throw Error("dual edge count");
    for(let {edges,need} of requirements[s]){let value=new Uint8Array(nf);for(let e of edges){let seen=new Uint8Array(nf),stack=[start];seen[start]=1;while(stack.length){let a=stack.pop();for(let [b,f] of A[a])if(f!==e&&!seen[b]){seen[b]=1;stack.push(b)}}for(let v of candidates)if(!seen[v])value[v]^=1}
      candidates=candidates.filter(v=>value[v]===need);if(!candidates.length)break;
    }if(!candidates.length)break;
   }
   if(candidates.length){par++;let facecode=v=>Array.from({length:DD},(_,d)=>d).filter(d=>F[edgeD[d]]===v).join(",");rows.push({w:order.map(x=>x.slice()),mask,rim:rim.slice(),dest:candidates.map(facecode).sort()})}
   for(let i=0;i<R;i++)rot[leafR(i)]=leafR(i);

  }
 }
 function recurse(i){if(i===R){wordtest();return}for(let w of choices[i]){order[i]=w;recurse(i+1)}}
 recurse(0);return{mode,r,eq,R,U,K,wordn:wordsTest,total,planar,outer,par,rows}
}