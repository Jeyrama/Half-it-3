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

function halfIt(s) {
  // coding and coding
  if(typeof s !== "string") return ""
  const obj = s.split("").reduce((a,b)=>{
    a[b] = (a[b]||0)+1
    return a
  },{})
  
  for(let key of Object.keys(obj)){
    if(obj[key]>1) obj[key] =Math.ceil(obj[key]/2)
  }
  
  return s.split("").reduce((acc,curr)=>{
    if(obj[curr] > 0) {
      acc.push(curr)
      obj[curr]-=1
    }
    return acc
  },[]).join("")
}

// or

function halfIt(s){
  if (typeof s!="string") return "";
  r=""; 
  for (i=0;i<s.length;i++) {
     if (s[i]!='\t') r+=s[i];
     if ((p=s.lastIndexOf(s[i]))>i) s=s.substr(0,p)+"\t"+s.substr(p+1);
  }
  return r
}