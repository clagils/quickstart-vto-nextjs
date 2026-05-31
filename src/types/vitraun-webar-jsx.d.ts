import type { DetailedHTMLProps, HTMLAttributes } from 'react'
import type { VitraunVTOAttributes } from '@vitraun/webar'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'vitraun-vto': DetailedHTMLProps<
        HTMLAttributes<HTMLElement> &
          VitraunVTOAttributes & {
            'widget-id'?: string
            'api-port'?: string
            'app-port'?: string
          },
        HTMLElement
      >
    }
  }
}

export {}
