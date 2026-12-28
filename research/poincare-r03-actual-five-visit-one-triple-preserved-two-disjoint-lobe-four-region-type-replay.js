// P5 sole full-P A transitive short self-return, exact disjoint lobe region necessary type partition scout.
const N=19,pair=(a,b)=>a<=b?4*a+b:4*b+a;
const triples=[];for(let a=0;a<4;a++)for(let b=a;b<4;b++)for(let c=b;c<4;c++){let t=[pair(a,b),pair(a,c),pair(b,c)].sort((x,y)=>x-y);if(!triples.some(s=>s.join()==t.join()))triples.push(t);}
const cache=new Map;
function part(C){let key=C.join();if(cache.has(key))return cache.get(key);let v=C.findIndex(x=>x>0);if(v<0)return true;for(let t of triples)if(t.includes(v)){let d=C.slice();for(let x of t)d[x]--;if(d.every(x=>x>=0)&&part(d)){cache.set(key,true);return true;}}cache.set(key,false);return false;}
let R={radial:0,side:0,residual:0,examples:[]};
// B = R-lobe single, C = outer P_R / J-lobe single. true E index parity even for both.
for(let b=0;b<N;b+=2)for(let c=0;c<N;c+=2)if(b!==c)for(let U=0;U<2;U++)for(let W=0;W<2;W++){
 let V=1-U,S=1-W;R.radial++;
 let s=[0,S],sides=[];for(let i=0;i<N;i++){sides.push(s.slice());if(i===c)s[W]^=1;}if(s[0]!==S||s[1]!==1)throw Error("ends");
 if(sides[b][U]!==S)continue;
 for(let c2=0;c2<N;c2+=2)if(c2!==b&&c2!==c){
  if(sides[c2][V]!==S)continue;
  function reg(i,r){if(i===c&&r===W)return -1;if(i===b&&r===U)return -2;if(i===c2&&r===V)return -3;
   let tipSide=sides[i][r],bound=r===U?b:c2,inside=r===0?i>bound:i<bound;
   if(inside){if(tipSide!==S)return -9;return r===U?2:3;}return tipSide===S?1:0;
  }
  let ok=true;for(let i=0;i<N;i++)for(let r=0;r<2;r++)if(reg(i,r)===-9)ok=false;if(!ok)continue;
  let sc=reg(c,1-W);if(sc<0||reg(c2,U)!==sc)continue;
  let sb=reg(b,V);if(sb<0)continue;
  for(let b2=0;b2<N;b2+=2)if(b2!==b&&b2!==c&&b2!==c2){
   let bo=reg(b2,0),bi=reg(b2,1);if(!((bo===1&&bi===sb)||(bi===1&&bo===sb)))continue;R.side++;
   let cnt=[Array(16).fill(0),Array(16).fill(0)];for(let i=0;i<N;i++)if(i!==b&&i!==b2&&i!==c&&i!==c2){let x=reg(i,0),y=reg(i,1);if(x<0||y<0)throw Error("unknown");cnt[i%2][pair(x,y)]++;}
   if(cnt.some(C=>!part(C)))continue;R.residual++;if(R.examples.length<10)R.examples.push({b,c,b2,c2,U,W,S,sb,sc,cnt});
  }
 }
}
console.log(JSON.stringify(R));

