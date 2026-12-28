// R660 independent t8 v16 actual root ribbon: multiset-first word recursion,
// incidence records by actual track sequences, signed missing-coordinate rotations.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
using U=uint64_t;
const int T=6,Q=12,V=14,E=23,D=46,O=8;
using Word=array<int,Q>;
vector<Word> all;
void words(int k,Word&w,int*left,int names){
 if(k==Q){all.push_back(w);return;}
 for(int j=0;j<T;j++)if(left[j]&&(j<2||left[j]<2||j==names)){
    w[k]=j;bool fresh=j>=2&&left[j]==2;left[j]--;words(k+1,w,left,names+fresh);left[j]++;
 }
}
void shapes(int first,int un,int lo,vector<int>&a,vector<vector<int>>&b){
 if(un==0){b.push_back(a);return;}
 for(int i=lo;i<=un;i+=2){a.push_back(i);shapes(first,un-i,i,a,b);a.pop_back();}
}
bool keepWord(const Word&w,const vector<int>& S){
 int c2=0,at=0;vector<int> rows;
 for(size_t i=0;i<S.size();i++){
  int bits[2]={},p=0;
  for(int j=0;j<S[i];j++){int d=1<<w[at+j];bits[j&1]|=d;p^=d;}
  if(bits[0]&bits[1])return false;
  if(i>0){if(S[i]==2){if(c2&(bits[0]|bits[1]))return false;c2|=bits[0]|bits[1];}
    for(int q:rows)if(__builtin_popcount(p&q)&1)return false;rows.push_back(p);}
  at+=S[i];
 }
 return true;
}
int signCyc(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
struct Union{array<int,V>r;Union(){iota(r.begin(),r.end(),0);}int f(int a){while(r[a]!=a){r[a]=r[r[a]];a=r[a];}return a;}void edge(int a,int b){r[f(a)]=f(b);}};
struct Cnt{U words=0,lab=0,conn=0,sphere=0,even=0,budget=0,guard=0,sameE=0;};
struct RaySet{
 int size=0;
 array<int,8>ray{},vertex{},next{};
 void add(int v,const vector<int>&z){
    for(size_t j=0;j<z.size();j++){ray[size]=z[j];vertex[size]=v;next[size]=z[(j+1)%z.size()];size++;}
 }
};
struct Ribbon{
 array<int,D> V0,F0;
 array<int,E> label;
 array<array<RaySet,4>,T> S;
 vector<int> L;Word w;int p;
 Ribbon(const vector<int>& l,const Word& W,int pp):L(l),w(W),p(pp){
  V0.fill(-1);F0.fill(-1);int ed=0,ns=0;
  auto edge=[&](int name){assert(ed<E);label[ed]=name;return 2*ed++;};
  auto put=[&](int v,const vector<int>&z){for(int j=0;j<(int)z.size();j++){V0[z[j]]=v;F0[z[j]^1]=z[(j+1)%(int)z.size()];}};
  int fw[4],bw[4];for(int j=0;j<4;j++){int d=edge(-10-j);fw[j]=d;bw[(j+1)%4]=d+1;}
  int in[Q+4],out[Q+4],comp[Q],end[V];fill(end,end+V,-1);
  auto trace=[&](const vector<int>&order,bool circle,int start,int finish,int base){
    vector<int> nodes;if(!circle)nodes.push_back(-1-start);nodes.insert(nodes.end(),order.begin(),order.end());if(!circle)nodes.push_back(-1-finish);
    for(int i=0;i<(int)nodes.size()-!circle;i++){
     int j=(i+1)%nodes.size(),a=nodes[i],b=nodes[j],d=edge(base+i);
     if(a<0)end[-1-a]=d;else out[a]=d;
     if(b<0)end[-1-b]=d^1;else in[b]=d^1;
    }
  };
  int begin=0;
  for(int k=0;k<(int)l.size();k++){
   vector<int>a;for(int j=0;j<l[k];j++){a.push_back(begin+j);comp[begin+j]=k;}
   trace(a,k>0,O,O+p,ns);begin+=l[k];ns+=l[k]+(k==0);
  }
  assert(begin==Q);
  trace({Q,Q+1},false,O+(p==1?2:1),O+5,ns);
  trace({Q+2,Q+3},false,O+4,O+(p==1?3:2),ns);
  assert(ed==E);
  for(int j=0;j<4;j++)put(O+j,{fw[j],end[O+j],bw[j]});
  put(O+4,{end[O+4]});put(O+5,{end[O+5]});
  for(int t=0;t<T;t++){
   vector<int>o;for(int j=0;j<Q;j++)if(w[j]==t)o.push_back(j);assert(o.size()==2);
   if(t>=2){
    int a=o[0],b=o[1];S[t][0].add(t+2,{out[a],out[b],in[a],in[b]});S[t][1].add(t+2,{out[a],in[b],in[a],out[b]});continue;
   }
   for(int sel=0;sel<2;sel++)for(int d=0;d<2;d++){
    for(int r=0;r<2;r++){
     int x=o[r^sel],y=Q+2*r+t;
     int s=signCyc(2,1-r)*signCyc(r,2)*(comp[x]==0?-1:1)*(d?-1:1);
     if(s>0)S[t][sel+2*d].add(t*2+r,{out[y],out[x],in[y],in[x]});
     else S[t][sel+2*d].add(t*2+r,{out[y],in[x],in[y],out[x]});
    }
   }
  }
 }
 static int target(int v){return v<4?v/2:v-2;}
 void run(Cnt& z){
  for(int k=0;k<256;k++){
   z.lab++;array<int,D> v=V0,f=F0;
   for(int t=0;t<T;t++){
     const auto& a=S[t][t<2?(k>>(2*t)&3):(k>>(t+2)&1)];
     for(int i=0;i<a.size;i++){int d=a.ray[i];v[d]=a.vertex[i];f[d^1]=a.next[i];}
   }
   Union u;for(int i=0;i<D;i+=2)u.edge(v[i],v[i+1]);bool con=true;for(int j=0;j<V;j++)if(u.f(O)!=u.f(j)){con=false;break;}
   if(!con)continue;z.conn++;
   U seen=0;int num=0,odd=0,pen=0,dig=0;vector<int> wt;
   while(seen!=(U(1)<<D)-1){
     int st=__builtin_ctzll(((U(1)<<D)-1)^seen),r=st,q=-1,n=0,m=0;bool oldR=false;
     do{assert(!(seen>>r&1));seen|=U(1)<<r;n++;int a=v[r];m+=a<O||a>=O+4;oldR|=a>=O&&a<O+4;q=r;r=f[r];}while(r!=st);
     num++;
     if(st==0){assert(n==4);continue;}
     wt.push_back(m);odd|=m%2;pen+=max(0,m-4);
     if(n==2&&!oldR&&v[st]<O&&v[q]<O&&target(v[st])!=target(v[q])&&st/2!=q/2&&label[st/2]!=label[q/2])dig++;
   }
   if(num!=E-V+2)continue;z.sphere++;
   if(odd)continue;z.even++;
   if(pen>4)continue;z.budget++;
   if(dig>1)continue;z.guard++;
   if((k&1)==(k>>2&1))z.sameE++;
   cout<<"SURVIVE p "<<p<<" L ";for(int n:L)cout<<n<<",";cout<<" w ";for(int a:w)cout<<a;
   cout<<" m "<<k<<" des ";for(int a:wt)cout<<a<<",";cout<<" dig "<<dig<<"\n";
  }
 }
};
int main(int argc,char**argv){
 Word w{};int c[6]={2,2,2,2,2,2};words(0,w,c,2);assert(all.size()==311850);
 vector<vector<int>> S;for(int i=2;i<=Q;i+=2){vector<int> x={i};shapes(i,Q-i,2,x,S);}
 assert(S.size()==19);
 int id=argc>1?stoi(argv[1]):-1,sel=argc>2?stoi(argv[2]):0;
 for(int i=0;i<(int)S.size();i++)if(id<0||i==id)for(int p:{1,3})if(!sel||p==sel){
   Cnt z;const auto& a=S[i];for(const auto& w:all)if(keepWord(w,a)){z.words++;Ribbon x(a,w,p);x.run(z);}
   cout<<"TOTAL "<<i<<" p "<<p<<" L ";for(int q:a)cout<<q<<",";
   cout<<" words "<<z.words<<" lab "<<z.lab<<" conn "<<z.conn<<" sphere "<<z.sphere<<" even "<<z.even<<" budget "<<z.budget<<" guard "<<z.guard<<" sameE "<<z.sameE<<"\n";cout.flush();
 }
}
