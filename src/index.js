import prompt from "prompt";
import mainPrompt from "./prompts-schema/schema-main.js"
import createQrcode from "./services/qrCode/create.js";
import createPassword from "./services/password/create.js";

async function main() {
    prompt.get(mainPrompt, async (err, choose) => {
        if(choose.select == 1) await createQrcode()        
        if(choose.select == 2) await createPassword()
    })

    prompt.start()
}

main()