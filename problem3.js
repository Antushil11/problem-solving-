function isPlindrome(str){
    return str === str.split("").reverse().join("")
}

console.log(isPlindrome("madam"))
console.log(isPlindrome( "hello"))