let rows={
31199:[[1,1,0,-1],[-2,-1,-2,3,0],[2,1,0,-2,1],[2,0,-1,1,0]],
15327:[[1,0,1,-1],[2,1,0,-1,0],[2,0,-1,-2,3],[-2,1,1,0,-2]],
29663:[[1,-1,0,1],[2,0,0,1,-1],[2,1,1,-2,0],[-2,-1,0,3,-2]],
31647:[[1,-1,1,0],[-2,1,-2,0,1],[2,0,3,-2,-1],[2,1,0,-1,0]]};
function det(M){let P=[0,1,2,3,4],s=0;function r(i,p,v){if(i===5){s+=v;return}for(let j of p){let inv=P.slice(0,i).filter(k=>k>j).length;P[i]=j;r(i+1,p.filter(k=>k!==j),v*M[i][j]*(inv%2?-1:1))}}r(0,[0,1,2,3,4],1);return s}
let res=[];for(let key of Object.keys(rows).map(Number).sort((a,b)=>[31199,15327,29663,31647].indexOf(a)-[31199,15327,29663,31647].indexOf(b)))for(let phase of [-1,1])for(let sg of [-1,1]){let A=[[2*phase,...rows[key][0]],...rows[key].slice(1)],a=det(A.concat([[1,-sg,1,-1,1]])),b=det(A.concat([[-1,-sg,1,-1,1]]))-a;res.push({key,phase,sg,a,b,A})}return res