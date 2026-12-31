// C++17 inner loop for check_four_holed_markings.py.
// Input: id, sorted gaps, trace ceiling, Fricke integer. One row per target.
// Output: candidate id, trace, alternating (U,V) runs. No file access.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>

namespace {
using Residue = std::uint64_t;
using Derivatives = std::array<Residue, 5>;
using Integer = std::int64_t;

Derivatives operator+(Derivatives a, const Derivatives& b) {
    for (int i = 0; i <= 4; ++i) a[i] += b[i];
    return a;
}

Derivatives operator-(Derivatives a, const Derivatives& b) {
    for (int i = 0; i <= 4; ++i) a[i] -= b[i];
    return a;
}

// Leibniz rule for multiplication by exp(w h), modulo 2^64.
Derivatives shift(const Derivatives& a, Residue w) {
    const Residue w2 = w*w, w3 = w*w2, w4 = w*w3;
    return {a[0],
            a[1] + a[0]*w,
            a[2] + 2*a[1]*w + a[0]*w2,
            a[3] + 3*a[2]*w + 3*a[1]*w2 + a[0]*w3,
            a[4] + 4*a[3]*w + 6*a[2]*w2 + 4*a[1]*w3 + a[0]*w4};
}

struct Target {
    int id;
    Integer limit;
    Residue derivative, trace;
};

using Bucket = std::vector<Target>;
std::vector<std::vector<Bucket>> targets;
Integer limit = 0;
int max_gap = 0;
std::array<int, 3> crossings{};
std::array<int, 64> runs{};
Residue pure_count = 0, row_count = 0, derivative_count = 0;

// Reduced Fox matrices with all colors exp(2h). The signed length
// accounts for the determinant normalization of a pure product.
Residue fourth(int length) {
    Derivatives a{1}, b{}, c{}, d{1};
    Residue exponent = 0;
    for (int i = 0; i < length; ++i) {
        for (int step = 0; step < runs[i]; ++step) {
            if (i % 2 == 0) {
                a = b - shift(a, 2);
                c = d - shift(c, 2);
                ++exponent;
            } else {
                b = a - shift(b, -Residue{2});
                d = c - shift(d, -Residue{2});
                --exponent;
            }
        }
    }
    return shift(a + d, -exponent)[4];
}

void check_pure(int length, Integer trace) {
    ++pure_count;
    auto r = crossings;
    std::sort(r.begin(), r.end());
    int p = (r[1]-r[0])/2, q = (r[2]-r[1])/2;
    if (p > q) std::swap(p, q);
    if (q > max_gap) return;
    bool computed = false;
    Residue value = 0;
    for (const Target& row : targets[p][q]) {
        if (trace > row.limit) continue;
        ++row_count;
        const auto t = static_cast<Residue>(trace);
        if ((t-row.trace) % 64 && (t+row.trace) % 64) continue;
        ++derivative_count;
        if (!computed) {
            value = fourth(length);
            computed = true;
        }
        if (value == row.derivative) {
            std::cout << row.id << ' ' << trace;
            for (int i = 0; i < length; ++i) std::cout << ' ' << runs[i];
            std::cout << '\n';
        }
    }
}

// Current shear matrix [[a,b],[c,d]] and strand labels (i,j,k).
// Traverse all prefixes, including those with nonidentity permutation.
void extend(Integer a, Integer b, Integer c, Integer d,
            int i, int j, int k, int length) {
    assert(length + 2 <= static_cast<int>(runs.size()));
    Integer max_u = (limit - a - d - b)/(a + c);
    if (length) max_u = std::min<Integer>(max_u, runs[0]);
    for (int u = 1; u <= max_u; ++u) {
        const Integer B = b + u*a, D = d + u*c;
        const int x = u % 2 ? j : i, y = u % 2 ? i : j;
        crossings[k] += u;
        runs[length] = u;
        const Integer max_v = std::min<Integer>((limit - a - D)/B, runs[0]);
        for (int v = 1; v <= max_v; ++v) {
            const int Y = v % 2 ? k : y, Z = v % 2 ? y : k;
            const Integer A = a + v*B, C = c + v*D;
            crossings[x] -= v;
            runs[length+1] = v;
            if (x == 0 && Y == 1) check_pure(length+2, A+D);
            if (2*A + B + C + D <= limit)
                extend(A, B, C, D, x, Y, Z, length+2);
            crossings[x] += v;
        }
        crossings[k] -= u;
    }
}
}  // namespace

int main() {
    std::ios::sync_with_stdio(false);
    int id, p, q;
    Integer bound, n;
    while (std::cin >> id >> p >> q >> bound >> n) {
        if (!(0 <= p && p <= q && q <= 1000 && 0 < bound && bound <= 1000000))
            return 2;
        if (targets.empty() || q > max_gap) {
            max_gap = q;
            targets.resize(q+1);
            for (auto& row : targets) row.resize(q+1);
        }
        limit = std::max(limit, bound);
        const Residue a = p, b = q, x = a*a + a*b + b*b;
        const auto N = static_cast<Residue>(n);
        targets[p][q].push_back({id, bound,
            32*x*x + 96*a*b*(a*b+1) - 1152*N, 2 + 4*a*b + 16*N});
    }
    if (!std::cin.eof() || targets.empty()) return 2;
    extend(1, 0, 0, 1, 0, 1, 2, 0);
    std::cerr << "trace ceiling " << limit << ", pure lists " << pure_count
              << ", row tests " << row_count << ", order-four tests "
              << derivative_count << '\n';
}
