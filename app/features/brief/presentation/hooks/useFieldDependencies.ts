import {useMemo} from 'react';
import {useWatch, Control} from 'react-hook-form';

export function useFieldDependencies(
  control: Control<any>,
  dependsOn?: string[],
): {isEnabled: boolean} {
  const isTruthy = (value: any): boolean => {
    if (typeof value === 'boolean') return value;
    return !!value;
  };

  const values = useWatch({
    control,
    name: dependsOn ?? [],
  });

  const isEnabled = useMemo(() => {
    if (!dependsOn || dependsOn.length === 0) return true;

    if (Array.isArray(values)) {
      return values.every(isTruthy);
    }

    return isTruthy(values);
  }, [values, dependsOn]);

  return {isEnabled};
}
