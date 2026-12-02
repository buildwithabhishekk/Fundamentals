import { ChatGoogle } from "@langchain/google";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import express from "express";

const app = express();
const port = process.env.PORT || 5000;
app.use(express.json());

const model = new ChatGoogle({
    model: "gemini-2.5-flash",
});

const client = new Client({
    name: "client",
    version: "1.0.0",
});

async function start() {
    const transport = new StdioClientTransport({
        command: process.execPath,
        args: ["server.ts"],
    });

    await client.connect(transport);

    const { tools } = await client.listTools();
    console.log(tools);

    const modelWithTools = model.bindTools(
        tools.map((tool) => ({
            type: "function",
            function: {
                name: tool.name,
                description: tool.description,
                parameters: tool.inputSchema,
            },
        })),
    );

    app.post("/chat", async (req, res) => {
        const { prompt } = req.body;
        const response = await modelWithTools.invoke([
            {
                role: "human",
                content: prompt,
            },
        ]);

        if (response.tool_calls?.length) {
            const tool = response.tool_calls[0];
            const result = await client.callTool({
                name: tool.name,
                arguments: tool.args
            });
            return res.json(result.content[0].text);
        }

        return res.json(response.content);
    });
}

start();

app.listen(port, () => {
    console.log(`Server listening on port: ${port}`);
});
