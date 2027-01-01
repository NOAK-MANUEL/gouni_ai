import docs from "@/data/docs.json"
import { vectorise } from "./toVector";
import { mkdir, writeFile } from "fs/promises";


async function loadVectors(){
    try {
        const docVectors = await vectorise(docs.map(d=>d.text));
    
         await mkdir("data",{recursive:true}) 
         await writeFile("data/vectors.json",JSON.stringify(docVectors))
    } catch (error) {
        console.log(error instanceof Error && error.message);
        
    }

}

loadVectors()

  


