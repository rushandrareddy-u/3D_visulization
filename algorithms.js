/* ---------- topic library ---------- */
const CODE={
bubble:`def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:        # compare neighbours
                a[j], a[j + 1] = a[j + 1], a[j]   # swap
    return a

print(bubble_sort([5, 2, 9, 1]))  # [1, 2, 5, 9]`,
selection:`def selection_sort(a):
    for i in range(len(a) - 1):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j                  # remember smallest
        a[i], a[m] = a[m], a[i]
    return a

print(selection_sort([5, 2, 9, 1]))  # [1, 2, 5, 9]`,
insertion:`def insertion_sort(a):
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j - 1] > a[j]:
            a[j - 1], a[j] = a[j], a[j - 1]
            j -= 1
    return a

print(insertion_sort([5, 2, 9, 1]))  # [1, 2, 5, 9]`,
merge:`def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

print(merge_sort([5, 2, 9, 1]))  # [1, 2, 5, 9]`,
quick:`def quick_sort(a, lo=0, hi=None):
    if hi is None:
        hi = len(a) - 1
    if lo < hi:
        p, i = a[hi], lo               # pivot = last element
        for j in range(lo, hi):
            if a[j] < p:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[hi] = a[hi], a[i]
        quick_sort(a, lo, i - 1)
        quick_sort(a, i + 1, hi)
    return a

print(quick_sort([5, 2, 9, 1]))  # [1, 2, 5, 9]`,
linear:`def linear_search(a, target):
    for i in range(len(a)):
        if a[i] == target:
            return i
    return -1

print(linear_search([4, 8, 15], 8))  # 1`,
binary:`def binary_search(a, target):      # a must be sorted
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([4, 8, 15, 23], 15))  # 2`,
bfs:`from collections import deque

def bfs(graph, start):
    seen, order, q = {start}, [], deque([start])
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)
    return order

print(bfs({'A': ['B', 'C'], 'B': ['A'], 'C': ['A']}, 'A'))  # ['A', 'B', 'C']`,
dfs:`def dfs(graph, u, seen=None, order=None):
    seen = seen if seen is not None else set()
    order = order if order is not None else []
    seen.add(u)
    order.append(u)
    for v in graph[u]:
        if v not in seen:
            dfs(graph, v, seen, order)
    return order

print(dfs({'A': ['B', 'C'], 'B': ['A'], 'C': ['A']}, 'A'))  # ['A', 'B', 'C']`,
dijkstra:`import heapq

def dijkstra(graph, start):          # graph[u] = [(v, weight), ...]
    dist = {u: float('inf') for u in graph}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist

print(dijkstra({'A': [('B', 4)], 'B': [('A', 4)]}, 'A'))  # {'A': 0, 'B': 4}`};
const A={
bubble:{n:'Bubble Sort',cat:'Sorting',k:'sort',stable:'Yes',inpl:'Yes',b:'O(n)*',a:'O(n²)',w:'O(n²)',sp:'O(1)',
 def:'Bubble sort repeatedly compares neighbouring items and swaps them when they are in the wrong order. After each pass the largest remaining item has “bubbled” to the end.',
 why:'It is the simplest sorting idea to explain and implement, which makes it a good first algorithm. In practice faster algorithms replace it.',
 pro:['Very easy to understand','Sorts in place with O(1) extra memory','Stable: equal items keep their order'],con:['O(n²) comparisons are slow for large inputs','Many swaps compared with selection sort'],
 use:'Teaching, or tiny nearly-sorted lists. For real work use merge sort, quick sort or the built-in sort.',why2:'Two nested loops of about n steps each give roughly n²/2 comparisons. *Best case O(n) needs an early-exit flag, which the simple code above does not include.'},
selection:{n:'Selection Sort',cat:'Sorting',k:'sort',stable:'No',inpl:'Yes',b:'O(n²)',a:'O(n²)',w:'O(n²)',sp:'O(1)',
 def:'Selection sort finds the smallest unsorted item and places it at the front, then repeats for the rest.',why:'It makes at most n−1 swaps, which matters when writing to memory is expensive.',
 pro:['At most n−1 swaps','Simple and in place'],con:['Always O(n²) comparisons, even if already sorted','Not stable'],use:'When swaps are costly and the list is small.',why2:'The inner loop scans all remaining items each time: (n−1)+(n−2)+…+1 = n(n−1)/2 comparisons.'},
insertion:{n:'Insertion Sort',cat:'Sorting',k:'sort',stable:'Yes',inpl:'Yes',b:'O(n)',a:'O(n²)',w:'O(n²)',sp:'O(1)',
 def:'Insertion sort grows a sorted section on the left. Each new item slides left until it sits in the right place, like sorting playing cards in your hand.',why:'It is fast on nearly-sorted data and has very low overhead, so real libraries use it for small chunks.',
 pro:['O(n) on already-sorted input','Stable and in place','Works as data arrives (online)'],con:['O(n²) on random or reversed input'],use:'Small or nearly sorted arrays.',why2:'Sorted input needs one comparison per item (n). Reversed input moves every item all the way left: 1+2+…+(n−1) = n(n−1)/2.'},
merge:{n:'Merge Sort',cat:'Sorting',k:'sort',stable:'Yes',inpl:'No',b:'O(n log n)',a:'O(n log n)',w:'O(n log n)',sp:'O(n)',
 def:'Merge sort splits the array in half, sorts each half recursively, then merges the two sorted halves into one.',why:'It guarantees O(n log n) time no matter the input, and it is stable.',
 pro:['Guaranteed O(n log n)','Stable','Great for linked lists and external sorting'],con:['Needs O(n) extra memory','Slower than quick sort on small arrays in practice'],use:'When you need guaranteed speed or stability.',why2:'Halving gives log₂n levels. Each level merges n items in total, so n × log n work.'},
quick:{n:'Quick Sort',cat:'Sorting',k:'sort',stable:'No',inpl:'Yes',b:'O(n log n)',a:'O(n log n)',w:'O(n²)',sp:'O(log n)',
 def:'Quick sort picks a pivot, moves smaller items to its left and larger items to its right, then sorts each side recursively. This version uses the last item as pivot.',why:'It is usually the fastest general-purpose comparison sort because it works in place and has good cache behaviour.',
 pro:['Fast on average','In place (stack space only)'],con:['O(n²) worst case, for example last-element pivot on sorted input','Not stable'],use:'General sorting where average speed matters. Try a sorted input to see the worst case.',why2:'Balanced splits give log n levels of n work. A sorted array with a last-element pivot splits n−1 / 0 every time: n levels, so n².'},
linear:{n:'Linear Search',cat:'Searching',k:'search',stable:'—',inpl:'Yes',b:'O(1)',a:'O(n)',w:'O(n)',sp:'O(1)',
 def:'Linear search checks every element from the start until it finds the target or reaches the end.',why:'It works on any list, sorted or not.',pro:['No sorting needed','Trivial to write'],con:['O(n) in the worst case'],use:'Small or unsorted data, or a single lookup.',why2:'Best case: target is first (1 check). Worst case: last or absent (n checks).'},
binary:{n:'Binary Search',cat:'Searching',k:'search',stable:'—',inpl:'Yes',b:'O(1)',a:'O(log n)',w:'O(log n)',sp:'O(1)',
 def:'Binary search looks at the middle of a sorted array and discards the half that cannot contain the target, repeating until it finds it.',why:'Halving the range each step turns 1,000,000 checks into about 20.',pro:['O(log n) time','Constant extra space'],con:['Needs sorted data','Needs random access'],use:'Repeated lookups in sorted arrays. Your input is sorted automatically here.',why2:'Each step halves n, so after k steps n/2ᵏ ≤ 1, giving k = log₂n.'},
bfs:{n:'Breadth-First Search',cat:'Graph',k:'graph',stable:'—',inpl:'—',b:'O(V+E)',a:'O(V+E)',w:'O(V+E)',sp:'O(V)',
 def:'BFS visits a graph level by level: the start node, then all its neighbours, then their neighbours, using a queue.',why:'It finds the fewest-edges path in an unweighted graph.',pro:['Shortest path by edge count','Simple with a queue'],con:['Queue can hold a whole level in memory'],use:'Shortest hops, social-network distance, level-order traversal.',why2:'Every node is enqueued once and every edge is examined a constant number of times: V + E.'},
dfs:{n:'Depth-First Search',cat:'Graph',k:'graph',stable:'—',inpl:'—',b:'O(V+E)',a:'O(V+E)',w:'O(V+E)',sp:'O(V)',
 def:'DFS goes as deep as possible along one branch, then backtracks and tries the next. It uses recursion (a stack).',why:'It is the base of cycle detection, topological sort and connected components.',pro:['Low memory on wide graphs','Natural recursion'],con:['Does not give shortest paths'],use:'Cycle detection, topological ordering, maze exploration.',why2:'Each node is entered once and each edge examined once: V + E. The recursion stack can reach depth V.'},
dijkstra:{n:'Dijkstra’s Algorithm',cat:'Graph',k:'graph',stable:'—',inpl:'—',b:'O((V+E) log V)',a:'O((V+E) log V)',w:'O((V+E) log V)',sp:'O(V)',
 def:'Dijkstra finds the shortest distance from one start node to every other node in a graph with non-negative weights, always finishing the closest unfinished node next.',why:'Maps, routing and networks need cheapest paths, not just fewest edges.',pro:['Optimal for non-negative weights','Fast with a priority queue'],con:['Fails with negative weights (use Bellman-Ford)'],use:'Road routing, network latency. The visualiser uses the simple O(V²) selection; the Python code uses a heap.',why2:'With a binary heap each edge causes at most one push costing log V.'}};
CODE.heap=`def heap_sort(a):
    n = len(a)
    def sift(i, size):
        while True:
            l, r, m = 2 * i + 1, 2 * i + 2, i
            if l < size and a[l] > a[m]: m = l
            if r < size and a[r] > a[m]: m = r
            if m == i: return
            a[i], a[m] = a[m], a[i]
            i = m
    for i in range(n // 2 - 1, -1, -1):   # build a max-heap
        sift(i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]       # max goes to the end
        sift(0, end)
    return a

print(heap_sort([5, 2, 9, 1]))  # [1, 2, 5, 9]`;
CODE.counting=`def counting_sort(a):
    lo, hi = min(a), max(a)
    count = [0] * (hi - lo + 1)
    for x in a:
        count[x - lo] += 1                # tally each value
    out = []
    for v, c in enumerate(count):
        out.extend([v + lo] * c)          # write values back in order
    return out

print(counting_sort([4, 2, 2, 8, 3]))  # [2, 2, 3, 4, 8]`;
A.heap={n:'Heap Sort',cat:'Sorting',k:'sort',stable:'No',inpl:'Yes',b:'O(n log n)',a:'O(n log n)',w:'O(n log n)',sp:'O(1)',
 def:'Heap sort first arranges the array into a max-heap, then repeatedly swaps the largest item (the root) to the end and repairs the heap for the remaining items.',why:'It gives a guaranteed O(n log n) time like merge sort, but sorts in place with O(1) extra memory.',
 pro:['Guaranteed O(n log n)','In place, no extra array'],con:['Not stable','Poor cache behaviour, so often slower than quick sort'],use:'When you need worst-case guarantees and cannot afford extra memory.',why2:'Building the heap costs O(n). Then n extractions each sift down a tree of height log n: n × log n.'};
A.counting={n:'Counting Sort',cat:'Sorting',k:'sort',stable:'Yes',inpl:'No',b:'O(n+k)',a:'O(n+k)',w:'O(n+k)',sp:'O(k)',
 def:'Counting sort does not compare items. It counts how many times each value appears, then writes the values back in order. k is the size of the value range.',why:'When the range of values is small, it beats every comparison sort, which cannot go below n log n.',
 pro:['Linear time when k is small','No comparisons'],con:['Needs extra memory for k counters','Only for integers in a limited range'],use:'Many items with a small range, such as ages or exam marks. Here the grey “comparisons” counter shows counting steps.',why2:'One pass over n items to count, one pass over k counters to write back: n + k.'};
CODE.prim=`import heapq

def prim(graph, start):                # graph[u] = [(v, weight), ...]
    seen, total, pq = {start}, 0, list(
        (w, start, v) for v, w in graph[start])
    heapq.heapify(pq)
    while pq:
        w, u, v = heapq.heappop(pq)    # cheapest edge leaving the tree
        if v in seen:
            continue
        seen.add(v)
        total += w
        for x, wx in graph[v]:
            if x not in seen:
                heapq.heappush(pq, (wx, v, x))
    return total`;
CODE.kruskal=`def kruskal(n, edges):                  # edges = [(w, u, v)], nodes 0..n-1
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total = 0
    for w, u, v in sorted(edges):       # cheapest first
        ru, rv = find(u), find(v)
        if ru != rv:                    # different groups: no cycle
            parent[ru] = rv
            total += w
    return total`;
CODE.lcs=`def lcs(x, y):
    n, m = len(x), len(y)
    t = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if x[i - 1] == y[j - 1]:
                t[i][j] = t[i - 1][j - 1] + 1
            else:
                t[i][j] = max(t[i - 1][j], t[i][j - 1])
    return t[n][m]

print(lcs("AGGTAB", "GXTXAYB"))  # 4 ("GTAB")`;
CODE.knap=`def knapsack(w, v, cap):
    n = len(w)
    t = [[0] * (cap + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(cap + 1):
            t[i][j] = t[i - 1][j]                    # skip item i
            if w[i - 1] <= j:                        # or take it
                t[i][j] = max(t[i][j], t[i - 1][j - w[i - 1]] + v[i - 1])
    return t[n][cap]

print(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7))  # 9`;
CODE.coin=`def min_coins(coins, target):
    INF = float('inf')
    t = [0] + [INF] * target
    for amount in range(1, target + 1):
        for c in coins:
            if c <= amount and t[amount - c] + 1 < t[amount]:
                t[amount] = t[amount - c] + 1
    return t[target] if t[target] != INF else -1

print(min_coins([1, 2, 5], 11))  # 3 (5 + 5 + 1)`;
A.prim={n:'Prim’s Algorithm',cat:'Graph',k:'graph',stable:'—',inpl:'—',b:'O(E log V)',a:'O(E log V)',w:'O(E log V)',sp:'O(V)',
 def:'Prim grows a minimum spanning tree from a start node. At each step it adds the cheapest edge that connects the tree to a node outside it.',why:'A minimum spanning tree connects every node with the smallest total edge weight, which is useful for laying cables, pipes or roads.',
 pro:['Good for dense graphs','Always connected while it grows'],con:['Needs a connected graph for a full tree','Needs a priority queue to be fast'],use:'Network design. Prim grows one tree; Kruskal merges many. Edge weights are required.',why2:'Each edge enters the priority queue at most once and each push or pop costs log V. The visualizer scans all edges for clarity, which is slower.'};
A.kruskal={n:'Kruskal’s Algorithm',cat:'Graph',k:'graph',stable:'—',inpl:'—',b:'O(E log E)',a:'O(E log E)',w:'O(E log E)',sp:'O(V)',
 def:'Kruskal sorts all edges by weight, then keeps each edge unless it would form a cycle. Groups of connected nodes are tracked with union-find.',why:'It builds a minimum spanning tree (or forest) without choosing a start node, and it is simple for sparse graphs.',
 pro:['Simple and elegant','Fast on sparse graphs','Works on disconnected graphs (gives a forest)'],con:['Needs sorting of all edges','Needs union-find'],use:'Sparse graphs. The start node box is not used by this algorithm.',why2:'Sorting the edges costs E log E. Union-find operations are almost constant time.'};
A.lcs={n:'Longest Common Subsequence',cat:'Dynamic programming',k:'dp',f:[['Text 1','AGGTAB'],['Text 2','GXTXAYB']],hint:'Two texts of 1 to 12 characters. Watch each table cell use its top, left and diagonal neighbours.',stable:'—',inpl:'—',b:'O(n·m)',a:'O(n·m)',w:'O(n·m)',sp:'O(n·m)',
 def:'LCS finds the longest sequence of characters that appears in both texts in the same order, though not necessarily next to each other.',why:'It powers file comparison (diff), DNA matching and version control. Brute force checks 2ⁿ subsequences; DP needs only n×m cells.',
 pro:['Polynomial time','Table shows the reasoning'],con:['O(n·m) memory unless optimised'],use:'Comparing sequences. Each cell depends only on three earlier cells.',why2:'The table has (n+1)×(m+1) cells and each is filled in O(1).'};
A.knap={n:'0/1 Knapsack',cat:'Dynamic programming',k:'dp',f:[['Weights','1, 3, 4, 5'],['Values','1, 4, 5, 7'],['Capacity','7']],hint:'Item weights, item values (same count) and a capacity from 1 to 20. Each item is taken whole or not at all.',stable:'—',inpl:'—',b:'O(n·W)',a:'O(n·W)',w:'O(n·W)',sp:'O(n·W)',
 def:'Given items with a weight and a value, choose items to maximise total value without exceeding the capacity. Each item is used at most once.',why:'Greedy by value-per-weight can fail for whole items, and brute force tries 2ⁿ subsets. DP finds the exact answer in n×W steps.',
 pro:['Exact optimal answer','Easy to trace back chosen items'],con:['Pseudo-polynomial: grows with the capacity number W'],use:'Budgeting and packing problems with whole items.',why2:'n rows by W+1 columns, each cell is O(1).'};
A.coin={n:'Coin Change (minimum coins)',cat:'Dynamic programming',k:'dp',f:[['Coins','1, 2, 5'],['Target','11']],hint:'Up to 6 coin values and a target from 1 to 40.',stable:'—',inpl:'—',b:'O(n·T)',a:'O(n·T)',w:'O(n·T)',sp:'O(T)',
 def:'Find the fewest coins that add up to a target amount, using each coin value as many times as you like.',why:'Greedy picking the largest coin fails for some coin sets, such as 1, 3, 4 for target 6. DP is always correct.',
 pro:['Always optimal','Handles any coin set'],con:['Needs memory proportional to the target'],use:'Making change, minimum-step problems.',why2:'For each amount up to T we try each of n coins.'};
CODE.jump=`import math

def jump_search(a, target):             # a must be sorted
    n = len(a)
    step = int(math.sqrt(n))
    prev = 0
    while prev < n and a[min(prev + step, n) - 1] < target:
        prev += step                    # jump a whole block
    for i in range(prev, min(prev + step, n)):
        if a[i] == target:              # scan inside the block
            return i
    return -1

print(jump_search([1, 4, 7, 9, 12, 15, 18], 15))  # 5`;
CODE.interp=`def interpolation_search(a, target):   # a sorted, evenly spread
    lo, hi = 0, len(a) - 1
    while lo <= hi and a[lo] <= target <= a[hi]:
        if a[hi] == a[lo]:
            pos = lo
        else:
            pos = lo + (target - a[lo]) * (hi - lo) // (a[hi] - a[lo])
        if a[pos] == target:
            return pos
        if a[pos] < target:
            lo = pos + 1
        else:
            hi = pos - 1
    return -1

print(interpolation_search([10, 20, 30, 40, 50], 40))  # 3`;
CODE.fib=`def fib(n):
    t = [0, 1] + [0] * (n - 1)
    for i in range(2, n + 1):
        t[i] = t[i - 1] + t[i - 2]      # reuse stored answers
    return t[n]

print(fib(10))  # 55`;
CODE.edit=`def edit_distance(x, y):
    n, m = len(x), len(y)
    t = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1): t[i][0] = i
    for j in range(m + 1): t[0][j] = j
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if x[i - 1] == y[j - 1]:
                t[i][j] = t[i - 1][j - 1]
            else:
                t[i][j] = 1 + min(t[i - 1][j - 1],   # replace
                                  t[i - 1][j],       # delete
                                  t[i][j - 1])       # insert
    return t[n][m]

print(edit_distance("kitten", "sitting"))  # 3`;
CODE.queens=`def solve(n):
    cols = []
    def safe(r, c):
        return all(c != c2 and abs(c - c2) != r - r2
                   for r2, c2 in enumerate(cols))
    def place(r):
        if r == n:
            return True
        for c in range(n):
            if safe(r, c):
                cols.append(c)          # choose
                if place(r + 1):
                    return True
                cols.pop()              # un-choose (backtrack)
        return False
    return cols if place(0) else None

print(solve(6))  # [1, 3, 5, 0, 2, 4]`;
A.jump={n:'Jump Search',cat:'Searching',k:'search',stable:'—',inpl:'Yes',b:'O(1)',a:'O(√n)',w:'O(√n)',sp:'O(1)',
 def:'Jump search works on a sorted array. It leaps ahead in blocks of about √n until it passes the target, then scans that one block.',why:'It sits between linear search (O(n)) and binary search (O(log n)) and only moves forward, which helps when going backward is costly.',
 pro:['Faster than linear search','Only moves forward'],con:['Slower than binary search','Needs sorted data'],use:'Sorted data where jumping backwards is expensive. Your input is sorted automatically.',why2:'With block size m, about n/m jumps plus up to m scans. The sum is smallest at m = √n.'};
A.interp={n:'Interpolation Search',cat:'Searching',k:'search',stable:'—',inpl:'Yes',b:'O(1)',a:'O(log log n)',w:'O(n)',sp:'O(1)',
 def:'Interpolation search guesses where the target should be by using its value, like opening a dictionary near the end when looking for “Z”.',why:'On evenly spread sorted data it needs far fewer steps than binary search.',
 pro:['O(log log n) on uniform data'],con:['O(n) on skewed data','Needs sorted numbers'],use:'Large sorted arrays of evenly distributed numbers, such as IDs. Your input is sorted automatically.',why2:'Uniform data makes each guess shrink the range dramatically. Clustered values make the guess poor, giving the O(n) worst case.'};
A.fib={n:'Fibonacci (DP)',cat:'Dynamic programming',k:'dp',f:[['n','10']],hint:'A whole number from 1 to 30.',stable:'—',inpl:'—',b:'O(n)',a:'O(n)',w:'O(n)',sp:'O(n)',
 def:'Each Fibonacci number is the sum of the two before it. DP stores each result so it is computed only once.',why:'Plain recursion recomputes the same values again and again and takes O(2ⁿ). Storing answers (memoization) cuts it to O(n).',
 pro:['Turns exponential time into linear','The simplest example of DP'],con:['Uses O(n) memory unless you keep only the last two values'],use:'Learning DP. The same idea powers every other DP problem.',why2:'n values, each one addition.'};
A.edit={n:'Edit Distance',cat:'Dynamic programming',k:'dp',f:[['Text 1','kitten'],['Text 2','sitting']],hint:'Two texts of 1 to 10 characters. Allowed edits: insert, delete, replace.',stable:'—',inpl:'—',b:'O(n·m)',a:'O(n·m)',w:'O(n·m)',sp:'O(n·m)',
 def:'Edit distance is the smallest number of single-character inserts, deletes and replacements needed to turn one text into another.',why:'It drives spell checkers, DNA alignment and search suggestions.',
 pro:['Exact answer','Easy to extend with different costs'],con:['O(n·m) time and memory'],use:'Fuzzy matching, spell correction.',why2:'(n+1)×(m+1) cells, each O(1).'};
A.queens={n:'N-Queens',cat:'Backtracking',k:'dp',f:[['Board size n','6']],hint:'A whole number from 1 to 8. Cyan = safe, red = conflict or backtrack.',stable:'—',inpl:'—',b:'O(n)',a:'O(n!)',w:'O(n!)',sp:'O(n)',
 def:'Place n queens on an n×n board so no two attack each other. Backtracking tries a square, goes deeper, and undoes the choice if it leads to a dead end.',why:'It is the classic example of backtracking: explore, check, and retreat instead of testing every arrangement.',
 pro:['Prunes impossible branches early','Same pattern solves Sudoku and mazes'],con:['Still exponential in the worst case'],use:'Constraint puzzles. It stops at the first solution found.',why2:'Row r has up to n choices, so the search tree can have up to n! paths, but pruning removes most of them.'};
const GROUPS=['Sorting','Searching','Graph','Dynamic programming','Backtracking'];
