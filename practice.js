function practice(str){
    var freq={};
    str = str.replace(/\s/g, "");
    for (let i of str){
       
        freq[i]=freq[i]?freq[i]+1:1;
    }

var duplicate=[];
for (var ch in freq){
    if(freq[ch]>1){
        duplicate[duplicate.length]={character:ch,count:freq[ch]}
    }
}
return duplicate
}


console.log(practice("Java Scripts Programming"));