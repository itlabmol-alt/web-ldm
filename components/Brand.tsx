import Image from 'next/image'

/** Isotipo + logotipo. El isotipo es el archivo original de la marca. */
export default function Brand({ className = '' }: { className?: string }) {
  return (
    <a href="#inicio" className={`brand ${className}`.trim()}>
      <Image
        src="/brand/logo-ldm-original.png"
        alt=""
        width={30}
        height={30}
        className="brand__mark"
        priority
      />
      <span className="brand__name">
        Lab<span>Molecular</span>
      </span>
    </a>
  )
}
