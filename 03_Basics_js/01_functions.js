//to understand functions deeply, we have to have the knowledge of the 
//memory management of the jaa=vascript as function work handy while
//with the developer having deep understanding of memory management of js
//simply meanings of functions are to totally encapsulate specific lines
// of code written under a one package 
//whenever we want any item, object or part of code, we can take copies from that
//specific function
//when i have to print some line or objects , we need to console it
//each and every time but, this will increase memory consumption and 
//consume more time of developer causing delay in the work deployment 
console.log("H");
console.log("G");
console.log("M");
console.log("L");
console.log("F");
//if we notice here that, for even printing these one letters
//separately, we need to writw console again and again , so we have
//to find some solution to this
//so we make a basic function to print all this code into tha function 
// we then call that function bt using  by same fucntion name and function reference
//and both function call
function myDetails()
{
console.log("H");
console.log("G");
console.log("M");
console.log("L");
console.log("F");
}
myDetails()
//now if we talk about the nomenclature of functions, we just say that the variables inside the definitions
//of function are called parameters, but when we giving reference and calling the function, the values insid
//function call are called arguments, very imprtant concept 
//and the call function can be printed under a new variable like if we are summing tow values ,
// we want to store the answer into a new variable like addTowNumbers or result
//also remember one thing that a console is a console not a thing that is used to return values
//so in function we need to use return to return the answer in a separate variable that works
//linenantly

//so let's do that
function isLoggedIn(username) {
    if (!username) {
        return "Please enter a valid username";
    }
    return username+ "just logged in";
}

console.log(isLoggedIn());


//one necessary concept of return is that after return, any kind of console isn't going to work
//so we have to avoid making and printing new console after one return is done
//any console before the return will get printed if it's defined in a legitimate console
//we can directly return the both numbers addition without first packaging both numbers under a result 
//variable
//Also very important thing to be understanable is that we can approach these fucntions with 
// string interpolation using dollar sign and using curly braces {} but we have to put the 
//specified variable into the string interpolation under curly braces and we give value under the 
//same string interpolation
function IsStudent(name){
    return `yes ${name} is a student nothing else`
}
console.log(IsStudent("Mairaj khosa"));
//i entered mairaj khosa as a value of that name variable to know about this specific 
//boy mairaj khosa either he is student or not 
//but what if no value is given at the place of variable under this console
//the answer is that we do not put any value at the place of this variable under this console
//it gives as undefined
//so for getting verfied as student , what if we first verify and counter check that either a name is 
//give or not , we use if else statement for verifying this ,//
//if there's  no username available, we just redirect user and send a message that
//please enter a user name
//in the same case if wrong username entered , it must convey to user that
//please enter a valid username
//when we get any undefined under that return , we should give a message to user to \
//write a username, it means getting undefined is the ultimate summarized outcome of not having 
//the value of any username
//so let us use an if else statement
function isLoggedIn (username){
if (!username){
     return "please enter a valid username "

}
return `${username}just logged in `
}
console.log(isLoggedIn())
//sometimes , we come across a situation where we have to build up a shopping cart and we have to add items
//and on our website when customer keeps on adding the number of items without undefuned arguments on add to cart button or page
//we have to deal with this kind of situation
//in this situation , you get price of very first argument function as return value but , you want to
//purchase more items , so we have to have an option to deal with this kind of situation/
//watch bellow
function calculateCartPrice(val1,...number3){
    return number3
}
console.log(calculateCartPrice(5));
//what if i have three price items as arguments in return function as 200, 300,600, it would still print 200 in return
//so we deal with it
//to deal with situation, we have a kind of a Rest operator, the  three horizontal dots ... is taken as of both
//Rest OPERATOTR and spread operator but, it depends on case scenario where to use spread and where to use rest
//so what this rest operator does is it just keeps on putting every item orice into the return function even if thousand of values
//into an array
//also we can also can put some values to be taken by the val function and rest of values are returned to these number3 variable
//also we can handle objects through some function, through making a new function and making some variable to call the values
//of the specified object into that function , so let us do that
const user = {
    usernameOne:"khan",
    email: "hjgf56@gmail.com",
    loginid:"679",
    password:"yourPassword"
}
function handleoObject(anyObject){
console.log(`userbaneOne is ${anyObject.usernameOne} and email is ${anyObject.email
}`)
}
handleoObject(user)

//let us try another object using functions and calling that object through a function
const product_Details ={
    product_id  :"45",
    product_expiary:"01_12_2026",
    product_name:"milkpack",
    product_category:"1/2kg"
}
function anyproduct(product){
    console.log(`product_name is ${product.product_name} and product_category is ${product.product_category}`)
}
anyproduct(product_Details);

//LET US MAKE an array to be use din the fields of a function by calling the items of arrays one by one
//one array can be build by naming some random name by putting some values into it , and defining a function, 
//and then after that 
const newArray =[ 5000,3400,4599,2394]
function returnSecondValue(getArray){
          return getArray[0];
}
console.log(returnSecondValue(newArray));
const fruitsDetails = {
    fruit_color:"green",
    fruit_name:"apple",
    fruit_taste:"sweet",
    fruit_id:"67",
    fruit_weight:"5kg",
    fruit_price:"RS 1200"
}
function fruitcCalling(fruit)
//here we should always try retrieving item details through using some parameter that catches all values from the upper global variable
//as fruitsDetails, so fruit is a placeholder and is like an empty box that is used to catch up all values from upper global variable 
//and then we retrieve all items using string interpolation
{
    console.log(`fruit color is ${fruit.fruit_color} and fruit name is ${fruit.fruit_name} and fruit id is ${fruit.fruit_id}`)
}
fruitcCalling(fruitsDetails);
//now let us try to make another array under and access its elemnts using a function
 const myOneArray =["apple","orange", "banana","sugarcane", "abbasi"]
 function everyLiteral(arrayindexes){
    console.log("the first element of array is "+arrayindexes[2])
 }
 everyLiteral(myOneArray);
    
 
const AllReels ={
    reelone:"a meme about two politicians",
    reeltwo:"about hardwordwork and its rewards",
    reelthree:"about happiness ",
    reelfour:"about fighting"

}
function getAllreels(reel){
    console.log(`the reel one is ${reel.reelone} and reel three is ${reel.reelthree} and reel four is ${reel.reelfour}`)

}
getAllreels(AllReels);
//in above piece of code, i have built an object having four reels and detail of each reel will be fetched by a function anf also,
//one parameter is taken as for granted as an empty space and also this space is used to fetch all elements into that space
//also, one argument is used to call all values through use of that parameter by function call
const myThirdArray =["mairaj haider", "asif saleem","nouman saleem","kishan kumar","alex cary"

]
function getArrays(arrayfetch){
    console.log("the first name in the array is" + myThirdArray[0] +"and second name in the array is "+ typeof(myThirdArray[4]))
}
getArrays(myThirdArray);
//the main objective of the arrayfetch in this field is to fetch out all the names present in the array are carried in an empty space 
//to later call by the specific function and encapsulating that sanswer in the array output
//

//now let us try to attempt spme tasks of objects and arrays
const Students ={
    student_id:"7483",
    student_rollNo:"32872",
    student_department:"coputer science",
    student_name:"adrees hussain"
}
function getstudent(studnetdetails){
    console.log(`the student id is : ${studnetdetails.student_id} , student roll no is ${studnetdetails.student_rollNo}, student name is ${studnetdetails.student_name}`)
}
getstudent(Students);
