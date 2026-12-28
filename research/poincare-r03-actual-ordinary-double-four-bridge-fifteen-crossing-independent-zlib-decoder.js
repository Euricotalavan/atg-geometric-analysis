function decompressNativeLine(line) {
 const [ns,sha,b64]=line.split(" "), N=Number(ns);
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
 let src=new Uint8Array((b64.length*3)/4),p=0,tmp=0,bits=0;
 for(const x of b64){if(x==="=")break;const u=alphabet.indexOf(x);if(u<0)throw Error("base64");tmp=(tmp<<6)|u;bits+=6;if(bits>=8){bits-=8;src[p++]=tmp>>bits&255;}}
 src=src.slice(0,p);
 if((src[0]&15)!==8||((src[0]<<8)|src[1])%31||(src[1]&32))throw Error("zlib header");
 let q=16;
 function rd(n){let r=0;for(let j=0;j<n;j++,q++){if(q>=8*(src.length-4))throw Error("EOF");r|=((src[q>>3]>>(q&7))&1)<<j}return r}
 function H(L){let count=Array(16).fill(0),next=Array(16).fill(0),table=new Map,c=0;
 for(const x of L)if(x)count[x]++;
 for(let i=1;i<=15;i++){c=(c+count[i-1])*2;next[i]=c}
 for(let i=0;i<L.length;i++){let n=L[i];if(!n)continue;let t=next[n]++,v=0;for(let j=0;j<n;j++)v=(v<<1)|((t>>j)&1);table.set((n<<16)|v,i)}
 return table;}
 function sym(H){let b=0;for(let n=1;n<=15;n++){b|=rd(1)<<(n-1);let s=H.get((n<<16)|b);if(s!==undefined)return s}throw Error("Huffman")}
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
 DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 let out=new Uint8Array(N),j=0,last=0;const put=x=>{if(j>=N)throw Error("output overflow");out[j++]=x};
 while(!last){last=rd(1);let type=rd(2);if(type===0){q=(q+7)&~7;let len=rd(16),neg=rd(16);if((len^neg)!==65535)throw Error("stored length");while(len--)put(rd(8));continue}
 let lit,dist;
 if(type===1){lit=H(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));dist=H(Array(32).fill(5));}
 else if(type===2){let nl=rd(5)+257,nd=rd(5)+1,nc=rd(4)+4,order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],cl=Array(19).fill(0);
 for(let i=0;i<nc;i++)cl[order[i]]=rd(3);let h=H(cl),L=[];while(L.length<nl+nd){let s=sym(h);if(s<16)L.push(s);else if(s===16){let m=rd(2)+3,v=L.at(-1);if(v===undefined)throw Error("repeat");while(m--)L.push(v)}else{let m=(s===17?rd(3)+3:rd(7)+11);while(m--)L.push(0)}}if(L.length!==nl+nd)throw Error("length mismatch");lit=H(L.slice(0,nl));dist=H(L.slice(nl));}
 else throw Error("reserved block");
 for(;;){let x=sym(lit);if(x<256)put(x);else if(x===256)break;else{let idx=x-257;if(idx<0||idx>=LB.length)throw Error("length");let len=LB[idx]+rd(LE[idx]),d=sym(dist);if(d>=DB.length)throw Error("distance");let gap=DB[d]+rd(DE[d]);if(gap>j)throw Error("past output");while(len--)put(out[j-gap]);}}
 }
 if(j!==N)throw Error("wrong length "+j+" != "+N);
 let a=1,b=0;for(let x of out){a=(a+x)%65521;b=(b+a)%65521};const adler=(b*65536+a)>>>0,want=(((src.at(-4)<<24)|(src.at(-3)<<16)|(src.at(-2)<<8)|src.at(-1))>>>0);if(adler!==want)throw Error("adler");
 let s="";for(let i=0;i<N;i+=10000)s+=String.fromCharCode(...out.slice(i,i+10000));return s;
}