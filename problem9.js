function factTor(n){
    let result =1

    for(i=1; i<=n; i++){
        result *=i;
    }


    return  result 
}

console.log(factTor(5))