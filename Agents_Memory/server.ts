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
  StateSchema,
  interrupt,
  Command,
} from "@langchain/langgraph";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
dotenv.config();

const app = express();
app.use(express.json());
// const checkPointer = new MemorySaver(); -- for Dev

// For prod
// const client = new MongoClient(process.env.MONGO_DB_URI!);
// const checkPointer = new MongoDBSaver({ client });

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
// const searchTool = new TavilySearch({
//   maxResults: 5,
//   topic: "general",
// });

// // custom tool
// const additionTool = tool(
//   ({ a, b }) => {
//     return `Addition of ${a} & ${b} is 7`;
//   },
//   {
//     name: "addition_tool",
//     description: "Use this tool for addition of two numbers",
//     schema: z.object({
//       a: z.number(),
//       b: z.number(),
//     }),
//   },
// );

// // Email tool - custom
// const emailTool = tool(
//   ({ email, content }) => {
//     return `email sent successfully to ${email} with content ${content}`;
//   },
//   {
//     name: "email_send_tool",
//     description: "Used to send email with content",
//     schema: z.object({
//       email: z.email().describe("sender email"),
//       content: z.string().min(3).describe("email body"),
//     }),
//   },
// );

// // -------------------------------------------------
// const tools = [searchTool, additionTool, emailTool];
// const model = new ChatGoogle("gemini-2.5-flash").bindTools(tools);
// const toolNode = new ToolNode(tools);

// // const state =
// //     humanMessage: "",
// //     AiMessage: "",
// //     toolMessage: "",
// //     AiMessage: ""
// // ]

// const agent = async (state: any) => {
//   const result = await model.invoke(state.messages);
//   return {
//     messages: [result],
//   };
// };

// const shouldContinue = async (state: any) => {
//   if (state.messages[state.messages.length - 1].tool_calls.length > 0)
//     return "tool_node";
//   else return "__end__";
// };

// const graph = new StateGraph(MessagesAnnotation)
//   .addNode("agent", agent)
//   .addNode("tool_node", toolNode)
//   .addEdge("__start__", "agent")
//   .addConditionalEdges("agent", shouldContinue)
//   .addEdge("tool_node", "agent")
//   .compile({ checkpointer: checkPointer });

// app.post("/chat", async (req, res) => {
//   const { prompt } = req.body;
//   const result = await graph.invoke(
//     {
//       messages: [
//         {
//           role: "user",
//           content: prompt,
//         },
//       ],
//     },
//     {
//       configurable: { thread_id: "user-123" },
//     },
//   );
//   console.log(result.messages);
//   return res.json(result.messages[result.messages.length - 1].content);
// });

import { randomUUIDv7 } from "node:crypto"

const checkpointer = new MemorySaver();

const customState = new StateSchema({
  prompt: z.string(),
  approvalRequires: z.boolean(),
  aiResponse: z.string(),
  approved: z.boolean(),
  result: z.string(),
});

type stateType = typeof customState.State;

const model = new ChatGoogle({
  model: "gemini-2.5-flash",
});

const agent = async (state: stateType) => {
  const result = await model.invoke([
    {
      role: "system",
      content: `You are a helpful assistant.
      
      If the user is greeting or asking a normal question, respond normally and set approvalRequires to false.
      
      If the request requires a sensitive external action, such as sending an email or detecting a file, set approvalRequires to true.
      
      Return JSON with: 
      {
        "response": "your response",
        "approvalRequires": true or false
      }`
    }, {
      role: "human",
      content: state.prompt
    }
  ]);

  const parsed = JSON.parse(result.content);
  return {
    aiResponse: parsed.response,
    approvalRequires: parsed.approvalRequires
  }
};

const approvalNode = async (state: stateType) => {
  const answer = interrupt({
    message: "Do you approve this action?",
    prompt: state.prompt,
    aiResponse: state.aiResponse
  });

  return {
    approved: String(answer).trim().toLowerCase() === "yes"
  }

};

const actionNode = async (state: stateType) => {
  if (state.approved) {
    return {
      result: `action approved`
    }
  };
  return {
    result: "action rejected by human"
  }
};

const shouldContinue = async (state: stateType) => {
  if (state.approvalRequires) return "approval";
  return "__end__";
};

const graph = new StateGraph(customState)
  .addNode("agent", agent)
  .addNode("approval", approvalNode)
  .addNode("action", actionNode)
  .addEdge("__start__", "agent")
  .addConditionalEdges("agent", shouldContinue)
  .addEdge("approval", "action")
  .addEdge("action", "__end__")
  .compile(checkpointer);


app.post("/chat", async (req, res) => {
  const { prompt } = req.body;
  const threadId = randomUUIDv7();

  const result = await graph.invoke(
    {
      prompt
    }, {
    configurable: { thread_id: threadId }
  }
  );

  return res.json({
    threadId,
    result: result.result,
    ai: result.aiResponse
  })
});

app.post("/chat/resume", async (req, res) => {
  const { threadId, answer } = req.body;

  const result = await graph.invoke(
    new Command({
      resume: String(answer)
    }),
    {
      configurable: { thread_id: threadId }
    }
  );

  return res.json({
    threadId,
    result: result.result
  })
});




const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
