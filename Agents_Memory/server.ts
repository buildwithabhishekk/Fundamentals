import express from "express";
import dotenv from "dotenv";
import { TavilySearch } from "@langchain/tavily";
import { ChatGoogle } from "@langchain/google";
import { tool, createAgent } from "langchain";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import * as z from "zod";
import { MongoClient } from "mongodb";
import {
  MessagesAnnotation,
  StateGraph,
  Annotation,
  MemorySaver,
} from "@langchain/langgraph";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
dotenv.config();

const app = express();
app.use(express.json());
// const checkPointer = new MemorySaver(); -- for Dev

// For prod
const client = new MongoClient(process.env.MONGO_DB_URI!);
const checkPointer = new MongoDBSaver({ client });

/**
 * Custom state
 * state = {
 *  prompt= user prompt,
 *  approval_required= yes/no,
 *  aiResponse= ai response,
 *  approved= true / false,
 *  result = final
 * }
 */


// -------------------------------------------------
// Built-in tool
const searchTool = new TavilySearch({
  maxResults: 5,
  topic: "general",
});

// custom tool
const additionTool = tool(
  ({ a, b }) => {
    return `Addition of ${a} & ${b} is 7`;
  },
  {
    name: "addition_tool",
    description: "Use this tool for addition of two numbers",
    schema: z.object({
      a: z.number(),
      b: z.number(),
    }),
  },
);

// Email tool - custom
const emailTool = tool(
  ({ email, content }) => {
    return `email sent successfully to ${email} with content ${content}`;
  },
  {
    name: "email_send_tool",
    description: "Used to send email with content",
    schema: z.object({
      email: z.email().describe("sender email"),
      content: z.string().min(3).describe("email body"),
    }),
  },
);

// -------------------------------------------------
const tools = [searchTool, additionTool, emailTool];
const model = new ChatGoogle("gemini-2.5-flash").bindTools(tools);
const toolNode = new ToolNode(tools);

// const state =
//     humanMessage: "",
//     AiMessage: "",
//     toolMessage: "",
//     AiMessage: ""
// ]

const agent = async (state: any) => {
  const result = await model.invoke(state.messages);
  return {
    messages: [result],
  };
};

const shouldContinue = async (state: any) => {
  if (state.messages[state.messages.length - 1].tool_calls.length > 0)
    return "tool_node";
  else return "__end__";
};

const graph = new StateGraph(MessagesAnnotation)
  .addNode("agent", agent)
  .addNode("tool_node", toolNode)
  .addEdge("__start__", "agent")
  .addConditionalEdges("agent", shouldContinue)
  .addEdge("tool_node", "agent")
  .compile({ checkpointer: checkPointer });

app.post("/chat", async (req, res) => {
  const { prompt } = req.body;
  const result = await graph.invoke(
    {
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    },
    {
      configurable: { thread_id: "user-123" },
    },
  );
  console.log(result.messages);
  return res.json(result.messages[result.messages.length - 1].content);
});

const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
