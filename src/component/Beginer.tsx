

// type user ={
//     name:string,
//     age: number,
//     isAdmin: boolean
// }

// import { use } from "react"

// function Beginer() {
//     {/* 1.TypeScript is a superset of javaScript
// TypeScript does static typing what that means is that whenever its been initialize it should stay as that type. for Example. */}
//     let x= 0
// x="hello"
// we will be having an error that say a type 'string' is not asignable to a number this is called implicit typing,  means otherwise the variable will be whatever value you asign 0 is a number which means x is always a number.In typeScript if you want to to be explisive and write the code your self you can write like this let x:number=0.
// typeScript will allow you to use the explisive method in a unique way whenever you are defining an argument for a function. for example function doSomething (a:number,b:string,c:boolean){if you say a="John" it will throw an error because a is a number and not a string. vice versa. }

// to handle objects in typeSCript. lets say we want to import something from an Api that has name, age, etc.... we have to write the type outside the componet so writing types in typrScript is very similar in writing an object in javaScript having properties and values example.
// type User ={
//     name:string,
//     age: number,
//     isAdmin: boolean
// }

// type User = {
// 	name: string,
// 	age: number,
// 	isAdmin?:boolean note: we can make and object type optional by adding the ? sign for example isAdmin?:boolean.
// }

//                      Array in typeScript
// if you want a variable to be array you need define the types of value thats not array follow by square brackets for example we have we have this function dosomething(x:string[]) {
// x[1] = "YouTube" but if we say x[1]=0, it will bring an error because we've already said x is a string
// }

//                 Unions and intersections in TypeScipt
// 			sometimes it may be necessary to accept multiple types for a single variable.example from our user object.
// type user = {
// 	name: string,
// 	age: number,
// 	isAdmin: boolean
// }
// lets say we want age to be eigther a number or a string all we have to do is to write the union operation which is a vertical straight light(|) note this is the same or operator in any conditional statement in PerformanceNavigationTiming.so we can say age: number | string | boolean.

// you can also use union in array that want to accept more than one data type.for example function dosomething(x: (string | number))[] {
// 	x[1]=0 so even if we say x=1 it is still valdi cause we have declared x to be a number or a string
// }we can archieve this by adding a parenthesis()

//  INTERSECTIONS
// They are exceptionally ways of extending types. For example we have two types of users ones that are admins and ones that are not
//
//     type User ={
// //     name:string,
// //     age: number,
// //     isAdmin: boolean
// // }
// & is the symbol for intersection
// type UserAdmin = User & { what this insection do is that it gives us access to all the properties of the User and the type we specified after. Note: union and intersection are opposite. union mean "or(|)" while Intersection meand "and(&)"

// }

//  REACT SPECIFIC APPLICATION OF TYPESCRIPT
// one of the most important aspect incoorperating typeScript into React is to be able to add types to the props to any giving Component. for example

// type BeginerProps ={
//     text:string,
//     count:number
// }
// export function Beginer({text, count}:BeginerProps) {
//     return(
//         <div>
//             <span>{text}</span>
//         </div>
//     )

// }

// in a case where you are working with non - primitive types for example using the word Children.in react children are reserved key words so with any type typeScript is going yto throw an error.So the way to type children is making the type React.ReactNode.whatactually is
// React.ReactNode it means it can be a string | number | boolean.The synthax will be like this.

// type type BeginerProps ={
//     children:children:React.ReactNode
// }
// export function Beginer({children}:BeginerProps) {
//     return(
//         <div>
//             <span>{children}</span>
//         </div>
//     )

// }
// in the case of useState for  example let say you have a function called setCount how do we  know the type in another component. when we hover our mouse react shows us the the type we are to use.Set count type can only be in react built in function and not outside React
//     so how do we write functions in general for example lets say
//  we have a function that is called alertMessage
// type BeginerProps = {
//    so this is the format needed to be followed while using function first, parentesis with argument and their type followed by an arrow and followed by the type that is beign retuned if there is nothing to return we leave as void alertMessage: (message: string) => void


// }

// export function Beginer({ alertMessage }: BiginerProps) {
//     <div>
//         <button onClick={() => alertMessage("Hi Friend")}>click Me!</button>
//     </div>
// }

//     return (
//         <>
//             <div>



//             </div>
//         </>
//     )
// }
// export default

//    HOW TO HANDLE OBJECT IN PROPS
// EXAMPLE:
// from our Beginertsx component
// function App() {
//   // function alertMessage(message: string) {
//   //   alert(message)
//   // }
//   const users = [
//     {name:"austin", age:26},
//     {name:"cater", age:24},
//     {name:"Julia", age:23},
//   ]

//   return (
//     <>
//       {users.map((user) => {
//         <Beginer user={user}/> you don't need to bbe explicite when doing a map statement
//       }

//       )

//       }
//       {/* <Beginer text={"Hello"} count={0}/> */}

//       {/* <Beginer alertMessage ={alertMessage}/> */}
//     </>

//   )

// }

// export default App

// how to write types

// type BeginerProps = {
//     user:user
// }
// type user = {
//     name: string,
//     age: number
    
// }

// export function Beginer({user}: BeginerProps) {
// //     return(
// //         <div>
// //            {JASON.stribyfy(user)}
// //         </div>
// //     )

// // }

// u
// USING UNIONS


// type BeginerProps = {
//     color:"red" | "blue" | "purple",
//     size:"sm" | "md" | "lg",
// }

// const colorMap = {
//     red:"bg-red-500",
//     blue:"bg-blue-500",
//     purple: "bg-purple-500"
    
//
// }

// const sizeMap = {
//     sm:"w-12 h-12",
//     md:"w-36 h-36",
//     lg:"w-72 h-72",
// }
// we can do this for any CSS class name
// export function Beginer({color,size}: BeginerProps) {
// //     return(
// //         <div>
// //          
// //         </div>
// //     )

// // }
{/* <div className={colorMap{color} + sizeMap{size}}>
    hello
</div> */}

// union types can nice especially when working with tailwind

// typeScript for event handlng
// for example  for onClick you can over the mouse to the event element and react will show you the type to use for the event

// function App() {
  // function alertMessage(message: string) {
  //   alert(message)
  // }
//   const users = [
//     {name:"austin", age:26},
//     {name:"cater", age:24},
//     {name:"Julia", age:23},
    //   ]
    
  //   function handleClick(e: React.MouseEvent<HTMLInputElement, MouseEvent>) {
        
  //   }

  // return (
  //   <>
      {/* {users.map((user) => { */}
    {/* //     <Beginer user={user}/> you don't need to bbe explicite when doing a map statement
    {/* //   } */}

      {/* )

      } */} 
      {/* <Beginer text={"Hello"} count={0}/> */}

          {/* <Beginer alertMessage ={alertMessage}/> */}
          
          {/* <input onClick={(e)=>handleClick(e)} />
    </>

  )

} */}

      {/* if you  true want to make an object or array read only. Typescripe as a feature called as const you can add after the decouration of the variable for example 
      const number = [1,2,3] as const
      same for object const myObject ={age:46} as const 
myObject.age=9 it will throw an error because it as been set as read only. */}

      {/* GENERIC FUNCTION */}
{/* A generic function is one that can work with multiple data type instead of just one. */}
