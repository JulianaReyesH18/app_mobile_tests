const DEFAULT_CURRENCY_SYMBOL = '€';

class NumberUtils {
  static formatCurrency(value: number): {
    value: string;
    symbol: string;
    withoutCurrency: string;
  } {
    const formattedValueWithoutCurrency = value.toLocaleString('es-ES');
    const formattedValue = `${formattedValueWithoutCurrency}${DEFAULT_CURRENCY_SYMBOL}`;

    return {
      value: formattedValue,
      symbol: DEFAULT_CURRENCY_SYMBOL,
      withoutCurrency: formattedValueWithoutCurrency,
    };
  }
}

export default NumberUtils;
