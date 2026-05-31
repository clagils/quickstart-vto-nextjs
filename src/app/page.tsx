import type { Metadata } from 'next'
import { ProductTryOn } from '@/components/product-try-on'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vitraun VTO — Next.js',
  description: 'Vitraun Virtual Try-On quickstart with Next.js App Router',
}

export default function HomePage() {
  return (
    <main className="page">
      <header className="page__header">
        <p className="page__eyebrow">Vitraun quickstart</p>
        <h1 className="page__title">Virtual try-on — Next.js</h1>
        <p className="page__description">
          App Router with a Client Component. The custom element uses <code>window</code> — import{' '}
          <code>@vitraun/webar</code> on the client only.
        </p>
      </header>
      <section className="product-card" aria-labelledby="product-name">
        <h2 id="product-name" className="product-card__name">
          Sample product
        </h2>
        <p className="product-card__price">$89.90</p>
        <ProductTryOn />
      </section>
    </main>
  )
}
