function all(n){
 let m=n/2, A=[], row=[];
 function rowsum(i,rem){if(i==m-1){row.push(rem);A.push(row.slice());row.pop();return;}for(let j=0;j<=rem;j++){row.push(j);rowsum(i+1,rem-j);row.pop()}} rowsum(0,3);
 let mats=[]; function rec(rows,sums){if(rows.length===m){if(sums.every(x=>x===3))mats.push(rows);return;}for(let a of A)if(a.every((x,i)=>sums[i]+x<=3))rec([...rows,a],sums.map((x,i)=>x+a[i]));} rec([],Array(m).fill(0));
 let hist={};let mc=0,runs=0;
 for(let M of mats){let adj=Array.from({length:n},()=>[]),other=[];let E=0;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let k=0;k<M[i][j];k++){adj[i].push(2*E);adj[m+j].push(2*E+1);other[2*E]=m+j;other[2*E+1]=i;E++}
 let seen=new Set([0]),q=[0];while(q.length){let v=q.pop();for(let d of adj[v])if(!seen.has(other[d])){seen.add(other[d]);q.push(other[d])}}if(seen.size!==n)continue;mc++;
 for(let s=0;s<1<<n;s++){let rot=[];for(let i=0;i<n;i++)for(let j=0;j<3;j++)rot[adj[i][j]]=adj[i][(j+((s>>i)&1?1:2))%3];let used=new Set,lens=[];for(let d=0;d<2*E;d++)if(!used.has(d)){let x=d,l=0;do{used.add(x);l++;x=rot[x^1]}while(x!==d);lens.push(l)}lens.sort((a,b)=>a-b);let g=(2+n/2-lens.length)/2;let key=g+":"+lens.join(",");hist[key]=(hist[key]||0)+1;runs++}
 }return{n,mc,runs,hist}
}