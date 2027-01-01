import * as cheerio from "cheerio"
import { mkdir, writeFile } from "fs/promises"
import { urls } from "./url"
type Data={
    source:string,
    text:string
}
const docs:Data[] = []
async function main() {
    try {
        for(const url of urls){
            const res = await fetch(url)
            if(!res.ok)continue
            const page = await res.text()
        const $= cheerio.load(page)

                $("script, style, noscript, nav, header, footer").remove();
            $(".kingster-top-bar, .kingster-mobile-header-wrap").remove(); // my guess at the class names

            let content = $(".kingster-page-wrapper");
            if (content.length < 1) content = $("body");
                    const body = content.text().replace(/\s+/g," ").trim().split(" ")
            for(let i=0; i<body.length;i++){
                
                const min =i 
                i+=150
                docs.push({source:url,text: body.slice(min,i).join(" ")})
            }

            
        }
        await mkdir("data",{recursive:true})
        await writeFile("data/docs.json", JSON.stringify(docs,null,2))
    } catch (error) {
        console.log(error instanceof Error && error.message);
        
    }
}
main()