import React from 'react';

export const TOOL_COMPONENTS: Record<string, React.LazyExoticComponent<React.FC>> = {
  'image-compressor': React.lazy(() =>
    import('./ImageCompressorTool').then((m) => ({ default: m.ImageCompressorTool }))
  ),
  'pdf-compressor': React.lazy(() =>
    import('./PdfCompressorTool').then((m) => ({ default: m.PdfCompressorTool }))
  ),
  'qr-code-generator': React.lazy(() =>
    import('./QrCodeGeneratorTool').then((m) => ({ default: m.QrCodeGeneratorTool }))
  ),
  'word-counter': React.lazy(() =>
    import('./WordCounterTool').then((m) => ({ default: m.WordCounterTool }))
  ),
  'age-calculator': React.lazy(() =>
    import('./AgeCalculatorTool').then((m) => ({ default: m.AgeCalculatorTool }))
  ),
  'currency-converter': React.lazy(() =>
    import('./CurrencyConverterTool').then((m) => ({ default: m.CurrencyConverterTool }))
  ),
};
