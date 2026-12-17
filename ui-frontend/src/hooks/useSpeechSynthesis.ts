import { useCallback, useEffect, useRef, useState } from 'react';
import { WARMUP_STALE_MS, WARMUP_TIMEOUT_MS } from '../constants';
import { pickFastVoice } from '../functions/pickFastVoice';
import { splitIntoChunks } from '../functions/splitIntoChunks';
import type { Language, SpeechController } from '../types';

//manages Web Speech API voice warm-up, playback, and cancellation for read-aloud buttons

export function useSpeechSynthesis(lang: Language, locale: string): SpeechController {
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const activeUtterancesRef = useRef<SpeechSynthesisUtterance[]>([]);
  const warmupUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const warmupTimerRef = useRef<number | null>(null);
  const warmedVoiceKeyRef = useRef<string | null>(null);
  const lastWarmedAtRef = useRef<number>(0);
  const speechTokenRef = useRef(0);
  const startTimerRef = useRef<number | null>(null);
  const pollTimerRef = useRef<number | null>(null);

  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const clearWarmupTimer = useCallback(() => {
    if (warmupTimerRef.current !== null) {
      window.clearTimeout(warmupTimerRef.current);
      warmupTimerRef.current = null;
    }
  }, []);

  const clearSpeechTimers = useCallback(() => {
    if (startTimerRef.current !== null) {
      window.clearTimeout(startTimerRef.current);
      startTimerRef.current = null;
    }
    if (pollTimerRef.current !== null) {
      window.clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    speechTokenRef.current += 1;
    clearSpeechTimers();
    activeUtterancesRef.current = [];
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, [speechSupported, clearSpeechTimers]);

  const resetWarmup = useCallback(() => {
    clearWarmupTimer();
    warmupUtteranceRef.current = null;
    warmedVoiceKeyRef.current = null;
  }, [clearWarmupTimer]);

  useEffect(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;

    const triggerWarmup = (allowEmptyVoices = false) => {
      const availableVoices = voicesRef.current.length ? voicesRef.current : synth.getVoices();
      if (availableVoices.length > 0) {
        voicesRef.current = availableVoices;
      } else if (!allowEmptyVoices) {
        // Wait for voiceschanged so we warm up the exact voice toggleSpeak will use.
        return;
      }

      const voice = pickFastVoice(availableVoices, lang, locale);
      const voiceKey = `${lang}:${voice?.voiceURI ?? 'default'}`;
      const isStale = Date.now() - lastWarmedAtRef.current > WARMUP_STALE_MS;

      if (warmedVoiceKeyRef.current === voiceKey && !isStale) {
        return;
      }
      if (warmupUtteranceRef.current || activeUtterancesRef.current.length > 0) {
        return;
      }
      if (synth.speaking || synth.pending) {
        return;
      }

      // Use a silent space at volume 0 so the TTS engine initializes its voice pipeline
      // without ever speaking an audible syllable on OS engines (like ChromeOS) that ignore volume=0.
      const warm = new SpeechSynthesisUtterance(' ');
      warm.volume = 0;
      warm.rate = 2;
      warm.lang = locale;
      if (voice) {
        warm.voice = voice;
      }

      const markWarmed = () => {
        clearWarmupTimer();
        warmedVoiceKeyRef.current = voiceKey;
        lastWarmedAtRef.current = Date.now();
      };

      warm.onstart = () => {
        markWarmed();
      };
      warm.onend = () => {
        markWarmed();
        if (warmupUtteranceRef.current === warm) {
          warmupUtteranceRef.current = null;
        }
      };
      warm.onerror = () => {
        clearWarmupTimer();
        // If blocked by autoplay policy before user activation, leave warmedVoiceKeyRef unset
        // so the very first click/key/touch retries cleanly in the background.
        if (warmupUtteranceRef.current === warm) {
          warmupUtteranceRef.current = null;
        }
      };

      warmupUtteranceRef.current = warm;
      clearWarmupTimer();
      warmupTimerRef.current = window.setTimeout(() => {
        // Safety release if the browser silently dropped pre-gesture speak() without firing onerror.
        if (warmupUtteranceRef.current === warm) {
          warmupUtteranceRef.current = null;
          if (activeUtterancesRef.current.length === 0 && (synth.speaking || synth.pending)) {
            synth.cancel();
          }
        }
      }, WARMUP_TIMEOUT_MS);

      try {
        synth.speak(warm);
      } catch {
        clearWarmupTimer();
        warmupUtteranceRef.current = null;
      }
    };

    const loadVoices = () => {
      const list = synth.getVoices();
      if (list.length > 0) {
        voicesRef.current = list;
        triggerWarmup(false);
      }
    };

    const isAudioControl = (target: EventTarget | null) =>
      target instanceof Element && target.closest('.audio-btn, .city-card__audio-btn') !== null;

    const handleUserActivation = (e: Event) => {
      if (isAudioControl(e.target)) return;
      triggerWarmup(true);
    };

    const handleAudioPrewarm = (e: Event) => {
      if (!isAudioControl(e.target)) return;
      triggerWarmup(false);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        triggerWarmup(false);
      }
    };

    loadVoices();
    const fallbackTimer = window.setTimeout(() => {
      if (voicesRef.current.length === 0) {
        triggerWarmup(true);
      }
    }, 400);

    synth.addEventListener?.('voiceschanged', loadVoices);
    window.addEventListener('click', handleUserActivation, { capture: true, passive: true });
    window.addEventListener('pointerup', handleUserActivation, { capture: true, passive: true });
    window.addEventListener('keydown', handleUserActivation, { capture: true, passive: true });
    window.addEventListener('touchend', handleUserActivation, { capture: true, passive: true });
    document.addEventListener('pointerover', handleAudioPrewarm, { capture: true, passive: true });
    document.addEventListener('focusin', handleAudioPrewarm, { capture: true, passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.clearTimeout(fallbackTimer);
      clearWarmupTimer();
      synth.removeEventListener?.('voiceschanged', loadVoices);
      window.removeEventListener('click', handleUserActivation, { capture: true });
      window.removeEventListener('pointerup', handleUserActivation, { capture: true });
      window.removeEventListener('keydown', handleUserActivation, { capture: true });
      window.removeEventListener('touchend', handleUserActivation, { capture: true });
      document.removeEventListener('pointerover', handleAudioPrewarm, { capture: true });
      document.removeEventListener('focusin', handleAudioPrewarm, { capture: true });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearSpeechTimers();
      activeUtterancesRef.current = [];
      warmupUtteranceRef.current = null;
      synth.cancel();
    };
  }, [speechSupported, clearSpeechTimers, clearWarmupTimer, lang, locale]);

  const toggleSpeak = useCallback(
    (id: string, text: string) => {
      if (!speechSupported) return;
      clearWarmupTimer();
      warmupUtteranceRef.current = null;

      if (speakingId === id) {
        stopSpeaking();
        return;
      }

      const chunks = splitIntoChunks(text);
      if (chunks.length === 0) return;

      const synth = window.speechSynthesis;
      const token = speechTokenRef.current + 1;
      speechTokenRef.current = token;
      clearSpeechTimers();
      activeUtterancesRef.current = [];
      setSpeakingId(id);

      const finish = () => {
        if (speechTokenRef.current !== token) return;
        clearSpeechTimers();
        activeUtterancesRef.current = [];
        lastWarmedAtRef.current = Date.now();
        setSpeakingId(null);
      };

      const startSpeak = () => {
        if (speechTokenRef.current !== token) return;
        if (synth.paused) {
          synth.resume();
        }

        const availableVoices = voicesRef.current.length ? voicesRef.current : synth.getVoices();
        if (availableVoices.length > 0) {
          voicesRef.current = availableVoices;
        }
        const voice = pickFastVoice(availableVoices, lang, locale);
        const voiceKey = `${lang}:${voice?.voiceURI ?? 'default'}`;

        // Split into short sentences so the first phrase starts speaking quickly and
        // never hits Chromium's ~15-second long-utterance cutoff.
        const utterances = chunks.map((chunk, idx) => {
          const utterance = new SpeechSynthesisUtterance(chunk);
          utterance.lang = locale;
          if (voice) {
            utterance.voice = voice;
          }
          if (idx === 0) {
            utterance.onstart = () => {
              if (speechTokenRef.current !== token) return;
              warmedVoiceKeyRef.current = voiceKey;
              lastWarmedAtRef.current = Date.now();
              if (pollTimerRef.current === null) {
                pollTimerRef.current = window.setInterval(() => {
                  if (speechTokenRef.current !== token) {
                    clearSpeechTimers();
                    return;
                  }
                  if (!synth.speaking && !synth.pending) {
                    finish();
                  }
                }, 150);
              }
            };
          }
          if (idx === chunks.length - 1) {
            utterance.onend = finish;
          }
          utterance.onerror = finish;
          return utterance;
        });

        // Hold refs to all queued utterances so Chrome does not garbage-collect them mid-speech.
        activeUtterancesRef.current = utterances;
        for (const utterance of utterances) {
          synth.speak(utterance);
        }
      };

      if (synth.speaking || synth.pending) {
        synth.cancel();
        startTimerRef.current = window.setTimeout(startSpeak, 15);
      } else {
        startSpeak();
      }
    },
    [speechSupported, speakingId, stopSpeaking, clearSpeechTimers, clearWarmupTimer, lang, locale],
  );

  return { speechSupported, speakingId, toggleSpeak, stopSpeaking, resetWarmup };
}
