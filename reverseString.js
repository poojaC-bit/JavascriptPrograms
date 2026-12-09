var reverse="";
function reverseString(str)

{
    for(var i=str_arr.length-1;i>=0;i--){
        reverse=reverse+str[i];
    }
    console.log(reverse);
    const len=reverse.length;
    console.log(len)
}
reverseString("TOM");