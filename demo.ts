/* /* /* type Stringify<T> = {
  [K in keyof T]: string;
};

type user={
    id:number,
    name:string,
    isActive:boolean,   
}

   

type StringifyUser =Stringify<user>

const user1:StringifyUser={
    id:"12",
    name:"nawaz",
    isActive:"true"
}

console.log("stringifyed user1",user1)



 */
/*
type Optional<T> = {
  [K in keyof T]?: T[K];
};

type user={
    id:number,
    name:string,
    isActive:boolean,   
}

type OptionalUsers=Optional<user>;

const user:OptionalUsers={
    id:12,
    name:"nawaz",
    
}

console.log("optional user:" ,user) */
/*
type ReadOnly<T> = {
  readonly [K in keyof T]: T[K];
};

type user={
    id:number,
    name:string,
    isActive:boolean,   
}

type ReadUsers=ReadOnly<user>;

const user:ReadUsers={
    id:12,
    name:"nawaz",
    isActive:true
    
}

console.log(user.isActive=false); */


/* type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type User = {
  id: number;
  name: string;
  isActive: boolean;
};

type UserGetters = Getters<User>;

const userGetters: UserGetters = {
  getId: () => 101,
  getName: () => "Nawaz",
  getIsActive: () => true
};

// Running
console.log(userGetters.getId());        // 101
console.log(userGetters.getName());      // Nawaz
console.log(userGetters.getIsActive());  // true */


/* type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type User = {
  id: number;
  name: string;
};


const user1:Getters<User>={

    getId:()=>1,
    getName:()=>"skb nawaz"
    
}

console.log(user1.getId()) */

/* type IsString<T> = T extends string ? true : false;

// Using it in variables
const test1: IsString<"skb nawaz">=true;
const test2: IsString<1> = false;

console.log(test1, test2); */







/* type Unwrap<T> = T extends Promise<infer U> ? U : T;

type User = {
  id: number;
  name: string;
};

type ResolvedUser = Unwrap<Promise<User>>;

const user: ResolvedUser = {
  id: 1,
  name: "Nawaz"
};

console.log(user);
 */



/* 
type Unwrap<T> = T extends Promise<infer U> ? U : T;

type User = {
  id: number;
  name: string;
};

// ✅ Case 1: T is Promise → returns U
type UnwrappedUser = Unwrap<Promise<User>>;

// ❌ Case 2: T is NOT Promise → returns T
type NormalString = Unwrap<object>;

// Using them

// Case 1
const user: UnwrappedUser = {
  id: 1,
  name: "Nawaz"
};

// Case 2
const text: NormalString = {
  id: 1,
  name: "Nawaz"
};

// Print
console.log("User:", user);
console.log("Text:", text); */



/* 
// TYPE LEVEL (your original idea)
type Unwrap<T> = T extends Promise<infer U> ? U : T;

type User = {
  id: number;
  name: string;
};

// Before (type)
type Before = Promise<User>;

// After (type)
type After = Unwrap<Before>; // User


// RUNTIME (to visualize it)

// Function that returns a Promise (BEFORE)
function getUser(): Promise<User> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Nawaz" });
    }, 1000);
  });
}

// Function that unwraps it using await (AFTER)
async function run() {
  const before = getUser(); // Promise<User>
  console.log("Before (Promise):", before);

  const after = await getUser(); // User
  console.log("After (Unwrapped):", after);
}

run(); */


type Unwrap<T> = T extends Promise<infer U> ? U : T;

// BEFORE (wrapped)
type A = Promise<number>;



// AFTER (unwrapped)
type B = Unwrap<A>; // number 

// Using it
const before: A = Promise.resolve(10);
const after: B = 10;

console.log("Before (Promise):", before);
console.log("After (Unwrapped):", after);