// R653 second independent connected tDelta=4 width4 necessary census.
// Retains ALL 159 ordered length shapes; no closed-start/direction or list-order canonicalization,
// no Gauss chord filtering, no aggregate normalized closed-pair parity filter.
// Alternative physical labels at each target: its first actual ORDERED pair is 0,1.
// Early edge-pair compatibility eliminates genuine ordinary terminal digons before ordinary weighted sphere test.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <functional>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>
using namespace std;
using U=uint64_t;
int bit(U x){return __builtin_ctzll(x);}
int pop(U x){return __builtin_popcountll(x);}
struct Shape{int p;vector<int> l;};
vector<string> allword;
void gen(string s,array<int,4> n,int top){
 if(s.size()==12){allword.push_back(s);return;}
 for(int y=0;y<=min(3,top+1);y++)if(n[y]<3){auto a=n;++a[y];gen(s+char('0'+y),a,max(y,top));}
}
void compositions(int n,vector<int>&path,vector<vector<int>>&out){if(!n){out.push_back(path);return;}for(int v=2;v<=n;v+=2){path.push_back(v);compositions(n-v,path,out);path.pop_back();}}
vector<Shape> profiles(){
 vector<Shape>s;for(int p:{1,2,3})for(int a=p==2?1:2;a<=12;a+=2)for(int b=p==2?1:0;b<=12-a;b+=2){
  vector<int> tmp;vector<vector<int>> r;compositions(12-a-b,tmp,r);
  for(auto cl:r)if(count(cl.begin(),cl.end(),2)<=2){vector<int> l={a,b};l.insert(l.end(),cl.begin(),cl.end());s.push_back({p,l});}
 }return s;
}
bool validWord(const string&w,const vector<int>&l){
 int at=0,used2=0;array<int,4> conn={1,2,4,8};
 for(int k=0;k<(int)l.size();k++){
  int even=0,odd=0;for(int j=0;j<l[k];j++){int b=1<<(w[at+j]-'0');if(j%2)odd|=b;else even|=b;}
  if(even&odd)return false;int t=even|odd;
  if(k>=2&&l[k]==2){if(used2&t)return false;used2|=t;}
  int q=0;for(int j=0;j<4;j++)if(t>>j&1)q|=conn[j];for(int j=0;j<4;j++)if(q>>j&1)conn[j]=q;
  at+=l[k];
 }assert(at==12);return conn[0]==15;
}
struct Graph{
 Shape shape;string word;int baseF[64],baseV[64],which[64],weight[64],edgeID[32],edgeN=0,segN=0;
 int starts[8],bo[4],bi[4],ins[12][2],outs[12][2],comp[12],nt;
 vector<int> visits[4];
 struct Local{int8_t f[64],v[64];U physpar=0;};
 Local local[4][16];uint16_t allowed[4][4][16];int pbit[16][16];
 int addEdge(int label){assert(edgeN<32);int d=2*edgeN;edgeID[edgeN++]=label;return d;}
 Graph(Shape s,string w):shape(s),word(w){
  fill(baseF,baseF+64,-1);fill(baseV,baseV+64,-1);fill(which,which+64,-2);fill(starts,starts+8,-1);
  for(int k=0;k<12;k++)visits[w[k]-'0'].push_back(k);
  vector<int>rem;for(int j=1;j<4;j++)if(j!=s.p)rem.push_back(j);
  int pos=0;nt=2*s.l.size();assert(nt<16);
  auto fix=[&](int d,int v){baseV[d]=v;which[d]=-1;weight[d]=v>=16;};
  for(int c=0;c<(int)s.l.size();c++){
   int l=s.l[c];bool cl=c>=2;
   for(int j=0;j<l;j++)comp[pos+j]=c;
   for(int r=0;r<2;r++){
    vector<int> seq;
    if(!cl)seq.push_back(-1-(c==0?(r==0?12:16):(r==0?12+rem[0]:16+rem[0])));
    for(int j=0;j<l;j++)seq.push_back(pos+j);
    if(!cl)seq.push_back(-1-(c==0?(r==0?12+s.p:16+s.p):(r==0?16+rem[1]:12+rem[1])));
    int m=seq.size();vector<int> go(m,-1),back(m,-1);
    for(int j=0;j<m-(cl?0:1);j++){int e=addEdge(segN+j);go[j]=e;back[(j+1)%m]=e+1;}
    for(int j=0;j<m;j++)if(seq[j]<0){int v=-1-seq[j],d=go[j]>=0?go[j]:back[j];fix(d,v);assert(starts[v-12]<0);starts[v-12]=d;}
    else{int q=seq[j],t=w[q]-'0';ins[q][r]=back[j];outs[q][r]=go[j];which[back[j]]=which[go[j]]=t;weight[back[j]]=weight[go[j]]=1;}
   }
   pos+=l;segN+=l+(cl?0:1);
  }
  for(int j=0;j<4;j++){int d=addEdge(-1);bo[j]=d;bi[(j+1)%4]=d+1;fix(d,12+j);fix(d+1,12+(j+1)%4);}
  assert(edgeN==32&&pos==12);
  for(int j=0;j<4;j++){baseF[bo[j]^1]=starts[j];baseF[starts[j]^1]=bi[j];baseF[bi[j]^1]=bo[j];baseF[starts[j+4]^1]=starts[j+4];}
  for(int &x:which)assert(x>=-1);
  int n=0;for(auto &a:pbit)fill(begin(a),end(a),-1);
  // Actual parity for pairwise distinct closed ordered tracks incl the externally closed P radial arc.
  for(int a=0;a<nt;a++)for(int b=a+1;b<nt;b++)if((a>=4&&b>=4)||(a==0&&b>=4))pbit[a][b]=pbit[b][a]=n++;
  assert(n<64);
  for(int t=0;t<4;t++)for(int s=0;s<16;s++){
   Local &L=local[t][s];fill(begin(L.f),end(L.f),-1);fill(begin(L.v),end(L.v),-1);L.physpar=0;
   int pp[3][2]={{0,1},{0,2},{1,2}};
   if(s&1){swap(pp[1][0],pp[2][0]);swap(pp[1][1],pp[2][1]);}
   if(s&2)swap(pp[1][0],pp[1][1]);
   if(s&4)swap(pp[2][0],pp[2][1]);
   struct Ray{int out,in,dir,sgn,track;};vector<Ray> arms[3];
   for(int j=0;j<3;j++){
    int q=visits[t][j],a=pp[j][0],b=pp[j][1],dir=3-a-b;
    int sg=((a+1)%3==b?1:-1)*(comp[q]==0?-1:1);
    arms[a].push_back({outs[q][0],ins[q][0],dir,sg,2*comp[q]});
    arms[b].push_back({outs[q][1],ins[q][1],dir,sg,2*comp[q]+1});
   }
   for(int v=0;v<3;v++){
    assert(arms[v].size()==2);auto a=arms[v][0],b=arms[v][1];assert(a.dir!=b.dir&&v!=a.dir&&v!=b.dir);
    if(a.track!=b.track&&pbit[a.track][b.track]>=0)L.physpar^=U(1)<<pbit[a.track][b.track];
    int det=((a.dir+1)%3==b.dir?1:-1)*a.sgn*b.sgn*(s&8?-1:1);
    int rt[4]={a.out,b.out,a.in,b.in};if(det<0)swap(rt[1],rt[3]);
    for(int j=0;j<4;j++){int d=rt[j];assert(L.v[d]<0&&L.f[d^1]<0);L.v[d]=3*t+v;L.f[d^1]=rt[(j+1)%4];}
   }
  }
  // Two actual distinct-target rotations completely determine every ordinary two-edge Jordan face between those targets.
  // Retain a pair of local choices iff no such face closes using those two true rotations.
  for(int a=0;a<4;a++)for(int b=a+1;b<4;b++)for(int s=0;s<16;s++){
   uint16_t mask=0;
   for(int r=0;r<16;r++){
    bool bad=false;const Local &A=local[a][s],&B=local[b][r];
    for(int d=0;d<64;d++)if(which[d]==b&&which[d^1]==a){
     int e=A.f[d];assert(e>=0);
     if(which[e^1]!=b||B.f[e]!=d)continue;
     // Actual same physical endpoint at each corner, two distinct ordinary parameter segments.
     assert((d>>1)!=(e>>1)&&edgeID[d>>1]>=0&&edgeID[e>>1]>=0&&edgeID[d>>1]!=edgeID[e>>1]);
     assert(A.v[d^1]==A.v[e]&&B.v[e^1]==B.v[d]);
     bad=true;break;
    }
    if(!bad)mask|=uint16_t(1<<r);
   }allowed[a][b][s]=mask;
  }
 }
};
struct Counts{long long words=0,pairs=0,parity=0,evenSphere=0,connSphere=0;};
string vecstr(const vector<int>&v){string s="[";for(int j=0;j<(int)v.size();j++){if(j)s+=",";s+=to_string(v[j]);}return s+"]";}
bool finalCheck(Graph &g,int a,int b,int c,int d,Counts &n){
 n.pairs++;
 int cs[4]={a,b,c,d};U par=0;for(int t=0;t<4;t++)par^=g.local[t][cs[t]].physpar;if(par)return false;n.parity++;
 // Use destination-specific maps, not the first replay's mask-then-determinant engine.
 int8_t F[64];for(int x=0;x<64;x++)F[x]=(g.which[x^1]<0?g.baseF[x]:g.local[g.which[x^1]][cs[g.which[x^1]]].f[x]);
 for(int x=0;x<64;x++)assert(F[x]>=0);
 // The true root exterior has exactly four forward boundary darts.
 int x=g.bo[0];U exterior=0;for(int k=0;k<4;k++){exterior|=U(1)<<x;x=F[x];}
 assert(x==g.bo[0]);for(int d:g.bo)assert(exterior>>d&1);
 int fN=1,excess=0;U seen=exterior;
 while(seen!=~U(0)){
  int d=bit(~seen),q=d,m=0,le=0;
  do{assert(!(seen>>q&1));seen|=U(1)<<q;m+=g.weight[q];le++;q=F[q];}while(q!=d);
  if(m%2||!m)return false;excess+=max(0,m-4);if(excess>8||++fN>14)return false;
 }
 if(fN!=14)return false;n.evenSphere++;
 int dv[64],uf[20];iota(uf,uf+20,0);
 for(int t=0;t<64;t++)dv[t]=g.which[t]<0?g.baseV[t]:g.local[g.which[t]][cs[g.which[t]]].v[t];
 auto find=[&](int x){while(uf[x]!=x){uf[x]=uf[uf[x]];x=uf[x];}return x;};
 for(int j=0;j<32;j++)uf[find(dv[2*j])]=find(dv[2*j+1]);
 for(int t=1;t<20;t++)if(find(t)!=find(0))return false;n.connSphere++;
 cout<<"{\"kind\":\"survivor\",\"p\":"<<g.shape.p<<",\"lens\":"<<vecstr(g.shape.l)<<",\"word\":\""<<g.word<<"\",\"local\":"<<vecstr({a,b,c,d})<<"}\n";return true;
}
void examine(Graph&g,Counts &c){
 for(int a=0;a<16;a++)for(U B=g.allowed[0][1][a];B;B&=B-1){int b=bit(B);U C=g.allowed[0][2][a]&g.allowed[1][2][b];
  for(;C;C&=C-1){int z=bit(C);U D=g.allowed[0][3][a]&g.allowed[1][3][b]&g.allowed[2][3][z];
   for(;D;D&=D-1)finalCheck(g,a,b,z,bit(D),c);
  }
 }
}
int main(int argc,char **argv){
 gen("",{},-1);auto shapes=profiles();assert(allword.size()==15400&&shapes.size()==159);
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):159;
 for(int i=lo;i<hi;i++){
  auto&s=shapes[i];Counts c;
  for(const string&w:allword)if(validWord(w,s.l)){c.words++;Graph g(s,w);examine(g,c);}
  cout<<"{\"kind\":\"shape\",\"i\":"<<i<<",\"p\":"<<s.p<<",\"lens\":"<<vecstr(s.l)<<",\"words\":"<<c.words<<",\"pairCompatible\":"<<c.pairs<<",\"physicalParity\":"<<c.parity<<",\"evenSphere\":"<<c.evenSphere<<",\"connectedSphere\":"<<c.connSphere<<"}\n";cout.flush();
 }
}
