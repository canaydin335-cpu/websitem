import { useEffect, useState } from 'react'
import AgeGate from '.componentsAgeGate'
import LeftCharacter from '.componentsLeftCharacter'
import PdfDropzone from '.componentsPdfDropzone'
import { Toaster } from 'sonner'
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from 'firebaseauth'
import { initFirebase } from '.libfirebase'
import { canUseMoreFree } from '.libstorage'

initFirebase()

export default function App(){
const [allowed, setAllowed] = useState(false)
const [user, setUser] = useStateany(null)

useEffect(()={
const auth = getAuth()
return onAuthStateChanged(auth, setUser)
},[])

const signInGoogle = async () = {
const auth = getAuth()
const provider = new GoogleAuthProvider()
await signInWithPopup(auth, provider)
}

if(!allowed) return AgeGate onConfirm={()=setAllowed(true)} 

const mustLogin = !canUseMoreFree() && !user

return (
div className=min-h-screen flex items-center justify-center p-6
Toaster richColors 
div className=w-full max-w-5xl grid grid-cols-1 mdgrid-cols-2 gap-8 items-stretch
{ SOL Animasyon }
div className=card p-6 flex items-center justify-center
LeftCharacter 
div

{ SAĞ Başlık + Yükleme }
div className=card p-8 flex flex-col justify-center gap-6
h1 className=text-3xl mdtext-4xl font-bold leading-tight
Notlarını span className=text-brand-500Professorspan ile özetle
h1

{mustLogin  (
button onClick={signInGoogle} className=px-5 py-3 rounded-xl2 bg-black text-white font-medium hoveropacity-90
Google ile devam et
button
)  (
PdfDropzone onRequireLogin={signInGoogle} isLoggedIn={!!user} 
)}
div
div
div
)
}