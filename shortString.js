//find shortest string in sentence
//create array of words, and crete short string and assign arr[0] 
// element to short string, iterate array, comapore the 
// arrry and short tring arr<s_string

function shortString(str){
  const str_arr=str.split(" ");
  var short_string=str_arr[0];
for (let word of str_arr){
    if (word.length<short_string.length){
        short_string=word;
    } 
}
console.log(short_string)
}
shortString(" m i am not belongs to this home anymore");
