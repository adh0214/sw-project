export const theme = {
  colors: {
    background: '#F5F7F5',
    cardBackground: '#FFFFFF',
    surface: '#FFFFFF',
    textPrimary: '#20332E',
    textSecondary: '#687A73',
    textMuted: '#94A39D',
    border: '#E1E9E6',
    borderLight: '#EEF3F1',
    
    // 브랜드 & 포인트
    primary: '#1D786C', // 차분한 딥 민트
    primaryLight: '#E8F2F0',
    accent: '#348F82',
    
    // 상태 색상
    danger: '#EF4444', // 경고/다씀 (레드)
    dangerLight: '#FEF2F2',
    dangerBorder: '#FECACA',
    
    success: '#2A9271', // 여유/넉넉함 (그린)
    successLight: '#EAF5EF',
    successBorder: '#BFE0CE',
    
    warning: '#F59E0B',
    warningLight: '#FFFBEB',
    
    // 쇼핑몰 브랜드 색상
    coupang: '#0074E9',
    naver: '#03C75A',
    eleventh: '#FA0050',
    gmarket: '#1E88E5',
    ssg: '#FF5A5F'
  },
  
  shadows: {
    soft: {
      shadowColor: '#20332E',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 8,
      elevation: 2,
    },
    card: {
      shadowColor: '#20332E',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
      elevation: 3,
    },
    hover: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.12,
      shadowRadius: 24,
      elevation: 8,
    },
    modal: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.2,
      shadowRadius: 30,
      elevation: 12,
    }
  },

  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  }
};
