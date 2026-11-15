// Learn cards, blocks 07-12.
window.LEARN = window.LEARN || {};
Object.assign(window.LEARN, {

200: {key:true, unlocks:"Max Area of Island (695), Flood Fill (733), Surrounded Regions (130), Rotting Oranges, any 'count groups in a grid'",
idea:`A grid is a graph: each land cell is a node, and it connects to its 4 neighbours.
Scan every cell. When you find land you haven't visited, that's a new island: count it, then "sink" the whole island with DFS so it's never counted again.`,
code:`def numIslands(grid):
    rows = len(grid)
    cols = len(grid[0])
    count = 0

    def sink(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols:
            return
        if grid[r][c] != "1":
            return
        grid[r][c] = "0"          # mark as visited
        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)

    return count`,
time:"Time O(rows × cols). Space O(rows × cols) worst case for recursion.",
quiz:[
 ["Why do we turn visited land into '0'?",["So the same island isn't counted twice","To count water","To end the loop"],0,"Marking visited is the key step in every graph traversal."],
 ["On a huge grid, what could break with recursion?",["Python's recursion limit","The dictionary","Sorting"],0,"Deep recursion can overflow. Switch to BFS with a queue to be safe, and say so in the interview."]]},

994: {key:false, unlocks:"",
idea:`All rotten oranges spread at the same time, so start BFS from ALL of them at once (multi-source BFS).
Each BFS round is one minute. Count fresh oranges up front; if any remain at the end, return −1.`,
code:`from collections import deque

def orangesRotting(grid):
    rows = len(grid)
    cols = len(grid[0])
    queue = deque()
    fresh = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    directions = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    while queue and fresh > 0:
        for _ in range(len(queue)):       # one minute
            r, c = queue.popleft()
            for dr, dc in directions:
                nr = r + dr
                nc = c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1

    if fresh == 0:
        return minutes
    return -1`,
time:"Time O(rows × cols). Space O(rows × cols).",
quiz:[
 ["Why put ALL rotten oranges in the queue at the start?",["They all spread at the same time","It's faster to code","To find the first one"],0,"Starting from one at a time would give the wrong minute count."],
 ["Why BFS and not DFS here?",["BFS moves in time-steps (levels)","DFS can't use a grid","BFS uses less memory"],0,"Anything about minimum steps or 'spreading over time' points to BFS."]]},

207: {key:true, unlocks:"Course Schedule II, Alien Dictionary (269), Parallel Courses (1136), Amazon's 'service shutdown order' problems",
idea:`Courses and prerequisites form a directed graph. You can take a course once all its prerequisites are done, i.e. it has no incoming arrows left (indegree 0).
Kahn's algorithm: start with every indegree-0 course. Taking one removes its arrows; any course that drops to indegree 0 joins the queue.
If you can't take all courses, there's a cycle.`,
code:`from collections import deque

def canFinish(numCourses, prerequisites):
    graph = []
    for _ in range(numCourses):
        graph.append([])
    indegree = [0] * numCourses

    for course, pre in prerequisites:
        graph[pre].append(course)     # pre -> course
        indegree[course] += 1

    queue = deque()
    for c in range(numCourses):
        if indegree[c] == 0:
            queue.append(c)

    taken = 0
    while queue:
        c = queue.popleft()
        taken += 1
        for nxt in graph[c]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)

    return taken == numCourses`,
time:"Time O(V + E). Space O(V + E).",
quiz:[
 ["What does indegree mean here?",["How many prerequisites a course still waits on","How many courses it unlocks","Its position in the list"],0,"Incoming arrows = unfinished requirements."],
 ["How does this detect a cycle?",["Courses in a cycle never reach indegree 0, so taken < numCourses","It throws an error","It finds a repeated course in the queue"],0,"In a cycle each course waits on another, so none can start."]]},

210: {key:false, unlocks:"",
idea:`Exactly Course Schedule, but write down each course as you take it. That list is a valid order. If it doesn't contain every course, there's a cycle, so return an empty list.`,
code:`from collections import deque

def findOrder(numCourses, prerequisites):
    graph = []
    for _ in range(numCourses):
        graph.append([])
    indegree = [0] * numCourses
    for course, pre in prerequisites:
        graph[pre].append(course)
        indegree[course] += 1

    queue = deque()
    for c in range(numCourses):
        if indegree[c] == 0:
            queue.append(c)

    order = []
    while queue:
        c = queue.popleft()
        order.append(c)
        for nxt in graph[c]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)

    if len(order) == numCourses:
        return order
    return []`,
time:"Time O(V + E). Space O(V + E).",
quiz:[
 ["Can there be more than one correct order?",["Yes, any valid topological order is accepted","No, it's unique","Only if there are no prerequisites"],0,"Courses that are ready at the same time can come in any order."],
 ["What changes from Course Schedule I?",["We record the order instead of only counting","We use DFS","We sort the courses"],0,"Same algorithm, one extra list."]]},

743: {key:true, unlocks:"Cheapest Flights (variant), Path With Minimum Effort (1631), Max Probability Path (1514)",
idea:`Dijkstra: shortest paths when edges have non-negative weights. Always expand the node with the smallest known distance; that distance is now final.
A min-heap hands you that node. When you pop a node the first time, record its distance and push its neighbours with distance + edge weight.`,
code:`import heapq

def networkDelayTime(times, n, k):
    graph = {}
    for i in range(1, n + 1):
        graph[i] = []
    for u, v, w in times:
        graph[u].append((v, w))

    dist = {}             # node -> final shortest time
    heap = [(0, k)]       # (time so far, node)
    while heap:
        d, node = heapq.heappop(heap)
        if node in dist:
            continue      # already finalized with a smaller time
        dist[node] = d
        for nxt, w in graph[node]:
            if nxt not in dist:
                heapq.heappush(heap, (d + w, nxt))

    if len(dist) < n:
        return -1
    return max(dist.values())`,
time:"Time O(E log V). Space O(V + E).",
quiz:[
 ["Why is a node's distance final the first time it's popped?",["No shorter path can appear later with non-negative weights","The heap is sorted by node number","It's popped only once"],0,"Every other path would start from something at least as far."],
 ["What breaks Dijkstra?",["Negative edge weights","Cycles","Unconnected nodes"],0,"Google asked this exact follow-up in Sep 2026. With negatives, use Bellman-Ford."]]},

787: {key:false, unlocks:"",
idea:`The limit on stops changes things: the cheapest path might have too many stops. Bellman-Ford handles this naturally: round 1 finds the best costs using 1 flight, round 2 using up to 2 flights, and so on.
Do k + 1 rounds. Copy the cost list each round so one round can't chain several flights.`,
code:`def findCheapestPrice(n, flights, src, dst, k):
    INF = float("inf")
    cost = [INF] * n
    cost[src] = 0

    for _ in range(k + 1):              # k stops = k + 1 flights
        new_cost = cost[:]              # copy!
        for u, v, price in flights:
            if cost[u] != INF and cost[u] + price < new_cost[v]:
                new_cost[v] = cost[u] + price
        cost = new_cost

    if cost[dst] == INF:
        return -1
    return cost[dst]`,
time:"Time O(k × E). Space O(n).",
quiz:[
 ["Why copy cost into new_cost each round?",["So each round adds at most one flight","To save memory","Python needs it"],0,"Reading from the old list stops a single round from chaining several flights."],
 ["Why k + 1 rounds?",["k stops means k + 1 flights","Off-by-one safety","Because src counts as a stop"],0,"Each round adds one flight."]]},

547: {key:true, unlocks:"Accounts Merge, Redundant Connection (684), Earliest Moment Everyone Becomes Friends (1101), Equality Equations (990)",
idea:`Union-find keeps groups. Every item points to a parent; following parents leads to the group's leader (root).
"Are a and b in the same group?" → compare their roots. "Join them" → point one root at the other. Each successful join reduces the group count by one.`,
code:`def findCircleNum(isConnected):
    n = len(isConnected)
    parent = list(range(n))   # everyone starts as their own leader

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]   # shortcut (path compression)
            x = parent[x]
        return x

    groups = n
    for i in range(n):
        for j in range(i + 1, n):
            if isConnected[i][j] == 1:
                root_i = find(i)
                root_j = find(j)
                if root_i != root_j:
                    parent[root_i] = root_j
                    groups -= 1

    return groups`,
time:"Time about O(n²) for reading the matrix. Space O(n).",
quiz:[
 ["What does find(x) return?",["The leader (root) of x's group","x's direct parent","The group size"],0,"Two items are in one group exactly when their roots match."],
 ["Why only subtract 1 when roots differ?",["Joining two already-joined items doesn't create a new merge","To avoid negatives","It's a bug"],0,"Same root means they were already connected."]]},

721: {key:false, unlocks:"",
idea:`Each email is an item. All emails in one account belong together, so union them. After that, each root is one real person.
Group emails by their root, sort them, and put the owner's name in front.`,
code:`def accountsMerge(accounts):
    parent = {}
    owner = {}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        parent[find(a)] = find(b)

    for acc in accounts:
        name = acc[0]
        for email in acc[1:]:
            if email not in parent:
                parent[email] = email
            owner[email] = name
            union(acc[1], email)       # join with the first email

    groups = {}
    for email in parent:
        root = find(email)
        if root not in groups:
            groups[root] = []
        groups[root].append(email)

    result = []
    for root in groups:
        result.append([owner[root]] + sorted(groups[root]))
    return result`,
time:"Time O(N log N) for sorting N emails. Space O(N).",
quiz:[
 ["Why can't we merge by name?",["Two different people can share a name","Names are not strings","Names are too long"],0,"Only a shared email proves two accounts are the same person."],
 ["What could replace union-find here?",["DFS over an email graph","Binary search","A heap"],0,"Connected components can be found with DFS too; union-find is just tidier."]]},

146: {key:true, unlocks:"LFU Cache, Design Hit Counter, any 'design a class with O(1) ops', the Microsoft cache LLD",
idea:`We need two things in O(1): find a key (dictionary) and know which key was used least recently (an ordering).
A doubly linked list keeps the order: most recent at the front, least recent at the back. Moving or removing a node is O(1) when you have it, and the dictionary gives you the node directly.
Dummy head and tail nodes remove all the "empty list" edge cases.`,
code:`class Node:
    def __init__(self, key, val):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.map = {}                       # key -> Node
        self.head = Node(0, 0)              # dummy, most recent side
        self.tail = Node(0, 0)              # dummy, least recent side
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_front(self, node):
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)
        self._add_front(node)               # now most recent
        return node.val

    def put(self, key, value):
        if key in self.map:
            self._remove(self.map[key])
        node = Node(key, value)
        self.map[key] = node
        self._add_front(node)
        if len(self.map) > self.capacity:
            lru = self.tail.prev            # least recently used
            self._remove(lru)
            del self.map[lru.key]`,
time:"get and put are O(1). Space O(capacity).",
quiz:[
 ["Why does each node store its key?",["When evicting the tail we must delete its key from the dictionary","For sorting","To print the cache"],0,"We find the LRU node from the list, then need its key to remove it from the map."],
 ["Why a DOUBLY linked list?",["Removing a node in O(1) needs its previous node","It uses less memory","Single lists can't hold numbers"],0,"With only next pointers, removal needs a search for the previous node."]]},

460: {key:false, unlocks:"",
idea:`Evict the key used the FEWEST times; if tied, the oldest of those. Group keys into buckets by frequency, each bucket keeping insertion order (an OrderedDict).
Track the smallest frequency. On every use, move the key from bucket f to bucket f + 1.`,
code:`from collections import OrderedDict

class LFUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.values = {}      # key -> value
        self.freq = {}        # key -> how many uses
        self.buckets = {}     # freq -> OrderedDict of keys (oldest first)
        self.min_freq = 0

    def _touch(self, key):
        f = self.freq[key]
        del self.buckets[f][key]
        if not self.buckets[f]:
            del self.buckets[f]
            if self.min_freq == f:
                self.min_freq = f + 1
        self.freq[key] = f + 1
        if f + 1 not in self.buckets:
            self.buckets[f + 1] = OrderedDict()
        self.buckets[f + 1][key] = True

    def get(self, key):
        if key not in self.values:
            return -1
        self._touch(key)
        return self.values[key]

    def put(self, key, value):
        if self.capacity == 0:
            return
        if key in self.values:
            self.values[key] = value
            self._touch(key)
            return
        if len(self.values) >= self.capacity:
            old_key, _ = self.buckets[self.min_freq].popitem(last=False)
            if not self.buckets[self.min_freq]:
                del self.buckets[self.min_freq]
            del self.values[old_key]
            del self.freq[old_key]
        self.values[key] = value
        self.freq[key] = 1
        if 1 not in self.buckets:
            self.buckets[1] = OrderedDict()
        self.buckets[1][key] = True
        self.min_freq = 1`,
time:"get and put are O(1). Space O(capacity).",
quiz:[
 ["Why does min_freq reset to 1 on a new insert?",["A new key has been used once, which is the smallest possible","It's a bug","To clear old buckets"],0,"No key can have a frequency below 1."],
 ["What does popitem(last=False) remove?",["The oldest key in that bucket","The newest key","A random key"],0,"OrderedDict remembers insertion order, giving the tie-break for free."]]},

359: {key:false, unlocks:"",
idea:`Each message may print at most once every 10 seconds. Remember the last time each message printed.
If it printed less than 10 seconds ago, refuse; otherwise print and update the time.`,
code:`class Logger:
    def __init__(self):
        self.last = {}   # message -> last time it was printed

    def shouldPrintMessage(self, timestamp, message):
        if message in self.last and timestamp - self.last[message] < 10:
            return False
        self.last[message] = timestamp
        return True`,
time:"O(1) per call. Space grows with distinct messages.",
quiz:[
 ["The dictionary grows forever. How would you fix that?",["Periodically remove entries older than 10 seconds","Use a list instead","Print less"],0,"A common follow-up: clean up old keys, e.g. with a queue of (time, message)."],
 ["How is this related to a rate limiter?",["It's a rate limiter with a limit of 1 per 10 seconds per key","It isn't","It's a cache"],0,"Amazon, Atlassian and Microsoft all ask rate limiters in 2026."]]},

362: {key:false, unlocks:"",
idea:`Count hits in the last 300 seconds. Store hit times in a queue (oldest at the front).
When asked, drop everything 300 or more seconds old from the front, then the queue length is the answer. This is a sliding-window rate limiter.`,
code:`from collections import deque

class HitCounter:
    def __init__(self):
        self.hits = deque()

    def hit(self, timestamp):
        self.hits.append(timestamp)

    def getHits(self, timestamp):
        while self.hits and self.hits[0] <= timestamp - 300:
            self.hits.popleft()
        return len(self.hits)`,
time:"Amortized O(1). Space O(hits in the window).",
quiz:[
 ["Why can we remove from the front only?",["Timestamps arrive in increasing order","Deques only allow it","To save memory"],0,"The oldest hits are always at the front."],
 ["Follow-up: millions of hits per second. Better design?",["Keep 300 buckets of (time, count)","Use a bigger deque","Sort the timestamps"],0,"Fixed buckets use constant memory no matter how many hits arrive."]]},

380: {key:false, unlocks:"",
idea:`A list gives random choice in O(1); a dictionary gives lookup in O(1). Use both: the list holds values, the dictionary maps value → position.
To delete in O(1), move the LAST list item into the hole, update its position, and pop the end.`,
code:`import random

class RandomizedSet:
    def __init__(self):
        self.items = []
        self.index = {}   # value -> position in items

    def insert(self, val):
        if val in self.index:
            return False
        self.index[val] = len(self.items)
        self.items.append(val)
        return True

    def remove(self, val):
        if val not in self.index:
            return False
        i = self.index[val]
        last = self.items[-1]
        self.items[i] = last        # move last into the hole
        self.index[last] = i
        self.items.pop()
        del self.index[val]
        return True

    def getRandom(self):
        return random.choice(self.items)`,
time:"All operations O(1) on average.",
quiz:[
 ["Why swap with the last item before popping?",["Removing from the middle of a list is O(n)","To shuffle the list","It keeps the list sorted"],0,"pop() at the end is O(1); deleting from the middle shifts everything."],
 ["Why not just use a set?",["A set can't pick a random item in O(1)","Sets can't hold numbers","Sets are slower to insert"],0,"random.choice needs indexing, which sets don't have."]]},

198: {key:true, unlocks:"House Robber II, Climbing Stairs (70), Min Cost Climbing Stairs (746), Delete and Earn (740)",
idea:`At each house you choose: skip it (keep the best so far) or rob it (its money + the best from two houses back).
best(i) = max(best(i−1), best(i−2) + money[i]). Interviewers want you to walk the full path: plain recursion → recursion with memo → a table → just two variables, and explain why only the last two values matter.`,
code:`# Step 1: recursion with memo (top-down)
def rob_memo(nums):
    memo = {}
    def best(i):                  # best money from houses 0..i
        if i < 0:
            return 0
        if i in memo:
            return memo[i]
        memo[i] = max(best(i - 1), best(i - 2) + nums[i])
        return memo[i]
    return best(len(nums) - 1)

# Step 2: only the last two answers are needed -> O(1) space
def rob(nums):
    prev2 = 0   # best up to house i-2
    prev1 = 0   # best up to house i-1
    for money in nums:
        current = max(prev1, prev2 + money)
        prev2 = prev1
        prev1 = current
    return prev1`,
time:"Time O(n). Space O(1) for the final version.",
quiz:[
 ["Why can we drop the table and keep two variables?",["best(i) only uses best(i−1) and best(i−2)","Tables are not allowed","The array is small"],0,"This is the 'space optimization' follow-up Amazon asked in 2026."],
 ["What are the two choices at each house?",["Rob it (plus best two back) or skip it (best one back)","Rob or rob twice","Left or right"],0,"Every DP starts by naming the choices at one step."]]},

213: {key:false, unlocks:"",
idea:`Houses are in a circle, so the first and last are neighbours. You can never rob both.
So solve two straight-line problems: houses 0..n−2 (skip the last) and 1..n−1 (skip the first). Take the better one.`,
code:`def rob_line(nums):
    prev2 = 0
    prev1 = 0
    for money in nums:
        current = max(prev1, prev2 + money)
        prev2 = prev1
        prev1 = current
    return prev1

def rob(nums):
    if len(nums) == 1:
        return nums[0]
    return max(rob_line(nums[:-1]), rob_line(nums[1:]))`,
time:"Time O(n). Space O(n) for the slices (O(1) with indexes).",
quiz:[
 ["Why the special case for one house?",["Both slices would be empty and miss it","Python errors on one item","It's the maximum anyway"],0,"nums[:-1] and nums[1:] are both empty when n = 1."],
 ["What general trick does this show?",["Break a circle into straight-line cases","Sort before DP","Use a heap"],0,"Circular problems are often solved by cutting the circle in two ways."]]},

322: {key:false, unlocks:"",
idea:`dp[a] = the fewest coins to make amount a. To make a, the last coin is some c; before it you made a − c.
So dp[a] = 1 + the smallest dp[a − c] over all coins. Build from 0 upward.`,
code:`def coinChange(coins, amount):
    INF = amount + 1               # more coins than could ever be needed
    dp = [INF] * (amount + 1)
    dp[0] = 0

    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1

    if dp[amount] == INF:
        return -1
    return dp[amount]`,
time:"Time O(amount × coins). Space O(amount).",
quiz:[
 ["Why does greedy (always take the biggest coin) fail?",["Coins [1,3,4], amount 6: greedy gives 3 coins, best is 2","It always works","Coins are unsorted"],0,"4+1+1 vs 3+3. DP tries every last coin."],
 ["What is dp[0] and why?",["0, because making 0 needs no coins","1","INF"],0,"Every answer is built on top of the base case."]]},

1143: {key:true, unlocks:"Edit Distance, Delete Operation for Two Strings (583), Longest Palindromic Subsequence (516), Uncrossed Lines (1035)",
idea:`Compare two strings from the front. dp[i][j] = the answer using the first i letters of a and the first j letters of b.
If the last letters match, they're part of the answer: dp[i−1][j−1] + 1. If not, drop one letter from either string and keep the better result.
Almost every 'two strings' DP is this grid with a different rule.`,
code:`def longestCommonSubsequence(a, b):
    m = len(a)
    n = len(b)
    dp = []
    for _ in range(m + 1):
        dp.append([0] * (n + 1))

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[m][n]`,
time:"Time O(m × n). Space O(m × n), can be cut to O(n) with two rows.",
quiz:[
 ["Why is the table (m+1) × (n+1) and not m × n?",["Row 0 and column 0 mean 'empty string'","To avoid errors only","Python lists start at 1"],0,"The empty prefix is the base case: its answer is 0."],
 ["Why do we use a[i−1] and not a[i]?",["dp index i means 'first i letters', the last of which is a[i−1]","It's a typo","To skip the first letter"],0,"Shifting by one makes room for the empty-string row."]]},

72: {key:false, unlocks:"",
idea:`Same grid as LCS. dp[i][j] = fewest edits to turn the first i letters of a into the first j letters of b.
If the last letters match, no edit: dp[i−1][j−1]. Otherwise try delete (dp[i−1][j]), insert (dp[i][j−1]) and replace (dp[i−1][j−1]), each +1.`,
code:`def minDistance(a, b):
    m = len(a)
    n = len(b)
    dp = []
    for _ in range(m + 1):
        dp.append([0] * (n + 1))
    for i in range(m + 1):
        dp[i][0] = i          # delete all i letters
    for j in range(n + 1):
        dp[0][j] = j          # insert all j letters

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j],      # delete
                                   dp[i][j - 1],      # insert
                                   dp[i - 1][j - 1])  # replace
    return dp[m][n]`,
time:"Time O(m × n). Space O(m × n).",
quiz:[
 ["What is dp[i][0]?",["i, delete every letter","0","j"],0,"Turning i letters into nothing takes i deletes."],
 ["How is this different from LCS?",["Same grid, different rule per cell","It uses a heap","It's greedy"],0,"Recognizing the shared grid is what makes 2D string DP feel easy."]]},

139: {key:false, unlocks:"",
idea:`dp[i] = can the first i letters be split into dictionary words? It's true if some earlier split point j is true AND s[j:i] is a word.
Put the words in a set for fast lookup.`,
code:`def wordBreak(s, wordDict):
    words = set(wordDict)
    dp = [False] * (len(s) + 1)
    dp[0] = True                       # empty prefix is fine

    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break

    return dp[len(s)]`,
time:"Time O(n² × word length) for slicing. Space O(n).",
quiz:[
 ["What does dp[j] being True mean?",["s[0:j] can be fully split into words","s[j] is a word","j is the last index"],0,"We extend only from prefixes that are already valid."],
 ["Why convert wordDict to a set?",["Lookup becomes O(1) instead of O(n)","Sets keep order","To remove spaces"],0,"Each check would otherwise scan the whole list."]]},

123: {key:false, unlocks:"",
idea:`At most two transactions. Track four states as you walk the prices: after first buy, after first sell, after second buy, after second sell. Each holds the best money you could have in that state.
Each day, every state either stays the same or moves forward from the previous state.`,
code:`def maxProfit(prices):
    buy1 = float("-inf")
    sell1 = 0
    buy2 = float("-inf")
    sell2 = 0

    for p in prices:
        buy1 = max(buy1, -p)           # buy first share
        sell1 = max(sell1, buy1 + p)   # sell it
        buy2 = max(buy2, sell1 - p)    # buy second using profit
        sell2 = max(sell2, buy2 + p)   # sell second

    return sell2`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why does buy1 start at negative infinity?",["You can't hold a share before buying","Prices can be negative","To force a sell"],0,"Impossible states start at −infinity so they're never chosen."],
 ["What did one 2026 Amazon candidate do that impressed the interviewer?",["Solved it for any k transactions","Used recursion","Sorted the prices"],0,"Generalizing to k is Stock IV."]]},

188: {key:true, unlocks:"Best Time to Buy and Sell Stock I, II, III, with Cooldown (309), with Fee (714)",
idea:`Every stock problem is a small state machine: are you holding a share, and how many transactions have you used?
buy[t] = best money while holding, with t transactions started. sell[t] = best money not holding, after t completed. Each day you can stay or move to the next state.
Change the rules (cooldown, fee, unlimited) and the same machine solves every variant.`,
code:`def maxProfit(k, prices):
    buy = [float("-inf")] * (k + 1)
    sell = [0] * (k + 1)

    for p in prices:
        for t in range(1, k + 1):
            buy[t] = max(buy[t], sell[t - 1] - p)   # start transaction t
            sell[t] = max(sell[t], buy[t] + p)      # finish transaction t

    return sell[k]`,
time:"Time O(n × k). Space O(k).",
quiz:[
 ["Where does buy[t] get its money from?",["sell[t−1], the profit after the previous transaction","buy[t−1]","sell[t]"],0,"You can only start transaction t after finishing t−1."],
 ["How do you get 'unlimited transactions' from this?",["Let k be large (n // 2 is enough)","Set k = 1","Remove the sell array"],0,"You can't make more than n/2 useful trades."]]},

968: {key:false, unlocks:"",
idea:`Tree DP with three states that each node returns to its parent: 0 = not covered, 1 = has a camera, 2 = covered (no camera).
Greedy from the bottom: leaves shouldn't hold cameras; their parents should. If any child is uncovered, place a camera here.`,
code:`def minCameraCover(root):
    cameras = [0]   # list so the inner function can change it

    def dfs(node):
        if node is None:
            return 2                     # empty counts as covered
        left = dfs(node.left)
        right = dfs(node.right)
        if left == 0 or right == 0:
            cameras[0] += 1
            return 1                     # put a camera here
        if left == 1 or right == 1:
            return 2                     # a child camera covers me
        return 0                         # nobody covers me yet

    if dfs(root) == 0:
        cameras[0] += 1
    return cameras[0]`,
time:"Time O(n). Space O(height).",
quiz:[
 ["Why does None return 2 (covered)?",["So leaves don't think they need a camera below them","None nodes have cameras","It's arbitrary"],0,"Treating empty spots as covered pushes cameras up to the leaves' parents."],
 ["Why the extra check at the root?",["The root has no parent to cover it","The root is always covered","To count leaves"],0,"If the root ends uncovered, it needs its own camera."]]},

983: {key:false, unlocks:"",
idea:`dp[d] = cheapest cost to cover all travel days up to day d. On a non-travel day, nothing new: dp[d] = dp[d−1].
On a travel day, the last pass bought covers today: a 1-day, 7-day or 30-day pass bought 1, 7 or 30 days back. Take the cheapest.`,
code:`def mincostTickets(days, costs):
    travel = set(days)
    last = days[-1]
    dp = [0] * (last + 1)

    for d in range(1, last + 1):
        if d not in travel:
            dp[d] = dp[d - 1]
            continue
        one = dp[d - 1] + costs[0]
        seven = dp[max(0, d - 7)] + costs[1]
        thirty = dp[max(0, d - 30)] + costs[2]
        dp[d] = min(one, seven, thirty)

    return dp[last]`,
time:"Time O(last day). Space O(last day).",
quiz:[
 ["Why max(0, d − 7)?",["Indexes can't go below day 0","To skip weekends","It's a 7-day minimum"],0,"Early in the year, a 7-day pass reaches back before day 1."],
 ["Which 1D DP does this look like?",["Coin Change, with passes as coins","Two Sum","LRU Cache"],0,"Each option looks back by a fixed step and adds a cost."]]},

78: {key:true, unlocks:"Permutations, Subsets II (90), Combination Sum (39), Combinations (77), Palindrome Partitioning (131)",
idea:`Backtracking explores a decision tree. For subsets, each number gives one decision: take it or skip it.
Make a choice, go deeper, then UNDO the choice (pop) before trying the other one. When every number has been decided, save a copy of the current picks.`,
code:`def subsets(nums):
    result = []
    current = []

    def build(i):
        if i == len(nums):
            result.append(current[:])   # save a copy
            return
        current.append(nums[i])         # choice 1: take it
        build(i + 1)
        current.pop()                   # undo
        build(i + 1)                    # choice 2: skip it

    build(0)
    return result`,
time:"Time O(n × 2ⁿ). Space O(n) besides the output.",
quiz:[
 ["Why save current[:] and not current?",["current keeps changing; we need a snapshot","Slices are faster","To sort it"],0,"Without the copy, every saved subset would end up as the same (empty) list."],
 ["How many subsets does a list of n items have?",["2ⁿ","n²","n!"],0,"Each item is in or out: 2 × 2 × … n times."]]},

46: {key:false, unlocks:"",
idea:`Same take-and-undo pattern, but the decision at each step is "which unused number goes next?"
Keep a used list. Try every unused number, mark it, go deeper, then unmark it.`,
code:`def permute(nums):
    result = []
    current = []
    used = [False] * len(nums)

    def build():
        if len(current) == len(nums):
            result.append(current[:])
            return
        for i in range(len(nums)):
            if not used[i]:
                used[i] = True
                current.append(nums[i])
                build()
                current.pop()        # undo
                used[i] = False

    build()
    return result`,
time:"Time O(n × n!). Space O(n).",
quiz:[
 ["What is the 'undo' step here?",["current.pop() and used[i] = False","Returning early","Clearing result"],0,"Undoing returns the state to how it was before the choice."],
 ["How many permutations do 4 distinct numbers have?",["24","16","8"],0,"4! = 4 × 3 × 2 × 1."]]},

208: {key:false, unlocks:"",
idea:`A trie is a tree of letters. Each path from the root spells a prefix, and a flag marks where a full word ends.
Insert: walk the letters, creating nodes when missing. Search: walk the letters; the word exists if the path exists AND the end flag is set.`,
code:`class TrieNode:
    def __init__(self):
        self.children = {}     # letter -> TrieNode
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def _walk(self, text):
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_end

    def startsWith(self, prefix):
        return self._walk(prefix) is not None`,
time:"Each operation O(length of the word).",
quiz:[
 ["Why do we need is_end?",["'app' could be a prefix of 'apple' without being a word","To count letters","To delete words"],0,"Without the flag, every prefix would look like a stored word."],
 ["Where are tries used in real systems?",["Autocomplete and prefix search","Sorting numbers","Shortest paths"],0,"Typing 'ap' and getting suggestions is a trie walk."]]}
});
