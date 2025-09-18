class StringUtils {
  static capitilizeFirstLetter(text = ''): string {
    return text.charAt(0).toUpperCase() + text.toLowerCase().slice(1);
  }

  static normalizeColorValue(value?: string): string {
    return value?.startsWith('#') ? value : `#${value || ''}`;
  }

  static isValidHex(value: string): boolean {
    return /^#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/.test(value);
  }

  static sanitizeHexInput(text: string): string {
    return text
      .replace(/[^a-fA-F0-9]/g, '')
      .slice(0, 6)
      .toUpperCase();
  }

  static getSanitizedColorValue(text: string, fallback: string = '#'): string {
    const hex = this.sanitizeHexInput(text);
    return hex ? `#${hex}` : fallback;
  }
}

export default StringUtils;
