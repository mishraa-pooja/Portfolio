import { motion } from 'framer-motion'
import { useState } from 'react'

const Navigation = ({ currentSection, onSectionChange }) => {
  const [isOpen, setIsOpen] = useState(false)

  const sections = [
    { id: 'hero', name: 'The Throne Room', icon: '👑' },
    { id: 'about', name: "The Maester's Chronicle", icon: '📜' },
    { id: 'skills', name: 'MLOps Arsenal', icon: '⚔️' },
    { id: 'experience', name: 'Battle Experience', icon: '🛡️' },
    { id: 'projects', name: 'Conquered Realms', icon: '🏰' },
    { id: 'contact', name: 'Send a Raven', icon: '🐦‍⬛' }
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 right-6 z-50 md:hidden btn-royal p-3"
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Navigation */}
      <motion.nav
        initial={{ x: -300 }}
        animate={{ x: isOpen || window.innerWidth >= 768 ? 0 : -300 }}
        className={`fixed left-0 top-0 h-full w-80 bg-black bg-opacity-90 backdrop-blur-lg border-r-2 border-got-gold z-40 overflow-y-auto ${
          isOpen ? 'block' : 'hidden md:block'
        }`}
      >
        {/* House Banner */}
        <div className="p-8 border-b border-got-gold text-center">
          <div className="text-6xl mb-4">⚔️</div>
          <h1 className="text-2xl font-cinzel text-got-gold mb-2">HOUSE MISHRA</h1>
          <p className="text-sm font-im-fell text-got-bronze italic">MLOps & Platform Engineering</p>
        </div>

        {/* Navigation Links */}
        <ul className="p-6 space-y-2">
          {sections.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => {
                  onSectionChange(section.id)
                  setIsOpen(false)
                }}
                className={`w-full text-left px-6 py-4 rounded-lg font-cinzel transition-all duration-300 flex items-center gap-4 ${
                  currentSection === section.id
                    ? 'bg-got-gold text-got-black scale-105'
                    : 'text-got-gold hover:bg-got-gold hover:bg-opacity-20 hover:scale-102'
                }`}
              >
                <span className="text-2xl">{section.icon}</span>
                <span>{section.name}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Social Links */}
        <div className="p-6 border-t border-got-gold mt-auto">
          <div className="flex justify-center gap-6">
            {[
              { icon: '💼', href: 'https://linkedin.com/in/poojamishra', title: 'LinkedIn' },
              { icon: '⚔️', href: 'https://github.com/mishraa-pooja', title: 'GitHub' },
              { icon: '📧', href: 'mailto:poojaaa.mishraa@gmail.com', title: 'Email' },
            ].map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-3xl text-got-gold hover:scale-125 transition-transform"
                title={link.title}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default Navigation
