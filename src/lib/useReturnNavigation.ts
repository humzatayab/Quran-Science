import { useLocation, useSearchParams, Location } from 'react-router-dom';

export interface ReturnNavState {
  returnTo?: string;
  returnLabel?: string;
}

export function buildReturnState(location: Pick<Location, 'pathname' | 'search'>, returnLabel: string): ReturnNavState {
  return {
    returnTo: `${location.pathname}${location.search || ''}`,
    returnLabel,
  };
}

export function useReturnNavigation(defaultTo: string, defaultLabel: string) {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const state = (location.state as ReturnNavState | null) || null;
  const queryReturnTo = searchParams.get('returnTo');
  const queryReturnLabel = searchParams.get('returnLabel');
  const pathId = searchParams.get('path');

  if (state?.returnTo) {
    return {
      backTo: state.returnTo,
      backLabel: state.returnLabel || 'Back',
      isContextual: true,
    };
  }

  if (queryReturnTo) {
    return {
      backTo: queryReturnTo,
      backLabel: queryReturnLabel || 'Back',
      isContextual: true,
    };
  }

  if (pathId) {
    return {
      backTo: `/paths/${pathId}`,
      backLabel: 'Back to Learning Path',
      isContextual: true,
    };
  }

  return {
    backTo: defaultTo,
    backLabel: defaultLabel,
    isContextual: false,
  };
}
