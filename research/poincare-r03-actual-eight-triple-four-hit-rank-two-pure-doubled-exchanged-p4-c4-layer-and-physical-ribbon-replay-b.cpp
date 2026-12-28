// Independent reverse-cut-bit generator and complete physical rotation replay.
#include <bits/stdc++.h>
using namespace std;
const int D=112,V=32;
struct State {int e,c,s;array<int,16>w,m;string key()const{string z;for(int j=0;j<16;j++){z+=char('0'+w[j]);z+=char('a'+m[j]);}return z;}};
struct Rec{int ty,r,k,dir,other,par,n;};
Rec R[8];bool radial[2],inOuter[2],inInner[2];int ecap,ccap,osign,ww[16],mm[16];
vector<State> all;
uint64_t nodes[17];
int mark(int r){return 4*radial[r]+2*inOuter[r]+inInner[r];}
bool atTip(int r){return radial[r]==ecap&&inOuter[r]==(ecap==ccap)&&inInner[r]==(ecap==ccap);}
void backward(int i,int used,int np,int nc){
 nodes[i+1]++;
 if(i<0){if(used!=8||np!=4||nc!=4||!radial[0]||inOuter[0]||inInner[0]||!atTip(1))return;
  State a{ecap,ccap,osign};int rename[8],k=0;fill(rename,rename+8,-1);
  for(int j=0;j<16;j++){int y=ww[j];if(rename[y]<0)rename[y]=k++;a.w[j]=rename[y];a.m[j]=mm[j];}assert(k==8);all.push_back(a);return;
 }
 for(int y=0;y<8;y++){
  bool newY=y==used;if(y>used)break;if(!newY&&(R[y].n!=1||R[y].par!=(i%2)))continue;
  for(int ty=0;ty<2;ty++)if(newY?(ty?nc<4:np<4):ty==R[y].ty)
  for(int r=0;r<2;r++)if(newY||(r==R[y].r&&mark(1-r)==R[y].other))
  for(int k=0;k<2;k++)if(newY||k!=R[y].k){
   int dir=1;bool oldRad=radial[r],oldO=inOuter[r],oldI=inInner[r];
   if(ty==0){
    if(k==0){if(oldO||oldI)continue;radial[r]=!oldRad;}
    else if(oldRad==ecap||oldO!=(ccap!=ecap)||oldI!=(ccap!=ecap))continue;
   }else{
    if(oldRad!=ccap)continue;
    if(k==0){dir=oldO?1:-1;inOuter[r]=!oldO;}else{dir=oldI?1:-1;inInner[r]=!oldI;}
    if((inInner[r]&&!inOuter[r])||(!newY&&dir*R[y].dir!=osign)){inOuter[r]=oldO;inInner[r]=oldI;continue;}
   }
   if(newY)R[y]={ty,r,k,dir,mark(1-r),i%2,1};else R[y].n=2;
   ww[i]=y;mm[i]=8*ty+4*r+2*k+(dir>0);
   backward(i-1,used+newY,np+(newY&&!ty),nc+(newY&&ty));
   if(!newY)R[y].n=1;
   radial[r]=oldRad;inOuter[r]=oldO;inInner[r]=oldI;
  }
 }
}
struct Stat{uint64_t states=0,words=0,col=0,det=0,faces=0,sphere=0,conn=0;};
Stat T[2][2][2];
struct Ribbon{
 int origin[D],rho0[D],rho[D],N=0;
 struct Turn{int out,in,missing,arrow;};vector<Turn> H[24];
 int Rho[8][2][12],Dart[8][12];
 void edge(int v,int w){assert(N+2<=D);origin[N++]=v;origin[N++]=w;}
 Ribbon(State const&S,vector<int>const&P,vector<int>const&C,int p,int outer){
  fill(rho0,rho0+D,-1);vector<int> rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);
  auto tracks=[&](vector<int>const&w,int type,int endpoints[2][2],bool cycle){
   vector<int> pt[2];vector<int> out[2],in[2];int n=w.size();
   for(int j=0;j<n;j++){int y=w[j],a=0,b=1;
    if(type==1){int code=S.m[j],r=(code%8)/4,k=(code%4)/2,z=code<8?k:(k?1-outer:outer);a=r==0?z:2;b=r==1?z:2;}
    pt[0].push_back(3*y+a);pt[1].push_back(3*y+b);
   }
   for(int r=0;r<2;r++){
    out[r].resize(n);in[r].resize(n);
    if(!cycle){in[r][0]=N+1;edge(endpoints[r][0],pt[r][0]);}
    for(int j=0;j<n;j++){out[r][j]=N;
     if(j+1<n||cycle){int q=(j+1)%n;in[r][q]=N+1;edge(pt[r][j],pt[r][q]);}
     else edge(pt[r][j],endpoints[r][1]);
    }
   }
   for(int j=0;j<n;j++){int a=pt[0][j]%3,b=pt[1][j]%3,z=3-a-b,sg=((a-b+3)%3==2?-1:1);
    H[pt[0][j]].push_back({out[0][j],in[0][j],z,sg});
    H[pt[1][j]].push_back({out[1][j],in[1][j],z,sg});
   }
  };
  int pends[2][2]={{24,24+p},{28,28+p}},eends[2][2]={{24+rem[0],28+rem[1]},{28+rem[0],24+rem[1]}},cends[2][2]={{-1,-1},{-1,-1}};
  vector<int>E(S.w.begin(),S.w.end());
  tracks(P,0,pends,false);tracks(E,1,eends,false);tracks(C,2,cends,true);assert(N==104);
  int arm[8];fill(arm,arm+8,-1);
  for(int d=0;d<N;d++)if(origin[d]>=24){assert(arm[origin[d]-24]<0);arm[origin[d]-24]=d;}
  for(int j=0;j<4;j++)edge(24+j,24+(j+1)%4);assert(N==D);
  for(int j=0;j<4;j++){int f=104+2*j,b=104+2*((j+3)%4)+1;rho0[f]=arm[j];rho0[arm[j]]=b;rho0[b]=f;rho0[arm[j+4]]=arm[j+4];}
  for(int y=0;y<8;y++)for(int q=0;q<3;q++){auto&v=H[3*y+q];assert(v.size()==2);auto A=v[0],B=v[1];
   int cross=((B.missing-A.missing+3)%3==1?1:-1)*A.arrow*B.arrow;
   int rays[4]={A.out,B.out,A.in,B.in};
   for(int h=0;h<4;h++){Dart[y][4*q+h]=rays[h];for(int bit=0;bit<2;bit++){int step=(cross*(bit?-1:1)>0?1:3);Rho[y][bit][4*q+h]=rays[(h+step)%4];}}
  }
 }
 bool bipartite(){vector<int> g[V];for(int j=0;j<D;j+=2){int a=origin[j],b=origin[j+1];if((24<=a&&a<28)||(24<=b&&b<28))continue;g[a].push_back(b);g[b].push_back(a);}int color[V];fill(color,color+V,-1);for(int v=0;v<V;v++)if(color[v]<0){vector<int> q{v};color[v]=0;for(size_t k=0;k<q.size();k++){int a=q[k];for(int b:g[a]){if(color[b]<0){color[b]=color[a]^1;q.push_back(b);}else if(color[b]==color[a])return false;}}}return true;}
 bool connected(){int u[V];iota(u,u+V,0);auto root=[&](int x){while(x!=u[x])x=u[x];return x;};for(int j=0;j<D;j+=2)u[root(origin[j])]=root(origin[j+1]);for(int v=1;v<V;v++)if(root(v)!=root(0))return false;return true;}
 void replay(Stat&st){
  copy(rho0,rho0+D,rho);
  for(int mask=0;mask<256;mask++){
   st.det++;
   for(int y=0;y<8;y++)for(int k=0;k<12;k++)rho[Dart[y][k]]=Rho[y][(mask>>y)&1][k];
   bool seen[D]={};int F=0,excess=0,hcost=0;bool ok=true;
   for(int d=0;d<D&&ok;d++)if(!seen[d]){
    int z=d,n=0,m=0,b=0,j=0,c=0,corners[2]={-1,-1};bool outside=false;
    do{assert(!seen[z]);seen[z]=true;n++;outside|=z==104;b+=z>=104;int v=origin[z];if(v<24){m++;if(c<2)corners[c]=v/3;c++;}else if(v>=28){j++;m++;}z=rho[z^1];assert(z>=0&&z<D);}while(z!=d);
    F++;
    if(outside){assert(n==4&&m==0);continue;}
    if(m==2){if(b<1||b>2||n!=2+2*b||c!=2||j||corners[0]==corners[1]||(hcost+=b)>4)ok=false;}
    else if(m<4||m%2)ok=false;
    excess+=max(0,m-4);if(excess>8)ok=false;
   }
   if(!ok)continue;st.faces++;if(F!=26)continue;st.sphere++;if(connected())st.conn++;
  }
 }
};
int main(){
 for(ecap=0;ecap<2;ecap++)for(ccap=0;ccap<2;ccap++)for(osign=-1;osign<=1;osign+=2){
  if(ccap==ecap&&osign<0)continue;
  radial[0]=ecap;radial[1]=1;inOuter[0]=inInner[0]=(ccap==ecap);inOuter[1]=inInner[1]=false;fill(nodes,nodes+17,0);
  backward(15,0,0,0);
 }
 sort(all.begin(),all.end(),[](auto const&a,auto const&b){return tuple{a.e,a.c,a.s,a.key()}<tuple{b.e,b.c,b.s,b.key()};});
 for(size_t i=1;i<all.size();i++)assert((tuple{all[i-1].e,all[i-1].c,all[i-1].s,all[i-1].key()}!=tuple{all[i].e,all[i].c,all[i].s,all[i].key()}));
 for(auto const&a:all){
  auto&st=T[a.e][a.c][a.s==1];st.states++;cout<<"STATE "<<a.e<<' '<<a.c<<' '<<a.s<<' '<<a.key()<<'\n';
  int type[8];fill(type,type+8,-1);for(int j=0;j<16;j++){int y=a.w[j],ty=a.m[j]/8;assert(type[y]<0||type[y]==ty);type[y]=ty;}
  vector<int>P,C;for(int y=0;y<8;y++)(type[y]?C:P).push_back(y);
  do{do{st.words++;Ribbon test(a,P,C,1,0);if(!test.bipartite())continue;st.col++;
   for(int p:{1,3})for(int o:{0,1}){Ribbon G(a,P,C,p,o);assert(G.bipartite());G.replay(st);}
  }while(next_permutation(C.begin()+1,C.end()));}while(next_permutation(P.begin(),P.end()));
 }
 for(int e=0;e<2;e++)for(int c=0;c<2;c++)for(int s:{-1,1})if(e!=c||s==1){auto&x=T[e][c][s==1];cout<<"RIBBON "<<e<<' '<<c<<' '<<s<<' '<<x.states<<' '<<x.words<<' '<<x.col<<' '<<x.det<<' '<<x.faces<<' '<<x.sphere<<' '<<x.conn<<endl;}
}
