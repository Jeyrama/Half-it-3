/*
Task:
  This time, we coding halfIt with a string.
  Give you a string s, return "Half" of s.
  What does "Half" mean? In this kata, "Half" means:
  If a char in s appear more than one time, remove half and left half.

Some example to help you understand the rules:
  halfIt("aabb")="ab"
  halfIt("abab")="ab"
  s has two "a" and two "b", so first "a" and "b" left

  halfIt("aaab")=???
  halfIt("abaa")=???
  When number of a char is odd, like "aaa"
  We can't left one and half "a", we need "round" it to 2
  And we always keep chars which at leftside of s
  So first "a",second "a" and a "b" left, last "a" should removed
  "aaab"-->"aab", "abaa"-->"aba"

  halfIt("!!??")="!?"
  It should work properly in all types of chars, not only letters

  halfIt("CcCccccccCcCCcC")="CcCccccC"
  It should not ignore the case, C and c are different

  If s is not a string, return ""
  halfIt(1)=""
  halfIt([])=""
  halfIt(true)=""
  halfIt({})=""
  halfIt(null)=""
  halfIt(undefined)=""
*/


// Solution