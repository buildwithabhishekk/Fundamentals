import express from "express";
import dotenv from "dotenv";
// import { GoogleGenAI } from "@google/genai";
import { TavilySearch } from "@langchain/tavily";
import { ChatGoogle } from "@langchain/google";
import { tool, createAgent, Tool } from "langchain";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import * as z from "zod";
import {
  MessagesAnnotation,
  StateGraph,
  Annotation,
} from "@langchain/langgraph";
dotenv.config();

const app = express();
app.use(express.json());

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

app.post("/chat", async (req, res) => {
  const { prompt } = req.body;
  // const model = new ChatGoogle("gemini-2.5-flash");
  // const result = await model.invoke(prompt);
  // return res.json(result.text);

  const agent = createAgent({
    model: "google:gemini-2.5-flash",
    tools: [searchTool, additionTool, emailTool],
  });
  const result = await agent.invoke({
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });
  return res.json(result.messages[result.messages.length - 1]);
});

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

const State = Annotation.Root({
  ...MessagesAnnotation.spec,
  status: Annotation<string>,
  notes: Annotation<string[]>({
    reducer: (current, update) => [...current, ...update],
    default: () => [],
  }),
});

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
  .compile();

app.post("/chat-with-langgraph", async (req, res) => {
  const { prompt } = req.body;
  const result = await graph.invoke({
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });
  console.log(result.messages);
  return res.json(result.messages[result.messages.length - 1].content);
});

const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
