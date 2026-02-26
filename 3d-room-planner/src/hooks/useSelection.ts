import { useState, useCallback } from 'react';
import type { SelectedItem } from '../types';

export function useSelection() {
  const [selected, setSelected] = useState<SelectedItem | null>(null);
  const [hovered, setHovered] = useState<SelectedItem | null>(null);

  const select = useCallback((item: SelectedItem | null) => {
    setSelected(item);
  }, []);

  const hover = useCallback((item: SelectedItem | null) => {
    setHovered(item);
  }, []);

  const clearSelection = useCallback(() => {
    setSelected(null);
  }, []);

  return { selected, hovered, select, hover, clearSelection };
}
