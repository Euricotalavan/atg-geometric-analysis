// All five marked PR14 screen witnesses. Source immutable commit 4c78529b6bf708324847f1e3d537663fd9324f4c.
// Direct free-word Artin verification, not a search and not exhaustive screen generation.
const rows=[
  [
    "screen",
    "29012",
    "29",
    "-16",
    "-4",
    "-3",
    "3",
    "2",
    "1",
    "1",
    "-2",
    "-3",
    "4",
    "5",
    "9",
    "30",
    "14 2",
    "231",
    "1",
    "-2",
    "1",
    "14",
    "17",
    "39",
    "3"
  ],
  [
    "screen",
    "37382",
    "37",
    "-11",
    "-7",
    "6",
    "6",
    "-5",
    "-2",
    "-1",
    "4",
    "3",
    "-15",
    "-10",
    "-6",
    "426",
    "29 1 1 1 3 1",
    "321",
    "-1",
    "-4",
    "2",
    "12",
    "29",
    "43",
    "5"
  ],
  [
    "screen",
    "37382",
    "37",
    "-11",
    "-7",
    "6",
    "6",
    "-5",
    "-2",
    "-1",
    "4",
    "3",
    "-15",
    "-10",
    "-6",
    "426",
    "29 1 3 1 1 1",
    "231",
    "-1",
    "-4",
    "2",
    "12",
    "29",
    "43",
    "5"
  ],
  [
    "screen",
    "39428",
    "39",
    "-12",
    "-9",
    "5",
    "7",
    "-4",
    "2",
    "-4",
    "13",
    "14",
    "-43",
    "-46",
    "-49",
    "5810",
    "125 1 1 5 3 1",
    "231",
    "-1",
    "-14",
    "1",
    "109",
    "169",
    "203",
    "33"
  ],
  [
    "screen",
    "39428",
    "39",
    "-12",
    "-9",
    "5",
    "7",
    "-4",
    "2",
    "-4",
    "13",
    "14",
    "-43",
    "-46",
    "-49",
    "5810",
    "125 1 3 5 1 1",
    "321",
    "-1",
    "-14",
    "1",
    "109",
    "169",
    "203",
    "33"
  ]
];
const reps=[
  {
    "q": 11,
    "matrices": [
      [
        0,
        10,
        1,
        2
      ],
      [
        0,
        1,
        10,
        2
      ],
      [
        2,
        4,
        5,
        5
      ]
    ]
  },
  {
    "q": 7,
    "matrices": [
      [
        0,
        1,
        6,
        5
      ],
      [
        0,
        2,
        3,
        6
      ],
      [
        0,
        2,
        3,
        0
      ]
    ]
  },
  {
    "q": 7,
    "matrices": [
      [
        0,
        1,
        6,
        6
      ],
      [
        0,
        2,
        3,
        5
      ],
      [
        3,
        2,
        2,
        4
      ]
    ]
  },
  {
    "q": 13,
    "matrices": [
      [
        0,
        1,
        12,
        4
      ],
      [
        0,
        2,
        6,
        4
      ],
      [
        3,
        11,
        6,
        5
      ]
    ]
  },
  {
    "q": 13,
    "matrices": [
      [
        0,
        1,
        12,
        4
      ],
      [
        0,
        2,
        6,
        4
      ],
      [
        6,
        3,
        8,
        2
      ]
    ]
  }
];
const red=w=>{const r=[];for(const x of w){if(r.length&&r.at(-1)===-x)r.pop();else r.push(x)}return r};
const invw=w=>[...w].reverse().map(x=>-x);
const subst=(w,images)=>red(w.flatMap(x=>x>0?images[x-1]:invw(images[-x-1])));
const exp=(w,i)=>w.reduce((s,x)=>s+(x===i?1:x===-i?-1:0),0);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const assert=(a,msg)=>{if(!a)throw Error(msg)};
for(let j=0;j<rows.length;j++){
 const row=rows[j],{q,matrices:X}=reps[j];
 const z=row.slice(3,9).map(Number),f=row.slice(9,15).map(Number),F=[[f[0],f[1],f[2]],[f[1],f[3],f[4]],[f[2],f[4],f[5]]],M=Array.from({length:4},()=>Array(4).fill(0));
 let l=0;for(let i=0;i<4;i++)for(let k=i+1;k<4;k++){M[i][k]=M[k][i]=-z[l];M[i][i]+=z[l];M[k][k]+=z[l++];}
 const minor=M.slice(1).map(r=>r.slice(1));assert(eq(minor.map(r=>F[0].map((_,k)=>r.reduce((v,a,i)=>v+a*F[i][k],0))),[[1,0,0],[0,1,0],[0,0,1]]),"inverse");
 const runs=row[16].split(" ").map(Number),tips=row[17].split("").map(Number),eta=Number(row[18]),tw=Number(row[19]);
 const seq=runs.flatMap((n,k)=>Array(n).fill(k%2===0?1:-2)).concat(Array.from({length:Math.abs(3*tw)},()=>tw<0?[-2,-1]:[1,2]).flat());
 let images=[[1],[2],[3]];
 for(const s of seq){let i=Math.abs(s),A=[[1],[2],[3]];if(s>0){A[i-1]=[i,i+1,-i];A[i]=[i]}else{A[i-1]=[i+1];A[i]=[-i-1,i,i+1]}images=A.map(w=>subst(w,images));}
 const W=images.map((w,i)=>{assert(w.length%2===1&&w[(w.length-1)/2]===i+1,"pure");let a=w.slice(0,(w.length-1)/2);assert(eq(w,red([...a,i+1,...invw(a)])),"conjugator");return a});
 const E=W.map(w=>[1,2,3].map(i=>exp(w,i))),target=tips.map(i=>tips.map(k=>eta*F[i-1][k-1]));
 assert(E.every((r,i)=>r.every((x,k)=>i===k||x===target[i][k])),"off-diagonal marking");
 const corrections=E.map((r,i)=>target[i][i]-r[i]),rels=W.map((w,i)=>red(w.concat(Array(Math.abs(corrections[i])).fill(Math.sign(corrections[i])*(i+1)))));
 const mod=x=>(x%q+q)%q,mul=(a,b)=>[mod(a[0]*b[0]+a[1]*b[2]),mod(a[0]*b[1]+a[1]*b[3]),mod(a[2]*b[0]+a[3]*b[2]),mod(a[2]*b[1]+a[3]*b[3])],inv=x=>[x[3],mod(-x[1]),mod(-x[2]),x[0]],I=[1,0,0,1],N=[q-1,0,0,q-1],ev=w=>w.reduce((a,x)=>mul(a,x>0?X[x-1]:inv(X[-x-1])),I);
 assert(X.every(x=>mod(x[0]*x[3]-x[1]*x[2])===1),"det=1");const signs=rels.map(ev);
 assert(signs.every(x=>eq(x,I)||eq(x,N)),"relators");assert(X.some(x=>!eq(x,I)&&!eq(x,N)),"nontrivial");
 console.log(JSON.stringify({id:row[1],tips,q,wordLength:seq.length,E,corrections,relatorLengths:rels.map(w=>w.length),signs}));
}
