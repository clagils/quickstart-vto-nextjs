'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { subscribeVitraunVTOEvents } from '@vitraun/webar'
import { handleVitraunCartEvent } from '@/cart/handle-vitraun-cart-event'
import { getVitraunConfig } from '@/config/vitraun-config'

type VitraunWidgetElement = HTMLElement & {
  open?: () => Promise<void>
}

type ProductTryOnProps = {
  readonly sku?: string
}

export const ProductTryOn = ({ sku }: ProductTryOnProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMounted, setIsMounted] = useState(false)
  const config = getVitraunConfig()
  const isolatedSku = sku ?? config.isolatedSku

  useEffect(() => {
    void import('@vitraun/webar').then(() => {
      setIsMounted(true)
    })
  }, [])

  useEffect(() => {
    if (!isMounted) return
    const widget = containerRef.current?.querySelector('vitraun-vto')
    if (!widget) return
    return subscribeVitraunVTOEvents(widget, (entry) => {
      void handleVitraunCartEvent(entry.type, entry.detail)
    })
  }, [isMounted])

  const handleOpenTryOn = useCallback(async () => {
    const widget = containerRef.current?.querySelector(
      'vitraun-vto',
    ) as VitraunWidgetElement | null
    if (!widget?.open) return
    try {
      await widget.open()
    } catch (error) {
      console.error('Failed to open try-on:', error)
    }
  }, [])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      void handleOpenTryOn()
    },
    [handleOpenTryOn],
  )

  return (
    <div ref={containerRef} className="product-try-on">
      {isMounted ? (
        <vitraun-vto
          merchant-id={config.merchantId}
          widget-id={config.widgetId}
          lang={config.lang}
          platform="web"
          isolated-sku={isolatedSku}
          currency-symbol={config.currencySymbol}
          basket-opens-in="event"
          checkout-opens-in="event"
          env={config.env}
          api-port={config.apiPort}
          app-port={config.appPort}
        />
      ) : null}
      <button
        type="button"
        className="try-on-button"
        aria-label="Open virtual try-on"
        tabIndex={0}
        onClick={() => {
          void handleOpenTryOn()
        }}
        onKeyDown={handleKeyDown}
      >
        Try on
      </button>
    </div>
  )
}
