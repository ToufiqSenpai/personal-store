import type { CurrenciesConfig, Currency } from '@payloadcms/plugin-ecommerce/types'

// Prices are stored as integers in the currency's minor units. IDR has no
// practical minor unit, so a price field value of 150000 means Rp150.000.
export const IDR: Currency = {
  code: 'IDR',
  decimals: 0,
  label: 'Indonesian Rupiah',
  symbol: 'Rp',
}

export const currenciesConfig: CurrenciesConfig = {
  defaultCurrency: IDR.code,
  supportedCurrencies: [IDR],
}
