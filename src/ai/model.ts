import dotenv from 'dotenv'
dotenv.config()

import { ChatGoogle } from "@langchain/google";
import { tools } from './tools/toolAgent';


export const llm = new ChatGoogle({
apiKey: process.env.GOOGLE_API_KEY,
  model: "gemini-2.5-flash",
  maxRetries: 2,
}).bindTools(tools)