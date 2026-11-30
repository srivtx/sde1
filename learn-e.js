// Learn cards from the first-principles gap pass: moves no other problem in the list teaches.
window.LEARN = window.LEARN || {};
Object.assign(window.LEARN, {

525: {key:false, unlocks:"",
idea:`'Equal number of 0s and 1s' sounds new, but transform it: count each 1 as +1 and each 0 as −1. Now it's just 'longest subarray with sum 0'.
For the LONGEST subarray, store the FIRST index where each running total appeared. If the same total shows up again at i, everything between them sums to 0. Transforming a problem into one you know is the real lesson.`,
code:`def findMaxLength(nums):
    first = {0: -1}        # running total -> first index where we saw it
    total = 0
    best = 0
    for i in range(len(nums)):
        if nums[i] == 1:
            total += 1
        else:
            total -= 1     # treat 0 as -1
        if total in first:
            best = max(best, i - first[total])
        else:
            first[total] = i   # keep only the FIRST index
    return best`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why store only the FIRST index of each total?",["The earliest start gives the longest subarray","To save memory","Later ones are wrong"],0,"Counting problems store how many times; longest problems store the first index."],
 ["Why is first = {0: −1}?",["A subarray starting at index 0 has length i − (−1)","−1 is a sentinel for errors","To avoid zero"],0,"The empty prefix sits just before index 0."]]},

974: {key:false, unlocks:"",
idea:`A subarray's sum is divisible by k exactly when the two prefix sums around it leave the SAME remainder when divided by k. So count prefixes by remainder, like Subarray Sum Equals K but with % k.
Watch negatives: in Java and C++, −1 % 5 is −1, so you must add k. Python's % already returns 0..k−1.`,
code:`def subarraysDivByK(nums, k):
    seen = {0: 1}          # remainder -> how many prefixes had it
    prefix = 0
    count = 0
    for x in nums:
        prefix += x
        r = prefix % k     # Python gives 0..k-1 even for negatives
        count += seen.get(r, 0)
        seen[r] = seen.get(r, 0) + 1
    return count`,
time:"Time O(n). Space O(k).",
quiz:[
 ["Why do equal remainders mean 'divisible by k'?",["Their difference is a multiple of k","They're equal sums","k divides each prefix"],0,"(a − b) % k == 0 exactly when a % k == b % k."],
 ["What extra step does Java need?",["((prefix % k) + k) % k for negative prefixes","Nothing","Sorting"],0,"Java's % can return negative numbers."]]},

8: {key:false, unlocks:"",
idea:`No algorithm here, just discipline. Interviewers use it to see if you list edge cases BEFORE coding: leading spaces, an optional sign, digits until the first non-digit, nothing valid at all, and numbers outside the 32-bit range.
Write the steps as comments first, then fill them in. That habit is what's actually being tested.`,
code:`def myAtoi(s):
    i = 0
    n = len(s)
    while i < n and s[i] == " ":        # 1. skip leading spaces
        i += 1
    sign = 1
    if i < n and s[i] in "+-":          # 2. optional sign
        if s[i] == "-":
            sign = -1
        i += 1
    num = 0
    while i < n and s[i].isdigit():     # 3. read digits
        num = num * 10 + int(s[i])
        i += 1
    num = num * sign
    low = -2**31                        # 4. clamp to the 32-bit range
    high = 2**31 - 1
    if num < low:
        return low
    if num > high:
        return high
    return num`,
time:"Time O(n). Space O(1).",
quiz:[
 ["What does '   -42abc' return?",["-42","0","42"],0,"Skip spaces, read the sign, read digits, stop at 'a'."],
 ["Why is this harder in Java than Python?",["Java ints overflow, so you must check before multiplying by 10","Java has no isdigit","Python is slower"],0,"Python integers never overflow; Java needs an early check."]]},

735: {key:false, unlocks:"",
idea:`Collisions only happen when a right-moving asteroid (positive) is followed by a left-moving one (negative). The most recent right-mover is hit first, so keep survivors on a stack.
For each new left-mover, keep fighting the top of the stack: the smaller explodes, equal sizes both explode. Story problems that 'process events and resolve conflicts with the latest one' are usually this.`,
code:`def asteroidCollision(asteroids):
    stack = []
    for a in asteroids:
        alive = True
        while alive and a < 0 and stack and stack[-1] > 0:
            if stack[-1] < -a:
                stack.pop()          # the right-mover explodes; keep fighting
            elif stack[-1] == -a:
                stack.pop()          # both explode
                alive = False
            else:
                alive = False        # the new asteroid explodes
        if alive:
            stack.append(a)
    return stack`,
time:"Time O(n): each asteroid is pushed and popped at most once. Space O(n).",
quiz:[
 ["Do [-2, 3] collide?",["No, they move apart","Yes","Only if equal"],0,"Left-mover first, right-mover second: they never meet."],
 ["Why a stack?",["The newest right-mover is always the first one hit","To sort sizes","For speed only"],0,"Last in, first to collide."]]},

179: {key:false, unlocks:"",
idea:`Sorting by value fails ('9' should beat '30'). Invent the order instead: put a before b if a + b makes a bigger string than b + a. This is an 'exchange argument': if swapping two neighbours would make the result bigger, they're in the wrong order.
Any problem that says 'arrange items to maximise/minimise something' should make you ask: what's the pairwise rule?`,
code:`from functools import cmp_to_key

def largestNumber(nums):
    words = []
    for x in nums:
        words.append(str(x))

    def compare(a, b):
        if a + b > b + a:
            return -1           # a should come first
        if a + b < b + a:
            return 1            # b should come first
        return 0

    words.sort(key=cmp_to_key(compare))
    result = "".join(words)
    if result[0] == "0":
        return "0"              # every number was zero
    return result`,
time:"Time O(n log n × digits). Space O(n).",
quiz:[
 ["Which goes first, '3' or '30'?",["'3', because '330' > '303'","'30', it's bigger","Either"],0,"Compare the two joined results, not the numbers."],
 ["Why check result[0] == '0'?",["[0, 0] should give '0', not '00'","To remove leading spaces","It's never needed"],0,"If the biggest piece is 0, everything is 0."]]},

1834: {key:false, unlocks:"",
idea:`Simulate time. Sort tasks by arrival. Keep a heap of tasks that have ARRIVED, ordered by (duration, index). When the CPU is free: push every task that has arrived by now, then run the shortest one.
If nothing has arrived, jump the clock forward to the next arrival instead of ticking one second at a time. Many 'scheduler / warehouse / delivery' story problems are exactly this loop.`,
code:`import heapq

def getOrder(tasks):
    order = []
    for i in range(len(tasks)):
        order.append((tasks[i][0], tasks[i][1], i))   # (arrival, duration, index)
    order.sort()

    ready = []            # (duration, index) of arrived tasks
    time = 0
    i = 0
    result = []
    while len(result) < len(tasks):
        while i < len(order) and order[i][0] <= time:
            heapq.heappush(ready, (order[i][1], order[i][2]))
            i += 1
        if not ready:
            time = order[i][0]       # idle: jump to the next arrival
            continue
        duration, index = heapq.heappop(ready)
        time += duration
        result.append(index)
    return result`,
time:"Time O(n log n). Space O(n).",
quiz:[
 ["Why jump the clock instead of adding 1?",["Arrival times can be huge, so ticking would be far too slow","It's more accurate","The heap needs it"],0,"Event simulation moves straight to the next event."],
 ["Why is the index inside the heap tuple?",["It breaks ties between equal durations, as the problem requires","To count tasks","Heaps need two numbers"],0,"Equal durations run the smaller index first."]]},

1642: {key:false, unlocks:"",
idea:`Ladders should cover the BIGGEST climbs, but you don't know the future. So be greedy and fix it later: use a ladder on every climb, remembering those climbs in a min-heap.
When you've used more ladders than you have, take back the SMALLEST climb and pay for it with bricks instead. When bricks run out, stop. This 'decide now, swap the worst choice later' move is called regret greedy.`,
code:`import heapq

def furthestBuilding(heights, bricks, ladders):
    climbs = []            # min-heap of climbs currently using ladders
    for i in range(len(heights) - 1):
        climb = heights[i + 1] - heights[i]
        if climb <= 0:
            continue
        heapq.heappush(climbs, climb)          # use a ladder for now
        if len(climbs) > ladders:
            bricks -= heapq.heappop(climbs)    # smallest one switches to bricks
            if bricks < 0:
                return i
    return len(heights) - 1`,
time:"Time O(n log L) for L ladders. Space O(L).",
quiz:[
 ["Why move the SMALLEST climb to bricks?",["Ladders are most valuable on the biggest climbs","Bricks only work on small climbs","It's random"],0,"A ladder saves the most bricks on the tallest climb."],
 ["What's the name of this greedy style?",["Regret (or exchange) greedy with a heap","Dynamic programming","Two pointers"],0,"Also used in IPO (502) and Course Schedule III (630)."]]},

1293: {key:false, unlocks:"",
idea:`Plain BFS fails because reaching a cell with 3 removals left is DIFFERENT from reaching it with 0 left. So make the state (row, col, removals left), and BFS over states.
'What else do I need to remember besides my position?' is the question that cracks keys-and-doors, fuel limits, and 'at most k changes' story problems.`,
code:`from collections import deque

def shortestPath(grid, k):
    rows = len(grid)
    cols = len(grid[0])
    queue = deque([(0, 0, k, 0)])        # (row, col, removals left, steps)
    seen = {(0, 0, k)}
    while queue:
        r, c, left, steps = queue.popleft()
        if r == rows - 1 and c == cols - 1:
            return steps
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr = r + dr
            nc = c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                nleft = left - grid[nr][nc]      # a wall uses one removal
                if nleft >= 0 and (nr, nc, nleft) not in seen:
                    seen.add((nr, nc, nleft))
                    queue.append((nr, nc, nleft, steps + 1))
    return -1`,
time:"Time O(rows × cols × k). Space O(rows × cols × k).",
quiz:[
 ["Why can't 'seen' be just (row, col)?",["Arriving with more removals left is a better state, and it would be wrongly skipped","It would use too much memory","BFS forbids it"],0,"The state must include everything that affects the future."],
 ["Which stretch problem uses the same idea with a bitmask?",["Shortest Path Visiting All Nodes (847)","Two Sum","Merge Intervals"],0,"State = (node, set of visited nodes)."]]},

2050: {key:false, unlocks:"",
idea:`Courses have prerequisites AND take time, and many can run in parallel. A course can't finish before all its prerequisites finish, plus its own time.
Process courses in topological order (Kahn's algorithm). When a course is done, push its finish time forward to each next course: finish[next] = max(finish[next], finish[current] + time[next]). The answer is the largest finish time. That's topo sort plus DP, the 'build order / service startup time' shape.`,
code:`from collections import deque

def minimumTime(n, relations, time):
    graph = []
    for _ in range(n + 1):
        graph.append([])
    indegree = [0] * (n + 1)
    for prev, nxt in relations:
        graph[prev].append(nxt)
        indegree[nxt] += 1

    finish = [0] * (n + 1)          # earliest finish time of each course
    queue = deque()
    for c in range(1, n + 1):
        if indegree[c] == 0:
            finish[c] = time[c - 1]
            queue.append(c)

    while queue:
        c = queue.popleft()
        for nxt in graph[c]:
            finish[nxt] = max(finish[nxt], finish[c] + time[nxt - 1])
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return max(finish)`,
time:"Time O(n + edges). Space O(n + edges).",
quiz:[
 ["Why max() when updating finish[nxt]?",["It must wait for its SLOWEST prerequisite","To find the fastest path","To avoid negatives"],0,"Parallel work finishes when the longest chain finishes."],
 ["What's this called in project management?",["The critical path","The shortest path","A spanning tree"],0,"The longest dependency chain decides the total time."]]},

355: {key:false, unlocks:"",
idea:`An LLD question with a DSA core. Store each user's tweets with a global timestamp, and who each user follows.
The news feed is the 10 newest tweets across yourself and everyone you follow, which is a k-way merge. Only each person's last 10 tweets can matter, and a min-heap of size 10 keeps the newest. Explain the trade-off: pull (build the feed on read) vs push (copy tweets to followers on write).`,
code:`import heapq

class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = {}     # user -> list of (time, tweetId)
        self.follows = {}    # user -> set of users they follow

    def postTweet(self, userId, tweetId):
        self.time += 1
        if userId not in self.tweets:
            self.tweets[userId] = []
        self.tweets[userId].append((self.time, tweetId))

    def getNewsFeed(self, userId):
        people = set(self.follows.get(userId, set()))
        people.add(userId)
        heap = []                                  # keeps the 10 newest
        for p in people:
            for t, tweet in self.tweets.get(p, [])[-10:]:
                heapq.heappush(heap, (t, tweet))
                if len(heap) > 10:
                    heapq.heappop(heap)            # drop the oldest
        heap.sort(reverse=True)                    # newest first
        result = []
        for t, tweet in heap:
            result.append(tweet)
        return result

    def follow(self, followerId, followeeId):
        if followerId not in self.follows:
            self.follows[followerId] = set()
        self.follows[followerId].add(followeeId)

    def unfollow(self, followerId, followeeId):
        if followerId in self.follows:
            self.follows[followerId].discard(followeeId)`,
time:"Feed: O(F × 10 × log 10) for F followed users. Other operations O(1).",
quiz:[
 ["Why only look at each person's last 10 tweets?",["Older ones can never be in the 10 newest overall","To save memory only","Twitter's rule"],0,"The feed needs at most 10, so the 11th newest from one person can't win."],
 ["Famous users have millions of followers. Push or pull for them?",["Pull: copying each tweet to millions of feeds is too expensive","Push","Neither"],0,"Real systems use a hybrid."]]},

1071: {key:false, unlocks:"",
idea:`If a common 'divisor string' exists, both strings are made of the same building block, so str1 + str2 must equal str2 + str1. If not, return ''.
When it exists, the longest block has length gcd(len1, len2). Euclid's algorithm finds a gcd fast: gcd(a, b) = gcd(b, a % b), stopping when b is 0.`,
code:`def gcd(a, b):
    while b:
        a, b = b, a % b      # Euclid's algorithm
    return a

def gcdOfStrings(str1, str2):
    if str1 + str2 != str2 + str1:
        return ""            # no shared building block
    return str1[:gcd(len(str1), len(str2))]`,
time:"Time O(len1 + len2). gcd itself is O(log(min)).",
quiz:[
 ["What is gcd(48, 18)?",["6","3","9"],0,"48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0."],
 ["Why does str1 + str2 == str2 + str1 prove a common block exists?",["Both must be repeats of the same pattern for the joins to match","It checks their lengths","It doesn't"],0,"'ABAB' + 'AB' equals 'AB' + 'ABAB'."]]}
});
