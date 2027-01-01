import docs from "@/data/docs.json"
import { vectorise } from "./toVector"
import docVectors from "@/data/vectors.json"

const MIN_SCORE = 0.32
export const search= async (question: string)=>{
    const [q] = await vectorise([question])
      const ranked = docs.map((d,i)=>({...d, score: docVectors[i].reduce((preVal,curVal,curIndex)=> preVal+curVal*q[curIndex],0)})).sort((a,b)=>b.score-a.score).slice(0,3)

     return ranked.slice(0,10).filter(rank=> rank.score > MIN_SCORE )

} 
