import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ModuloFormas from './components/ModuloFormas'
import ModuloColores from './components/ModuloColores'
import ModuloPatrones from './components/ModuloPatrones'
import './App.css'

function App() {
  const [moduloActivo, setModuloActivo] = useState('menu')

  const modulos = [
    { id: 'formas', emoji: '🔷', titulo: 'Formas', color: '#FF6B6B' },
    { id: 'colores', emoji: '🎨', titulo: 'Colores', color: '#4ECDC4' },
    { id: 'patrones', emoji: '🧩', titulo: 'Patrones', color: '#95E1D3' }
  ]

  const renderModulo = () => {
    switch(moduloActivo) {
      case 'formas':
        return <ModuloFormas onVolver={() => setModuloActivo('menu')} />
      case 'colores':
        return <ModuloColores onVolver={() => setModuloActivo('menu')} />
      case 'patrones':
        return <ModuloPatrones onVolver={() => setModuloActivo('menu')} />
      default:
        return null
    }
  }

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {moduloActivo === 'menu' ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="menu-principal"
          >
            <motion.h1 
              className="titulo-app"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              🎨 Exploradores de números y letras
            </motion.h1>
            
            <div className="grid-modulos">
              {modulos.map((modulo, index) => (
                <motion.button
                  key={modulo.id}
                  className="boton-modulo"
                  style={{ backgroundColor: modulo.color }}
                  onClick={() => setModuloActivo(modulo.id)}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="emoji-modulo">{modulo.emoji}</span>
                  <span className="titulo-modulo">{modulo.titulo}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="modulo"
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="contenedor-modulo"
          >
            {renderModulo()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App