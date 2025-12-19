import { motion, AnimatePresence } from 'framer-motion';

export const InputField = ({ i, type, name, placeholder, value, onChange, error, icon }) => (
  <motion.div 
    className="input-group"
    custom={i}
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { y: 20, opacity: 0 },
      visible: (i) => ({ y: 0, opacity: 1, transition: { delay: i * 0.3 } })
    }}
  >
    <div className={`input-wrapper ${error ? 'error-border' : ''}`}>
      <span className="icon">{icon}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
    <AnimatePresence>
      {error && (
        <motion.span 
          className="error-msg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {error}
        </motion.span>
      )}
    </AnimatePresence>
  </motion.div>
);