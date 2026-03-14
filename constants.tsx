import React from 'react';

// Al-Tajer Digital Modern Color Palette
export const COLORS = {
  // Primary Colors
  electricBlue: '#2563EB',
  charcoalBlack: '#0F172A',
  
  // Backgrounds
  white: '#FFFFFF',
  lightGray: '#F8FAFC',
  
  // Text Colors
  headline: '#0F172A',
  bodyText: '#4B5563',
  
  // Accent Colors for Tags & Highlights
  mintGreen: '#10B981',
  softPurple: '#8B5CF6',
  orangeAlert: '#F97316',
  golden: '#DAA520',
  
  // Secondary
  secondaryBlue: '#3B82F6',
};

export const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop";

export const ICON_OPTIONS = [
  'FileText', 'UserCheck', 'AlertCircle', 'Zap', 'Database', 'ShieldCheck', 'Globe', 'HelpCircle',
  'TrendingUp', 'Target', 'Award', 'CheckCircle', 'XCircle', 'Clock', 'Star', 'Heart'
];

export const INITIAL_SLIDE: any = {
  id: '1',
  header: 'قدمت على دعم برنامج ريف السعودية',
  highlightedHeader: 'وتم رفض طلبك؟',
  subHeader: 'هنا موجز لأسباب رفض طلبات التقديم على الدعم',
  points: [
    { id: 'p1', icon: 'FileText', title: 'عدم وجود وثيقة العمل الحر' },
    { id: 'p2', icon: 'Zap', title: 'نقص في بيانات دراسة الجدوى' },
    { id: 'p3', icon: 'Database', title: 'المنتج المستهدف من المنتجات غير وطنية' },
    { id: 'p4', icon: 'UserCheck', title: 'عدم تطابق بيانات المستفيد بما أفصح عنه' },
  ],
  footerImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1000&auto=format&fit=crop',
  primaryColor: '#2563EB',
  secondaryColor: '#10B981',
  backgroundColor: '#FFFFFF',
  textColor: '#0F172A',
};
