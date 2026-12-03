/**
 * PlaceMate AI - Day 4: Coding Practice (20 Placement Challenges across Python, Java, C++, C)
 */
(function (global) {
  'use strict';

  const TOPICS = [
    'Variables', 'Conditions', 'Loops', 'Functions', 'Arrays',
    'Strings', 'Searching', 'Sorting', 'Basic Mathematics', 'Recursion'
  ];

  const PROBLEMS = [
    {
      id: 'c1', title: 'Reverse a String', topic: 'Strings', difficulty: 'Easy',
      statement: 'Given a string s, output the string reversed without using a built-in reverse shortcut where possible (two-pointer approach).',
      inputEx: 's = "placemate"', outputEx: '"etamecalp"',
      explanation: 'Initialize two pointers at start (0) and end (n-1) and swap characters inward in O(n) time.',
      solutions: {
        python: 'def reverse_string(s):\n    chars = list(s)\n    l, r = 0, len(chars) - 1\n    while l < r:\n        chars[l], chars[r] = chars[r], chars[l]\n        l += 1; r -= 1\n    return "".join(chars)\n\nprint(reverse_string("placemate"))',
        java: 'public class Main {\n  public static String reverse(String s) {\n    char[] a = s.toCharArray();\n    int l = 0, r = a.length - 1;\n    while (l < r) { char t = a[l]; a[l++] = a[r]; a[r--] = t; }\n    return new String(a);\n  }\n  public static void main(String[] args) { System.out.println(reverse("placemate")); }\n}',
        cpp: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n  string s = "placemate";\n  int l = 0, r = s.size() - 1;\n  while (l < r) swap(s[l++], s[r--]);\n  cout << s << endl;\n}',
        c: '#include <stdio.h>\n#include <string.h>\nint main() {\n  char s[] = "placemate";\n  int l = 0, r = strlen(s) - 1;\n  while (l < r) { char t = s[l]; s[l++] = s[r]; s[r--] = t; }\n  printf("%s\\n", s);\n  return 0;\n}'
      }
    },
    {
      id: 'c2', title: 'Palindrome Number', topic: 'Basic Mathematics', difficulty: 'Easy',
      statement: 'Check whether a non-negative integer n reads the same forwards and backwards.',
      inputEx: 'n = 12321', outputEx: 'true (Palindrome)',
      explanation: 'Extract digits via n % 10, build the reversed number, and compare with the original.',
      solutions: {
        python: 'def is_palindrome(n):\n    if n < 0: return False\n    orig, rev = n, 0\n    while n > 0:\n        rev = rev * 10 + n % 10\n        n //= 10\n    return orig == rev\n\nprint(is_palindrome(12321))',
        java: 'boolean isPalindrome(int n) {\n  if (n < 0) return false;\n  int orig = n, rev = 0;\n  while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }\n  return orig == rev;\n}',
        cpp: 'bool isPalindrome(int n) {\n  if (n < 0) return false;\n  int orig = n, rev = 0;\n  while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }\n  return orig == rev;\n}',
        c: 'int isPalindrome(int n) {\n  if (n < 0) return 0;\n  int orig = n, rev = 0;\n  while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }\n  return orig == rev;\n}'
      }
    },
    {
      id: 'c3', title: 'Prime Number Check', topic: 'Loops', difficulty: 'Easy',
      statement: 'Determine whether a given integer n (n > 1) is a prime number in O(√n) time.',
      inputEx: 'n = 29', outputEx: 'Prime',
      explanation: 'Check divisibility only up to √n; if no divisor divides n evenly, it is prime.',
      solutions: {
        python: 'def is_prime(n):\n    if n < 2: return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0: return False\n        i += 1\n    return True\n\nprint("Prime" if is_prime(29) else "Not Prime")',
        java: 'boolean isPrime(int n) {\n  if (n < 2) return false;\n  for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;\n  return true;\n}',
        cpp: 'bool isPrime(int n) {\n  if (n < 2) return false;\n  for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;\n  return true;\n}',
        c: 'int isPrime(int n) {\n  if (n < 2) return 0;\n  for (int i = 2; i * i <= n; i++) if (n % i == 0) return 0;\n  return 1;\n}'
      }
    },
    {
      id: 'c4', title: 'Fibonacci Series', topic: 'Loops', difficulty: 'Easy',
      statement: 'Print the first N terms of the Fibonacci sequence starting with 0 and 1.',
      inputEx: 'N = 7', outputEx: '0 1 1 2 3 5 8',
      explanation: 'Maintain two variables a = 0, b = 1 and iteratively update a, b = b, a + b.',
      solutions: {
        python: 'def fib(n):\n    a, b = 0, 1\n    res = []\n    for _ in range(n):\n        res.append(a)\n        a, b = b, a + b\n    return res\n\nprint(*fib(7))',
        java: 'void fib(int n) {\n  int a = 0, b = 1;\n  for (int i = 0; i < n; i++) { System.out.print(a + " "); int c = a + b; a = b; b = c; }\n}',
        cpp: 'void fib(int n) {\n  int a = 0, b = 1;\n  for (int i = 0; i < n; i++) { cout << a << " "; int c = a + b; a = b; b = c; }\n}',
        c: 'void fib(int n) {\n  int a = 0, b = 1;\n  for (int i = 0; i < n; i++) { printf("%d ", a); int c = a + b; a = b; b = c; }\n}'
      }
    },
    {
      id: 'c5', title: 'Factorial (Iterative & Recursive)', topic: 'Recursion', difficulty: 'Easy',
      statement: 'Compute n! (factorial of non-negative integer n).',
      inputEx: 'n = 5', outputEx: '120',
      explanation: 'Base case: factorial(0) = 1. Recursive step: n * factorial(n - 1).',
      solutions: {
        python: 'def factorial(n):\n    return 1 if n <= 1 else n * factorial(n - 1)\n\nprint(factorial(5))',
        java: 'long factorial(int n) { return (n <= 1) ? 1 : n * factorial(n - 1); }',
        cpp: 'long long factorial(int n) { return (n <= 1) ? 1 : n * factorial(n - 1); }',
        c: 'long long factorial(int n) { return (n <= 1) ? 1 : n * factorial(n - 1); }'
      }
    },
    {
      id: 'c6', title: 'GCD of Two Numbers', topic: 'Basic Mathematics', difficulty: 'Easy',
      statement: 'Find the Greatest Common Divisor (HCF) of two positive integers a and b using Euclidean algorithm.',
      inputEx: 'a = 48, b = 18', outputEx: '6',
      explanation: 'Euclidean algorithm repeatedly replaces (a, b) with (b, a % b) until b == 0.',
      solutions: {
        python: 'def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\nprint(gcd(48, 18))',
        java: 'int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }',
        cpp: 'int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }',
        c: 'int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }'
      }
    },
    {
      id: 'c7', title: 'Armstrong Number', topic: 'Basic Mathematics', difficulty: 'Easy',
      statement: 'Check if a 3-digit number equals the sum of cubes of its digits (generalized to d-th power of digits).',
      inputEx: 'n = 153', outputEx: 'Armstrong Number (1³ + 5³ + 3³ = 153)',
      explanation: 'Count digits d, sum digit^d for every digit, and compare to the original number.',
      solutions: {
        python: 'def is_armstrong(n):\n    s = str(n)\n    d = len(s)\n    return sum(int(ch)**d for ch in s) == n\n\nprint(is_armstrong(153))',
        java: 'boolean isArmstrong(int n) {\n  int orig = n, sum = 0, d = String.valueOf(n).length();\n  while (n > 0) { sum += Math.pow(n % 10, d); n /= 10; }\n  return sum == orig;\n}',
        cpp: 'bool isArmstrong(int n) {\n  int orig = n, sum = 0, d = to_string(n).size();\n  while (n > 0) { sum += pow(n % 10, d); n /= 10; }\n  return sum == orig;\n}',
        c: 'int isArmstrong(int n) {\n  int orig = n, sum = 0;\n  while (n > 0) { int r = n % 10; sum += r*r*r; n /= 10; }\n  return sum == orig;\n}'
      }
    },
    {
      id: 'c8', title: 'Find Maximum in Array', topic: 'Arrays', difficulty: 'Easy',
      statement: 'Return the largest element in an array of integers.',
      inputEx: 'arr = [12, 45, 7, 89, 23]', outputEx: '89',
      explanation: 'Initialize maxVal = arr[0] and update whenever arr[i] > maxVal in O(n) time.',
      solutions: {
        python: 'def find_max(arr):\n    m = arr[0]\n    for x in arr[1:]:\n        if x > m: m = x\n    return m\n\nprint(find_max([12, 45, 7, 89, 23]))',
        java: 'int findMax(int[] arr) {\n  int m = arr[0];\n  for (int x : arr) if (x > m) m = x;\n  return m;\n}',
        cpp: 'int findMax(vector<int>& arr) {\n  int m = arr[0];\n  for (int x : arr) if (x > m) m = x;\n  return m;\n}',
        c: 'int findMax(int arr[], int n) {\n  int m = arr[0];\n  for (int i = 1; i < n; i++) if (arr[i] > m) m = arr[i];\n  return m;\n}'
      }
    },
    {
      id: 'c9', title: 'Remove Duplicates from Sorted Array', topic: 'Arrays', difficulty: 'Medium',
      statement: 'Given a sorted array, remove duplicates in-place and return the unique elements.',
      inputEx: 'arr = [1, 1, 2, 2, 3, 4, 4]', outputEx: '[1, 2, 3, 4]',
      explanation: 'Use a slow write pointer j; whenever arr[i] != arr[j], increment j and write arr[j] = arr[i].',
      solutions: {
        python: 'def remove_dups(arr):\n    if not arr: return []\n    j = 0\n    for i in range(1, len(arr)):\n        if arr[i] != arr[j]:\n            j += 1\n            arr[j] = arr[i]\n    return arr[:j + 1]\n\nprint(remove_dups([1, 1, 2, 2, 3, 4, 4]))',
        java: 'int removeDuplicates(int[] nums) {\n  if (nums.length == 0) return 0;\n  int j = 0;\n  for (int i = 1; i < nums.length; i++) if (nums[i] != nums[j]) nums[++j] = nums[i];\n  return j + 1;\n}',
        cpp: 'int removeDuplicates(vector<int>& nums) {\n  if (nums.empty()) return 0;\n  int j = 0;\n  for (int i = 1; i < nums.size(); i++) if (nums[i] != nums[j]) nums[++j] = nums[i];\n  return j + 1;\n}',
        c: 'int removeDuplicates(int nums[], int n) {\n  if (n == 0) return 0;\n  int j = 0;\n  for (int i = 1; i < n; i++) if (nums[i] != nums[j]) nums[++j] = nums[i];\n  return j + 1;\n}'
      }
    },
    {
      id: 'c10', title: 'Second Largest Element', topic: 'Arrays', difficulty: 'Medium',
      statement: 'Find the second largest distinct element in an array in a single O(n) pass without sorting.',
      inputEx: 'arr = [10, 25, 4, 25, 18]', outputEx: '18',
      explanation: 'Track first and second largest; update second whenever x > first or (first > x > second).',
      solutions: {
        python: 'def second_largest(arr):\n    first = second = float("-inf")\n    for x in arr:\n        if x > first:\n            second, first = first, x\n        elif first > x > second:\n            second = x\n    return second\n\nprint(second_largest([10, 25, 4, 25, 18]))',
        java: 'int secondLargest(int[] arr) {\n  int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;\n  for (int x : arr) {\n    if (x > first) { second = first; first = x; }\n    else if (x > second && x < first) second = x;\n  }\n  return second;\n}',
        cpp: 'int secondLargest(vector<int>& arr) {\n  int first = INT_MIN, second = INT_MIN;\n  for (int x : arr) {\n    if (x > first) { second = first; first = x; }\n    else if (x > second && x < first) second = x;\n  }\n  return second;\n}',
        c: 'int secondLargest(int arr[], int n) {\n  int first = -1e9, second = -1e9;\n  for (int i = 0; i < n; i++) {\n    if (arr[i] > first) { second = first; first = arr[i]; }\n    else if (arr[i] > second && arr[i] < first) second = arr[i];\n  }\n  return second;\n}'
      }
    },
    {
      id: 'c11', title: 'Linear Search', topic: 'Searching', difficulty: 'Easy',
      statement: 'Return the index of target in arr, or -1 if not found.',
      inputEx: 'arr = [4, 9, 15, 22], target = 15', outputEx: '2',
      explanation: 'Scan elements sequentially from index 0 to n-1 in O(n) time.',
      solutions: {
        python: 'def linear_search(arr, target):\n    for i, val in enumerate(arr):\n        if val == target: return i\n    return -1\n\nprint(linear_search([4, 9, 15, 22], 15))',
        java: 'int linearSearch(int[] arr, int target) {\n  for (int i = 0; i < arr.length; i++) if (arr[i] == target) return i;\n  return -1;\n}',
        cpp: 'int linearSearch(vector<int>& arr, int target) {\n  for (int i = 0; i < arr.size(); i++) if (arr[i] == target) return i;\n  return -1;\n}',
        c: 'int linearSearch(int arr[], int n, int target) {\n  for (int i = 0; i < n; i++) if (arr[i] == target) return i;\n  return -1;\n}'
      }
    },
    {
      id: 'c12', title: 'Binary Search', topic: 'Searching', difficulty: 'Medium',
      statement: 'Search for target in a sorted array in O(log n) time.',
      inputEx: 'arr = [2, 5, 8, 12, 16, 23], target = 16', outputEx: '4',
      explanation: 'Compare target with mid = low + (high - low) // 2 and halve the search space each iteration.',
      solutions: {
        python: 'def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if arr[mid] == target: return mid\n        elif arr[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1\n\nprint(binary_search([2, 5, 8, 12, 16, 23], 16))',
        java: 'int binarySearch(int[] arr, int target) {\n  int lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}',
        cpp: 'int binarySearch(vector<int>& arr, int target) {\n  int lo = 0, hi = arr.size() - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}',
        c: 'int binarySearch(int arr[], int n, int target) {\n  int lo = 0, hi = n - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}'
      }
    },
    {
      id: 'c13', title: 'Two Sum', topic: 'Arrays', difficulty: 'Medium',
      statement: 'Find indices of the two numbers in nums that add up to target.',
      inputEx: 'nums = [2, 7, 11, 15], target = 9', outputEx: '[0, 1]',
      explanation: 'Store seen numbers and their indices in a hash map; check if (target - num) was already seen in O(n).',
      solutions: {
        python: 'def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        diff = target - x\n        if diff in seen:\n            return [seen[diff], i]\n        seen[x] = i\n    return []\n\nprint(two_sum([2, 7, 11, 15], 9))',
        java: 'int[] twoSum(int[] nums, int target) {\n  Map<Integer, Integer> map = new HashMap<>();\n  for (int i = 0; i < nums.length; i++) {\n    int diff = target - nums[i];\n    if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n    map.put(nums[i], i);\n  }\n  return new int[]{};\n}',
        cpp: 'vector<int> twoSum(vector<int>& nums, int target) {\n  unordered_map<int, int> seen;\n  for (int i = 0; i < nums.size(); i++) {\n    int diff = target - nums[i];\n    if (seen.count(diff)) return {seen[diff], i};\n    seen[nums[i]] = i;\n  }\n  return {};\n}',
        c: '/* Brute-force O(n^2) in C without external hash library */\nvoid twoSum(int nums[], int n, int target) {\n  for (int i = 0; i < n; i++)\n    for (int j = i + 1; j < n; j++)\n      if (nums[i] + nums[j] == target) { printf("[%d, %d]\\n", i, j); return; }\n}'
      }
    },
    {
      id: 'c14', title: 'Count Vowels in a String', topic: 'Strings', difficulty: 'Easy',
      statement: 'Count the number of vowels (a, e, i, o, u, case-insensitive) in a string.',
      inputEx: 's = "PlaceMate AI"', outputEx: '6',
      explanation: 'Convert each character to lowercase and check membership in "aeiou".',
      solutions: {
        python: 'def count_vowels(s):\n    return sum(1 for ch in s.lower() if ch in "aeiou")\n\nprint(count_vowels("PlaceMate AI"))',
        java: 'int countVowels(String s) {\n  int cnt = 0;\n  for (char c : s.toLowerCase().toCharArray()) if ("aeiou".indexOf(c) >= 0) cnt++;\n  return cnt;\n}',
        cpp: 'int countVowels(string s) {\n  int cnt = 0;\n  for (char c : s) { c = tolower(c); if (c==\'a\'||c==\'e\'||c==\'i\'||c==\'o\'||c==\'u\') cnt++; }\n  return cnt;\n}',
        c: 'int countVowels(const char *s) {\n  int cnt = 0;\n  for (int i = 0; s[i]; i++) { char c = tolower(s[i]); if (c==\'a\'||c==\'e\'||c==\'i\'||c==\'o\'||c==\'u\') cnt++; }\n  return cnt;\n}'
      }
    },
    {
      id: 'c15', title: 'Anagram Check', topic: 'Strings', difficulty: 'Medium',
      statement: 'Determine if two strings s and t are anagrams of each other.',
      inputEx: 's = "listen", t = "silent"', outputEx: 'true (Anagrams)',
      explanation: 'Compare character frequency counts using a 26-letter array or hash map in O(n).',
      solutions: {
        python: 'def is_anagram(s, t):\n    if len(s) != len(t): return False\n    freq = {}\n    for c in s: freq[c] = freq.get(c, 0) + 1\n    for c in t:\n        freq[c] = freq.get(c, 0) - 1\n        if freq[c] < 0: return False\n    return True\n\nprint(is_anagram("listen", "silent"))',
        java: 'boolean isAnagram(String s, String t) {\n  if (s.length() != t.length()) return false;\n  int[] cnt = new int[26];\n  for (int i = 0; i < s.length(); i++) { cnt[s.charAt(i)-\'a\']++; cnt[t.charAt(i)-\'a\']--; }\n  for (int x : cnt) if (x != 0) return false;\n  return true;\n}',
        cpp: 'bool isAnagram(string s, string t) {\n  if (s.size() != t.size()) return false;\n  int cnt[26] = {0};\n  for (int i = 0; i < s.size(); i++) { cnt[s[i]-\'a\']++; cnt[t[i]-\'a\']--; }\n  for (int x : cnt) if (x != 0) return false;\n  return true;\n}',
        c: 'int isAnagram(char *s, char *t) {\n  if (strlen(s) != strlen(t)) return 0;\n  int cnt[26] = {0};\n  for (int i = 0; s[i]; i++) { cnt[s[i]-\'a\']++; cnt[t[i]-\'a\']--; }\n  for (int i = 0; i < 26; i++) if (cnt[i] != 0) return 0;\n  return 1;\n}'
      }
    },
    {
      id: 'c16', title: 'Bubble Sort', topic: 'Sorting', difficulty: 'Easy',
      statement: 'Sort an array of integers in ascending order using Bubble Sort with early-exit optimization.',
      inputEx: 'arr = [64, 34, 25, 12, 22]', outputEx: '[12, 22, 25, 34, 64]',
      explanation: 'Repeatedly swap adjacent out-of-order elements; stop early if a full pass performs zero swaps.',
      solutions: {
        python: 'def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        swapped = False\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swapped = True\n        if not swapped: break\n    return arr\n\nprint(bubble_sort([64, 34, 25, 12, 22]))',
        java: 'void bubbleSort(int[] a) {\n  for (int i = 0; i < a.length; i++) {\n    boolean sw = false;\n    for (int j = 0; j < a.length - i - 1; j++)\n      if (a[j] > a[j+1]) { int t = a[j]; a[j] = a[j+1]; a[j+1] = t; sw = true; }\n    if (!sw) break;\n  }\n}',
        cpp: 'void bubbleSort(vector<int>& a) {\n  for (int i = 0; i < a.size(); i++) {\n    bool sw = false;\n    for (int j = 0; j < a.size() - i - 1; j++)\n      if (a[j] > a[j+1]) { swap(a[j], a[j+1]); sw = true; }\n    if (!sw) break;\n  }\n}',
        c: 'void bubbleSort(int a[], int n) {\n  for (int i = 0; i < n; i++) {\n    int sw = 0;\n    for (int j = 0; j < n - i - 1; j++)\n      if (a[j] > a[j+1]) { int t = a[j]; a[j] = a[j+1]; a[j+1] = t; sw = 1; }\n    if (!sw) break;\n  }\n}'
      }
    },
    {
      id: 'c17', title: 'Sum of Digits', topic: 'Basic Mathematics', difficulty: 'Easy',
      statement: 'Calculate the sum of all digits of a non-negative integer.',
      inputEx: 'n = 4729', outputEx: '22',
      explanation: 'Use modulo 10 to obtain each digit and integer division by 10 to peel digits off.',
      solutions: {
        python: 'def sum_digits(n):\n    total = 0\n    while n > 0:\n        total += n % 10\n        n //= 10\n    return total\n\nprint(sum_digits(4729))',
        java: 'int sumDigits(int n) { int s = 0; while (n > 0) { s += n % 10; n /= 10; } return s; }',
        cpp: 'int sumDigits(int n) { int s = 0; while (n > 0) { s += n % 10; n /= 10; } return s; }',
        c: 'int sumDigits(int n) { int s = 0; while (n > 0) { s += n % 10; n /= 10; } return s; }'
      }
    },
    {
      id: 'c18', title: 'Valid Parentheses', topic: 'Strings', difficulty: 'Hard',
      statement: 'Given a string containing (), {}, and [], determine if brackets are balanced and properly nested.',
      inputEx: 's = "{[()]}"', outputEx: 'true (Valid)',
      explanation: 'Push opening brackets onto a stack; on closing brackets, verify top matches the corresponding opener.',
      solutions: {
        python: 'def is_valid(s):\n    stack = []\n    pairs = {")": "(", "}": "{", "]": "["}\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]: return False\n        else:\n            stack.append(ch)\n    return len(stack) == 0\n\nprint(is_valid("{[()]}"))',
        java: 'boolean isValid(String s) {\n  Stack<Character> st = new Stack<>();\n  for (char c : s.toCharArray()) {\n    if (c == \'(\') st.push(\')\');\n    else if (c == \'{\') st.push(\'}\');\n    else if (c == \'[\') st.push(\']\');\n    else if (st.isEmpty() || st.pop() != c) return false;\n  }\n  return st.isEmpty();\n}',
        cpp: 'bool isValid(string s) {\n  stack<char> st;\n  for (char c : s) {\n    if (c == \'(\' || c == \'{\' || c == \'[\') st.push(c);\n    else {\n      if (st.empty()) return false;\n      char top = st.top(); st.pop();\n      if ((c==\')\'&&top!=\'(\') || (c==\'}\'&&top!=\'{\') || (c==\']\'&&top!=\'[\')) return false;\n    }\n  }\n  return st.empty();\n}',
        c: '/* Stack array simulation in C */\nint isValid(const char *s) {\n  char st[1000]; int top = -1;\n  for (int i = 0; s[i]; i++) {\n    char c = s[i];\n    if (c==\'(\'||c==\'{\'||c==\'[\') st[++top] = c;\n    else {\n      if (top < 0) return 0;\n      char t = st[top--];\n      if ((c==\')\'&&t!=\'(\')||(c==\'}\'&&t!=\'{\')||(c==\']\'&&t!=\'[\')) return 0;\n    }\n  }\n  return top == -1;\n}'
      }
    },
    {
      id: 'c19', title: 'Fast Power Using Recursion', topic: 'Recursion', difficulty: 'Hard',
      statement: 'Compute x^n using binary exponentiation in O(log n) time.',
      inputEx: 'x = 2, n = 10', outputEx: '1024',
      explanation: 'Recursively compute half = power(x, n // 2); return half * half (and * x if n is odd).',
      solutions: {
        python: 'def power(x, n):\n    if n == 0: return 1\n    half = power(x, n // 2)\n    return half * half if n % 2 == 0 else half * half * x\n\nprint(power(2, 10))',
        java: 'long power(long x, int n) {\n  if (n == 0) return 1;\n  long half = power(x, n / 2);\n  return (n % 2 == 0) ? half * half : half * half * x;\n}',
        cpp: 'long long power(long long x, int n) {\n  if (n == 0) return 1;\n  long long half = power(x, n / 2);\n  return (n % 2 == 0) ? half * half : half * half * x;\n}',
        c: 'long long power(long long x, int n) {\n  if (n == 0) return 1;\n  long long half = power(x, n / 2);\n  return (n % 2 == 0) ? half * half : half * half * x;\n}'
      }
    },
    {
      id: 'c20', title: 'Merge Two Sorted Arrays', topic: 'Sorting', difficulty: 'Medium',
      statement: 'Merge two sorted arrays a and b into a single sorted array in O(n + m) time.',
      inputEx: 'a = [1, 4, 7], b = [2, 3, 8]', outputEx: '[1, 2, 3, 4, 7, 8]',
      explanation: 'Use two pointers i and j, appending the smaller element at each step, then append remaining elements.',
      solutions: {
        python: 'def merge_sorted(a, b):\n    i = j = 0\n    res = []\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            res.append(a[i]); i += 1\n        else:\n            res.append(b[j]); j += 1\n    res.extend(a[i:])\n    res.extend(b[j:])\n    return res\n\nprint(merge_sorted([1, 4, 7], [2, 3, 8]))',
        java: 'int[] merge(int[] a, int[] b) {\n  int[] res = new int[a.length + b.length];\n  int i = 0, j = 0, k = 0;\n  while (i < a.length && j < b.length) res[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];\n  while (i < a.length) res[k++] = a[i++];\n  while (j < b.length) res[k++] = b[j++];\n  return res;\n}',
        cpp: 'vector<int> mergeSorted(vector<int>& a, vector<int>& b) {\n  vector<int> res;\n  int i = 0, j = 0;\n  while (i < a.size() && j < b.size()) res.push_back(a[i] <= b[j] ? a[i++] : b[j++]);\n  while (i < a.size()) res.push_back(a[i++]);\n  while (j < b.size()) res.push_back(b[j++]);\n  return res;\n}',
        c: 'void mergeSorted(int a[], int n, int b[], int m, int res[]) {\n  int i = 0, j = 0, k = 0;\n  while (i < n && j < m) res[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];\n  while (i < n) res[k++] = a[i++];\n  while (j < m) res[k++] = b[j++];\n}'
      }
    }
  ];

  const LANG_LABELS = { python: 'Python', java: 'Java', cpp: 'C++', c: 'C' };

  let selectedProblemId = PROBLEMS[0].id;
  let currentLang = 'python';
  let solutionVisible = false;

  function esc(v) {
    return global.PlaceMateUI.escapeHtml(v);
  }

  function getStarterTemplate(prob, lang) {
    const comment = lang === 'python' ? '#' : '//';
    return `${comment} Problem: ${prob.title} (${prob.difficulty})\n${comment} Language: ${LANG_LABELS[lang]}\n${comment} Write or practice your approach below, then click "Run Example".\n\n`;
  }

  function updateStatsAndHeader() {
    const state = global.PlaceMateStorage.loadState();
    const coding = state.coding;
    const attempted = (coding.attemptedIds || []).length;
    const completedIds = coding.completedIds || [];

    document.getElementById('codeStatAttempted').textContent = `${attempted} / ${PROBLEMS.length}`;
    document.getElementById('codeStatCompleted').textContent = `${completedIds.length} / ${PROBLEMS.length}`;

    let easyDone = 0, medDone = 0, hardDone = 0;
    completedIds.forEach((id) => {
      const p = PROBLEMS.find((item) => item.id === id);
      if (!p) return;
      if (p.difficulty === 'Easy') easyDone++;
      else if (p.difficulty === 'Medium') medDone++;
      else hardDone++;
    });
    document.getElementById('codeStatDifficulty').textContent = `${easyDone} / ${medDone} / ${hardDone}`;

    const pct = global.PlaceMateProgress.computeModulePercentages(state).day4;
    const status = global.PlaceMateProgress.getStatusLabel(pct);
    document.getElementById('day4PctText').textContent = `${pct}%`;
    document.getElementById('day4ProgressBar').style.width = `${pct}%`;
    const badge = document.getElementById('day4StatusBadge');
    badge.className = `badge ${status.badgeClass}`;
    badge.textContent = status.text;
    global.PlaceMateUI.refreshSidebarProgress();
    renderRecentCodingActivity();
  }

  function renderRecentCodingActivity() {
    const el = document.getElementById('codingRecentActivityList');
    if (!el) return;
    const recent = (global.PlaceMateStorage.loadState().coding.recentActivity || []).slice(0, 8);
    if (!recent.length) {
      el.innerHTML = `<p class="text-sm text-muted">No recent coding runs or completions yet. Try running an example or marking a challenge completed.</p>`;
      return;
    }
    el.innerHTML = recent
      .map(
        (item) => `
      <div class="activity-item">
        <span class="activity-dot"></span>
        <div style="flex:1">
          <div class="flex-between gap-2">
            <span class="font-semibold text-sm">${esc(item.title)} (${esc(item.language)})</span>
            <span class="text-xs text-muted">${esc(new Date(item.timestamp).toLocaleString())}</span>
          </div>
          <div class="text-xs text-muted">${esc(item.action)}</div>
        </div>
      </div>`
      )
      .join('');
  }

  function recordCodingActivity(prob, action) {
    global.PlaceMateStorage.updateSection('coding', (prev) => ({
      ...prev,
      recentActivity: [
        {
          id: prob.id,
          title: prob.title,
          language: LANG_LABELS[currentLang],
          action,
          timestamp: new Date().toISOString()
        },
        ...(prev.recentActivity || [])
      ].slice(0, 15)
    }));
  }

  function renderProblemList() {
    const filter = document.getElementById('codingDifficultyFilter').value;
    const state = global.PlaceMateStorage.loadState();
    const completedSet = new Set(state.coding.completedIds || []);
    const listEl = document.getElementById('codingProblemList');

    const visible = PROBLEMS.filter((p) => filter === 'all' || p.difficulty === filter);
    listEl.innerHTML = visible
      .map((p, idx) => {
        const isDone = completedSet.has(p.id);
        const diffCls = p.difficulty === 'Easy' ? 'badge-success' : p.difficulty === 'Medium' ? 'badge-warning' : 'badge-danger';
        return `
          <button type="button" class="problem-item ${p.id === selectedProblemId ? 'active' : ''}" data-id="${p.id}">
            <div style="min-width:0">
              <div class="font-semibold text-sm">${idx + 1}. ${esc(p.title)}</div>
              <div class="text-xs text-muted">${esc(p.topic)}</div>
            </div>
            <div class="flex align-center gap-1" style="flex-shrink:0">
              <span class="badge ${diffCls}">${esc(p.difficulty)}</span>
              ${isDone ? '<i class="fa-solid fa-circle-check" style="color:var(--success)"></i>' : ''}
            </div>
          </button>`;
      })
      .join('');

    listEl.querySelectorAll('.problem-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedProblemId = btn.dataset.id;
        solutionVisible = false;
        renderProblemList();
        renderWorkspace();
      });
    });
  }

  function renderWorkspace() {
    const prob = PROBLEMS.find((p) => p.id === selectedProblemId) || PROBLEMS[0];
    const state = global.PlaceMateStorage.loadState();
    const isCompleted = (state.coding.completedIds || []).includes(prob.id);
    const diffCls = prob.difficulty === 'Easy' ? 'badge-success' : prob.difficulty === 'Medium' ? 'badge-warning' : 'badge-danger';

    document.getElementById('probMetaBadges').innerHTML = `
      <span class="badge badge-primary">${esc(prob.topic)}</span>
      <span class="badge ${diffCls}">${esc(prob.difficulty)}</span>
      ${isCompleted ? '<span class="badge badge-success"><i class="fa-solid fa-check"></i> Completed</span>' : ''}
    `;
    document.getElementById('probTitle').textContent = prob.title;
    document.getElementById('probStatement').textContent = prob.statement;
    document.getElementById('probInputEx').textContent = prob.inputEx;
    document.getElementById('probOutputEx').textContent = prob.outputEx;
    document.getElementById('probExplanationBox').innerHTML = `
      <i class="fa-solid fa-lightbulb"></i>
      <div><strong>Approach Explanation:</strong> ${esc(prob.explanation)}</div>
    `;

    const snippetKey = `${prob.id}_${currentLang}`;
    const saved = (state.coding.savedSnippets || {})[snippetKey];
    document.getElementById('codeEditorInput').value = saved || getStarterTemplate(prob, currentLang);

    document.getElementById('solLangLabel').textContent = LANG_LABELS[currentLang];
    document.getElementById('sampleSolutionCode').textContent = prob.solutions[currentLang];
    document.getElementById('sampleSolutionBox').classList.toggle('hidden', !solutionVisible);
    document.getElementById('toggleSolutionBtn').innerHTML = solutionVisible
      ? '<i class="fa-solid fa-eye-slash"></i> Hide Sample Solution'
      : '<i class="fa-solid fa-eye"></i> Show Sample Solution';

    document.getElementById('codingConsoleOut').textContent =
      'Click "Run Example" to view the pre-defined sample execution demonstration.';
  }

  function markAttempted(probId) {
    global.PlaceMateStorage.updateSection('coding', (prev) => {
      const attempted = new Set(prev.attemptedIds || []);
      attempted.add(probId);
      return { ...prev, attemptedIds: Array.from(attempted) };
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('codingProblemList')) return;

    // Render topics chips
    document.getElementById('codingTopicsChips').innerHTML = TOPICS.map(
      (t) => `<span class="badge badge-secondary">${esc(t)}</span>`
    ).join('');

    const state = global.PlaceMateStorage.loadState();
    currentLang = state.coding.lastLanguage || 'python';
    document.getElementById('codingLangSelect').value = currentLang;

    renderProblemList();
    renderWorkspace();
    updateStatsAndHeader();

    document.getElementById('codingDifficultyFilter').addEventListener('change', renderProblemList);

    document.getElementById('codingLangSelect').addEventListener('change', (e) => {
      currentLang = e.target.value;
      global.PlaceMateStorage.updateSection('coding', (prev) => ({ ...prev, lastLanguage: currentLang }));
      renderWorkspace();
    });

    document.getElementById('codeEditorInput').addEventListener('input', (e) => {
      const key = `${selectedProblemId}_${currentLang}`;
      global.PlaceMateStorage.updateSection('coding', (prev) => ({
        ...prev,
        savedSnippets: { ...(prev.savedSnippets || {}), [key]: e.target.value }
      }));
    });

    document.getElementById('toggleSolutionBtn').addEventListener('click', () => {
      solutionVisible = !solutionVisible;
      renderWorkspace();
    });

    document.getElementById('runExampleBtn').addEventListener('click', () => {
      const prob = PROBLEMS.find((p) => p.id === selectedProblemId);
      const code = document.getElementById('codeEditorInput').value.trim();
      if (!code) {
        global.showToast('Editor is empty. Write code or click Reset to load the template.', 'warning');
        return;
      }
      markAttempted(prob.id);
      recordCodingActivity(prob, 'Ran simulated example trace');
      updateStatsAndHeader();
      document.getElementById('codingConsoleOut').textContent =
        `[Simulated ${LANG_LABELS[currentLang]} Example Runner — Not a live compiler]\n` +
        `Problem: ${prob.title}\n` +
        `Sample Input: ${prob.inputEx}\n` +
        `Expected Output: ${prob.outputEx}\n` +
        `Status: Example trace displayed successfully.`;
      global.showToast(`Simulated example trace shown for "${prob.title}".`, 'info');
    });

    document.getElementById('resetCodeBtn').addEventListener('click', () => {
      const prob = PROBLEMS.find((p) => p.id === selectedProblemId);
      const key = `${prob.id}_${currentLang}`;
      const tpl = getStarterTemplate(prob, currentLang);
      document.getElementById('codeEditorInput').value = tpl;
      global.PlaceMateStorage.updateSection('coding', (prev) => {
        const snippets = { ...(prev.savedSnippets || {}) };
        delete snippets[key];
        return { ...prev, savedSnippets: snippets };
      });
      global.showToast('Code editor reset to starter template.', 'info');
    });

    document.getElementById('markSolvedBtn').addEventListener('click', () => {
      const prob = PROBLEMS.find((p) => p.id === selectedProblemId);
      const alreadyDone = (global.PlaceMateStorage.loadState().coding.completedIds || []).includes(prob.id);
      global.PlaceMateStorage.updateSection('coding', (prev) => {
        const attempted = new Set(prev.attemptedIds || []);
        const completed = new Set(prev.completedIds || []);
        attempted.add(prob.id);
        completed.add(prob.id);
        return { ...prev, attemptedIds: Array.from(attempted), completedIds: Array.from(completed) };
      });
      if (!alreadyDone) {
        recordCodingActivity(prob, `Completed challenge (${prob.difficulty})`);
        global.PlaceMateStorage.addActivity('Day 4 – Coding Practice', `Completed "${prob.title}" (${prob.difficulty})`);
      }
      renderProblemList();
      renderWorkspace();
      updateStatsAndHeader();
      global.showToast(alreadyDone ? `"${prob.title}" is already marked completed.` : `Marked "${prob.title}" as completed!`, 'success');
    });
  });
})(window);
