'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { navPrincipal } from '@/lib/site'

export default function Header() {
  const [abierto, setAbierto] = useState(false)
  const [pegado, setPegado] = useState(false)

  useEffect(() => {
    const onScroll = () => setPegado(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // El menú mobile no debe quedar abierto si se pasa a desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const onChange = () => mq.matches && setAbierto(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className={`header ${pegado ? 'is-stuck' : ''}`}>
      <div className="navbar">
        <a href="#inicio" className="brand">
          <Image
            src="/brand/logo-ldm-original.png"
            alt=""
            width={34}
            height={34}
            className="brand__mark"
            priority
          />
          <span className="brand__name">LDM</span>
        </a>

        <nav className="navbar__nav" aria-label="Principal">
          {navPrincipal.map((item) => (
            <a className="navbar__item" key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={abierto}
          aria-controls="menu-mobile"
          onClick={() => setAbierto((v) => !v)}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">Menú</span>
        </button>
      </div>

      {abierto && (
        <div className="menu" id="menu-mobile">
          <nav aria-label="Principal (móvil)">
            {navPrincipal.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setAbierto(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
