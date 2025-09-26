//typescript 
//Enum
//Enum is a kind of special class which represents the group of the constant value.
//By default enum start to initilize the variable with the 0 and then it will increase the count.
var Customer_Group_1;
(function (Customer_Group_1) {
    Customer_Group_1[Customer_Group_1["William"] = 0] = "William";
    Customer_Group_1[Customer_Group_1["Clerk"] = 1] = "Clerk";
    Customer_Group_1[Customer_Group_1["John"] = 2] = "John";
    Customer_Group_1[Customer_Group_1["Andy"] = 3] = "Andy";
    Customer_Group_1[Customer_Group_1["Mery"] = 4] = "Mery";
})(Customer_Group_1 || (Customer_Group_1 = {}));
console.log("William number is : " + Customer_Group_1.William); //0
console.log("Clerk number is : " + Customer_Group_1.Clerk); //1
console.log("John number is : " + Customer_Group_1.John); //0
console.log("Mery number is : " + Customer_Group_1.Mery); //1
s;
