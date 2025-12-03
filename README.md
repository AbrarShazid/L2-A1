# 🎯 Interview Questions - Blog Task

## 1.What are some differences between interfaces and types in TypeScript?

**উত্তর:**

- **Type** কীওয়ার্ড মূলত ব্যবহার হয় কাস্টম টাইপ alias এর জন্য। উদাহরণ: primitive, object, tuple, function, union।  
- **Interface** ব্যবহার হয় ফাংশন এবং অবজেক্ট এর structure এর জন্য।  

টাইপে ইন্টারসেকশন করা যায়। যেমন:
```ts
type Name = {
  name: string;
}

type Age = {
  age: number;
}

type Person = Name & Age; 
```

ইন্টারফেসে সরাসরি ইন্টারসেকশন সম্ভব নয়, কিন্তু extend করা যায়। যেমন:
```ts
interface Name{
  name:string;
}
interface person extends Name{
  age:number
}
```
ইন্টারফেসে একই নামে একাধিক ইন্টারফেস তৈরী করা যায় , যেটা টাইপ Alias এ করা যায় না । যেমন:
```ts
interface user {
  name: string
}

interface user {
  age: number;
}

let Shazid: user = {
  name: "Shazid",
  age: 23,
}
```
এটা ইন্টারফেসে করা যায়। 



##  5.Provide an example of using union and intersection types in TypeScript.

**উত্তর:**
```ts
// Union type
type Id = number | string;
let result: Id;
```
ইউনিয়নের(|) কারণে এখানে আইডি সংখ্যা অথবা স্ট্রিং যেকোনটা হতে পারে। 
কিন্তু ইন্টারসেকশনে নাম এবং  এজ দুটোই লাগবে , কোনটাই মিসিং হতে পারবে না। 
```ts
// Intersection type
type name={name:string }
type age={age:number }
type person=name&age
```