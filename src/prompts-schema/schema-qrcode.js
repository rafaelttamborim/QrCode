import chalk from "chalk";

const promptQrcode = [
    {
        name: "link",
        description: chalk.yellowBright('Digite o link para gerar o QrCode'),

    },
    {
        name:"type",
        description: chalk.yellow('Escolha entre o tipo de QrCode (1- Normal ou 2- Terminal)'),
        pattern: /^[1-2]+$/,
        message: chalk.white.bgRed('Opção inválida: Escolha entre 1 e 2 '),
        require: true 
    }
]

export default promptQrcode