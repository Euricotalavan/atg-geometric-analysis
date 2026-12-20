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

if (process.argv.includes("--normal-bootstrap")) {
  // A tilted polynomial graph with two nonzero cubic coefficients.
  const graph=(x,y)=>0.24*x-0.16*y-x*x-0.4*y*y+0.35*x*y+0.9*x**3-0.6*y**3+0.4*x**4;
  const g=[0.24,-0.16], B=[[-2,0.35],[0.35,-0.8]], w=1+dot(g,g);
  const H=-(B[0][0]+B[1][1]-dot(g,B.map(row=>dot(row,g)))/w)/(2*Math.sqrt(w));
  const unit=v=>mul(v,1/norm(v)), normal=q=>unit([-q[0],-q[1],1]);
  const exact=normal(g);
  const arm=(h,t,n)=>{
    const b=mul(t,h), F=z=>{const [x,y,z0]=add(b,mul(n,z));return z0-graph(x,y);};
    let lo=-h,hi=h;
    if (!(F(lo)<0 && F(hi)>0)) throw Error("surface ray not bracketed");
    // F is strictly increasing throughout this bracket for these test scales,
    // as is also verified below by a conservative bound on |Dgraph|.
    for(let j=0;j<60;j++){const m=(lo+hi)/2;if(F(m)>0)hi=m;else lo=m;}
    const z=(lo+hi)/2;
    if(Math.abs(F(z))>1e-14)throw Error("intersection residual");
    return z;
  };
  let previous;
  console.log("h,normal_chord,raw_error,two_scale_error");
  for(const h of [1/16,1/32,1/64,1/128]){
    const n=normal([(graph(h,0)-graph(-h,0))/(2*h),(graph(0,h)-graph(0,-h))/(2*h)]);
    // On the bracket |x|,|y|<=1/8, componentwise gradient bounds are .60,.35;
    // n_z exceeds .95 and |n_x|,|n_y|<.25, giving F'(z)>.95-.25*(.60+.35)>0.
    const t=unit([1,0,-n[0]/n[2]]),s=cross(n,t);
    const at=d=>{
      const base=[t,mul(t,-1),s,mul(s,-1)].map((a,i)=>[
        i===0?1:i===1?-1:0, i===2?1:i===3?-1:0, arm(d,a,n)/d]);
      return (price([...base,[0,0,1]])-price([...base,[0,0,-1]]))/(C*d);
    };
    const coarse=at(h), raw=coarse-H, ext=(4*at(h/2)-coarse)/3-H, chord=norm(sub(n,exact));
    console.log([h,chord,raw,ext].join(","));
    if(previous && !(previous[0]/chord>3.9 && Math.abs(previous[1]/raw)>3.7
                               && Math.abs(previous[2]/ext)>13))throw Error("unexpected R08 convergence");
    previous=[chord,raw,ext];
  }
}
