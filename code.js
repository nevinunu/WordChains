let sentence;
let lastWord;
document.getElementById("submit").onclick = function(event) {
    event.preventDefault(); // Prevent form submission
    sentence = document.getElementById("inputbox").value;
    lastWord = getLastWord(sentence);
    console.log(lastWord);

}
 /* This function gets the last word of the sentence*/
function getLastWord(sentence) {
 
let word = sentence.trim().split(" ");
return word[word.length - 1];
}

//while(){

//}
//document.getElementById("firstWord"){}