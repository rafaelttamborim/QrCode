import chalk from "chalk"


const mainPrompt = [
    {
       name: "select",
       description: chalk.yellow.bold("Escolha a ferramenta (1- QrCode ou 2 - Password)"),
       pattern: /^[1-2]+$/, 
       message: chalk.white.bgRed("Escolha a opção 1 ou 2"),
       require: true
       
    }
]

export default mainPrompt