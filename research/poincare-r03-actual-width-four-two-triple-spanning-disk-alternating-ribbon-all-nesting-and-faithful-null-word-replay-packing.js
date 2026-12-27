// Lossless ASCII LZW16 + base64, with explicit reset code 256. No external libraries.
const ABC="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function lzw(s){
  if(!s.length)return [];
  let d=new Map(),next=257,out=[],p=s.charCodeAt(0);
  if(p>127)throw Error("nonASCII");
  for(let i=1;i<s.length;i++){
    let c=s.charCodeAt(i);if(c>127)throw Error("nonASCII");
    let k=p*256+c,v=d.get(k);
    if(v!==undefined)p=v;
    else{
      out.push(p);
      if(next<65536)d.set(k,next++);
      else{out.push(256);d=new Map();next=257;}
      p=c;
    }
  }
  out.push(p);return out;
}
function unlzw(codes){
  let d=[],next=257,p=null,out=[];
  for(let c of codes){
    if(c===256){d=[];next=257;p=null;continue;}
    let s=c<256?String.fromCharCode(c):d[c];
    if(s===undefined&&c===next&&p!==null)s=p+p[0];
    if(s===undefined)throw Error("bad code "+c+" next "+next);
    out.push(s);
    if(p!==null&&next<65536)d[next++]=p+s[0];
    p=s;
  }
  return out.join("");
}
function b64codes(codes){
  let out=[],bytes=[];
  for(let c of codes)bytes.push(c>>8,c&255);
  for(let i=0;i<bytes.length;i+=3){
    let a=bytes[i],b=bytes[i+1],c=bytes[i+2],x=(a<<16)|((b||0)<<8)|(c||0);
    out.push(ABC[(x>>18)&63],ABC[(x>>12)&63],b===undefined?"=":ABC[(x>>6)&63],c===undefined?"=":ABC[x&63]);
  }return out.join("");
}
function unb64codes(s){
  let b=[];for(let i=0;i<s.length;i+=4){
    let a=ABC.indexOf(s[i]),c=ABC.indexOf(s[i+1]),d=ABC.indexOf(s[i+2]),e=ABC.indexOf(s[i+3]);
    if(a<0||c<0)throw Error("bad b64");let x=(a<<18)|(c<<12)|((d<0?0:d)<<6)|(e<0?0:e);
    b.push(x>>16);if(d>=0)b.push((x>>8)&255);if(e>=0)b.push(x&255);
  }
  if(b.length%2)throw Error("odd bytes");
  let out=[];for(let i=0;i<b.length;i+=2)out.push((b[i]<<8)|b[i+1]);return out;
}
function pack(s){return b64codes(lzw(s))}
function unpack(s){return unlzw(unb64codes(s))}

// Dictionary-compress repeated complete parent-tree witness objects across all output records.
function dedup(lines){
  const dict=[],map=new Map(),records=[];
  for(let line of lines){let x=JSON.parse(line);
    if(x.record){let refs=[];for(let t of x.record.passing){
      let k=JSON.stringify(t);if(!map.has(k)){map.set(k,dict.length);dict.push(t)}
      refs.push(map.get(k))
    }x.record.passing=refs}
    records.push(x)
  }
  return {dict:dict.map(x=>JSON.stringify(x)+"\n").join(""),records:records.map(x=>JSON.stringify(x)+"\n").join("")}
}
function restore(dictText,recordsText){
  const dict=dictText.trimEnd().split("\n").map(JSON.parse);
  const out=[];
  for(let l of recordsText.trimEnd().split("\n")){
    let x=JSON.parse(l);if(x.record)x.record.passing=x.record.passing.map(i=>dict[i]);out.push(JSON.stringify(x))
  }
  return out.join("\n")+"\n";
}
