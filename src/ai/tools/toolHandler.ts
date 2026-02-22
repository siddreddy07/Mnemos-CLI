import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ask } from "../../utils/input";
import { llm } from "../model";
import { runTerminal } from "./utilityTool";




const availabletools: Record<string,any> = {
    run_terminal : runTerminal
}

export async function handleConsetToolCall(toolCalls:any[], question:string) {

    let response

    for(const call of toolCalls){
        const tool = availabletools[call.name]

        if(!tool){
            continue
        }

        const consent = await ask(
      `AI wants to run tool: ${call.name} with args ${JSON.stringify(
        call.args
      )}\nExecute? (y/n) `
    );

    if(consent.toLowerCase() !== 'y'){
        console.log('Skipped Tool Execution')
        continue
    }
    
    console.log('Call : ',call)
    const output = await tool(call.args)

    if(output.includes('fatal') || output.includes('not')){
    console.log('False Case inside Terminal :', output)
    return output
}

    response = await llm.invoke([
        new SystemMessage("You are helpful assistant"),
        new HumanMessage(`User asked: ${question}\nTool ${call.name} output: ${output}`)
    ])
    }

    return response

}