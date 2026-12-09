function reverseWord(str){
    const str_arr=str.split(" ");
    console.log(str_arr[1])
    
    reverse=[]
    for (var i=str_arr.length-1; i>=0 ; i--){
        reverse.push(str_arr[i]);
    }
    return reverse
}
console.log(reverseWord("Pooja Chougala"))