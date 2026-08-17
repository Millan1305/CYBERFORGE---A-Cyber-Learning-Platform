import { useEffect, useRef, useState } from "react";

export default function Terminal({ open, onClose }) {

  const screenRef = useRef(null)
  const emulatorRef = useRef(null)

  const [fullscreen,setFullscreen] = useState(false)

  useEffect(()=>{

    if(!open) return

    const start = ()=>{

      emulatorRef.current = new window.V86Starter({
        wasm_path:"/libs/asset/v86.wasm",
        memory_size:128*1024*1024,
        vga_memory_size:8*1024*1024,
        screen_container:screenRef.current,
        bios:{url:"/libs/asset/seabios.bin"},
        vga_bios:{url:"/libs/asset/vgabios.bin"},
        cdrom:{url:"/libs/asset/os.iso"},
        autostart:true
      })

    }

    if(!window.V86Starter){

      const script=document.createElement("script")
      script.src="/libs/asset/libv86.js"
      script.onload=start
      document.body.appendChild(script)

    }else{
      start()
    }

  },[open])


  // ESC exit fullscreen
  useEffect(()=>{

    const escHandler=(e)=>{
      if(e.key==="Escape"){
        setFullscreen(false)
      }
    }

    window.addEventListener("keydown",escHandler)

    return ()=>window.removeEventListener("keydown",escHandler)

  },[])


  if(!open) return null


  return(

<div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999]">

<div
className={`bg-black rounded-lg overflow-hidden transition-all duration-300
${fullscreen ? "w-screen h-screen" : "w-[85vw] h-[80vh]"}`}
>

{/* HEADER */}

<div className="bg-gray-900 text-white px-4 py-2 flex justify-between items-center">

<span>CyberForge Linux Terminal</span>

<div className="flex gap-4">

<button
onClick={()=>setFullscreen(!fullscreen)}
className="text-white"
>
⬜
</button>

<button
onClick={onClose}
className="text-red-500"
>
✕
</button>

</div>

</div>


{/* TERMINAL */}

<div
ref={screenRef}
tabIndex={0}
style={{
width:"100%",
height:"calc(100% - 40px)",
background:"black"
}}
>

<div className="screen">
<canvas style={{width:"100%",height:"100%"}}></canvas>
</div>

<div className="terminal"></div>

</div>

</div>

</div>

  )

}