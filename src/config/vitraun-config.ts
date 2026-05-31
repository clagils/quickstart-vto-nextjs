import { TRYON_ENV_KEYS } from '@/constants/tryon-env-keys'

const requirePublicEnv = (
  value: string | undefined,
  key: string,
): string => {
  const trimmed = value?.trim()
  if (!trimmed) {
    throw new Error(
      `Missing ${key} in .env.local — copy .env.example to .env.local and restart the dev server`,
    )
  }
  return trimmed
}

const readOptionalPublicEnv = (
  value: string | undefined,
): string | undefined => {
  const trimmed = value?.trim()
  return trimmed && trimmed.length > 0 ? trimmed : undefined
}

export type VitraunConfig = {
  readonly merchantId: string
  readonly widgetId: string
  readonly lang: string
  readonly env?: string
  readonly apiPort?: string
  readonly appPort?: string
  readonly isolatedSku?: string
  readonly currencySymbol: string
}

/** Reads public Vitraun config from statically referenced NEXT_PUBLIC_* env vars. */
export const getVitraunConfig = (): VitraunConfig => ({
  merchantId: requirePublicEnv(
    process.env.NEXT_PUBLIC_TRYON_MERCHANT_ID,
    TRYON_ENV_KEYS.merchantId,
  ),
  widgetId: requirePublicEnv(
    process.env.NEXT_PUBLIC_TRYON_WIDGET_ID,
    TRYON_ENV_KEYS.widgetId,
  ),
  lang: requirePublicEnv(
    process.env.NEXT_PUBLIC_TRYON_LANG,
    TRYON_ENV_KEYS.lang,
  ),
  env: readOptionalPublicEnv(process.env.NEXT_PUBLIC_TRYON_ENV),
  apiPort: readOptionalPublicEnv(process.env.NEXT_PUBLIC_TRYON_API_PORT),
  appPort: readOptionalPublicEnv(process.env.NEXT_PUBLIC_TRYON_APP_PORT),
  isolatedSku: readOptionalPublicEnv(process.env.NEXT_PUBLIC_TRYON_ISOLATED_SKU),
  currencySymbol: requirePublicEnv(
    process.env.NEXT_PUBLIC_TRYON_CURRENCY_SYMBOL,
    TRYON_ENV_KEYS.currencySymbol,
  ),
})
