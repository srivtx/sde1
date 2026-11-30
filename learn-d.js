// Learn cards added in the coverage audit, blocks 08-16.
window.LEARN = window.LEARN || {};
Object.assign(window.LEARN, {

54: {key:true, unlocks:"Spiral Matrix II (59), Rotate Image, Diagonal Traverse (498), Game of Life (289)",
idea:`Keep four walls: top, bottom, left, right. Walk the top row left to right, then move the top wall down. Walk the right column downward, then move the right wall in. Same for the bottom row and left column.
Stop when the walls cross. The two 'if' checks stop a single remaining row or column from being walked twice.`,
code:`def spiralOrder(matrix):
    result = []
    top = 0
    bottom = len(matrix) - 1
    left = 0
    right = len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):          # top row
            result.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):          # right column
            result.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):  # bottom row
                result.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):  # left column
                result.append(matrix[r][left])
            left += 1
    return result`,
time:"Time O(rows × cols). Space O(1) besides the output.",
quiz:[
 ["Why check 'if top <= bottom' before the bottom row?",["A single middle row would otherwise be added twice","To avoid negatives","To reverse the order"],0,"Try a 3 × 4 matrix and watch the middle row."],
 ["What's the general technique?",["Shrinking boundaries","Binary search","Prefix sums"],0,"Many matrix walks are just four walls moving inward."]]},

48: {key:false, unlocks:"",
idea:`Rotating 90° clockwise = flip across the main diagonal (transpose), then reverse each row. Both steps are easy in place.
Check it on [[1,2],[3,4]]: transpose gives [[1,3],[2,4]], reversing rows gives [[3,1],[4,2]], which is the rotation.`,
code:`def rotate(matrix):
    n = len(matrix)
    for i in range(n):                 # 1. transpose
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:                 # 2. reverse every row
        row.reverse()
    return matrix`,
time:"Time O(n²). Space O(1).",
quiz:[
 ["Why does j start at i + 1?",["Otherwise each pair is swapped twice, undoing the transpose","To skip the first row","It's faster only"],0,"Swapping (i, j) and then (j, i) puts them back."],
 ["How do you rotate counter-clockwise instead?",["Transpose, then reverse each column (or reverse rows first, then transpose)","Reverse twice","It's impossible in place"],0,"Mirror the steps."]]},

73: {key:false, unlocks:"",
idea:`You can't zero cells as you scan, or new zeros would spread. You need to remember which rows and columns to clear.
To do that with O(1) extra memory, use the first row and first column as the notebook. Save separately whether the first row and column themselves had a zero, then clear everything at the end.`,
code:`def setZeroes(matrix):
    rows = len(matrix)
    cols = len(matrix[0])
    first_row_zero = 0 in matrix[0]
    first_col_zero = False
    for r in range(rows):
        if matrix[r][0] == 0:
            first_col_zero = True

    for r in range(1, rows):               # mark in row 0 and column 0
        for c in range(1, cols):
            if matrix[r][c] == 0:
                matrix[r][0] = 0
                matrix[0][c] = 0
    for r in range(1, rows):               # clear using the marks
        for c in range(1, cols):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0

    if first_row_zero:
        for c in range(cols):
            matrix[0][c] = 0
    if first_col_zero:
        for r in range(rows):
            matrix[r][0] = 0
    return matrix`,
time:"Time O(rows × cols). Space O(1).",
quiz:[
 ["Why record first_row_zero before marking?",["Marks will write zeros into row 0 and hide the original state","To save time","Row 0 is never zero"],0,"After marking you can't tell a real zero from a mark."],
 ["Why not zero rows immediately while scanning?",["Fresh zeros would be mistaken for original ones","It's slower","Python forbids it"],0,"One zero would wipe the whole matrix."]]},

304: {key:false, unlocks:"",
idea:`Prefix sums in 2D. pre[r][c] holds the sum of the rectangle from the top-left corner to (r − 1, c − 1). Build it with inclusion-exclusion: cell + above + left − the overlap counted twice.
Then any rectangle's sum is four lookups: big rectangle − the strip above − the strip on the left + the corner removed twice.`,
code:`class NumMatrix:
    def __init__(self, matrix):
        rows = len(matrix)
        cols = len(matrix[0])
        self.pre = []                 # one extra row and column of zeros
        for _ in range(rows + 1):
            self.pre.append([0] * (cols + 1))
        for r in range(rows):
            for c in range(cols):
                self.pre[r + 1][c + 1] = (matrix[r][c]
                                          + self.pre[r][c + 1]
                                          + self.pre[r + 1][c]
                                          - self.pre[r][c])

    def sumRegion(self, r1, c1, r2, c2):
        p = self.pre
        return p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1]`,
time:"Build O(rows × cols). Each query O(1).",
quiz:[
 ["Why add p[r1][c1] back at the end?",["That corner was subtracted twice","It's the answer","To fix rounding"],0,"Inclusion-exclusion."],
 ["Why the extra row and column of zeros?",["So rectangles touching the edge need no special case","To save memory","Python indexing starts at 1"],0,"Same reason as the empty-prefix row in 1D."]]},

133: {key:true, unlocks:"Copy List with Random Pointer (138), Clone Binary Tree With Random Pointer (1485), any 'deep copy' question",
idea:`Walk the graph, and for each original node make one copy. A dictionary original → copy does two jobs: it's the visited set, and it lets you connect copies to copies.
Save the copy in the dictionary BEFORE visiting neighbours; otherwise a cycle would make you copy the same node forever.`,
code:`class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        if neighbors is None:
            neighbors = []
        self.neighbors = neighbors

def cloneGraph(node):
    if node is None:
        return None
    copies = {}                        # original node -> its copy
    def clone(n):
        if n in copies:
            return copies[n]
        copy = Node(n.val)
        copies[n] = copy               # store BEFORE the neighbours (cycles!)
        for nb in n.neighbors:
            copy.neighbors.append(clone(nb))
        return copy
    return clone(node)`,
time:"Time O(V + E). Space O(V).",
quiz:[
 ["Why store the copy before cloning neighbours?",["A neighbour may link back to this node","To keep order","It's faster"],0,"Without it, A → B → A recurses forever."],
 ["What else is the dictionary used for?",["Linking copies to copies, not to originals","Sorting nodes","Counting edges"],0,"copy.neighbors must hold copies."]]},

417: {key:false, unlocks:"",
idea:`Checking every cell 'can water reach both oceans?' repeats a lot of work. Think BACKWARDS: start from each ocean's edge and walk UPHILL (to equal or higher cells). Every cell you reach can drain into that ocean.
Do it once per ocean. The answer is the cells in both sets. Reversing the direction of a search is a powerful trick (also Surrounded Regions, 130).`,
code:`def pacificAtlantic(heights):
    rows = len(heights)
    cols = len(heights[0])

    def flood(starts):
        seen = set(starts)
        stack = list(starts)
        while stack:
            r, c = stack.pop()
            for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                nr = r + dr
                nc = c + dc
                if (0 <= nr < rows and 0 <= nc < cols
                        and (nr, nc) not in seen
                        and heights[nr][nc] >= heights[r][c]):   # uphill
                    seen.add((nr, nc))
                    stack.append((nr, nc))
        return seen

    pacific = []
    atlantic = []
    for r in range(rows):
        pacific.append((r, 0))
        atlantic.append((r, cols - 1))
    for c in range(cols):
        pacific.append((0, c))
        atlantic.append((rows - 1, c))

    result = []
    for r, c in flood(pacific) & flood(atlantic):
        result.append([r, c])
    return result`,
time:"Time O(rows × cols). Space O(rows × cols).",
quiz:[
 ["Why walk UPHILL from the ocean?",["It's the reverse of water flowing downhill to it","Water flows uphill","To find peaks"],0,"If water can flow from X to the ocean, the ocean can 'climb' back to X."],
 ["What does & do on two sets?",["Keeps items in both","Joins them","Subtracts them"],0,"Set intersection."]]},

127: {key:false, unlocks:"",
idea:`There's no graph given, so build one in your head: each word is a node, and two words connect if they differ by one letter. 'Fewest transformations' = shortest path = BFS.
To find neighbours, change each position to each of 26 letters and check the word set. That's faster than comparing against every word.`,
code:`from collections import deque

def ladderLength(beginWord, endWord, wordList):
    words = set(wordList)
    if endWord not in words:
        return 0
    queue = deque([(beginWord, 1)])
    seen = {beginWord}
    letters = "abcdefghijklmnopqrstuvwxyz"
    while queue:
        word, steps = queue.popleft()
        if word == endWord:
            return steps
        for i in range(len(word)):
            for ch in letters:
                nxt = word[:i] + ch + word[i + 1:]    # change one letter
                if nxt in words and nxt not in seen:
                    seen.add(nxt)
                    queue.append((nxt, steps + 1))
    return 0`,
time:"Time O(n × L × 26) for n words of length L. Space O(n).",
quiz:[
 ["Why BFS and not DFS?",["BFS finds the fewest steps first","DFS can't use strings","BFS uses less memory"],0,"Shortest path in an unweighted graph means BFS."],
 ["What makes this an 'implicit graph'?",["Edges are generated on the fly, never stored","There are no nodes","It's a tree"],0,"Many story problems hide a graph like this."]]},

785: {key:false, unlocks:"",
idea:`Bipartite means you can split the nodes into two teams so every edge goes between teams. Try to colour: give a node colour 0, all its neighbours colour 1, their neighbours colour 0, and so on.
If you ever find an edge with the same colour on both ends, it's impossible. Run it from every uncoloured node, because the graph may have separate pieces.`,
code:`from collections import deque

def isBipartite(graph):
    color = {}                            # node -> 0 or 1
    for start in range(len(graph)):
        if start in color:
            continue
        color[start] = 0
        queue = deque([start])
        while queue:
            node = queue.popleft()
            for nb in graph[node]:
                if nb not in color:
                    color[nb] = 1 - color[node]   # opposite team
                    queue.append(nb)
                elif color[nb] == color[node]:
                    return False                  # same team on both ends
    return True`,
time:"Time O(V + E). Space O(V).",
quiz:[
 ["Why loop over every start node?",["The graph can be disconnected","To sort colours","BFS needs it"],0,"Each separate piece must be coloured."],
 ["Which kind of cycle makes a graph NOT bipartite?",["An odd-length cycle","Any cycle","An even-length cycle"],0,"Going around an odd cycle forces two neighbours onto the same team."]]},

269: {key:false, unlocks:"",
idea:`The sorted word list hides the alphabet's order. Compare each pair of neighbouring words: their FIRST different letter gives one rule, 'a comes before b'. Those rules are edges of a graph.
Topological sort (Kahn's algorithm) turns the rules into an order. A cycle means the rules contradict. Also, a word followed by its own prefix ('abc' then 'ab') is impossible.`,
code:`from collections import deque

def alienOrder(words):
    graph = {}
    indegree = {}
    for w in words:
        for ch in w:
            graph[ch] = set()
            indegree[ch] = 0

    for i in range(len(words) - 1):
        a = words[i]
        b = words[i + 1]
        if len(a) > len(b) and a.startswith(b):
            return ""                     # longer word before its prefix
        for j in range(min(len(a), len(b))):
            if a[j] != b[j]:              # first difference = one rule
                if b[j] not in graph[a[j]]:
                    graph[a[j]].add(b[j])
                    indegree[b[j]] += 1
                break

    queue = deque()
    for ch in indegree:
        if indegree[ch] == 0:
            queue.append(ch)
    order = []
    while queue:
        ch = queue.popleft()
        order.append(ch)
        for nxt in graph[ch]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    if len(order) < len(indegree):
        return ""                         # cycle: contradictory rules
    return "".join(order)`,
time:"Time O(total letters). Space O(unique letters + rules).",
quiz:[
 ["Why only the FIRST differing letter?",["Letters after it tell you nothing about order","It's faster","The rest are equal"],0,"'abx' before 'acz' only proves b < c."],
 ["Which earlier problem is the second half?",["Course Schedule II","Two Sum","Coin Change"],0,"It's topological sort on the letter graph."]]},

1631: {key:false, unlocks:"",
idea:`A path's cost here isn't the sum of steps, it's the BIGGEST single step on it. Dijkstra still works: always expand the cell with the smallest cost so far, but combine with max(cost, step) instead of cost + step.
It works because the cost never goes down as a path gets longer, which is the same property Dijkstra needs.`,
code:`import heapq

def minimumEffortPath(heights):
    rows = len(heights)
    cols = len(heights[0])
    done = set()
    heap = [(0, 0, 0)]                 # (effort so far, row, col)
    while heap:
        effort, r, c = heapq.heappop(heap)
        if (r, c) in done:
            continue
        done.add((r, c))
        if r == rows - 1 and c == cols - 1:
            return effort
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr = r + dr
            nc = c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in done:
                step = abs(heights[nr][nc] - heights[r][c])
                heapq.heappush(heap, (max(effort, step), nr, nc))
    return 0`,
time:"Time O(R × C × log(R × C)). Space O(R × C).",
quiz:[
 ["How does the cost combine along a path here?",["max(effort, step)","effort + step","min(effort, step)"],0,"Effort is the worst single climb."],
 ["What's another way to solve it?",["Binary search on the effort, then BFS to check","Sort the cells","DP from the top-left only"],0,"'Can I make it with effort <= x?' is monotone."]]},

684: {key:false, unlocks:"",
idea:`A tree with n nodes has exactly n − 1 edges; one extra edge creates a cycle. Add edges one at a time with union-find.
If an edge joins two nodes that are ALREADY in the same group, it closes a cycle, so it's the redundant one.`,
code:`def findRedundantConnection(edges):
    parent = list(range(len(edges) + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in edges:
        ra = find(a)
        rb = find(b)
        if ra == rb:
            return [a, b]          # already connected: this edge makes a cycle
        parent[ra] = rb
    return []`,
time:"Time about O(n). Space O(n).",
quiz:[
 ["What does ra == rb mean?",["a and b are already connected","a equals b","The edge is new"],0,"Adding it would close a loop."],
 ["Why does this return the LAST cycle edge, as the problem wants?",["Edges are processed in input order","Union-find sorts them","It doesn't"],0,"The first edge that closes a cycle is the latest one in the cycle."]]},

1584: {key:true, unlocks:"Connecting Cities With Minimum Cost (1135), Optimize Water Distribution (1168), Find Critical and Pseudo-Critical Edges (1489)",
idea:`Connect everything with the least total wire, with no wasted loops: that's a Minimum Spanning Tree.
Prim's algorithm grows one tree. Start anywhere; repeatedly add the cheapest edge from the tree to a point outside it. A min-heap gives that cheapest edge. Kruskal's algorithm is the other choice: sort all edges and add each one that union-find says doesn't make a cycle.`,
code:`import heapq

def minCostConnectPoints(points):
    n = len(points)
    in_tree = [False] * n
    heap = [(0, 0)]            # (cost to connect, point index)
    total = 0
    added = 0
    while added < n:
        cost, i = heapq.heappop(heap)
        if in_tree[i]:
            continue
        in_tree[i] = True
        total += cost
        added += 1
        for j in range(n):
            if not in_tree[j]:
                d = (abs(points[i][0] - points[j][0])
                     + abs(points[i][1] - points[j][1]))
                heapq.heappush(heap, (d, j))
    return total`,
time:"Time O(n² log n) here. Space O(n²) for the heap.",
quiz:[
 ["Why is taking the cheapest edge out of the tree always safe?",["Any spanning tree must cross that cut, and the cheapest crossing is never worse","Edges are sorted","It's a heuristic"],0,"This 'cut property' is why Prim and Kruskal are correct."],
 ["How does Kruskal avoid cycles?",["Union-find skips edges inside one group","It uses BFS","It doesn't need to"],0,"Same check as Redundant Connection."]]},

706: {key:false, unlocks:"",
idea:`This is how a dictionary works inside. Keep an array of buckets. A hash function (here key % size) picks the bucket, and each bucket holds a small list of [key, value] pairs, so two keys landing in the same bucket (a collision) both fit.
Interviewers ask this to test whether you know why lookups are O(1) on average and what happens when buckets get long.`,
code:`class MyHashMap:
    def __init__(self):
        self.size = 1000
        self.buckets = []
        for _ in range(self.size):
            self.buckets.append([])     # each bucket: list of [key, value]

    def _bucket(self, key):
        return self.buckets[key % self.size]

    def put(self, key, value):
        bucket = self._bucket(key)
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value         # update existing key
                return
        bucket.append([key, value])

    def get(self, key):
        for pair in self._bucket(key):
            if pair[0] == key:
                return pair[1]
        return -1

    def remove(self, key):
        bucket = self._bucket(key)
        for i in range(len(bucket)):
            if bucket[i][0] == key:
                bucket.pop(i)
                return`,
time:"Average O(1) per operation; worst case O(n) if every key lands in one bucket.",
quiz:[
 ["What is a collision?",["Two keys mapping to the same bucket","Two equal values","A full array"],0,"Chaining stores both in that bucket's list."],
 ["What do real hash maps do when buckets get crowded?",["Resize to more buckets and rehash","Delete old keys","Sort the bucket"],0,"Keeping the load factor low keeps lookups O(1)."]]},

981: {key:false, unlocks:"",
idea:`For each key, values arrive with increasing timestamps, so each key's list is already sorted by time.
get(key, t) wants the latest value at or before t: binary search for the last entry with time <= t. This mixes design (a dictionary of lists) with a boundary binary search.`,
code:`class TimeMap:
    def __init__(self):
        self.data = {}       # key -> list of (timestamp, value), in time order

    def set(self, key, value, timestamp):
        if key not in self.data:
            self.data[key] = []
        self.data[key].append((timestamp, value))

    def get(self, key, timestamp):
        items = self.data.get(key, [])
        lo = 0
        hi = len(items) - 1
        answer = ""
        while lo <= hi:                  # last entry with time <= timestamp
            mid = (lo + hi) // 2
            if items[mid][0] <= timestamp:
                answer = items[mid][1]
                lo = mid + 1
            else:
                hi = mid - 1
        return answer`,
time:"set O(1). get O(log n).",
quiz:[
 ["Why is no sorting needed?",["Timestamps for set are given in increasing order","Python sorts lists","Binary search sorts"],0,"Appending keeps the list sorted for free."],
 ["Why move lo = mid + 1 after a match?",["A later valid entry might exist","To end the loop","It's a typo"],0,"We want the LAST time <= timestamp."]]},

518: {key:false, unlocks:"",
idea:`Count the ways to make an amount, where 1+2 and 2+1 are the SAME way. Loop over coins in the outer loop: you finish using all the 1s before you consider 2s, so every combination is built in one fixed order and counted once.
Swap the loops and you'd count orderings (that's Combination Sum IV, 377).`,
code:`def change(amount, coins):
    ways = [0] * (amount + 1)
    ways[0] = 1                      # one way to make 0: use nothing
    for c in coins:                  # coins outside: combinations, not orders
        for a in range(c, amount + 1):
            ways[a] += ways[a - c]
    return ways[amount]`,
time:"Time O(amount × coins). Space O(amount).",
quiz:[
 ["What changes if you swap the two loops?",["You count orderings: 1+2 and 2+1 become different","Nothing","It breaks"],0,"Loop order decides combinations vs permutations."],
 ["Why is ways[0] = 1?",["There's exactly one way to make 0: take nothing","To avoid zero","It's the coin count"],0,"Every way to make c builds on it."]]},

416: {key:true, unlocks:"Target Sum (494), Last Stone Weight II (1049), Ones and Zeroes (474), any 0/1 knapsack",
idea:`Two equal halves means one subset sums to total / 2. So the question is: can some subset reach that target? That's 0/1 knapsack: each number used at most once.
can[s] = some subset reaches s. For each number, update the sums from HIGH to LOW, so a number added in this round isn't reused in the same round.`,
code:`def canPartition(nums):
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2
    can = [False] * (target + 1)
    can[0] = True                         # the empty subset
    for x in nums:
        for s in range(target, x - 1, -1):   # go DOWN so x is used once
            if can[s - x]:
                can[s] = True
    return can[target]`,
time:"Time O(n × target). Space O(target).",
quiz:[
 ["Why loop s from high to low?",["Going up would let one number be used many times","It's faster","To find the max"],0,"Going up is unbounded knapsack, like Coin Change."],
 ["Why return False immediately when the total is odd?",["Two equal integer halves need an even total","Odd numbers can't be summed","To save time only"],0,"Half of an odd number isn't an integer."]]},

91: {key:false, unlocks:"",
idea:`At each position you have at most two choices: decode one digit (if it's not '0') or decode two digits (if they form 10..26). Ways here = ways using one + ways using two.
That's the Climbing Stairs shape with conditions, so two variables are enough. The '0' cases are where most bugs hide.`,
code:`def numDecodings(s):
    if s[0] == "0":
        return 0
    prev2 = 1        # ways to decode everything before the previous digit
    prev1 = 1        # ways to decode everything up to the previous digit
    for i in range(1, len(s)):
        current = 0
        if s[i] != "0":                  # use one digit
            current += prev1
        two = int(s[i - 1:i + 1])
        if 10 <= two <= 26:              # use two digits
            current += prev2
        prev2 = prev1
        prev1 = current
    return prev1`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why is '06' not a valid two-digit code?",["It must be between 10 and 26","0 means 'skip'","It's 6"],0,"Leading zeros don't map to letters."],
 ["Which problem has the same recurrence without conditions?",["Climbing Stairs","Two Sum","Coin Change II"],0,"ways(i) = ways(i − 1) + ways(i − 2)."]]},

152: {key:false, unlocks:"",
idea:`Kadane for products, with a twist: a negative number flips the biggest product into the smallest and the smallest into the biggest. So track BOTH the highest and lowest product ending here.
At each number, the new high and low come from: the number alone, high × number, or low × number.`,
code:`def maxProduct(nums):
    best = nums[0]
    high = nums[0]       # largest product ending here
    low = nums[0]        # smallest product ending here
    for x in nums[1:]:
        options = (x, high * x, low * x)
        high = max(options)
        low = min(options)
        best = max(best, high)
    return best`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why keep the smallest product?",["A negative number can turn it into the largest","To handle zeros only","It's the answer"],0,"-6 × -2 = 12."],
 ["Why compute both from the same 'options' tuple?",["Updating high first would corrupt low's calculation","Tuples are faster","Python requires it"],0,"Both must use the old high and low."]]},

300: {key:true, unlocks:"Russian Doll Envelopes (354), Number of LIS (673), Longest String Chain (1048), Largest Divisible Subset (368)",
idea:`dp[i] = the longest increasing subsequence that ENDS at i. Look at every earlier j with a smaller value and extend the best one: dp[i] = 1 + max(dp[j]). That's O(n²) and is what you derive first.
Follow-up for O(n log n): keep 'tails', where tails[k] is the smallest possible ending value of an increasing run of length k + 1. For each number, binary search where it fits and replace that tail. Smaller tails leave more room to grow.`,
code:`import bisect

def lengthOfLIS(nums):              # O(n^2): derive this first
    n = len(nums)
    dp = [1] * n                    # dp[i]: LIS ending at index i
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)

def lengthOfLIS_fast(nums):         # O(n log n) follow-up
    tails = []
    for x in nums:
        i = bisect.bisect_left(tails, x)   # first tail >= x
        if i == len(tails):
            tails.append(x)                # x extends the longest run
        else:
            tails[i] = x                   # x is a smaller tail for length i+1
    return len(tails)`,
time:"Simple: O(n²). With tails: O(n log n). Space O(n).",
quiz:[
 ["Is 'tails' itself a valid subsequence?",["No, only its length is meaningful","Yes, always","Only when sorted"],0,"Replacing tails can mix values from different runs."],
 ["Why is the answer max(dp) and not dp[n − 1]?",["The longest run can end anywhere","dp[n − 1] is always smaller","To include zero"],0,"dp[i] only describes runs that end at i."]]},

62: {key:true, unlocks:"Unique Paths II (63), Minimum Path Sum (64), Dungeon Game (174), Longest Increasing Path in a Matrix",
idea:`You can only arrive at a cell from above or from the left. So ways(cell) = ways(above) + ways(left). The top row and left column have exactly 1 way each.
Fill row by row. You only ever need the previous row, so one list updated in place is enough.`,
code:`def uniquePaths(m, n):
    row = [1] * n                     # top row: one way to each cell
    for _ in range(1, m):
        for c in range(1, n):
            row[c] = row[c] + row[c - 1]   # from above + from the left
    return row[n - 1]`,
time:"Time O(m × n). Space O(n).",
quiz:[
 ["Before the update, what does row[c] hold?",["The value from the row above","The value from the left","Zero"],0,"row[c − 1] was already updated, so it's the left value."],
 ["What's the pure maths answer?",["C(m + n − 2, m − 1)","m × n","2^(m+n)"],0,"Choose which of the m + n − 2 moves go down."]]},

329: {key:false, unlocks:"",
idea:`Moving to strictly bigger cells can never loop back, so the grid is secretly a DAG (directed graph with no cycles). That means 'longest path from this cell' can be memoised.
longest(cell) = 1 + the best longest(neighbour) over bigger neighbours. Each cell is solved once. This memoised DFS on a grid is a pattern on its own.`,
code:`def longestIncreasingPath(matrix):
    rows = len(matrix)
    cols = len(matrix[0])
    memo = {}

    def longest(r, c):              # longest increasing path starting at (r, c)
        if (r, c) in memo:
            return memo[(r, c)]
        best = 1
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr = r + dr
            nc = c + dc
            if (0 <= nr < rows and 0 <= nc < cols
                    and matrix[nr][nc] > matrix[r][c]):
                best = max(best, 1 + longest(nr, nc))
        memo[(r, c)] = best
        return best

    answer = 0
    for r in range(rows):
        for c in range(cols):
            answer = max(answer, longest(r, c))
    return answer`,
time:"Time O(rows × cols). Space O(rows × cols).",
quiz:[
 ["Why don't we need a visited set?",["Strictly increasing moves can't return to a cell","The memo handles cycles","Grids have no cycles"],0,"No cycles means the memo is always safe."],
 ["Why is longest path usually hard, but easy here?",["This graph has no cycles (it's a DAG)","The grid is small","BFS is used"],0,"Longest path is only easy on DAGs."]]},

5: {key:false, unlocks:"",
idea:`Every palindrome mirrors around a centre. There are 2n − 1 centres: each letter (odd length) and each gap between letters (even length).
From each centre, expand outward while both ends match. Keep the longest. It's O(n²) with O(1) memory, simpler than a DP table.`,
code:`def longestPalindrome(s):
    best = ""
    for center in range(len(s)):
        for left, right in [(center, center), (center, center + 1)]:  # odd, even
            while left >= 0 and right < len(s) and s[left] == s[right]:
                left -= 1
                right += 1
            if right - left - 1 > len(best):
                best = s[left + 1:right]
    return best`,
time:"Time O(n²). Space O(1).",
quiz:[
 ["Why two starting pairs per centre?",["Palindromes can have odd or even length","To double-check","For uppercase letters"],0,"'aba' centres on a letter; 'abba' on a gap."],
 ["After the loop stops, why is the palindrome s[left + 1:right]?",["left and right have moved one step past the matching ends","It's off by one","To skip the centre"],0,"The loop exits after a mismatch or the edge."]]},

337: {key:false, unlocks:"",
idea:`House Robber on a tree: you can't rob a parent and its child. Each node returns TWO answers to its parent: the best if I'm robbed, and the best if I'm skipped.
Rob me = my value + both children skipped. Skip me = for each child, the better of its two answers. This 'return a pair of states' is how most tree DPs work.`,
code:`def rob(root):
    def dfs(node):
        # returns (best if node is robbed, best if node is skipped)
        if node is None:
            return (0, 0)
        left_rob, left_skip = dfs(node.left)
        right_rob, right_skip = dfs(node.right)
        rob_here = node.val + left_skip + right_skip
        skip_here = max(left_rob, left_skip) + max(right_rob, right_skip)
        return (rob_here, skip_here)
    return max(dfs(root))`,
time:"Time O(n). Space O(height).",
quiz:[
 ["If we skip a node, must we rob its children?",["No, each child picks its own better option","Yes, always","Only leaves"],0,"Skipping only removes a restriction."],
 ["Which later problem uses three states instead of two?",["Binary Tree Cameras","Two Sum","Merge Intervals"],0,"Same idea, more states."]]},

90: {key:false, unlocks:"",
idea:`Subsets, but the input has duplicates, so [1,2] could appear twice. Sort first so equal values sit together.
At each level of the recursion, use a value only once: if nums[i] equals nums[i − 1] and i isn't the first choice at this level, skip it. This 'skip equal siblings' rule removes duplicates in every backtracking problem.`,
code:`def subsetsWithDup(nums):
    nums.sort()
    result = []
    current = []
    def build(start):
        result.append(current[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue            # same value already tried at this level
            current.append(nums[i])
            build(i + 1)
            current.pop()
    build(0)
    return result`,
time:"Time O(n × 2ⁿ). Space O(n).",
quiz:[
 ["Why 'i > start' and not 'i > 0'?",["The first choice at each level must always be allowed","To skip index 0","It's the same"],0,"[2,2] needs the second 2 when it's chosen at a deeper level."],
 ["Why sort first?",["Duplicates must be next to each other to detect them","Subsets must be sorted","For speed only"],0,"The skip compares with the previous element."]]},

39: {key:false, unlocks:"",
idea:`Build combinations that add up to the target, where each number can be reused. Recurse with 'start' so you never go back to earlier numbers (that keeps [2,3] and [3,2] from both appearing), and pass i (not i + 1) to allow reuse.
Pruning: sort first; once a number is bigger than what's left, every later number is too, so stop the loop.`,
code:`def combinationSum(candidates, target):
    candidates.sort()
    result = []
    current = []
    def build(start, remaining):
        if remaining == 0:
            result.append(current[:])
            return
        for i in range(start, len(candidates)):
            c = candidates[i]
            if c > remaining:
                break                 # sorted: the rest are too big too
            current.append(c)
            build(i, remaining - c)   # i, not i + 1: c can be reused
            current.pop()
    build(0, target)
    return result`,
time:"Exponential in the worst case; pruning cuts most branches.",
quiz:[
 ["Why pass i instead of i + 1?",["Each number may be used again","To skip duplicates","It's faster"],0,"Combination Sum II (40) passes i + 1 because each number is used once."],
 ["Why 'break' instead of 'continue'?",["The list is sorted, so every later number is bigger","To save memory","Both are the same"],0,"That's the pruning."]]},

79: {key:false, unlocks:"",
idea:`DFS from every cell that matches the first letter. At each step, the next letter must be in one of the four neighbours, and you can't reuse a cell on the same path.
Mark the cell as used before going deeper and restore it afterwards. Undoing the mark is what lets a different path use that cell later.`,
code:`def exist(board, word):
    rows = len(board)
    cols = len(board[0])

    def dfs(r, c, i):
        if i == len(word):
            return True
        if (r < 0 or c < 0 or r >= rows or c >= cols
                or board[r][c] != word[i]):
            return False
        saved = board[r][c]
        board[r][c] = "#"                 # used on this path
        found = (dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1)
                 or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1))
        board[r][c] = saved               # undo
        return found

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False`,
time:"Time O(cells × 3^L) for a word of length L. Space O(L).",
quiz:[
 ["Why restore board[r][c] after the search?",["Other paths may need that cell","To print the board","Python requires it"],0,"The mark only means 'used on THIS path'."],
 ["How is this different from Number of Islands' marking?",["Islands marks are permanent; here they're undone","They're the same","Islands uses BFS only"],0,"Flood fill visits once; backtracking explores many paths."]]},

51: {key:false, unlocks:"",
idea:`Place one queen per row, so rows never clash. For each row, try every column, and skip any square already attacked.
Fast attack checks: columns in a set, and diagonals by a trick. On one diagonal, row − col is constant; on the other, row + col is constant. Three sets make each check O(1). Undo all three when backtracking.`,
code:`def solveNQueens(n):
    result = []
    queens = []            # queens[row] = column of the queen in that row
    cols = set()
    diag1 = set()          # row - col
    diag2 = set()          # row + col

    def place(row):
        if row == n:
            board = []
            for c in queens:
                board.append("." * c + "Q" + "." * (n - c - 1))
            result.append(board)
            return
        for c in range(n):
            if c in cols or row - c in diag1 or row + c in diag2:
                continue                  # attacked: prune
            queens.append(c)
            cols.add(c)
            diag1.add(row - c)
            diag2.add(row + c)
            place(row + 1)
            queens.pop()                  # undo
            cols.remove(c)
            diag1.remove(row - c)
            diag2.remove(row + c)

    place(0)
    return result`,
time:"Roughly O(n!) with pruning. Space O(n).",
quiz:[
 ["What's constant along a '\\' diagonal?",["row − col","row + col","row × col"],0,"Moving down-right adds 1 to both."],
 ["Why one queen per row?",["Two queens in one row would attack each other","To save memory","It's a rule we chose randomly"],0,"It removes a whole dimension of the search."]]},

212: {key:false, unlocks:"",
idea:`Running Word Search once per word repeats the same grid walks. Instead, put all words in a trie and do ONE DFS from each cell, walking the trie and the grid together.
If the current path isn't a prefix of any word, the trie has no child for that letter, so stop immediately. Remove a found word's end marker so it's reported once.`,
code:`def findWords(board, words):
    root = {}
    for w in words:                      # build the trie
        node = root
        for ch in w:
            if ch not in node:
                node[ch] = {}
            node = node[ch]
        node["$"] = w                    # end of a word

    rows = len(board)
    cols = len(board[0])
    found = []

    def dfs(r, c, node):
        ch = board[r][c]
        if ch not in node:
            return                       # no word continues this way
        nxt = node[ch]
        if "$" in nxt:
            found.append(nxt["$"])
            del nxt["$"]                 # report each word once
        board[r][c] = "#"
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr = r + dr
            nc = c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != "#":
                dfs(nr, nc, nxt)
        board[r][c] = ch

    for r in range(rows):
        for c in range(cols):
            dfs(r, c, root)
    return found`,
time:"Time O(cells × 4 × 3^(L−1)) in the worst case. Space O(total letters in words).",
quiz:[
 ["What does the trie add over plain Word Search?",["It searches all words at once and stops on dead prefixes","It sorts the words","It makes the grid smaller"],0,"One walk serves every word."],
 ["Why delete '$' after finding a word?",["So the same word isn't added twice","To save memory only","It's required by tries"],0,"The word may appear along several paths."]]},

136: {key:true, unlocks:"Missing Number (268), Single Number III, Find the Difference (389), any 'pairs cancel' question",
idea:`XOR has two magic rules: a ^ a = 0 and a ^ 0 = a. It's also order-independent. XOR every number together and every pair cancels to 0, leaving only the single number.
No dictionary, O(1) memory. Whenever things 'cancel in pairs', think XOR.`,
code:`def singleNumber(nums):
    result = 0
    for x in nums:
        result ^= x        # pairs cancel: a ^ a = 0
    return result`,
time:"Time O(n). Space O(1).",
quiz:[
 ["What is 5 ^ 5 ^ 3?",["3","5","13"],0,"5 ^ 5 is 0, and 0 ^ 3 is 3."],
 ["Why does order not matter?",["XOR is commutative and associative","The list is sorted","Python sorts it"],0,"Pairs can cancel even when they're far apart."]]},

191: {key:false, unlocks:"",
idea:`n & (n − 1) removes the lowest 1-bit of n. Why: subtracting 1 flips that lowest 1 to 0 and turns the zeros below it into 1s; AND-ing with n clears all of those.
So count how many times you can do it before n becomes 0. It loops once per 1-bit, not once per bit.`,
code:`def hammingWeight(n):
    count = 0
    while n:
        n &= n - 1         # remove the lowest 1-bit
        count += 1
    return count`,
time:"Time O(number of 1-bits). Space O(1).",
quiz:[
 ["What is 12 & 11? (12 = 1100, 11 = 1011)",["8 (1000)","12","0"],0,"The lowest 1-bit of 12 is gone."],
 ["How do you test if n is a power of two?",["n > 0 and n & (n − 1) == 0","n % 2 == 0","n & 1 == 1"],0,"Powers of two have exactly one 1-bit."]]},

338: {key:false, unlocks:"",
idea:`Shifting i right by one (i >> 1, which is i // 2) drops its last bit. So the bits of i = the bits of i // 2, plus 1 if i is odd.
Since i // 2 is smaller and already computed, this is a one-line DP over bits.`,
code:`def countBits(n):
    ans = [0] * (n + 1)
    for i in range(1, n + 1):
        ans[i] = ans[i >> 1] + (i & 1)   # bits of i//2, plus the last bit
    return ans`,
time:"Time O(n). Space O(n).",
quiz:[
 ["What does i & 1 give?",["1 if i is odd, else 0","i // 2","The highest bit"],0,"The last bit decides odd or even."],
 ["Why is this DP?",["Each answer reuses a smaller, already-computed answer","It uses a table only","It's recursion"],0,"ans[i] depends on ans[i // 2]."]]},

204: {key:false, unlocks:"",
idea:`Testing each number for primality is slow. The Sieve of Eratosthenes flips it: assume everything is prime, then for each prime p, cross out its multiples.
Start crossing at p × p, because smaller multiples were already crossed by smaller primes. You only need p up to √n.`,
code:`def countPrimes(n):
    if n < 3:
        return 0
    is_prime = [True] * n
    is_prime[0] = False
    is_prime[1] = False
    i = 2
    while i * i < n:
        if is_prime[i]:
            for multiple in range(i * i, n, i):   # cross out multiples
                is_prime[multiple] = False
        i += 1
    return sum(is_prime)`,
time:"Time O(n log log n). Space O(n).",
quiz:[
 ["Why start crossing at i × i?",["Smaller multiples were crossed by smaller primes","i × 2 is prime","To save memory"],0,"3 × 2 was already removed when i was 2."],
 ["Why stop when i × i >= n?",["Any composite below n has a factor at most √n","Primes end there","To avoid overflow"],0,"Everything left uncrossed is prime."]]},

50: {key:false, unlocks:"",
idea:`Multiplying x by itself n times is O(n). Instead, square: x, x², x⁴, x⁸ … and multiply in the ones that match the 1-bits of n. For example x¹³ = x⁸ · x⁴ · x¹, because 13 = 1101 in binary.
That's O(log n). Negative n means 1 / x to the power −n. Fast power appears in modular arithmetic questions too.`,
code:`def myPow(x, n):
    if n < 0:
        x = 1 / x
        n = -n
    result = 1
    while n > 0:
        if n % 2 == 1:        # this bit of n is 1: include the current power
            result *= x
        x *= x                # x, x^2, x^4, x^8, ...
        n //= 2
    return result`,
time:"Time O(log n). Space O(1).",
quiz:[
 ["How many multiplications for n = 1,000,000?",["About 40","About 1,000,000","About 1,000"],0,"About 2 per bit, and n has 20 bits."],
 ["Which powers make x¹³?",["x⁸ · x⁴ · x¹","x¹² · x¹","x⁶ · x⁶ · x¹"],0,"13 = 8 + 4 + 1."]]}
});
