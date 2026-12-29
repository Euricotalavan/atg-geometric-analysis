
function chamberRun(rows){
 const hh=(v,k,s)=>6*v+2*k+s,vh=h=>Math.floor(h/6),kh=h=>Math.floor(h%6/2),sh=h=>h%2;
 const pp=(v,i,k,s)=>18*v+6*i+2*k+s,vp=p=>Math.floor(p/18),ip=p=>Math.floor(p%18/6),kp=p=>Math.floor(p%6/2),sp=p=>p%2;
 function get(row){
   let mate=Array(24).fill(-1);
   for(let v=0;v<4;v++){let a=hh(v,1,1),b=hh(v,2,1);mate[a]=b;mate[b]=a;let c=hh(v,0,1),d=hh(v^1,0,1);mate[c]=d;}
   let A=row.part,B=[0,1,2,3].filter(v=>!A.includes(v)),H=A.flatMap(v=>[0,1,2].map(k=>hh(v,k,0))),K=B.flatMap(v=>[0,1,2].map(k=>hh(v,k,0)));
   for(let j=0;j<6;j++){let a=H[j],b=K[row.match[j]];mate[a]=b;mate[b]=a;}
   function frame(h){let i=kh(h),flip=((row.eps>>vh(h))&1)===1,j=(i+1)%3,k=(i+2)%3;return flip?[j,k]:[k,j];}
   let pm=Array(72).fill(-1),rot=Array(72).fill(-1);
   for(let h=0;h<24;h++)if(h<mate[h]){let m=mate[h],f=frame(h),g=frame(m);for(let z=0;z<2;z++){let a=pp(vh(h),f[z],kh(h),sh(h)),b=pp(vh(m),g[1-z],kh(m),sh(m));pm[a]=b;pm[b]=a;}}
   for(let v=0;v<4;v++)for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3;let s=[pp(v,i,j,1),pp(v,i,k,1),pp(v,i,j,0),pp(v,i,k,0)];if((row.eps>>v)&1)s.reverse();for(let q=0;q<4;q++)rot[s[q]]=s[(q+3)%4];}
   let faces=row.physicalCycles,own=new Map(),ds=[],marks=[],prevFace=new Map();
   for(let f=0;f<faces.length;f++){
     let a=faces[f];for(let j=0;j<a.length;j++){own.set(a[j],f);prevFace.set(a[j],a[(j+a.length-1)%a.length]);}
     let d=sp(pm[a[0]])+sp(rot[pm[a[0]]]);ds.push(d);marks.push(d===2&&a.length===1?1:0);
   }
   let out={};
   for(let k=0;k<=3;k++){
     let F=faces.map((_,i)=>i).filter(f=>ds[f]===k||ds[f]+1===k),parent=faces.map((_,i)=>i),vCount=new Map(),cornerStart=new Map(),cornerEnd=new Map();
     function root(a){while(parent[a]!==a){parent[a]=parent[parent[a]];a=parent[a];}return a;}
     function vertexKey(inwardBack,going){let v=vp(going),i=ip(going),f=own.get(going),d=ds[f],m=0;
       if(vp(inwardBack)!==v||ip(inwardBack)!==i||kp(inwardBack)===kp(going))throw Error('corner axes');
       m|=(k-d)<<i;m|=sp(inwardBack)<<kp(inwardBack);m|=sp(going)<<kp(going);
       if(((m&1)+((m>>1)&1)+((m>>2)&1))!==k)throw Error('bad octant');
       return 8*v+m;
     }
     for(let f of F)for(let p of faces[f]){
       let prev=prevFace.get(p),a=vertexKey(pm[prev],p),b=vertexKey(pm[p],rot[pm[p]]);
       cornerStart.set(p,a);cornerEnd.set(p,b);vCount.set(a,(vCount.get(a)||0)+1);
     }
     if([...vCount.values()].some(x=>x!==3))throw Error("vertex multiplicity");
     let E=[];
     for(let h=0;h<24;h++)if(h<mate[h]){
       let v=vh(h),axis=kh(h),s=sh(h),groups=new Map();
       for(let i=0;i<3;i++)if(i!==axis){
         let q=pp(v,i,axis,s),other=3-i-axis;
         for(let p of [q,pm[q]]){
           let f=own.get(p),d=ds[f];if(d!==k&&d+1!==k)continue;
           let mask=(s<<axis)|((d-s)<<other)|((k-d)<<i);
           let ord=p===q?1:-1;
           (groups.get(mask)||(()=>{let a=[];groups.set(mask,a);return a;})()).push({p,f,ord,ori:ord*(k===d+1?1:-1)});
         }
       }
       for(let [m,a] of groups){
         if(a.length!==2||a[0].f===a[1].f&&a[0].p===a[1].p||a[0].ori===a[1].ori)throw Error("edge pair orientation");
         let va=a.map(q=>q.ord===1?cornerStart.get(q.p):cornerEnd.get(q.p));
         let vb=a.map(q=>q.ord===1?cornerEnd.get(q.p):cornerStart.get(q.p));
         if(va[0]!==va[1]||vb[0]!==vb[1]||va[0]!==8*v+m)throw Error("edge endpoint octants");
         let u=root(a[0].f),w=root(a[1].f);if(u!==w)parent[w]=u;
         E.push({a:a[0].p,b:a[1].p,fs:[a[0].f,a[1].f],v:va[0],w:vb[0]});
       }
     }
     let comp={};
     for(let f of F){let q=root(f),r=comp[q]??={faces:[],edges:[],vertices:[],marks:0,dCounts:[0,0,0]};r.faces.push(f);r.marks+=marks[f];r.dCounts[ds[f]]++;for(let p of faces[f])r.vertices.push(cornerStart.get(p));}
     for(let e of E){let q=root(e.fs[0]);if(root(e.fs[1])!==q)throw Error('edge diff comp');comp[q].edges.push(e);}
     let z=Object.values(comp);
     for(let r of z){r.vertices=[...new Set(r.vertices)].sort((a,b)=>a-b);r.chi=r.vertices.length-r.edges.length+r.faces.length;r.g=(2-r.chi)/2;if(r.g<0||!Number.isInteger(r.g))throw Error('Bad genus');}
     out[k]=z;
   }
   return out;
 }
 let hist={},all=[];
 for(let row of rows){let r=get(row),key=[0,1,2,3].map(k=>r[k].map(c=>c.g+"/"+c.marks+"/"+c.dCounts.join(',')).sort().join(';')).join('|');hist[key]=(hist[key]||0)+1;all.push({part:row.part,match:row.match,eps:row.eps,chambers:r});}
 return {hist,rows:all};
}

return chamberRun(rows);
