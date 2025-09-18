import FullScreenError from '@app/common/components/OrbidiErrorBoundary/FullScreenError';
import InlineError from '@app/common/components/OrbidiErrorBoundary/InlineError';
import SectionError from '@app/common/components/OrbidiErrorBoundary/SectionError';
import {
  ErrorFallbackComponentProps,
  OrbidiErrorBoundaryProps,
  OrbidiErrorBoundaryType,
} from '@app/common/components/OrbidiErrorBoundary/types';
import {QueryErrorResetBoundary} from '@tanstack/react-query';
import ErrorBoundary from 'react-native-error-boundary';

export default function OrbidiErrorBoundary({
  children,
  variant = 'fullscreen',
  action,
  actionLabel,
}: OrbidiErrorBoundaryProps) {
  const FallbackComponent = FALLBACK_COMPONENTS[variant];

  return (
    <QueryErrorResetBoundary>
      {({reset: resetQueries}) => (
        <ErrorBoundary
          FallbackComponent={({resetError}) => {
            const handleReset = () => {
              resetQueries();
              resetError();
              action?.();
            };

            return (
              <FallbackComponent
                onReset={handleReset}
                actionLabel={actionLabel}
              />
            );
          }}>
          {children}
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}

const FALLBACK_COMPONENTS: {
  [x in OrbidiErrorBoundaryType]: React.ElementType<ErrorFallbackComponentProps>;
} = {
  fullscreen: FullScreenError,
  section: SectionError,
  row: InlineError,
};
