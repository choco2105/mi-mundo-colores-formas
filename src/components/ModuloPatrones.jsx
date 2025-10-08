import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ModuloPatrones = ({ onVolver }) => {
  const [nivel, setNivel] = useState(1)
  const [patron, setPatron] = useState([])
  const [respuestaUsuario, setRespuestaUsuario] = useState([])
  const [mostrandoPatron, setMostrandoPatron] = useState(true)
  const [correcto, setCorrecto] = useState(null)
  const [puntos, setPuntos] = useState(0)

  const formas = [
    { emoji: '🔴', nombre: 'círculo' },
    { emoji: '🟦', nombre: 'cuadrado' },
    { emoji: '🔺', nombre: 'triángulo' },
    { emoji: '⭐', nombre: 'estrella' }
  ]

  const reproducirSonido = (frecuencia, duracion = 0.3) => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = frecuencia
    oscillator.type = 'sine'
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duracion)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + duracion)
  }

  const generarPatron = () => {
    const longitudPatron = Math.min(3 + nivel, 6)
    const nuevoPatron = []
    
    for (let i = 0; i < longitudPatron; i++) {
      const indiceAleatorio = Math.floor(Math.random() * formas.length)
      nuevoPatron.push(formas[indiceAleatorio])
    }
    
    setPatron(nuevoPatron)
    setRespuestaUsuario([])
    setCorrecto(null)
    setMostrandoPatron(true)
    
    setTimeout(() => {
      setMostrandoPatron(false)
    }, 2000 + (longitudPatron * 500))
  }

  useEffect(() => {
    generarPatron()
  }, [nivel])

  const handleFormaClick = (forma) => {
    if (mostrandoPatron || correcto !== null) return
    
    reproducirSonido(500)
    const nuevaRespuesta = [...respuestaUsuario, forma]
    setRespuestaUsuario(nuevaRespuesta)

    const indice = nuevaRespuesta.length - 1
    
    if (forma.emoji !== patron[indice].emoji) {
      setCorrecto(false)
      reproducirSonido(200, 0.5)
      
      setTimeout(() => {
        generarPatron()
      }, 2000)
    } else if (nuevaRespuesta.length === patron.length) {
      setCorrecto(true)
      setPuntos(prev => prev + nivel)
      reproducirSonido(800)
      setTimeout(() => reproducirSonido(1000), 100)
      setTimeout(() => reproducirSonido(1200), 200)
      
      setTimeout(() => {
        if (nivel < 5) {
          setNivel(prev => prev + 1)
        } else {
          generarPatron()
        }
      }, 2000)
    }
  }

  return (
    <div style={styles.contenedor}>
      <div style={styles.header}>
        <motion.button
          style={styles.botonVolver}
          onClick={onVolver}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ⬅️ Volver
        </motion.button>
        
        <div style={styles.info}>
          <div style={styles.puntuacion}>
            <span style={styles.estrella}>⭐</span>
            <span style={styles.textoPuntos}>{puntos}</span>
          </div>
          <div style={styles.nivelBadge}>
            Nivel {nivel}
          </div>
        </div>
      </div>

      <motion.h2 
        style={styles.titulo}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        🧩 Repite el Patrón
      </motion.h2>

      {/* Área de patrón */}
      <div style={styles.areaPatron}>
        {mostrandoPatron ? (
          <>
            <p style={styles.instruccion}>¡Memoriza este patrón!</p>
            <div style={styles.secuenciaPatron}>
              {patron.map((forma, index) => (
                <motion.div
                  key={index}
                  style={styles.formaPatron}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.5 }}
                >
                  <span style={styles.emojiPatron}>{forma.emoji}</span>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <>
            <p style={styles.instruccion}>
              {correcto === null ? '¡Tu turno! Repite el patrón' : ''}
            </p>
            <div style={styles.secuenciaPatron}>
              {respuestaUsuario.map((forma, index) => (
                <motion.div
                  key={index}
                  style={styles.formaPatron}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <span style={styles.emojiPatron}>{forma.emoji}</span>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {correcto === true && (
          <motion.div
            style={styles.feedbackCorrecto}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            🎉 ¡Excelente! 🎊
          </motion.div>
        )}
        {correcto === false && (
          <motion.div
            style={styles.feedbackIncorrecto}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            ¡Inténtalo de nuevo! 💪
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botones de formas */}
      {!mostrandoPatron && correcto === null && (
        <motion.div 
          style={styles.botonesFormas}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {formas.map((forma, index) => (
            <motion.button
              key={index}
              style={styles.botonForma}
              onClick={() => handleFormaClick(forma)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span style={styles.emojiBoton}>{forma.emoji}</span>
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  )
}

const styles = {
  contenedor: {
    width: '100%',
    height: '100vh',
    background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    overflow: 'auto'
  },
  header: {
    width: '100%',
    maxWidth: '1200px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  botonVolver: {
    background: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '15px',
    fontSize: '1.2rem',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
  },
  info: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center'
  },
  puntuacion: {
    background: 'white',
    padding: '10px 20px',
    borderRadius: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
  },
  estrella: {
    fontSize: '1.5rem'
  },
  textoPuntos: {
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#43e97b'
  },
  nivelBadge: {
    background: 'white',
    padding: '10px 20px',
    borderRadius: '15px',
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#43e97b',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
  },
  titulo: {
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    color: 'white',
    marginBottom: '30px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    textAlign: 'center'
  },
  areaPatron: {
    width: '100%',
    maxWidth: '600px',
    minHeight: '200px',
    background: 'white',
    borderRadius: '25px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    marginBottom: '30px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  instruccion: {
    fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
    fontWeight: '700',
    color: '#43e97b',
    marginBottom: '20px',
    textAlign: 'center'
  },
  secuenciaPatron: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  formaPatron: {
    background: '#f0f0f0',
    borderRadius: '15px',
    padding: '15px',
    minWidth: '70px',
    minHeight: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  emojiPatron: {
    fontSize: 'clamp(2rem, 5vw, 3rem)'
  },
  feedbackCorrecto: {
    background: 'white',
    padding: '30px 50px',
    borderRadius: '25px',
    fontSize: 'clamp(1.5rem, 4vw, 2rem)',
    fontWeight: '800',
    color: '#43e97b',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
    marginBottom: '20px'
  },
  feedbackIncorrecto: {
    background: 'white',
    padding: '30px 50px',
    borderRadius: '25px',
    fontSize: 'clamp(1.5rem, 4vw, 2rem)',
    fontWeight: '800',
    color: '#FF6B6B',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
    marginBottom: '20px'
  },
  botonesFormas: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  botonForma: {
    background: 'white',
    border: 'none',
    borderRadius: '20px',
    padding: '20px',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    minWidth: '100px',
    minHeight: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  emojiBoton: {
    fontSize: 'clamp(2.5rem, 6vw, 3.5rem)'
  }
}

export default ModuloPatrones