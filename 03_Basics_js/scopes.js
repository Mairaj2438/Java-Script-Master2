//now let us try to ectract the values of an array separately using some funciton
//as we are studying function, we should study about the local scope and global scope , so we should focus on some deeper concsepts about the
//function, but, some people call it lexical scope , we are not going to discuss about difficult terminologies but, will understand it somehow

//so first of all , a question arises in or mind that what is actually a scope?
//so firstly, we see that what is the history behind arrival of var, let and const in javascript
//whe var is enough to define and print the value of a variable then wh we needed to define the let and const
//the asnwer is very simple that these two do not print the values of variables same as var does 
//let and const do not work like a block scope as it does before
//till we keep on adding more variables , it doesnot cause any problems till we add some curly braces{}
//in actually, these curly braces are known as the scope
//in everything, either it is function, loop or any field if js, {} is stated as the scope but
//in the objects, we do not mix up the concept at all, it s called object declaration in objects
//now thing s that if iwant to add an if condition into this section and i put three variables into it 
//first is let a , second is const b and third is var but problem is that when i console let and const 
// outside the if condition, it just says it the variable is not defined but when i want to console it 
//variable by writing it under the var, it prints the output that's the exceptional case
//so when we encapsulate these variables under the if condition, let and const are behaved as not defined if
//we try to console them outside the if {} scope, because scope specified means is that anything being declared under the scope
// and being called outside the scope gives undefined unless we are using var as variable 
//the fact is that any thing written under the declared statement is called block scope and anything being
//used outside is called global scope
let a = 40;
let b =57;
if(true){
let a =60;
const b=32;
console.log("INNER",a);
console.log("INNER",b);

}

// console.log("INNER",a);
// console.log("INNER",b);\
// so we call it a block scope and global scope 

//now the very important question is about the nested funcions, that when we define funcions.
//now how the scope works in functions under functions as nested funcitons, like i define a function 
// and then i define some variables in it but we want to call these variables under another fucntion
//it is like child can take icecream from parent but, parent cannot borrow anything from the child
//it means inside function is able of running properties defined under the upper parent fuction, but,
// parent upper function has no authority to call the propertied defined under the inside function
function one(){
     const name="mairaj"
     let age="34"
    const lastname="haider"
    
function two(){
    const department="cs"
    console.log(name)
    console.log(age)
    console.log(lastname)
}
two()
}one()
//as much as functions we define into the scopes, another stack for function call is created separatedly
//now we try to apply this nested scope or closure concept on the nested if conditions
if(true){
    const username ="haider"
    if(username==="haider")
    {
        const roll_no ="67"
        console.log(username + roll_no)
    }
    
}


// ++++++++++++++++++++++interesting ++++++++++++++++++++++++++++++++
//A very important concept in the functions is that there are many ways to define a function in javascript
//and also when we define some variables into that , first way is to define funciton with simple way like
// using function () and we just put value into it and we want to add one in the every number coming inm the console
//another way of it is like using some variable and encapsulating that function into the variable , this is
// often called as simple variable ....
// so what the core difference  between both definitions of functions is that when we write the call function 
//and enter some argument as value in the function call before the definition, it does not bother the function
//output if it is written before the defined function
//but if it is defined in a variable , and we start calling it while writing function cal +argument before the 
//defintion of function, it does not understands the input and just gives errors
//for example , 


function AddOne(num){
       return num+1
}
console.log(AddOne(78))

const addTowNumbers = function(num){
     return num+2
}
console.log(addTowNumbers(23))
console.log(process.version);

