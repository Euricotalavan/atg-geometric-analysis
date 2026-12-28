// Independently recompute Artin lower access and evaluate in filled graph with actual tree E1,E2 collapsed.
const red=w=>{let z=[];for(const g of w)z.at(-1)===-g?z.pop():z.push(g);return z},neg=w=>w.slice().reverse().map(g=>-g),cat=(...w)=>red(w.flat());
const t=[[1,0,2],[0,2,1],[1,0,2],[2,1,0]],U=[-2,1,2],V=[-3,2,2,2,3],word=[...U,...V,...neg(U),...neg(V)],roots=t.map(p=>p.findIndex((x,s)=>x===s));
let M=t.map((_,i)=>[i+1]),R=t.map(()=>[]),lab=[0,1,2,3];for(const s of word){const i=Math.abs(s)-1,j=i+1;let A=M[i],B=M[j],a=R[i],b=R[j];if(s>0){M[i]=cat(A,B,neg(A));M[j]=A;R[i]=cat(A,b);R[j]=a;}else{M[i]=B;M[j]=cat(neg(B),A,B);R[i]=b;R[j]=cat(neg(B),a);}[lab[i],lab[j]]=[lab[j],lab[i]];}
if(JSON.stringify(lab)!==JSON.stringify([0,1,2,3]))throw Error("not pure");
function evaluate(w,s){let out=[],p=s;for(const g of w){const i=Math.abs(g)-1,q=t[i][p];if(q!==p){const sign=p<q?1:-1;out.push(sign*(i+1));}p=q;}return {p,out:red(out)};}
const filled=R.map((w,i)=>{let r=evaluate(w,roots[i]);if(r.p!==roots[i])throw Error("not closed");return r.out;});
const words=R.map((w,i)=>{let r=roots[i],z=[];for(const g of w){const j=Math.abs(g)-1,s=t[j][r];if(r!==s&&j>1)z.push((r<s?1:-1)*(j-1));r=s;}if(r!==roots[i])throw Error("not closed");return red(z)});
console.log(JSON.stringify({roots,filled,words}));