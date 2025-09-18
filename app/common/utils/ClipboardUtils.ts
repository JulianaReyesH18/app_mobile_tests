import Clipboard from '@react-native-clipboard/clipboard';

/**
 * Copies the given text to the device clipboard using `@react-native-clipboard/clipboard`.
 * This utility function ensures that non-empty text is copied.
 *
 * Example usage:
 * ```typescript
 * copyTextToClipboard("Hello, world!");
 * ```
 *
 * @param text - The string to be copied to the clipboard. If the text is empty or undefined,
 *               the clipboard is not updated.
 */
export const copyTextToClipboard = (text: string): void => {
  if (text) {
    Clipboard.setString(text);
  }
};
