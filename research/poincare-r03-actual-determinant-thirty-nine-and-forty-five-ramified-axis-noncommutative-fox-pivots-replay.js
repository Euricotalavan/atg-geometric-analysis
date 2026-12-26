"use strict";
// Literal certificate for the genuine (39,17) and (45,19) ramified-axis characters.
// Integer signed letters 1,2,3,4 mean J,U,V,K at the initial presentation.
// Only free reduction is used in the group ring. All coefficients are BigInt.
const check=(b,msg)=>{if(!b)throw Error(msg);};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const inverse=w=>w.slice().reverse().map(x=>-x);
function multiplyWords(u,v){
  const w=u.slice();
  for(const a of v){if(w.at(-1)===-a)w.pop();else w.push(a);}
  return w;
}
function cyclicReduce(w){
  const a=multiplyWords([],w);
  let i=0;while(i+1<a.length-i&&a[i]===-a[a.length-1-i])i++;
  return a.slice(i,a.length-i);
}
const show=w=>w.map(x=>(x>0?"JUVK":"juvk")[Math.abs(x)-1]).join("")||"1";
const rot=(w,i)=>w.slice(i).concat(w.slice(0,i));
function canon(w){
  const W=cyclicReduce(w);
  let best=W,k=W.join(",");
  for(const V of [W,inverse(W)])for(let i=0;i<V.length;i++){
    const z=rot(V,i),s=z.join(",");
    if(s<k){best=z;k=s;}
  }
  return best;
}
const tidy=R=>R.map(canon).sort((a,b)=>a.length-b.length||a.join(",").localeCompare(b.join(","),"en-US"));
function seed(p,q){
  const perm=[null,[0,2,1],[1,0,2]];
  const mark=[[1,0],[0,3],[2,4]];
  const w=Array.from({length:p-1},(_,j)=>(j%2?1:2)*(Math.floor((j+1)*q/p)%2?-1:1));
  const r=[1,...w,-2,...inverse(w)];
  const R=[0,1,2].map(s0=>{
    let s=s0, out=[];
    for(const x of r){
      const a=Math.abs(x),d=perm[a][s],y=x>0?mark[s][a-1]:-mark[d][a-1];
      if(y)out.push(y);s=d;
    }
    check(s===s0,"actual lifted relator must close");
    return multiplyWords([],out);
  });
  return tidy(R);
}
const letters=[1,2,3,4,-1,-2,-3,-4];
function redo(R,weight,operation){
  if(operation[0]==="W"){
    const [,a,bits]=operation;
    const other=letters.filter(x=>Math.abs(x)!==Math.abs(a));
    const S=new Set(other.filter((x,i)=>bits&(1<<i)));
    const image=x=>Math.abs(x)===Math.abs(a)?[x]:[...(S.has(-x)?[-a]:[]),x,...(S.has(x)?[a]:[])];
    const t=weight[Math.abs(a)]*Math.sign(a);
    const newWeight=weight.map((v,x)=>x===0||x===Math.abs(a)?v:v+((S.has(-x)?1:0)-(S.has(x)?1:0))*t);
    for(let x=1;x<=4;x++)check(image(x).reduce((a,y)=>a+Math.sign(y)*newWeight[Math.abs(y)],0)===weight[x],"Whitehead character transport");
    return [tidy(R.map(w=>w.flatMap(image))),newWeight];
  }
  const [,i,j,ia,ja,type,expected]=operation;
  check(i!==j,"retain the first actual relator");
  const u=rot(type>0?R[i]:inverse(R[i]),ia),v=rot(R[j],ja);
  let c=0;while(c<u.length&&c<v.length&&u[c]===v[c])c++;
  check(c===expected,"actual shared prefix length");
  const out=R.map((r,k)=>k===j?multiplyWords(inverse(u),v):r);
  return [tidy(out),weight];
}
function term(P,w,d,c){
  if(c===0n)return;
  const k=w.join(","),old=P.get(k);
  if(old)check(old.d===d,"weight must agree on the same free word");
  const v=(old?.c||0n)+c;
  if(v===0n)P.delete(k);else P.set(k,{w,d,c:v});
}
function add(P,Q,c=1n){for(const t of Q.values())term(P,t.w,t.d,c*t.c);return P;}
const cut=(P,T)=>new Map([...P].filter(([,a])=>a.d<=T));
const value=P=>[...P.values()].reduce((d,a)=>Math.min(d,a.d),Infinity);
const lead=P=>[...P.values()].filter(a=>a.d===value(P));
function single(P){const L=lead(P);check(L.length===1&&(L[0].c===1n||L[0].c===-1n),"least term must be a signed free-word monomial");return L[0];}
function product(P,Q,T){
  const r=new Map;
  for(const a of P.values())for(const b of Q.values())if(a.d+b.d<=T)term(r,multiplyWords(a.w,b.w),a.d+b.d,a.c*b.c);
  return r;
}
// Exact portion of the two-sided geometric-series inverse through degree T.
function inverseThrough(P,T){
  const a=single(P), b=new Map, I=new Map;
  term(b,inverse(a.w),-a.d,a.c);term(I,[],0,1n);
  if(T< -a.d)return new Map;
  const N=T+a.d,C=product(b,P,N);
  check(C.get("")?.c===1n,"normalize pivot by its left leading monomial");
  C.delete("");
  check(value(C)>0,"all correction weights must be positive integers");
  let S=add(new Map,I),Q=I;
  for(let i=1;i<=N;i++){Q=product(Q,C,N);add(S,Q,i%2?-1n:1n);}
  return product(S,b,T);
}
function fox(R,weight,sign,omit){
  return R.map(w=>{
    const row=[new Map,new Map,new Map], cols=[1,2,3,4].filter(x=>x!==omit);
    let v=[],d=0;
    for(const a of w){
      const g=Math.abs(a),k=cols.indexOf(g),e=sign*weight[g];
      if(a<0){v=multiplyWords(v,[a]);d-=e;}
      if(k>=0)term(row[k],v,d,a>0?1n:-1n);
      if(a>0){v=multiplyWords(v,[a]);d+=e;}
    }
    check(d===0,"actual character must kill every relator");
    return row;
  });
}
// Exact through degree T in each Schur entry for the supplied finite matrix.
function schur(A,i,j,T){
  const a=A[i][j], L=single(a), B=[];
  for(let x=0;x<A.length;x++)if(x!==i){
    const row=[];
    for(let y=0;y<A.length;y++)if(y!==j){
      const c=A[x][j],b=A[i][y],h=cut(A[x][y],T);
      if(c.size&&b.size){
        const ai=inverseThrough(a,T-value(c)-value(b));
        const C=product(product(c,ai,T-value(b)),b,T);
        add(h,C,-1n);
      }
      row.push(h);
    }
    B.push(row);
  }
  return {B,L};
}
const print=a=>({weight:a.d,coefficient:Number(a.c),word:show(a.w)});

const certificates=[
  {
    "p": 39,
    "q": 17,
    "sign": 1,
    "ops": [
      [
        "W",
        1,
        61
      ],
      [
        "W",
        2,
        16
      ],
      [
        "W",
        4,
        48
      ],
      [
        "D",
        0,
        1,
        19,
        19,
        1,
        24
      ],
      [
        "W",
        2,
        3
      ],
      [
        "W",
        3,
        31
      ],
      [
        "W",
        1,
        42
      ],
      [
        "D",
        0,
        2,
        25,
        30,
        -1,
        20
      ],
      [
        "D",
        1,
        2,
        9,
        7,
        1,
        28
      ]
    ],
    "config": [
      1,
      [
        0,
        2,
        0
      ],
      [
        0,
        1,
        1
      ]
    ],
    "lengths": [
      39,
      41,
      48
    ],
    "weights": [
      0,
      -1,
      0,
      2,
      -2
    ],
    "pivots": [
      {
        "weight": 0,
        "coefficient": 1,
        "word": "jkvJkuKjVKJuJVKjkvJkUKjVKJuJVU"
      },
      {
        "weight": -1,
        "coefficient": 1,
        "word": "juJVJkuKjVKJkUKjvjUVKJVKukvuJ"
      },
      {
        "weight": 0,
        "coefficient": -1,
        "word": "jvjUVKUkvuJVUKVuvjUVK"
      }
    ],
    "tail": [
      -1,
      0,
      1
    ]
  },
  {
    "p": 39,
    "q": 17,
    "sign": -1,
    "ops": [
      [
        "W",
        1,
        61
      ],
      [
        "W",
        2,
        16
      ],
      [
        "W",
        4,
        48
      ],
      [
        "D",
        0,
        1,
        19,
        19,
        1,
        24
      ],
      [
        "W",
        2,
        3
      ],
      [
        "W",
        3,
        31
      ],
      [
        "W",
        1,
        42
      ],
      [
        "D",
        0,
        2,
        25,
        30,
        -1,
        20
      ],
      [
        "D",
        1,
        2,
        9,
        7,
        1,
        28
      ],
      [
        "W",
        4,
        57
      ],
      [
        "W",
        1,
        21
      ]
    ],
    "config": [
      1,
      [
        0,
        0,
        -2
      ],
      [
        1,
        1,
        -2
      ]
    ],
    "lengths": [
      34,
      34,
      54
    ],
    "weights": [
      0,
      -1,
      -1,
      -1,
      -1
    ],
    "pivots": [
      {
        "weight": -4,
        "coefficient": -1,
        "word": "juuKJvUkjvJu"
      },
      {
        "weight": -2,
        "coefficient": -1,
        "word": "juKJvUkjVUkvJKuVjkUJvuKJvUkjVKuvJKuVjk"
      },
      {
        "weight": -3,
        "coefficient": 1,
        "word": "jkuKj"
      }
    ],
    "tail": [
      -2,
      -3,
      -2
    ]
  },
  {
    "p": 45,
    "q": 19,
    "sign": 1,
    "ops": [],
    "config": [
      2,
      [
        0,
        0,
        -1
      ],
      [
        1,
        1,
        -1
      ]
    ],
    "lengths": [
      58,
      60,
      62
    ],
    "weights": [
      0,
      0,
      1,
      1,
      0
    ],
    "pivots": [
      {
        "weight": -2,
        "coefficient": 1,
        "word": "jvuKUjKJkVJvukUVjvKUjkJukVJvuKUVjvKjkJukUVJvuKUjvK"
      },
      {
        "weight": -4,
        "coefficient": 1,
        "word": "jvuKUjvKJkVJvukUVjvuKUjKJukVJvu"
      },
      {
        "weight": -2,
        "coefficient": -1,
        "word": "jvuKUjvKJk"
      }
    ],
    "tail": [
      -3,
      -3,
      0
    ]
  },
  {
    "p": 45,
    "q": 19,
    "sign": -1,
    "ops": [
      [
        "W",
        1,
        61
      ],
      [
        "W",
        2,
        16
      ]
    ],
    "config": [
      3,
      [
        0,
        2,
        1
      ],
      [
        0,
        0,
        2
      ]
    ],
    "lengths": [
      54,
      56,
      56
    ],
    "weights": [
      0,
      0,
      1,
      2,
      0
    ],
    "pivots": [
      {
        "weight": 0,
        "coefficient": 1,
        "word": "jvUKjkJukVJvKUvUKjkuVukVjvKUjKJkuVJvkVjvUKUj"
      },
      {
        "weight": -1,
        "coefficient": -1,
        "word": "jvUKjkuVukVj"
      },
      {
        "weight": 1,
        "coefficient": -1,
        "word": "jvUKjkuVukVJvKUvUKJkuVukVjvK"
      }
    ],
    "tail": [
      -1,
      1,
      2
    ]
  }
];

function runCase(c){
 let R=seed(c.p,c.q),w=[0,0,1,1,0],trace=[];
 for(const op of c.ops){[R,w]=redo(R,w,op);trace.push(R.map(r=>r.length));}
 check(eq(R.map(r=>r.length),c.lengths)&&eq(w,c.weights),"transformed marked presentation");
 const [omit,[i,j,T],[k,l,S]]=c.config;
 check(w[omit]!==0,"the deleted column must have nonzero actual character value");
 const a=schur(fox(R,w,c.sign,omit),i,j,T);
 const b=schur(a.B,k,l,S),last=single(b.B[0][0]);
 const P=T+1,d=b.L.d,vc=Math.min(P,value(a.B[1-k][l])),vb=Math.min(P,value(a.B[k][1-l]));
 const tail=Math.min(P,P+vc-d,P+vb-d,P+vc+vb-2*d);
 check(d<=T&&last.d<=S&&last.d<tail,"strict exact omitted-tail bounds");
 const pivots=[a.L,b.L,last].map(print);
 check(eq(pivots,c.pivots)&&eq([vc,vb,tail],c.tail),"exact signed pivot words and valuations");
 let linking=0;
 for(let j=1;j<c.p;j+=3)linking+=Math.floor(j*c.q/c.p)%2?-1:1;
 check(2*Math.abs(linking)===6,"genuine Burde linking transfer exponent");
 return {p:c.p,q:c.q,sign:c.sign,trace,omittedColumn:omit,weights:w,first:[i,j,T],second:[k,l,S],pivots,vc,vb,tail,absLinking:6};
}
function run(){return certificates.map(runCase);}
module.exports={run};
