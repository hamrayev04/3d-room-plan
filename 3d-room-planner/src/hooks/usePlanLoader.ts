import { useState, useCallback } from 'react';
import type { RoomPlan } from '../types';
import { validatePlan } from '../schemaValidation';
import defaultPlan from '../defaultPlan';

export function usePlanLoader() {
  const [plan, setPlan] = useState<RoomPlan>(defaultPlan);
  const [error, setError] = useState<string | null>(null);

  const loadFromJson = useCallback((jsonString: string) => {
    setError(null);
    try {
      const parsed = JSON.parse(jsonString);
      const result = validatePlan(parsed);
      if (result.ok) {
        setPlan(result.plan);
      } else {
        setError(result.error);
      }
    } catch {
      setError('Invalid JSON: could not parse the file');
    }
  }, []);

  const handleFileUpload = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result;
        if (typeof text === 'string') {
          loadFromJson(text);
        }
      };
      reader.onerror = () => setError('Could not read file');
      reader.readAsText(file);
    },
    [loadFromJson]
  );

  const resetToDefault = useCallback(() => {
    setError(null);
    setPlan(defaultPlan);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { plan, error, handleFileUpload, resetToDefault, clearError };
}
