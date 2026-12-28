// R670 independent DSU/direct local gauge for P6 two-double singleton-own/no-radial-own matching.
// Interleave q nonradial placement and true local cap rotation, then actual full-target partition.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;
constexpr int N=18,D=112,T=8,L=6;
int pmark,offset,PA,PB,MJ,MR,QA,QB,KJ,KR,JA,JB;constexpr int QN=4;
int pc(M m){return __builtin_popcount(m);}int sg(int a,int b){assert(a!=b);return(a+1)%3==b?1:-1;}
const int pa[3]={0,0,1},pb[3]={1,2,2};
U fact(int n){U x=1;for(int i=2;i<=n;i++)x*=i;return x;}
U choose(int n,int k){return k<0||k>n?0:fact(n)/(fact(k)*fact(n-k));}
U ways(int a,int b,int o){
 // Partition by a distinguished remaining type-00 position, otherwise type-11.
 if(a+b+o==0)return 1;if(a<0||b<0||o<0)return 0;U x=0;
 if(a){if(a>=3)x+=choose(a-1,2)*ways(a-3,b,o);if(o>=2)x+=choose(o,2)*ways(a-1,b,o-2);}
 else if(b){if(b>=3)x+=choose(b-1,2)*ways(a,b-3,o);if(o>=2)x+=choose(o,2)*ways(a,b-1,o-2);}
 return x;
}
struct Count{U qAttempt[L]={},qKeep[L]={},radial=0,sides=0,modes=0,words=0,roleWords=0,qState=0,qPass=0,wordPass=0,modePass=0,groups=0,groupStates=0,attempt[6]={},chainfail=0,pass[6]={},full=0,sphere=0;};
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
struct Mode{
 int q[L][2],rad[QN],rr[QN],nrpos[QN],rs[N],qidx[N],side[N+1][2],at[N][2],share[QN],J,Tcap,k;
 int specialA,specialB; int cap[D];M unknown=0,evOdd=0,evEven=0;
 Path init;vector<LState> qlocal[L];
 vector<Group> groups;vector<int> contain[N];int choice[10]={},maskChoice[10]={};M gchoice[4]={};int usedSlot[L]={};int Pside[L+1];
 Mode(const array<int,QN>&rad_,int roles,int sa,int sb,int p0){
  fill(rs,rs+N,-1);fill(qidx,qidx+N,-1);fill(share,share+QN,-1);
  specialA=sa;specialB=sb;unknown=(M(1)<<N)-1;M flip[2]={};
  k=0;for(int y=0;y<QN;y++){rr[y]=((JA&&y==sa)||(JB&&y==sb))?2:(roles>>y&1);rad[y]=rad_[y];nrpos[y]=-1;rs[rad[y]]=y;unknown^=M(1)<<rad[y];if(rr[y]!=1){k++;flip[0]|=M(1)<<rad[y];}if(rr[y]!=0)flip[1]|=M(1)<<rad[y];}
  J=k%2;Tcap=p0;
  for(int i=0;i<=N;i++){M pre=(M(1)<<i)-1;side[i][0]=pc(pre&flip[0])%2;side[i][1]=J^((JA+JB)%2)^(pc(pre&flip[1])%2);if(i<N){int y=rs[i];if(y>=0){if(rr[y]!=2)share[y]=side[i][1-rr[y]];}else{at[i][0]=side[i][0];at[i][1]=side[i][1];}}}
  assert(side[N][0]==J&&side[N][1]==0);
  for(int i=0;i<=L;i++)Pside[i]=p0^(!JA&&i>MJ)^(!JB&&i>KJ);
 }
 void setup(){

  for(int r=0;r<4;r++)for(int i=0;i<=(r<2?L:N);i++){int d=g.ed[r][i],s=r==0?(pmark==1?1:0):r==1?Pside[i]:side[i][r-2];cap[d]=s;cap[d+1]=r==0?1-s:s;}
  for(int i=0;i<4;i++){cap[g.bo[i]]=2;cap[g.bo[i]+1]=i==(pmark==1?0:3)?1:0;}
  for(int d=0;d<D;d++){init.parent[d]=d;init.w[d]=g.w[d];init.len[d]=1;init.rim[d]=g.rim[d];init.tip[d]=g.tip[d];if(cap[d]<2)init.H[cap[d]]+=eligible(init,d);}
  for(int d=0;d<D;d++)if(g.fixed[d]>=0){bool ok=link(init,d,g.fixed[d]);assert(ok);}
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
  if(c<2){p.H[c]+=eligible(p,a);p.ex[c]+=ex(p.w[a]);if(p.ex[c]>2*p.H[c]+(c?2:-2))return false;}return true;
 }
 bool apply(Path&p,const LState&s)const{for(int j=0;j<s.n;j++)if(!link(p,s.d[j],s.e[j]))return false;return true;}
 vector<LState> states(int slot,array<int,3> v,int mode){
  // mode 0 pure E; 1 one P/two E; 2 two P/one E, required mutual role indices.
  vector<LState>ret;
  for(int m=0;m<8;m++){
   struct Ray{int r,q,i,o,di,s;};Ray A[3][2];int n[3]={};
   for(int l=0;l<3;l++){int comp=(mode==1&&l==0)||(mode==2&&l<2)?0:1,a=l==0?0:l==1?(m&1?1:0):(m&1?0:1),b=l==0?1:2;if(l>0&&(m>>l&1))swap(a,b);int d=3-a-b,s=sg(a,b)*(comp?1:-1),pos=v[l];
    for(int r=0;r<2;r++){int u=r?b:a,R=2*comp+r;A[u][n[u]++]={R,pos,g.in[R][pos],g.out[R][pos],d,s};}
   }
   for(int det=0;det<2;det++){
    LState st;st.mask=m;st.det=det;bool ok=true;int qr=-1,qk=-1,qp=-1,jp=-1,nr=0,rbits=0,rpos=0;bool sameRad=true;
    for(int i=0;i<3;i++){
     assert(n[i]==2);auto a=A[i][0],b=A[i][1];int dir=sg(a.di,b.di)*a.s*b.s*(det?-1:1);
     if(mode&&a.r==0&&b.r>=2){qr=b.r-2;qk=b.q;qp=a.q;nr++;rbits|=1<<qr;rpos|=1<<qp;if(b.q!=rad[slot])sameRad=false;}
     if(mode&&a.r==1&&b.r>=2){st.jr=b.r-2;st.jk=b.q;jp=a.q;}
     int R[4]={a.o,b.o,a.i,b.i};if(dir<0)swap(R[1],R[3]);for(int h=0;h<4;h++){int d=R[h]^1,e=R[(h+1)%4];if(cap[d]!=cap[e])ok=false;st.d[st.n]=d;st.e[st.n++]=e;}
    }
    if(mode==1)ok&=nr==1&&qr==rr[slot]&&qk==rad[slot];
    if(mode==2){int own=v[0]==PA?JA:JB,jm=v[0]==PA?MJ:KJ,rm=v[0]==PA?MR:KR;
      if(own)ok&=nr==2&&rbits==3&&rpos==((1<<v[0])|(1<<v[1]))&&sameRad&&jp<0;
      else ok&=nr==1&&qr==rr[slot]&&qk==rad[slot]&&qp==jm&&jp==rm&&st.jk==rad[slot]&&st.jr==1-rr[slot]&&share[slot]==Pside[rm];}
    if(mode==1)ok&=st.jk==nrpos[slot]&&st.jr<2&&at[st.jk][st.jr]==Pside[v[0]]&&at[st.jk][1-st.jr]==share[slot];
    if(ok)ret.push_back(st);
   }
  }return ret;
 }
 void buildGroups(Count&n){
  groups.clear();for(auto&v:contain)v.clear();
  for(int parity=0;parity<2;parity++){M avail=parity?evOdd:evEven;
   for(M a=avail;a;a&=a-1){int x=__builtin_ctz(a);for(M b=a&(a-1);b;b&=b-1){int y=__builtin_ctz(b);for(M c=b&(b-1);c;c&=c-1){int z=__builtin_ctz(c);auto st=states(-1,{x,y,z},0);if(st.empty())continue;
    int i=groups.size();groups.push_back({(M(1)<<x)|(M(1)<<y)|(M(1)<<z),{x,y,z},move(st)});for(int p:{x,y,z})contain[p].push_back(i);n.groups++;n.groupStates+=groups.back().st.size();
   }}}
  }
 }
 int anchor(M un)const{
  if(un>>(N-1)&1)return N-1;if(un&1)return 0;
  int best=-1,score=INT_MAX;for(M a=un;a;a&=a-1){int p=__builtin_ctz(a),n=0;for(int g:contain[p])if((groups[g].m&un)==groups[g].m)n++;
   int near=(!(un>>(p-1)&1))+(!(un>>(p+1)&1));int s=n*4-near;if(s<=score){score=s;best=p;}}
  assert(best>=0);return best;
 }
 void rec(M un,int dep,const Path&p,Count&n){
  if(!un){assert(dep==4);n.full++;if(p.faces!=26||p.ex[0]!=2*p.H2[0]-2||p.ex[1]!=2*p.H2[1]+2)return;n.sphere++;
   cout<<"SURVIVE q ";for(int y=0;y<L;y++)if(y!=PB&&y!=QB)cout<<q[y][0]<<","<<q[y][1]<<":"<<rad[usedSlot[y]]<<","<<rr[usedSlot[y]]<<":"<<choice[y]<<","<<maskChoice[y]<<" ";cout<<" T "<<Tcap<<" groups ";for(int i=0;i<4;i++)cout<<gchoice[i]<<":"<<choice[i+L]<<","<<maskChoice[i+L]<<" ";cout<<"\n";return;
  }
  int a=anchor(un);for(int i:contain[a]){auto&b=groups[i];if((b.m&un)!=b.m)continue;M v=un^b.m;for(auto&s:b.st){n.attempt[dep+1]++;Path P=p;if(!apply(P,s)){n.chainfail++;continue;}n.pass[dep+1]++;gchoice[dep]=b.m;choice[dep+L]=s.mask;maskChoice[dep+L]=s.det;rec(v,dep+1,P,n);}}
 }
 struct Cand{int slot,pos;LState s;};
 vector<Cand>cand[L];
 // Check pure-type capacity after selecting both special radial slots.
 // Each remaining radial slot has its unique same-color single-P label.
 bool typeFilter(int A,int B,Count&n){
 int av[2][3]={};for(int i=0;i<N;i++)if(unknown>>i&1)av[i%2][at[i][0]==at[i][1]?at[i][0]:2]++;
 for(int r=0;r<QN;r++)if(r!=A&&r!=B){int y=-1;for(int j=0;j<L;j++)if(j!=PA&&j!=PB&&j!=QA&&j!=QB&&((j+offset)%2)==rad[r]%2)y=j;assert(y>=0);int u=Pside[y],v=share[r];av[rad[r]%2][u==v?u:2]--;}
 for(int p=0;p<2;p++)if(av[p][0]<0||av[p][1]<0||av[p][2]<0||!ways(av[p][0],av[p][1],av[p][2]))return false;
 n.sides++;return true;
 }
 void qrec(int dep,M un,int unusedR,int unusedY,const Path&p,Count&n){
  if(!unusedY){
   assert(dep==QN&&!unusedR);n.qState++;int cf[2][3]={};evOdd=evEven=0;
   for(int i=0;i<N;i++)if(un>>i&1){cf[i%2][side[i][0]==side[i][1]?side[i][0]:2]++;(i%2?evOdd:evEven)|=M(1)<<i;}
   U w=ways(cf[0][0],cf[0][1],cf[0][2])*ways(cf[1][0],cf[1][1],cf[1][2]);if(!w)return;n.qPass++;n.wordPass+=w;
   buildGroups(n);rec(un,0,p,n);return;
  }
  int y=-1,best=INT_MAX;for(int z=0;z<L;z++)if(unusedY>>z&1){
   int k=0;for(auto&w:cand[z])if((unusedR>>w.slot&1)&&(un>>w.pos&1))k++;
   if(!k)return;if(k<=best){best=k;y=z;}
  }
  for(auto&z:cand[y])if((unusedR>>z.slot&1)&&(un>>z.pos&1)){
   n.qAttempt[dep]++;Path P=p;if(!apply(P,z.s))continue;n.qKeep[dep]++;
   choice[y]=z.s.mask;maskChoice[y]=z.s.det;usedSlot[y]=z.slot;q[y][0]=min(rad[z.slot],z.pos);q[y][1]=max(rad[z.slot],z.pos);
   qrec(dep+1,un^(M(1)<<z.pos),unusedR^(1<<z.slot),unusedY^(1<<y),P,n);
  }
 }
 void run(Count&n){
  setup();
  for(int y=0;y<L;y++)if(y!=PA&&y!=PB&&y!=QA&&y!=QB){
   for(int r=0;r<QN;r++)if(r!=specialA&&r!=specialB&&rad[r]%2==((y+offset)%2))
    for(int i=rad[r]%2;i<N;i+=2)if(unknown>>i&1){
     if(!(at[i][0]==Pside[y]&&at[i][1]==share[r])&&!(at[i][1]==Pside[y]&&at[i][0]==share[r]))continue;
     nrpos[r]=i;for(auto&s:states(r,{y,min(rad[r],i),max(rad[r],i)},1))cand[y].push_back({r,i,s});
    }
   if(cand[y].empty())return;
  }
  int r=specialA,t=specialB;
  if((!JA&&share[r]!=Pside[MR])||(!JB&&share[t]!=Pside[KR])||!typeFilter(r,t,n))return;
  auto oa=states(r,{PA,PB,rad[r]},2),ob=states(t,{QA,QB,rad[t]},2);if(oa.empty()||ob.empty())return;n.modes++;
  for(auto&s:oa){
   n.qAttempt[0]++;Path P=init;if(!apply(P,s))continue;n.qKeep[0]++;
   choice[PA]=s.mask;maskChoice[PA]=s.det;usedSlot[PA]=r;q[PA][0]=q[PA][1]=rad[r];
   for(auto&u:ob){
    n.qAttempt[1]++;Path Q=P;if(!apply(Q,u))continue;n.qKeep[1]++;
    choice[QA]=u.mask;maskChoice[QA]=u.det;usedSlot[QA]=t;q[QA][0]=q[QA][1]=rad[t];
    qrec(2,unknown,((1<<QN)-1)^(1<<r)^(1<<t),((1<<L)-1)^(1<<PA)^(1<<PB)^(1<<QA)^(1<<QB),Q,n);
   }
  }
 }


};
vector<array<int,2>> pairs(int parity){vector<array<int,2>>r;for(int i=parity;i<N;i+=2)for(int j=i+2;j<N;j+=2)r.push_back({i,j});return r;}
int main(int argc,char**argv){
 pmark=atoi(argv[1]);offset=atoi(argv[2]);PA=atoi(argv[3]);PB=atoi(argv[4]);MJ=atoi(argv[5]);JA=MJ<0;MR=JA?-1:PA+PB-MJ;QA=atoi(argv[6]);QB=atoi(argv[7]);KJ=atoi(argv[8]);JB=KJ<0;KR=JB?-1:QA+QB-KJ;int lo=atoi(argv[9]),hi=atoi(argv[10]);
 assert((pmark==1||pmark==3)&&(offset==0||offset==1)&&0<=PA&&PA<PB&&PB<L&&PA%2==0&&PB%2==0&&(JA||MJ==PA||MJ==PB)&&0<QA&&QA<QB&&QB<L&&QA%2==1&&QB%2==1&&(JB||KJ==QA||KJ==QB)&&(JA||JB));
 g=Setup(pmark);vector<vector<int>>ss[2];for(int p=0;p<2;p++){int k=2;for(int a=p;a<N;a+=2)for(int b=a+2;b<N;b+=2){if(k==2)ss[p].push_back({a,b});else for(int c=b+2;c<N;c+=2)ss[p].push_back({a,b,c});}}
 assert(0<=lo&&lo<hi&&hi<=int(ss[0].size()));
 Count n[7];for(int ei=lo;ei<hi;ei++)for(auto o:ss[1]){
  auto e=ss[0][ei];e.insert(e.end(),o.begin(),o.end());sort(e.begin(),e.end());assert(e.size()==QN);array<int,QN>r;copy(e.begin(),e.end(),r.begin());
  for(int sa=0;sa<QN;sa++)if(r[sa]%2==offset)for(int sb=0;sb<QN;sb++)if(r[sb]%2==1-offset)
   for(int roles=0;roles<(1<<QN);roles++){if((JA&&(roles>>sa&1))||(JB&&(roles>>sb&1)))continue;int k=QN-pc(roles);
    for(int p0=0;p0<2;p0++){if(JA&&JB&&p0!=(1-(k%2)))continue;auto&z=n[k];z.radial++;Mode m(r,roles,sa,sb,p0);m.run(z);}
   }
 }
 for(int k=0;k<=QN;k++){auto&z=n[k];cout<<"TOTAL "<<pmark<<" "<<offset<<" "<<PA<<" "<<PB<<" "<<MJ<<" "<<QA<<" "<<QB<<" "<<KJ<<" "<<lo<<" "<<hi<<" k "<<k<<" radial "<<z.radial<<" side "<<z.sides<<" initial "<<z.modes<<" qState "<<z.qState<<" qPass "<<z.qPass<<" wordPass "<<z.wordPass<<" groups "<<z.groups<<" groupStates "<<z.groupStates<<" chainfail "<<z.chainfail<<" full "<<z.full<<" sphere "<<z.sphere<<" qAttempt ";for(int i=0;i<QN;i++)cout<<z.qAttempt[i]<<",";cout<<" qKeep ";for(int i=0;i<QN;i++)cout<<z.qKeep[i]<<",";cout<<" groupAttempt ";for(int i=1;i<=4;i++)cout<<z.attempt[i]<<",";cout<<" groupKeep ";for(int i=1;i<=4;i++)cout<<z.pass[i]<<",";cout<<"\n";}
}

