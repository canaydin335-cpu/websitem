import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { extractTextFromPdf } from '../lib/pdf'
import { summarizeUnhinged } from '../lib/summarize'
import { speak } from '../lib/tts'
import { toast } from 'sonner'
import { bumpUsage, getUsage } from '../lib/storage'
import Player from './Player'

export default function PdfDropzone({ onRequireLogin, isLoggedIn }:{ onRequireLogin: ()=>void, isLoggedIn: boolean }){
const [playing, setPlaying] = useState<string>('')
const [busy, setBusy] = useState(false)

const onDrop = useCallback(async (files: File[])=>{
const file = files[0]
if(!file) return
if(file.type !== 'application/pdf'){ toast.error('Lütfen PDF yükleyin.'); return }

try{
setBusy(true)
const text = await extractTextFromPdf(await file.arrayBuffer())
const summary = await summarizeUnhinged(text)
bumpUsage()
setPlaying(summary)
await speak(summary)
}catch(e:any){
console.error(e)
toast.error('Özetleme sırasında sorun oluştu.')
}finally{
setBusy(false)
}
},[])

const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop, multiple:false})

return (
<div>
<div {...getRootProps()} className={`border-2 border-dashed rounded-2xl p-10 text-center transition ${isDragActive? 'border-brand-500 bg-brand-500/5':'border-slate-300 bg-slate-50'}`}>
<input {...getInputProps()} />
<p className="text-slate-600">PDF'ni sürükle-bırak ya da tıkla ve yükle</p>
</div>

<div className="mt-3 text-xs text-slate-500">Kalan ücretsiz hak: {Math.max(0, 5 - getUsage())}/5</div>

{!isLoggedIn && getUsage() >= 5 && (
<div className="mt-4">
<button onClick={onRequireLogin} className="px-4 py-2 rounded-xl2 bg-black text-white">Devam etmek için Google ile giriş yap</button>
</div>
)}

{playing && <Player text={playing} />}

{busy && <p className="mt-3 text-sm">Özetleniyor…</p>}
</div>
)
}