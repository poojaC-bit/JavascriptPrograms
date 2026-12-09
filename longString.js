//take string and find the longest word in a string
// if the iterareted value is greater that the actuallong value then assign iterated value toActulal lomg value
class Program1{
    
    findLongestWord(){
    var long_word="";
    var word = "My recommendation: Don't change your Playwright test code yet.";
    var arrwords=word.split(" ");
    console.log(arrwords);
    for(var value of arrwords){
        if(value.length>long_word.length){
            long_word=value;
        }
    }
     console.log(long_word)
    }
}

     const program=new Program1();
    program.findLongestWord();
   