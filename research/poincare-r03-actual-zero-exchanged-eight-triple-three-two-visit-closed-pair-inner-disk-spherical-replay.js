// R660 E-zero t8 C2^3 genuine inner-disk necessary spherical audit A.
function match(L){if(!L.length)return [[]];let a=L[0];return L.slice(1).flatMap(b=>match(L.filter(x=>x!==a&&x!==b)).map(q=>[[a,b],...q]));}
const DEP=match([1,2,3,4,5,6]).filter(m=>m.every(([a,b])=>b!==a+1));
function pword(m){let w=Array(18).fill(-1);for(let k=0;k<m.length;k++){let [a,b]=m[k],x=2*k,y=x+1;w[a-1]=x;w[18-a]=y;if(a%2===b%2){w[b-1]=x;w[18-b]=y;}else{w[b-1]=y;w[18-b]=x;}}for(let j=6;j<12;j++)w[j]=6+j%2;return w;}
const pa=[0,0,1],pb=[1,2,2];
const sg=(a,b)=>(a+1)%3===b?1:-1;
function chart(w,shared,st){
 const vertices=16,D=56,E=28, f=Array(D).fill(-1),dv=Array(D).fill(-1), seg=[],oJ=[],iJ=[],oR=[],iR=[];
 let e=0;function edge(s){seg[e]=s;return 2*e++;}
 // interior actual aJ ordered edges (all eighteen true visits)
 let j0=12,j1=13,r0=14,r1=15;
 for(let j=0;j<=18;j++){let d=edge(j);if(j===0)dv[d]=j0;else oJ[j-1]=d;if(j===18)dv[d+1]=j1;else iJ[j]=d+1;}
 // actual aR middle segment, from its inner circle entry to exit
 for(let j=0;j<=6;j++){let d=edge(j+6);if(j===0)dv[d]=r0;else oR[j+5]=d;if(j===6)dv[d+1]=r1;else iR[j+6]=d+1;}
 let a=edge(-1),b=edge(-1);dv[a]=r0;dv[a^1]=r1;dv[b]=r1;dv[b^1]=r0;
 if(e!==E)throw Error("edge count");
 // literal boundary successor at two inner-circle radial crossings; one inward actual ray.
 function rot(v,ray){for(let i=0;i<ray.length;i++){let d=ray[i];dv[d]=v;f[d^1]=ray[(i+1)%ray.length];}}
 rot(r0,[a,38,b^1]);rot(r1,[b,51,a^1]);rot(j0,[0]);rot(j1,[37]);
 // JJ actual shared physical points; both possible true crossing signs independently
 for(let y=0;y<6;y++){let p=w.flatMap((v,i)=>v===y?[i]:[]);if(p.length!==2)throw Error("JJ");
  let u=[oJ[p[0]],oJ[p[1]],iJ[p[0]],iJ[p[1]]];if(shared>>y&1)u=[u[0],u[3],u[2],u[1]];rot(y,u);
 }
 for(let y=6;y<8;y++){
  let pp=w.flatMap((v,i)=>v===y?[i]:[]),m=st[y-6][0],det=st[y-6][1],A=pa.slice(),B=pb.slice();
  for(let j=0;j<3;j++)if(m>>j&1)[A[j],B[j]]=[B[j],A[j]];
  let s=A.reduce((n,a,j)=>n+sg(a,B[j]),0);if(Math.abs(s)===3)return null;let R=[[],[],[]];
  for(let j=0;j<3;j++){let q=pp[j],a=A[j],b=B[j],n=3-a-b,v=-sg(a,b);R[a].push({o:oR[q],i:iR[q],n,s:v});R[b].push({o:oJ[q],i:iJ[q],n,s:v});}
  for(let v=0;v<3;v++){let [x,b]=R[v],d=sg(x.n,b.n)*x.s*b.s*(det?-1:1),r=[x.o,b.o,x.i,b.i];if(d<0)[r[1],r[3]]=[r[3],r[1]];rot(6+3*(y-6)+v,r);}
 }
 if(f.some(x=>x<0)||dv.some(x=>x<0))throw Error("missing dart");
 const adj=Array.from({length:vertices},()=>[]);for(let i=0;i<E;i++){let v=dv[2*i],u=dv[2*i+1];adj[v].push(u);adj[u].push(v);}
 let root=new Set([r0]),todo=[r0];while(todo.length){for(let u of adj[todo.pop()])if(!root.has(u)){root.add(u);todo.push(u);}}
 if(root.size!==vertices)return {connected:false};
 let used=new Set,faces=[];for(let d=0;d<D;d++)if(!used.has(d)){let F=[],x=d;do{if(used.has(x))throw Error("rotation");used.add(x);F.push(x);x=f[x];}while(x!==d);faces.push(F);}
 return {connected:true,sphere:vertices-E+faces.length===2,faces:faces.length};
}
function run(){let T=[];for(let m of DEP){let w=pword(m),n=0,conn=0,sphere=0,hist={};for(let a=0;a<64;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){let s=[[b%8,b>>3],[c%8,c>>3]],R=chart(w,a,s);if(!R)continue;n++;if(!R.connected)continue;conn++;hist[R.faces]=(hist[R.faces]||0)+1;if(!R.sphere)continue;sphere++;}T.push({m,w,n,conn,sphere,hist});}return T;}

const R=run();
for(const row of R)console.log(JSON.stringify(row));
console.log(JSON.stringify({profiles:R.length,charts:R.reduce((a,r)=>a+r.n,0),connected:R.reduce((a,r)=>a+r.conn,0),sphere:R.reduce((a,r)=>a+r.sphere,0)}));
