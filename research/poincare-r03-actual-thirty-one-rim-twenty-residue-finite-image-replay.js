"use strict";
const records=[
  {
    "v": "XXYYxyyXYYxyyXYYXyxxyXXYxxyy",
    "U": [
      [
        "XXYYxyyXYYxyy",
        -1
      ],
      [
        "XXYxxyy",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      3,
      4,
      0
    ],
    "p": 11,
    "X": [
      0,
      1,
      10,
      5
    ],
    "Y": [
      0,
      2,
      5,
      4
    ]
  },
  {
    "v": "XXYYxyyXYYxyyXYYXyyxxYXXyxxy",
    "U": [
      [
        "YYXXyyxxy",
        1
      ],
      [
        "YXXYxxyXXYxxy",
        -1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      3,
      4,
      0
    ],
    "p": 11,
    "X": [
      0,
      1,
      10,
      5
    ],
    "Y": [
      0,
      2,
      5,
      4
    ]
  },
  {
    "v": "XXYxyXYxxyXYxyXYYXyxYXyyxYXyxY",
    "U": [
      [
        "XXYxyXYYxyXYxxyXYxy",
        -1
      ],
      [
        "XXyxYXyxxYXyxYXXyxYXyxx",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      0,
      3,
      4
    ],
    "p": 11,
    "X": [
      0,
      1,
      10,
      1
    ],
    "Y": [
      1,
      1,
      8,
      9
    ]
  },
  {
    "v": "XXYxxyXXYxyyXYYxyyXYYxyyXYYxyy",
    "U": [
      [
        "XYYXyxxYXXyxx",
        -1
      ],
      [
        "XXYxxyy",
        1
      ]
    ],
    "x": null,
    "y": null,
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      0,
      2,
      3,
      1
    ]
  },
  {
    "v": "XXYYxxyXYYXyyxYXXYxxyXYYxyXYXY",
    "U": [
      [
        "XXYYxxyXYXY",
        1
      ],
      [
        "yXYYxxyXYXYXY",
        1
      ]
    ],
    "x": [
      0,
      2,
      1,
      4,
      3
    ],
    "y": [
      1,
      2,
      3,
      4,
      0
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      2
    ],
    "Y": [
      1,
      6,
      1,
      0
    ]
  },
  {
    "v": "XXYxyyXYYxyXXYxyyXYxxyXXYxyyxY",
    "U": [
      [
        "XXYxyyXYYxy",
        -1
      ],
      [
        "XXyxYYXyxxYXyxx",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      0,
      3,
      4
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      0,
      2,
      3,
      3
    ]
  },
  {
    "v": "XXYxxyXYYXyxxYXyyxYYXyxxyXYYxy",
    "U": [
      [
        "XXYxxyXYYxy",
        1
      ],
      [
        "YXyyxYXXYxyyxYXXyxx",
        -1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      0,
      3,
      4
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      0,
      2,
      3,
      3
    ]
  },
  {
    "v": "XXYxxyXYYXXyyxYYXXyxxyXYYXyyxY",
    "U": [
      [
        "XXYYxxyyx",
        -1
      ],
      [
        "yXYYXyyxYYXXyxx",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      2,
      3,
      1,
      4,
      0
    ],
    "p": 11,
    "X": [
      0,
      1,
      10,
      4
    ],
    "Y": [
      0,
      2,
      5,
      5
    ]
  },
  {
    "v": "XXYxxyXXYxxyXXYxyyXYYxyyXYYxyy",
    "U": [
      [
        "XXYYxyyXYYxyy",
        -1
      ],
      [
        "YYXXyxxYXXyxx",
        -1
      ]
    ],
    "x": [
      1,
      2,
      3,
      4,
      0
    ],
    "y": [
      1,
      2,
      4,
      0,
      3
    ],
    "p": 11,
    "X": [
      0,
      1,
      10,
      1
    ],
    "Y": [
      0,
      2,
      5,
      5
    ]
  },
  {
    "v": "XXYYxyyXYYXyyxxYYXXyxxYXXYxxyy",
    "U": [
      [
        "YYXyyxx",
        -1
      ],
      [
        "XXYYxyyXYYxyyXYYXyyxx",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      0,
      3,
      4
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      0,
      2,
      3,
      3
    ]
  },
  {
    "v": "XXYYxxyyXXYYxyyXYYXyyxxYXXYxxy",
    "U": [
      [
        "YXXYxxyXXYxxy",
        -1
      ],
      [
        "YXXyyxx",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      0,
      3,
      4
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      0,
      2,
      3,
      3
    ]
  },
  {
    "v": "XXyyxyxYYXYYxyyXyXYYxYYXyyxyxYY",
    "U": [
      [
        "XyyXyyxyxYxYY",
        -1
      ],
      [
        "XYYxyyXyXYXYYxx",
        1
      ]
    ],
    "x": [
      1,
      2,
      3,
      4,
      0
    ],
    "y": [
      0,
      2,
      4,
      3,
      1
    ],
    "p": 11,
    "X": [
      0,
      1,
      10,
      4
    ],
    "Y": [
      0,
      1,
      10,
      9
    ]
  },
  {
    "v": "XXyxYXYXyxYYYYYxYXYXXyxYYYYYYxY",
    "U": [
      [
        "yxyXyyyyyyXYxx",
        1
      ],
      [
        "yXyyyyyyXYxxyx",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      4,
      0,
      3
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      0,
      2,
      3,
      1
    ]
  },
  {
    "v": "XXyxYYYYxYXYXXyxYYYxYXYXyxyXYxY",
    "U": [
      [
        "yxyXyyyyXYxx",
        1
      ],
      [
        "yXyyyyXYxxyx",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      4,
      0,
      3
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      0,
      2,
      3,
      1
    ]
  },
  {
    "v": "XXyxYXYxyxyXyXYxyxyXYxYXXyxYYxY",
    "U": [
      [
        "yXyyXYxxyxyXyyXYxx",
        -1
      ],
      [
        "yXyXYxyxyXyXYxxyx",
        -1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      2,
      3,
      1,
      4,
      0
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      0,
      1,
      6,
      5
    ]
  },
  {
    "v": "XXyxYXYXyxYxYXYXyxYxYXYXXyxYYxY",
    "U": [
      [
        "yxyXyyXYxx",
        -1
      ],
      [
        "XYXXyxYYxY",
        1
      ]
    ],
    "x": [
      0,
      2,
      1,
      4,
      3
    ],
    "y": [
      1,
      3,
      2,
      0,
      4
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      2
    ],
    "Y": [
      1,
      0,
      6,
      1
    ]
  },
  {
    "v": "XXyXYYxxyyXYXYYxyyXyXYXYYxxyyXY",
    "U": [
      [
        "yxYYXXyyxyxYY",
        -1
      ],
      [
        "yxYYXXyyxyxYxx",
        1
      ]
    ],
    "x": null,
    "y": null,
    "p": 11,
    "X": [
      0,
      1,
      10,
      3
    ],
    "Y": [
      0,
      3,
      7,
      5
    ]
  },
  {
    "v": "XXYXyyXYXXYXyyXYXXyyxYYxyxYYxyy",
    "U": [
      [
        "YYxyxYYxyyyxYYxyxx",
        1
      ],
      [
        "YYXyyXYXXyyXYXyyXY",
        -1
      ]
    ],
    "x": [
      1,
      2,
      3,
      4,
      0
    ],
    "y": [
      1,
      2,
      4,
      0,
      3
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      1
    ],
    "Y": [
      1,
      0,
      5,
      1
    ]
  },
  {
    "v": "XXyXyxyxYXyXYXYxYxxyXYYXYxxyyxY",
    "U": [
      [
        "XXyXyxyxY",
        1
      ],
      [
        "yXYYXXyxyyxYXXyxyyxY",
        1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      3,
      4,
      0
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      3
    ],
    "Y": [
      1,
      1,
      1,
      2
    ]
  },
  {
    "v": "XXYXyxxyXYXXyyyXXYXyxxyXYXXyyyy",
    "U": [
      [
        "YXXYxyxx",
        -1
      ],
      [
        "YYYYxxyxYXXyyy",
        -1
      ]
    ],
    "x": [
      0,
      1,
      3,
      4,
      2
    ],
    "y": [
      1,
      2,
      0,
      3,
      4
    ],
    "p": 7,
    "X": [
      0,
      1,
      6,
      2
    ],
    "Y": [
      0,
      1,
      6,
      5
    ]
  }
];
const IdP=[0,1,2,3,4],IdM=[1,0,0,1];
const score=(w,x)=>[...w].reduce((a,y)=>a+(x===y)-(x.toUpperCase()===y),0);
const mulP=(a,b)=>b.map(x=>a[x]);
const invP=a=>IdP.map(x=>a.indexOf(x));
const parity=a=>a.reduce((n,x,i)=>n+a.slice(i+1).filter(y=>x>y).length,0)&1;
const keyP=a=>a.join(",");
function matrices(p){
 const mod=x=>((x%p)+p)%p;
 return {
  guard:([a,b,c,d])=>mod(a*d-b*c)===1,
  inv:([a,b,c,d])=>[d,mod(-b),mod(-c),a],
  mul:([a,b,c,d],[f,g,h,i])=>[mod(a*f+b*h),mod(a*g+b*i),mod(c*f+d*h),mod(c*g+d*i)],
  key:a=>(a.find(x=>x)<=(p-1)/2?a:a.map(x=>mod(-x))).join(",")
 };
}
function read(w,x,y,mul,inv,I){const D={x,y,X:inv(x),Y:inv(y)};return [...w].reduce((a,c)=>mul(a,D[c]),I);}
function order(S,mul,key,I){
 const Q=[I],V=new Set([key(I)]);
 for(let i=0;i<Q.length;i++)for(const s of S){
  const z=mul(Q[i],s),k=key(z);
  if(!V.has(k)){V.add(k);Q.push(z);}
 }
 return Q.length;
}
function test(v,U,x,y,mul,inv,key,I,size,guard){
 if(!guard(x)||!guard(y))throw Error("incorrect range");
 const p=score(v,"y"),q=-score(v,"x"),e=q&1;
 if(!(p&1))throw Error("x not orientation-odd");
 const value=w=>read(w,x,y,mul,inv,I);
 if(key(value(v))!==key(I))throw Error("v relation");
 const full=order([x,y],mul,key,I);
 // Real cover generators after contracting the lift of x joining the two sheets.
 const H=["xx",e?"yX":"y",e?"xy":"xyX"].map(value);
 const cover=order(H,mul,key,I);
 if(full!==size||cover!==size)throw Error("image not onto: "+JSON.stringify({v,full,cover,size}));
 return U.map(([u,d])=>{
  if(score(u,"x")*p+score(u,"y")*q!==d||Math.abs(d)!==1)throw Error("native degree");
  const a=value(u);
  if(key(mul(a,a))!==key(I)||key(a)===key(I))throw Error("native square relation");
  return {u,d,value:a,full,cover};
 });
}
function run(){
 return records.map(({v,U,x,y,p,X,Y})=>{
  const {mul,inv,key,guard}=matrices(p);
  return {v,p,
   A5:x===null?null:test(v,U,x,y,mulP,invP,keyP,IdP,60,a=>a.length===5&&new Set(a).size===5&&!parity(a)),
   PSL:test(v,U,X,Y,mul,inv,key,IdM,p*(p*p-1)/2,guard)};
 });
}
module.exports={run};
