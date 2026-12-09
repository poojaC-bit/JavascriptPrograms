function removeduplicatechar(str){
 let freq={};
 let result="";
 for (let i=0;i<str.length;i++){
    let ch=str[i];
if(!freq[ch]){
    freq[ch]=true;
    result=result+ch;
}
}
return result;
}
console.log(removeduplicatechar("Pooja"))