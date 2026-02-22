import chalk from "chalk";
import figlet from "figlet"




export function printBanner(text:string, color:keyof typeof chalk = 'magenta'){
    const ascii = figlet.textSync(text,{
        horizontalLayout:"default",
        verticalLayout:"default"
    })

    const colorFn = chalk[color] as (text:string) => string

    console.log(colorFn(ascii))
}