// Finite graph lemma for a rank-ten planar filling. C++20, no dependencies.
// Build and run from the repository root:
//   c++ -std=c++20 -O3 research/check_rational_planar_rank_ten.cpp -o /tmp/ten
//   /tmp/ten
//
// A kernel has degrees 3 and 4. Each marked vertex has degree 3 and
// carries a pendant cycle, counted once when its vertex survives.
// We generate connected multigraphs by order of discovery, retaining
// repeats of isomorphism classes. All weights here are cycle ranks.

#include <algorithm>
#include <bit>
#include <cstdint>
#include <cstdlib>
#include <iostream>

namespace {
using Set = std::uint32_t;
using Count = std::uint64_t;
constexpr int capacity = 18;
constexpr Set bit(int v) { return Set{1} << v; }
constexpr int first(Set s) { return std::countr_zero(s); }
constexpr Set higher(int v) { return ~(bit(v + 1) - 1); }
static_assert(capacity < 32);

struct Counts {
    Count generated = 0;
    Count bridgeless = 0;
    Count difficult = 0;
    Count unresolved = 0;
    bool operator==(const Counts &) const = default;
};

// Regression counts for the specified discovery order, not unique graphs.
constexpr Counts expected[] = {
    {24324668, 16769091, 74, 0},
    {2375962, 1518443, 0, 0},
    {1345500, 824621, 0, 0},
    {296063, 175961, 0, 0},
    {30753, 18258, 0, 0},
    {1135, 800, 0, 0},
    {8, 8, 0, 0},
};

struct Search {
    const int n;
    Counts &stats;

    // When a row is processed, all its edges have been specified.
    // The three sets count each edge once, twice, or three times in total.
    Set adjacent[capacity]{}, multiple[capacity]{}, triple[capacity]{};
    int degree[capacity]{}, remaining[capacity]{};

    void toggle(int i, int j, int amount, int direction) {
        adjacent[i] ^= bit(j);
        adjacent[j] ^= bit(i);
        if (amount >= 2) {
            multiple[i] ^= bit(j);
            multiple[j] ^= bit(i);
        }
        if (amount == 3) {
            triple[i] ^= bit(j);
            triple[j] ^= bit(i);
        }
        remaining[i] -= direction * amount;
        remaining[j] -= direction * amount;
    }

    // A necessary condition as soon as both rows are complete.
    bool permitted(int i) const {
        if (multiple[i]) return true;
        for (Set s = adjacent[i]; s; s &= s - 1) {
            int j = first(s);
            if (!remaining[j] && !multiple[j] && !(adjacent[i] & adjacent[j]))
                return false;
        }
        return true;
    }

    // Find bridges by depth first search. A parallel copy is a back edge.
    bool dfs(int v, int parent, int &clock, int *time, int *low) const {
        time[v] = low[v] = ++clock;
        for (Set s = adjacent[v]; s; s &= s - 1) {
            int u = first(s);
            if (u == parent && !(multiple[v] & bit(u))) continue;
            if (time[u]) {
                low[v] = std::min(low[v], time[u]);
            } else {
                if (!dfs(u, v, clock, time, low) || low[u] > time[v]) return false;
                low[v] = std::min(low[v], low[u]);
            }
        }
        return true;
    }

    bool no_bridges() const {
        int time[capacity]{}, low[capacity]{}, clock = 0;
        return dfs(0, -1, clock, time, low) && clock == n;
    }

    // Work on the original induced subgraph, with no further contractions.
    bool small(Set omitted, Set marked) const {
        const Set kept = (bit(n) - 1) & ~omitted;
        Set rest = kept;
        while (rest) {
            Set todo = bit(first(rest));
            int twice = 2;  // 2 beta = 2 + sum of (degree - 2) in this component
            while (todo) {
                int u = first(todo);
                rest &= ~bit(u);
                todo = (todo | adjacent[u]) & rest;
                twice += std::popcount(adjacent[u] & kept)
                       + std::popcount(multiple[u] & kept)
                       + std::popcount(triple[u] & kept) - 2;
                if (marked & bit(u)) twice += 2;
            }
            if (twice > 4) return false;
        }
        return true;
    }

    bool has_omissions(Set marked) const {
        for (int i = 0; i < n; ++i)
            for (int j = i + 1; j < n; ++j)
                for (int k = j + 1; k < n; ++k)
                    if (small(bit(i) | bit(j) | bit(k), marked)) return true;
        return false;
    }

    // A single edge i-j outside triangles with i free of parallel
    // incidences forces a repeated physical edge at j. If the only
    // candidate there is a double, odd support cannot use that pair.
    bool odd_support_possible() const {
        Set support[capacity]{};
        std::copy_n(adjacent, n, support);
        for (int i = 0; i < n; ++i) {
            if (multiple[i]) continue;
            for (Set s = adjacent[i]; s; s &= s - 1) {
                int j = first(s);
                if (adjacent[i] & adjacent[j]) continue;
                if (triple[j] || !std::has_single_bit(multiple[j])) continue;
                int k = first(multiple[j]);
                support[j] &= ~bit(k);
                support[k] &= ~bit(j);
            }
        }
        Set seen = bit(0);
        for (Set q = seen; q; ) {
            int i = first(q);
            Set add = support[i] & ~seen;
            q = (q & (q - 1)) | add;
            seen |= add;
        }
        return seen == bit(n) - 1;
    }

    void check_marking(Set marked) {
        ++stats.generated;
        if (!no_bridges()) return;
        ++stats.bridgeless;
        if (has_omissions(marked)) return;
        ++stats.difficult;
        if (!odd_support_possible()) return;
        ++stats.unresolved;
        std::cerr << "Unresolved marking " << marked << '\n';
        for (int i = 0; i < n; ++i)
            std::cerr << i << ' ' << adjacent[i] << ' ' << multiple[i]
                      << ' ' << triple[i] << '\n';
    }

    void mark(int count, int start, Set marked) {
        if (!count) return check_marking(marked);
        for (int i = start; i < n; ++i)
            if (degree[i] == 3) mark(count - 1, i + 1, marked | bit(i));
    }

    // At vertex i choose additional edges to already discovered vertices
    // j > i, in increasing order. Each multiplicity is specified at once.
    void old_neighbors(int i, int next, int threes, int fours, int j) {
        new_neighbors(i, next, threes, fours, 0);
        if (!remaining[i]) return;
        for (; j < next; ++j) {
            const int cap = std::min({3, remaining[i], remaining[j]});
            for (int m = 1; m <= cap; ++m) {
                toggle(i, j, m, 1);
                old_neighbors(i, next, threes, fours, j + 1);
                toggle(i, j, m, -1);
            }
        }
    }

    // Newly discovered neighbors can be labeled in nondecreasing order
    // of (multiplicity from i, degree). No choices of future edges are fixed.
    void new_neighbors(int i, int next, int threes, int fours, int lower) {
        if (remaining[i] == 0) {
            if (permitted(i)) rows(i + 1, next, threes, fours);
            return;
        }
        for (int code = lower; code < 6; ++code) {
            const int m = code / 2 + 1, d = 3 + (code % 2);
            if (m > remaining[i]) break;
            if ((d == 3 && !threes) || (d == 4 && !fours)) continue;
            degree[next] = remaining[next] = d;
            toggle(i, next, m, 1);
            new_neighbors(i, next+1, threes-(d==3), fours-(d==4), code);
            toggle(i, next, m, -1);
        }
    }

    const int marks;
    void rows(int i, int next, int threes, int fours) {
        if (i == next) {
            if (next == n) {
                if (marks) mark(marks - 1, 1, bit(0));
                else check_marking(0);
            }
            return;
        }
        old_neighbors(i, next, threes, fours, i+1);
    }

    void run(int threes, int fours) {
        // With marks, start at one of them. Otherwise choose a degree-four
        // vertex. The unmarked cubic case was excluded geometrically.
        degree[0] = remaining[0] = marks ? 3 : 4;
        rows(0, 1, threes-(marks>0), fours-(marks==0));
    }
};
} // namespace

int main() {
    Count failed = 0;
    std::cout << "marked generated bridgeless difficult unresolved\n";
    for (int m = 0; m <= 6; ++m) {
        Counts count;
        for (int q = (m == 0); 2*q + 3*m <= 18; ++q) {
            const int t = 18 - 2*q - 2*m;  // total trivalent, including marks
            Search g{.n=t+q, .stats=count, .marks=m};
            g.run(t, q);
        }
        std::cout << m << ' ' << count.generated << ' ' << count.bridgeless
                  << ' ' << count.difficult << ' ' << count.unresolved << std::endl;
        if (count != expected[m] || count.unresolved) ++failed;
    }
    return failed ? EXIT_FAILURE : EXIT_SUCCESS;
}
