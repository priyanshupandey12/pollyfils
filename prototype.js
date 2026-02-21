//Prototype ek "baap object" hai jisse dusre objects cheezein udhaarte (inherit) hain.


// an array who takes only string

function StringArray() {
    this.data=[],
    this.length=0
}

StringArray.prototype.push=function (value) {
   if(typeof value !=="string") {
    console.log("pheli fursat me nikl me loyal hoon string ko leke")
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