// R653 exact necessary connected tDelta=4,width4 census. No realization.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <functional>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <sstream>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;
using U=uint64_t;
using Arr64=array<int,64>;
using Arr20=array<int,20>;
const int V=20,E=32,D=64;
const int pairA[3]={0,0,1},pairB[3]={1,2,2};
int sc(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
int det(int a,int b,int c){assert(a!=b&&b!=c&&a!=c);return (a+1)%3==b?1:-1;}
int pop(U x){return __builtin_popcountll(x);}
int bit(U x){return __builtin_ctzll(x);}
struct DSU{int a[V];DSU(){iota(a,a+V,0);}int f(int x){while(a[x]!=x){a[x]=a[a[x]];x=a[x];}return x;}void join(int x,int y){a[f(x)]=f(y);}};
struct Count {long long rawWord=0,partnerWord=0,canonWord=0,parityMask=0,connMask=0,gaussMask=0,rot=0,planar=0,weighted=0,terminal=0;};
struct Shape{int p;vector<int> l;};
vector<string> words;
void wordgen(string s,array<int,4> c,int maxx){if(s.size()==12){words.push_back(s);return;}for(int t=0;t<=min(3,maxx+1);t++)if(c[t]<3){auto cc=c;cc[t]++;wordgen(s+char('0'+t),cc,max(t,maxx));}}
vector<vector<int>> comps(int n){if(!n)return {{}};vector<vector<int>> out;for(int l=2;l<=n;l+=2)for(auto a:comps(n-l)){a.insert(a.begin(),l);out.push_back(a);}return out;}
vector<Shape> shapes(){vector<Shape> s;for(int p:{1,2,3})for(int a=p==2?1:2;a<=12;a+=2)for(int b=p==2?1:0;b<=12-a;b+=2)for(auto c:comps(12-a-b)){if(count(c.begin(),c.end(),2)>2||!is_sorted(c.begin(),c.end()))continue;vector<int> l={a,b};l.insert(l.end(),c.begin(),c.end());s.push_back({p,l});}return s;}
string norm(const string&w){array<int,4> m={-1,-1,-1,-1};int n=0;string s;for(char c:w){int i=c-'0';if(m[i]<0)m[i]=n++;s+=char('0'+m[i]);}return s;}
vector<string> cyc(string s){set<string> t;for(int z=0;z<2;z++){for(int k=0;k<(int)s.size();k++)t.insert(s.substr(k)+s.substr(0,k));reverse(s.begin(),s.end());}return {t.begin(),t.end()};}
bool canonical(const string&w,const vector<int>&l){
 int d=l[0]+l[1],pos=d;vector<vector<string>> vs;
 for(int k=2;k<(int)l.size();k++){vs.push_back(cyc(w.substr(pos,l[k])));pos+=l[k];}
 function<bool(string,int)> rec=[&](string s,int mask){if(mask==(1<<(int)vs.size())-1)return norm(w.substr(0,d)+s)>=w;int j=0;while(mask>>j&1)j++;for(int k=j;k<(int)vs.size()&&l[k+2]==l[j+2];k++)if(!(mask>>k&1))for(auto &t:vs[k])if(!rec(s+t,mask|1<<k))return false;return true;};
 return rec("",0);
}
bool valid(const string&w,const vector<int>&l, bool &agg){
 int pos=0,used=0;array<int,4> part={0,1,2,3};vector<array<int,4>> cls;
 for(int k=0;k<(int)l.size();k++){array<int,4> par={-1,-1,-1,-1},ct={};int m=0;for(int j=0;j<l[k];j++){int x=w[pos+j]-'0';if(par[x]>=0&&par[x]!=j%2)return false;par[x]=j%2;ct[x]++;m|=1<<x;}
 if(k>=2&&l[k]==2){if(m&used)return false;used|=m;}
 if(l[k]){int r=part[w[pos]-'0'];for(int j=0;j<l[k];j++){int a=part[w[pos+j]-'0'];for(int v=0;v<4;v++)if(part[v]==a)part[v]=r;}}
 if(k>=2)cls.push_back(ct);
 pos+=l[k];}
 if(*min_element(part.begin(),part.end())!=*max_element(part.begin(),part.end()))return false;
 agg=true;for(int a=0;a<(int)cls.size();a++)for(int b=a+1;b<(int)cls.size();b++){int n=0;for(int i=0;i<4;i++)n+=cls[a][i]*cls[b][i];if(n%2)agg=false;}
 return true;
}
struct Trace{int ci,role;bool closed;vector<int> pos,outs,ins;};
struct State{array<int,12> ds,vs;array<array<int,12>,2> f;U par=0;};
struct Pattern{
 Shape sh;string word;vector<Trace> tr;array<int,12> ci,visit,rank;int port[12][2][2];array<vector<int>,4> slots;
 Arr64 fixedF,fixedV;array<int,E> seg{};array<int,4> bo,bi;int end[8];State state[4][8];int pc[16][16];int nseg=0;
 Pattern(Shape s,string w):sh(s),word(w){
  fixedF.fill(-1);fixedV.fill(-1);fill(end,end+8,-1);int edgeN=0,at=0;
  for(int i=0;i<12;i++){int t=w[i]-'0';rank[i]=slots[t].size();slots[t].push_back(i);visit[i]=3*t+rank[i];}
  auto edge=[&](int sg){int d=2*edgeN;seg[edgeN++]=sg;return d;};
  vector<int> rem;for(int j=1;j<4;j++)if(j!=s.p)rem.push_back(j);
  for(int k=0;k<(int)s.l.size();k++){
   int l=s.l[k],startSeg=nseg;bool cl=k>=2;nseg+=l+(cl?0:1);
   for(int j=0;j<l;j++)ci[at+j]=k;
   for(int r=0;r<2;r++){
    Trace t{k,r,cl,{},{},{}};
    if(!cl)t.pos.push_back(-1-(k==0?(r==0?12:16):(r==0?12+rem[0]:16+rem[0])));
    for(int j=0;j<l;j++)t.pos.push_back(at+j);
    if(!cl)t.pos.push_back(-1-(k==0?(r==0?12+s.p:16+s.p):(r==0?16+rem[1]:12+rem[1])));
    int m=t.pos.size();t.outs.assign(m,-1);t.ins.assign(m,-1);
    for(int j=0;j<m-(cl?0:1);j++){int j1=(j+1)%m,d=edge(startSeg+j);t.outs[j]=d;t.ins[j1]=d+1;}
    for(int j=0;j<m;j++){
     if(t.pos[j]>=0){port[t.pos[j]][r][0]=t.outs[j];port[t.pos[j]][r][1]=t.ins[j];assert(t.outs[j]>=0&&t.ins[j]>=0);}
     else{int v=-1-t.pos[j],d=t.outs[j]>=0?t.outs[j]:t.ins[j];assert(d>=0);fixedV[d]=v;assert(end[v-12]<0);end[v-12]=d;}
    }
    tr.push_back(t);
   }
   at+=l;
  }
  assert(at==12);
  for(int i=0;i<4;i++){int d=edge(-1);bo[i]=d;bi[(i+1)%4]=d+1;fixedV[d]=12+i;fixedV[d+1]=12+(i+1)%4;}
  assert(edgeN==E);
  for(int i=0;i<4;i++){int a=bo[i],b=end[i],c=bi[i];fixedF[a^1]=b;fixedF[b^1]=c;fixedF[c^1]=a;fixedF[end[i+4]^1]=end[i+4];}
  for(auto &r:pc)fill(begin(r),std::end(r),-1);int z=0;
  for(int i=0;i<(int)tr.size();i++)for(int j=i+1;j<(int)tr.size();j++)if((tr[i].closed&&tr[j].closed)||(i==0&&tr[j].closed))pc[i][j]=pc[j][i]=z++;
  assert(z<64);
  for(int t=0;t<4;t++)for(int m=0;m<8;m++){
   struct P{int o,i,di,sg,ti;};vector<P> v[3];
   for(int j=0;j<3;j++){
    int q=slots[t][j],a=pairA[j],b=pairB[j];if(m>>j&1)swap(a,b);
    int di=3-a-b,sg=sc(a,b)*(ci[q]==0?-1:1);
    v[a].push_back({port[q][0][0],port[q][0][1],di,sg,2*ci[q]});
    v[b].push_back({port[q][1][0],port[q][1][1],di,sg,2*ci[q]+1});
   }
   State &s=state[t][m];int k=0;
   for(int j=0;j<3;j++){
    assert(v[j].size()==2);auto a=v[j][0],b=v[j][1];
    if(a.ti!=b.ti&&pc[a.ti][b.ti]>=0)s.par^=U(1)<<pc[a.ti][b.ti];
    int sgn=det(a.di,b.di,j)*a.sg*b.sg;array<int,4> dd={a.o,b.o,a.i,b.i};
    for(int h=0;h<4;h++){s.ds[k+h]=dd[h];s.vs[k+h]=3*t+j;}
    // store successor of reverse at the index corresponding to outgoing dart d
    for(int g=0;g<2;g++)for(int h=0;h<4;h++)s.f[g][k+h]=dd[(h+(sgn*(g?-1:1)>0?1:3))%4];
    k+=4;
   }
  }
 }
 vector<int> vertices(const Trace&t,const Arr64&dv){vector<int> v;for(int i=0;i<(int)t.pos.size();i++){int d=t.outs[i]>=0?t.outs[i]:t.ins[i];v.push_back(dv[d]);}return v;}
 int eps(int q,array<int,4> mask,int ds){int y=word[q]-'0',a=pairA[rank[q]],b=pairB[rank[q]];if(mask[y]>>rank[q]&1)swap(a,b);return sc(a,b)*(ci[q]==0?-1:1)*(ds>>y&1?-1:1);}
};
struct FaceData{int n=0,out=-1;array<int,D> fo;vector<vector<int>> faces;};
bool gauss(Pattern&g,const Arr64&dv){
 // Standard necessary chord-interlacement parity on an immersed closed curve; P radial closes outside the original disk.
 for(int ti=0;ti<(int)g.tr.size();ti++)if(ti==0||g.tr[ti].closed){
  auto v=g.vertices(g.tr[ti],dv);array<int,12> a,b;a.fill(-1);b.fill(-1);
  for(int j=0;j<(int)v.size();j++)if(v[j]<12){if(a[v[j]]<0)a[v[j]]=j;else{assert(b[v[j]]<0);b[v[j]]=j;}}
  for(int x=0;x<12;x++)if(b[x]>=0){int m=0;for(int y=0;y<12;y++)if(y!=x&&b[y]>=0)m+=((a[x]<a[y]&&a[y]<b[x])!=(a[x]<b[y]&&b[y]<b[x]));if(m%2)return false;}
 }
 return true;
}
// Exact face permutations. An early count checks connected sphere Euler; only then materialize the true faces.
bool fastSphere(const Arr64&f){
 U seen=0;int n=0;
 while(seen!=~U(0)){int d=bit(~seen),j=d;do{seen|=U(1)<<j;j=f[j];}while(j!=d);if(++n>14)return false;}
 return n==14;
}
FaceData faces(Pattern&g,const Arr64&f,const Arr64&dv){
 FaceData z;z.fo.fill(-1);for(int d=0;d<D;d++)if(z.fo[d]<0){int j=d;vector<int> walk;do{assert(z.fo[j]<0);z.fo[j]=z.n;walk.push_back(j);j=f[j];}while(j!=d);z.faces.push_back(walk);z.n++;}
 z.out=z.fo[g.bo[0]];assert(z.n==14&&z.faces[z.out].size()==4);for(int d:g.bo)assert(z.fo[d]==z.out);return z;
}
bool weighted(FaceData &z,const Arr64&dv){
 int excess=0;
 for(int i=0;i<z.n;i++)if(i!=z.out){int m=0;for(int d:z.faces[i])m+=(dv[d]<12||dv[d]>=16);if(m%2||m==0)return false;excess+=max(0,m-4);}
 return excess<=8;
}
vector<vector<int>> digonWitness(Pattern&g,FaceData&z,const Arr64&dv){
 vector<vector<int>> out;
 for(int i=0;i<z.n;i++)if(i!=z.out&&z.faces[i].size()==2){
  int a=z.faces[i][0],b=z.faces[i][1],x=dv[a],y=dv[b];
  if(x<12&&y<12&&x!=y&&x/3!=y/3&&(a>>1)!=(b>>1)&&g.seg[a>>1]>=0&&g.seg[b>>1]>=0&&g.seg[a>>1]!=g.seg[b>>1]){
    assert(dv[a^1]==y&&dv[b^1]==x);
    out.push_back({i,a,b,x,y,g.seg[a>>1],g.seg[b>>1]});
  }
 }
 return out;
}
string arr(const vector<int>&a){ostringstream s;s<<"[";for(int i=0;i<(int)a.size();i++){if(i)s<<",";s<<a[i];}s<<"]";return s.str();}
void output(Pattern&g,const array<int,4>&m,int ds,const Arr64&dv,FaceData&z,const vector<vector<int>>&dg){
 cout<<"{\"kind\":\"weighted\",\"p\":"<<g.sh.p<<",\"lens\":"<<arr(g.sh.l)<<",\"word\":\""<<g.word<<"\",\"mask\":"<<arr(vector<int>(m.begin(),m.end()))<<",\"ds\":"<<ds<<",\"vertices\":"<<arr(vector<int>(dv.begin(),dv.end()))<<",\"segments\":"<<arr(vector<int>(g.seg.begin(),g.seg.end()))<<",\"rootExterior\":"<<z.out<<",\"faces\":[";
 for(int k=0;k<z.n;k++){if(k)cout<<",";cout<<arr(z.faces[k]);}cout<<"],\"digons\":[";
 for(int k=0;k<(int)dg.size();k++){if(k)cout<<",";cout<<arr(dg[k]);}cout<<"]}\n";
}
void examine(Pattern&g,Count&c,bool detail){
 // Filter by actual mod-two intersections of every two distinct closed curves, including P's proper radial member closed outside Delta.
 unordered_map<U,vector<pair<int,int>>> b;
 for(int j=0;j<8;j++)for(int k=0;k<8;k++)b[g.state[2][j].par^g.state[3][k].par].push_back({j,k});
 for(int i=0;i<8;i++)for(int j=0;j<8;j++){
  auto it=b.find(g.state[0][i].par^g.state[1][j].par);if(it==b.end())continue;
  for(auto [m2,m3]:it->second){
   c.parityMask++;array<int,4> m={i,j,m2,m3};Arr64 dv=g.fixedV;
   for(int t=0;t<4;t++){auto &s=g.state[t][m[t]];for(int k=0;k<12;k++)dv[s.ds[k]]=s.vs[k];}
   DSU uf;for(int e=0;e<E;e++)uf.join(dv[2*e],dv[2*e+1]);bool conn=true;for(int v=1;v<V;v++)if(uf.f(v)!=uf.f(0)){conn=false;break;}if(!conn)continue;c.connMask++;
   if(!gauss(g,dv))continue;c.gaussMask++;
   Arr64 f=g.fixedF;
   for(int ds=0;ds<16;ds++){
    c.rot++;for(int t=0;t<4;t++){auto &s=g.state[t][m[t]];for(int k=0;k<12;k++)f[s.ds[k]^1]=s.f[ds>>t&1][k];}
    if(!fastSphere(f))continue;c.planar++;auto z=faces(g,f,dv);
    if(!weighted(z,dv))continue;c.weighted++;
    auto dg=digonWitness(g,z,dv);
    if(dg.empty())c.terminal++;
    if(detail)output(g,m,ds,dv,z,dg);
   }
  }
 }
}
void printCount(int i,const Shape&s,const Count&c){cout<<"{\"kind\":\"shape\",\"i\":"<<i<<",\"p\":"<<s.p<<",\"lens\":"<<arr(s.l)<<",\"rawWord\":"<<c.rawWord<<",\"partnerWord\":"<<c.partnerWord<<",\"canonWord\":"<<c.canonWord<<",\"parityMask\":"<<c.parityMask<<",\"connMask\":"<<c.connMask<<",\"gaussMask\":"<<c.gaussMask<<",\"rot\":"<<c.rot<<",\"planar\":"<<c.planar<<",\"weighted\":"<<c.weighted<<",\"terminal\":"<<c.terminal<<"}\n";}
int main(int argc,char**argv){
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):114;bool detail=argc<=3||atoi(argv[3])!=0;
 wordgen("",{},-1);assert(words.size()==15400);auto sh=shapes();assert(sh.size()==114);
 for(int i=lo;i<hi;i++){auto &s=sh[i];Count c;
  for(auto &w:words){bool agg=false;if(!valid(w,s.l,agg))continue;c.rawWord++;if(!agg)continue;c.partnerWord++;if(!canonical(w,s.l))continue;c.canonWord++;Pattern g(s,w);examine(g,c,detail);}
  printCount(i,s,c);cout.flush();
 }
}
