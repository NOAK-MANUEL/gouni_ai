import { getFeatureEmbedder } from "./model"


  export async function vectorise(texts:string[]):Promise<number[][]> {
    const embed = await getFeatureEmbedder()
  const out = await embed(texts,{pooling:"mean", normalize:true})
  return out.tolist()
}