/** Maps runtime config fields to `.env` variable names (no secret values). */
export const TRYON_ENV_KEYS = {
  merchantId: 'NEXT_PUBLIC_TRYON_MERCHANT_ID',
  widgetId: 'NEXT_PUBLIC_TRYON_WIDGET_ID',
  env: 'NEXT_PUBLIC_TRYON_ENV',
  apiPort: 'NEXT_PUBLIC_TRYON_API_PORT',
  appPort: 'NEXT_PUBLIC_TRYON_APP_PORT',
  lang: 'NEXT_PUBLIC_TRYON_LANG',
  isolatedSku: 'NEXT_PUBLIC_TRYON_ISOLATED_SKU',
  currencySymbol: 'NEXT_PUBLIC_TRYON_CURRENCY_SYMBOL',
} as const

export const REQUIRED_TRYON_ENV_KEYS = [
  TRYON_ENV_KEYS.merchantId,
  TRYON_ENV_KEYS.widgetId,
  TRYON_ENV_KEYS.lang,
  TRYON_ENV_KEYS.currencySymbol,
] as const
