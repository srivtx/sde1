// Learn cards from the second first-principles gap pass.
window.LEARN = window.LEARN || {};
Object.assign(window.LEARN, {

986: {key:false, unlocks:"",
idea:`Two sorted lists of intervals, one pointer in each. The overlap of two intervals is [max of starts, min of ends], and it's real only if start <= end.
Then advance whichever interval ENDS first: it can't overlap anything later in the other list. Walking two sorted lists together is the merge step of merge sort, reused.`,
code:`def intervalIntersection(first, second):
    i = 0
    j = 0
    result = []
    while i < len(first) and j < len(second):
        start = max(first[i][0], second[j][0])
        end = min(first[i][1], second[j][1])
        if start <= end:
            result.append([start, end])
        if first[i][1] < second[j][1]:
            i += 1      # ends first: nothing later can overlap it
        else:
            j += 1
    return result`,
time:"Time O(n + m). Space O(1) besides the output.",
quiz:[
 ["What is the overlap of [1, 5] and [3, 8]?",["[3, 5]","[1, 8]","[1, 3]"],0,"Latest start, earliest end."],
 ["Why move the pointer whose interval ends first?",["Every later interval in the other list starts too late to touch it","It's shorter","To keep things sorted"],0,"Its useful life is over."]]},

1552: {key:true, unlocks:"Minimized Maximum of Products (2064), Maximum Candies Allocated to K Children (2226), Aggressive Cows (GFG)",
idea:`'Place balls so the smallest gap is as LARGE as possible.' Guess a gap g: greedily place balls left to right whenever the distance from the last ball is at least g. If m balls fit, every smaller gap fits too.
So feasibility goes yes, yes, yes, no, no, and we want the LAST yes. That flips the 1011 template: on success lo = mid, and mid must round UP, or the loop never ends.`,
code:`def maxDistance(position, m):
    position.sort()

    def can_place(gap):
        count = 1
        last = position[0]
        for p in position[1:]:
            if p - last >= gap:     # far enough: place a ball here
                count += 1
                last = p
        return count >= m

    lo = 1
    hi = position[-1] - position[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2    # round UP when searching for the largest
        if can_place(mid):
            lo = mid                # works: try bigger
        else:
            hi = mid - 1
    return lo`,
time:"Time O(n log n + n log(range)). Space O(1).",
quiz:[
 ["Why round mid up here?",["With lo = mid, rounding down can leave lo stuck forever","It's more accurate","Python requires it"],0,"lo = 3, hi = 4: mid rounded down is 3, and lo = 3 again."],
 ["What's the difference from Capacity to Ship?",["Here we want the LARGEST value that works, there the SMALLEST","Nothing","This one isn't sorted"],0,"Maximise-the-minimum vs minimise-the-maximum."]]},

528: {key:false, unlocks:"",
idea:`Picture the weights as segments laid end to end on a line: [1, 3] becomes 1..1 for index 0 and 2..4 for index 1. Pick a random point on the line; the segment it lands in is the answer, with probability proportional to its length.
The segment ends are the prefix sums, so 'which segment?' is a binary search for the first prefix sum >= the point.`,
code:`import random
import bisect

class Solution:
    def __init__(self, w):
        self.prefix = []
        total = 0
        for weight in w:
            total += weight
            self.prefix.append(total)   # where each segment ends
        self.total = total

    def pickIndex(self):
        point = random.randint(1, self.total)        # a point on the line
        return bisect.bisect_left(self.prefix, point)`,
time:"Build O(n). Each pick O(log n).",
quiz:[
 ["With w = [1, 3], how often is index 1 picked?",["75% of the time","50%","25%"],0,"Its segment is 3 of the 4 units."],
 ["Why bisect_left and not bisect_right?",["A point equal to a segment's end belongs to that segment","They're the same","bisect_right is slower"],0,"Point 1 must map to index 0."]]},

987: {key:false, unlocks:"",
idea:`Give every node coordinates: root at (row 0, col 0), left child col − 1, right child col + 1, one row deeper. Then 'vertical order' is just: sort all nodes by (column, row, value) and group by column.
Top view, bottom view, left view and right view are all 'assign coordinates, then pick per group'. That's the whole family.`,
code:`from collections import deque

def verticalTraversal(root):
    cells = []                          # (column, row, value)
    queue = deque([(root, 0, 0)])       # (node, row, column)
    while queue:
        node, row, col = queue.popleft()
        cells.append((col, row, node.val))
        if node.left:
            queue.append((node.left, row + 1, col - 1))
        if node.right:
            queue.append((node.right, row + 1, col + 1))

    cells.sort()                        # column, then row, then value
    result = []
    last_col = None
    for col, row, val in cells:
        if col != last_col:
            result.append([])
            last_col = col
        result[-1].append(val)
    return result`,
time:"Time O(n log n). Space O(n).",
quiz:[
 ["How would you get the TOP view?",["For each column, keep the node with the smallest row","Keep the largest value","Take the root's children"],0,"The first node seen from above in each column."],
 ["Why put column first in the tuple?",["So sorting groups nodes by column","Rows don't matter","Tuples need it"],0,"Python sorts tuples item by item."]]},

802: {key:true, unlocks:"Course Schedule (DFS version), Detect Cycle in a Directed Graph (GFG), All Paths From Source Lead to Destination (1059)",
idea:`A node is unsafe if some path from it reaches a cycle. DFS with three colours finds cycles in a DIRECTED graph: 0 = not visited, 1 = on the current path, 2 = finished and safe.
Reaching a node that's still 1 means you came back around to your own path: that's a cycle. Kahn's algorithm finds cycles too, but the colour DFS is what interviewers expect when they say 'detect a cycle with DFS'.`,
code:`def eventualSafeNodes(graph):
    n = len(graph)
    state = [0] * n      # 0 unvisited, 1 on current path, 2 safe

    def safe(node):
        if state[node] == 1:
            return False             # back on our own path: a cycle
        if state[node] == 2:
            return True
        state[node] = 1
        for nb in graph[node]:
            if not safe(nb):
                return False         # stays 1: it leads into a cycle
        state[node] = 2
        return True

    result = []
    for i in range(n):
        if safe(i):
            result.append(i)
    return result`,
time:"Time O(V + E). Space O(V).",
quiz:[
 ["Why isn't a plain 'visited' set enough for directed graphs?",["Reaching a finished node by another route isn't a cycle","Sets are slow","It is enough"],0,"Only a node still on the current path proves a cycle."],
 ["Why leave a node at 1 when it fails?",["Anything that reaches it is also unsafe","To save time","It's a bug"],0,"It behaves like part of the cycle for later searches."]]},

399: {key:false, unlocks:"",
idea:`Turn every equation into two edges: a / b = 2 gives a → b with weight 2 and b → a with weight 1/2. Then a / c is the PRODUCT of the weights along any path from a to c.
So each query is a BFS that multiplies as it walks. When a story gives you conversion rates (currency, units), it's this graph.`,
code:`from collections import deque

def calcEquation(equations, values, queries):
    graph = {}                       # variable -> list of (neighbour, ratio)
    for i in range(len(equations)):
        a, b = equations[i]
        v = values[i]
        if a not in graph:
            graph[a] = []
        if b not in graph:
            graph[b] = []
        graph[a].append((b, v))      # a / b = v
        graph[b].append((a, 1 / v))  # b / a = 1 / v

    results = []
    for start, end in queries:
        if start not in graph or end not in graph:
            results.append(-1.0)
            continue
        queue = deque([(start, 1.0)])     # (variable, start / variable)
        seen = {start}
        answer = -1.0
        while queue:
            node, product = queue.popleft()
            if node == end:
                answer = product
                break
            for nb, ratio in graph[node]:
                if nb not in seen:
                    seen.add(nb)
                    queue.append((nb, product * ratio))
        results.append(answer)
    return results`,
time:"Time O(Q × (V + E)). Space O(V + E).",
quiz:[
 ["If a/b = 2 and b/c = 3, what is a/c?",["6","5","2/3"],0,"Multiply along the path a → b → c."],
 ["Why add the reverse edge with 1/v?",["Queries can go either direction","To double-check","Graphs must be undirected"],0,"b/a is just the inverse of a/b."]]},

289: {key:false, unlocks:"",
idea:`Every cell must update from the OLD board, but we want O(1) extra space. Store two states in one number: bit 0 is 'alive now', bit 1 is 'alive next'.
Count neighbours using only bit 0, set bit 1 for cells alive in the next round, then shift every cell right by one. Packing old and new state into one cell is a reusable in-place trick.`,
code:`def gameOfLife(board):
    rows = len(board)
    cols = len(board[0])
    for r in range(rows):
        for c in range(cols):
            live = 0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    if dr == 0 and dc == 0:
                        continue
                    nr = r + dr
                    nc = c + dc
                    if 0 <= nr < rows and 0 <= nc < cols:
                        live += board[nr][nc] & 1   # current state only
            if board[r][c] & 1 and live in (2, 3):
                board[r][c] |= 2                    # stays alive
            if not board[r][c] & 1 and live == 3:
                board[r][c] |= 2                    # comes alive
    for r in range(rows):
        for c in range(cols):
            board[r][c] >>= 1                       # next becomes now
    return board`,
time:"Time O(rows × cols). Space O(1).",
quiz:[
 ["Why read board[nr][nc] & 1 instead of the whole value?",["Bit 1 may already hold the NEXT state","To convert to int","It's faster"],0,"Neighbours must be counted from the old board."],
 ["What does >>= 1 do at the end?",["Drops the old state and makes 'next' the new 'now'","Doubles every cell","Clears the board"],0,"Bit 1 shifts into bit 0."]]},

718: {key:true, unlocks:"Longest Common Substring (GFG), Longest Palindromic Substring (DP version), Maximum Repeating Substring (1668)",
idea:`Interviewers love asking 'subsequence vs substring'. For a substring (contiguous), dp[i][j] = the length of the common run ENDING at a[i−1] and b[j−1].
If the letters match, extend the run from the diagonal. If they don't, the run is broken, so it's 0 (not max of neighbours, like LCS). The answer is the biggest cell anywhere, not the corner.`,
code:`def findLength(a, b):
    m = len(a)
    n = len(b)
    dp = []
    for _ in range(m + 1):
        dp.append([0] * (n + 1))
    best = 0
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1    # extend the run
                best = max(best, dp[i][j])
            # on a mismatch it stays 0: the run is broken
    return best`,
time:"Time O(m × n). Space O(m × n), or O(n) with one row.",
quiz:[
 ["What's the one line that differs from LCS?",["On a mismatch, use 0 instead of max(up, left)","The match case","The table size"],0,"Contiguous runs can't skip letters."],
 ["Why is the answer 'best' and not dp[m][n]?",["The longest run can end anywhere","dp[m][n] is always 0","To include zero"],0,"Each cell only describes runs ending there."]]},

1235: {key:true, unlocks:"Maximum Earnings From Taxi (2008), Maximum Number of Events That Can Be Attended II (1751), Two Best Non-Overlapping Events (2054)",
idea:`Weighted interval scheduling. Sort jobs by END time. For each job: skip it (keep the best so far), or take it and add the best profit from jobs that ended by the time it starts.
'Ended by its start' is a binary search over the sorted end times. Keep a list where profit only ever increases, so the last entry is always the best so far. Greedy fails here because profits differ.`,
code:`import bisect

def jobScheduling(startTime, endTime, profit):
    jobs = []
    for i in range(len(startTime)):
        jobs.append((endTime[i], startTime[i], profit[i]))
    jobs.sort()                       # by end time

    ends = [0]                        # end times, in order
    best = [0]                        # best profit using jobs that end by ends[i]
    for end, start, gain in jobs:
        k = bisect.bisect_right(ends, start) - 1   # last entry ending by 'start'
        take = best[k] + gain
        if take > best[-1]:           # taking this job beats skipping it
            ends.append(end)
            best.append(take)
    return best[-1]`,
time:"Time O(n log n). Space O(n).",
quiz:[
 ["Why doesn't the greedy from Non-overlapping Intervals work here?",["Jobs have different profits, so 'most jobs' isn't 'most money'","Jobs overlap","It does work"],0,"One big job can beat three small ones."],
 ["Why bisect_right on start?",["A job ending exactly at 'start' is allowed","To skip duplicates","It's faster"],0,"End = 3 and start = 3 don't overlap here."]]},

22: {key:true, unlocks:"Letter Combinations of a Phone Number (17), Remove Invalid Parentheses (301), Restore IP Addresses (93)",
idea:`Don't generate every string and filter; only ever build VALID prefixes. You may add '(' while you've used fewer than n. You may add ')' only while closes < opens.
Those two rules prune every dead branch, so every leaf is an answer. Generating under constraints is the step up from Subsets.`,
code:`def generateParenthesis(n):
    result = []
    def build(text, opened, closed):
        if len(text) == 2 * n:
            result.append(text)
            return
        if opened < n:
            build(text + "(", opened + 1, closed)
        if closed < opened:            # can only close what's open
            build(text + ")", opened, closed + 1)
    build("", 0, 0)
    return result`,
time:"About O(4ⁿ / √n), the number of valid strings (Catalan numbers).",
quiz:[
 ["Why no explicit 'undo' step here?",["Strings are rebuilt with +, so each call has its own copy","Python undoes it","It's a bug"],0,"Passing text + '(' never changes the caller's text."],
 ["How many valid strings for n = 3?",["5","6","8"],0,"((())), (()()), (())(), ()(()), ()()()."]]},

131: {key:false, unlocks:"",
idea:`Cut the string into pieces. At position 'start', try every end; if s[start:end] is a palindrome, keep that piece and recurse from end.
This 'choose where to cut next' shape solves word break with all answers (140), restore IP addresses (93), and splitting into valid numbers.`,
code:`def partition(s):
    result = []
    current = []

    def cut(start):
        if start == len(s):
            result.append(current[:])
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:       # only continue from valid pieces
                current.append(piece)
                cut(end)
                current.pop()

    cut(0)
    return result`,
time:"Time O(n × 2ⁿ) in the worst case. Space O(n).",
quiz:[
 ["What does piece[::-1] give?",["The piece reversed","Every other letter","The last letter"],0,"A palindrome equals its reverse."],
 ["How could you speed up the palindrome checks?",["Precompute an is-palindrome table with DP","Sort the string","Use a heap"],0,"Then each check is O(1)."]]},

173: {key:false, unlocks:"",
idea:`An iterator hands out values one at a time, instead of building the whole list. For a BST in sorted order, pause the iterative inorder traversal: the stack holds exactly 'where to continue'.
next() pops the smallest waiting node, then pushes the left spine of its right child. Memory is O(height), not O(n). This is the iterator design pattern, and it's also asked as 'flatten a nested list lazily'.`,
code:`class BSTIterator:
    def __init__(self, root):
        self.stack = []
        self._push_left(root)

    def _push_left(self, node):
        while node:                     # walk down the left edge
            self.stack.append(node)
            node = node.left

    def next(self):
        node = self.stack.pop()         # smallest value not yet returned
        self._push_left(node.right)
        return node.val

    def hasNext(self):
        return len(self.stack) > 0`,
time:"next() is O(1) amortized. Space O(height).",
quiz:[
 ["Why not just store the full inorder list?",["It costs O(n) memory; the iterator needs only O(height)","Lists are slow","It's the same"],0,"Lazy iteration is the point."],
 ["Which earlier problem used the same stack walk?",["Kth Smallest Element in a BST","Two Sum","LRU Cache"],0,"Same traversal, paused between calls."]]},

1114: {key:false, unlocks:"",
idea:`Three threads call first(), second() and third() in any order, but the prints must come out in order. You need a signal: 'first has finished'.
A threading.Event is a flag one thread sets and another waits on. second() waits for the first flag; third() waits for the second. The same idea (locks, semaphores, events) is behind thread-safe caches and producer-consumer queues, which Microsoft asked about in 2026.`,
code:`import threading

class Foo:
    def __init__(self):
        self.first_done = threading.Event()
        self.second_done = threading.Event()

    def first(self, printFirst):
        printFirst()
        self.first_done.set()          # let second() continue

    def second(self, printSecond):
        self.first_done.wait()         # block until first() has printed
        printSecond()
        self.second_done.set()

    def third(self, printThird):
        self.second_done.wait()
        printThird()`,
time:"O(1) work per call; the waiting is done by the operating system.",
quiz:[
 ["What does Event.wait() do?",["Blocks the thread until another thread calls set()","Sleeps for one second","Ends the thread"],0,"No busy looping needed."],
 ["What's a race condition?",["The result depends on which thread happens to run first","Two threads finishing together","A slow loop"],0,"Synchronisation removes that dependence."]]}
});
