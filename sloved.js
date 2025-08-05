/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var result = area / 2;
console.log(result)



/** Problem -02 ( Cycle or Laptop ) */
var money = 20900;
//write your code here
if (money >= 25000){
    console.log("Laptop")
    
}
else if ( money >= 10000){
        console.log("Cycle");
    }
else{
    console.log("Chocolate");
}



/** Problem -03 ( Medicine Planner ) */
var lastDay = 9 ;
//write your code here
for (var day = 1; day <= lastDay; day++){
    if (day % 3 === 0){
        console.log(day + "- medicine")
    }
    else{
        console.log(day + "- rest")
    }
}





/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if (fileName.startsWith("#")){
    console.log("Store")
}
else if (fileName.endsWith("pdf")){
    console.log("Store")
}
else if (fileName.endsWith("docx")){
    console.log("Store")
}
else{
    console.log("Delete")
}




/** Problem 05 - ( PH Email Generator )  */
var student= { name: "Emran" , roll: 1000 ,department: "cse" };
//write your code here

var Email=(student.name + student.roll + "." + student.department + "@ph.ac.bd")
console.log(Email)






/** Problem 06 :  (Current Salary )  */
var experience = 35 ;
var startingSalary =20000;
//write your code here
Salary = startingSalary;
for (var year = 1; year <= experience; year++){
    
    Salary = Salary + (Salary * 0.05);}
var finalSalary = Salary.toFixed(2);
console.log(finalSalary)