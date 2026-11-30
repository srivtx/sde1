// Learn cards added in the coverage audit, blocks 01-07.
window.LEARN = window.LEARN || {};
Object.assign(window.LEARN, {

53: {key:true, unlocks:"Maximum Product Subarray, Maximum Sum Circular Subarray (918), Best Time to Buy and Sell Stock (121)",
idea:`Walk left to right and ask one question at each number: is it better to extend the subarray ending just before me, or start fresh here?
If the running sum has gone negative, carrying it only drags the next numbers down, so start fresh. That single choice is Kadane's algorithm, and it is really a tiny DP: best sum ending here = max(x, best ending before + x).`,
code:`def maxSubArray(nums):
    best = nums[0]
    current = 0          # best sum of a subarray that ends at this number
    for x in nums:
        current = max(x, current + x)   # extend, or start fresh at x
        best = max(best, current)
    return best`,
time:"Time O(n). Space O(1).",
quiz:[
 ["When does Kadane 'start fresh'?",["When the running sum before x is negative","When x is negative","When x is the biggest so far"],0,"A negative running sum can only make x + it smaller than x alone."],
 ["Why is best initialised to nums[0] and not 0?",["If every number is negative, the answer is negative","0 would be faster","nums[0] is always the answer"],0,"For [-3, -1], the answer is -1. Starting best at 0 would wrongly return 0."]]},

128: {key:false, unlocks:"",
idea:`Sorting would work but costs n log n. Instead, put every number in a set so 'is this number present?' is instant.
A number only starts a sequence if the number just below it is missing. From each start, count upward. Each number is counted from exactly one start, so the total work stays O(n).`,
code:`def longestConsecutive(nums):
    num_set = set(nums)
    best = 0
    for x in num_set:
        if x - 1 not in num_set:          # x is the start of a run
            length = 1
            while x + length in num_set:
                length += 1
            best = max(best, length)
    return best`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why check 'x − 1 not in num_set' first?",["So we only count upward from the start of each run","To skip negative numbers","To sort the set"],0,"Without it, every number would recount its whole run, giving O(n²)."],
 ["Why loop over num_set instead of nums?",["Duplicates in nums would repeat work","Sets are sorted","It's required"],0,"[1,1,1,...] would restart the same run many times."]]},

169: {key:false, unlocks:"",
idea:`The majority element appears more than half the time. Picture every other number as an opponent: pair one majority copy with one different number and remove both. The majority can never be fully cancelled out.
Boyer-Moore voting does this in one pass: keep a candidate and a count. Same number, count up. Different number, count down. When the count hits 0, pick the next number as the new candidate.`,
code:`def majorityElement(nums):
    candidate = None
    count = 0
    for x in nums:
        if count == 0:
            candidate = x
        if x == candidate:
            count += 1
        else:
            count -= 1
    return candidate`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why does the majority always survive?",["It has more copies than all other numbers together","It appears first","It's the biggest number"],0,"Every cancellation removes one majority copy and one other copy; the majority has more to spend."],
 ["If a majority is NOT guaranteed, what must you add?",["A second pass that counts the candidate","Sorting","A heap"],0,"Voting gives a candidate; only a count proves it's really over half."]]},

1094: {key:false, unlocks:"",
idea:`Adding passengers to every kilometre of each trip is slow. Instead, record only the CHANGES: +people where a trip starts and −people where it ends.
Walking left to right and adding up the changes rebuilds the real load at every point. This is the difference array, the reverse of a prefix sum, and it turns many range updates into O(1) each.`,
code:`def carPooling(trips, capacity):
    change = [0] * 1001        # change[t]: people getting on minus getting off at t
    for people, start, end in trips:
        change[start] += people
        change[end] -= people  # they leave at 'end'
    load = 0
    for t in range(1001):
        load += change[t]      # running total = people in the car now
        if load > capacity:
            return False
    return True`,
time:"Time O(n + max location). Space O(max location).",
quiz:[
 ["What turns the change array back into real loads?",["A running total (prefix sum)","Sorting it","Taking the maximum"],0,"Difference arrays and prefix sums undo each other."],
 ["Why subtract at 'end' and not 'end + 1'?",["Passengers get off at 'end', so they don't count there","It's a typo","To save memory"],0,"In this problem the drop-off point is free again. In other problems the range is inclusive, so check the wording."]]},

41: {key:false, unlocks:"",
idea:`The answer must be between 1 and n + 1, because n numbers can fill at most the spots 1..n. So we only care about those values.
Use the array itself as the hash table: put value v at index v − 1 by swapping. After that, the first index i where nums[i] isn't i + 1 gives the missing number. This is 'cyclic sort', and it gets O(1) extra space.`,
code:`def firstMissingPositive(nums):
    n = len(nums)
    i = 0
    while i < n:
        v = nums[i]
        # v belongs at index v - 1, if it's in range and not already there
        if 1 <= v <= n and nums[v - 1] != v:
            nums[i], nums[v - 1] = nums[v - 1], nums[i]
        else:
            i += 1
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
time:"Time O(n): each swap puts one number in its final place. Space O(1).",
quiz:[
 ["Why is the answer at most n + 1?",["n numbers can cover at most 1..n","The array is sorted","Negative numbers are ignored"],0,"If 1..n are all present, the answer is n + 1."],
 ["Why check nums[v − 1] != v before swapping?",["Duplicates would swap forever","To skip zeros","It's faster"],0,"If the correct spot already holds v, swapping two equal values never ends."]]},

31: {key:false, unlocks:"",
idea:`To get the next bigger arrangement, change the digits as far RIGHT as possible.
From the right, find the first spot i where nums[i] < nums[i + 1]. Everything after i is falling, so it's already the biggest it can be. Swap nums[i] with the smallest bigger number to its right, then reverse the tail so it becomes the smallest order.`,
code:`def nextPermutation(nums):
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1                      # find the first drop from the right
    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1                  # smallest number on the right that is bigger
        nums[i], nums[j] = nums[j], nums[i]
    left = i + 1                    # reverse the falling tail
    right = len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums`,
time:"Time O(n). Space O(1).",
quiz:[
 ["What if no drop is found (i becomes −1)?",["The array is the largest order, so reversing gives the smallest","Return the same array","Raise an error"],0,"[3,2,1] wraps around to [1,2,3]."],
 ["Why reverse the tail instead of sorting it?",["The tail is already falling, so reversing sorts it in O(n)","Reversing is required by the problem","Sorting would change i"],0,"After the swap the tail is still in falling order."]]},

912: {key:false, unlocks:"",
idea:`Merge sort: a list of one item is already sorted. Split the list in half, sort each half, then merge two sorted lists by repeatedly taking the smaller front item.
There are about log n levels of splitting and each level does O(n) merging work. Interviewers (and Indian OAs) love the variation 'count inversions', which counts pairs during the merge step.`,
code:`def sortArray(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = sortArray(nums[:mid])
    right = sortArray(nums[mid:])

    merged = []
    i = 0
    j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])          # add whatever is left over
    merged.extend(right[j:])
    return merged`,
time:"Time O(n log n) always. Space O(n).",
quiz:[
 ["Why is merge sort O(n log n) even in the worst case?",["The split is always exactly in half","It never compares numbers","It uses a heap"],0,"Quicksort can hit O(n²) on bad pivots; merge sort's split never depends on the data."],
 ["How would you count inversions with it?",["When right[j] is taken, add the number of items left in 'left'","Count the swaps of bubble sort","Count equal pairs"],0,"Every remaining left item is bigger than right[j] and comes before it."]]},

567: {key:false, unlocks:"",
idea:`A permutation of s1 is any window of s2 with the same letter counts as s1. The window size never changes, so slide a FIXED window of length len(s1).
Keep a count array of 26 letters for the window. Each step adds the new letter and removes the one that fell off the left. If the two count arrays match, you found it.`,
code:`def checkInclusion(s1, s2):
    k = len(s1)
    if k > len(s2):
        return False
    need = [0] * 26
    window = [0] * 26
    for ch in s1:
        need[ord(ch) - ord("a")] += 1

    for i in range(len(s2)):
        window[ord(s2[i]) - ord("a")] += 1           # letter enters
        if i >= k:
            window[ord(s2[i - k]) - ord("a")] -= 1   # letter leaves
        if window == need:
            return True
    return False`,
time:"Time O(26 × n), which is O(n). Space O(1).",
quiz:[
 ["Which letter leaves the window at step i?",["s2[i − k]","s2[i − 1]","s2[0]"],0,"The window covers s2[i − k + 1 .. i], so s2[i − k] just dropped out."],
 ["Why is comparing two 26-length arrays still 'O(n)'?",["26 is a constant","Python makes it free","Arrays are sorted"],0,"Constant work per step keeps it linear."]]},

438: {key:false, unlocks:"",
idea:`Exactly Permutation in String, except you don't stop at the first match. Every time the fixed-size window's counts equal p's counts, record where the window starts.`,
code:`def findAnagrams(s, p):
    k = len(p)
    need = [0] * 26
    window = [0] * 26
    for ch in p:
        need[ord(ch) - ord("a")] += 1

    result = []
    for i in range(len(s)):
        window[ord(s[i]) - ord("a")] += 1
        if i >= k:
            window[ord(s[i - k]) - ord("a")] -= 1
        if i >= k - 1 and window == need:
            result.append(i - k + 1)      # the window's start index
    return result`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Where does the window start when it ends at index i?",["i − k + 1","i − k","i"],0,"A window of k letters ending at i begins k − 1 positions earlier."],
 ["What's the one change from Permutation in String?",["Collect every match instead of returning at the first","Use a variable window","Sort the letters"],0,"Same window, different output."]]},

424: {key:false, unlocks:"",
idea:`In a window, the cheapest way to make every letter the same is to keep the most common letter and change the rest. Changes needed = window size − count of the top letter.
If that's more than k, the window is invalid: shrink from the left. A subtle trick: 'top' never needs to go down. A smaller top can't produce a bigger answer, so a stale top is harmless.`,
code:`def characterReplacement(s, k):
    count = {}
    left = 0
    top = 0          # highest count of a single letter seen in a window
    best = 0
    for right in range(len(s)):
        ch = s[right]
        count[ch] = count.get(ch, 0) + 1
        top = max(top, count[ch])
        while (right - left + 1) - top > k:   # too many letters to change
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
time:"Time O(n). Space O(26).",
quiz:[
 ["How many letters must change inside a window?",["Window size minus the most common letter's count","The number of distinct letters","k"],0,"Keep the majority letter, change the others."],
 ["Why is it fine never to decrease 'top'?",["The answer only grows when a new, higher top appears","top is always correct anyway","It's a bug that passes tests"],0,"A window is only recorded as best when it's genuinely valid with a real top."]]},

209: {key:false, unlocks:"",
idea:`All numbers are positive, so growing the window always increases the sum and shrinking always decreases it. That 'monotone' behaviour is what makes a sliding window correct.
Grow right until the sum reaches the target. Then, while it still reaches the target, record the length and shrink from the left to find the shortest.`,
code:`def minSubArrayLen(target, nums):
    left = 0
    total = 0
    best = float("inf")
    for right in range(len(nums)):
        total += nums[right]
        while total >= target:            # valid: try to make it shorter
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    if best == float("inf"):
        return 0
    return best`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why does this window need positive numbers?",["Shrinking must always lower the sum","Negative numbers can't be added","It's faster"],0,"With negatives, use prefix sums plus a monotonic deque (LC 862)."],
 ["Shortest window: shrink while valid or while invalid?",["While valid","While invalid","Never"],0,"Shortest-window problems shrink while valid. Longest-window problems shrink while invalid."]]},

930: {key:false, unlocks:"",
idea:`Counting windows with sum EXACTLY k is awkward for a sliding window, but counting sum AT MOST k is easy: for each right end, every start from left to right works, which is right − left + 1 windows.
Then exactly(k) = atMost(k) − atMost(k − 1). This subtraction trick also solves 'subarrays with exactly K distinct' (992) and 'count nice subarrays' (1248).`,
code:`def at_most(nums, goal):
    if goal < 0:
        return 0
    left = 0
    total = 0
    count = 0
    for right in range(len(nums)):
        total += nums[right]
        while total > goal:
            total -= nums[left]
            left += 1
        count += right - left + 1      # windows ending at right
    return count

def numSubarraysWithSum(nums, goal):
    return at_most(nums, goal) - at_most(nums, goal - 1)`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why add right − left + 1 each step?",["Every start from left to right gives a valid window ending at right","It's the window's sum","It counts ones"],0,"If the longest valid window is [left, right], all shorter ones ending at right are valid too."],
 ["What else does 'exactly = atMost(k) − atMost(k − 1)' solve?",["Subarrays with exactly K distinct integers","Two Sum","Merge Intervals"],0,"Any 'exactly K' count where 'at most K' is a clean window."]]},

167: {key:false, unlocks:"",
idea:`The array is sorted, so you don't need a dictionary. Put one pointer at each end. If the sum is too small, the only way up is to move the left pointer right; if too big, move the right pointer left.
Each move throws away a number that can't be part of any answer, so one pass is enough with O(1) memory.`,
code:`def twoSum(numbers, target):
    left = 0
    right = len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left + 1, right + 1]   # this problem uses 1-based indexes
        if total < target:
            left += 1
        else:
            right -= 1
    return []`,
time:"Time O(n). Space O(1).",
quiz:[
 ["If the sum is too small, why is it safe to drop numbers[left]?",["Even with the biggest partner it's too small","It's a duplicate","It's negative"],0,"numbers[right] is the largest remaining, and the sum still falls short."],
 ["What does sorting buy you over Two Sum's dictionary?",["O(1) extra memory","Faster lookups","Fewer comparisons always"],0,"Same O(n) time without storing anything."]]},

11: {key:false, unlocks:"",
idea:`Water held = (shorter wall) × (distance). Start with the widest container, both ends.
Now move the SHORTER wall inward. Moving the taller wall can never help: the width shrinks and the height is still capped by the short wall. Only replacing the short wall might find something taller.`,
code:`def maxArea(height):
    left = 0
    right = len(height) - 1
    best = 0
    while left < right:
        h = min(height[left], height[right])
        best = max(best, h * (right - left))
        if height[left] < height[right]:
            left += 1        # the short wall limits us, so replace it
        else:
            right -= 1
    return best`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why move the shorter wall?",["Keeping it caps every narrower container at its height","The taller wall is always wrong","To keep the width"],0,"Every container using the short wall and a closer partner is worse, so we can skip them all."],
 ["How is this different from Trapping Rain Water?",["It's one container between two walls, not water above every bar","It's the same problem","It uses a stack"],0,"Same pointers, different question."]]},

20: {key:true, unlocks:"Decode String, Basic Calculator II, Longest Valid Parentheses (32), Remove Invalid Parentheses (301)",
idea:`The bracket that must close next is always the most recent one still open. 'Most recent first' is exactly what a stack gives you.
Push every opening bracket. For a closing bracket, the top of the stack must be its matching opener; pop it. At the end, nothing should be left open.`,
code:`def isValid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:                       # a closing bracket
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)
    return len(stack) == 0`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why check 'not stack' before reading stack[-1]?",["A closing bracket might come with nothing open","To save memory","Stacks can't be empty"],0,"For ')' alone, stack[-1] would crash."],
 ["Why return len(stack) == 0 at the end?",["Leftover openers like '((' are never closed","To count pairs","It's always True"],0,"Every opener needs a closer."]]},

232: {key:false, unlocks:"",
idea:`A stack reverses order. Reverse twice and you get the original order back, which is queue order.
Push into 'inbox'. To pop, take from 'outbox'; only when outbox is empty, pour everything from inbox into it. Each item moves at most once, so each operation is O(1) on average (amortized).`,
code:`class MyQueue:
    def __init__(self):
        self.inbox = []
        self.outbox = []

    def push(self, x):
        self.inbox.append(x)

    def _move(self):
        if not self.outbox:             # refill only when empty
            while self.inbox:
                self.outbox.append(self.inbox.pop())

    def pop(self):
        self._move()
        return self.outbox.pop()

    def peek(self):
        self._move()
        return self.outbox[-1]

    def empty(self):
        return not self.inbox and not self.outbox`,
time:"Amortized O(1) per operation.",
quiz:[
 ["Why only refill outbox when it's empty?",["Refilling early would put newer items above older ones","It's faster to type","Stacks have a size limit"],0,"Older items must leave first."],
 ["What does 'amortized O(1)' mean here?",["One pop can be slow, but the average over many is O(1)","Every call is exactly O(1)","It's O(n) always"],0,"Each item is moved once in its life, so the total cost is O(n) for n operations."]]},

394: {key:false, unlocks:"",
idea:`'3[a2[c]]' is nested, and nesting is a stack problem. When you see '[', save what you've built so far and the repeat count, then start fresh inside.
When you see ']', the inside is finished: pop the saved text and count, and attach inside × count to the saved text.`,
code:`def decodeString(s):
    stack = []        # saved (text before '[', repeat count)
    text = ""
    num = 0
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)      # numbers can have several digits
        elif ch == "[":
            stack.append((text, num))
            text = ""
            num = 0
        elif ch == "]":
            prev_text, times = stack.pop()
            text = prev_text + text * times
        else:
            text += ch
    return text`,
time:"Time O(length of the output). Space O(nesting depth plus output).",
quiz:[
 ["Why num = num * 10 + int(ch)?",["Repeat counts like 12 have more than one digit","To convert letters","It's a hash"],0,"Reading '1' then '2' must give 12."],
 ["What's pushed at '['?",["The text so far and the repeat count","Only the count","The whole string"],0,"Both are needed to rebuild the outer level at ']'."]]},

227: {key:false, unlocks:"",
idea:`* and / must happen before + and −. Read the numbers left to right and keep a stack of terms that will be ADDED at the end.
When a number finishes, look at the operator before it: + pushes it, − pushes its negative, * and / combine it with the top term right away. Summing the stack gives the answer.`,
code:`def calculate(s):
    stack = []
    num = 0
    op = "+"                # the operator before the current number
    s = s + "+"             # sentinel so the last number is processed
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch in "+-*/":
            if op == "+":
                stack.append(num)
            elif op == "-":
                stack.append(-num)
            elif op == "*":
                stack.append(stack.pop() * num)
            else:
                stack.append(int(stack.pop() / num))   # round toward zero
            op = ch
            num = 0
    return sum(stack)`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why does * combine with the top of the stack immediately?",["It has higher priority than + and −","The stack is sorted","To save memory"],0,"2+3*4: 3 and 4 combine first, then 2 is added."],
 ["Why int(a / b) instead of a // b?",["// rounds down, but the problem rounds toward zero","// is slower","They're the same"],0,"-7 // 2 is -4, but the expected answer is -3."]]},

402: {key:false, unlocks:"",
idea:`A number is smaller when its LEFTMOST digits are smaller. So whenever a bigger digit sits right before a smaller one, removing the bigger one helps the most.
Use an increasing stack: while the new digit is smaller than the top and you still have removals left, pop. Leftover removals come off the end. Strip leading zeros.`,
code:`def removeKdigits(num, k):
    stack = []
    for d in num:
        while k > 0 and stack and stack[-1] > d:
            stack.pop()             # a bigger digit before a smaller one: remove it
            k -= 1
        stack.append(d)
    while k > 0:                    # still need removals: drop from the end
        stack.pop()
        k -= 1
    result = "".join(stack).lstrip("0")
    if result == "":
        return "0"
    return result`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why remove from the end when k is left over?",["The stack is increasing, so the biggest digits are at the end","The end is always zero","To keep the length"],0,"In an increasing sequence, the last digits matter least and are the largest."],
 ["Which earlier problem uses the same stack idea?",["Daily Temperatures","Two Sum","Coin Change"],0,"Both pop while the new item beats the top."]]},

907: {key:false, unlocks:"",
idea:`Instead of listing every subarray, flip it: how many subarrays have arr[i] as their minimum? Then arr[i] contributes arr[i] × that count.
The count = (choices for the start) × (choices for the end). The start can go left until a smaller number appears; the end can go right until a smaller one appears. Monotonic stacks find both walls. This 'contribution technique' solves many 'sum over all subarrays' problems.`,
code:`def sumSubarrayMins(arr):
    MOD = 10**9 + 7
    n = len(arr)
    left = [0] * n     # how many starts make arr[i] the minimum
    right = [0] * n    # how many ends make arr[i] the minimum

    stack = []
    for i in range(n):
        while stack and arr[stack[-1]] > arr[i]:
            stack.pop()
        if stack:
            left[i] = i - stack[-1]
        else:
            left[i] = i + 1
        stack.append(i)

    stack = []
    for i in range(n - 1, -1, -1):
        while stack and arr[stack[-1]] >= arr[i]:   # >= here, > above: ties counted once
            stack.pop()
        if stack:
            right[i] = stack[-1] - i
        else:
            right[i] = n - i
        stack.append(i)

    total = 0
    for i in range(n):
        total += arr[i] * left[i] * right[i]
    return total % MOD`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why does one loop use > and the other >=?",["So a subarray with equal minimums is counted for exactly one of them","To skip duplicates entirely","It's a typo"],0,"Without the asymmetry, [2,2] would count the subarray [2,2] twice."],
 ["What is the 'contribution technique'?",["Count how many subarrays each element is responsible for","Sort then sum","Try every subarray"],0,"It turns an O(n²) enumeration into O(n)."]]},

239: {key:true, unlocks:"Shortest Subarray with Sum at Least K (862), Constrained Subsequence Sum (1425), Jump Game VI (1696)",
idea:`We need the max of every window of size k. Keep a deque of indexes whose values go DOWN from front to back. The front is always the current window's max.
When a new number arrives, any smaller number behind it can never be a max again (the new one is bigger and stays longer), so pop them. Also drop the front once it slides out of the window.`,
code:`from collections import deque

def maxSlidingWindow(nums, k):
    dq = deque()       # indexes; values decrease from front to back
    result = []
    for i in range(len(nums)):
        while dq and nums[dq[-1]] <= nums[i]:
            dq.pop()               # can never be the max again
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()           # front has left the window
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result`,
time:"Time O(n): each index enters and leaves once. Space O(k).",
quiz:[
 ["Why can smaller numbers behind the new one be thrown away?",["The new number is bigger and leaves the window later","They're duplicates","The deque is full"],0,"They'll never be the max of any future window."],
 ["Why store indexes, not values?",["To know when the front slides out of the window","Values can repeat","It's faster"],0,"dq[0] <= i − k needs the position."]]},

21: {key:true, unlocks:"Merge k Sorted Lists, Reorder List, Sort List (148), merge sort on linked lists",
idea:`Both lists are sorted, so the next node of the answer is always the smaller of the two fronts. Take it, advance that list, repeat.
A dummy node at the start removes the 'is this the first node?' special case: you always attach to tail, and dummy.next is the real head.`,
code:`def mergeTwoLists(a, b):
    dummy = ListNode(0)
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    if a:
        tail.next = a          # attach whatever is left
    else:
        tail.next = b
    return dummy.next`,
time:"Time O(n + m). Space O(1).",
quiz:[
 ["What problem does the dummy node solve?",["The head of the answer isn't known yet","It stores the length","It marks the end"],0,"Without it you'd need an if for the very first node."],
 ["Why can we attach the leftover list in one step?",["It's already sorted and linked","It's always empty","Python copies it"],0,"No more comparisons are needed."]]},

19: {key:false, unlocks:"",
idea:`We don't know the length, but we can create a gap. Move a 'fast' pointer n steps ahead, then move both together. When fast reaches the last node, 'slow' sits just before the node to remove.
Starting both at a dummy node handles removing the head itself.`,
code:`def removeNthFromEnd(head, n):
    dummy = ListNode(0, head)
    fast = dummy
    slow = dummy
    for _ in range(n):
        fast = fast.next           # fast is now n nodes ahead
    while fast.next:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next     # skip the node to remove
    return dummy.next`,
time:"Time O(length), one pass. Space O(1).",
quiz:[
 ["Why start at a dummy node?",["Removing the head needs a node before it","To count nodes","It's faster"],0,"With n equal to the length, slow must stop before the head."],
 ["What stays constant while both pointers move?",["The gap of n nodes between them","Their values","The list length"],0,"That gap is what places slow correctly."]]},

142: {key:true, unlocks:"Find the Duplicate Number, Happy Number (202), Circular Array Loop (457)",
idea:`Phase 1 is Linked List Cycle: slow and fast meet somewhere inside the loop.
Phase 2 is the surprising part: put one pointer back at the head and move both ONE step at a time. They meet exactly at the cycle's start. Reason: if the start is a steps from the head, the meeting point is also a steps (plus whole loops) before the start, going forward.`,
code:`def detectCycle(head):
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            p = head                 # phase 2
            while p is not slow:
                p = p.next
                slow = slow.next
            return p                 # start of the cycle
    return None`,
time:"Time O(n). Space O(1).",
quiz:[
 ["In phase 2, how fast do both pointers move?",["One step each","Two steps each","One and two"],0,"Equal speed is what makes them meet at the start."],
 ["What's the O(n)-space alternative?",["Store visited nodes in a set","Sort the list","Reverse it"],0,"The first node you see twice is the start. Floyd gets O(1) space."]]},

287: {key:false, unlocks:"",
idea:`Values are 1..n in an array of size n + 1, so treat each index as a node with an arrow to nums[i]. Two indexes point at the duplicate value, so the arrows form a linked list with a cycle, and the cycle starts at the duplicate.
That turns the problem into Linked List Cycle II, without changing the array and with O(1) memory.`,
code:`def findDuplicate(nums):
    slow = 0
    fast = 0
    while True:
        slow = nums[slow]            # one step
        fast = nums[nums[fast]]      # two steps
        if slow == fast:
            break
    p = 0                            # phase 2: find where the cycle starts
    while p != slow:
        p = nums[p]
        slow = nums[slow]
    return p`,
time:"Time O(n). Space O(1). The array is not modified.",
quiz:[
 ["Why does a cycle exist?",["Two indexes point to the same value","The array is sorted","n is even"],0,"A node with two incoming arrows is where a cycle begins."],
 ["Why start at index 0?",["No value is 0, so nothing points back to it, making it a clean head","It's the duplicate","Index 0 is the largest"],0,"Values are 1..n, so 0 is outside the cycle."]]},

2: {key:false, unlocks:"",
idea:`The digits are stored in reverse, so the head is the ones digit, which is exactly where school addition starts.
Add digit by digit with a carry. Keep going while either list has digits OR there's a carry left (99 + 1 needs an extra digit).`,
code:`def addTwoNumbers(a, b):
    dummy = ListNode(0)
    tail = dummy
    carry = 0
    while a or b or carry:
        total = carry
        if a:
            total += a.val
            a = a.next
        if b:
            total += b.val
            b = b.next
        carry = total // 10
        tail.next = ListNode(total % 10)
        tail = tail.next
    return dummy.next`,
time:"Time O(max(n, m)). Space O(max(n, m)) for the result.",
quiz:[
 ["Why is 'or carry' in the loop condition?",["A final carry adds one more digit","To skip zeros","To end early"],0,"5 + 5 = 10 needs two nodes."],
 ["Follow-up: digits are stored most-significant first. What changes?",["Use stacks (or reverse the lists) to add from the end","Nothing","Sort the lists"],0,"That's LC 445."]]},

143: {key:false, unlocks:"",
idea:`L0 → Ln → L1 → Ln−1 … needs the end of the list in reverse order. Combine three moves you already know:
1. find the middle with slow/fast pointers, 2. reverse the second half, 3. weave the two halves together. Interviewers ask this to see if you can compose patterns.`,
code:`def reorderList(head):
    if head is None or head.next is None:
        return
    slow = head                            # 1. find the middle
    fast = head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next

    second = slow.next                     # 2. reverse the second half
    slow.next = None
    prev = None
    while second:
        nxt = second.next
        second.next = prev
        prev = second
        second = nxt

    first = head                           # 3. weave them together
    second = prev
    while second:
        n1 = first.next
        n2 = second.next
        first.next = second
        second.next = n1
        first = n1
        second = n2`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why set slow.next = None?",["To cut the list into two separate halves","To delete the middle","To mark visited"],0,"Otherwise the first half still runs into the second."],
 ["Which three earlier problems are combined here?",["Middle of list, Reverse Linked List, Merge Two Lists","Two Sum, 3Sum, 4Sum","LRU, LFU, Min Stack"],0,"Composition is the point of this problem."]]},

25: {key:false, unlocks:"",
idea:`Reverse Linked List, but in blocks of k, leaving a short last block alone.
For each block: check that k nodes exist, reverse them, then reconnect. The node before the block (group_prev) must point to the block's new head, and the block's old head (now its tail) becomes the next group_prev. A dummy node makes the first block like all others.`,
code:`def reverseKGroup(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev                 # find the k-th node of this block
        for _ in range(k):
            kth = kth.next
            if kth is None:
                return dummy.next        # fewer than k left: done
        group_next = kth.next

        prev = group_next                # reverse the block
        current = group_prev.next
        while current is not group_next:
            nxt = current.next
            current.next = prev
            prev = current
            current = nxt

        old_head = group_prev.next       # now the block's tail
        group_prev.next = kth            # connect to the new head
        group_prev = old_head`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why start 'prev' at group_next instead of None?",["The reversed block's tail must link to the rest of the list","To save memory","None would loop forever"],0,"The block's last node should point onward, not to None."],
 ["After reversing, what becomes the next group_prev?",["The block's old head, which is now its tail","kth","dummy"],0,"The next block hangs off this block's tail."]]},

704: {key:true, unlocks:"Find First and Last Position, Search Insert Position (35), Find Minimum in Rotated Array, Find Peak Element, answer-space search",
idea:`In a sorted list, one comparison with the middle tells you which half can't contain the target. Throw that half away and repeat. n, n/2, n/4 … reaches 1 in about log₂(n) steps.
Get this template exact: lo <= hi, and move lo = mid + 1 or hi = mid − 1 so the range always shrinks.`,
code:`def search(nums, target):
    lo = 0
    hi = len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1      # target is to the right
        else:
            hi = mid - 1      # target is to the left
    return -1`,
time:"Time O(log n). Space O(1).",
quiz:[
 ["Why lo = mid + 1 and not lo = mid?",["mid was already checked, and lo = mid can loop forever","It's faster","To skip duplicates"],0,"With lo = hi − 1, mid = lo, and lo = mid would never move."],
 ["How many steps for a million items?",["About 20","About 1,000","About 500,000"],0,"2²⁰ is about a million."]]},

34: {key:false, unlocks:"",
idea:`Write one helper, lower_bound: the first index whose value is >= target. Then the first position of target is lower_bound(target), and the last is lower_bound(target + 1) − 1.
lower_bound uses the half-open template: hi starts at len(nums), and when nums[mid] >= target you keep mid as a candidate (hi = mid).`,
code:`def lower_bound(nums, target):
    # first index with nums[i] >= target (len(nums) if none)
    lo = 0
    hi = len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo

def searchRange(nums, target):
    start = lower_bound(nums, target)
    if start == len(nums) or nums[start] != target:
        return [-1, -1]
    end = lower_bound(nums, target + 1) - 1
    return [start, end]`,
time:"Time O(log n). Space O(1).",
quiz:[
 ["Why does hi start at len(nums), not len(nums) − 1?",["The answer can be 'past the end' when every value is smaller","To avoid errors","It's the same thing"],0,"lower_bound of 10 in [1,2,3] is 3."],
 ["How do you get the LAST position from lower_bound?",["lower_bound(target + 1) − 1","lower_bound(target) + 1","Search backwards"],0,"The first value bigger than target sits right after the last target."]]},

153: {key:false, unlocks:"",
idea:`Compare the middle with the RIGHT end. If nums[mid] > nums[hi], the drop (and the minimum) is strictly to the right of mid. Otherwise mid..hi is sorted, so the minimum is mid or to its left.
Shrink until one index is left. Using lo < hi with hi = mid keeps mid as a candidate.`,
code:`def findMin(nums):
    lo = 0
    hi = len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1        # the drop is to the right of mid
        else:
            hi = mid            # mid could be the minimum
    return nums[lo]`,
time:"Time O(log n). Space O(1).",
quiz:[
 ["Why compare with nums[hi] and not nums[lo]?",["nums[hi] cleanly tells which side the drop is on","nums[lo] is always smaller","It's random"],0,"Comparing with nums[lo] fails when the array isn't rotated at all."],
 ["Why hi = mid and not hi = mid − 1?",["mid itself may be the minimum","To avoid loops","Both work"],0,"We can only discard what we've proven isn't the answer."]]},

162: {key:false, unlocks:"",
idea:`The array isn't sorted, but binary search still works because of SLOPE. If nums[mid] < nums[mid + 1], you're walking uphill, and a peak must exist to the right (the edges count as −infinity). Otherwise, a peak is at mid or to its left.
Binary search needs a rule for which half is safe to keep, not necessarily a sorted array.`,
code:`def findPeakElement(nums):
    lo = 0
    hi = len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1        # uphill: a peak is to the right
        else:
            hi = mid            # downhill: mid or something left is a peak
    return lo`,
time:"Time O(log n). Space O(1).",
quiz:[
 ["Why must a peak exist to the right when going uphill?",["The values must eventually come down, since past the end counts as −infinity","The array is sorted","Peaks are always on the right"],0,"Keep climbing and you'll hit a top."],
 ["What is the general lesson?",["Binary search needs a safe half to discard, not a sorted array","Always sort first","Peaks need linear search"],0,"Same idea powers answer-space search."]]},

240: {key:false, unlocks:"",
idea:`Rows go up left to right, columns go up top to bottom. Start at the TOP-RIGHT corner: there, moving left makes values smaller and moving down makes them bigger, like a binary search tree.
If the value is too big, the whole column below it is bigger too, so drop the column. If too small, drop the row. Each step removes a row or a column.`,
code:`def searchMatrix(matrix, target):
    row = 0
    col = len(matrix[0]) - 1          # top-right corner
    while row < len(matrix) and col >= 0:
        value = matrix[row][col]
        if value == target:
            return True
        if value > target:
            col -= 1                  # this column below is even bigger
        else:
            row += 1                  # this row to the left is even smaller
    return False`,
time:"Time O(rows + cols). Space O(1).",
quiz:[
 ["Why not start at the top-left?",["Both moves increase the value there, so there's no decision","It's out of bounds","It's slower but works"],0,"The corner must have one 'smaller' and one 'bigger' direction."],
 ["How is this different from Search a 2D Matrix I (74)?",["In 74 each row starts after the previous ends, so it's one sorted list","They're the same","74 is unsorted"],0,"74 is plain binary search on a flattened array."]]},

104: {key:false, unlocks:"",
idea:`Trust the recursion: the depth of a tree is 1 (this node) plus the deeper of its two subtrees. An empty tree has depth 0.
This 'ask the children, combine their answers' shape is the base for Diameter, Balanced Tree and Max Path Sum.`,
code:`def maxDepth(root):
    if root is None:
        return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
time:"Time O(n). Space O(height) for recursion.",
quiz:[
 ["What does an empty tree return?",["0","1","None"],0,"The base case anchors every other answer."],
 ["How would you do it without recursion?",["BFS and count the levels","Sort the nodes","Use a heap"],0,"Level order traversal counts levels directly."]]},

543: {key:true, unlocks:"Binary Tree Maximum Path Sum, Longest Univalue Path (687), Longest Path With Different Adjacent Characters (2246)",
idea:`The longest path bends at some node: it goes down the left side and down the right side. Its length there = left height + right height.
So one DFS does two jobs: it RETURNS the height to the parent (a path can only continue down one side), and it UPDATES a global best with left + right (the path that bends here). Returning one thing while recording another is the core trick.`,
code:`def diameterOfBinaryTree(root):
    best = [0]                         # list so the inner function can update it
    def height(node):
        if node is None:
            return 0
        left = height(node.left)
        right = height(node.right)
        best[0] = max(best[0], left + right)   # path that bends here
        return 1 + max(left, right)            # what the parent can extend
    height(root)
    return best[0]`,
time:"Time O(n). Space O(height).",
quiz:[
 ["Why does the function return max(left, right) and not left + right?",["A parent can extend only one branch","It's smaller","Both are the same"],0,"A path can't go down two branches and then up."],
 ["Must the longest path pass through the root?",["No, that's why we check every node","Yes, always","Only in balanced trees"],0,"It can bend deep inside one subtree."]]},

124: {key:false, unlocks:"",
idea:`Diameter with values. At each node, the best path that bends here = node.val + left gain + right gain, and the node returns node.val + the better gain to its parent.
New twist: a branch with a negative sum only hurts, so treat it as 0 (just don't take it).`,
code:`def maxPathSum(root):
    best = [root.val]
    def gain(node):
        if node is None:
            return 0
        left = max(gain(node.left), 0)     # skip branches that lose money
        right = max(gain(node.right), 0)
        best[0] = max(best[0], node.val + left + right)
        return node.val + max(left, right)
    gain(root)
    return best[0]`,
time:"Time O(n). Space O(height).",
quiz:[
 ["Why max(gain, 0)?",["A negative branch makes the path worse, so leave it out","To avoid errors","Values are positive"],0,"Taking nothing beats taking a loss."],
 ["Why start best at root.val instead of 0?",["All values might be negative","0 is always the answer","It's faster"],0,"A tree of [-3] has answer -3."]]},

98: {key:true, unlocks:"Kth Smallest in a BST, Delete Node in a BST, Insert into a BST (701), Lowest Common Ancestor of a BST (235)",
idea:`A BST rule isn't just 'left child < node < right child'. EVERY node in the left subtree must be smaller than the node, and every node on the right bigger.
So pass down an allowed range (low, high). Going left, the node's value becomes the new upper bound; going right, it becomes the new lower bound.`,
code:`def isValidBST(root):
    def check(node, low, high):
        if node is None:
            return True
        if not (low < node.val < high):
            return False
        return (check(node.left, low, node.val) and
                check(node.right, node.val, high))
    return check(root, float("-inf"), float("inf"))`,
time:"Time O(n). Space O(height).",
quiz:[
 ["Why is checking only parent and child not enough?",["A deep node can break the rule with a grandparent","Children can be None","It's slower"],0,"Tree 5 → right 6 → left 3: each parent-child pair looks fine, but 3 is on 5's right."],
 ["What other property proves a valid BST?",["Inorder traversal is strictly increasing","Preorder is sorted","The height is small"],0,"Inorder of a BST visits values in sorted order."]]},

230: {key:false, unlocks:"",
idea:`Inorder traversal of a BST (left, node, right) visits values from smallest to largest. So the k-th node you visit is the answer.
Do it iteratively with a stack so you can stop as soon as you hit k, without visiting the rest of the tree.`,
code:`def kthSmallest(root, k):
    stack = []
    node = root
    while True:
        while node:                 # go as far left as possible
            stack.append(node)
            node = node.left
        node = stack.pop()          # the next smallest value
        k -= 1
        if k == 0:
            return node.val
        node = node.right`,
time:"Time O(height + k). Space O(height).",
quiz:[
 ["Why does inorder give sorted order in a BST?",["Everything left is smaller and everything right is bigger","Trees are sorted arrays","It doesn't always"],0,"Left subtree, then node, then right subtree is small to large."],
 ["Follow-up: the tree changes often and you ask for k often. Idea?",["Store subtree sizes in each node","Re-sort each time","Use BFS"],0,"With sizes you can walk straight to the k-th node in O(height)."]]},

450: {key:false, unlocks:"",
idea:`Find the node using the BST rule. Then three cases: no left child, return the right child; no right child, return the left; two children, replace the node's value with the SMALLEST value in its right subtree (its successor) and delete that successor instead.
Returning the new subtree root from every call lets the parent reconnect automatically.`,
code:`def deleteNode(root, key):
    if root is None:
        return None
    if key < root.val:
        root.left = deleteNode(root.left, key)
    elif key > root.val:
        root.right = deleteNode(root.right, key)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        successor = root.right          # smallest value on the right
        while successor.left:
            successor = successor.left
        root.val = successor.val
        root.right = deleteNode(root.right, successor.val)
    return root`,
time:"Time O(height). Space O(height).",
quiz:[
 ["Why use the smallest value in the RIGHT subtree?",["It's bigger than everything left and smaller than everything else on the right","It's always a leaf","It's the root"],0,"It keeps the BST rule intact in that spot."],
 ["Why does each call return a node?",["So the parent can link to the updated subtree","To count nodes","Recursion requires it"],0,"root.left = deleteNode(...) rewires automatically."]]},

105: {key:false, unlocks:"",
idea:`Preorder starts with the root. Inorder tells you what's left and right of that root: everything before it in inorder is the left subtree, everything after is the right.
Take roots from preorder one at a time, find each in inorder (a dictionary makes that O(1)), and build left first, then right, matching preorder's order.`,
code:`def buildTree(preorder, inorder):
    position = {}
    for i in range(len(inorder)):
        position[inorder[i]] = i
    next_root = [0]                      # next index to read in preorder

    def build(left, right):              # builds inorder[left..right]
        if left > right:
            return None
        val = preorder[next_root[0]]
        next_root[0] += 1
        node = TreeNode(val)
        mid = position[val]
        node.left = build(left, mid - 1)     # left before right: preorder order
        node.right = build(mid + 1, right)
        return node

    return build(0, len(inorder) - 1)`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why must the left subtree be built before the right?",["Preorder lists the left subtree's nodes before the right's","It's faster","Inorder requires it"],0,"next_root walks preorder in order."],
 ["Why does this need unique values?",["Duplicates make the inorder position ambiguous","Dictionaries need it","To sort them"],0,"Two equal values give two possible splits."]]},

437: {key:false, unlocks:"",
idea:`Subarray Sum Equals K, but on every root-to-node path. Keep prefix sums of the CURRENT path in a dictionary; at each node, count earlier prefixes equal to (prefix − target).
When you return from a node, remove its prefix so other branches don't see it. That 'undo on the way back' is backtracking.`,
code:`def pathSum(root, targetSum):
    seen = {0: 1}              # prefix sums on the current path
    count = [0]
    def dfs(node, prefix):
        if node is None:
            return
        prefix += node.val
        count[0] += seen.get(prefix - targetSum, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
        dfs(node.left, prefix)
        dfs(node.right, prefix)
        seen[prefix] -= 1      # leaving this path: undo
    dfs(root, 0)
    return count[0]`,
time:"Time O(n). Space O(height).",
quiz:[
 ["Why remove the prefix when returning?",["A sibling branch is not on this path","To save memory only","Dictionaries need it"],0,"Paths must go downward through ancestors only."],
 ["Which array problem is this?",["Subarray Sum Equals K","Two Sum II","Merge Intervals"],0,"Same prefix + dictionary trick on a tree path."]]},

215: {key:false, unlocks:"",
idea:`Keep a min-heap of the k largest numbers seen so far. Its top is the smallest of them, which is exactly the k-th largest.
Interviewers often push for Quickselect: partition like quicksort but recurse into only ONE side. That averages O(n). Know both and their trade-offs.`,
code:`import heapq

def findKthLargest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)      # drop the smallest
    return heap[0]                   # smallest of the k largest`,
time:"Heap: O(n log k) time, O(k) space. Quickselect: O(n) average, O(n²) worst.",
quiz:[
 ["Why is heap[0] the answer?",["It's the smallest of the k largest numbers","It's the largest number","It's the median"],0,"Exactly k − 1 numbers in the heap are bigger."],
 ["What makes Quickselect faster on average?",["It recurses into only one side after partitioning","It uses a heap","It sorts first"],0,"n + n/2 + n/4 … is about 2n."]]},

621: {key:false, unlocks:"",
idea:`The most frequent task decides the shape. Say A appears top times. Between consecutive A's you need n gaps, so you get (top − 1) full frames of length n + 1, then a final row with every task that ties for top.
If other tasks overflow those gaps, there's no idle time at all and the answer is just len(tasks).`,
code:`def leastInterval(tasks, n):
    count = {}
    for t in tasks:
        count[t] = count.get(t, 0) + 1
    top = max(count.values())                  # highest frequency
    tied = list(count.values()).count(top)     # tasks sharing it
    frames = (top - 1) * (n + 1) + tied
    return max(frames, len(tasks))`,
time:"Time O(number of tasks). Space O(26).",
quiz:[
 ["For AAABBB, n = 2, what's the answer?",["8","6","9"],0,"(3 − 1) × 3 + 2 = 8: AB_AB_AB."],
 ["Why max(frames, len(tasks))?",["With many kinds of tasks, gaps fill up and no idling is needed","To avoid zero","It's always frames"],0,"You can never finish faster than one task per unit."]]},

55: {key:true, unlocks:"Jump Game II, Jump Game III (1306), Jump Game VII (1871), Video Stitching (1024)",
idea:`Don't try every path. Track one number: the furthest index you can reach so far.
Walk left to right. If the current index is beyond that reach, you're stuck. Otherwise extend the reach with i + nums[i]. Greedy works because reaching further never hurts.`,
code:`def canJump(nums):
    reach = 0                       # furthest index reachable so far
    for i in range(len(nums)):
        if i > reach:
            return False            # we can't even get here
        reach = max(reach, i + nums[i])
    return True`,
time:"Time O(n). Space O(1).",
quiz:[
 ["What does 'reach' represent?",["The furthest index reachable from the start","The last jump length","The number of jumps"],0,"Every index up to reach is reachable."],
 ["Why is greedy safe here?",["Being able to reach further never removes an option","Jumps are sorted","nums has no zeros"],0,"Every index before reach is also reachable."]]},

45: {key:false, unlocks:"",
idea:`Think in BFS layers. With 0 jumps you cover index 0. With 1 jump you cover up to some end. With 2 jumps, up to the furthest any of those indexes reaches, and so on.
Walk the array; when you reach the end of the current layer, you must take another jump, and the new layer ends at the furthest point seen.`,
code:`def jump(nums):
    jumps = 0
    current_end = 0      # end of the range reachable with 'jumps' jumps
    furthest = 0
    for i in range(len(nums) - 1):
        furthest = max(furthest, i + nums[i])
        if i == current_end:            # this layer is used up
            jumps += 1
            current_end = furthest
    return jumps`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why loop to len(nums) − 1, not len(nums)?",["At the last index we've arrived and don't need another jump","To avoid an index error","It's arbitrary"],0,"Counting at the final index would add one extra jump."],
 ["Which algorithm is this secretly?",["BFS by levels","DFS","Binary search"],0,"Each jump is one BFS level."]]},

134: {key:false, unlocks:"",
idea:`If total gas < total cost, no start works. Otherwise exactly one start works.
Drive from a start, keeping the tank. If the tank goes negative at station i, then NO station between the start and i can work either (each of them would arrive with even less gas). So jump the start to i + 1 and reset the tank.`,
code:`def canCompleteCircuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    start = 0
    tank = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:            # can't get past i from this start
            start = i + 1
            tank = 0
    return start`,
time:"Time O(n). Space O(1).",
quiz:[
 ["Why can we skip every station between the old start and i?",["Starting later means arriving with no more fuel than we had","They're all empty","The array is circular"],0,"From the old start, the tank was >= 0 at each of them, and we still failed."],
 ["Why don't we need to loop around the circle twice?",["Total gas >= total cost guarantees the found start finishes","Python wraps automatically","We do"],0,"The surplus after start covers the deficit before it."]]},

135: {key:false, unlocks:"",
idea:`Two separate rules: higher than the LEFT neighbour gets more, and higher than the RIGHT neighbour gets more. Handle them separately.
A left-to-right pass fixes the left rule. A right-to-left pass fixes the right rule, using max so it doesn't break the first pass. Splitting a two-sided constraint into two one-sided passes is a common greedy trick.`,
code:`def candy(ratings):
    n = len(ratings)
    candies = [1] * n
    for i in range(1, n):                     # left neighbour rule
        if ratings[i] > ratings[i - 1]:
            candies[i] = candies[i - 1] + 1
    for i in range(n - 2, -1, -1):            # right neighbour rule
        if ratings[i] > ratings[i + 1]:
            candies[i] = max(candies[i], candies[i + 1] + 1)
    return sum(candies)`,
time:"Time O(n). Space O(n).",
quiz:[
 ["Why max() in the second pass?",["To keep the left rule satisfied as well","To find the biggest rating","It's not needed"],0,"Overwriting could break what the first pass fixed."],
 ["Which earlier problem also used left and right passes?",["Product of Array Except Self","Two Sum","LRU Cache"],0,"Left sweep, right sweep, combine."]]}
});
