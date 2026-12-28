// R660 exact long-side necessary census for genuine eight-triple v6 with both extra fibers long.
// Overcomplete oriented nine-token words; no closed rotations, reversals, or equal-list swaps factored.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <numeric>
#include <string>
#include <vector>
using namespace std;
using U=uint64_t;
constexpr int V=24,E=36,D=72;
constexpr int W[12]={0,1,2,3,0,3,4,5,4,1,2,5};
constexpr int BM[3][2]={{0,5},{1,2},{3,4}};
constexpr int POS[6][2]={{0,4},{1,9},{2,10},{3,5},{6,8},{7,11}};
constexpr int aa[3]={0,0,1},bb[3]={1,2,2};
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
int target(int v){if(v<12)return W[v];assert(v<18);return 6+(v-12)/3;}
struct UF{int a[V];UF(){iota(a,a+V,0);}int f(int i){while(i!=a[i]){a[i]=a[a[i]];i=a[i];}return i;}void join(int i,int j){a[f(i)]=f(j);}};
struct Count{U words=0,oriented=0,endpoint=0,noncross=0,domain=0,connect=0,rotation=0,sphere=0,even=0,clean=0,win=0;};
struct Arm{int o,i,missing,sign;};
struct Local{int dart[12],v[12],next[2][12];};
struct Graph{
 int p;
 int F0[D],dv0[D],fixed[D],edgePort[18],seg[E],in[9][2],out[9][2],VTX[9][2],sz=0,ns=0,o[24],b[24];
 int first[2],last[2],which[9],vis[2][3],nv[2]={},port[12],boundary[V];
 Local loc[2][8];
 Graph(int pp,const vector<int>& L,const array<int,9>&t,int dirs,int roles):p(pp){
  fill(F0,F0+D,-1);fill(dv0,dv0+D,-1);fill(fixed,fixed+D,-1);fill(boundary,boundary+V,-1);fill(o,o+24,-1);fill(b,b+24,-1);fill(edgePort,edgePort+18,-1);fill(port,port+12,-1);
  for(int j=0;j<9;j++){which[j]=(t[j]<3?-1:t[j]-3);if(which[j]>=0)vis[which[j]][nv[which[j]]++]=j;}
  assert(nv[0]==3&&nv[1]==3);
  vector<int> cyc;
  if(p==1){cyc.push_back(18);for(int i=0;i<12;i++)cyc.push_back(i);for(int r=19;r<=21;r++)cyc.push_back(r);}
  else{for(int r=18;r<=21;r++)cyc.push_back(r);for(int i=11;i>=0;i--)cyc.push_back(i);}
  assert(cyc.size()==16);
  for(int i=0;i<16;i++){int u=cyc[i],v=cyc[(i+1)%16],d=edge(-1-i);o[u]=d;b[v]=d+1;fixed[d]=u;fixed[d+1]=v;boundary[u]=i;}
  int r0=p==1?20:19,r1=p==1?21:20;
  first[0]=r0;first[1]=22;last[0]=23;last[1]=r1;
  int pos=0;
  for(int k=0;k<(int)L.size();k++){int len=L[k],id=ns;bool cl=k>0;ns+=len+!cl;
   for(int r=0;r<2;r++){
    vector<int> z;if(!cl)z.push_back(-1-first[r]);
    for(int i=0;i<len;i++)z.push_back(pos+i);
    if(!cl)z.push_back(-1-last[r]);
    for(int i=0;i<(int)z.size()-(cl?0:1);i++){
     int j=(i+1)%z.size(),d=edge(id+i);
     if(z[i]<0)fixed[d]=-1-z[i];else out[z[i]][r]=d;
     if(z[j]<0)fixed[d+1]=-1-z[j];else in[z[j]][r]=d+1;
    }
   }
   pos+=len;
  }
  assert(sz==E&&pos==9&&ns==10);
  for(int i=0;i<9;i++)if(t[i]<3){int j=t[i],d=dirs>>j&1,z=roles>>j&1,a=BM[j][d],b=BM[j][1^d];
   for(int r=0;r<2;r++){int u=POS[a][z^r],v=POS[b][1^z^r];fixed[in[i][r]]=u;fixed[out[i][r]]=v;}
  }
  copy(fixed,fixed+D,dv0);
  for(int i=32;i<D;i++)if(fixed[i]>=0){int v=fixed[i];if(v<12){assert(port[v]<0);port[v]=i;}else{assert(v>=18);assert(edgePort[0]<0||v>=18);}}
  for(int v:cyc){
    int a=o[v],b0=b[v],d=-1;
    if(v<12)d=port[v];
    else for(int i=32;i<D;i++)if(fixed[i]==v){assert(d<0);d=i;}
    if(d<0)F0[a^1]=b0;else{F0[a^1]=d;F0[d^1]=b0;}F0[b0^1]=a;
  }
  for(int v=22;v<24;v++){int d=-1;for(int i=32;i<D;i++)if(fixed[i]==v){assert(d<0);d=i;}assert(d>=0);F0[d^1]=d;}
  for(int a=0;a<2;a++)for(int m=0;m<8;m++){
   vector<Arm> ar[3];
   for(int iq=0;iq<3;iq++){int j=vis[a][iq],u=aa[iq],v=bb[iq];if(m>>iq&1)swap(u,v);
    int d=3-u-v,h=sg(u,v);ar[u].push_back({out[j][0],in[j][0],d,h});ar[v].push_back({out[j][1],in[j][1],d,h});
   }
   auto& st=loc[a][m];
   for(int i=0;i<3;i++){assert(ar[i].size()==2);auto x=ar[i][0],y=ar[i][1];int z=sg(x.missing,y.missing)*x.sign*y.sign;
    int r[4]={x.o,y.o,x.i,y.i};
    for(int j=0;j<4;j++){int f=4*i+j;st.dart[f]=r[j];st.v[f]=12+3*a+i;for(int k=0;k<2;k++)st.next[k][f]=r[(j+((k?-z:z)>0?1:3))%4];}
   }
  }
 }
 int edge(int sn){assert(sz<E);seg[sz]=sn;return 2*sz++;}
};
bool cross(int a,int b,int c,int d){return (a<c&&c<b&&b<d)||(c<a&&a<d&&d<b);}
void test(Graph& g, Count& c,const vector<int>& lens,const array<int,9>& t,int dir,int rr){
 // The exact subset of true unbroken physical segment arcs having both endpoints on a.
 vector<pair<int,int>> ch;
 for(int i=32;i<D;i+=2){int a=g.fixed[i],b=g.fixed[i+1];if(a<0||b<0||a>=12||b>=12)continue;if(a>b)swap(a,b);if(b-a==1)return;ch.emplace_back(a,b);}
 c.endpoint++;
 for(size_t i=0;i<ch.size();i++)for(size_t j=i+1;j<ch.size();j++)if(cross(ch[i].first,ch[i].second,ch[j].first,ch[j].second))return;
 c.noncross++;
 int mark[V];fill(mark,mark+V,-1);
 for(int i=0;i<12;i++){mark[i]=0;for(size_t j=0;j<ch.size();j++)if(ch[j].first<i&&i<ch[j].second)mark[i]|=1<<j;}
 for(int i=18;i<22;i++)mark[i]=0;
 for(int r=0;r<64;r++){
  int dv[D];copy(g.dv0,g.dv0+D,dv);auto& x=g.loc[0][r&7];auto& y=g.loc[1][r>>3];
  for(int i=0;i<12;i++){dv[x.dart[i]]=x.v[i];dv[y.dart[i]]=y.v[i];}
  UF u;
  // All non-chord ordinary edges stay inside one genuine chamber of the open long disk.
  for(int i=32;i<D;i+=2){int a=dv[i],b=dv[i+1];if(a<12&&b<12)continue;u.join(a,b);}
  int z[V];fill(z,z+V,-1);bool ok=true;
  for(int i=0;i<V;i++)if(mark[i]>=0){int j=u.f(i);if(z[j]>=0&&z[j]!=mark[i]){ok=false;break;}z[j]=mark[i];}
  if(!ok)continue;c.domain++;
  UF q;for(int i=0;i<D;i+=2)q.join(dv[i],dv[i+1]);for(int i=1;i<V;i++)if(q.f(i)!=q.f(0)){ok=false;break;}
  if(!ok)continue;c.connect++;
  for(int d=0;d<4;d++){
   c.rotation++;int F[D];copy(g.F0,g.F0+D,F);
   for(int i=0;i<12;i++){F[x.dart[i]^1]=x.next[d&1][i];F[y.dart[i]^1]=y.next[d>>1][i];}
   bool seen[D]={};int faces=0,def=0,ex=0,pure=0,odd=0,m2=0;
   for(int i=0;i<D;i++)if(!seen[i]){int j=i,n=0,m=0,first=-1,last=-1;bool realR=false;
    do{assert(j>=0&&!seen[j]);seen[j]=true;n++;if(first<0)first=j;last=j;int v=dv[j];
      m+=(v<18||v>=22);realR|=(v>=18&&v<22);j=F[j];}while(j!=i);
    faces++;
    if(i==0){assert(n==16);continue;}
    odd+=m&1;def+=4-m;ex+=max(0,m-4);m2+=(m==2&&realR);
    if(!realR&&n==2&&dv[first]<18&&dv[last]<18&&target(dv[first])!=target(dv[last])&&first/2!=last/2&&g.seg[first/2]!=g.seg[last/2])pure++;
   }
   if(faces!=14)continue;c.sphere++;
   assert(def==2);
   if(odd)continue;c.even++;
   if(pure)continue;c.clean++;
   if(ex>4||!m2)continue;c.win++;
   cout<<"SURVIVE p "<<g.p<<" lens ";for(int n:lens)cout<<n<<",";cout<<" tok ";for(int z:t)cout<<z;cout<<" dir "<<dir<<" labels "<<rr<<" masks "<<r<<" det "<<d<<" excess "<<ex<<" m2 "<<m2<<"\n";
  }
 }
}
bool wordsOk(const array<int,9>&w,const vector<int>&lens){
 int pos=0,ab2=0;vector<int> old;
 for(int k=0;k<(int)lens.size();k++){int m=0,mask=0,s[2]={-1,-1};for(int i=0;i<lens[k];i++){
    int v=w[pos++];if(v<3)m+=2;else{int h=v-3;mask^=1<<h;if(s[h]>=0&&s[h]!=(m&1))return false;s[h]=m&1;m++;}
  }
  if(m%2)return false;
  if(k>0){if(m==2&&mask==3&&ab2++)return false;for(int x:old)if(__builtin_popcount(x&mask)&1)return false;old.push_back(mask);}
 }
 return pos==9;
}
vector<vector<int>> parts(int n,int lo=1){if(!n)return {{}};vector<vector<int>>z;for(int i=lo;i<=n;i++)for(auto a:parts(n-i,i)){a.insert(a.begin(),i);z.push_back(move(a));}return z;}
int main(int argc,char**argv){
 int ip=argc>1?stoi(argv[1]):-1, choose=argc>2?stoi(argv[2]):0,id=0;
 for(int e=0;e<=9;e++)for(auto ls:parts(9-e)){
  ls.insert(ls.begin(),e);int ix=id++;if(ip>=0&&ip!=ix)continue;
  for(int p:{1,3}){if(choose&&p!=choose)continue;
   Count c;
   array<int,9> w={0,1,2,3,3,3,4,4,4};
   do{if(find(w.begin(),w.end(),3)>find(w.begin(),w.end(),4)||!wordsOk(w,ls))continue;c.words++;
    for(int d=0;d<8;d++){c.oriented++;for(int r=0;r<8;r++){Graph g(p,ls,w,d,r);test(g,c,ls,w,d,r);}}
   }while(next_permutation(w.begin(),w.end()));
   cout<<"TOTAL "<<ix<<" p "<<p<<" lens ";for(int x:ls)cout<<x<<",";cout<<" words "<<c.words<<" oriented "<<c.oriented<<" endpoint "<<c.endpoint<<" noncross "<<c.noncross<<" domain "<<c.domain<<" connect "<<c.connect<<" rotations "<<c.rotation<<" sphere "<<c.sphere<<" even "<<c.even<<" clean "<<c.clean<<" win "<<c.win<<"\n";cout.flush();
  }
 }
 assert(id==97);
}
