---
title: "[NodeJS] A Quick Look at class-transformer and the Record Type"
description: "A TS2559 type error in a Knex insert led me to look into class-transformer's plainToInstance/instanceToPlain and the Record<string, any> type."
categories: "library"
tag: ["library", "grammar", "nodejs", "nestjs", "typescript"]
ko_url: /library/plainToInstance&InstanceToPlain/
permalink: /en/library/plainToInstance&InstanceToPlain/
---

- About plainToInstance and instanceToPlain
- About the parameter type of Knex's insert
- About Record<string, any>

# The problem
```typescript
const insertDataList = plainToInstance(InsertDataDto, dataList);

    return repository.insert(insertDataList);
```
Here, `repository.insert` works fine at runtime, but the editor showed the following error.

```
TS2559: Type InsertDataDto[]  has no properties in common with type  Partial<T>
```

How do we fix this? In short: change the insert parameter type to `Partial<T>[]`.

---

# 1. plainToInstance and instanceToPlain?
`plainToInstance` and `instanceToPlain` are both methods from the class-transformer library.

class-transformer is a library that's handy for
converting plain objects into class objects (or the other way around).
- Plain object: an object literal
- Class object: an instance of a class with its own constructor, properties, and methods

The examples below assume a `User` class like this.
```typescript
class User {
  id: number;
  name: string;
  age: number;

  constructor(id: number, name: string, age: number) {
    this.id = id;
    this.name = name;
    this.age = age;
  }

  getIntroduceMyself() {
    return `my name is ${this.name} and i'm ${this.age}`;
  }
}
```

## 1.1. plainToClass
`plainToClass` converts a plain JavaScript object into an instance of a given class.

First, what does this print when we declare a plain object?
```typescript
const obj = {
  id: 1,
  name: 'jayden',
  age: 14,
};

console.log(obj);
console.log(obj instanceof User);
```
→   
![Console output showing the plain object printed as an Object, not a User instance](https://cogito1016.github.io/images/2025-02-01-plainToInstance&InstanceToPlain/image-3.png)   
It's just a plain object of type `object`.

But what if we run the code below, which converts the plain object into a class instance?
```typescript
const classObj = plainToClass(User, obj);

console.log(classObj);
console.log(classObj instanceof User);
console.log(classObj.getIntroduceMyself());
```
→    
![Console output showing the object converted by plainToClass into a User instance whose method can be called](https://cogito1016.github.io/images/2025-02-01-plainToInstance&InstanceToPlain/image-4.png)

## 1.2. classToPlain
`classToPlain` converts an object that is a class instance back into a plain JavaScript object.

What if we run `classObj` from above through the code below?
```typescript
const classObjToPlain = classToPlain(classObj);
console.log(classObjToPlain);
console.log(classObjToPlain instanceof User);
```
→   
![Console output showing the User instance converted back into a plain object by classToPlain](https://cogito1016.github.io/images/2025-02-01-plainToInstance&InstanceToPlain/image-5.png)   
The result is the same as the original plain JavaScript object.

There are also these methods:
- `plainToClassFromExist`, which runs plainToClass against an instance with default values set (the first parameter is an instance with default properties, not a class)
- `classToClass`, which turns an instance into another class instance (a deep copy)
---
# 2. Finding the cause: why does passing a Partial\<Entity> parameter fail?
```typescript
async insert(data: Partial<T>, ...){...}
```
First, since this is a repository method, `T` is the entity type.   

When I pass a single `InsertDataDto`, which uses `PickType` on the entity type (call it `T`),
```typescript
class insertData = plainToClass(InsertDataDto, data)
repository.insert(insertData)
```
there's no problem. But the following case fails:
```typescript
class insertDataList = plainToClass(InsertDataDto, dataList)
repository.insert(insertDataList)
```
```
TS2559: Type InsertDataDto[]  has no properties in common with type  Partial<T> 
```
This means `InsertDataDto[]` has no properties in common with the entity `T`. Passing a single `InsertDataDto` does share properties with it.
But passing `InsertDataDto[]` doesn't.

# 3. The fix
Knex expects plain JavaScript objects, `Record<string, any>[]`, or `InsertDataDto[]`.

So there are two ways to go.
## 3.1. Change the insert parameter type from Partial\<T> to Partial\<T>[]
For this parameter type, it's best to handle it with a `batchInsert` method that takes a chunk size.

## 3.2. Run insertDataList through instanceToPlain and pass it to insert
If you really want to pass it as `Partial<T>`, run `dataList` through `instanceToPlain`. `instanceToPlain` turns class instances into plain JavaScript objects,
so they become `Record<string, any>` and can be passed without a problem.

# 4. Conclusion
I went with the fix from 3.1: a `batchInsert` method with a `Partial<T>[]` parameter type.

# One more thing
## What is Record<string, any> for?
You run into `Record<string, any>` a lot when using TypeScript. In short, it lets you use JavaScript objects more precisely.
As shown below, `obj1` can't specify the type of its values, but `obj2` can.
```typescript
const obj1 = {
  key1:14,
  key2:"jayden"
}

const obj2:Record<string,number> = {
  key1:14,
  key2:2
}
```
