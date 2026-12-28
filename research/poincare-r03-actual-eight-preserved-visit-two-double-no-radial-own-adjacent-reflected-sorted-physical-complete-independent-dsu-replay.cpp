// R676 independent P8 no radial-own, prefix/permutation and DSU physical replay.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;
constexpr int L=8,N=16,D=112;int pmark,xi;
int sg(int a,int b){assert(a!=b);return(a+1)%3==b?1:-1;}
int pc(M a){return __builtin_popcount(a);}const int pa[3]={0,0,1},pb[3]={1,2,2};
int typ(int a,int b){return a==b?a:2;}
bool part(int a,int b,int o){if(a<0||b<0||o<0)return false;if(a+b+o==0)return true;if(o){return part(a-1,b,o-2)||part(a,b-1,o-2);}return a%3==0&&b%3==0;}
struct Setup{
 int in[4][N],out[4][N],ed[4][N+1],fixed[D],w[D],tip[D],rim[D],end[8],bo[4],bi[4],cnt=0;
 Setup(int p){fill(fixed,fixed+D,-1);fill(w,w+D,1);fill(tip,tip+D,0);fill(rim,rim+D,0);
  vector<int>rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);const int ends[4][2]={{0,p},{4,4+p},{rem[0],4+rem[1]},{4+rem[0],rem[1]}};int len[4]={L,L,N,N};
  for(int r=0;r<4;r++)for(int i=0;i<=len[r];i++){int d=2*cnt++;ed[r][i]=d;
   if(!i){int a=ends[r][0];end[a]=d;w[d]=tip[d]=(a>=4);}else out[r][i-1]=d;
   if(i==len[r]){int a=ends[r][1];end[a]=d+1;w[d+1]=tip[d+1]=(a>=4);}else in[r][i]=d+1;
  }
  for(int i=0;i<4;i++){int d=2*cnt++;w[d]=w[d+1]=0;rim[d+1]=1;bo[i]=d;bi[(i+1)%4]=d+1;}
  assert(2*cnt==D);for(int i=0;i<4;i++){fixed[bo[i]^1]=end[i];fixed[end[i]^1]=bi[i];fixed[bi[i]^1]=bo[i];fixed[end[i+4]^1]=end[i+4];}
 }
};
Setup g(1);
struct LState{uint8_t d[12],e[12],n=0,mask,det,jr=255,jk=255;};
struct Path{
 uint8_t parent[D],w[D],len[D],rim[D],tip[D];
 int ex[2]={},H[2]={},H2[2]={},faces=0;
};
struct Group{M m;array<int,3> q;vector<LState> st;};

struct Lab{int a,b,type,mj,mr,p,kind;}; // M=0,R=1,J=2,single=3
struct Count{U prim=0,mask=0,capMode=0,allSide=0,side=0,initial=0,mixed=0,groups=0,groupStates=0,full=0,sphere=0,attempt[6]={},keep[6]={},gAttempt[2]={},gKeep[2]={};};
struct Profile{
 vector<Lab>lab;vector<pair<int,int>>ret;int outer[L],edge[L+1],pflip[L]={},need[6]={};bool valid=true;
 int a,b,c,d,tA,tB,oA,oB;
 Profile(int a_,int b_,int c_,int d_,int tA_,int tB_,int oA_,int oB_):a(a_),b(b_),c(c_),d(d_),tA(tA_),tB(tB_),oA(oA_),oB(oB_){
  assert(a<b&&c<d&&a%2==b%2&&c%2==d%2&&a!=c&&a!=d&&b!=c&&b!=d);
  if(tA==1)ret.push_back({a,b});if(tB==1)ret.push_back({c,d});
  sort(ret.begin(),ret.end());
  if(ret.size()==2&&ret[0].second>ret[1].first){if(ret[0].second<ret[1].second){valid=false;return;}ret.pop_back();}
  fill(outer,outer+L,-1);fill(edge,edge+L+1,-1);
  for(int k=0;k<(int)ret.size();k++){auto [lo,hi]=ret[k];for(int i=lo+1;i<hi;i++)outer[i]=k;for(int i=lo+1;i<=hi;i++)edge[i]=k;}
  auto add=[&](int a,int b,int t,int o){Lab z={a,b,t,-1,-1,(a+xi)%2,0};
   if(t==3)z.kind=outer[a]<0;
   else if(t==0){z.mj=o?b:a;z.mr=o?a:b;z.kind=outer[z.mj]<0;if(outer[z.mr]<0)pflip[z.mj]=1;}
   else if(t==2)z.kind=(outer[a]<0)+(outer[b]<0);
   need[2*z.kind+z.p]++;lab.push_back(z);};
  add(a,b,tA,oA);add(c,d,tB,oB);for(int i=0;i<L;i++)if(i!=a&&i!=b&&i!=c&&i!=d)add(i,-1,3,0);
 }
};
struct Mode{
 const Profile&P;int cap[D],goal[2],Pside[L+1],es[N+1][2],kind[N],flip[N],loCap[2],p0,slot[6],role[6],secType[6];M prim,unknown;
 struct Cand{int q,r,t;};vector<Cand> coarse[6];
 struct Local{int q,r,sec;LState s;};vector<Local>local[6];Path init;vector<Group>groups;vector<int>contain[N];
 int choice[8]={},detChoice[8]={},qChoice[6]={};M gChoice[2]={};
 bool valid=true;
 Mode(const Profile&P_,M chosen[6],M r0,int p0_,int retmask):P(P_),p0(p0_){
  prim=0;fill(kind,kind+N,-1);fill(flip,flip+N,0);
  for(int c=0;c<6;c++)for(M m=chosen[c];m;m&=m-1){int q=__builtin_ctz(m);prim|=1u<<q;kind[q]=c/2;flip[q]=kind[q]==2?3:kind[q]==1?((r0>>q&1)?1:2):0;}
  unknown=((1u<<N)-1)^prim;
  M ff[2]={};for(int i=0;i<N;i++)for(int r=0;r<2;r++)if(flip[i]>>r&1)ff[r]|=1u<<i;
  int f[2]={pc(ff[0])%2,pc(ff[1])%2};
  M pf=0;for(int i=0;i<L;i++)if(P.pflip[i])pf|=1u<<i;
  for(int i=0;i<=N;i++){M pre=(1u<<i)-1;es[i][0]=pc(ff[0]&pre)%2;es[i][1]=f[1]^(pc(ff[1]&pre)%2);}
  for(int i=0;i<=L;i++)Pside[i]=p0^(pc(pf&((1u<<i)-1))%2);int p=Pside[L];
  assert(es[N][1]==0&&es[N][0]==f[0]);
  int js[2]={};for(int j:{p0,p,f[0],f[1]})js[j]++;
  int kc[2]={};for(int i=0;i<(int)P.ret.size();i++){loCap[i]=retmask>>i&1;kc[loCap[i]]++;}
  for(int c=0;c<2;c++){goal[c]=3*js[c]+int(P.ret.size())-(c?4:8)-2*kc[c];if(goal[c]<-(c?2:6)||goal[c]%2){valid=false;return;}}
  for(auto z:P.lab)if(z.type==2&&Pside[z.a]!=Pside[z.b]){valid=false;return;}
  for(int r=0;r<4;r++)for(int i=0;i<=(r<2?L:N);i++){int d=g.ed[r][i];
   if(r==0){int v=pmark==1?1:0;cap[d]=P.edge[i]>=0?loCap[P.edge[i]]:v;cap[d+1]=P.edge[i]>=0?loCap[P.edge[i]]:1-v;}
   else cap[d]=cap[d+1]=r==1?Pside[i]:es[i][r-2];}
  for(int i=0;i<4;i++){cap[g.bo[i]]=2;cap[g.bo[i]+1]=i==(pmark==1?0:3)?1:0;}
 }
 bool prPoint(int y,int q,int r)const{return P.outer[y]<0||(loCap[P.outer[y]]==es[q][r]);}
 int fAt(int y,int r)const{return P.outer[y]<0?1<<r:0;}
 int conditions(const Lab&z,int q,int r)const{
  if(z.type==3){if(flip[q]!=fAt(z.a,r)||!prPoint(z.a,q,r))return -2;return typ(Pside[z.a],es[q][1-r]);}
  if(z.type==0){if(flip[q]!=fAt(z.mj,r)||!prPoint(z.mj,q,r)||es[q][1-r]!=Pside[z.mr])return -2;return -1;}
  if(z.type==1){if(flip[q]||es[q][r]!=Pside[z.a]||es[q][1-r]!=Pside[z.b])return -2;return -1;}
  if(flip[q]!=(fAt(z.a,r)|fAt(z.b,1-r))||!prPoint(z.a,q,r)||!prPoint(z.b,q,1-r))return -2;
  return -1;
 }
 bool setup(){
  init=Path();
  for(int d=0;d<D;d++){init.parent[d]=d;init.w[d]=g.w[d];init.len[d]=1;init.rim[d]=g.rim[d];init.tip[d]=g.tip[d];if(cap[d]<2)init.H[cap[d]]+=eligible(init,d);}
  for(int d=0;d<D;d++)if(g.fixed[d]>=0&&!link(init,d,g.fixed[d]))return false;return true;
 }
 static int ex(int w){return max(0,w-4);}
 static int eligible(const Path&p,int a){return p.rim[a]==1&&!p.tip[a]&&p.w[a]<=2;}
 int root(const Path&p,int d)const{while(p.parent[d]!=d)d=p.parent[d];return d;}
 bool link(Path&p,int d,int e)const{
  int c=cap[d];assert(cap[e]==c);int a=root(p,d),b=root(p,e);assert(cap[a]==c&&cap[b]==c);
  if(a==b){int m=p.w[a],r=p.rim[a],j=p.tip[a];p.faces++;
   if(c==2){if(m||p.len[a]!=4||r)return false;}
   else {if(m<2||m%2||(m==2&&(j||r!=1)))return false;if(m==2)p.H2[c]++;}
   return p.faces<=26;
  }
  if(c<2){p.H[c]-=eligible(p,a)+eligible(p,b);p.ex[c]-=ex(p.w[a])+ex(p.w[b]);}
  if(p.len[a]<p.len[b])swap(a,b);p.parent[b]=a;p.w[a]+=p.w[b];p.len[a]+=p.len[b];p.rim[a]+=p.rim[b];p.tip[a]+=p.tip[b];
  if(c<2){p.H[c]+=eligible(p,a);p.ex[c]+=ex(p.w[a]);if(p.ex[c]>2*p.H[c]+goal[c])return false;}return true;
 }
 bool apply(Path&p,const LState&s)const{for(int j=0;j<s.n;j++)if(!link(p,s.d[j],s.e[j]))return false;return true;}
 vector<LState> states(int k,array<int,3>v,int mode,int sec){
  vector<LState>out;
  for(int m=0;m<8;m++){
   struct Ray{int r,q,i,o,di,s;};Ray A[3][2];int n[3]={};
   for(int l=0;l<3;l++){int comp=mode==0||l>=(mode==1?1:2)?1:0,a=l==0?0:l==1?(m&1?1:0):(m&1?0:1),b=l==0?1:2;if(l>0&&(m>>l&1))swap(a,b);int d=3-a-b,s=sg(a,b)*(comp?1:-1),pos=v[l];
    for(int r=0;r<2;r++){int u=r?b:a,R=2*comp+r;A[u][n[u]++]={R,pos,g.in[R][pos],g.out[R][pos],d,s};}
   }
   bool valid=true;
   if(mode){auto z=P.lab[k];int q=slot[k],r=role[k];int own=0;
    for(int i=0;i<3;i++){auto a=A[i][0],b=A[i][1];assert(n[i]==2);
     if(a.r>=2&&b.r>=2){if(es[a.q][a.r-2]!=es[b.q][b.r-2])valid=false;}
     else if(a.r<2&&b.r<2){own++;if(mode==1)valid=false;
      else if(z.type==0){if(a.r==b.r||(a.r==0?a.q:b.q)!=z.mr||(a.r==1?a.q:b.q)!=z.mj)valid=false;}
      else if(a.r!=z.type-1||b.r!=z.type-1)valid=false;
     }else{
      assert(a.r<2&&b.r>=2); // P occurrences inserted before E occurrences.
      if(mode==1){if(a.r==0){if(b.q!=q||b.r-2!=r)valid=false;}else if(b.q!=sec||es[b.q][b.r-2]!=Pside[z.a])valid=false;}
      else if(z.type==0){if(b.q!=q||(a.r==0?(a.q!=z.mj||b.r-2!=r):(a.q!=z.mr||b.r-2==r)))valid=false;}
      else{if(b.q!=q||a.r!=(z.type==1?1:0)||b.r-2!=(a.q==z.a?r:1-r))valid=false;}
     }
    }
    if(own!=(mode==1?0:1))valid=false;
   }
   if(!valid)continue;
   for(int det=0;det<2;det++){
    LState st;st.mask=m;st.det=det;bool ok=true;
    for(int i=0;i<3;i++){auto a=A[i][0],b=A[i][1];int dir=sg(a.di,b.di)*a.s*b.s*(det?-1:1);
     int R[4]={a.o,b.o,a.i,b.i};if(dir<0)swap(R[1],R[3]);for(int h=0;h<4;h++){int d=R[h]^1,e=R[(h+1)%4];if(cap[d]!=cap[e])ok=false;st.d[st.n]=d;st.e[st.n++]=e;}}
    if(ok)out.push_back(st);
   }
  }
  return out;
 }
 bool residual(M un)const{int v[2][3]={};for(M m=un;m;m&=m-1){int i=__builtin_ctz(m);v[i%2][typ(es[i][0],es[i][1])]++;}return part(v[0][0],v[0][1],v[0][2])&&part(v[1][0],v[1][1],v[1][2]);}
 void buildGroups(M un,Count&n){groups.clear();for(auto&v:contain)v.clear();
  for(int p=0;p<2;p++){M avail=un&(p?0xAAAAu:0x15555u);
   for(M a=avail;a;a&=a-1){int x=__builtin_ctz(a);for(M b=a&(a-1);b;b&=b-1){int y=__builtin_ctz(b);for(M c=b&(b-1);c;c&=c-1){int z=__builtin_ctz(c);auto st=states(-1,{x,y,z},0,-1);if(st.empty())continue;
    int i=groups.size();groups.push_back({(1u<<x)|(1u<<y)|(1u<<z),{x,y,z},move(st)});for(int j:{x,y,z})contain[j].push_back(i);n.groups++;n.groupStates+=groups.back().st.size();}}}
  }
 }
 int anchor(M un)const{if(un>>(N-1)&1)return N-1;if(un&1)return 0;int best=-1,k=INT_MAX;for(M m=un;m;m&=m-1){int p=__builtin_ctz(m),v=0;for(int i:contain[p])if((groups[i].m&un)==groups[i].m)v++;if(v<=k){best=p;k=v;}}return best;}
 void pure(M un,int dep,const Path&p,Count&n){
  if(!un){assert(dep==2);n.full++;if(p.faces==26&&p.ex[0]==2*p.H2[0]+goal[0]&&p.ex[1]==2*p.H2[1]+goal[1]){n.sphere++;
    cout<<"SURVIVE p0 "<<p0<<" slots ";for(int i=0;i<6;i++)cout<<slot[i]<<":"<<role[i]<<":"<<qChoice[i]<<":"<<choice[i]<<":"<<detChoice[i]<<" ";cout<<" groups ";for(int j=0;j<2;j++)cout<<gChoice[j]<<":"<<choice[6+j]<<":"<<detChoice[6+j]<<" ";cout<<"\n";}return;}
  for(int i:contain[anchor(un)]){auto&g=groups[i];if((g.m&un)!=g.m)continue;for(auto&s:g.st){n.gAttempt[dep]++;Path q=p;if(!apply(q,s))continue;n.gKeep[dep]++;gChoice[dep]=g.m;choice[6+dep]=s.mask;detChoice[6+dep]=s.det;pure(un^g.m,dep+1,q,n);}}
 }

 void mixed(int dep,int labels,M left,M un,const Path&p,Count&n){
  if(!labels){assert(dep==6&&!left);if(!residual(un))return;n.mixed++;buildGroups(un,n);pure(un,0,p,n);return;}
  int j=-1,k=INT_MAX;for(int i=0;i<6;i++)if(labels>>i&1){int z=0;for(auto&v:local[i])if((left>>v.q&1)&&(v.sec<0||(un>>v.sec&1)))z++;if(!z)return;if(z<=k){j=i;k=z;}}
  for(auto&v:local[j])if((left>>v.q&1)&&(v.sec<0||(un>>v.sec&1))){n.attempt[dep]++;Path q=p;if(!apply(q,v.s))continue;n.keep[dep]++;
   slot[j]=v.q;role[j]=v.r;qChoice[j]=v.sec;choice[j]=v.s.mask;detChoice[j]=v.s.det;
   mixed(dep+1,labels^(1<<j),left^(1u<<v.q),v.sec<0?un:un^(1u<<v.sec),q,n);}
 }

 bool specialOK(int i,int q)const{
  auto z=P.lab[i];if(q%2!=z.p||kind[q]!=z.kind)return false;
  for(int r=0;r<2;r++)if(conditions(z,q,r)!=-2)return true;return false;
 }

 bool coarseTypes(M left)const{
  int v[2][3]={};for(M m=unknown;m;m&=m-1){int q=__builtin_ctz(m);v[q%2][typ(es[q][0],es[q][1])]++;}
  for(int p=0;p<2;p++){
   vector<int> pos,lab;for(int i=2;i<6;i++)if(P.lab[i].p==p)lab.push_back(P.lab[i].a);
   for(M m=left;m;m&=m-1){int q=__builtin_ctz(m);if(q%2==p){assert(kind[q]==1);pos.push_back(q);}}
   assert(pos.size()==lab.size());bool ok=false;
   do{int a[3]={v[p][0],v[p][1],v[p][2]};for(int i=0;i<(int)pos.size();i++){int q=pos[i],r=flip[q]==1?0:1;a[typ(Pside[lab[i]],es[q][1-r])]--;}
      if(a[0]>=0&&a[1]>=0&&a[2]>=0&&part(a[0],a[1],a[2])){ok=true;break;}}
   while(next_permutation(pos.begin(),pos.end()));
   if(!ok)return false;
  }
  return true;
 }
 void physical(int A,int B,Count&n){
  for(int i=0;i<6;i++){local[i].clear();auto z=P.lab[i];for(int q=z.p;q<N;q+=2)if((prim>>q&1)&&kind[q]==z.kind&&(i==0?q==A:i==1?q==B:q!=A&&q!=B))for(int r=0;r<2;r++){
   int t=conditions(z,q,r);if(t==-2)continue;slot[i]=q;role[i]=r;secType[i]=t;
   if(z.type!=3){for(auto&s:states(i,{z.a,z.b,q},2,-1))local[i].push_back({q,r,-1,s});}
   else for(int sec=z.p;sec<N;sec+=2)if((unknown>>sec&1)&&typ(es[sec][0],es[sec][1])==t)
    for(auto&s:states(i,{z.a,min(q,sec),max(q,sec)},1,sec))local[i].push_back({q,r,sec,s});
  }if(local[i].empty())return;}
  n.initial++;mixed(0,63,prim,unknown,init,n);
 }
 void run(Count&n){
  if(!valid)return;n.capMode++;if(!setup())return;
  for(M m=prim;m;m&=m-1){int a=__builtin_ctz(m);if(!specialOK(0,a))continue;
   for(M z=prim^(1u<<a);z;z&=z-1){int b=__builtin_ctz(z);if(!specialOK(1,b))continue;n.allSide++;
    if(!coarseTypes(prim^(1u<<a)^(1u<<b)))continue;n.side++;physical(a,b,n);
   }
  }
 }
};
struct Search{
 Profile P;M chosen[6]={};Count n;
 Search(Profile p):P(p){}
 void roles(){n.prim++;M v=chosen[2]|chosen[3];
  for(M m=v;;m=(m-1)&v){n.mask++;
   int f0=(pc(m)+pc(chosen[4]|chosen[5]))%2;int Mcount=(P.tA==0)+(P.tB==0);
   assert(P.ret.empty());for(int p0=0;p0<2;p0++)if(Mcount%2||p0==1-f0){Mode mode(P,chosen,m,p0,0);mode.run(n);}if(!m)break;}
 }
 void rec(int g,M used){if(g==6){roles();return;}int h=5-g,p=h%2,n=P.need[h];
  function<void(int,int,M)> f=[&](int i,int k,M m){if(!k){chosen[h]=m;rec(g+1,used|m);return;}for(int j=i;j<N;j+=2)if(!(used>>j&1))f(j+2,k-1,m|(1u<<j));};f(p,n,0);
 }
 void run(){if(P.valid)rec(0,0);cout<<"TOTAL "<<pmark<<" "<<xi<<" "<<P.a<<" "<<P.b<<" "<<P.c<<" "<<P.d<<" "<<P.tA<<" "<<P.tB<<" "<<P.oA<<" "<<P.oB<<" valid "<<P.valid<<" prim "<<n.prim<<" mask "<<n.mask<<" cap "<<n.capMode<<" allSide "<<n.allSide<<" side "<<n.side<<" initial "<<n.initial<<" mixed "<<n.mixed<<" groups "<<n.groups<<" groupStates "<<n.groupStates<<" full "<<n.full<<" sphere "<<n.sphere<<" attempt ";for(U x:n.attempt)cout<<x<<",";cout<<" keep ";for(U x:n.keep)cout<<x<<",";cout<<" gAttempt ";for(U x:n.gAttempt)cout<<x<<",";cout<<" gKeep ";for(U x:n.gKeep)cout<<x<<",";cout<<"\n";}
};
int main(int argc,char**argv){
 if(argc==11){pmark=atoi(argv[1]);xi=atoi(argv[2]);g=Setup(pmark);Profile p(atoi(argv[3]),atoi(argv[4]),atoi(argv[5]),atoi(argv[6]),atoi(argv[7]),atoi(argv[8]),atoi(argv[9]),atoi(argv[10]));assert(p.tA!=1&&p.tB!=1);Search(p).run();return 0;}
 vector<array<int,2>> pairs[2];for(int c=0;c<2;c++)for(int a=c;a<L;a+=2)for(int b=a+2;b<L;b+=2)pairs[c].push_back({a,b});
 vector<array<int,4>> jobs;for(auto a:pairs[0])for(auto b:pairs[1])jobs.push_back({a[0],a[1],b[0],b[1]});
 for(int c=0;c<2;c++)for(int i=0;i<(int)pairs[c].size();i++)for(int j=i+1;j<(int)pairs[c].size();j++){auto a=pairs[c][i],b=pairs[c][j];if(a[0]!=b[0]&&a[0]!=b[1]&&a[1]!=b[0]&&a[1]!=b[1])jobs.push_back({a[0],a[1],b[0],b[1]});}
 assert(jobs.size()==42);const int T[3]={0,0,2},O[3]={0,1,0};
 for(pmark=1;pmark<=1;pmark+=2){g=Setup(pmark);for(xi=0;xi<2;xi++)for(auto j:jobs)for(int a=0;a<3;a++)for(int b=0;b<3;b++)Search(Profile(j[0],j[1],j[2],j[3],T[a],T[b],O[a],O[b])).run();}
}

