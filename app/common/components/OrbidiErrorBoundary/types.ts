import {
  ReactElement,
  JSXElementConstructor,
  ReactNode,
  ReactPortal,
} from 'react';

export interface ErrorFallbackComponentProps {
  actionLabel?: string;
  onReset: () => void;
}

export type OrbidiErrorBoundaryProps =
  | {
      children:
        | ReactElement<any, string | JSXElementConstructor<any>>
        | Iterable<ReactNode>
        | ReactPortal;
      variant?: OrbidiErrorBoundaryType;
      action: () => void;
      actionLabel: string;
    }
  | {
      children:
        | ReactElement<any, string | JSXElementConstructor<any>>
        | Iterable<ReactNode>
        | ReactPortal;
      variant?: OrbidiErrorBoundaryType;
      action?: undefined;
      actionLabel?: undefined;
    };

export type OrbidiErrorBoundaryType = 'fullscreen' | 'section' | 'row';
