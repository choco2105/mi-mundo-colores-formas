import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ModuloColores = ({ onVolver }) => {
  const [colorSeleccionado, setColorSeleccionado] = useState(null)
  const [mezcla, setMezcla] = useState(null)
  const [coloresDescubiertos, setColoresDescubiertos] = useState([])
  const [puntos, setPuntos] = useState(0)

  const coloresPrimarios = [
    { nombre: 'Rojo', emoji: '🔴', codigo: '#FF0000' },
    { nombre: 'Amarillo', emoji: '🟡', codigo: '#FFFF00' },
    { nombre: 'Azul', emoji: '🔵', codigo: '#0000FF' }
  ]

  const coloresSecundarios = {
    'Rojo-Amarillo': { nombre: 'Naranja', emoji: '🟠', codigo: '#FF8C00', puntos: 5 },
    'Amarillo-Rojo': { nombre: 'Naranja', emoji: '🟠', codigo: '#FF8C00', puntos: 5 },
    'Azul-Amarillo': { nombre: 'Verde', emoji: '🟢', codigo: '#00C851', puntos: 5 },
    'Amarillo-Azul': { nombre: 'Verde', emoji: '🟢', codigo: '#00C851', puntos: 5 },
    'Rojo-Azul': { nombre: 'Morado', emoji: '🟣', codigo: '#9C27B0', puntos: 5 },
    'Azul-Rojo': { nombre: 'Morado', emoji: '🟣', codigo: '#9C27B0', puntos: 5 }
  }

  const mezclasTerciarias = {
    'Rojo-Verde': { nombre: 'Marrón', emoji: '🟤', codigo: '#795548', puntos: 10 },
    'Verde-Rojo': { nombre: 'Marrón', emoji: '🟤', codigo: '#795548', puntos: 10 },
    'Naranja-Azul': { nombre: 'Gris', emoji: '⚫', codigo: '#757575', puntos: 10 },
    'Azul-Naranja': { nombre: 'Gris', emoji: '⚫', codigo: '#757575', puntos: 10 },
    'Verde-Morado': { nombre: 'Turquesa', emoji: '🩵', codigo: '#00BCD4', puntos: 10 },
    'Morado-Verde': { nombre: 'Turquesa', emoji: '🩵', codigo: '#00BCD4', puntos: 10 },
    'Amarillo-Naranja': { nombre: 'Amarillo Brillante', emoji: '💛', codigo: '#FFD700', puntos: 8 },
    'Naranja-Amarillo': { nombre: 'Amarillo Brillante', emoji: '💛', codigo: '#FFD700', puntos: 8 },
    'Rojo-Morado': { nombre: 'Magenta', emoji: '💗', codigo: '#E91E63', puntos: 8 },
    'Morado-Rojo': { nombre: 'Magenta', emoji: '💗', codigo: '#E91E63', puntos: 8 }
  }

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

  const todosLosColores = { ...coloresSecundarios, ...mezclasTerciarias }

  const handleColorClick = (color) => {
    reproducirSonido(500)
    
    const utterance = new SpeechSynthesisUtterance(color.nombre)
    utterance.lang = 'es-ES'
    utterance.rate = 0.8
    utterance.pitch = 1.2
    window.speechSynthesis.speak(utterance)

    if (!colorSeleccionado) {
      setColorSeleccionado(color)
    } else {
      const clave = `${colorSeleccionado.nombre}-${color.nombre}`
      const resultado = todosLosColores[clave]
      
      if (resultado) {
        setMezcla(resultado)
        
        // Verificar si es un color nuevo descubierto
        const esNuevo = !coloresDescubiertos.includes(resultado.nombre)
        if (esNuevo) {
          setColoresDescubiertos(prev => [...prev, resultado.nombre])
          setPuntos(prev => prev + resultado.puntos)
        }
        
        reproducirSonido(800)
        setTimeout(() => reproducirSonido(1000), 100)
        setTimeout(() => reproducirSonido(1200), 200)
        
        setTimeout(() => {
          const mensaje = esNuevo 
            ? `¡Descubriste ${resultado.nombre}! Ganaste ${resultado.puntos} puntos`
            : `¡Hiciste ${resultado.nombre}!`
          const utterance2 = new SpeechSynthesisUtterance(mensaje)
          utterance2.lang = 'es-ES'
          utterance2.rate = 0.85
          utterance2.pitch = 1.3
          window.speechSynthesis.speak(utterance2)
        }, 500)
        
        setTimeout(() => {
          setMezcla(null)
          setColorSeleccionado(null)
        }, 3500)
      } else {
        setColorSeleccionado(color)
      }
    }
  }

  const limpiar = () => {
    setColorSeleccionado(null)
    setMezcla(null)
    reproducirSonido(400)
  }

  // Obtener todos los colores disponibles para seleccionar
  const coloresDisponibles = [
    ...coloresPrimarios,
    ...coloresDescubiertos
      .map(nombre => {
        const colorInfo = Object.values(todosLosColores).find(c => c.nombre === nombre)
        return colorInfo
      })
      .filter(Boolean)
  ]

  const totalColoresPosibles = Object.keys(todosLosColores).filter((key, index, arr) => {
    return arr.findIndex(k => todosLosColores[k].nombre === todosLosColores[key].nombre) === index
  }).length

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
          <div style={styles.descubiertos}>
            🎨 {coloresDescubiertos.length}/{totalColoresPosibles}
          </div>
        </div>
      </div>

      <motion.h2 
        style={styles.titulo}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        🎨 Laboratorio de Colores
      </motion.h2>

      <motion.p 
        style={styles.instruccion}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Mezcla colores para descubrir nuevas combinaciones
      </motion.p>

      {/* Área de mezcla */}
      <div style={styles.areaMezcla}>
        {!mezcla ? (
          <>
            {colorSeleccionado && (
              <motion.div
                style={{
                  ...styles.colorEnMezcla,
                  backgroundColor: colorSeleccionado.codigo
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <span style={styles.emojiGrande}>{colorSeleccionado.emoji}</span>
              </motion.div>
            )}
            {!colorSeleccionado && (
              <div style={styles.placeholder}>
                Selecciona dos colores para mezclar
              </div>
            )}
          </>
        ) : (
          <motion.div
            style={{
              ...styles.resultadoMezcla,
              backgroundColor: mezcla.codigo
            }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
          >
            <span style={styles.emojiResultado}>{mezcla.emoji}</span>
            <span style={styles.nombreResultado}>{mezcla.nombre}</span>
            {!coloresDescubiertos.includes(mezcla.nombre) && (
              <motion.span 
                style={styles.nuevoBadge}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                ¡NUEVO! +{mezcla.puntos} ⭐
              </motion.span>
            )}
          </motion.div>
        )}
      </div>

      {/* Botón limpiar */}
      {colorSeleccionado && !mezcla && (
        <motion.button
          style={styles.botonLimpiar}
          onClick={limpiar}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          🧹 Limpiar
        </motion.button>
      )}

      {/* Paleta de colores */}
      <div style={styles.paleta}>
        {coloresDisponibles.map((color, index) => (
          <motion.div
            key={`${color.nombre}-${index}`}
            style={{
              ...styles.circuloColor,
              backgroundColor: color.codigo,
              border: colorSeleccionado?.nombre === color.nombre ? '5px solid white' : 'none'
            }}
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleColorClick(color)}
          >
            <span style={styles.emojiColor}>{color.emoji}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  contenedor: {
    width: '100%',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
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
    gap: '10px',
    alignItems: 'center'
  },
  puntuacion: {
    background: 'white',
    padding: '10px 20px',
    borderRadius: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
  },
  estrella: {
    fontSize: '1.4rem'
  },
  textoPuntos: {
    fontSize: '1.4rem',
    fontWeight: '800',
    color: '#f5576c'
  },
  descubiertos: {
    background: 'white',
    padding: '10px 18px',
    borderRadius: '15px',
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#f5576c',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
  },
  titulo: {
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    color: 'white',
    marginBottom: '10px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    textAlign: 'center'
  },
  instruccion: {
    fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
    color: 'white',
    marginBottom: '25px',
    textAlign: 'center',
    fontWeight: '600',
    textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
  },
  areaMezcla: {
    width: '100%',
    maxWidth: '450px',
    minHeight: '250px',
    background: 'white',
    borderRadius: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    marginBottom: '20px',
    position: 'relative',
    padding: '20px'
  },
  colorEnMezcla: {
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
  },
  emojiGrande: {
    fontSize: '5rem'
  },
  placeholder: {
    fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
    color: '#ccc',
    textAlign: 'center',
    fontWeight: '600',
    padding: '0 20px'
  },
  resultadoMezcla: {
    width: '220px',
    height: '220px',
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
    position: 'relative'
  },
  emojiResultado: {
    fontSize: '6rem'
  },
  nombreResultado: {
    fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
    color: 'white',
    fontWeight: '800',
    textShadow: '2px 2px 4px rgba(0,0,0,0.4)',
    textAlign: 'center'
  },
  nuevoBadge: {
    position: 'absolute',
    top: '-15px',
    right: '-15px',
    background: '#FFD700',
    color: '#333',
    padding: '8px 15px',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '800',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
  },
  botonLimpiar: {
    background: 'white',
    border: 'none',
    padding: '12px 30px',
    borderRadius: '15px',
    fontSize: '1.2rem',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
    marginBottom: '25px'
  },
  paleta: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    maxWidth: '900px'
  },
  circuloColor: {
    width: 'clamp(90px, 13vw, 120px)',
    height: 'clamp(90px, 13vw, 120px)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
    transition: 'all 0.3s'
  },
  emojiColor: {
    fontSize: 'clamp(2.5rem, 6vw, 3.5rem)'
  }
}

export default ModuloColores