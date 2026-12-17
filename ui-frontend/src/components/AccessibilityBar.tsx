import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { LANG_OPTIONS } from '../constants';
import { measureBarWrap } from '../functions/measureBarWrap';
import { useAccessibility } from '../hooks/useAccessibility';
import type { FontSize, Theme } from '../types';
import { ChevronDownIcon } from './ChevronDownIcon';

export function AccessibilityBar() {
  const { fontSize, setFontSize, lang, setLang, theme, setTheme, t } = useAccessibility();
  const [announcement, setAnnouncement] = useState('');
  const [isWrapped, setIsWrapped] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [singleRowHeight, setSingleRowHeight] = useState<number | null>(null);

  const innerRef = useRef<HTMLDivElement>(null);
  const groupsRef = useRef<HTMLDivElement>(null);
  const groupsId = useId();

  const fontSizeOptions: { value: FontSize; label: string; title: string }[] = [
    { value: 'small', label: t.fontSmall, title: t.fontSmallTitle },
    { value: 'medium', label: t.fontMedium, title: t.fontMediumTitle },
    { value: 'large', label: t.fontLarge, title: t.fontLargeTitle },
    { value: 'xlarge', label: t.fontXLarge, title: t.fontXLargeTitle },
  ];

  const themeOptions: { value: Theme; label: string }[] = [
    { value: 'light', label: t.themeLight },
    { value: 'dark', label: t.themeDark },
  ];

  const measureWrap = useCallback(() => {
    const inner = innerRef.current;
    const groupsEl = groupsRef.current;
    if (!inner || !groupsEl) return;

    const measurement = measureBarWrap(inner, groupsEl, expanded);
    if (!measurement) return;

    setIsWrapped(measurement.wraps);
    setSingleRowHeight(measurement.firstRowHeight);
    if (!measurement.wraps) {
      setExpanded(false);
    }
  }, [expanded]);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const rafId = window.requestAnimationFrame(measureWrap);
    const observer = new ResizeObserver(() => {
      measureWrap();
    });
    observer.observe(inner);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [measureWrap, fontSize, lang]);

  const isCollapsed = isWrapped && !expanded;

  return (
    <header className="a11y-bar" aria-label={t.accessibilityPanelLabel}>
      <div
        ref={innerRef}
        className={isWrapped ? 'a11y-bar__inner is-wrapped' : 'a11y-bar__inner'}
      >
        <div
          id={groupsId}
          ref={groupsRef}
          className={isCollapsed ? 'a11y-bar__groups is-collapsed' : 'a11y-bar__groups'}
          style={isCollapsed && singleRowHeight ? { maxHeight: `${singleRowHeight}px` } : undefined}
        >
          <div className="a11y-group">
            <div className="a11y-segmented" role="group" aria-label={t.fontSizeLabel}>
              {fontSizeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  title={opt.title}
                  className={
                    fontSize === opt.value
                      ? 'a11y-segmented__btn is-active'
                      : 'a11y-segmented__btn'
                  }
                  aria-pressed={fontSize === opt.value}
                  onClick={() => {
                    setFontSize(opt.value);
                    setAnnouncement(`${t.fontSizeLabel}: ${opt.title}`);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="a11y-group">
            <div className="a11y-segmented" role="group" aria-label={t.languageLabel}>
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  lang={opt.value}
                  className={
                    lang === opt.value
                      ? 'a11y-segmented__btn is-active'
                      : 'a11y-segmented__btn'
                  }
                  aria-pressed={lang === opt.value}
                  onClick={() => {
                    setLang(opt.value);
                    setAnnouncement(opt.label);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="a11y-group">
            <div className="a11y-segmented" role="group" aria-label={t.themeLabel}>
              {themeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={
                    theme === opt.value
                      ? 'a11y-segmented__btn is-active'
                      : 'a11y-segmented__btn'
                  }
                  aria-pressed={theme === opt.value}
                  onClick={() => {
                    setTheme(opt.value);
                    setAnnouncement(`${t.themeLabel}: ${opt.label}`);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {isWrapped && (
          <button
            type="button"
            className="a11y-bar__toggle"
            aria-expanded={expanded}
            aria-controls={groupsId}
            aria-label={expanded ? t.collapseA11yBar : t.expandA11yBar}
            title={expanded ? t.collapseA11yBar : t.expandA11yBar}
            onClick={() => setExpanded((open) => !open)}
          >
            <ChevronDownIcon
              className={expanded ? 'a11y-bar__chevron is-open' : 'a11y-bar__chevron'}
            />
          </button>
        )}
      </div>

      <span className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </span>
    </header>
  );
}
