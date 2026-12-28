// R664 exact actual L12 preserved-only contact modes for all nine necessary splits.
for(let S of ["0220|0220","0220|0301","0220|1030","0220|1111","0220|2002","0301|1030","0301|1111","1030|1111","1111|1111"]){
 const [a,b]=S.split("|").map(x=>[...x].map(Number)),n=a.map((v,i)=>v+b[i]);let out=new Set;
 for(let k=0;k<=n[0];k++)for(let r=0;r<=n[1];r++)for(let j=0;j<=n[1]-r;j++){
  const m=n[1]-r-j,R=n[0]-k+r,J=n[0]-k+j,M=n[0]+2*k+m;
  if(R>=1&&J%2===0&&M>=2&&M%2===0&&2*R+M<=8&&2*J+M<=8)out.add([R,J,M].join(","));
 }
 console.log(JSON.stringify({S,n,modes:[...out].sort().map(x=>x.split(",").map(Number))}));
}
