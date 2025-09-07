import React from 'react'
import { loadFull } from 'tsparticles'
import Particles from 'react-tsparticles'

export default function ParticlesBackground({theme}){
  const options = {
    fullScreen:{ enable:false },
    fpsLimit:60,
    particles:{
      number:{ value:40 },
      color:{ value: theme==='dark' ? ['#7c3aed','#06b6d4','#3b82f6'] : ['#7c3aed','#06b6d4'] },
      opacity:{ value:0.12 },
      size:{ value:{min:1, max:4} },
      move:{ enable:true, speed:0.6 }
    },
    detectRetina:true
  }
  return <div style={{position:'fixed', inset:0, zIndex:-1, opacity: theme==='dark'?1:0.9}}><Particles options={options} init={async (engine)=> await loadFull(engine)} /></div>
}
