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



while (true) {
  const answer = await ask(
    `${chalk.magenta('Mnemos : ')}What's On your Mind ? (type 'exit' to quit)`
  );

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


  const platform = process.platform

  const response = await llm.invoke([
    new SystemMessage(`You are a cross-platform CLI assistant , now on ${process.platform} and inside it i'm using ${platform === "win32" ? 'powershell.exe' : '/bin/bash' }.

Behavior contract:
- Tool needed → return ONLY a tool call.
- No tool needed → return ONLY text.
- Never simulate tool output.
- Never mix tool calls and text.
- Never return empty responses.
- Never use terminal chain calling && because old v doesn't support and make the commands proeprly workable.`),
    new HumanMessage(`I was about to ask : ${answer}`),
  ]);

  ailoading.stop();

  if (response.tool_calls && response.tool_calls.length > 0) {
    const aitoolres = await handleConsetToolCall(response.tool_calls,answer);

    console.log(
      chalk.magenta('Mnemos : '),
      aitoolres?.text || aitoolres
    );
  } else {
    console.log(
      chalk.magenta('Mnemos : '),
      response?.content || response?.text || "No response received."
    );
  }
}

}

main().catch((err)=>{
  console.error('Unexpected error occured :',err)
  process.exit(1)
})