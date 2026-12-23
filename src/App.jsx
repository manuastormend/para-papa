import { useLayoutEffect, useRef, useState } from 'react'
import { FOTO, AUDIO_PISTA, VIDEO_FINAL } from './config.js'

function Foto({ src }) {
  const [falta, setFalta] = useState(false)
  if (falta) return <div className="falta">Falta la foto</div>
  return <img src={src} alt="Una obra de tu amigo/a invisible" onError={() => setFalta(true)} />
}

function Audio({ src }) {
  const ref = useRef(null)
  const [sonando, setSonando] = useState(false)
  const [falta, setFalta] = useState(false)

  const alternar = () => {
    const audio = ref.current
    if (audio.paused) audio.play().catch(() => {})
    else audio.pause()
  }

  if (falta) return <div className="falta">Falta el audio</div>
  return (
    <>
      <audio
        ref={ref}
        src={src}
        preload="auto"
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
        onEnded={() => setSonando(false)}
        onError={() => setFalta(true)}
      />
      <button className="play" onClick={alternar} aria-label={sonando ? 'Pausar' : 'Reproducir'}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {sonando ? <path d="M5 3h5v18H5zM14 3h5v18h-5z" /> : <path d="M5 2v20l16-10z" />}
        </svg>
      </button>
    </>
  )
}

// Arranca solo. Si el celular no lo deja, aparecen los controles para tocarlo.
function Video({ src }) {
  const ref = useRef(null)
  const [controles, setControles] = useState(false)
  const [falta, setFalta] = useState(false)

  useLayoutEffect(() => {
    ref.current.play().catch((error) => {
      if (error.name === 'NotAllowedError') setControles(true)
    })
  }, [])

  if (falta) return <div className="falta">Falta el video</div>
  return (
    <video
      ref={ref}
      src={src}
      controls={controles}
      preload="auto"
      playsInline
      onEnded={() => setControles(true)}
      onError={() => setFalta(true)}
    />
  )
}

// Cada paso tiene su contenido y sus botones: [texto, paso al que lleva]
const PASOS = {
  inicio: {
    contenido: <h1>Hola Francisco! Querés saber quién es tu amigo/a invisible?</h1>,
    botones: [['Siguiente', 'artista']],
  },
  artista: {
    contenido: (
      <p>
        Tu amigo/a es artista, te mostraremos alguna de sus obras y al final podrás elegir entre
        varias opciones para saber quién es!!
      </p>
    ),
    botones: [['Siguiente', 'foto']],
  },
  foto: {
    contenido: (
      <>
        <Foto src={FOTO} />
        <p className="pie">Reconocés esta pieza única?</p>
      </>
    ),
    botones: [['Siguiente', 'audio']],
  },
  audio: {
    contenido: (
      <>
        <Audio src={AUDIO_PISTA} />
        <p className="pie">Subí el volumen y dale play!</p>
      </>
    ),
    botones: [['Siguiente', 'pregunta']],
  },
  pregunta: {
    contenido: <h1>Ya sabés quién soy?</h1>,
    botones: [['SI', 'votar'], ['NO', 'ultimaPista']],
  },
  votar: {
    contenido: <h1>Votá bien!! Quién soy??</h1>,
    botones: [
      ['Mburumbumbu Popi', 'final'],
      ['El abuelo', 'final'],
      ['La abuela', 'final'],
    ],
  },
  ultimaPista: {
    contenido: <h1>La última pista... Mi primer nombre es... Mburumbumbu</h1>,
    botones: [['Siguiente', 'votar']],
  },
  final: {
    contenido: <Video src={VIDEO_FINAL} />,
    botones: [],
  },
}

export default function App() {
  const [paso, setPaso] = useState('inicio')
  const { contenido, botones } = PASOS[paso]

  return (
    <main key={paso}>
      <section>{contenido}</section>
      {botones.length > 0 && (
        <nav className={botones.length > 2 ? 'columna' : undefined}>
          {botones.map(([texto, destino]) => (
            <button key={texto} onClick={() => setPaso(destino)}>
              {texto}
            </button>
          ))}
        </nav>
      )}
    </main>
  )
}
