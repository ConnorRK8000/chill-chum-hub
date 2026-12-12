import React from 'react';
import { Platform, Linking } from 'react-native';
import { TouchableOpacity, Text, TextStyle, ViewStyle } from 'react-native';

const baseStyles = {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 8,
  borderWidth: 0,
};

const variantStyles = {
  primary: { backgroundColor: '#FF6B00' },
  secondary: { backgroundColor: '#E5E7EB' },
  link: { backgroundColor: 'transparent', paddingHorizontal: 0, paddingVertical: 4 },
  outline: { backgroundColor: 'transparent', borderWidth: 2, borderColor: '#FF6B00' },
};

const sizeStyles = {
  sm: { paddingHorizontal: 16, paddingVertical: 4 },
  md: { paddingHorizontal: 24, paddingVertical: 8 },
  lg: { paddingHorizontal: 32, paddingVertical: 12 },
};

const variantTextStyles = {
  primaryText: { color: '#FFFFFF' },
  secondaryText: { color: '#111827' },
  linkText: { color: '#FF6B00' },
  outlineText: { color: '#FF6B00' },
};

const sizeTextStyles = {
  smText: { fontSize: 14 },
  mdText: { fontSize: 16 },
  lgText: { fontSize: 18 },
};

const textBaseStyles = {
  fontFamily: 'System',
  fontWeight: '600',
  textAlign: 'center',
};

interface ExternalLinkButtonProps {
  url: string;
  title: string;
  style?: any;
  accessibilityLabel?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const ExternalLinkButton: React.FC<ExternalLinkButtonProps> = ({
  url,
  title,
  style,
  accessibilityLabel,
  variant = 'primary',
  size = 'sm',
  fullWidth = false,
}) => {
  const btnStyle = {
    ...baseStyles,
    ...({ primary: { backgroundColor: '#FF6B00' }, secondary: { backgroundColor: '#E5E7EB' }, link: { backgroundColor: 'transparent', paddingHorizontal: 0, paddingVertical: 4 }, outline: { backgroundColor: 'transparent', borderWidth: 2, borderColor: '#FF6B00' } }[variant]),
    ...({ sm: { paddingHorizontal: 16, paddingVertical: 4 }, md: { paddingHorizontal: 24, paddingVertical: 8 }, lg: { paddingHorizontal: 32, paddingVertical: 12 } }[size]),
    ...(fullWidth ? { width: '100%' } : {}),
    ...style,
  };

  const txtStyle = {
    fontFamily: 'System',
    fontWeight: '600',
    textAlign: 'center',
    color: ({ primaryText: '#FFFFFF', secondaryText: '#111827', linkText: '#FF6B00', outlineText: '#FF6B00' } as any)[`${variant}Text`],
    fontSize: ({ smText: 14, mdText: 16, lgText: 18 } as any)[`${size}Text`],
  };

if (Platform.OS === 'web') {
    const webBtnStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      textDecoration: 'none',
      borderRadius: 8,
      backgroundColor: btnStyle.backgroundColor,
      borderWidth: btnStyle.borderWidth,
      borderColor: btnStyle.borderColor,
      padding: `${btnStyle.paddingVertical}px ${btnStyle.paddingHorizontal}px`,
      width: btnStyle.width,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    };
    const webTextStyle: React.CSSProperties = {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
      fontWeight: 600,
      fontSize: txtStyle.fontSize,
      color: txtStyle.color,
      textAlign: 'center',
      textDecoration: 'none',
    };
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          borderRadius: 8,
          backgroundColor: btnStyle.backgroundColor,
          borderWidth: btnStyle.borderWidth,
          borderColor: btnStyle.borderColor,
          padding: `${btnStyle.paddingVertical}px ${btnStyle.paddingHorizontal}px`,
          width: btnStyle.width,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
        } as React.CSSProperties}
        aria-label={accessibilityLabel}
      >
        <span style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
          fontWeight: 600,
          fontSize: txtStyle.fontSize,
          color: txtStyle.color,
          textAlign: 'center',
          textDecoration: 'none',
        } as React.CSSProperties}>{title}</span>
      </a>
    );
  }

  const btnStyleNative = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 0,
    ...({
      primary: { backgroundColor: '#FF6B00' },
      secondary: { backgroundColor: '#E5E7EB' },
      link: { backgroundColor: 'transparent', paddingHorizontal: 0, paddingVertical: 4 },
      outline: { backgroundColor: 'transparent', borderWidth: 2, borderColor: '#FF6B00' },
    }[variant]),
    ...({
      sm: { paddingHorizontal: 16, paddingVertical: 4 },
      md: { paddingHorizontal: 24, paddingVertical: 8 },
      lg: { paddingHorizontal: 32, paddingVertical: 12 },
    }[size]),
    ...(fullWidth ? { width: '100%' } : {}),
    ...style,
  };

  const txtStyleNative: TextStyle = {
    fontFamily: 'System',
    fontWeight: '600',
    textAlign: 'center',
    color: ({
      primaryText: '#FFFFFF',
      secondaryText: '#111827',
      linkText: '#FF6B00',
      outlineText: '#FF6B00',
    } as any)[`${variant}Text`] as string,
    fontSize: ({
      smText: 14,
      mdText: 16,
      lgText: 18,
    } as any)[`${size}Text`] as number,
  };

  return (
    <TouchableOpacity
      onPress={() => Linking.openURL(url)}
      style={btnStyleNative}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      activeOpacity={0.8}
    >
      <Text style={txtStyleNative}>{title}</Text>
    </TouchableOpacity>
  );
};

interface ExternalLinkProps {
  url: string;
  children: React.ReactNode;
  style?: any;
  accessibilityLabel?: string;
}

export const ExternalLink: React.FC<ExternalLinkProps> = ({ url, children, style, accessibilityLabel }) => {
  if (Platform.OS === 'web') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={style}
        aria-label={accessibilityLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => Linking.openURL(url)}
      style={style}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="link"
    >
      {children}
    </TouchableOpacity>
  );
};