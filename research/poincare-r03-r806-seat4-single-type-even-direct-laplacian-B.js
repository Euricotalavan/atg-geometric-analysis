let rows=[
[31199,[[2,0,-1,-1,0,1],[0,-2,1,-2,3,-2],[0,2,-1,2,-2,1],[0,2,0,-1,1,0]]],
[15327,[[2,0,-1,0,-1,1],[0,2,-1,0,-1,2],[0,2,0,-1,-2,3],[0,-2,-1,1,2,-2]]],
[29663,[[2,0,-1,1,0,-1],[0,2,0,0,1,-1],[0,2,-1,1,-2,2],[0,-2,1,-2,3,-2]]],
[31647,[[2,0,-1,1,-1,0],[0,-2,-1,-2,2,1],[0,2,0,3,-2,-1],[0,2,-1,2,-1,0]]]];
return rows.map(([key,rows])=>{let M=rows.slice(1).map(r=>[...r.slice(3),-r[1],-r[2]]),dd=1;for(let i=0;i<3;i++){let k=i;while(k<3&&M[k][i]===0)k++;if(k===3)throw Error("singular");if(k!==i){[M[k],M[i]]=[M[i],M[k]];dd=-dd}let a=M[i][i];dd*=a;M[i]=M[i].map(v=>v/a);for(let j=0;j<3;j++)if(j!==i){let q=M[j][i];M[j]=M[j].map((v,l)=>v-q*M[i][l])}}
let sol=M.map(r=>r.slice(3));if(sol.some(r=>r.some(x=>!Number.isInteger(x))))throw Error("not integral");let v=rows[0].slice(0,3);for(let i=0;i<3;i++){v[1]+=rows[0][i+3]*sol[i][0];v[2]+=rows[0][i+3]*sol[i][1]}return {key,rows,dd,sol,v}})