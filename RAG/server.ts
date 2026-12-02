import express from "express";
import dotenv from "dotenv";
import { ChatGoogle } from "@langchain/google";
import * as z from "zod";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";
import { QdrantVectorStore } from "@langchain/qdrant";
import fs from "node:fs";
import { PDFParse } from "pdf-parse";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
dotenv.config();

const app = express();
app.use(express.json());

const model = new ChatGoogle({
    model: "gemini-2.5-flash",
});

const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-001", // 768 dimensions
    taskType: TaskType.RETRIEVAL_DOCUMENT,
    title: "Document Title",
});

const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
    url: process.env.QDRANT_URL,
    collectionName: "RAG_Nodejs_PDF",
    apiKey: process.env.QDRANT_API_KEY,
});

const upload = async () => {
    const path = "./myNode.pdf";
    const buffer = fs.readFileSync(path);
    const pdfResult = new PDFParse({
        data: buffer,
    });
    const result = await pdfResult.getText();
    const text = result.text;

    // Chunking
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 100,
        chunkOverlap: 1,
    });
    // const texts = splitter.splitText(text);
    const docs = await splitter.createDocuments([text]);
    await vectorStore.addDocuments(docs);

};

upload();

app.post("/chat", async (req, res) => {
    const { prompt } = req.body;
    const docs = await vectorStore.similaritySearch(prompt, 5);
    const context = docs.map(doc => doc.pageContent).join("\n");
    const result = await model.invoke([
        {
            role: "system",
            content: `You are a RAG assistant and use this context ${context}`
        }, {
            role: "human",
            content: prompt
        }
    ]);
    return res.json(result.content);
})

const port = process.env.PORT || 3001;

app.listen(port, () => {
    console.log(`Server running on port: ${port}`);
});
