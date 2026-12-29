import { ExperienceItem } from '../data/portfolio';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {
      // Browser may block autoplay before gesture; ignore gracefully
    });
  }
  return sharedAudioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  startOffset = 0,
  endFreq?: number
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, endFreq),
      now + duration
    );
  }

  // Soft cute attack + warm exponential decay envelope
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/**
 * Plays a distinct, cute, playful Web Audio chime unique to each Experience card.
 */
export function playCuteCardSound(icon: ExperienceItem['icon']) {
  const ctx = getAudioContext();
  if (!ctx) return;

  switch (icon) {
    case 'mic':
      // Bright cheerful pop + high sparkle
      playTone(ctx, 587, 0.12, 'sine', 0.14, 0, 880);
      playTone(ctx, 1175, 0.22, 'triangle', 0.09, 0.06, 1318);
      break;

    case 'crown':
      // Warm twinkling bell chord
      playTone(ctx, 784, 0.34, 'sine', 0.12, 0);
      playTone(ctx, 1175, 0.28, 'sine', 0.07, 0.045);
      playTone(ctx, 1568, 0.22, 'triangle', 0.05, 0.09);
      break;

    case 'rocket':
      // Bouncy upbeat rising boop!
      playTone(ctx, 440, 0.12, 'sine', 0.15, 0, 784);
      playTone(ctx, 988, 0.18, 'triangle', 0.08, 0.08, 1245);
      break;

    case 'megaphone':
      // Cute dual-note sparkle arpeggio
      playTone(ctx, 659, 0.16, 'sine', 0.12, 0);
      playTone(ctx, 988, 0.2, 'sine', 0.11, 0.065);
      break;

    case 'shield':
      // Crisp cute wooden marimba tap
      playTone(ctx, 523, 0.11, 'triangle', 0.16, 0, 466);
      playTone(ctx, 1046, 0.18, 'sine', 0.07, 0.03);
      break;

    case 'calendar':
      // Playful double bubble pop
      playTone(ctx, 494, 0.09, 'sine', 0.14, 0, 740);
      playTone(ctx, 659, 0.11, 'sine', 0.14, 0.075, 988);
      break;

    case 'heart':
      // Sweet warm kalimba pluck
      playTone(ctx, 698, 0.26, 'sine', 0.14, 0);
      playTone(ctx, 1397, 0.16, 'sine', 0.05, 0.02);
      break;

    case 'hands':
      // Airy gentle wind-chime ping
      playTone(ctx, 880, 0.28, 'sine', 0.1, 0);
      playTone(ctx, 1318, 0.26, 'sine', 0.08, 0.055);
      break;

    case 'book':
      // Happy bright xylophone chime
      playTone(ctx, 740, 0.16, 'triangle', 0.12, 0);
      playTone(ctx, 1109, 0.24, 'sine', 0.1, 0.06);
      break;
  }
}

/**
 * Tiny soft hover click tick when swinging a card (subtle, low volume).
 */
export function playSoftSwingTick(index: number) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const scale = [523, 587, 659, 740, 784, 880, 988, 1046, 1175];
  const note = scale[index % scale.length];
  playTone(ctx, note, 0.075, 'sine', 0.045, 0, note * 1.08);
}
