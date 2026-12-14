import { useEffect, useState } from '../lib/teact/teact';

import { refreshHmpModAccess, subscribeHmpModAccess } from '../util/hmpModAccess';
import {
  getHmpSetting,
  subscribeHmpSettings,
  type HmpModSettings,
} from '../util/hmpSettings';

export default function useHmpSetting<K extends keyof HmpModSettings>(key: K): HmpModSettings[K] {
  const [value, setValue] = useState<HmpModSettings[K]>(() => getHmpSetting(key));

  useEffect(() => {
    setValue(getHmpSetting(key));
    void refreshHmpModAccess();
    const unsubSettings = subscribeHmpSettings(() => {
      setValue(getHmpSetting(key));
    });
    const unsubAccess = subscribeHmpModAccess(() => {
      setValue(getHmpSetting(key));
    });
    return () => {
      unsubSettings();
      unsubAccess();
    };
  }, [key]);

  return value;
}