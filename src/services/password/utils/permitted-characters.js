async function permittedCharacter() {

    let permitted = []

     if(process.env.UPPERCASE === "true"){
        permitted.push(... "ABCDEFGHIJKLMNOPQRSTUVWXyZ")
    }

    if(process.env.LOWERCASE === "true"){
       permitted.push(... 'abcdefghijklmnopquvwyz') 
    }

    if(process.env.NUMBERS === "true"){
       permitted.push(... '0123456789') 
    }

    if(process.env.SPECIAL === "true"){
       permitted.push(... '!@#$%&*()-_') 
    }

    return permitted
}

export default permittedCharacter