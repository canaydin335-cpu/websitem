import { useEffect } from 'react'

export default function AgeGate({ onConfirm }:{ onConfirm: ()=>void }){
useEffect(()=>{
document.body.style.overflow = 'hidden'
return ()=>{ document.body.style.overflow = '' }
},[])

const leave = () => {
window.location.href = 'https://www.google.com' // "değilim" -> siteden at
}

return (
<div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
<div className="card p-8 max-w-md text-center">
<h2 className="text-2xl font-bold mb-2">18 yaşından büyük müsün?</h2>
<p className="text-sm text-slate-600 mb-6">İçerikte argo ifadeler olabilir.</p>
<div className="flex gap-3 justify-center">
<button onClick={onConfirm} className="px-4 py-2 rounded-xl2 bg-brand-500 text-white font-semibold">Evet</button>
<button onClick={leave} className="px-4 py-2 rounded-xl2 bg-slate-200 font-medium">Değilim</button>
</div>
</div>
</div>
)
}