import { Linking, Platform } from 'react-native';

const isWeb = Platform.OS === 'web';
const win = isWeb && typeof globalThis !== 'undefined' && 'window' in globalThis ? (globalThis as any).window : null;

export function openExternalUrl(url: string) {
  if (isWeb && win) {
    win.open(url, '_blank', 'noopener,noreferrer');
  } else {
    Linking.openURL(url);
  }
}

export function openDeepLink(url: string) {
  if (isWeb && win) {
    win.open(url, '_blank', 'noopener,noreferrer');
  } else {
    Linking.openURL(url);
  }
}

export function openPhoneUrl(phone: string) {
  const url = `tel:${phone}`;
  if (isWeb && win) {
    win.location.href = url;
  } else {
    Linking.openURL(url);
  }
}

export function openEmailUrl(email: string) {
  const url = `mailto:${email}`;
  if (isWeb && win) {
    win.location.href = url;
  } else {
    Linking.openURL(url);
  }
}