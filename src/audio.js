// Short, procedural mechanical effects. All times are seconds relative to a single trigger.
export function createMixer(context) {
  const master = context.createGain()
  master.gain.value = 0
  const room = context.createGain()
  const limiter = context.createDynamicsCompressor()
  limiter.threshold.value = -12
  limiter.ratio.value = 5
  limiter.knee.value = 8
  limiter.attack.value = .002
  limiter.release.value = .09
  master.connect(limiter).connect(context.destination)
  room.gain.value = 0
  room.connect(master)

  // One shared source of friction and air noise. No samples need to be downloaded.
  const noise = context.createBuffer(1, Math.ceil(context.sampleRate * .4), context.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1

  // A very quiet, slowly beating motor behind the foreground sounds.
  for (const hz of [84, 126, 168.25, 252.04]) {
    const motor = context.createOscillator()
    motor.frequency.value = hz
    motor.connect(room)
    motor.start()
  }

  function volume(percent) {
    master.gain.setTargetAtTime(percent / 100 * .8, context.currentTime, .012)
  }
  function ambience(on) {
    room.gain.setTargetAtTime(on ? .016 : 0, context.currentTime, on ? .3 : .025)
  }
  function stop() {
    master.gain.setTargetAtTime(0, context.currentTime, .005)
    setTimeout(() => context.close().catch(() => {}), 35)
  }

  const trim = {projects:.77, certificates:.84, research:1.08, about:1.15, skills:1.04}
  function play(part, hover = false) {
    const start = context.currentTime + .003
    const mix = (hover ? .38 : 1) * (trim[part] || 1)
    // The same envelope shapes a pitched resonator or a swept band of noise.
    function voice(type, delay, length, from, to, level, attack = .0015) {
      const t = start + delay
      const gain = context.createGain()
      const source = type === 'noise' ? context.createBufferSource() : context.createOscillator()
      let pitch
      if (type === 'noise') {
        const filter = context.createBiquadFilter()
        filter.type = 'bandpass'
        filter.Q.value = 1.4
        source.buffer = noise
        source.connect(filter).connect(gain)
        pitch = filter.frequency
      } else {
        source.type = type
        source.connect(gain)
        pitch = source.frequency
      }
      pitch.setValueAtTime(from, t)
      pitch.exponentialRampToValueAtTime(to, t + length * .72)
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(level * mix, t + attack)
      gain.gain.exponentialRampToValueAtTime(.0001, t + length)
      gain.gain.linearRampToValueAtTime(0, t + length + .002)
      gain.connect(master)
      source.start(t)
      source.stop(t + length + .003)
    }

    // A contact has a low mechanical body, a hard edge, and a short metal overtone.
    function strike(t, hz, level = 1) {
      voice('sine', t, .056, hz * 1.45, hz * .44, .27 * level)
      voice('noise', t, .027, hz * 8, hz * 3.2, .36 * level, .0006)
      voice('triangle', t, .03, hz * 3.9, hz * 3.5, .076 * level)
    }
    function ping(t, hz, length = .095, level = .09) {
      voice('sine', t, length, hz, hz, level, .004)
    }
    function servo(t, from, to, length) {
      voice('triangle', t, length, from, to, .092, length * .19)
      voice('noise', t, length, from * 4, to * 4, .18, length * .22)
    }

    switch (part) {
      case 'lab': // Hydraulic travel and a heavy end stop.
        servo(0, 170, 590, hover ? .085 : .185)
        strike(hover ? .032 : .105, 156)
        if (!hover) strike(.14, 315, .52)
        break
      case 'nova': // Two overlapping pitch bends give NOVA a recognizable voice.
        voice('sine', 0, hover ? .09 : .15, 395, 760, .15, .009)
        voice('triangle', .022, .084, 790, 935, .048, .008)
        if (!hover) voice('sine', .078, .18, 740, 1110, .115, .009)
        break
      case 'research': // Optical scan followed by a data confirmation.
        voice('noise', 0, .081, 1150, 4300, .19, .013)
        voice('sine', 0, .075, 790, 1280, .11, .007)
        if (!hover) {
          strike(.045, 285, .66)
          ping(.068, 1568, .1, .066)
        }
        break
      case 'certificates': // Magnetic latch with a second, lower locking pin.
        strike(0, 325, .85)
        servo(.007, 620, 178, hover ? .061 : .129)
        if (!hover) {
          strike(.072, 165, 1.15)
          ping(.076, 1175, .117, .065)
        }
        break
      case 'projects': // A short geared ratchet.
        strike(0, 254)
        strike(.023, 361, .64)
        if (!hover) {
          servo(.02, 235, 490, .096)
          strike(.065, 186, .94)
        }
        break
      case 'skills':
        ping(0, 740, .102, .14)
        ping(.026, 1109, .089)
        if (!hover) ping(.061, 1480, .141, .068)
        break
      case 'achievements': // Inharmonic partials of a struck metal plate.
        strike(0, 206, .64)
        ping(.002, 587, hover ? .116 : .3, .12)
        ping(.002, 1412, hover ? .079 : .198, .048)
        if (!hover) ping(.039, 880, .242, .085)
        break
      case 'globe':
        voice('sine', 0, hover ? .11 : .22, 905, 835, .15, .005)
        if (!hover) ping(.102, 835, .15, .045)
        break
      case 'contact':
        ping(0, 622, .071, .14)
        ping(.03, 932, .08, .11)
        if (!hover) voice('triangle', .068, .14, 932, 1397, .073, .007)
        break
      case 'experience':
        strike(0, 198)
        if (!hover) strike(.039, 438, .72)
        break
      case 'about':
        servo(0, 315, 640, hover ? .067 : .11)
        if (!hover) ping(.052, 988, .155, .097)
        break
      case 'home':
        voice('triangle', 0, hover ? .08 : .16, 245, 492, .155, .009)
        if (!hover) ping(.056, 740, .205, .11)
        break
      default: // Navigation and utility switches.
        strike(0, 399, .84)
        if (!hover) strike(.035, 238, .82)
    }
  }
  return {context, play, volume, ambience, stop}
}
