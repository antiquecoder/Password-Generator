const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let pasOne = document.getElementById("input1")
let pasTwo = document.getElementById("input2")
let genEl= document.getElementById("generate-el")
let length = 12

function generate(){
    let password1 = " ";
    let password2 = " ";
    for(let i=0;i<length;i++){
        string1 = Math.floor(Math.random()*characters.length)
        string2 = Math.floor(Math.random()*characters.length)
        password1 += characters[string1]
        password2 += characters[string2]
    }
  pasOne.value = password1;
  pasTwo.value = password2;

}

generate()
