function area(a,b) 
{
 console.log(a*b)
}
area(2,3)
//
function busp(r,e) //r--revenue,e--expenses
{
    if(r>e){
        console.log("its a profit of" +(r-e))
    }
    else if(r<e){
        console.log("its loss" +(e-r))
    
    }
    else
        console.log("no loss no profit")
}
 busp(150,100)
 ///
 function char_checker(c){
 if (c>="a" && c<="z")
    console.log("its a small letter")
else if(c>="A" && c<="Z")
    console.log("its captial letter")
else console.log("its a special or number charater")
 }
 char_checker("A")
 //
 function num_str(a)
 {
  if(typeof a==="number")
    console.log("its a number")
  else if(typeof a==="string")
    console.log("its a string")
 else
    console.log("its special character")
 }
 num_str(2)
 ///
 function pos_prime(n){
 if(n<=1){
    console.log("its is not a prime")
    return; }
for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            console.log("Not a prime number");
        }
     }
    console.log("prime number" )
    return
   // }
}
 pos_prime(1)
 //
 function type_find(x)
 {
  console.log(typeof x)
 }
 type_find("a")
 //
 function tri_area(b,h){
 console.log((1/2)*b*h)
 return;
 }
 tri_area(2,3)
 //
 function greater_number(m,n)
 {
    if(m>n)
     console.log(m+ " is greater" )   
    else if (m<n)
        console.log(+n+ " is greater")
    else console.log("m&n are equal")
 }
 greater_number(2,45)
 //
 function Fun_name() {
    console.log("Fun_name");
}
Fun_name();
//

