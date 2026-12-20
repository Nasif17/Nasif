// Run the closing and opening halves on their own pages. Only the destination
// and expiry cross the navigation boundary. Normal links work without animation.
(() => {
  const link = document.querySelector('.lab-switch, .portfolio-switch')
  if (!link || !Element.prototype.animate || !window.HTMLDialogElement) return

  const toLab = link.matches('.lab-switch')
  const system = matchMedia('(prefers-reduced-motion: reduce)')
  const ticket = 'nasif-switch'
  let busy = false

  const reduced = () => system.matches || document.documentElement.classList.contains('motion-off')
  function arrived() {
    try {
      const data = JSON.parse(sessionStorage.getItem(ticket))
      sessionStorage.removeItem(ticket)
      return data?.path === location.pathname && data.expires > Date.now()
    } catch { return false }
  }

  function mechanism(enterLab) {
    const dialog = document.createElement('dialog')
    dialog.className = 'transfer'
    dialog.setAttribute('aria-label', enterLab ? 'Entering the Intelligence Lab' : 'Returning to the portfolio')
    const wings = ['', 'right', 'lower', 'lower right'].map(side =>
      `<div class="wing ${side}"><div class="armor"><i class="vent"></i><i class="guide"></i></div></div>`
    ).join('')
    dialog.innerHTML = `<div aria-hidden="true">
      <div class="cavity"></div>
      <div class="ram"></div><div class="ram right"></div>
      ${wings}
      <div class="housing">
        <div class="hub"></div><div class="gear"></div><div class="gauge"></div>
        ${helmet()}
      </div>
      <div class="destination">${enterLab ? 'The Intelligence Lab' : 'Nasif Rafidi'}</div>
    </div><button type="button" class="bypass">Skip animation</button>`
    return dialog
  }

  function shift(opening) {
    busy = true
    const dialog = mechanism(opening ? !toLab : toLab)
    const tracks = []
    const length = 1820
    const speed = opening ? 1.52 : 1
    document.body.append(dialog)
    dialog.showModal()
    const ease = 'cubic-bezier(.46,0,.15,1)'
    const lock = 'cubic-bezier(.45,0,.18,1.07)'

    // Reverse the same timeline so the joints match across the page change.
    function play(selector, start, duration, frames, easing = ease) {
      const delay = opening ? length - start - duration : start
      for (const part of document.querySelectorAll(selector)) {
        tracks.push(part.animate(frames, {
          easing, duration: duration / speed, delay: Math.max(0,delay) / speed,
          direction: opening ? 'reverse' : 'normal', fill: 'both'
        }))
      }
    }
    function dock(part, start, duration, transform) {
      play('.transfer ' + part, start, duration, [
        {transform, opacity:0}, {opacity:1, offset:.24}, {transform:'none', opacity:1}
      ], lock)
    }

    // The real interface folds away before the four metal leaves interlock.
    play('body > header', 0, 420, {transform:['none','translateY(-115%)']})
    play('#home .hero-copy', 0, 670, {transform:['none','perspective(1100px) translateX(-44%) rotateY(68deg) scale(.72)']})
    play('#home .hero-display, #stage', 0, 690, {transform:['none','perspective(1100px) translateX(40%) rotateY(-72deg) scale(.62)']})
    play('.transfer .cavity', 80, 560, {opacity:[0,1]})
    play('.transfer .ram', 80, 580, {transform:['translateX(-106%)','none']}, lock)
    play('.transfer .wing:not(.lower) .armor', 170, 580, {transform:['perspective(900px) translateY(-108%) rotateX(65deg)','none']}, lock)
    play('.transfer .lower .armor', 245, 560, {transform:['perspective(900px) translateY(-108%) rotateX(65deg)','none']}, lock)
    play('.transfer .guide', 625, 505, {scale:['0 1','1 1']})
    dock('.hub', 390, 590, 'scale(.16) rotate(-95deg)')
    dock('.gear', 485, 810, 'scale(.67) rotate(160deg)')
    dock('.gauge', 605, 825, 'scale(1.35) rotate(-105deg)')
    dock('.chassis', 610, 465, 'scale(.18) rotate(-50deg)')
    dock('.ear-l', 690, 495, 'translateX(-50vw) rotate(-82deg)')
    dock('.ear-r', 690, 495, 'translateX(50vw) rotate(82deg)')
    dock('.jaw', 785, 450, 'perspective(600px) translateY(54vh) rotateX(-88deg)')
    dock('.visor', 860, 445, 'perspective(520px) rotateX(102deg) scale(.45)')
    dock('.crown', 920, 400, 'perspective(600px) translateY(-56vh) rotateX(88deg)')
    play('.transfer .optics', 1230, 290, {opacity:[0,1,.55,1],scale:['.2','1.13','1']})
    play('.transfer .housing', 1290, 280, {transform:['scale(1)','scale(.96)','scale(1)']})
    play('.transfer .destination', 1130, 390, {opacity:[0,1],transform:['translateY(16px)','none']})

    let done = false
    // Follow the document animation timeline even if rendering the first frame is slow.
    const clock = dialog.animate([{}, {}], length / speed)
    clock.onfinish = () => finish(false)
    const timer = setTimeout(() => finish(false), 4000)
    function clean() {
      clearTimeout(timer)
      clock.cancel()
      system.removeEventListener('change', skip)
      window.removeEventListener('pagehide', clean)
      for (const track of tracks) track.cancel()
      dialog.close()
      dialog.remove()
      busy = false
    }
    function finish(skipped) {
      if (done) return
      done = true
      if (opening) return clean()
      if (!skipped) {
        try {
          sessionStorage.setItem(ticket, JSON.stringify({path:link.pathname,expires:Date.now()+12000}))
        } catch { /* Storage is optional. */ }
      }
      // Keep the locked frame on screen until navigation actually commits.
      location.assign(link.href)
      setTimeout(() => { if (dialog.isConnected) clean() }, 8000)
    }
    function skip(event) {
      event.preventDefault()
      finish(true)
    }
    dialog.querySelector('.bypass').onclick = skip
    dialog.oncancel = skip
    system.addEventListener('change', skip)
    window.addEventListener('pagehide', clean, {once:true})
  }

  if (arrived() && !reduced()) shift(true)
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || reduced()) return
    event.preventDefault()
    if (busy) return
    if (!navigator.connection?.saveData) {
      const next = document.createElement('link')
      next.rel = 'prefetch'
      next.href = link.href
      document.head.append(next)
    }
    shift(false)
  })

  // Separate helmet, bearings, visor and jaw so each can travel on its own axis.
  function helmet() {
    const bearing = `
      <rect x="19" y="152" width="64" height="99" rx="26" fill="url(#nr-steel)" stroke="#050c14" stroke-width="4"/>
      <rect x="27" y="142" width="45" height="117" rx="22" fill="#0b1821" stroke="#4b687a" stroke-width="4"/>
      <rect x="33" y="144" width="40" height="111" rx="19" fill="url(#nr-white)"/>
      <rect x="43" y="142" width="39" height="118" rx="18" fill="url(#nr-steel)" stroke="#050b12" stroke-width="4"/>
      <path d="M57 148q-13 53 0 102" fill="none" stroke="var(--signal)" stroke-width="4"/>
      <path d="M45 163l-5 1m5 73-5-2" stroke="#132836" stroke-width="4"/>`
    const lens = `
      <circle r="40" fill="#030912" stroke="#233748" stroke-width="5"/>
      <circle r="35" fill="url(#nr-steel)" stroke="#011826" stroke-width="3"/>
      <circle r="29" fill="#040e1e"/>
      <g class="optics">
        <circle r="33" fill="none" stroke="#62faff" stroke-dasharray="1.8 3.4" stroke-width="3"/>
        <circle r="26" fill="url(#nr-iris)" stroke="#8fffff" stroke-width="3"/>
        <circle r="17" fill="#03172b" stroke="#42ecff" stroke-width="2"/>
        <circle r="11" fill="#d6ffff" stroke="#17daff" stroke-width="5"/>
        <ellipse rx="7" ry="4" cx="-9" cy="-12" fill="white" opacity=".85"/>
      </g>`
    return `<svg class="face" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id="nr-steel" x2=".1" y2="1">
          <stop stop-color="#050d18"/><stop offset=".18" stop-color="#7797ae"/><stop offset=".28" stop-color="#2b4559"/>
          <stop offset=".47" stop-color="#112532"/><stop offset=".75" stop-color="#050b14"/>
          <stop offset=".94" stop-color="#435a70"/><stop offset="1" stop-color="#09141e"/>
        </linearGradient>
        <linearGradient id="nr-white" x2="1" y2=".1">
          <stop stop-color="#52708b"/><stop offset=".06" stop-color="#b8d5e6"/>
          <stop offset=".25" stop-color="#f8feff"/><stop offset=".52" stop-color="#dfeafa"/>
          <stop offset=".86" stop-color="#94a9c1"/><stop offset=".97" stop-color="#52697e"/><stop offset="1" stop-color="#bceffe"/>
        </linearGradient>
        <radialGradient id="nr-crown" cx=".38" cy=".19" r=".76">
          <stop stop-color="white"/><stop offset=".49" stop-color="#ebf5ff"/>
          <stop offset=".8" stop-color="#b0becc"/><stop offset="1" stop-color="#647c95"/>
        </radialGradient>
        <radialGradient id="nr-glass" cx=".47" cy=".66" r=".57">
          <stop stop-color="#122e3e"/><stop offset=".69" stop-color="#06101c"/>
          <stop offset=".9" stop-color="#010611"/><stop offset="1" stop-color="#1b334b"/>
        </radialGradient>
        <linearGradient id="nr-shine" x2=".2" y2="1">
          <stop stop-color="#a5edff" stop-opacity=".35"/><stop offset="1" stop-color="#759acf" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="nr-iris">
          <stop stop-color="#eaffff"/><stop offset=".45" stop-color="#4cfbff"/>
          <stop offset=".8" stop-color="#0495c2"/><stop offset="1" stop-color="#52ffff"/>
        </radialGradient>
      </defs>
      <g class="chassis">
        <rect x="63" y="76" width="274" height="238" rx="95" fill="url(#nr-steel)" stroke="#01060a" stroke-width="6"/>
        <path d="M126 276v35l33 27h82l33-27v-35z" fill="url(#nr-steel)" stroke="#04090e" stroke-width="4"/>
      </g>
      <g class="ear-l">${bearing}</g>
      <g class="ear-r"><g transform="translate(400 0) scale(-1 1)">${bearing}</g></g>
      <g class="jaw">
        <path d="M69 221Q77 284 132 315L159 336H241L268 315Q323 284 331 221Z" fill="url(#nr-white)" stroke="#172636" stroke-width="5"/>
        <path d="M83 252Q122 268 142 324M317 252Q278 268 258 324" fill="none" stroke="#304655" stroke-width="4"/>
        <path d="M119 268L157 328H243L281 268Z" fill="url(#nr-crown)"/>
        <path d="M144 321L164 340H236L256 321Q200 328 144 321Z" fill="#132633" stroke="#0a1720" stroke-width="2"/>
        <path d="M174 333H226" stroke="var(--signal)" stroke-width="3"/>
        <path d="M166 295l4 14m10-14 2 14m11-14v14m14-14v14m13-14-2 14m16-14-4 14" stroke="#112437" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g class="visor">
        <path d="M61 151Q73 123 200 123T339 151Q349 237 305 260Q200 282 95 260Q51 237 61 151" fill="url(#nr-glass)" stroke="#040c17" stroke-width="6"/>
        <path d="M66 156Q58 238 98 254Q200 274 302 254Q342 238 334 156" fill="none" stroke="#6792aa" stroke-width="2"/>
        <g transform="translate(134 199)">${lens}</g>
        <g transform="translate(266 199)">${lens}</g>
        <path d="M68 158Q202 109 332 154L328 187Q157 162 72 220Z" fill="url(#nr-shine)"/>
        <circle cx="200" cy="241" r="3" fill="var(--signal)"/>
      </g>
      <g class="crown">
        <path d="M61 154Q83 52 200 52T339 154Q200 133 61 154Z" fill="url(#nr-crown)" stroke="#263c50" stroke-width="4"/>
        <path d="M64 146Q85 80 150 66Q113 86 104 140Z" fill="url(#nr-white)"/>
        <path d="M336 146Q315 80 250 66Q287 86 296 140Z" fill="url(#nr-white)"/>
        <path d="M105 146Q109 99 152 66M295 146Q291 99 248 66" fill="none" stroke="#536778" stroke-width="2"/>
        <path d="M68 149Q200 128 332 149" fill="none" stroke="#e4fbff" stroke-width="2"/>
        <rect x="178" y="115" width="44" height="8" rx="4" fill="#163143"/>
        <path d="M183 119H209" stroke="var(--signal)" stroke-width="4"/>
        <text x="201" y="103" text-anchor="middle" fill="#3c5266" font-size="12" font-weight="bold" letter-spacing="4">NOVA</text>
      </g>
    </svg>`
  }
})()
