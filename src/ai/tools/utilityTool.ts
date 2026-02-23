import util from 'util'
import {exec} from 'child_process'
import {tool} from '@langchain/core/tools'
import {z} from 'zod'

const execAsync = util.promisify(exec)

//fn. declarations
export const runTerminal = async ({ cmd }: { cmd: string } = { cmd: '' }) => {
  try {

    const shell = process.platform === 'win32' ? 'powershell.exe' : '/bin/bash'

    console.log("Platform : ",shell)

    const { stdout, stderr } = await execAsync(cmd,{shell});
    return stdout || stderr;
  } catch (error: any) {
    return error.stderr || error.stdout || error.message;
  }
};



//fn as tool declaration
export const runTerminalTool = tool(runTerminal,
  {
    name: "run_terminal",
    description: "Run a safe shell command on your machine. Use with user confirmation.",
    schema: z.object({
      cmd: z.string().describe("The shell command to run"),
    }),
  }
)

