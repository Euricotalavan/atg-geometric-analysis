// Independent literal free puncture substitutions before traversal of the genuine three-cap moving graph.
const red=w=>{let z=[];for(const x of w)z.at(-1)===-x?z.pop():z.push(x);return z},neg=w=>w.slice().reverse().map(x=>-x),cat=(...w)=>red(w.flat()),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const word=[1,1,1,2,2,2,1,1,1,-2,-2,-2,-1,-1,-1,-2,-2,-2],unit=[[1],[2],[3]];
let M=unit.map(x=>x.slice()),R=[[],[],[]],lab=[0,1,2];
const apply=w=>cat(...w.map(x=>x>0?M[x-1]:neg(M[-x-1])));
for(let s of word){let i=Math.abs(s)-1,j=i+1,f=unit.map(x=>x.slice()),r=[[],[],[]],l=[0,1,2];[l[i],l[j]]=[l[j],l[i]];
 if(s>0){f[i]=[i+1,j+1,-i-1];f[j]=[i+1];r[i]=[i+1]}else{f[i]=[j+1];f[j]=[-j-1,i+1,j+1];r[j]=[-j-1]}
 let nm=f.map(apply),nr=r.map((w,k)=>cat(apply(w),R[l[k]])),nl=l.map(k=>lab[k]);M=nm;R=nr;lab=nl;
 for(let k=0;k<3;k++)if(!eq(M[k],cat(R[k],[lab[k]+1],neg(R[k]))))throw Error("conjugator");
}
function evaluate(same){let trans=[[1,0,2],[0,2,1],same?[1,0,2]:[2,1,0]],edge=[[0,1,0],[0,0,2],same?[3,4,0]:[3,0,4]];
 function read(w){let p=[],v=[];for(let s=0;s<3;s++){let t=s,z=[];for(let g of w){let i=Math.abs(g)-1;if(g>0){if(edge[i][t])z.push(edge[i][t]);t=trans[i][t]}else{t=trans[i][t];if(edge[i][t])z.push(-edge[i][t])}}p.push(t);v.push(red(z));}return {p,v}}
 let mm=M.map(read),rr=R.map(read),S=trans.map(p=>p.findIndex((x,i)=>x===i)),sing=rr.map((r,i)=>neg(r.v[S[i]]));if(!eq(mm,unit.map(read)))throw Error("puncture");return {lab,M:mm,R:rr,S,sing,lengths:sing.map(x=>x.length)};
}
console.log(JSON.stringify({word,distinct:evaluate(false),same:evaluate(true)}));