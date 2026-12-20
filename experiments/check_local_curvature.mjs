// Finite numerical controls for the R03 signed local curvature estimator.
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const mul=(a,s)=>a.map(x=>x*s);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const norm=a=>Math.hypot(...a);
const clamp=x=>Math.max(-1,Math.min(1,x));
const C=(2*Math.SQRT2/Math.PI)*Math.atan(1/Math.SQRT2);

function price(points) {
  // Input sites have been divided by h. Collect one supporting face per mask.
  const faces=new Map(), e=1e-10;
  for(let i=0;i<5;i++) for(let j=i+1;j<5;j++) for(let k=j+1;k<5;k++){
    let n=cross(sub(points[j],points[i]),sub(points[k],points[i]));
    if(norm(n)<e)continue;
    n=mul(n,1/norm(n));
    let d=points.map(p=>dot(n,sub(p,points[i])));
    if(Math.min(...d)<-e && Math.max(...d)>e)continue;
    if(Math.max(...d)>e){n=mul(n,-1);d=d.map(x=>-x);}
    const mask=d.reduce((b,x,t)=>Math.abs(x)<e?b|(1<<t):b,0);
    faces.set(mask,n);
  }
  let total=0;
  for(let i=0;i<5;i++) for(let j=i+1;j<5;j++){
    const m=(1<<i)|(1<<j);
    const adjacent=[...faces].filter(([mask])=>(mask&m)===m);
    if(adjacent.length===0||adjacent.length===1)continue;
    if(adjacent.length!==2)throw Error('non-polyhedral edge incidence');
    total+=norm(sub(points[j],points[i]))*Math.acos(clamp(dot(adjacent[0][1],adjacent[1][1])));
  }
  return total/(2*Math.PI);
}
const sag=(r,h)=>-(h*h)/(Math.sqrt(r*r-h*h)+r);
function estimate(h, x, y) {
  const base=[[1,0,x/h],[-1,0,x/h],[0,1,y/h],[0,-1,y/h]];
  return (price([...base,[0,0,1]])-price([...base,[0,0,-1]]))/(C*h);
}
function examples(h) {
  return [
    ['plane',estimate(h,0,0),0],
    ['sphere',estimate(h,sag(1,h),sag(1,h)),1],
    ['torus_outer',estimate(h,sag(1,h),sag(2.5,h)),0.7],
    ['torus_inner',estimate(h,sag(1,h),-sag(0.5,h)),-0.5],
    ['torus_inner_reversed',estimate(h,-sag(1,h),sag(0.5,h)),0.5],
  ];
}
const rows=[1/4,1/16,1/64,1/256].flatMap(h=>examples(h).map(([name,value,target])=>({h,name,value,target})));
for(const x of rows) if(x.h===1/256 && Math.abs(x.value-x.target)>1e-5) throw Error('failed '+JSON.stringify(x));
for(const h of [1/4,1/16,1/64,1/256]){
  const r=rows.filter(x=>x.h===h);
  if(Math.abs(r[3].value+r[4].value)>1e-11) throw Error('reversal failed');
}
console.log("h,case,estimate,expected");
for(const r of rows) console.log([r.h,r.name,r.value,r.target].join(","));

if (process.argv.includes("--richardson")) {
  console.log("h,case,raw_error,two_scale_error");
  for(const h of [1/4,1/8,1/16,1/32,1/64]){
    const fine = examples(h/2);
    for(const [i,[name,coarse,target]] of examples(h).entries()){
      const raw = coarse-target;
      const corrected = (4*fine[i][1]-coarse)/3-target;
      if(Math.abs(corrected)>Math.abs(raw)) throw Error("test correction worse at "+h);
      console.log([h,name,raw,corrected].join(","));
    }
  }
}
