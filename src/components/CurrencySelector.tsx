import { CURRENCY_OPTIONS } from '../hooks/useCurrencyPreference'
import { useSlidingIndicator } from '../hooks/useSlidingIndicator'

import type { DolarPrices } from '../types'

interface CurrencySelectorProps {
  dolarData: DolarPrices | null | undefined
  currencyPreference: string
  onCurrencyChange: (currencyId: string) => void
  className?: string
}

const FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-celeste'

export default function CurrencySelector({
  dolarData,
  currencyPreference,
  onCurrencyChange,
  className = '',
}: CurrencySelectorProps) {
  const selectedOption = CURRENCY_OPTIONS.find(opt => opt.id === currencyPreference)
  const currentRate = selectedOption ? dolarData?.[selectedOption.apiKey]?.venta : undefined
  const { containerRef, setItemRef, rect } = useSlidingIndicator(currencyPreference)

  return (
    <div className={`flex flex-wrap items-center gap-2 sm:gap-3 text-sm ${className}`}>
      <span className="text-subtle whitespace-nowrap text-xs">Conversión:</span>

      <div ref={containerRef} className="relative flex items-center gap-1 flex-wrap" role="group" aria-label="Tipo de dólar">
        {rect && (
          <div
            className="sliding-indicator rounded-lg bg-celeste/15 border border-celeste/30"
            style={{ width: rect.width, height: rect.height, transform: `translate(${rect.left}px, ${rect.top}px)` }}
          />
        )}
        {CURRENCY_OPTIONS.map((option) => {
          const rate = dolarData?.[option.apiKey]
          const isSelected = currencyPreference === option.id
          const isAvailable = rate && rate.venta

          return (
            <button
              key={option.id}
              ref={setItemRef(option.id)}
              type="button"
              onClick={() => onCurrencyChange(option.id)}
              disabled={!isAvailable}
              aria-pressed={isSelected}
              className={`
                relative z-10 min-h-8 px-2.5 py-1 rounded-lg text-xs font-mono-data font-medium transition-colors border ${FOCUS}
                ${isSelected
                  ? 'text-celeste border-transparent'
                  : isAvailable
                    ? 'text-muted border-border hover:text-paper'
                    : 'text-subtle cursor-not-allowed border-border opacity-50'
                }
              `}
              title={isAvailable ? `$${rate.venta?.toFixed(2)}` : 'No disponible'}
            >
              {option.name}
            </button>
          )
        })}
      </div>

      {currentRate && (
        <span className="text-celeste font-mono-data font-semibold whitespace-nowrap text-sm">
          ${currentRate.toFixed(2)}
        </span>
      )}
    </div>
  )
}
