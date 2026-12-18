import React from 'react';
import {
  ArrowLeftRight,
  Calendar,
  FileText,
  Image as ImageIcon,
  QrCode,
  Type,
  Wrench,
} from 'lucide-react';

interface ToolIconProps {
  slug: string;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ slug, className = 'w-5 h-5' }) => {
  switch (slug) {
    case 'image-compressor':
      return <ImageIcon className={className} />;
    case 'pdf-compressor':
      return <FileText className={className} />;
    case 'qr-code-generator':
      return <QrCode className={className} />;
    case 'word-counter':
      return <Type className={className} />;
    case 'age-calculator':
      return <Calendar className={className} />;
    case 'currency-converter':
      return <ArrowLeftRight className={className} />;
    default:
      return <Wrench className={className} />;
  }
};
