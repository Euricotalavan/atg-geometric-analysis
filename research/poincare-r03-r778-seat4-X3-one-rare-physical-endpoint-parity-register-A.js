return function(){
 const types=[{p:2,n:2,R:[[0,0],[0,1],[1,0]]},{p:2,n:3,R:[[0,0],[0,1],[1,2]]},{p:3,n:2,R:[[0,0],[1,0],[2,1]]},{p:3,n:3,R:[[0,0],[1,1],[2,2]]}];
 const rank=(M,n)=>{let a=M.map(x=>x>>>0),r=0;for(let j=0;j<n;j++){let k=r;while(k<a.length&&!((a[k]>>>j)&1))k++;if(k===a.length)continue;[a[r],a[k]]=[a[k],a[r]];for(let i=r+1;i<a.length;i++)if((a[i]>>>j)&1)a[i]^=a[r];r++;}return r;};
 const even=x=>{let p=0;while(x){p^=1;x&=x-1;}return !p;};
 const out=[];
 for(const t of types){const {p,n,R}=t,Rset=new Set(R.map(([i,j])=>i*n+j));let perm=0,valid=0,cycles=0,assign=0,coverfail=0,parfail=0,rankfail=0,surv=0,records=[],hist={};
  const V=[{s:0,a:-1,r:true},{s:1,a:-1,r:true},...Array.from({length:p},(_,a)=>({s:0,a,r:false})),...Array.from({length:n},(_,a)=>({s:1,a,r:false}))];
  function check(seq){perm++;let opts=[];for(let i=0;i<seq.length;i++){let a=seq[i],b=seq[(i+1)%seq.length];if(a.r||b.r){if(a.s===b.s)return;opts.push([0]);}else if(a.s===b.s)opts.push([1]);else opts.push([0,2]);}valid++;
   const gaps=[];
   function rec(i){if(i<opts.length){for(let k of opts[i]){gaps.push(k);rec(i+1);gaps.pop();}return;}
    cycles++;let c=[];for(let i=0;i<seq.length;i++){c.push({...seq[i]});for(let k=0;k<gaps[i];k++)c.push({s:seq[i].s^((k+1)&1),a:-2,r:false});}
    let P=0,N=0;for(let a of c){if(a.r)continue;if(a.s===0)a.idx=a.a>=0?a.a:p+P++;else a.idx=a.a>=0?a.a:n+N++;}
    let m=p+P,nn=n+N;if(m!==nn)throw Error("balance");let E=Array(m).fill(0);
    for(let i=0;i<c.length;i++){let a=c[i],b=c[(i+1)%c.length];if(a.s===b.s)throw Error("alternation");if(a.r||b.r)continue;let x=a.s===0?a:b,y=a.s===1?a:b;E[x.idx]|=(1<<y.idx);}
    let off=[];for(let i=0;i<p;i++)for(let j=0;j<n;j++)if(((E[i]>>>j)&1)&&!Rset.has(i*n+j))off.push([i,j]);
    let list=[...R,...off],q=[];
    function ass(k){if(k<list.length){for(let x=0;x<=(k<R.length?2:1);x++){q.push(x);ass(k+1);q.pop();}return;}
     assign++;let U=[];for(let k=0;k<list.length;k++)if(q[k])U.push(list[k]);for(let i=0;i<p;i++)for(let j=0;j<n;j++)if(U.every(([a,b])=>a===i||b===j)){coverfail++;return;}
     let M=E.slice();for(let k=0;k<list.length;k++)if(q[k]&1){let [i,j]=list[k];M[i]^=1<<j;}
     let xor=M.reduce((a,b)=>a^b,0);if(xor||M.some(x=>!even(x)||x===0)){parfail++;return;}
     if(rank(M,m)!==m-1){rankfail++;return;}
     surv++;let hh=((seq[1].r||seq[seq.length-1].r)?'adj':'nonadj')+':'+q.reduce((a,b)=>a+b,0);hist[hh]=(hist[hh]||0)+1;records.push(JSON.stringify([c.map(a=>a.r?(a.s?'nR':'pR'):(a.s?'n':'p')+(a.a>=0?a.a:'i'+a.idx)),q]));
    }ass(0);
   }rec(0);
  }
  function gen(seq,remain){if(!remain.length){check(seq);return;}for(let i=0;i<remain.length;i++)gen([...seq,remain[i]],[...remain.slice(0,i),...remain.slice(i+1)]);}
  gen([V[0]],V.slice(1));out.push({p,n,R,cycles,assign,coverfail,parfail,rankfail,surv,hist:Object.fromEntries(Object.entries(hist).sort()),records:records.sort()});
 }return out;
}