// app/actions.ts
"use server"
import { answer, Message } from "@/lib/answer";

export async function askFromServer(question: string,history:Message[]) {
  return new ReadableStream<string>({
    async start(controller) {
      try {
        await answer(question, history,(piece) => controller.enqueue(piece));
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });
}