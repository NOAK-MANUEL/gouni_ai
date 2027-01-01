import {env,pipeline,FeatureExtractionPipeline,TextGenerationPipeline} from "@huggingface/transformers"

env.cacheDir = "./.cache/models"

let featureEmbedder: FeatureExtractionPipeline
let textGeneration:Promise<TextGenerationPipeline>

export async function getFeatureEmbedder() {
    if (!featureEmbedder) {
        featureEmbedder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
    }
    return featureEmbedder
}
export async function getTextEmbedder() {
   return (textGeneration ??= pipeline("text-generation", "onnx-community/Qwen3-0.6B-ONNX", { dtype: "q4" }));

}