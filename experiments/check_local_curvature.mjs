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

if (["--matched-cloud","--matched-ablation","--matched-noise","--equal-footprint"].some(x=>process.argv.includes(x))) {
  const equalFootprint=process.argv.includes("--equal-footprint");
  const noise=equalFootprint||process.argv.includes("--matched-noise");
  const ablation=process.argv.includes("--matched-ablation");
  // Identical deterministic, jittered noiseless clouds for both estimators.
  const unit=v=>mul(v,1/norm(v));
  const combos=[];for(let d=0;d<=5;d++)for(let x=0;x<=d;x++)combos.push([x,d-x]);
  const mean=(g,B)=>{const w=1+dot(g,g);return -(B[0][0]+B[1][1]-dot(g,B.map(row=>dot(row,g)))/w)/(2*Math.sqrt(w));};
  const R=2,r=0.75,Rin=R-r;
  const charts=[
    ["unit-sphere",(x,y)=>Math.sqrt(1-x*x-y*y)-1,1],
    ["torus-inner",(x,y)=>Rin-Math.sqrt((R-Math.sqrt(r*r-y*y))**2-x*x),(1/r-1/Rin)/2],
    ["tilted-polynomial",(x,y)=>.24*x-.16*y-x*x-.4*y*y+.35*x*y+.9*x**3-.6*y**3+.4*x**4+.8*x**6-.35*x*x*y**4,mean([.24,-.16],[[-2,.35],[.35,-.8]])]
  ];
  function nearest(projected,x,y,used){
    let best=Infinity, k=-1;
    for(let i=0;i<projected.length;i+=3){const dx=projected[i]-x,dy=projected[i+1]-y,q=dx*dx+dy*dy;if(q<best){best=q;k=i;}}
    if(k<0)throw Error("empty cloud");
    used.add(k/3);return [projected[k],projected[k+1],projected[k+2],Math.sqrt(best)];
  }
  const det=(a,b)=>a[0]*b[1]-a[1]*b[0];
  function interpolate(a,x,y,e,used){
    const p=Array.from({length:3},(_,i)=>{
      const angle=i*2*Math.PI/3;
      const q=nearest(a,x+4*e*Math.cos(angle),y+4*e*Math.sin(angle),used);
      if(q[3]>e)throw Error("fill radius exceeded");
      return [q[0]-x,q[1]-y,q[2]];
    });
    const ys=p.map((q,i)=>det(p[(i+1)%3],p[(i+2)%3]));
    const sum=ys.reduce((w,v)=>w+v,0);
    if(sum<=0||ys.some(v=>v<0))throw Error("target not in anchor triangle");
    return p.reduce((w,q,i)=>w+q[2]*ys[i]/sum,0);
  }
  function jet(cloud,e,used,step=3*e){
    const h=step,N=combos.length;
    const M=combos.map(([i,j])=>{
      const p=nearest(cloud,h*i,h*j,used);if(p[3]>e)throw Error("jet fill radius exceeded");
      const x=p[0]/h,y=p[1]/h;
      return [...combos.map(([k,l])=>x**k*y**l),p[2]];
    });
    const scaleNorm=M.map(row=>row.slice(0,N).reduce((s,x)=>s+Math.abs(x),0));
    const A=M.map((row,i)=>[...row,...Array.from({length:N},(_,j)=>i===j?1:0)]);
    let minPivot=Infinity,maxPivot=0;
    for(let j=0;j<N;j++){
      let i=j;for(let k=j+1;k<N;k++)if(Math.abs(A[k][j])>Math.abs(A[i][j]))i=k;
      [A[i],A[j]]=[A[j],A[i]];const p=A[j][j];
      if(Math.abs(p)<1e-11)throw Error("singular jet");
      minPivot=Math.min(minPivot,Math.abs(p));maxPivot=Math.max(maxPivot,Math.abs(p));
      for(let l=j;l<A[j].length;l++)A[j][l]/=p;
      for(let k=0;k<N;k++)if(k!==j){const z=A[k][j];for(let l=j;l<A[k].length;l++)A[k][l]-=z*A[j][l];}
    }
    const coeff=(i,j)=>A[combos.findIndex(([k,l])=>k===i&&l===j)][N];
    const B=[[2*coeff(2,0),coeff(1,1)],[coeff(1,1),2*coeff(0,2)]].map(row=>row.map(x=>x/(h*h)));
    const condition=Math.max(...scaleNorm)*Math.max(...A.map(row=>row.slice(N+1).reduce((s,x)=>s+Math.abs(x),0)));
    return [mean([coeff(1,0)/h,coeff(0,1)/h],B),condition];
  }
  function atg(cloud,e,used,options={}){
    const q=e*e+(options.delta??0), k=.5*q**(1/3),h=.34*q**(1/6);
    const height=(x,y)=>options.exactNormalSites ? options.graph(x,y) : interpolate(cloud,x,y,e,used);
    const n=options.gradient ? unit([-options.gradient[0],-options.gradient[1],1]) : unit([-(height(k,0)-height(-k,0))/(2*k),-(height(0,k)-height(0,-k))/(2*k),1]);
    const t=unit([1,0,-n[0]/n[2]]),s=cross(n,t);
    const a=new Float64Array(cloud.length);
    for(let i=0;i<cloud.length;i+=3){
      const p=[cloud[i],cloud[i+1],cloud[i+2]];
      a[i]=dot(t,p);a[i+1]=dot(s,p);a[i+2]=dot(n,p);
    }
    function markedHeight(d,x,y){
      if(!options.exactCurvatureSites) return interpolate(a,d*x,d*y,e,used);
      const b=mul(add(mul(t,x),mul(s,y)),d);
      const F=z=>{const p=add(b,mul(n,z));return p[2]-options.graph(p[0],p[1]);};
      let lo=-d, hi=d;
      if(!(F(lo)<0&&F(hi)>0))throw Error("oracle bracket");
      for(let j=0;j<55;j++){const z=(lo+hi)/2;if(F(z)>0)hi=z;else lo=z;}
      const z=(lo+hi)/2;
      if(Math.abs(F(z))>1e-13)throw Error("oracle residual");
      return z;
    }
    const E=d=>{
      const base=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>[x,y,markedHeight(d,x,y)/d]);
      if(options.trace)return -base.reduce((r,q)=>r+q[2],0)/(2*d);
      const plus=price([...base,[0,0,1]]),minus=price([...base,[0,0,-1]]);
      return (plus-minus)/(C*d);
    };
    const coarse=E(h), fine=E(h/2), estimate=(4*fine-coarse)/3;
    return options.scales ? [coarse,fine,estimate] : estimate;
  }
  if(noise) {
    console.log(equalFootprint ?
      "shape,spacing,epsilon,delta,pattern,common_cap,jet_step,jet_radius,atg_radius,jet_n,atg_n,cap_points,jet_error,atg_error,jet_condition_inf" :
      "shape,spacing,epsilon,delta,pattern,jet_step,jet_radius,atg_radius,jet_n,atg_n,fixed_jet_err,adaptive_jet_err,adaptive_atg_err");
    const footprint=(cloud,set)=>Math.max(...Array.from(set,i=>Math.hypot(cloud[3*i],cloud[3*i+1])));
    for(const [name,g,H] of charts)for(const d of [1/256,1/512]){
      const e=2*d, lim=Math.ceil(.28/d),N=2*lim+1,cloud=new Float64Array(3*N*N);
      for(const [delta,patterns] of [[0,[0]],[e**4,[1,2,3,4]],[e**2,[1,2,3,4]]])for(const pat of patterns){
        let z=0,state=(0x1c27ab97+pat*0x9e37)|0;
        for(let i=-lim;i<=lim;i++)for(let j=-lim;j<=lim;j++){
          const x=d*(i+.09*Math.sin(19*i+2*j)+.03), y=d*(j+.09*Math.sin(7*i-13*j)-.03);
          state^=state<<13;state^=state>>>17;state^=state<<5;
          const sign=pat===4 ? ((i+j)%2===0?1:-1) : (state<0?-1:1);
          cloud[z++]=x;cloud[z++]=y;cloud[z++]=g(x,y)+delta*sign;
        }
        if(equalFootprint){
          const au=new Set(), A=atg(cloud,e,au,{delta});
          const cap=footprint(cloud,au), t=(cap-e)/5;
          if(!(t>0))throw Error("nonpositive footprint-matched step");
          const crop=[];
          for(let i=0;i<cloud.length;i+=3){
            if(Math.hypot(cloud[i],cloud[i+1])<=cap)
              crop.push(cloud[i],cloud[i+1],cloud[i+2]);
          }
          const cropped=Float64Array.from(crop), ju=new Set(), ar=new Set();
          const Ac=atg(cropped,e,ar,{delta}),[J,cond]=jet(cropped,e,ju,t);
          if(Ac!==A||ar.size!==au.size||ju.size!==21||!Number.isFinite(J+A+cond)||
             footprint(cropped,ju)>cap||footprint(cropped,ar)!==cap)
            throw Error("unequal or nonreproducing footprint control");
          console.log([name,d,e,delta,pat,cap,t,footprint(cropped,ju),footprint(cropped,ar),
            ju.size,ar.size,cropped.length/3,Math.abs(J-H),Math.abs(A-H),cond].join(","));
          continue;
        }
        const h=Math.max(3*e,.24*delta**(1/6));
        const f=new Set(),j=new Set(),a=new Set();
        const F=jet(cloud,e,f)[0],J=jet(cloud,e,j,h)[0], A=atg(cloud,e,a,{delta});
        if(!Number.isFinite(F+J+A)) throw Error("invalid noisy estimate");
        console.log([name,d,e,delta,pat,h,footprint(cloud,j),footprint(cloud,a),j.size,a.size,
          Math.abs(F-H),Math.abs(J-H),Math.abs(A-H)].join(","));
      }
    }
  } else {
  console.log(ablation ? "shape,spacing,H,original,oracle_curvature,oracle_curvature_and_normal,exact_normal_pass,matched_trace,coarse_increment,fine_increment,extrap_increment" : "shape,spacing,fill_upper,reference_H,jet_H,ATG_H,jet_abs_error,ATG_abs_error,jet_samples,ATG_samples,jet_condition_inf");
  for(const [name,g,H] of charts)for(const d of [1/128,1/256,1/512]){
    const e=2*d,lim=Math.ceil(.28/d),N=2*lim+1, cloud=new Float64Array(3*N*N);
    let z=0;
    for(let i=-lim;i<=lim;i++)for(let j=-lim;j<=lim;j++){
      const x=d*(i+.09*Math.sin(19*i+2*j)+.03), y=d*(j+.09*Math.sin(7*i-13*j)-.03);
      cloud[z++]=x;cloud[z++]=y;cloud[z++]=g(x,y);
    }
    const uj=new Set(),ua=new Set(),[J,cond]=jet(cloud,e,uj),A=atg(cloud,e,ua);
    if(!Number.isFinite(J+A+cond)||uj.size!==21||ua.size>36)throw Error("unexpected benchmark output");
    if(!ablation)console.log([name,d,e,H,J,A,Math.abs(J-H),Math.abs(A-H),uj.size,ua.size,cond].join(","));
    else{
      const original=atg(cloud,e,new Set(),{scales:true});
      const oracle=atg(cloud,e,new Set(),{graph:g,exactCurvatureSites:true,scales:true});
      const analytic=atg(cloud,e,new Set(),{graph:g,exactCurvatureSites:true,
        gradient:name==="tilted-polynomial"?[.24,-.16]:[0,0]});
      const normalOnly=atg(cloud,e,new Set(),{graph:g,exactNormalSites:true});
      const trace=atg(cloud,e,new Set(),{trace:true});
      if(Math.abs(A-original[2])>4e-13||Math.abs(oracle[2]-H)>5.7e-5||
         Math.abs(analytic-H)>1.6e-6||Math.abs(normalOnly-A)>.00373||
         Math.abs(trace-A)>.00583)throw Error("ablation control failed");
      console.log([name,d,H,A,oracle[2],analytic,normalOnly,trace,
        ...original.map((q,i)=>q-oracle[i])].join(","));
    }
  }
  }
}
