    function frequencyofDuplicateChar(str){
        let frequency={};
        for (let i=0; i<=str.length-1;i++) {
            let ch=str[i];
            frequency[ch]=frequency[ch]?frequency[ch]+1:1;
        }
        let duplicate=[];
        for( let char in frequency ){
            // if(frequency[char]>1){
            //     duplicate[duplicate.length]=char;
            // }
            if (frequency[char]>1){
                duplicate[duplicate.length]={charecter:char, count:frequency[char]}
            }
        }
        return duplicate

    }
    console.log(frequencyofDuplicateChar("Programming"));