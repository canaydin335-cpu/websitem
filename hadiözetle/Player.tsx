export default function Player({ text }:{ text:string }){
return (
<div className="mt-6 p-4 bg-white rounded-xl border border-slate-200">
<p className="whitespace-pre-wrap leading-relaxed">{text}</p>
</div>
)
}