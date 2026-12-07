import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

export function useSave() {
  const pending = useRef(false);
  const focused = useRef(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  useFocusEffect(useCallback(() => {
    focused.current = true;
    return () => { focused.current = false; };
  }, []));

  async function save(action: () => Promise<void>, onDone: () => void) {
    if (pending.current) return;
    pending.current = true;
    setSaving(true);
    setSaveFailed(false);
    try {
      await action();
    } catch {
      setSaveFailed(true);
      return;
    } finally {
      pending.current = false;
      setSaving(false);
    }
    if (focused.current) onDone();
  }

  return { saving, saveFailed, save };
}
