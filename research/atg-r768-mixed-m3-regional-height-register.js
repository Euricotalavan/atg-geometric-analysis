return (()=>{
function permutations(a){if(!a.length)return [[]];let o=[];for(let i=0;i<a.length;i++)for(let z of permutations(a.slice(0,i).concat(a.slice(i+1))))o.push([a[i],...z]);return o}
function product(a,f,x=[]){if(!a.length){f(x);return}for(let y of a[0])product(a.slice(1),f,[...x,y])}
function cost(circles,B){let best=Infinity,certificate;
for(let p of permutations(Array.from({length:B},(_,i)=>i))){let r=[];p.forEach((v,i)=>r[v]=i);
for(let mask=0;mask<(1<<B);mask++){let n=0;for(let z of circles)for(let i=0;i<z.length;i++){let [v,t]=z[i],[w,u]=z[(i+1)%z.length],s=((mask>>v)&1)^t,ss=((mask>>w)&1)^u;if(s===1&&ss===0)n++;else if(s===ss&&(s?r[v]>=r[w]:r[v]<=r[w]))n++}
if(n<best){best=n;certificate={order:p,mask}}}}
return {best,certificate}}
let total=0,pass=0,first={},second={},rows=[];
for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=1;c<=6;c++)for(let d=1;d<=6;d++)for(let t=1;t<=6;t++){
if(a+b<1||a+b+c+d+t>6)continue;
let v=[[],[],[],[]],label=[],n=0;function E(i,j,l){v[i].push(2*n);v[j].push(2*n+1);label.push(l);n++}
for(let i=0;i<a;i++)E(0,2,0);for(let i=0;i<b;i++)E(1,2,0);
for(let i=0;i<c;i++)E(0,3,1);for(let i=0;i<d;i++)E(1,3,1);
for(let i=0;i<t;i++)E(0,1,2+i);
product(v.map(z=>permutations(z.slice(1)).map(x=>[z[0],...x])),rot=>{
total++;let next=[],vis=new Set(),f=0,min=99;
for(let z of rot)z.forEach((h,i)=>next[h]=z[(i+1)%z.length]);
for(let j=0;j<2*n;j++)if(!vis.has(j)){let k=j,p=0;do{vis.add(k);k=next[k^1];p++}while(k!==j);f++;min=Math.min(min,p)}
if(f!==n-2||min<3)return;pass++;
let A=rot[0].map(h=>[label[h>>1],0]),B=rot[1].map(h=>[label[h>>1],label[h>>1]>=2?1:0]);
let base=cost([A,B],t+2);first[base.best]=(first[base.best]||0)+1;
let row={counts:[a,b,c,d,t],rot,base,fullMax:3+base.best}; 
if(base.best>2){let opt={best:Infinity};for(let single of rot[3]){let e=single>>1;
let aa=rot[0].map((h,i)=>h>>1===e?[t+2,0]:A[i]),bb=rot[1].map((h,i)=>h>>1===e?[t+2,0]:B[i]),uu=[[1,1],[t+2,1]];let r=cost([aa,bb,uu],t+3);
if(r.best<opt.best)opt={...r,singleEdge:e}}row.split=opt;row.fullMax=2+opt.best;second[opt.best]=(second[opt.best]||0)+1}
rows.push(row)
})
}
return {total,pass,first,second,rows,allMaxFive:rows.every(x=>x.fullMax<=5)}
})();