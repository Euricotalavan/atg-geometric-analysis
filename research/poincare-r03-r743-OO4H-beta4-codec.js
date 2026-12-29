// Lossless ASCII LZW storage. Two URL-safe base64 digits per 12-bit code.
// 4095 is an explicit reset marker; dictionary starts with ASCII 0..127.
const sy="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function pack(raw){
 let d,next,out=[],w="";
 function reset(){d=new Map();for(let i=0;i<128;i++)d.set(String.fromCharCode(i),i);next=128;}
 reset();
 function emit(k){out.push(sy[k>>6]+sy[k&63]);}
 for(let c of raw){
   if(c.charCodeAt(0)>127)throw Error("non-ASCII");
   let wc=w+c;
   if(d.has(wc)){w=wc;continue;}
   if(!w)throw Error("empty");
   emit(d.get(w));
   if(next===4095){emit(4095);reset();}else{d.set(wc,next++);}
   w=c;
 }
 if(w)emit(d.get(w));
 return out.join("");
}
function unpack(blob){
 let d,next,prev="",out=[];
 function reset(){d=Array.from({length:128},(_,i)=>String.fromCharCode(i));next=128;prev="";}
 reset();
 if(blob.length%2)throw Error("odd code stream");
 for(let i=0;i<blob.length;i+=2){
  let a=sy.indexOf(blob[i]),b=sy.indexOf(blob[i+1]);if(a<0||b<0)throw Error("alphabet");
  let x=64*a+b;if(x===4095){reset();continue;}
  let phrase=x<next?d[x]:x===next&&prev?prev+prev[0]:null;
  if(!phrase)throw Error("bad code");
  out.push(phrase);
  if(prev&&next<4095)d[next++]=prev+phrase[0];
  prev=phrase;
 }
 return out.join("");
}
return {pack,unpack};