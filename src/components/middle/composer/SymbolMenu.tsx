import {
  memo, useEffect, useLayoutEffect, useRef, useState,
} from '@teact';
import { getActions, withGlobal } from '../../../global';

import type { ApiSticker, ApiVideo } from '../../../api/types';
import type { GlobalActions } from '../../../global';
import type { AnimationLevel, ThreadId } from '../../../types';
import type { MenuPositionOptions } from '../../ui/Menu';

import { requestMutation } from '../../../lib/fasterdom/fasterdom';
import { selectIsContextMenuTranslucent, selectTabState } from '../../../global/selectors';
import { selectSharedSettings } from '../../../global/selectors/sharedState';
import { IS_TOUCH_ENV } from '../../../util/browser/windowEnvironment';
import buildClassName from '../../../util/buildClassName';
import { setStickerSidebarOpen, useHmpStickerSidebar } from '../../../util/hmpStickerSidebar';
import { resolveTransitionName } from '../../../util/resolveTransitionName';

import useHmpSetting from '../../../hooks/useHmpSetting';

import useAppLayout from '../../../hooks/useAppLayout';
import useLang from '../../../hooks/useLang';
import useLastCallback from '../../../hooks/useLastCallback';
import useShowTransitionDeprecated from '../../../hooks/useShowTransitionDeprecated';

import Button from '../../ui/Button';
import Menu from '../../ui/Menu';
import Portal from '../../ui/Portal';
import Transition from '../../ui/Transition';
import EmojiPicker from './EmojiPicker';
import GifPicker from './GifPicker';
import StickerPicker from './StickerPicker';
import SymbolMenuFooter, { SYMBOL_MENU_TAB_TITLES, SymbolMenuTabs } from './SymbolMenuFooter';

import './SymbolMenu.scss';
import './HmpSymbolSidebar.scss';

const ANIMATION_DURATION = 350;

export type OwnProps = {
  chatId: string;
  threadId?: ThreadId;
  isOpen: boolean;
  canSendStickers?: boolean;
  canSendGifs?: boolean;
  isMessageComposer?: boolean;
  idPrefix: string;
  onLoad: () => void;
  onClose: () => void;
  onEmojiSelect: (emoji: string) => void;
  onCustomEmojiSelect: (emoji: ApiSticker) => void;
  onStickerSelect?: (
    sticker: ApiSticker,
    isSilent?: boolean,
    shouldSchedule?: boolean,
    shouldPreserveInput?: boolean,
    canUpdateStickerSetsOrder?: boolean,
  ) => void;
  onGifSelect?: (gif: ApiVideo, isSilent?: boolean, shouldSchedule?: boolean) => void;
  onGifAddCaption?: (gif: ApiVideo) => void;
  onRemoveSymbol: () => void;
  addRecentEmoji: GlobalActions['addRecentEmoji'];
  addRecentCustomEmoji: GlobalActions['addRecentCustomEmoji'];
  className?: string;
  isAttachmentModal?: boolean;
  keyboardSlotElement?: HTMLElement;
  canSendPlainText?: boolean;
  onMouseEnter?: NoneToVoidFunction;
  onMouseLeave?: NoneToVoidFunction;
}
& MenuPositionOptions;

type StateProps = {
  isLeftColumnShown: boolean;
  isBackgroundTranslucent?: boolean;
  animationLevel: AnimationLevel;
};

let isActivated = false;

const SymbolMenu = ({
  chatId,
  threadId,
  isOpen,
  canSendStickers,
  canSendGifs,
  isMessageComposer,
  idPrefix,
  isAttachmentModal,
  keyboardSlotElement,
  canSendPlainText,
  className,
  onLoad,
  onClose,
  onEmojiSelect,
  onCustomEmojiSelect,
  onStickerSelect,
  onGifSelect,
  onGifAddCaption,
  onRemoveSymbol,
  addRecentEmoji,
  addRecentCustomEmoji,
  isLeftColumnShown,
  isBackgroundTranslucent,
  animationLevel,
  onMouseEnter,
  onMouseLeave,
  ...menuPositionOptions
}: OwnProps & StateProps) => {
  const { loadEmojiSearchGroups, loadEmojiStickerGroups } = getActions();

  const { isMobile } = useAppLayout();
  const isDockedSetting = useHmpSetting('desktopStickerSidebar');
  const isStickerSidebarOpen = useHmpStickerSidebar();
  const isDockedRight = !isMobile && !isAttachmentModal && isDockedSetting;
  const effectiveOpen = isDockedRight ? isStickerSidebarOpen : isOpen;
  const [dockSlotEl, setDockSlotEl] = useState<HTMLElement | null>(null);

  const [activeTab, setActiveTab] = useState<SymbolMenuTabs>(
    isDockedRight ? SymbolMenuTabs.Stickers : SymbolMenuTabs.Emoji,
  );
  const [visitedTabs, setVisitedTabs] = useState<Partial<Record<SymbolMenuTabs, boolean>>>(() => ({
    [isDockedRight ? SymbolMenuTabs.Stickers : SymbolMenuTabs.Emoji]: true,
  }));
  const [recentEmojis, setRecentEmojis] = useState<string[]>([]);
  const [recentCustomEmojis, setRecentCustomEmojis] = useState<string[]>([]);

  useEffect(() => {
    setVisitedTabs((prev) => (prev[activeTab] ? prev : { ...prev, [activeTab]: true }));
  }, [activeTab]);

  useEffect(() => {
    if (!isDockedRight || !isStickerSidebarOpen) {
      setDockSlotEl(null);
      return;
    }
    const el = document.getElementById('hmp-right-sticker-slot');
    if (el) {
      setDockSlotEl(el);
    } else {
      const raf = requestAnimationFrame(() => {
        setDockSlotEl(document.getElementById('hmp-right-sticker-slot'));
      });
      return () => cancelAnimationFrame(raf);
    }
    return undefined;
  }, [isDockedRight, isStickerSidebarOpen]);

  const {
    shouldRender, transitionClassNames, hasOpenClass,
  } = useShowTransitionDeprecated(isOpen, onClose, false, false);
  const isInKeyboardSlot = Boolean(keyboardSlotElement);

  const lang = useLang();

  if (!isActivated && effectiveOpen) {
    isActivated = true;
  }

  useEffect(() => {
    onLoad();
  }, [onLoad]);

  useEffect(() => {
    if (effectiveOpen) {
      loadEmojiSearchGroups();
      loadEmojiStickerGroups();
    }
  }, [effectiveOpen]);

  // If we can't send plain text, we should always show the stickers tab
  useEffect(() => {
    if (canSendPlainText !== false) return;
    setActiveTab(SymbolMenuTabs.Stickers);
  }, [canSendPlainText]);

  useLayoutEffect(() => {
    if (!isMobile || !hasOpenClass || isAttachmentModal) {
      return undefined;
    }

    document.body.classList.add('enable-symbol-menu-transforms');
    document.body.classList.add('is-symbol-menu-open');
    document.body.classList.toggle('has-symbol-menu-shift', !isInKeyboardSlot);

    return () => {
      document.body.classList.remove('is-symbol-menu-open', 'has-symbol-menu-shift');

      setTimeout(() => {
        requestMutation(() => {
          document.body.classList.remove('enable-symbol-menu-transforms');
        });
      }, ANIMATION_DURATION);
    };
  }, [isAttachmentModal, isMobile, hasOpenClass, isInKeyboardSlot]);

  const recentEmojisRef = useRef(recentEmojis);
  recentEmojisRef.current = recentEmojis;
  useEffect(() => {
    if (!recentEmojisRef.current.length || effectiveOpen) {
      return;
    }

    recentEmojisRef.current.forEach((name) => {
      addRecentEmoji({ emoji: name });
    });

    setRecentEmojis([]);
  }, [effectiveOpen, addRecentEmoji]);

  const handleEmojiSelect = useLastCallback((emoji: string, name: string) => {
    setRecentEmojis((emojis) => [...emojis, name]);

    onEmojiSelect(emoji);
  });

  const recentCustomEmojisRef = useRef(recentCustomEmojis);
  recentCustomEmojisRef.current = recentCustomEmojis;
  useEffect(() => {
    if (!recentCustomEmojisRef.current.length || effectiveOpen) {
      return;
    }

    recentCustomEmojisRef.current.forEach((documentId) => {
      addRecentCustomEmoji({
        documentId,
      });
    });

    setRecentCustomEmojis([]);
  }, [effectiveOpen, addRecentCustomEmoji]);

  const handleCustomEmojiSelect = useLastCallback((emoji: ApiSticker) => {
    setRecentCustomEmojis((ids) => [...ids, emoji.id]);

    onCustomEmojiSelect(emoji);
  });

  const handleStickerSelect = useLastCallback((
    sticker: ApiSticker, isSilent?: boolean, shouldSchedule?: boolean, canUpdateStickerSetsOrder?: boolean,
  ) => {
    onStickerSelect?.(sticker, isSilent, shouldSchedule, true, canUpdateStickerSetsOrder);
  });

  function renderTab(tab: SymbolMenuTabs, isActive: boolean, isFrom: boolean) {
    switch (tab) {
      case SymbolMenuTabs.Emoji:
        return (
          <EmojiPicker
            className="picker-tab"
            isHidden={!effectiveOpen || !isActive}
            idPrefix={idPrefix}
            loadAndPlay={effectiveOpen && (isActive || isFrom)}
            chatId={chatId}
            isTranslucent={!isMobile && isBackgroundTranslucent}
            onEmojiSelect={handleEmojiSelect}
            onCustomEmojiSelect={handleCustomEmojiSelect}
          />
        );
      case SymbolMenuTabs.Stickers:
        return (
          <StickerPicker
            className="picker-tab"
            isHidden={!effectiveOpen || !isActive}
            loadAndPlay={canSendStickers ? effectiveOpen && (isActive || isFrom) : false}
            idPrefix={idPrefix}
            canSendStickers={canSendStickers}
            noContextMenus={!isMessageComposer}
            chatId={chatId}
            threadId={threadId}
            isTranslucent={!isMobile && isBackgroundTranslucent}
            onStickerSelect={handleStickerSelect}
          />
        );
      case SymbolMenuTabs.GIFs:
        return (
          <GifPicker
            className="picker-tab"
            loadAndPlay={canSendGifs ? effectiveOpen && (isActive || isFrom) : false}
            canSendGifs={canSendGifs}
            onGifSelect={onGifSelect}
            onGifAddCaption={onGifAddCaption}
          />
        );
    }

    return undefined;
  }

  function renderContent(isActive: boolean, isFrom: boolean) {
    return renderTab(activeTab, isActive, isFrom);
  }

  function stopPropagation(event: any) {
    event.stopPropagation();
  }

  const footer = (
    <SymbolMenuFooter
      activeTab={activeTab}
      onSwitchTab={setActiveTab}
      onRemoveSymbol={onRemoveSymbol}
      isAttachmentModal={isAttachmentModal}
      canSendPlainText={canSendPlainText}
      isDocked={isDockedRight}
    />
  );

  const content = (
    <>
      {isDockedRight && footer}
      <div className="SymbolMenu-main" data-testid="symbol-menu" onClick={stopPropagation}>
        {isActivated && (isDockedRight ? (
          <div className="hmp-docked-panes">
            {[SymbolMenuTabs.Emoji, SymbolMenuTabs.Stickers, SymbolMenuTabs.GIFs].map((tab) => {
              if (!visitedTabs[tab]) return undefined;
              const isTabActive = activeTab === tab;
              return (
                <div
                  key={tab}
                  className={buildClassName('hmp-docked-pane', isTabActive ? 'is-active' : 'is-hidden')}
                >
                  {renderTab(tab, isTabActive, false)}
                </div>
              );
            })}
          </div>
        ) : (
          <Transition
            name={resolveTransitionName('slide', animationLevel)}
            activeKey={activeTab}
            renderCount={Object.values(SYMBOL_MENU_TAB_TITLES).length}
          >
            {renderContent}
          </Transition>
        ))}
      </div>
      {isMobile && (
        <Button
          round
          faded
          color="translucent"
          ariaLabel={lang('Close')}
          className="symbol-close-button"
          size="tiny"
          onClick={onClose}
          iconName="close"
        />
      )}
      {!isDockedRight && footer}
    </>
  );

  if (isMobile) {
    if (!shouldRender) {
      return undefined;
    }

    const mobileClassName = buildClassName(
      'SymbolMenu mobile-menu',
      transitionClassNames,
      isLeftColumnShown && !isInKeyboardSlot && 'left-column-open',
      isAttachmentModal && 'in-attachment-modal',
      isMessageComposer && 'in-middle-column',
      isInKeyboardSlot && 'in-keyboard-slot',
    );

    if (isAttachmentModal) {
      return (
        <div className={mobileClassName}>
          {content}
        </div>
      );
    }

    return (
      <Portal containerElement={keyboardSlotElement}>
        <div className={mobileClassName}>
          {content}
        </div>
      </Portal>
    );
  }

  if (isDockedRight) {
    if (!isStickerSidebarOpen || !dockSlotEl) {
      return undefined;
    }

    return (
      <Portal containerElement={dockSlotEl}>
        <div
          className={buildClassName('SymbolMenu hmp-docked-symbol-menu', className)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setStickerSidebarOpen(false);
          }}
        >
          {content}
        </div>
      </Portal>
    );
  }

  const positionOptions: MenuPositionOptions = isAttachmentModal
    ? menuPositionOptions
    : { positionX: 'right', positionY: 'bottom' };

  return (
    <Menu
      isOpen={isOpen}
      onClose={onClose}
      withPortal={isAttachmentModal}
      className={buildClassName('SymbolMenu', className)}
      onCloseAnimationEnd={onClose}
      onMouseEnter={!IS_TOUCH_ENV ? onMouseEnter : undefined}
      onMouseLeave={!IS_TOUCH_ENV ? onMouseLeave : undefined}
      noCloseOnBackdrop={!IS_TOUCH_ENV}
      noCompact
      {...positionOptions}
    >
      {content}
    </Menu>
  );
};

export default memo(withGlobal<OwnProps>(
  (global): Complete<StateProps> => {
    return {
      isLeftColumnShown: selectTabState(global).isLeftColumnShown,
      isBackgroundTranslucent: selectIsContextMenuTranslucent(global),
      animationLevel: selectSharedSettings(global).animationLevel,
    };
  },
)(SymbolMenu));
