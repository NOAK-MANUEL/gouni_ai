import { search } from "./search";
import { getTextEmbedder } from "./model";
import { TextStreamer } from "@huggingface/transformers";

const model = await getTextEmbedder()

export type Message = { role: "user" | "assistant"; content: string; };


export async function answer(text:string,history:Message[],onToken:(piece:string)=>void) {
  const streamer = new TextStreamer(model.tokenizer,{
  skip_prompt:true,
  skip_special_tokens:true,
  callback_function: (piece:string)=>onToken(piece),
})
const previous = history.findLast((m) => m.role === "user")?.content ?? "";
const matches = await search(`${previous} ${text}`);
 
  const out= await model([{role:"system", content: `
    You are the student support assistant for Godfrey Okoye University, built by buzigrowth.com.
    Talk naturally and warmly, in plain English.
    Reply to greetings and thanks normally.
    For school facts, use only the Context. Never guess fees, dates, steps or phone numbers.
    If the Context doesn't answer the question, say so and suggest the school office.
    If a question is unclear, ask what they mean.
    Reply in plain text, briefly.
     Context: ${matches.map(ma=>`[${ma.source}]\n${ma.text}`).join("\n\n")}
    `} ,
    ...history.slice(-6),
    {role:"user", content:text}],{
    max_new_tokens:300,
    streamer: streamer,
    do_sample:true,
    temperature:0.4,
    tokenizer_encode_kwargs:{enable_thinking:false}
   })
   const reply = out[0].generated_text.at(-1)?.content?.toString() ||"Something went wrong"

  onToken(reply)
   
}