
// let age = 18;
// let text1 = "You can Not drive!";
// let text2 = "you can not drive:";

// if (age >= 18) {
//   text = "You can drive!";
//   console.log(text1);
// }else{
//     console.log(text2);
// }


// let mark = 66;
// if (mark >= 80){
//   console.log("Your grade is A+");
// }else if(mark >=70){
//   console.log("Your grade is A");
// }else if(mark >=60){
//   console.log("Your grade is A-")
// }else if(mark >=50){
//   console.log("Your grade is B")
// }else if(mark >=40){
//   console.log("Your grade is C")
// }else if(mark >=33){
//   console.log("Your grade is B")
// }else{
//   console.log("Your grade is F")
// }


let score = 700;
switch(true){
  case(score >=80 && score<=100):
  grade = "A+";
  console.log(grade);
  break;
   case(score >=70 && score<=79):
  grade = "A";
  console.log(grade);
  break;
   case(score >=60 && score<=69):
  grade = "A-";
  console.log(grade);
  break;
   case(score >=50 && score<=59):
  grade = "B";
  console.log(grade);
  break;
   case(score >=40 && score<=49):
  grade = "C";
  console.log(grade);
  break;
   case(score >=33 && score<=49):
  grade = "D";
  console.log(grade);
  break;
   case(score >=0 && score<=32):
  grade = "F";
  console.log(grade);
  break;
  default:
    grade ="Invalid Score";
    console.log(grade);
}