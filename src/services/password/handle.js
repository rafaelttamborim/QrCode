import permittedCharacter from "./utils/permitted-characters.js";

async function handle() {
    let characters = []
    let password = ""

    const passwordLenght = process.env.PASSWORD_LENGTH || 8;
 
   characters = await permittedCharacter()

    for (let i = 0; i < passwordLenght; i++){
        const index = Math.floor(Math.random() * characters.length)
        password += characters[index]
    }

    return password

}

export default handle
