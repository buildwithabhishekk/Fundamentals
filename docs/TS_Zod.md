# Validation - Compile and Runtime

- TypeScript is a statically typed superset of JavaScript that adds optional types to the language.

- TypeScript is a superset of JavaScript that adds static typing, interfaces, and advanced tooling to the language

## TS - **unknown** av any

- **unknown** which is the type-safe counterpart of any. Anything is assignable to **unknown**, but **unknown** isn't assignable to anything but itself and any without a type assertion or a control flow based narrowing.   
Likewise, no operations are permitted on an **unknown** without first asserting or narrowing to a more specific type.

- any lets you do anything you want.  
**unknown** doesn't let you do anything at all without checking the type first.

- any: Completely disables type checking. You can perform any operation on it, even invalid ones, and the compiler won’t complain.  
**unknown**: Type-safe alternative. You must narrow or assert the type before using it.

- Use **unknown** for dynamic data (APIs, JSON, user input).  
Narrow **unknown** with type guards before use.

- The Package Delivery Analogy  
Using any is like accepting all packages without inspection and immediately plugging in whatever's inside. Could be a new computer... or something that'll set your house on fire.  
Using **unknown** is like accepting all packages but inspecting them first. You can still get anything delivered, but you'll check if it's a computer before trying to plug it in.

- The Password Analogy  
any is like giving admin access to everyone who walks into the building.  
**unknown** is like having a reception desk where everyone has to show ID before getting the right access badge.

- The **never** type is different from **unknown** and **any** types, as it represents values that will never occur.   
It should be used as a return type for functions that will never return or throw an error. This helps in making the code more readable and maintainable, as it clearly communicates the intent of the function.

- In TypeScript, the **Record** type is a utility type that represents an object type with keys and values of a specific type. It is often used when you want to define a type for the keys and values of an object.

- A Record<K, T> is an object type whose property keys are K and whose property values are T.   
That is, keyof Record<K, T> is equivalent to K, and Record<K, T>[K] is (basically) equivalent to T.

    ```
        type CatName = "miffy" | "boris" | "mordred";
        
        interface CatInfo {
        age: number;
        breed: string;
        }
        
        const cats: Record<CatName, CatInfo> = {
        miffy: { age: 10, breed: "Persian" },
        boris: { age: 5, breed: "Maine Coon" },
        mordred: { age: 16, breed: "British Shorthair" },
        };
        
        cats.boris;
        
        const cats: Record<CatName, CatInfo>
    ```
---

## TS - Assertions

- Type assertions tell TypeScript: “Trust me, I know better than you. This value is of type X, even if you can’t infer it.” They are a way to override TypeScript’s static type checker when you have more context about a value’s type than the compiler.

- They are compile-time only. They do not modify the value at runtime or perform any type conversion (unlike, say, Number("123") in JavaScript). Their sole purpose is to help TypeScript’s type checker understand the value’s type.

- When direct assertions fail, the as unknown as x pattern comes to the rescue.    
  Let’s break it down:  
  
    *// Step 1: Assert the original type to 'unknown'  
    // Step 2: Assert 'unknown' to the target type 'x'*  
    const result = originalValue as unknown as x;   

    - First assertion (as unknown): *Any type can be asserted to unknown. TypeScript allows this because unknown is designed to represent values whose type is not yet known, so it’s a safe intermediate.*
    - Second assertion (as x): *From unknown, you can assert to any type. TypeScript allows this because unknown is a blank slate—if you, the developer, claim it’s type x, TypeScript defers to your judgment (with a caveat: it will still warn if x is a union with no overlap, but this is rare).*

    In short, unknown makes your intent clearer and reduces the risk of accidental type violations.

- In TypeScript, the "as" keyword is used for type assertion, which allows us to manually set the data type of a variable and prevent the compiler from inferring it on its own.

- While the "as" keyword can be useful for type assertion in TypeScript, it has some drawbacks that developers should be aware of:

    1. It can lead to runtime errors: When using "as" to perform type assertion, the compiler is forced to accept the developer's assertion as true, even if it's not. This can lead to runtime errors if the type assertion is incorrect.

    2. It can disable type checking: When using "as" to perform type assertion, the compiler's type checking is disabled for that variable or expression. This can make it more difficult to catch type errors and can lead to more bugs in the code.

    3. It can make the code less readable: Overuse of the "as" keyword can make the code harder to read and understand, especially for developers who are not familiar with the codebase.

    4. It can be a sign of poor design: In some cases, the need to use "as" for type assertion may indicate a flaw in the design of the code, such as insufficient type information or a poorly defined interface.

- as: I'm forcing this to be a certain type, don't check anything.  
Explicit typing: Type is decided by my annotation, ignore the actual values.  
satisfies: Type is decided by actual values, then validated against the constraint.  