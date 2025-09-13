import Lottie from 'lottie-react'
import anim from '/lottie-professor.json'

export default function LeftCharacter(){
return (
<div className="w-full aspect-[3/4] max-w-sm">
<Lottie animationData={anim} loop={true} />
</div>
)
}