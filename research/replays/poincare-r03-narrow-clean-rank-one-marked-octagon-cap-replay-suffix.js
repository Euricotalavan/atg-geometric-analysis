
const inv=x=>x.slice().reverse().map(y=>-y);
function free(w){const q=[];for(const x of w)if(q.at(-1)===-x)q.pop();else q.push(x);return q;}
function cyclic(w){const h=free(w);let i=0,j=h.length-1;while(i<j&&h[i]===-h[j]){i++;j--;}return h.slice(i,j+1);}
function rot(w,i){return w.slice(i).concat(w.slice(0,i));}
function eq(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i]);}
function rotation(a,b){
 const w=cyclic(b);return a.length===w.length?a.flatMap((_,i)=>eq(rot(a,i),w)?[i]:[])[0]:undefined;
}
const apply=(M,a)=>free(a.flatMap(i=>i>0?M[i-1]:inv(M[-i-1])));
const tr=(r,i)=>cyclic(r.cusp[i].map(x=>(x&1?-1:1)*r.signs[x>>1]*r.names[x>>1]));
const N=quotient(ns,false),all={},stats={};
for(const [m,Q] of Object.entries(N)){
 const ans=[],hist={};
 for(const [i,t] of Q.p.entries()){
   const a=t.rec,[e,c,d]=[0,1,2].map(j=>v(a.cusp[j],a));
   if(c[0]*d[1]-c[1]*d[0]!==0)continue;
   const u=e.map(x=>x/3),X=[0,1,2].map(j=>tr(a,j));
   ck(u.every(Number.isInteger)&&gcd(...u)===1,"true old octagon integral rank-one direction");
   const short=eq(c,u.map(t=>-t))?1:2;
   ck(eq([c,d][short-1],u.map(t=>-t))&&eq([c,d][2-short],u.map(t=>-2*t)),"actual coherent ordered bigon slope of degree minus one");
   let M,J;
   if(u.every(x=>Math.abs(x)===1)){
     M=[[u[0]],[2*u[1]]];J=M; 
   }else{
     const j=u.findIndex(x=>x!==0),x=(j+1)*u[j],y=2-j;
     ck(Math.abs(u[j])===1&&u[1-j]===0,"actual old signed single active generator");
     for(const s of [-1,1]){
       const u=[[x,s*y],[-s*y]],z=u[0],w=u[1];
       if(rotation(X[0],[...z,...z,...z,...w,...w,...w])==null)continue;
       ck(!M,"exact unique active transverse square sign in old cyclic class");
       M=u;J=[];J[j]=x>0?[1,2]:[-2,-1];J[1-j]=[-s*2];
     }
   }
   ck(M&&[1,2].every(i=>eq(apply(M,J[i-1]),[i])&&eq(apply(J,M[i-1]),[i])),"actual marked Nielsen and inverse on both original free generators");
   const [z,w]=M,er=rotation(X[0],[...z,...z,...z,...w,...w,...w]),cr=rotation(X[short],inv(free(z.concat(w))));
   ck(er!=null&&cr!=null,"literal signed whole old e cyclic word and actual shorter bigon inverse product");
   const kind=z.length===1?"pure":"mixed";hist[kind]=(hist[kind]??0)+t.mult;
   ans.push({i,mult:t.mult,kind,old:X,generators:M,inverse:J,rotationE:er,rotationShort:cr,short,abelian:[e,c,d]});
 }
 ck(ans.length===6&&hist.pure===16&&hist.mixed===32&&Q.tot===1408&&Q.p.length===176,"complete actual narrow clean rank-one word register");
 all[m]=ans;stats[m]=hist;
}

const expectedCap={"012":[[14,"pure",[[1],[2]],2],[41,"pure",[[1],[2]],1],[64,"mixed",[[1,2],[-2]],2],[65,"mixed",[[2,-1],[1]],2],[98,"mixed",[[1,-2],[2]],1],[99,"mixed",[[1,2],[-2]],1]],"021":[[38,"mixed",[[-2,-1],[1]],1],[39,"mixed",[[-2,1],[-1]],1],[100,"pure",[[-1],[-2]],1],[157,"mixed",[[-2,-1],[1]],2],[158,"mixed",[[-2,1],[-1]],2],[161,"pure",[[-1],[-2]],2]]};
for(const [k,u] of Object.entries(all))ck(JSON.stringify(u.map(q=>[q.i,q.kind,q.generators,q.short]))===JSON.stringify(expectedCap[k]),"every actual signed Nielsen basis and marked short bigon matches the frozen old narrow record");
return {stats,all};
