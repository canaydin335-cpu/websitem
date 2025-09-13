import * as pdfjsLib from 'pdfjs-dist'
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

(pdfjsLib as any).GlobalWorkerOptions.workerSrc = pdfjsWorker

export async function extractTextFromPdf(buf: ArrayBuffer){
const loadingTask = pdfjsLib.getDocument({ data: buf })
const pdf = await loadingTask.promise
let text = ''
for(let i=1; i<=pdf.numPages; i++){
const page = await pdf.getPage(i)
const content = await page.getTextContent()
const pageText = content.items.map((it:any)=>('str' in it ? it.str : '')).join(' ')
text += '\n' + pageText
}
return text
}