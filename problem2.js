let str = "programming"

let count = 0

let volwes = ["A","E","I","O","U"]

for(const s of str.toUpperCase()){
    if(volwes.includes(s))
        count++
}

console.log(count)