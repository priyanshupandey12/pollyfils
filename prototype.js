//Prototype ek "baap object" hai jisse dusre objects cheezein udhaarte (inherit) hain.


// an array who takes only string

function StringArray() {
    this.data=[],
    this.length=0
}

StringArray.prototype.push=function (value) {
   if(typeof value !=="string") {
    console.log("pheli fursat me nikl me loyal hoon even leta hoon")
    return 
   }
   this.data[this.length]=value;
   this.length++;
}


StringArray.prototype.print=function() {
    console.log(this.data)
}

let arr = new StringArray()

arr.push("Priyanshu")   
arr.push("Hello")      
arr.push(123)           
arr.push(true)          
arr.push("World")       
arr.print() 



// who takes an even array 


function EvenArray() {
    this.data=[],
    this.length=0
}

EvenArray.prototype.push=function (value) {
   if(typeof value !=="number" || value%2!==0) {
    console.log("pheli fursat me nikl me loyal hoon string ko leke")
    return 
   }

   this.data[this.length]=value;
   this.length++;
}


EvenArray.prototype.print=function() {
    console.log(this.data)
}

EvenArray.prototype.pop=function() {
   if (this.length === 0) {
    console.log("Array khali hai")
    return
  }
  this.data.length = this.length - 1
  
}

EvenArray.prototype.myMap=function(mympfunc) {
  let newData=[];
  for(let i=0;i<this.data.length;i++) {
    newData[i]=mympfunc(this.data[i]) 
  }
  return newData;
}


let arr1 = new EvenArray()

arr1.push("Priyanshu")   
arr1.push("Hello")      
arr1.push(123)           
arr1.push(8)          
arr1.push(4) 
//arr1.pop()      
arr1.print() 
let result = arr1.myMap(function(value) {
    return value * 2
})
console.log(result)

