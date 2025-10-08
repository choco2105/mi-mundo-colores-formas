import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ModuloFormas = ({ onVolver }) => {
  const [puntos, setPuntos] = useState(0)
  const [celebrando, setCelebrando] = useState(false)
  const [formaActual, setFormaActual] = useState(null)
  const [mensajeCelebracion, setMensajeCelebracion] = useState('')

  const formas = [
    { emoji: '🔴', nombre: 'Círculo', color: '#FF6B6B' },
    { emoji: '🟦', nombre: 'Cuadrado', color: '#4ECDC4' },
    { emoji: '🔺', nombre: 'Triángulo', color: '#FFE66D' },
    { emoji: '⭐', nombre: 'Estrella', color: '#95E1D3' },
    { emoji: '💚', nombre: 'Corazón', color: '#FF6B9D' },
    { emoji: '🟪', nombre: 'Rectángulo', color: '#C44569' },
    { emoji: '🔶', nombre: 'Rombo', color: '#FFA502' },
    { emoji: '⬢', nombre: 'Hexágono', color: '#3742FA' },
    { emoji: '⬟', nombre: 'Pentágono', color: '#2ED573' }
  ]

  const mensajesCelebracion = [
    '¡Increíble! 🎉',
    '¡Eres un genio! 🌟',
    '¡Excelente trabajo! 🎊',
    '¡Fantástico! 🚀',
    '¡Lo estás haciendo genial! 💫',
    '¡Eres una estrella! ⭐',
    '¡Bravo! 👏',
    '¡Maravilloso! 🎨'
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

  const celebrar = () => {
    const mensajeAleatorio = mensajesCelebracion[Math.floor(Math.random() * mensajesCelebracion.length)]
    setMensajeCelebracion(mensajeAleatorio)
    setCelebrando(true)
    
    // Sonido de celebración
    reproducirSonido(800)
    setTimeout(() => reproducirSonido(1000), 100)
    setTimeout(() => reproducirSonido(1200), 200)
    
    // Voz de celebración
    const utterance = new SpeechSynthesisUtterance(mensajeAleatorio.replace(/[🎉🌟🎊🚀💫⭐👏🎨]/g, ''))
    utterance.lang = 'es-ES'
    utterance.rate = 0.9
    utterance.pitch = 1.3
    window.speechSynthesis.speak(utterance)
    
    setTimeout(() => setCelebrando(false), 2500)
  }

  const handleFormaClick = (forma) => {
    reproducirSonido(600)
    setFormaActual(forma)
    setPuntos(prev => prev + 1)
    
    // Celebrar cada 3 formas tocadas
    if ((puntos + 1) % 3 === 0) {
      celebrar()
    }

    // Hablar el nombre de la forma
    const utterance = new SpeechSynthesisUtterance(forma.nombre)
    utterance.lang = 'es-ES'
    utterance.rate = 0.8
    utterance.pitch = 1.2
    window.speechSynthesis.speak(utterance)

    // Resetear animación después de un momento
    setTimeout(() => setFormaActual(null), 800)
  }

  return (
    <div style={styles.contenedor}>
      {/* Header */}
      <div style={styles.header}>
        <motion.button
          style={styles.botonVolver}
          onClick={onVolver}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ⬅️ Volver
        </motion.button>
        
        <div style={styles.puntuacion}>
          <span style={styles.estrellaPuntos}>⭐</span>
          <span style={styles.textoPuntos}>{puntos}</span>
        </div>
      </div>

      {/* Título */}
      <motion.h2 
        style={styles.titulo}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        🔷 Toca las Formas
      </motion.h2>

      {/* Grid de Formas */}
      <div style={styles.gridFormas}>
        {formas.map((forma, index) => (
          <motion.div
            key={index}
            style={{
              ...styles.tarjetaForma,
              backgroundColor: forma.color,
              transform: formaActual?.nombre === forma.nombre ? 'scale(1.15)' : 'scale(1)'
            }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              delay: index * 0.08,
              type: 'spring',
              stiffness: 200
            }}
            whileHover={{ scale: 1.08, rotate: 3 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleFormaClick(forma)}
          >
            <motion.span 
              style={styles.emojiForma}
              animate={formaActual?.nombre === forma.nombre ? {
                rotate: [0, -10, 10, -10, 10, 0],
                scale: [1, 1.2, 1.2, 1.2, 1.2, 1]
              } : {}}
              transition={{ duration: 0.5 }}
            >
              {forma.emoji}
            </motion.span>
            <span style={styles.nombreForma}>{forma.nombre}</span>
          </motion.div>
        ))}
      </div>

      {/* Celebración */}
      <AnimatePresence>
        {celebrando && (
          <motion.div
            style={styles.celebracion}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
          >
            {mensajeCelebracion}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const styles = {
  contenedor: {
    width: '100%',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    paddingBottom: '40px',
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
  puntuacion: {
    background: 'white',
    padding: '10px 20px',
    borderRadius: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
  },
  estrellaPuntos: {
    fontSize: '1.5rem'
  },
  textoPuntos: {
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#667eea'
  },
  titulo: {
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    color: 'white',
    marginBottom: '30px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    textAlign: 'center'
  },
  gridFormas: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '20px',
    width: '100%',
    maxWidth: '1100px',
    padding: '0 10px'
  },
  tarjetaForma: {
    borderRadius: '20px',
    padding: '25px 15px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    minHeight: '160px',
    justifyContent: 'center',
    transition: 'all 0.3s ease'
  },
  emojiForma: {
    fontSize: 'clamp(2.8rem, 7vw, 4rem)',
    lineHeight: '1',
    display: 'inline-block'
  },
  nombreForma: {
    fontSize: 'clamp(0.95rem, 2.3vw, 1.3rem)',
    fontWeight: '700',
    color: 'white',
    textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
    textAlign: 'center'
  },
  celebracion: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: 'white',
    padding: '40px 60px',
    borderRadius: '30px',
    fontSize: 'clamp(2rem, 5vw, 2.8rem)',
    fontWeight: '800',
    color: '#667eea',
    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
    zIndex: 1000,
    textAlign: 'center'
  }
}

export default ModuloFormas