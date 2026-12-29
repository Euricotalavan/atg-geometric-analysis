 const V=x=>x/3|0,K=x=>x%3,slot=(v,k)=>3*v+k,trans=(x,j,y)=>(K(y)+3-(j-K(x)+3)%3)%3;
 function exp(orders,ends){let off=[0];for(let o of orders)off.push(off.at(-1)+o.length);let lo=Array(3*off.at(-1)).fill(-1);for(let v=0;v<orders.length;v++)for(let j=0;j<orders[v].length;j++){let a=off[v]+j,b=off[v]+(j+1)%orders[v].length;lo[3*a+1]=3*b+2;lo[3*b+2]=3*a+1;let e=orders[v][j],w=ends[e].find(x=>x!==v),l=orders[w].indexOf(e);lo[3*a]=3*(off[w]+l)}return lo}
 function lo310(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<[3,1,3,1][i];j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
 function lo211(){let ends=[],E=Array.from({length:4},()=>Array.from({length:4},()=>[]));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=0;k<((i===0&&j===1)||(i===2&&j===3)?2:1);k++){E[i][j].push(ends.length);E[j][i].push(ends.length);ends.push([i,j])}let rot=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];return exp(rot.map((r,i)=>r.flatMap(j=>i<j?E[i][j]:[...E[i][j]].reverse())),ends)}
 function cube(){return exp([[0,1,2,3],[3,2,1,0]],Array.from({length:4},()=>[0,1]))}
 function combine(a,b){return a.concat(b.map(x=>a.length+x))}
 function rings(lo){let seen=new Set(),F=[];for(let i=0;i<lo.length;i++)if(!seen.has(i)){let a=[],x=i;do{seen.add(x);a.push(x);let y=lo[x];x=slot(V(y),(K(y)+2)%3)}while(x!==i);F.push({side:a,edge:a.map(x=>Math.min(x,lo[x])),slot:a.map(x=>slot(V(x),(K(x)+2)%3)),id:F.length})}return F}
 function mid(lo,M,I){
 let idx=new Map(I.map((x,i)=>[x,i])),N=2*I.length,h0=Array(N),h1=Array(N),e0=Array(N),C=Array(N);
 for(let i=0;i<I.length;i++)for(let p=0;p<2;p++){let x=I[i],j=(K(x)+1+p)%3,a=slot(V(x),3-K(x)-j),b=lo[a],y=slot(V(b),trans(a,K(x),b)),d=(trans(a,j,b)-K(y)+3)%3-1,l=idx.get(y);if(l===undefined||d<0||d>1)return null;h0[2*i+p]=2*l+d;e0[2*i+p]=Math.min(a,b);C[2*i+p]=3*x+j;let w=M[x],q=idx.get(w),f=(trans(x,j,w)-K(w)+3)%3-1;if(q===undefined||f<0||f>1)return null;h1[2*i+p]=2*q+f}
 let seen=new Set(),F=[];for(let i=0;i<N;i++)if(!seen.has(i)){let c=[],x=i;do{if(seen.has(x))return null;seen.add(x);c.push(x);x=h0[x];if(seen.has(x))return null;seen.add(x);c.push(x);x=h1[x]}while(x!==i);F.push({codes:c.map(x=>C[x]),ids:c.filter((_,i)=>!(i%2)).map(x=>e0[x]),sides:c.filter((_,i)=>!(i%2)).map(x=>[C[x],C[h0[x]]])})}return F;
 }
function perm(a){if(!a.length)return[[]];let r=[];for(let i=0;i<a.length;i++)for(let b of perm(a.filter((_,j)=>j!==i)))r.push([a[i],...b]);return r}
function caps(M,C){
 let map=new Map();for(let s of C){let x=s/3|0,j=s%3,o=3-K(x)-j,z=slot(V(x),o);if(!map.has(z))map.set(z,[]);map.get(z).push(x)}
 if([...map.values()].some(a=>a.length!==2||a[0]===a[1]))return null;
 let unused=new Set(map.keys()),out=[];
 while(unused.size){let z=unused.values().next().value,start=z,x=map.get(z)[0],first=x,c=[];
 do{if(!unused.has(z))return null;unused.delete(z);let y=M[x];if(y<0)return null;let w=slot(V(y),trans(x,K(z),y));if(!map.has(w)||!map.get(w).includes(y))return null;c.push([z,Math.min(x,y)]);x=map.get(w).find(a=>a!==y);z=w}while(z!==start||x!==first);out.push(c)}
 return out;
}
function typ(c){let vs=c.map(x=>V(x[0])),es=c.map(x=>x[1]);if(c.length!==4)return"bad";if(new Set(vs).size===4&&new Set(es).size===4)return"C";if(new Set(vs).size===2&&new Set(es).size===3&&[...new Set(vs)].every(v=>vs.filter(x=>x===v).length===2)&&es.filter(e=>es.filter(x=>x===e).length===2).length===2)return"D";return"bad"}
function partialUpper(M){
 let N=M.length/3,adj=Array.from({length:N},()=>[]);for(let x=0;x<M.length;x++){let y=M[x];if(y>=0&&x<y){adj[V(x)].push(V(y));adj[V(y)].push(V(x))}}
 let seen=new Set();for(let v=0;v<N;v++)if(!seen.has(v)&&adj[v].length){let q=[v],loops=0,par=false;seen.add(v);for(let i=0;i<q.length;i++){let x=q[i],a=adj[x],n=a.filter(y=>y===x).length;if(n>2)return false;if(n)loops++;let z=a.filter(y=>y!==x);if(new Set(z).size!==z.length)return false;if(n&&z.length>1)return false;for(let y of z)if(!seen.has(y)){seen.add(y);q.push(y)}}if(loops&&q.length>2)return false;if(!loops&&q.length>8)return false;
 // ordinary cube any connected no-loop subgraph bipartite; if no loops, could be dumbbell bridge on two verts, also bipartite.
 let col=new Map([[v,0]]);for(let x of q)for(let y of adj[x])if(y!==x){if(!col.has(y))col.set(y,1-col.get(x));else if(col.get(y)===col.get(x))return false}
 }
 return true;
}


function signedOK(S,Tedge,mode,full=false){
let F=S.F,N=S.n,frames=1+(N-16)/8;
let orient=Array(F.length).fill(0),start=[0,...Array.from({length:frames-1},(_,j)=>10+6*j)];
function edge(f,u,v){return f.some((x,j)=>x===u&&f[(j+1)%f.length]===v)}
let byV=Array.from({length:N},()=>[]);F.forEach((f,i)=>f.forEach(v=>byV[v].push(i)));
for(let i of start){orient[i]=1;let q=[i];for(let k=0;k<q.length;k++){let f=q[k],a=F[f];for(let j=0;j<a.length;j++){let u=a[j],v=a[(j+1)%a.length],g=byV[u].find(h=>h!==f&&byV[v].includes(h)&& (edge(F[h],u,v)||edge(F[h],v,u)));if(g===undefined)throw"edge";let s=(edge(F[g],u,v)?-1:1)*orient[f];if(!orient[g]){orient[g]=s;q.push(g)}else if(orient[g]!==s)throw"orient"}}}
let list=[];for(let mask=0;mask<1<<frames;mask++){let nb=Array.from({length:N},()=>new Map);F.forEach((f,i)=>{let frame=Math.floor((f[0]-16)/8)+1;if(f[0]<16)frame=0;let a=orient[i]*(mask>>frame&1?-1:1)>0?f:f.slice().reverse();for(let j=0;j<a.length;j++){let v=a[j],p=a[(j+a.length-1)%a.length],q=a[(j+1)%a.length];nb[v].set(p,q)}});let ord=nb.map(m=>{let u=Math.min(...m.keys()),v=m.get(u),w=m.get(v);if(m.get(w)!==u)throw"ring";return[u,v,w]}),lo=ord.flatMap((a,v)=>a.map(w=>3*w+ord[w].indexOf(v)));
let slots=F.map(f=>Object.fromEntries(f.map((v,j)=>[v,3*v+ord[v].findIndex(w=>w!==f[(j+1)%f.length]&&w!==f[(j+f.length-1)%f.length])]))),M=Array(3*N).fill(-1);
for(let[a,b]of Tedge){let x=slots[a<8?8:9][a],y=slots[b<8?8:9][b];M[x]=y;M[y]=x}for(let f=0;f<F.length;f++)if(S.M[f]>f){let g=S.M[f],m=S.maps[f];for(let j=0;j<F[f].length;j++){let x=slots[f][F[f][j]],y=slots[g][m[j]];M[x]=y;M[y]=x}}
let tt=mid(lo,M,Object.values(slots[8]).concat(Object.values(slots[9])));if(!tt||tt.map(f=>f.codes.length).sort().join()!=="4,4,4,4,8,8")continue;
let I=M.map((x,i)=>x>=0?i:-1).filter(i=>i>=0),nn=mid(lo,M,I);if(!nn)continue;
let data=[];let loc=new Map(nn.flatMap((f,i)=>f.codes.map(c=>[c,i]))),Tset=new Set(tt.flatMap(f=>f.codes)),TO=new Set(nn.map((f,i)=>f.codes.length===8&&f.codes.every(c=>Tset.has(c))?i:-1).filter(i=>i>=0)),TS=new Set(nn.map((f,i)=>f.codes.length===4&&f.codes.every(c=>Tset.has(c))?i:-1).filter(i=>i>=0));
if(TO.size!==2||TS.size!==4)continue;
let opp=s=>{let x=s/3|0,j=s%3;return 3*slot(V(x),j)+K(x)},vis=new Set,good=true,Wcount=0,Ucounts=[];
for(let i=0;i<nn.length;i++)if(!vis.has(i)){let q=[i],closed=true;vis.add(i);for(let k=0;k<q.length;k++)for(let c of nn[q[k]].codes){let j=loc.get(opp(c));if(j===undefined){closed=false;continue}if(!vis.has(j)){vis.add(j);q.push(j)}}let o=q.filter(j=>TO.has(j)).length,b=q.filter(j=>TS.has(j)).length;if(o){if(o!==2||b!==0||!closed||q.length!==6){good=false;break}Wcount++}else if(b){if(!closed||q.length!==4||b>2){good=false;break}Ucounts.push(b)}if(closed){let C=q.flatMap(j=>nn[j].codes),cc=caps(M,C);if(!cc){good=false;break}let e=C.length/4;if(q.length-e+cc.length!==2||cc.some(c=>c.length!==1&&typ(c)==="bad")){good=false;break}data.push({o,b,cc})}}
if(!good||Wcount!==1||Ucounts.sort().join()!==(mode===0?"1,1,2":"1,1,1,1"))continue;
if(full&&M.some(v=>v<0))throw"full mismatch";list.push({mask,lo,M,slots,data})}
return list}

let F0=Array.from({length:8},(_,i)=>[i,(i+1)%8,8+(i+1)%8,8+i]).concat([[0,1,2,3,4,5,6,7],[8,9,10,11,12,13,14,15]]),cubeFaces=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]],mod=(x,n)=>(x%n+n)%n;
function check(ed,n){let A=Array.from({length:n},()=>[]);for(let[a,b]of ed){A[a].push(b);A[b].push(a)}if(A.some(x=>x.length>3))return null;let C=Array(n).fill(-1),co=[],mk=0;for(let i=0;i<n;i++)if(C[i]<0){let c=[i],mark=false,clr=Array(n).fill(-1);C[i]=co.length;clr[i]=0;for(let k=0;k<c.length;k++){let v=c[k],L=A[v].filter(w=>w===v).length,O=A[v].filter(w=>w!==v);if(L>2||new Set(O).size!==O.length||L&&O.length>1)return null;if(L)mark=true;for(let w of O){if(C[w]<0){c.push(w);C[w]=C[i];clr[w]=1-clr[v]}else if(clr[v]===clr[w])return null}}if(mark&&c.length>2||!mark&&c.length>8)return null;let full=c.every(v=>A[v].length===3);if(full&&(mark&&(c.length!==2||c.some(v=>!A[v].includes(v)))||!mark&&c.length!==8))return null;if(mark)mk++;if(mk>4)return null;
if(!mark&&c.length>2){let order=c.slice().sort((a,b)=>A[b].length-A[a].length),mp=Array(n).fill(-1);function emb(k,used){if(k===order.length)return true;let v=order[k];for(let z=0;z<8;z++)if(!(used>>z&1)&&A[v].every(w=>mp[w]<0||[1,2,4].includes(z^mp[w]))){mp[v]=z;if(emb(k+1,used|1<<z))return true;mp[v]=-1}return false}mp[order[0]]=0;if(!emb(1,1))return null}
co.push({c,mark,full,degs:c.map(v=>A[v].length).sort()})}return{A,C,co,mk}}
function partner(S,f,g,m){if(f===g||S.F[f].length!==4||S.F[g].length!==4)return null;let e=S.F[f],t=S.F[g];if(S.M[f]>=0||S.M[g]>=0){if(S.M[f]!==g||S.M[g]!==f||S.maps[f].some((v,j)=>v!==m[j]))return null;return S}let M=S.M.slice(),maps=S.maps.slice(),ed=S.ed.slice();M[f]=g;M[g]=f;maps[f]=m;maps[g]=t.map(v=>e[m.indexOf(v)]);for(let j=0;j<4;j++)ed.push([e[j],m[j]]);let T=check(ed,S.n);return T?{...S,M,maps,ed,T}:null}
function append(S){let n=S.n,F=S.F.concat(cubeFaces.map(f=>f.map(v=>v+n))),M=S.M.concat(Array(6).fill(-1)),maps=S.maps.concat(Array(6).fill(null));return {...S,n:n+8,F,M,maps}}
function nbr(S,f,u,v){for(let i=0;i<S.F.length;i++)if(i!==f){let a=S.F[i];if(a.some((x,j)=>x===u&&a[(j+1)%a.length]===v||x===v&&a[(j+1)%a.length]===u))return i}throw"nbr "+f+" "+u+" "+v}
function force(S,U){for(let [[f,a,b],[g,c,d]]of U){let F=S.M[f],G=S.M[g];if(F<0||G<0)throw"open R";let [u,v]=[S.maps[f][S.F[f].indexOf(a)],S.maps[f][S.F[f].indexOf(b)]], [w,z]=[S.maps[g][S.F[g].indexOf(c)],S.maps[g][S.F[g].indexOf(d)]];let H=nbr(S,F,u,v),J=nbr(S,G,w,z);if(H===J||S.F[H].length!==4||S.F[J].length!==4)return null;let E=S.F[H],B=S.F[J],i=E.indexOf(u),j=E.indexOf(v),k=B.indexOf(z),l=B.indexOf(w),sg=[1,-1].find(s=>mod(k+s*(j-i),4)===l);if(sg===undefined)return null;let m=E.map((_,n)=>B[mod(k+sg*(n-i),4)]);S=partner(S,H,J,m);if(!S)return null}return S}

function rankA(M){let a=M.map(r=>r.map(x=>x&1)),p=0;for(let j=0;j<a[0].length&&p<a.length;j++){let i=a.findIndex((r,k)=>k>=p&&r[j]);if(i<0)continue;[a[p],a[i]]=[a[i],a[p]];for(let k=p+1;k<a.length;k++)if(a[k][j])for(let l=j;l<a[0].length;l++)a[k][l]^=a[p][l];p++}return p}
function rankDiag(Z,F){let{lo,M,slots,data}=Z,N=M.length/3,label=Array(N);
for(let i of [0,...Array.from({length:(N-16)/8},(_,j)=>16+8*j)]){label[i]=[0,1,2];let q=[i];for(let u of q)for(let k=0;k<3;k++){let x=slot(u,k),y=lo[x],w=V(y),L=[];for(let j=0;j<3;j++)L[trans(x,j,y)]=label[u][j];if(!label[w]){label[w]=L;q.push(w)}else if(label[w].join()!=L.join())return{mask:Z.mask,kind:"coherent-bad"}}}
let fm=new Map(slots.flatMap((m,i)=>Object.values(m).map(x=>[x,i]))),cols=slots.map((m,i)=>{let x=m[F[i][0]];return [0,1,2].filter(j=>j!==K(x)).map(j=>label[V(x)][j])});
let ce=e=>{let k=K(e),v=V(e),lab=label[v][k];return [1,2].map(j=>{let i=fm.get(slot(v,(k+j)%3));return 2*i+cols[i].indexOf(lab)})};
let rows=data.map(bank=>({o:bank.o,cc:bank.cc.map(c=>c.map(([z])=>Math.min(z,lo[z])).sort((a,b)=>a-b)).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))})),W=rows.find(r=>r.o===2);if(!W||W.cc.length!==4||rows.some(r=>r!==W&&r.cc.length!==2))return{mask:Z.mask,kind:"roster-bad"};
let R=rows.filter(r=>r!==W).map(r=>r.cc[0]).concat(W.cc.slice(0,3)).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))),g=R.length,mt=R.map(r=>{let a=Array(2*F.length).fill(0);for(let e of r)for(let x of ce(e)){if(x<0)throw"co-core";a[x]++}return a});return{mask:Z.mask,kind:"rank",g,rank:rankA(mt),matrix:mt}}
function finish(S,R,data){if(!R.length){if(S.T.mk!==4)return{kind:"closed-wrong-marks",marked:S.T.mk};let r=data.map(z=>rankDiag(z,S.F));return{kind:r.every(z=>z.kind!=="rank"||z.rank<z.g-2)?"rank-veto":"open-full",r}}
if(S.T.mk)return{kind:"unresolved"};let P=S.T.co.filter(c=>!c.full);if(P.length&&P.every(c=>!c.mark&&c.c.length===4&&c.c.every(v=>S.T.A[v].length===2)))return{kind:"pure-C4"};
if(R.length===2&&P.length===2){let A=P.find(c=>c.c.length===6),B=P.find(c=>c.c.length===2),p=R[0],q=R[1],common=S.F[p].filter(v=>S.F[q].includes(v));if(A&&B&&p>=10&&q>=10&&Math.floor((p-10)/6)===Math.floor((q-10)/6)&&common.length===2&&B.c.every(v=>common.includes(v)&&S.T.A[v].length===1)&&S.F[p].concat(S.F[q]).filter(v=>!common.includes(v)).every(v=>A.c.includes(v)&&S.T.A[v].length===2)&&A.c.filter(v=>S.T.A[v].length===2).length===4)return{kind:"A6B2"}}
return{kind:"unresolved"}}

function runExt(rows){let hist={},stat={seeds:rows.length,rec:0,all:0,force:0,final:0},out=[],uniq=new Map;for(let r of rows){let S={F:F0,M:r.M.concat([-2,-2]),maps:r.maps.concat([null,null]),n:16,ed:r.ed,T:check(r.ed,16)};if(!S.T)continue;
function rec(S){stat.rec++;let f=r.R.find(i=>S.M[i]<0);if(f===undefined){stat.all++;S=force(S,r.US);if(!S)return;stat.force++;let masks=signedOK(S,r.ed.slice(0,8),r.mode).map(x=>x.mask);if(!masks.length)return;stat.signed=(stat.signed||0)+1;let R=S.M.map((v,i)=>v===-1?i:-1).filter(i=>i>=0),parts=S.T.co.filter(c=>!c.full).map(c=>(c.mark?"M":"C")+c.c.length+":"+c.degs.join("")).sort(),k=R.length+"|"+(S.n-16)/8+"|"+S.T.co.filter(c=>c.full&&c.mark).length+"|"+parts.join(",");hist[k]=(hist[k]||0)+1;let code=R.join(",")+'|'+S.M.join(',')+'|'+JSON.stringify(S.maps)+'|'+r.ed.slice(0,8).map(([a,b])=>a<b?a+','+b:b+','+a).sort().join(';')+'|'+S.ed.map(([a,b])=>a<b?a+','+b:b+','+a).sort().join(';');if(!uniq.has(code)){let z={n:S.n,open:R,ed:S.ed,M:S.M,maps:S.maps,Tedge:r.ed.slice(0,8),mode:r.mode,masks};uniq.set(code,z);out.push(z)}return}
for(let g=0;g<S.F.length;g++)if(g!==f&&S.M[g]===-1){for(let sg of [1,-1])for(let k=0;k<4;k++){let m=S.F[g].map((_,j)=>S.F[g][mod(k+sg*j,4)]),P=partner(S,f,g,m);if(P)rec(P)}}
let P=append(S);P=partner(P,f,S.F.length,P.F[S.F.length]);if(P)rec(P)}
rec(S)}out.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));return{stat,hist,out}}
function runForced(rows){let hist={},out=[],uniq=new Map,stat={seeds:rows.length,rec:0,closed:0,open:0};for(let row of rows){let {n,open,ed,M,maps,Tedge,mode}=row,F=F0.slice();for(let a=16;a<n;a+=8)F.push(...cubeFaces.map(f=>f.map(v=>a+v)));let S={F,n,ed,T:check(ed,n),M,maps};if(!S.T)continue;function rec(S){stat.rec++;let R=S.M.map((v,i)=>v===-1?i:-1).filter(i=>i>=0);let f=R.find(i=>S.F[i].some(v=>{let c=S.T.co[S.T.C[v]];return c.c.length===8||c.mark&&c.c.length===2}));if(f!==undefined){for(let g of R)if(g!==f)for(let sg of [1,-1])for(let k=0;k<4;k++){let m=S.F[g].map((_,j)=>S.F[g][mod(k+sg*j,4)]),P=partner(S,f,g,m);if(P)rec(P)}return}let data=signedOK(S,Tedge,mode,!R.length),masks=data.map(x=>x.mask);if(!masks.length)return;if(!R.length){stat.closed++}else stat.open++;
let parts=S.T.co.filter(c=>!c.full).map(c=>(c.mark?"M":"C")+c.c.length+":"+c.degs.join("")).sort(),k=R.length+"|"+(S.n-16)/8+"|"+S.T.co.filter(c=>c.full&&c.mark).length+"|"+parts.join(",");hist[k]=(hist[k]||0)+1;let code=R.join(",")+'|'+S.M.join(',')+'|'+JSON.stringify(S.maps)+'|'+S.ed.map(([a,b])=>a<b?a+','+b:b+','+a).sort().join(';');if(!uniq.has(code)){let z={n:S.n,open:R,ed:S.ed,M:S.M,maps:S.maps,Tedge,mode,masks,diagnose:finish(S,R,data)};uniq.set(code,z);out.push(z)}}rec(S)}out.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));return{stat,hist,out}}
let x=runExt(rows),y=runForced(x.out);return{x,y}