#!/usr/bin/env node
import ora from 'ora'
import { ask } from "../utils/input"
import { printBanner } from '../utils/banner'
import chalk from 'chalk'
import { AIloadingmessages } from '../constants'
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { llm } from '../ai/model';
import { handleConsetToolCall } from '../ai/tools/toolHandler'



async function main() {

  printBanner('Mnemos','magenta')
  console.log(chalk.magenta('Mnemosyne (Greek goddess of memory)'))

  const spinner = ora({
      text: "Gearing up AI Memory",
      color: 'magenta',
      spinner: 'aesthetic'
  }).start()

  await new Promise((resolve)=> setTimeout(resolve,2000))

  spinner.succeed('AI Memory Loaded !')

  console.log("Welcome to Ai-Memory...")

  let idx = 0;


    const platform = process.platform
    
      const messages = [
new SystemMessage(`
You are Mnemos, a system automation AI.

You can use tools to interact with the local environment.
When needed:
- Choose the correct tool.
- Provide valid arguments.
- Wait for tool results before continuing.
- Fix errors if they occur.

Environment:
- OS platform: ${platform}
Avoid destructive operations.
Keep explanations minimal.
`),
      ];


while (true) {
  const answer = await ask(
    `${chalk.magenta('Mnemos : ')}What's On your Mind ? (type 'exit' to quit)`
  );

  messages.push(new HumanMessage(`I was about to ask : ${answer}`))


  if (answer.toLowerCase() === 'exit') break;

  const ailoading = ora({
    color: "magenta",
    spinner: "arc",
    text: chalk.magenta(AIloadingmessages[idx]),
  });

  const interval = setInterval(() => {
    idx = (idx + 1) % AIloadingmessages.length;
    ailoading.text = chalk.magenta(AIloadingmessages[idx]);
  }, 1000);

  ailoading.start();

  const response = await llm.invoke(messages);

  ailoading.stop();

  if (response.tool_calls && response.tool_calls.length > 0) {
    const aitoolres = await handleConsetToolCall(response.tool_calls,answer);
    messages.push(aitoolres)

    continue
  } 

      console.log(
      chalk.magenta("Mnemos : "),
      response.content || "No response"
    );

    continue;
}

}

main().catch((err)=>{
  console.error('Unexpected error occured :',err)
  process.exit(1)
})