// Independent R656 P18 exact necessary replay: direct normalized darts,
// first ORDERED pair naming, fixed graph-derived variable order, no pair
// compatibility table, no predecessor-chain test. Direct short partial orbit bounds.
#include <bits/stdc++.h>
using namespace std;
const int Q=18,D=88,E=44,V=26;
struct Counts{uint64_t words=0,tryN[7]={},passN[7]={},full=0,gauss=0,sphere=0,connected=0;};
vector<string> makeSub(){
 vector<string> W;
 for(int a=1;a<9;a++)for(int b=a+1;b<9;b++){
  string s(9,'2');s[0]=s[a]=s[b]='0';
  vector<int> r;for(int j=1;j<9;j++)if(s[j]=='2')r.push_back(j);
  for(int i=1;i<6;i++)for(int j=i+1;j<6;j++){string t=s;t[r[0]]=t[r[i]]=t[r[j]]='1';W.push_back(t);}
 }
 assert(W.size()==280);return W;
}
struct Chart{
 int p;string word;int target[D],weight[D],mate[D],label[D],base[D];
 int rail[6][3],degree[6][6]={},ord[6],c[6];vector<int> darts[6];
 struct Loc{signed char next[D],pts[D];int chord[2];};Loc S[6][16];
 Chart(string w,int pp):p(pp),word(w){
  fill(target,target+D,-3);fill(base,base+D,-1);fill(label,label+D,-1);fill(c,c+6,-1);
  auto at=[&](int d,int v){target[d]=-1;label[d]=v;weight[d]=v>=22;};
  int count[6]={};
  for(int j=0;j<Q;j++){int t=w[j]-'0';assert(t>=0&&t<6);rail[t][count[t]++]=j;}
  for(int t=0;t<6;t++)assert(count[t]==3);
  for(int r=0;r<2;r++){
   int k=19*r;
   at(2*k,r?22:18);at(2*(k+18)+1,r?22+p:18+p);
   for(int j=0;j<18;j++){
    int t=w[j]-'0',in=2*(k+j)+1,out=2*(k+j+1);
    target[in]=target[out]=t;weight[in]=weight[out]=1;
    darts[t].push_back(in);darts[t].push_back(out);
   }
  }
  vector<int> rem;for(int j=1;j<4;j++)if(j!=p)rem.push_back(j);
  at(76,18+rem[0]);at(77,22+rem[1]);at(78,22+rem[0]);at(79,18+rem[1]);
  int ends[8];fill(ends,ends+8,-1);
  for(int d=0;d<80;d++)if(target[d]<0){assert(label[d]>=18);ends[label[d]-18]=d;}
  for(int j=0;j<4;j++){int d=80+2*j;at(d,18+j);at(d+1,18+(j+1)%4);}
  for(int j=0;j<4;j++){
   int f=80+2*j,b=80+2*((j+3)%4)+1,e=ends[j],q=ends[j+4];
   assert(e>=0&&q>=0);base[f^1]=e;base[e^1]=b;base[b^1]=f;base[q^1]=q;
  }
  for(int y=0;y<6;y++)for(int s=0;s<16;s++){
   Loc&L=S[y][s];L.chord[0]=L.chord[1]=-1;
   // First ordered pair 01; second is 02 or12 in either orientation;
   // third the remaining pair, in either orientation.
   int A[3]={0,0,1},B[3]={1,2,2};
   if(s&1){swap(A[1],A[2]);swap(B[1],B[2]);}
   if(s&2)swap(A[1],B[1]);if(s&4)swap(A[2],B[2]);
   struct Hit{int out,in,n,sign,r,j;};vector<Hit> q[3];
   for(int i=0;i<3;i++){
    int j=rail[y][i],a=A[i],b=B[i],h=3-a-b,sg=(a+1)%3==b?-1:1;
    q[a].push_back({2*(j+1),2*j+1,h,sg,0,j});
    q[b].push_back({2*(19+j+1),2*(19+j)+1,h,sg,1,j});
   }
   for(int v=0;v<3;v++){
    assert(q[v].size()==2);auto a=q[v][0],b=q[v][1];
    if(a.r==0&&b.r==0){L.chord[0]=min(a.j,b.j);L.chord[1]=max(a.j,b.j);}
    int parity=((a.n+1)%3==b.n?1:-1)*a.sign*b.sign*(s&8?-1:1);
    array<int,4> ray=parity>0?array<int,4>{a.out,b.out,a.in,b.in}:array<int,4>{a.out,b.in,a.in,b.out};
    for(int i=0;i<4;i++){int d=ray[i];L.pts[d]=3*y+v;L.next[d^1]=ray[(i+1)%4];}
   }
  }
  for(int j=0;j+1<18;j++){int a=w[j]-'0',b=w[j+1]-'0';assert(a!=b);degree[a][b]++;degree[b][a]++;}
  int mask=0;for(int j=0;j<6;j++){
   int best=-1,score=-1;for(int y=0;y<6;y++)if(!(mask>>y&1)){
    int q=0,s=accumulate(degree[y],degree[y]+6,0);for(int v=0;v<6;v++)if(mask>>v&1)q+=degree[y][v];
    int rank=100*q+s;if(rank>score){score=rank;best=y;}
   }
   ord[j]=best;mask|=1<<best;
  }
 }
 int next(int d)const{int y=target[d^1];return y<0?base[d]:c[y]<0?-1:S[y][c[y]].next[d];}
 bool bounds()const{
  int n2=0,n6=0;
  // Every directed partial orbit is a subpath of one final actual face.
  // Follow from each dart; if it closes, count its complete face only
  // when this dart is the minimum in that orbit. Exterior is fixed.
  for(int d=0;d<D;d++){
   int j=d,w=0,l=0,mn=d;bool rim=false,outer=false;
   do{
    w+=weight[j];if(w>6)return false;l++;if(l>D)throw 1;mn=min(mn,j);
    rim|=(j==(80+2*(p==1?0:3)+1));outer|=(j==80);
    j=next(j);
   }while(j>=0&&j!=d);
   if(j!=d||mn!=d)continue;
   if(outer){assert(l==4&&w==0);continue;}
   if(w==2){if(!rim||l!=4||++n2>1)return false;}
   else if(w==6){if(++n6>1)return false;}
   else if(w!=4)return false;
  }
  return true;
 }
 void inspect(Counts&n)const{
  n.full++;
  bool have=false;for(int a=0;a<6;a++){
   auto&A=S[a][c[a]];if(A.chord[0]<0)continue;have=true;int inter=0;
   for(int b=0;b<6;b++)if(a!=b){auto&B=S[b][c[b]];if(B.chord[0]>=0)inter+=((A.chord[0]<B.chord[0]&&B.chord[0]<A.chord[1])!=(A.chord[0]<B.chord[1]&&B.chord[1]<A.chord[1]));}
   if(inter%2)return;
  }
  if(!have)return;n.gauss++;
  bool seen[D]={};int F=0;for(int d=0;d<D;d++)if(!seen[d]){int j=d;do{assert(j>=0&&!seen[j]);seen[j]=1;j=next(j);}while(j!=d);F++;}
  if(F!=20)return;n.sphere++;
  int uf[V];iota(uf,uf+V,0);auto root=[&](int x){while(x!=uf[x])x=uf[x];return x;};
  auto vertex=[&](int d){return target[d]<0?label[d]:(int)S[target[d]][c[target[d]]].pts[d];};
  for(int e=0;e<E;e++)uf[root(vertex(2*e))]=root(vertex(2*e+1));
  for(int i=1;i<V;i++)if(root(i)!=root(0))return;n.connected++;
  cout<<"SURVIVE "<<p<<" "<<word<<" ";for(int a:c)cout<<a<<",";cout<<"\n";
 }
 void run(int k,Counts&n){
  if(k==6){inspect(n);return;}
  int y=ord[k];
  for(int s=0;s<16;s++){n.tryN[k+1]++;c[y]=s;if(bounds()){n.passN[k+1]++;run(k+1,n);}c[y]=-1;}
 }
};
int main(int argc,char**argv){
 auto W=makeSub();int stop=argc>1?atoi(argv[1]):78400,start=argc>2?atoi(argv[2]):0,only=argc>3?atoi(argv[3]):0;
 for(int p:{1,3})if(!only||p==only){Counts n;for(int i=start;i<stop;i++){string s;auto&a=W[i/280];auto&b=W[i%280];for(int j=0;j<9;j++){s+=a[j];s+=char(b[j]+3);}n.words++;Chart g(s,p);g.run(0,n);}
 cout<<"TOTAL "<<p<<" "<<start<<" "<<stop<<" words "<<n.words<<" full "<<n.full<<" gauss "<<n.gauss<<" sphere "<<n.sphere<<" connected "<<n.connected<<" partial ";for(int i=1;i<=6;i++)cout<<n.passN[i]<<"/"<<n.tryN[i]<<",";cout<<"\n";}
}
