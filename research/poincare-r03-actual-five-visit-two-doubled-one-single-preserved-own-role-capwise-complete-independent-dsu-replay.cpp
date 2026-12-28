// R669 independent DSU/direct cyclic local gauge for P5 221 own-role necessary cap census.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;
constexpr int N=19,D=112,T=8,L=5;
int pmark=2;constexpr int QN=3;int PA,PB,PC;
int pc(M m){return __builtin_popcount(m);}int sg(int a,int b){assert(a!=b);return(a+1)%3==b?1:-1;}
const int pa[3]={0,0,1},pb[3]={1,2,2};
U fact(int n){U x=1;for(int i=2;i<=n;i++)x*=i;return x;}
U choose(int n,int k){return k<0||k>n?0:fact(n)/(fact(k)*fact(n-k));}
U ways(int a,int b,int o){
 if(a+b+o==0)return 1;if(a<0||b<0||o<0)return 0;U x=0;
 if(a){if(a>=3)x+=choose(a-1,2)*ways(a-3,b,o);if(o>=2)x+=choose(o,2)*ways(a-1,b,o-2);}
 else if(b){if(b>=3)x+=choose(b-1,2)*ways(a,b-3,o);if(o>=2)x+=choose(o,2)*ways(a,b-1,o-2);}
 return x;
}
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
Setup g(2);

struct LState{
 uint8_t d[12],e[12],n=0,mask=0,det=0,own=255,prmut=255,pjmut=255,nrad=0,pr[2],er[2],eidx[2];
};
struct Path{
 uint8_t parent[D],w[D],len[D],rim[D],tip[D];
 int ex[2]={},H[2]={},H2[2]={},faces=0;
};
struct Group{M m;array<int,3> q;vector<LState> st;};

struct Count{U words=0,local=0,role=0,capModes=0,side=0,domain=0,wordsPass=0,initial=0,groups=0,groupStates=0,full=0,sphere=0,chainfail=0,attempt[6]={},pass[6]={};};
vector<LState> states(int y,array<int,3> v){
 vector<LState>ret;
 for(int m=0;m<8;m++){
  struct Ray{int r,q,i,o,di,s;};Ray A[3][2];int n[3]={};
  for(int l=0;l<3;l++){
   int comp=y<0?1:y<2?int(l>=2):int(l>=1),a=l==0?0:l==1?(m&1?1:0):(m&1?0:1),b=l==0?1:2;
   if(l>0&&(m>>l&1))swap(a,b);
   int d=3-a-b,s=sg(a,b)*(comp?1:-1),pos=v[l];
   for(int r=0;r<2;r++){int u=r?b:a,R=2*comp+r;A[u][n[u]++]={R,pos,g.in[R][pos],g.out[R][pos],d,s};}
  }
  for(int det=0;det<2;det++){
   LState st;st.mask=m;st.det=det;
   for(int i=0;i<3;i++){
    assert(n[i]==2);auto a=A[i][0],b=A[i][1];int dir=sg(a.di,b.di)*a.s*b.s*(det?-1:1);
    if(a.r<2&&b.r<2){
     st.own=(a.r==b.r?(a.r==0?1:2):0);
     if(!st.own){st.prmut=(a.r==0?a.q:b.q);st.pjmut=(a.r==1?a.q:b.q);}
    }
    if(a.r==0&&b.r>=2){
      int k=st.nrad++;assert(k<2);st.pr[k]=a.q;st.er[k]=b.r-2;st.eidx[k]=b.q;
    }
    int R[4]={a.o,b.o,a.i,b.i};if(dir<0)swap(R[1],R[3]);
    for(int h=0;h<4;h++){st.d[st.n]=R[h]^1;st.e[st.n++]=R[(h+1)%4];}
   }
   ret.push_back(st);
  }
 }
 return ret;
}
struct Mode{
 int cap[D],goal[2],Pside[L+1],side[N+1][2],lo=-1,hi=-1,ell;
 int q[4];M unknown,evOdd=0,evEven=0;
 int choice[8]={},maskChoice[8]={};M gchoice[5]={};
 Path init;vector<Group>groups;vector<int>contain[N];
 bool compatible(const LState&s)const{for(int j=0;j<s.n;j++)if(cap[s.d[j]]!=cap[s.e[j]])return false;return true;}
 bool outside(int p)const{return lo<0||p<lo||p>hi;}
 Mode(int a,int b,int c,int d){q[0]=a;q[1]=b;q[2]=c;q[3]=d;unknown=((M(1)<<N)-1)^((M(1)<<a)|(M(1)<<b)|(M(1)<<c)|(M(1)<<d));}
 bool buildCap(const LState&A,const LState&B,const LState&C,int t,int s){
  ell=t;lo=hi=-1;
  if(A.own==1){lo=PA;hi=PB;}
  if(B.own==1){lo=1;hi=3;}
  assert(lo<0||hi-lo==2);
  M pm=0,em[2]={};
  for(const LState*z:{&A,&B,&C}){
   if(z->own==0&&outside(z->prmut))pm^=M(1)<<z->pjmut;
   for(int k=0;k<z->nrad;k++)if(outside(z->pr[k]))em[z->er[k]]^=M(1)<<z->eidx[k];
  }
  int e1start=1^(pc(em[1])&1);
  for(int i=0;i<=L;i++)Pside[i]=s^(pc(pm&((M(1)<<i)-1))&1);
  for(int i=0;i<=N;i++)for(int j=0;j<2;j++)side[i][j]=(j?e1start:0)^(pc(em[j]&((M(1)<<i)-1))&1);
  assert(side[N][1]==1);
  int js[2]={};for(int u:{Pside[0],Pside[L],side[N][0],side[0][1]})js[u]++;
  for(int c=0;c<2;c++){goal[c]=lo<0?3*js[c]-6:3*js[c]-5-2*(c==ell);if(goal[c]<-4||goal[c]%2)return false;}
  for(int r=0;r<4;r++)for(int i=0;i<=(r<2?L:N);i++){
   int d=g.ed[r][i];bool inloop=r==0&&lo>=0&&i>lo&&i<=hi;
   if(r==0){cap[d]=inloop?ell:0;cap[d+1]=inloop?ell:1;}
   else cap[d]=cap[d+1]=r==1?Pside[i]:side[i][r-2];
  }
  for(int i=0;i<4;i++){cap[g.bo[i]]=2;cap[g.bo[i]+1]=i<2?0:1;}
  return compatible(A)&&compatible(B)&&compatible(C);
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
 bool setup(){
  init=Path();
  for(int d=0;d<D;d++){init.parent[d]=d;init.w[d]=g.w[d];init.len[d]=1;init.rim[d]=g.rim[d];init.tip[d]=g.tip[d];if(cap[d]<2)init.H[cap[d]]+=eligible(init,d);}
  for(int d=0;d<D;d++)if(g.fixed[d]>=0&&!link(init,d,g.fixed[d]))return false;
  return true;
 }
 bool types(Count&n){
  int cf[2][3]={};evOdd=evEven=0;
  for(int i=0;i<N;i++)if(unknown>>i&1){cf[i%2][side[i][0]==side[i][1]?side[i][0]:2]++;(i%2?evOdd:evEven)|=M(1)<<i;}
  U w=ways(cf[0][0],cf[0][1],cf[0][2])*ways(cf[1][0],cf[1][1],cf[1][2]);if(!w)return false;n.wordsPass+=w;return true;
 }
 void buildGroups(Count&n){
  groups.clear();for(auto&v:contain)v.clear();
  for(int parity=0;parity<2;parity++){M avail=parity?evOdd:evEven;
   for(M a=avail;a;a&=a-1){int x=__builtin_ctz(a);for(M b=a&(a-1);b;b&=b-1){int y=__builtin_ctz(b);for(M c=b&(b-1);c;c&=c-1){int z=__builtin_ctz(c);auto st=states(-1,{x,y,z});
    st.erase(remove_if(st.begin(),st.end(),[&](const LState&s){return !compatible(s);}),st.end());if(st.empty())continue;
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
  if(!un){assert(dep==5);n.full++;if(p.faces!=26||p.ex[0]!=2*p.H2[0]+goal[0]||p.ex[1]!=2*p.H2[1]+goal[1])return;n.sphere++;
    cout<<"SURVIVE q ";for(int x:q)cout<<x<<",";cout<<" ell "<<ell<<" Pinit "<<Pside[0]<<" masks ";for(int i=0;i<8;i++)cout<<maskChoice[i]<<":"<<choice[i]<<",";cout<<" groups ";for(int i=0;i<5;i++)cout<<gchoice[i]<<",";cout<<"\n";return;
  }
  int a=anchor(un);for(int i:contain[a]){auto&b=groups[i];if((b.m&un)!=b.m)continue;M v=un^b.m;for(auto&s:b.st){n.attempt[dep+1]++;Path P=p;if(!apply(P,s)){n.chainfail++;continue;}n.pass[dep+1]++;gchoice[dep]=b.m;choice[dep+QN]=s.det;maskChoice[dep+QN]=s.mask;rec(v,dep+1,P,n);}}
 }
 void run(Count&n,const LState&A,const LState&B,const LState&C,int t,int s){
  n.capModes++;if(!buildCap(A,B,C,t,s))return;n.side++;
  if(!types(n))return;n.domain++;
  if(!setup())return;Path P=init;
  if(!apply(P,A)||!apply(P,B)||!apply(P,C))return;n.initial++;
  choice[0]=A.det;choice[1]=B.det;choice[2]=C.det;maskChoice[0]=A.mask;maskChoice[1]=B.mask;maskChoice[2]=C.mask;
  buildGroups(n);rec(unknown,0,P,n);
 }
};
int main(int argc,char**argv){
 PA=atoi(argv[1]);PB=atoi(argv[2]);int tA=atoi(argv[3]),tB=atoi(argv[4]);PC=6-PA-PB;
 assert(PA<PB&&PB<L&&PA%2==0&&PB%2==0&&tA!=tB&&tA>=0&&tB>=0&&tA<3&&tB<3&&!(tA==1&&PB-PA==4));
 Count n;
 for(int a=1;a<N;a+=2){
  auto as=states(0,{PA,PB,a});as.erase(remove_if(as.begin(),as.end(),[&](const LState&s){return s.own!=tA;}),as.end());
  for(int b=0;b<N;b+=2){
   auto bs=states(1,{1,3,b});bs.erase(remove_if(bs.begin(),bs.end(),[&](const LState&s){return s.own!=tB;}),bs.end());
   for(int c=1;c<N;c+=2)if(c!=a)for(int d=c+2;d<N;d+=2)if(d!=a){
    auto cs=states(2,{PC,c,d});Mode m(a,b,c,d);n.words++;
    for(auto&A:as)for(auto&B:bs)for(auto&C:cs){n.local++;
     for(int ell=0;ell<((tA==1||tB==1)?2:1);ell++)for(int s=0;s<2;s++)m.run(n,A,B,C,ell,s);
    }
   }
  }
 }
 cout<<"TOTAL "<<PA<<","<<PB<<" roles "<<tA<<","<<tB<<" words "<<n.words<<" local "<<n.local<<" capModes "<<n.capModes<<" side "<<n.side<<" domain "<<n.domain<<" wordsPass "<<n.wordsPass<<" initial "<<n.initial<<" groups "<<n.groups<<" groupStates "<<n.groupStates<<" chainfail "<<n.chainfail<<" full "<<n.full<<" sphere "<<n.sphere<<" groupAttempt ";for(int i=1;i<=5;i++)cout<<n.attempt[i]<<",";cout<<" groupKeep ";for(int i=1;i<=5;i++)cout<<n.pass[i]<<",";cout<<"\n";
}

