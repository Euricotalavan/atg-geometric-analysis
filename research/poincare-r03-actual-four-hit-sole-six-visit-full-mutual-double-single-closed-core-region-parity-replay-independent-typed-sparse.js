// Independent C6 full+mutual-double+single selected core using typed rays, dual BFS, sparse parity.
const Comb=[[1,3],[1,5],[3,5]],P=[[0,1],[0,2],[1,2]];
const ray=(r,i,s)=>[r,i,s].join(","),unray=z=>z.split(",").map(Number);
function twin(z){let [r,i,s]=unray(z);return ray(r,(i+(s?5:1))%6,1-s)}
function layout(b,A,M,R){
 let v=Array.from({length:2},()=>Array(6)),h=[0,0,0];
 for(let j=0;j<3;j++){let U=P[j],s=A>>j&1;v[0][2*j]=U[s];v[1][2*j]=U[1-s];h[U[s]]++}
 if(h.every(x=>x===1))return null;
 v[M][b[0]]=3;v[1-M][b[0]]=4;v[1-M][b[1]]=3;v[M][b[1]]=5;
 let k=[1,3,5].find(i=>!b.includes(i));v[0][k]=6;v[1][k]=7;
 let at=Array.from({length:8},()=>[]),home=new Map(),all=[];
 for(let r=0;r<2;r++)for(let i=0;i<6;i++){let a=ray(r,i,0),b=ray(r,i,1);at[v[r][i]].push([a,b]);home.set(a,v[r][i]);home.set(b,v[r][i]);all.push(a,b)}
 let succ=new Map();
 for(let j=0;j<8;j++){let Z=at[j].flat();if(Z.length===4){let u=Z[1];Z[1]=Z[2];Z[2]=u;if(R>>j&1){u=Z[1];Z[1]=Z[3];Z[3]=u}}
 for(let n=0;n<Z.length;n++)succ.set(twin(Z[n]),Z[(n+1)%Z.length]);}
 let face=new Map(),q=[],cycles=[];
 for(let a of all)if(!face.has(a)){
  let d=a,t=0,ls=[];do{if(face.has(d))throw Error("successor");face.set(d,cycles.length);ls.push(d);t+=+(home.get(d)<4);d=succ.get(d)}while(d!==a);
  q.push(t);cycles.push(ls);
 }
 if(q.length!==6)return {ok:0};
 return {ok:1,q,face,adj:[4,5,6,7].map(j=>at[j][0].map(a=>face.get(a)))};
}
function wind(C,outside){
 let vals=[Array(6).fill(null),Array(6).fill(null)];let adj=[[],[],[],[],[],[]];
 for(let r=0;r<2;r++)for(let i=0;i<6;i++){
  let d=ray(r,i,0),a=C.face.get(d),b=C.face.get(twin(d));
  adj[b].push([a,r,1]);adj[a].push([b,r,-1]);
 }
 for(let t=0;t<2;t++){let Q=[outside];vals[t][outside]=0;for(let c=0;c<Q.length;c++){
  let u=Q[c];for(let [v,r,s]of adj[u]){let w=vals[t][u]+(r===t?s:0);if(vals[t][v]===null){vals[t][v]=w;Q.push(v)}else if(vals[t][v]!==w)throw Error("winding relation")}
 }if(Q.length!==6)throw Error("dual");}
 return vals;
}
function tips(C,outside,W){
 let out=[];
 function rec(f,left,excess,t){
  if(f===6){if(left!==0)return;let items=[];for(let u=0;u<6;u++)for(let j=0;j<t[u];j++)items.push(u);
   let perm=new Map();function p(a,used){if(a.length===4){perm.set(a.join(","),a);return}for(let i=0;i<4;i++)if(!used.includes(i))p([...a,items[i]],[...used,i])}p([],[]);
   for(let a of perm.values()){if([0,1].some(minor=>{let k=W.map(w=>a.reduce((x,y,i)=>x+(i===minor?-1:1)*w[y],0));return Math.abs(k[0])===Math.abs(k[1])}))out.push(a)}
   return;
  }
  for(let j=0;j<=left;j++){let ex=f===outside?0:C.q[f]+3*j-4;if(ex<0||ex%2||excess+ex>6)continue;rec(f+1,left-j,excess+ex,[...t,j])}
 }
 rec(0,4,0,[]);return out;
}
const token=(c,a,b)=>[c,a,b].join(":");
function xs(a,b){let s=new Set(a);for(let v of b)if(s.has(v))s.delete(v);else s.add(v);return s}
function key(s){return [...s].sort().join("|")}
function seg(c,r,w,U){let V=[[w,w],[w,w]];V[0][r]=U[0];V[1][r]=U[1];return xs([token(c,...V[0])],[token(c,...V[1])])}
function sing(U,V){let out=[];for(let w=0;w<6;w++)for(let c=0;c<2;c++)for(let d=0;d<2;d++)for(let r=0;r<2;r++)for(let s=0;s<2;s++)out.push(xs(seg(c,r,w,U),seg(d,s,w,V)));return out;}
function doub(U,V){let out=[];for(let c=0;c<2;c++)for(let r=0;r<2;r++){let W=r?[V,U]:[U,V];for(let q=0;q<2;q++)out.push(xs([token(c,W[0][0],W[1][q])],[token(c,W[0][1],W[1][1-q])]))}return out;}
function ends(t,ex){let p=xs([token(0,ex,t[0])],[token(0,ex,t[1])]),e=xs([token(1,ex,t[3])],[token(1,t[2],ex)]);return xs(p,e)}
let rows=[];
for(let b of Comb)for(let a=0;a<8;a++)for(let m=0;m<2;m++)for(let r=0;r<16;r++){
 let C=layout(b,a,m,r);if(!C)continue;if(!C.ok){rows.push([b.join(""),a,m,r,0,0,0,0]);continue}
 let D=doub(C.adj[0],C.adj[1]),S=sing(C.adj[2],C.adj[3]),M=new Map();
 for(let x of D)for(let y of S){let k=key(xs(x,y));M.set(k,(M.get(k)||0)+1)}
 let nt=0,ne=0,np=0;for(let ext=0;ext<6;ext++){let t=tips(C,ext,wind(C,ext));nt+=t.length;if(t.length)ne++;for(let v of t)np+=M.get(key(ends(v,ext)))||0;}
 rows.push([b.join(""),a,m,r,1,ne,nt,np]);
}
return rows;
