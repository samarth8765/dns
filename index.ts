import {
  createResponse,
  createTxtAnswer,
  startUdpServer,
} from "denamed";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: Bun.env.GEMINI_KEY,
});

startUdpServer(
  async (query) => {
    console.log("Received query:", query);
    const question = query.questions![0];
    const parseQuestion = `Answer the following question in one line or sentence 
     ${question?.name.split(".").join(" ")}`;
    console.log("Parsed question:", parseQuestion);
    console.log("Generating response for question:", parseQuestion);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: parseQuestion,
    });

    return createResponse(query, [createTxtAnswer(question!, response.text!, 1)]);
  },
  {
    port: 530,
  }
);

console.log("DNS server started on port 53530");
