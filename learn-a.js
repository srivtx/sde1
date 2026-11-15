// Learn cards, blocks 01-06. q = [question, [options], correct index, why]
window.LEARN = window.LEARN || {};
Object.assign(window.LEARN, {

1: {key:true, unlocks:"Group Anagrams, Subarray Sum Equals K, 3Sum, any 'find a pair' problem",
idea:`The slow way checks every pair: for each number, look at every other number. That is n × n work.
Flip the question around. When you are standing on a number x, you already know exactly which partner you need: target − x. So the real question is only "have I seen that partner before?"
A dictionary answers "have I seen it?" instantly. Walk the list once, and for each number first ask the dictionary for its partner, then store the number with its index.`,
code:`def twoSum(nums, target):
    seen = {}  # number -> its index

    for i in range(len(nums)):
        need = target - nums[i]   # the partner we are looking for
        if need in seen:
            return [seen[need], i]
        seen[nums[i]] = i         # remember this number for later

    return []`,
time:"Time O(n), one pass. Space O(n) for the dictionary.",
quiz:[
 ["Why do we check for the partner BEFORE storing nums[i]?",["So we never pair a number with itself","Because dictionaries are faster that way","So the answer comes out sorted"],0,"If target is 6 and nums[i] is 3, storing first would let 3 match itself. Checking first means only earlier numbers can be partners."],
 ["What is the 'trade' this solution makes?",["Less time for more memory","Less memory for more time","Sorting for speed"],0,"We spend O(n) extra memory on the dictionary to drop time from O(n²) to O(n). This trade shows up in almost every hashing problem."]]},

49: {key:false, unlocks:"",
idea:`Two words are anagrams when they use the same letters the same number of times. So we need a "signature" that is identical for all anagrams.
Sorting the letters gives that signature: "eat", "tea" and "ate" all become "aet". Use the signature as a dictionary key and put each word into its group.`,
code:`def groupAnagrams(strs):
    groups = {}  # sorted letters -> list of words

    for word in strs:
        key = "".join(sorted(word))   # "tea" -> "aet"
        if key not in groups:
            groups[key] = []
        groups[key].append(word)

    return list(groups.values())`,
time:"Time O(n · k log k) where k is word length. Space O(n · k).",
quiz:[
 ["What key does the word \"listen\" get?",["eilnst","listen","nstlie"],0,"sorted() puts the letters in alphabetical order: e, i, l, n, s, t."],
 ["How could you avoid the sorting cost?",["Use a count of each of the 26 letters as the key","Use the word length as the key","Use the first letter as the key"],0,"A tuple of 26 letter counts is the same for all anagrams and takes O(k) to build. Length or first letter would mix non-anagrams together."]]},

238: {key:false, unlocks:"",
idea:`The answer at position i is (everything to the left of i) × (everything to the right of i). Division is not allowed, and it would break on zeros anyway.
So build it in two sweeps. Going left to right, keep a running product of what you have passed and write it in. Going right to left, keep another running product and multiply it in.`,
code:`def productExceptSelf(nums):
    n = len(nums)
    answer = [1] * n

    left = 1                      # product of everything left of i
    for i in range(n):
        answer[i] = left
        left = left * nums[i]

    right = 1                     # product of everything right of i
    for i in range(n - 1, -1, -1):
        answer[i] = answer[i] * right
        right = right * nums[i]

    return answer`,
time:"Time O(n). Space O(1) extra besides the answer list.",
quiz:[
 ["After the first loop only, what does answer[i] hold?",["The product of everything left of i","The product of everything right of i","The full product"],0,"The first sweep writes the running left product before multiplying nums[i] in."],
 ["Why not compute the total product and divide by nums[i]?",["A zero in the list breaks division","Division is slower than multiplication","It gives the wrong order"],0,"If any number is 0, the total is 0 and you cannot divide by 0. The problem also forbids division."]]},

560: {key:true, unlocks:"Maximum Good Subarray Sum, Continuous Subarray Sum (523), Subarray Sums Divisible by K (974), any 'count subarrays with sum X'",
idea:`A prefix sum is the running total up to a position. The sum of any slice is (prefix at the end) − (prefix just before the start).
We want slices whose sum is k, so at each position we need an EARLIER prefix equal to (prefix now − k). That is Two Sum again, just on running totals.
Keep a dictionary of how many times each prefix has appeared. Seed it with {0: 1} so slices that start at index 0 are counted.`,
code:`def subarraySum(nums, k):
    count = 0
    prefix = 0
    seen = {0: 1}  # prefix sum -> how many times we have seen it

    for x in nums:
        prefix = prefix + x
        need = prefix - k
        if need in seen:
            count = count + seen[need]

        if prefix in seen:
            seen[prefix] = seen[prefix] + 1
        else:
            seen[prefix] = 1

    return count`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why do we start the dictionary with {0: 1}?",["So slices starting at index 0 are counted","To avoid a KeyError","Because the sum of nothing is 1"],0,"If the prefix itself equals k, then need = 0. The seeded 0 represents 'the empty prefix before the array'."],
 ["Why does a sliding window NOT work here?",["The numbers can be negative","The array is not sorted","k can be zero"],0,"A sliding window assumes growing the window increases the sum. Negative numbers break that, so we use prefix sums instead."]]},

3026: {key:false, unlocks:"",
idea:`A subarray is "good" when its first and last numbers differ by exactly k. For each position j as the END, the start must hold the value nums[j] − k or nums[j] + k.
Sum of the slice = prefix after j − prefix before the start. To make that as big as possible, we want the SMALLEST prefix-before for each start value.
So keep a dictionary: value → smallest running total seen just before that value. This is Subarray Sum Equals K with a twist.`,
code:`def maximumSubarraySum(nums, k):
    best_start = {}   # value -> smallest prefix sum just before that value
    prefix = 0        # sum of everything before the current number
    answer = None

    for x in nums:
        if x not in best_start or prefix < best_start[x]:
            best_start[x] = prefix
        prefix = prefix + x            # now includes x

        for start_value in (x - k, x + k):
            if start_value in best_start:
                total = prefix - best_start[start_value]
                if answer is None or total > answer:
                    answer = total

    if answer is None:
        return 0
    return answer`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why do we keep the SMALLEST prefix for each value?",["Subtracting a smaller number gives a bigger sum","It uses less memory","The problem asks for the shortest slice"],0,"Slice sum = prefix_now − prefix_before. The smaller prefix_before is, the larger the slice sum."],
 ["An interviewer asks for the indices, not the sum. What changes?",["Store the index next to each smallest prefix","Sort the array first","Use two pointers instead"],0,"Store (prefix, index) in the dictionary and keep the best pair of indices when you update the answer."]]},

3: {key:true, unlocks:"Minimum Window Substring, Longest Repeating Character Replacement (424), Max Consecutive Ones III (1004), every 'longest/shortest window' problem",
idea:`A window is a slice between two pointers, left and right. We grow it by moving right one step at a time.
The window must have no repeated letters. When the new letter already appears INSIDE the window, the window is broken, so jump left to just past that earlier copy.
A dictionary of "last index where I saw this letter" tells us where to jump. Track the biggest window you ever had.`,
code:`def lengthOfLongestSubstring(s):
    last_seen = {}  # letter -> last index where we saw it
    left = 0
    best = 0

    for right in range(len(s)):
        ch = s[right]
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1     # jump past the repeat
        last_seen[ch] = right
        best = max(best, right - left + 1)

    return best`,
time:"Time O(n). Space O(size of alphabet).",
quiz:[
 ["Why check last_seen[ch] >= left?",["The old copy might already be outside the window","To avoid negative indexes","Because left must always grow by one"],0,"If the earlier copy is left of the window, it does not cause a repeat, so left should not move."],
 ["How many times can left and right each move in total?",["At most n times each","n times for right, n² for left","Only once"],0,"Both pointers only move forward, so the total work is O(n). That is the core promise of sliding window."]]},

76: {key:false, unlocks:"",
idea:`Same window idea, but now we look for the SHORTEST window that contains all letters of t.
Expand right until the window covers everything (missing becomes 0). Then shrink from the left as long as it still covers everything, recording the size each time.
The dictionary "need" says how many more of each letter we still want. It can go negative when we have extras.`,
code:`def minWindow(s, t):
    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    missing = len(t)          # letters of t still not covered

    left = 0
    best_start = 0
    best_len = float("inf")

    for right in range(len(s)):
        ch = s[right]
        if need.get(ch, 0) > 0:
            missing -= 1
        need[ch] = need.get(ch, 0) - 1

        while missing == 0:                       # window covers t
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            left_ch = s[left]
            need[left_ch] += 1
            if need[left_ch] > 0:                 # we just lost a needed letter
                missing += 1
            left += 1

    if best_len == float("inf"):
        return ""
    return s[best_start:best_start + best_len]`,
time:"Time O(len(s) + len(t)). Space O(alphabet).",
quiz:[
 ["What does need[ch] < 0 mean?",["The window has extra copies of ch","ch is not in t at all","The answer is impossible"],0,"Negative means we have more than required. Removing one of those extras does not break the window."],
 ["When do we shrink the window?",["While it still contains all of t","Whenever right moves","Only at the end"],0,"Longest-window problems shrink when the window is invalid. Shortest-window problems shrink while it is valid."]]},

15: {key:true, unlocks:"4Sum, 3Sum Closest (16), Container With Most Water (11), Two Sum II (167)",
idea:`Sort first. In a sorted list, if a sum is too small, moving the left pointer right makes it bigger; if too big, moving the right pointer left makes it smaller. That is the whole trick of two pointers.
Fix the first number with a loop, then use two pointers on the rest to find pairs that cancel it out.
Duplicates: skip a number if it equals the one before it, so the same triplet is not added twice.`,
code:`def threeSum(nums):
    nums.sort()
    result = []
    n = len(nums)

    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue                       # same first number, skip
        left = i + 1
        right = n - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1                  # need bigger
            elif total > 0:
                right -= 1                 # need smaller
            else:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1              # skip duplicate second numbers

    return result`,
time:"Time O(n²). Space O(1) besides the output (sorting aside).",
quiz:[
 ["Why must the list be sorted?",["So moving a pointer changes the sum in a known direction","Because Python requires it","To remove duplicates automatically"],0,"Sorting gives order: left moves up the values, right moves down. Without order you cannot decide which pointer to move."],
 ["Why is O(n²) the expected answer and not O(n)?",["We fix one number (n) and scan the rest (n)","Sorting costs n²","Hashing is impossible"],0,"The outer loop is n and the two-pointer scan is n, so n × n. Interviewers accept this as optimal for 3Sum."]]},

18: {key:false, unlocks:"",
idea:`4Sum is 3Sum with one more fixed number. Sort, fix the first two numbers with two loops, then run the same two-pointer scan for the last two.
Skip duplicates at every level the same way as 3Sum.`,
code:`def fourSum(nums, target):
    nums.sort()
    n = len(nums)
    result = []

    for a in range(n - 3):
        if a > 0 and nums[a] == nums[a - 1]:
            continue
        for b in range(a + 1, n - 2):
            if b > a + 1 and nums[b] == nums[b - 1]:
                continue
            left = b + 1
            right = n - 1
            while left < right:
                total = nums[a] + nums[b] + nums[left] + nums[right]
                if total < target:
                    left += 1
                elif total > target:
                    right -= 1
                else:
                    result.append([nums[a], nums[b], nums[left], nums[right]])
                    left += 1
                    right -= 1
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1

    return result`,
time:"Time O(n³). Space O(1) besides the output.",
quiz:[
 ["Why is the check 'b > a + 1' and not 'b > 0'?",["b must only skip duplicates within its own loop","b starts at 0","It prevents index errors"],0,"The first b for each a must always be tried. Only later b values that repeat the previous one are skipped."],
 ["What is the general k-Sum pattern?",["Fix k − 2 numbers with loops, then two pointers","Use k nested loops","Sort and binary search each number"],0,"Every extra number adds one loop on top of the two-pointer core, giving O(n^(k−1))."]]},

75: {key:false, unlocks:"",
idea:`Three regions: 0s at the front, 2s at the back, 1s in the middle. Keep three pointers: low (next spot for a 0), mid (the one we are looking at), high (next spot for a 2).
A 0 swaps to the front, a 2 swaps to the back, a 1 just stays. One pass, no counting.`,
code:`def sortColors(nums):
    low = 0
    mid = 0
    high = len(nums) - 1

    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:  # it is a 2
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1           # do NOT move mid here

    return nums`,
time:"Time O(n), one pass. Space O(1).",
quiz:[
 ["After swapping a 2 to the back, why don't we move mid?",["The number swapped in has not been checked yet","mid is already at the end","It would skip a 1"],0,"The value that came from high is unknown. We must look at it before moving on."],
 ["What is this algorithm called?",["Dutch National Flag","Kadane's algorithm","Quickselect"],0,"It is Dijkstra's Dutch National Flag partition, also used inside quicksort variants."]]},

42: {key:false, unlocks:"",
idea:`Water above a bar = (the shorter of the tallest bar on its left and the tallest bar on its right) − its own height.
With two pointers, whichever side has the lower wall is the limiting side. Its water is fully decided by its own running maximum, so process that side and move inward.`,
code:`def trap(height):
    left = 0
    right = len(height) - 1
    left_max = 0
    right_max = 0
    water = 0

    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1

    return water`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Water at a bar depends on…",["min(tallest left, tallest right) − its height","max(tallest left, tallest right) − its height","the next bar only"],0,"Water spills over the shorter wall, so the shorter of the two maximums is the water level."],
 ["Why is it safe to process the side with the smaller height?",["The other side is guaranteed to have a wall at least that tall","It is always the left side","Smaller bars hold no water"],0,"If height[left] < height[right], there is a right wall at least height[left] tall, so left_max alone decides the water on the left."]]},

206: {key:true, unlocks:"Reverse Linked List II (92), Palindrome Linked List (234), Reverse Nodes in k-Group (25), the linked-list half of LRU Cache",
idea:`A linked list node only knows the node after it. To reverse, every arrow must point backward.
Walk with three names: prev (already reversed part), current (the node we fix now), next_node (saved so we don't lose the rest). Flip current's arrow to prev, then step everything forward.`,
code:`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverseList(head):
    prev = None
    current = head

    while current:
        next_node = current.next   # save the rest of the list
        current.next = prev        # flip the arrow
        prev = current             # step forward
        current = next_node

    return prev                    # prev is the new head`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why do we save next_node before flipping?",["Flipping overwrites current.next, so we'd lose the rest","Python needs it for garbage collection","To count the nodes"],0,"After current.next = prev, the old next is gone unless we saved it first."],
 ["What is returned at the end?",["prev","current","head"],0,"When current becomes None, prev points at the old last node, which is the new head."]]},

141: {key:false, unlocks:"",
idea:`Two runners on a track: slow moves 1 step, fast moves 2. If the list ends, fast reaches the end and there is no cycle.
If there is a loop, fast gains one step per move on slow, so it must eventually land on slow.`,
code:`def hasCycle(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True

    return False`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why does fast always catch slow inside a loop?",["The gap shrinks by exactly 1 each step","Fast is twice as long","Slow stops moving"],0,"Each step the distance between them changes by 1, so it hits 0 instead of jumping over."],
 ["Why check 'fast and fast.next'?",["fast.next.next would crash on None","To make slow move","To skip the head"],0,"If the list ends, fast or fast.next is None and we must stop before reading .next of None."]]},

155: {key:false, unlocks:"",
idea:`The minimum can change every time you push or pop. Instead of searching, store the minimum WITH each item: each stack entry is (value, smallest value at this moment).
Popping removes both, so the minimum below is automatically correct.`,
code:`class MinStack:
    def __init__(self):
        self.stack = []  # each item is (value, min so far)

    def push(self, val):
        if self.stack:
            current_min = min(val, self.stack[-1][1])
        else:
            current_min = val
        self.stack.append((val, current_min))

    def pop(self):
        self.stack.pop()

    def top(self):
        return self.stack[-1][0]

    def getMin(self):
        return self.stack[-1][1]`,
time:"Every operation O(1). Space O(n).",
quiz:[
 ["Why store the minimum with every item instead of one variable?",["After a pop the old minimum must come back","It is faster to read","Python tuples are required"],0,"One variable cannot remember the previous minimum after the smallest item is popped."],
 ["Follow-up: make it thread-safe. What do you add?",["A lock around each operation","A second stack","A heap"],0,"Microsoft asked this in Oct 2026. Wrap each method's body in a lock so two threads can't interleave."]]},

739: {key:true, unlocks:"Largest Rectangle in Histogram, Next Greater Element (496, 503), Online Stock Span (901)",
idea:`For each day we want the next warmer day. The slow way looks ahead from every day.
Instead, keep a stack of days still WAITING for a warmer day. Their temperatures are decreasing from bottom to top. When a warmer day arrives, it answers every waiting day colder than it: pop them and record the gap.
This is the monotonic stack: each day is pushed once and popped once.`,
code:`def dailyTemperatures(temps):
    answer = [0] * len(temps)
    stack = []  # indexes of days still waiting for a warmer day

    for i in range(len(temps)):
        while stack and temps[i] > temps[stack[-1]]:
            j = stack.pop()
            answer[j] = i - j      # day i is warmer than day j
        stack.append(i)

    return answer`,
time:"Time O(n): each index is pushed and popped once. Space O(n).",
quiz:[
 ["Why is this O(n) even though there is a loop inside a loop?",["Each index is pushed once and popped once","The inner loop runs only once","Python optimizes it"],0,"Count total pops instead of loop nesting: at most n pops overall."],
 ["What do we store on the stack, and why?",["Indexes, so we can compute the day gap","Temperatures, to compare","Answers, to return them"],0,"With an index we can read the temperature AND compute i − j."]]},

84: {key:false, unlocks:"",
idea:`For each bar, the biggest rectangle using its full height stretches left and right until a shorter bar appears.
An increasing stack finds those walls: when a shorter bar arrives, the bar on top can't extend any further right. Its left wall is the bar now below it in the stack. Compute its area and pop.
Adding a 0 at the end forces every bar to be popped.`,
code:`def largestRectangleArea(heights):
    heights = heights + [0]   # sentinel to flush the stack
    stack = []                # indexes with increasing heights
    best = 0

    for i in range(len(heights)):
        while stack and heights[i] < heights[stack[-1]]:
            h = heights[stack.pop()]
            if stack:
                left = stack[-1] + 1
            else:
                left = 0
            width = i - left
            best = max(best, h * width)
        stack.append(i)

    return best`,
time:"Time O(n). Space O(n).",
quiz:[
 ["When a bar is popped, what is its right wall?",["The current bar i","The end of the array","The top of the stack"],0,"Bar i is the first shorter bar to the right, so the rectangle stops just before i."],
 ["Why append a 0 at the end?",["To pop every remaining bar","To avoid an empty list","To make heights even"],0,"A height-0 bar is shorter than everything, so it flushes the stack."]]},

33: {key:false, unlocks:"",
idea:`A rotated sorted array is two sorted pieces. When you look at the middle, at least ONE half is still perfectly sorted.
Check which half is sorted. If the target lies within that sorted half's range, search there; otherwise search the other half. Each step still throws away half.`,
code:`def search(nums, target):
    lo = 0
    hi = len(nums) - 1

    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid

        if nums[lo] <= nums[mid]:              # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                                  # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1

    return -1`,
time:"Time O(log n). Space O(1).",
quiz:[
 ["What fact makes binary search still work after rotation?",["One half around mid is always sorted","The array has no duplicates","The middle is the minimum"],0,"We can only trust a range check inside a sorted half, and one always exists."],
 ["If nums[lo] <= nums[mid], which half is sorted?",["The left half","The right half","Neither"],0,"No break between lo and mid means the left half rises normally."]]},

875: {key:false, unlocks:"",
idea:`We don't search the piles, we search the ANSWER: the eating speed. Speeds go from 1 to the biggest pile.
If Koko can finish at speed s, she can finish at any faster speed. That yes/no pattern (no, no, …, yes, yes) is sorted, so binary search finds the first yes.`,
code:`def minEatingSpeed(piles, h):
    lo = 1
    hi = max(piles)

    while lo < hi:
        speed = (lo + hi) // 2
        hours = 0
        for p in piles:
            hours += (p + speed - 1) // speed   # ceiling division
        if hours <= h:
            hi = speed          # works; try slower
        else:
            lo = speed + 1      # too slow

    return lo`,
time:"Time O(n log max_pile). Space O(1).",
quiz:[
 ["What does (p + speed − 1) // speed compute?",["p divided by speed, rounded up","p divided by speed, rounded down","p mod speed"],0,"A pile of 7 at speed 3 takes 3 hours, not 2. This is integer ceiling division."],
 ["Why is the answer space searchable with binary search?",["Feasibility is monotone in speed","Piles are sorted","h is small"],0,"Once a speed works, every faster speed works too."]]},

1011: {key:true, unlocks:"Koko Eating Bananas, Minimum Days to Make m Bouquets, Split Array Largest Sum (410), Magnetic Force (1552)",
idea:`Words like "minimum capacity such that…" are the signal. Guess a capacity and ask a yes/no question: can we ship everything in the allowed days?
Bigger capacity never hurts, so the answers look like no, no, no, yes, yes. Binary search the first yes.
Bounds: the ship must carry the heaviest package (low), and one ship carrying everything in one day is enough (high).`,
code:`def can_ship(weights, days, capacity):
    days_used = 1
    load = 0
    for w in weights:
        if load + w > capacity:   # start a new day
            days_used += 1
            load = 0
        load += w
    return days_used <= days

def shipWithinDays(weights, days):
    lo = max(weights)
    hi = sum(weights)

    while lo < hi:
        cap = (lo + hi) // 2
        if can_ship(weights, days, cap):
            hi = cap        # works, try smaller
        else:
            lo = cap + 1    # too small

    return lo`,
time:"Time O(n log(sum)). Space O(1).",
quiz:[
 ["Why is the lower bound max(weights) and not 1?",["The ship must fit the heaviest package","Binary search needs it","To make it faster only"],0,"Any capacity below the heaviest package can never work."],
 ["Which loop template is used here?",["lo < hi, hi = mid on success, lo = mid + 1 on failure","lo <= hi, return mid when equal","lo < hi, lo = mid on success"],0,"This template always ends with lo == hi pointing at the first value that works."]]},

1482: {key:false, unlocks:"",
idea:`Same as Capacity to Ship: binary search the day. On day d, a flower is open if bloomDay ≤ d.
Check: walk left to right counting runs of k adjacent open flowers. Each full run is one bouquet. Waiting longer never hurts, so it's monotone.`,
code:`def can_make(bloomDay, m, k, day):
    bouquets = 0
    streak = 0
    for b in bloomDay:
        if b <= day:
            streak += 1
            if streak == k:
                bouquets += 1
                streak = 0
        else:
            streak = 0
    return bouquets >= m

def minDays(bloomDay, m, k):
    if m * k > len(bloomDay):
        return -1
    lo = min(bloomDay)
    hi = max(bloomDay)
    while lo < hi:
        day = (lo + hi) // 2
        if can_make(bloomDay, m, k, day):
            hi = day
        else:
            lo = day + 1
    return lo`,
time:"Time O(n log(max day)). Space O(1).",
quiz:[
 ["When is the answer immediately −1?",["When m × k is more than the number of flowers","When k is 1","When the array is sorted"],0,"You cannot make m bouquets of k flowers from fewer than m × k flowers."],
 ["Why reset streak to 0 after a bouquet?",["Flowers can't be reused","The streak must be even","To save memory"],0,"Each flower belongs to at most one bouquet."]]},

102: {key:true, unlocks:"Right Side View (199), Zigzag Level Order (103), Average of Levels (637), every grid BFS",
idea:`BFS visits nodes level by level using a queue: first in, first out.
The trick for levels: at the start of each round, the queue holds exactly one level. Record its size, pop exactly that many, and push their children for the next round.`,
code:`from collections import deque

def levelOrder(root):
    if root is None:
        return []
    result = []
    queue = deque([root])

    while queue:
        level = []
        for _ in range(len(queue)):        # exactly one level
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)

    return result`,
time:"Time O(n). Space O(width of the tree).",
quiz:[
 ["Why save len(queue) before the inner loop?",["Children are added during the loop and belong to the next level","len() is slow","To skip empty nodes"],0,"range(len(queue)) is computed once, so only the current level is processed."],
 ["Why use deque instead of a list?",["popleft is O(1) on a deque, O(n) on a list","Lists can't hold nodes","deque sorts automatically"],0,"list.pop(0) shifts every element; deque removes from the front instantly."]]},

236: {key:true, unlocks:"Diameter of Binary Tree (543), Max Path Sum (124), All Nodes Distance K, Binary Tree Cameras",
idea:`Think about what each recursive call should RETURN: "did I find p or q in my subtree? Give it back."
If p shows up on the left and q on the right of a node, that node is where their paths split, so it is the answer. If only one side found something, pass that up.
This return-a-value-upward pattern is the heart of most tree problems.`,
code:`def lowestCommonAncestor(root, p, q):
    if root is None or root is p or root is q:
        return root

    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)

    if left and right:      # p and q are on different sides
        return root
    if left:
        return left
    return right`,
time:"Time O(n). Space O(height) for the recursion.",
quiz:[
 ["What does a call return when neither p nor q is below it?",["None","The root","The deepest node"],0,"An empty subtree or one without p or q returns None, which tells the parent 'nothing here'."],
 ["Why can we return early when root is p?",["If q is below p, p is still the LCA","p is always the root","It saves memory only"],0,"Either q is under p (so p is the answer) or q is elsewhere and the other side will report it."]]},

863: {key:false, unlocks:"",
idea:`Nodes at distance k are either BELOW the target or reached by going UP through ancestors and then down the other side.
Without a parent map, let the recursion report "how far am I from the target?" When an ancestor learns it is d away, it collects nodes k − d − 1 deep on its OTHER side.`,
code:`def distanceK(root, target, k):
    result = []

    def collect(node, depth):          # add nodes that are k away going down
        if node is None:
            return
        if depth == k:
            result.append(node.val)
            return
        collect(node.left, depth + 1)
        collect(node.right, depth + 1)

    def find(node):                    # returns distance to target, or -1
        if node is None:
            return -1
        if node is target:
            collect(node, 0)
            return 0
        left = find(node.left)
        if left != -1:
            dist = left + 1
            if dist == k:
                result.append(node.val)
            elif dist < k:
                collect(node.right, dist + 1)
            return dist
        right = find(node.right)
        if right != -1:
            dist = right + 1
            if dist == k:
                result.append(node.val)
            elif dist < k:
                collect(node.left, dist + 1)
            return dist
        return -1

    find(root)
    return result`,
time:"Time O(n). Space O(height).",
quiz:[
 ["When the target is in the LEFT subtree, which side do we collect from?",["The right side","The left side","Both sides"],0,"The left side already contains the target path; the new nodes are on the other branch."],
 ["What simpler approach did Amazon forbid here?",["Building a parent map and running BFS","Using recursion","Using a list"],0,"With parent pointers it becomes a plain graph BFS; without them you must pass distances up."]]},

297: {key:false, unlocks:"",
idea:`Write the tree in preorder (node, left, right) and write "#" for every empty spot. The "#" markers make the shape unambiguous.
To rebuild, read values in the same order: each value makes a node, then build its left subtree, then its right.`,
code:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Codec:
    def serialize(self, root):
        parts = []
        def walk(node):
            if node is None:
                parts.append("#")
                return
            parts.append(str(node.val))
            walk(node.left)
            walk(node.right)
        walk(root)
        return ",".join(parts)

    def deserialize(self, data):
        self.values = data.split(",")
        self.i = 0
        def build():
            val = self.values[self.i]
            self.i += 1
            if val == "#":
                return None
            node = TreeNode(int(val))
            node.left = build()
            node.right = build()
            return node
        return build()`,
time:"Time O(n) both ways. Space O(n).",
quiz:[
 ["Why do we need the '#' markers?",["Without them, different trees give the same string","To separate numbers","To mark the root"],0,"Preorder alone can't tell whether a child is left or right; empty markers fix the shape."],
 ["Why must deserialize read in the same order as serialize?",["Rebuilding mirrors the preorder walk","Strings must be sorted","It is faster"],0,"Node, then left, then right: the same recursion reads exactly what it wrote."]]},

347: {key:true, unlocks:"Kth Largest Element (215), Top K Frequent Words (692), K Closest Points (973), Merge k Sorted Lists",
idea:`Count each number with a dictionary. Then we want the k biggest counts, not a full sort.
Keep a min-heap of size k: the smallest of our current top-k sits on top. When the heap gets bigger than k, throw out the smallest. What remains are the k largest.`,
code:`import heapq

def topKFrequent(nums, k):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1

    heap = []  # (frequency, number); smallest frequency on top
    for num in count:
        heapq.heappush(heap, (count[num], num))
        if len(heap) > k:
            heapq.heappop(heap)      # drop the least frequent

    result = []
    for freq, num in heap:
        result.append(num)
    return result`,
time:"Time O(n log k). Space O(n).",
quiz:[
 ["Why a MIN-heap to find the LARGEST counts?",["The weakest member of the top k sits on top, ready to be removed","Python only has min-heaps, so it doesn't matter","Max-heaps are slower"],0,"Keeping k items and evicting the smallest leaves the k largest."],
 ["Follow-up: numbers arrive as a stream. What do you keep?",["The running count dictionary and the size-k heap","The whole list, re-sorted each time","Only the last k numbers"],0,"Amazon asked this follow-up in Aug–Oct 2026."]]},

23: {key:false, unlocks:"",
idea:`At every step the next node in the answer is the smallest head among the k lists. A min-heap gives the smallest of k items in log k time.
Put each list's head in the heap. Pop the smallest, attach it, and push that node's next.`,
code:`import heapq

def mergeKLists(lists):
    heap = []
    for i in range(len(lists)):
        if lists[i]:
            heapq.heappush(heap, (lists[i].val, i, lists[i]))

    dummy = ListNode(0)
    tail = dummy
    while heap:
        val, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))

    return dummy.next`,
time:"Time O(N log k) for N total nodes. Space O(k).",
quiz:[
 ["Why put i in the heap tuple?",["Breaks ties so Python never compares two nodes","To sort by list number","It is required by heapq"],0,"If two values are equal, Python compares the next item. Nodes can't be compared, but i can."],
 ["What is the dummy node for?",["Avoids a special case for the first node","It stores the answer length","It marks the end"],0,"We always attach to tail, and dummy.next is the real head at the end."]]},

295: {key:false, unlocks:"",
idea:`Split the numbers into a lower half and an upper half. The median sits at the boundary.
Lower half: a max-heap (Python fakes it with negative numbers). Upper half: a min-heap. Keep the sizes equal or the lower half one bigger.`,
code:`import heapq

class MedianFinder:
    def __init__(self):
        self.small = []  # lower half, stored as negatives (max-heap)
        self.large = []  # upper half (min-heap)

    def addNum(self, num):
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self):
        if len(self.small) > len(self.large):
            return -self.small[0]
        return (-self.small[0] + self.large[0]) / 2`,
time:"addNum O(log n), findMedian O(1).",
quiz:[
 ["Why store negatives in 'small'?",["heapq is a min-heap; negatives turn it into a max-heap","To save memory","Medians are negative"],0,"The largest number becomes the smallest negative, so it sits on top."],
 ["Why push into small and then move its top to large?",["It guarantees everything in small ≤ everything in large","It is faster","To keep large empty"],0,"Passing through small first means only the right number crosses over."]]},

767: {key:false, unlocks:"",
idea:`Greedy: always place the letter with the most copies left, but never the same letter twice in a row.
Use a max-heap of counts. After using a letter, hold it out for one turn, then put it back. If we run out of options early, it's impossible.`,
code:`import heapq

def reorganizeString(s):
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1

    heap = []
    for ch in count:
        heapq.heappush(heap, (-count[ch], ch))

    result = []
    waiting = None   # letter we just used, sitting out one turn
    while heap:
        neg, ch = heapq.heappop(heap)
        result.append(ch)
        if waiting:
            heapq.heappush(heap, waiting)
        if neg + 1 < 0:
            waiting = (neg + 1, ch)
        else:
            waiting = None

    if len(result) != len(s):
        return ""
    return "".join(result)`,
time:"Time O(n log a) where a is the alphabet size. Space O(a).",
quiz:[
 ["Why hold the last letter out for one turn?",["So it can't be placed twice in a row","To sort the output","To save heap space"],0,"It only comes back after a different letter is placed."],
 ["When is the task impossible?",["When one letter appears more than (n + 1) // 2 times","When the string has odd length","When there are only two letters"],0,"There aren't enough other letters to separate its copies."]]},

56: {key:true, unlocks:"Insert Interval (57), Non-overlapping Intervals, Meeting Rooms II, Pair Chain, Interval List Intersections (986)",
idea:`Sort intervals by start. Now any interval that overlaps the previous one must touch the LAST merged interval, so you only compare with that one.
If the new start ≤ the last end, stretch the last end. Otherwise, start a new merged interval.`,
code:`def merge(intervals):
    intervals.sort(key=lambda x: x[0])   # sort by start
    merged = []

    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)   # overlap: extend
        else:
            merged.append([start, end])               # no overlap

    return merged`,
time:"Time O(n log n) for sorting. Space O(n).",
quiz:[
 ["Why use max() when extending?",["The new interval may sit fully inside the old one","Ends are always increasing","To avoid negatives"],0,"[1,10] then [2,3]: the end must stay 10, not drop to 3."],
 ["Which sort key does merging need?",["Start time","End time","Length"],0,"Merging needs starts in order. 'Most non-overlapping' problems sort by end instead."]]},

253: {key:false, unlocks:"",
idea:`Rooms needed = the most meetings happening at the same moment. Sort by start time and keep a min-heap of end times for rooms in use.
For each meeting, if the earliest-ending room is free by now, reuse it (pop). Then add this meeting's end. The heap size is the room count.`,
code:`import heapq

def minMeetingRooms(intervals):
    intervals.sort(key=lambda x: x[0])
    ends = []  # end times of rooms in use

    for start, end in intervals:
        if ends and ends[0] <= start:
            heapq.heappop(ends)      # that room is free now
        heapq.heappush(ends, end)

    return len(ends)`,
time:"Time O(n log n). Space O(n).",
quiz:[
 ["Why compare with ends[0]?",["It's the room that frees up earliest","It's the latest meeting","It's sorted by start"],0,"If even the earliest-free room is busy, every room is busy."],
 ["What real problem used this same idea in 2026?",["Rippling's 'minimum drivers at any instant'","LRU Cache","Two Sum"],0,"Counting overlaps at a moment is the same as counting rooms."]]},

435: {key:false, unlocks:"",
idea:`To keep the MOST intervals, always keep the one that ends earliest. It leaves the most room for the rest.
Sort by end. Keep an interval if it starts at or after the last kept end. Answer = total − kept.`,
code:`def eraseOverlapIntervals(intervals):
    intervals.sort(key=lambda x: x[1])   # sort by end
    kept = 0
    last_end = float("-inf")

    for start, end in intervals:
        if start >= last_end:
            kept += 1
            last_end = end

    return len(intervals) - kept`,
time:"Time O(n log n). Space O(1).",
quiz:[
 ["Why sort by END here?",["Ending early leaves the most room for later intervals","Starts don't matter","It's required by Python"],0,"This is the classic activity-selection greedy."],
 ["Is [1,2] and [2,3] an overlap here?",["No, touching ends are fine","Yes","Only if they have the same length"],0,"The check is start >= last_end, so touching is allowed."]]},

646: {key:false, unlocks:"",
idea:`Same greedy as Non-overlapping Intervals. Sort pairs by their second number, then take every pair whose first number is strictly bigger than the last chosen end.`,
code:`def findLongestChain(pairs):
    pairs.sort(key=lambda x: x[1])
    count = 0
    last = float("-inf")

    for a, b in pairs:
        if a > last:
            count += 1
            last = b

    return count`,
time:"Time O(n log n). Space O(1).",
quiz:[
 ["Why '>' and not '>='?",["The chain needs b < c strictly","It's a typo","To skip duplicates"],0,"The problem defines a chain only when the next pair starts strictly after."],
 ["Which problem is this the same as?",["Non-overlapping Intervals","Merge Intervals","Two Sum"],0,"Both are 'keep the most intervals' with sort-by-end greedy."]]}
});
