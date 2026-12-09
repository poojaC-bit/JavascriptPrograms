//create empty object
//intiate forloop to irerate the string
//createvaraiable and add all cahrecter to that ch=str[i]
//now check that frq[ch]===undefined then freq=1
//else frq+=1;
function frequencyofCharecter(str){
    const freq={};
    for (var i=0;i<str.length;i++){
        const ch=str[i];
        if(freq[ch]===undefined){
            freq[ch]=1;
        }
        else{
            freq[ch]=freq[ch]+1;
        }
    }
    return freq;
}
console.log(frequencyofCharecter("Banana"));
