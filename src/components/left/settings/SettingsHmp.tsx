import { memo, useCallback, useEffect, useState } from '../../../lib/teact/teact';

import { refreshHmpVoiceSettings } from '../../../util/audioPlayback/playbackController';
import {
  getHmpSettings,
  setHmpSetting,
  subscribeHmpSettings,
  type HmpEqPreset,
  type HmpModSettings,
} from '../../../util/hmpSettings';
import {
  clearWellbeingStats,
  formatWellbeingDuration,
  getWeeklyWellbeingSummary,
} from '../../../util/hmpWellbeing';

import useHistoryBack from '../../../hooks/useHistoryBack';

import Island, { IslandDescription, IslandTitle } from '../../gili/layout/Island';
import Checkbox from '../../ui/Checkbox';
import RadioGroup, { type IRadioOption } from '../../ui/RadioGroup';
import RangeSlider from '../../ui/RangeSlider';

const VOICE_SPEED_VALUES = [0.5, 1, 1.5, 2, 2.5, 3, 3.5];
const VOICE_SPEED_LABELS = VOICE_SPEED_VALUES.map((v) => `${v}x`);

const EQ_OPTIONS: IRadioOption[] = [
  { label: 'Выключен', value: 'off' },
  { label: 'Чёткий голос (+2.5 кГц)', value: 'voice' },
  { label: 'Бас-буст', value: 'bass' },
  { label: 'Шуморез / Рация', value: 'clean' },
];

type OwnProps = {
  isActive?: boolean;
  onReset: () => void;
};

const SettingsHmp = ({ isActive, onReset }: OwnProps) => {
  const [settings, setSettings] = useState<HmpModSettings>(getHmpSettings);

  const [wellbeing, setWellbeing] = useState(getWeeklyWellbeingSummary);

  useEffect(() => {
    if (!isActive) return undefined;
    setWellbeing(getWeeklyWellbeingSummary());
    const t = setInterval(() => setWellbeing(getWeeklyWellbeingSummary()), 5000);
    return () => clearInterval(t);
  }, [isActive]);

  const handleSpeedChange = useCallback((idx: number) => {
    setHmpSetting('voiceSpeed', VOICE_SPEED_VALUES[idx] ?? 1);
    refreshHmpVoiceSettings();
  }, []);

  const handleEqChange = useCallback((value: string) => {
    setHmpSetting('voiceEqPreset', value as HmpEqPreset);
    refreshHmpVoiceSettings();
  }, []);

  const handlePitchToggle = useCallback((checked: boolean) => {
    setHmpSetting('voicePreservePitch', checked);
    refreshHmpVoiceSettings();
  }, []);

  useHistoryBack({
    isActive,
    onBack: onReset,
  });

  useEffect(() => {
    return subscribeHmpSettings(setSettings);
  }, []);

  const handleToggle = useCallback((key: keyof HmpModSettings) => {
    return (checked: boolean) => {
      setHmpSetting(key, checked);
    };
  }, []);

  return (
    <div className="settings-content custom-scroll">
      <IslandTitle>Приватность и безопасность</IslandTitle>
      <Island>
        <Checkbox
          label="Блокировка спонсорской рекламы"
          subLabel="Вырезает официальные рекламные посты Telegram в каналах"
          checked={settings.adblock}
          onCheck={handleToggle('adblock')}
        />
        <Checkbox
          label="Очистка EXIF метаданных"
          subLabel="Удаляет GPS-координаты и модель камеры из фото перед отправкой"
          checked={settings.stripExif}
          onCheck={handleToggle('stripExif')}
        />
        <Checkbox
          label="Ghost-режим (История сообщений)"
          subLabel="Сохраняет удалённые собеседником сообщения в локальной базе"
          checked={settings.ghostMode}
          onCheck={handleToggle('ghostMode')}
        />
      </Island>
      <IslandDescription>
        Модули приватности HMP!community.
      </IslandDescription>

      <IslandTitle>Интерфейс и чаты</IslandTitle>
      <Island>
        <Checkbox
          label="Секунды в таймстемпах"
          subLabel="Отображать время сообщений с точностью до секунд (HH:MM:SS)"
          checked={settings.exactTimestamps}
          onCheck={handleToggle('exactTimestamps')}
        />
        <Checkbox
          label="Компактный режим"
          subLabel="Сворачивать длинные простыни текста и стикер-спам"
          checked={settings.compactMode}
          onCheck={handleToggle('compactMode')}
        />
        <Checkbox
          label="AI-расшифровка войсов (Groq Whisper)"
          subLabel="Бесплатная транскрипция голосовых и кружков через Edge API"
          checked={settings.whisperAi}
          onCheck={handleToggle('whisperAi')}
        />
        <Checkbox
          label="Движок команд (.shrug, .calc, .addcmd)"
          subLabel="Отправь .cmds в любой чат для списка всех команд"
          checked={settings.pluginEngine}
          onCheck={handleToggle('pluginEngine')}
        />
      </Island>
      <IslandDescription>
        Power-User функции мессенджера HMP!msg.
      </IslandDescription>

      <IslandTitle>Продвинутый плеер войсов</IslandTitle>
      <Island>
        <RangeSlider
          label="Скорость войсов (0.5x – 3.5x)"
          options={VOICE_SPEED_LABELS}
          value={Math.max(0, VOICE_SPEED_VALUES.indexOf(settings.voiceSpeed))}
          onChange={handleSpeedChange}
        />
        <Checkbox
          label="Trim Silence (Пропуск тишины)"
          subLabel="Автоматически ускоряет паузы тишины при прослушивании"
          checked={settings.voiceTrimSilence}
          onCheck={handleToggle('voiceTrimSilence')}
        />
        <Checkbox
          label="Сохранять тональность (Pitch)"
          subLabel="Выключи для эффекта бурундука / замедления голоса"
          checked={settings.voicePreservePitch}
          onCheck={handlePitchToggle}
        />
      </Island>

      <IslandTitle>Эквалайзер войсов</IslandTitle>
      <Island>
        <RadioGroup
          name="hmp-voice-eq"
          options={EQ_OPTIONS}
          selected={settings.voiceEqPreset}
          onChange={handleEqChange}
        />
      </Island>

      <IslandTitle>Digital Wellbeing (7 дней)</IslandTitle>
      <Island>
        <div style="padding: 12px 16px; display: flex; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 0.875rem; font-weight: 600;">
              Всего в чатах: {formatWellbeingDuration(wellbeing.totalSeconds)}
            </span>
            {wellbeing.totalSeconds > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearWellbeingStats();
                  setWellbeing(getWeeklyWellbeingSummary());
                }}
                style="border: none; background: none; color: var(--color-error); font-size: 0.8rem; cursor: pointer; font-weight: 600;"
              >
                Сбросить
              </button>
            )}
          </div>
          {wellbeing.topChats.length === 0 ? (
            <span style="font-size: 0.8rem; opacity: 0.65;">Статистика пока собирается...</span>
          ) : (
            wellbeing.topChats.map((item) => {
              const pct = wellbeing.totalSeconds > 0
                ? Math.max(4, Math.round((item.seconds / wellbeing.totalSeconds) * 100))
                : 0;
              return (
                <div key={item.chatId} style="display: flex; flex-direction: column; gap: 4px;">
                  <div style="display: flex; justify-content: space-between; font-size: 0.8125rem;">
                    <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 65%;">
                      {item.title}
                    </span>
                    <span style="opacity: 0.75; font-variant-numeric: tabular-nums;">
                      {formatWellbeingDuration(item.seconds)} ({pct}%)
                    </span>
                  </div>
                  <div style="height: 4px; border-radius: 99px; background: rgba(128,128,128,0.2); overflow: hidden;">
                    <div style={`height: 100%; width: ${pct}%; background: var(--color-primary);`} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Island>
    </div>
  );
};

export default memo(SettingsHmp);