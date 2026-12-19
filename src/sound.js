import {createMixer} from './audio.js'
import {icon, tr, bn} from './data.js'
import {$, all, icons} from './ui.js'

const controls = 'button,a[href],summary,select,input:not([type=hidden]),textarea,canvas[data-model],.diagram canvas,#earth canvas,#exhibit,.docked #stage'
function partFor(element) {
  if (element.matches('[data-action="nova"],.docked #stage')) return 'nova'
  if (element.matches('[data-action="lab"]') || element.closest('#lab')) return 'lab'
  // Section links preview their destination, while utility controls use the relay.
  if (element.matches('nav a,.menu a') && element.hash) return element.hash.slice(1)
  if (element.closest('header,footer')) return 'navigation'
  if (element.matches('[href^="#cert-"],[data-cert]')) return 'certificates'
  if (element.matches('[href^="#paper-"],[href="#research"]')) return 'research'
  if (element.closest('#panel')) {
    if ($('#query')) return 'nova'
    if ($('.demo')) return 'research'
    if ($('.viewport')) return location.hash.startsWith('#cert-') ? 'certificates' : 'achievements'
    if ($('#teststep')) return 'experience'
    return 'navigation'
  }
  return element.closest('section')?.id || 'navigation'
}

export function setupSound(options, save, show) {
  let mixer, hoverTimer
  let lastClick = -Infinity, lastHover = -Infinity
  const stored = options.sound
  const settings = {
    volume: Number.isFinite(stored?.volume) ? Math.max(1, Math.min(100, stored.volume)) : 55,
    hover: stored?.hover !== false,
    ambience: stored?.ambience !== false
  }

  function update() {
    const on = !!mixer
    for (const button of all('[data-action="sound"]')) {
      button.setAttribute('aria-pressed', String(on))
      button.setAttribute('aria-label', bn() ? 'সাইটের শব্দ' : 'Site sound')
      button.title = bn() ? (on ? 'শব্দ বন্ধ করুন' : 'শব্দ চালু করুন') : (on ? 'Mute site' : 'Enable sound effects and ambience')
      button.innerHTML = icon(on ? 'volume-2' : 'volume-x')
      if (button.closest('.sound-options')) button.innerHTML += on ? tr('Sound on','শব্দ চালু') : tr('Sound off','শব্দ বন্ধ')
      icons(button)
    }
    if ($('#sound-mix')) $('#sound-mix').hidden = !on
  }

  function play(part, hover = false) {
    if (!mixer || document.hidden || mixer.context.state !== 'running') return
    const now = performance.now()
    clearTimeout(hoverTimer)
    if (hover) {
      if (!settings.hover || now-lastHover < 115 || now-lastClick < 135) return
      lastHover = now
    } else {
      // A station button and the corresponding camera event share one mechanical cue.
      if (now-lastClick < 55) return
      lastClick = now
    }
    mixer.play(part, hover)
  }

  function mute() {
    clearTimeout(hoverTimer)
    mixer?.stop()
    mixer = null
    update()
  }

  async function toggle() {
    if (mixer) { mute(); return }
    let context
    try {
      const Audio = window.AudioContext || window.webkitAudioContext
      context = new Audio({latencyHint:'interactive'})
      mixer = createMixer(context)
      mixer.volume(settings.volume)
      mixer.ambience(settings.ambience)
      update()
      await context.resume()
      if (mixer?.context === context && !document.hidden) mixer.play('home')
    } catch {
      if (context && mixer?.context !== context) {
        if (context.state === 'closed') return
        context.close().catch(() => {})
      } else mute()
      show('Sound', '<p>Audio is unavailable in this browser.</p>', 'narrow')
    }
  }

  function renderSettings() {
    const container = $('.sound-options')
    if (!container) return
    container.innerHTML = `<button type="button" class="secondary" data-action="sound"></button>
      <div id="sound-mix">
        <label>${tr('Volume','ভলিউম')} <input type="range" min="1" max="100" value="${settings.volume}" id="sound-volume"><output for="sound-volume">${settings.volume}%</output></label>
        <label><input type="checkbox" id="sound-hover" ${settings.hover?'checked':''}>${tr('Hover sounds','হোভার শব্দ')}</label>
        <label><input type="checkbox" id="sound-ambience" ${settings.ambience?'checked':''}>${tr('Ambient hum','ল্যাবের গুঞ্জন')}</label>
      </div>`
    const volume = $('#sound-volume')
    volume.oninput = () => {
      settings.volume = volume.valueAsNumber
      mixer?.volume(settings.volume)
      $('output',container).value = settings.volume+'%'
    }
    container.onchange = () => {
      settings.hover = $('#sound-hover').checked
      settings.ambience = $('#sound-ambience').checked
      mixer?.ambience(settings.ambience)
      options.sound = settings
      save('nasif-options', JSON.stringify(options))
      play('navigation')
    }
    update()
  }

  // Delegate so late-mounted cards, dialogs and graph nodes use the same sound controls.
  document.addEventListener('pointerover', e => {
    if (!mixer || !settings.hover || e.pointerType === 'touch' || e.buttons) return
    const target = e.target.closest(controls)
    if (!target || target.contains(e.relatedTarget) || target.matches(':disabled,[data-action="sound"]')) return
    clearTimeout(hoverTimer)
    hoverTimer = setTimeout(() => {
      if (target.isConnected && target.matches(':hover')) play(partFor(target), true)
    }, 38)
  })
  document.addEventListener('click', e => {
    if (!mixer) return
    const target = e.target.closest(controls)
    if (!target || target.closest('.sound-options,[data-action="sound"]') || target.matches(':disabled')) return
    play(partFor(target))
  })
  window.addEventListener('station', () => play('lab'))
  window.addEventListener('portal', () => play('lab'))
  document.addEventListener('gallery-slide', () => play('certificates'))
  document.addEventListener('visibilitychange', () => {
    clearTimeout(hoverTimer)
    const context = mixer?.context
    if (!context) return
    const change = document.hidden ? context.suspend() : context.resume()
    change.catch(() => { if (mixer?.context === context) mute() })
  })
  update()
  return {toggle, renderSettings, update, play}
}
