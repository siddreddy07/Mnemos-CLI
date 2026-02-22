import readline from "readline/promises";

export async function ask(question:string) : Promise<string> {
    console.log('\n')
    const rl = readline.createInterface({
        input:process.stdin,
        output:process.stdout
    })

    const answer = await rl.question(question)
    rl.close()
    return answer.trim()
}