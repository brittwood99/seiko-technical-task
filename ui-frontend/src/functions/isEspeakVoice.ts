//checks whether a speech synthesis voice is an eSpeak voice so clearer voices can be preferred

export function isEspeakVoice(voice: SpeechSynthesisVoice): boolean {
  return /espeak/i.test(voice.name) || /espeak/i.test(voice.voiceURI);
}
