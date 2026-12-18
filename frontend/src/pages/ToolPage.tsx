import React, { Suspense } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { ToolLayout } from '../components/ToolLayout';
import { TOOL_COMPONENTS } from '../tools';
import { NotFoundPage } from './NotFoundPage';

export const ToolPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug || !TOOL_COMPONENTS[slug]) {
    return <NotFoundPage />;
  }

  const ToolComponent = TOOL_COMPONENTS[slug];

  return (
    <ToolLayout slug={slug}>
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <Loader2 className="w-7 h-7 animate-spin text-emerald-400 mb-3" />
            <span className="text-xs font-medium">Loading tool...</span>
          </div>
        }
      >
        <ToolComponent />
      </Suspense>
    </ToolLayout>
  );
};
