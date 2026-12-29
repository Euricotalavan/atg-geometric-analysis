function B(specs){
 function rotateMin(x){let i=x.indexOf(Math.min(...x));return x.slice(i).concat(x.slice(0,i));}
 function cycles(q){let done=Array(q.length).fill(false),out=[];for(let i=0;i<q.length;i++)if(!done[i]){let c=[],j=i;while(!done[j]){done[j]=true;c.push(j);j=q[j]}if(j!==i)throw Error("nonpermutation");out.push(c)}return out}
 function gen(p,out){let i=p.indexOf(-1);if(i<0){out(p.slice());return}for(let j=i+1;j<p.length;j++)if(p[j]===-1){p[i]=j;p[j]=i;gen(p,out);p[i]=p[j]=-1}}
 function matchComp(E,Vs,type){
  let cap=type==="C"?8:2;
  function edge(u,v){if(type==="C")return u!==v&&((u^v)&((u^v)-1))===0?1:0;if(type==="T")return u===v?0:3;return 1;}
  if(Vs.length>cap)return false;
  let ix=new Map(Vs.map((x,i)=>[x,i])),pairs=new Map;
  for(let [a,b] of E){let i=ix.get(a),j=ix.get(b);if(i>j)[i,j]=[j,i];let s=i+","+j;pairs.set(s,(pairs.get(s)||0)+1)}
  let pe=[...pairs].map(([k,w])=>[...k.split(",").map(Number),w]),f=[],used=[];
  function go(i){if(i===Vs.length)return true;for(let k=0;k<cap;k++)if(!used[k]){f[i]=k;used[k]=true;if(pe.every(([a,b,w])=>b>i||edge(f[a],f[b])>=w)&&go(i+1))return true;used[k]=false}return false}
  return go(0)
 }
 function actual(spec,ns,p,S){
  let E=[];for(let i=0;i<p.length;i++)if(p[i]>i)E.push([ns[i],ns[p[i]]]);
  let R=new Set(ns),nT=0;
  while(R.size){let v0=[...R][0],V=[v0],Q=new Set(V);for(let i=0;i<V.length;i++)for(let [a,b] of E){let w=a===V[i]?b:b===V[i]?a:null;if(w!==null&&!Q.has(w)){Q.add(w);V.push(w)}}V.forEach(x=>R.delete(x));let s=V.some(v=>S.has(v));
   if(s&&[...S].some(v=>!Q.has(v)))return false;
   let EE=E.filter(([a,b])=>Q.has(a)),types=(s?["C"]:spec.level===1?["C","T","D"]:["C","T"]).filter(t=>matchComp(EE,V,t));
   if(types.length===0)return false;if(types.length===1&&types[0]==="T"&&++nT>1)return false;
   if(V.length===2&&spec.own.some(o=>o[0]!=="C"&&o.slice(1).every(v=>Q.has(v)))){let closed=V.every(v=>EE.reduce((sum,[a,b])=>sum+(a===v)+(b===v),0)===3);if(closed||(types.length===1&&types[0]==="T"))return false;}
  }return true
 }
 function circular(a,b){if(a.length!==b.length)return false;if(a.length===0)return true;let j=a.indexOf(b[0]);return j!==-1&&b.every((x,i)=>x===a[(j+i)%a.length])}
 let out=[];
 for(let spec of specs){let sig=[],N=0;for(let c of spec.C){for(let i=0;i<c.length;i++)sig.push(N+(i+1)%c.length);N+=c.length}
 let seen=new Set,after=new Set,pass=new Set,ds={};
 for(let phase=0;phase<4;phase++){
  let ns=spec.C.flatMap((c,i)=>i>0&&(phase>>(i-1)&1)?c.slice().reverse():c);
  let candidate=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(ns[i]===ns[sig[j]]&&ns[j]===ns[sig[i]]&&ns[i]!==ns[j])candidate.push([i,j]);
  for(let u=0;u<candidate.length;u++)for(let v=u+1;v<candidate.length;v++){let X=candidate[u],Y=candidate[v],S=new Set([ns[X[0]],ns[X[1]],ns[Y[0]],ns[Y[1]]]);if(S.size!==4)continue;
   for(let flip=0;flip<2;flip++)for(let flop=0;flop<2;flop++){let s=[X[flip],Y[flop],X[1-flip],Y[1-flop]],O=s.map((_,j)=>sig[s[(j+3)%4]]),P=Array(N).fill(-1),ok=true;
    for(let k=0;k<4;k++){let a=O[k],b=s[k];if(a===b||(P[a]!==-1&&P[a]!==b)||(P[b]!==-1&&P[b]!==a)){ok=false;break}P[a]=b;P[b]=a;}if(!ok)continue;
    if(new Set(O).size!==4||new Set(O.concat(s)).size!==8)continue; // original O has no opposite self-band
    gen(P,p=>{let rho=p.map(j=>sig[j]),D=cycles(rho);if(D.length!==3+spec.E||D.some(c=>c.length<2))return;
     let vid=Array(N);D.forEach((c,i)=>c.forEach(x=>vid[x]=i));let k=vid[O[0]],orig=rotateMin(O);if(!circular(D[k],orig)||D[k].length!==4)return;
     let Q=[k],z=Array(D.length).fill(-1),bip=1;z[k]=0;
     for(let i=0;i<Q.length;i++)for(let a of D[Q[i]]){let b=vid[p[a]];if(z[b]<0){z[b]=1-z[Q[i]];Q.push(b)}else if(z[b]===z[Q[i]])bip=0;}
     if(Q.length!==D.length)return;
     let key=phase+":"+p.join(".")+":"+orig.join(".");
     seen.add(key);if(!actual(spec,ns,p,S))return;after.add(key);
     let group=orig.map(x=>vid[p[x]]);if(new Set(group).size===2&&group[0]===group[2]&&group[1]===group[3]&&group[0]!==group[1])return;
     for(let j of new Set(group)){let a=orig.filter(x=>vid[p[x]]===j).map(x=>p[x]),q=new Set(a);if(!circular(a,D[j].filter(x=>q.has(x))))return;}
     if(!pass.has(key)){pass.add(key);let d=D.map(c=>c.length).sort((a,b)=>a-b).join(",")+"|"+bip;ds[d]=(ds[d]||0)+1;}
    })
   }
  }
 }
 let raw=[...pass].sort(),cnt=[seen.size,after.size,raw.length, Object.entries(ds).filter(([k])=>k.endsWith("|1")).reduce((s,[k,v])=>s+v,0)];out.push({spec,cnt,ds,raw});
 }
 return out
}return B(specs)