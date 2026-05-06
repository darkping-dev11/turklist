'use client'
import { useState } from 'react'

const SECTIONS = [
  {
    id: 'introduction',
    label: 'Introduction',
    icon: '📖',
  },
  {
    id: 'acceptance',
    label: 'Acceptance of Records',
    icon: '✅',
    children: [
      { id: 'acceptance-overview',     label: 'Overview' },
      { id: 'proof-legitimacy',        label: 'Requirements for proof of legitimacy' },
      { id: 'tolerance-leniency',      label: 'Tolerance and leniency policy' },
      { id: 'cheating-penalty',        label: 'Concept of cheating and penalty system' },
    ],
  },
  {
    id: 'level-placement',
    label: 'Level Placement',
    icon: '📊',
    children: [
      { id: 'placement-overview', label: 'Overview' },
      { id: 'classic-list',       label: 'Classic list' },
      { id: 'upcoming-list',      label: 'Upcoming list' },
    ],
  },
  {
    id: 'player-profile',
    label: 'Player Profile',
    icon: '👤',
    children: [
      { id: 'profile-overview',    label: 'Overview' },
      { id: 'personalization',     label: 'Personalization — nicknames, flag, badge' },
      { id: 'level-division',      label: 'Level division' },
      { id: 'points-rankings',     label: 'Points and rankings' },
    ],
  },
  {
    id: 'content-policy',
    label: 'Content Policy',
    icon: '🛡️',
    children: [
      { id: 'content-overview', label: 'Overview' },
      { id: 'list-records',     label: 'List records' },
      { id: 'levels-thumbnails',label: 'Levels and thumbnails' },
    ],
  },
  {
    id: 'technical-support',
    label: 'Technical Support',
    icon: '🔧',
    children: [
      { id: 'support-overview', label: 'Overview' },
      { id: 'staff-roles',      label: 'Staff roles and their areas of responsibility' },
      { id: 'ethical-standards',label: 'Ethical standards of the list staff' },
    ],
  },
]

export default function GuidelinesPage() {
  const [activeSection, setActiveSection] = useState('introduction')
  const [expanded, setExpanded] = useState<string[]>(['acceptance'])

  const toggleExpand = (id: string) => {
    setExpanded(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const scrollTo = (id: string) => {
    setActiveSection(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex gap-8">

      {/* SOL SİDEBAR */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-20">
          <div className="rounded-2xl border border-zinc-800/60 overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <div className="px-4 py-3 border-b border-zinc-800/60">
              <h2 className="text-sm font-bold text-white tracking-wider uppercase">Guidelines</h2>
            </div>
            <nav className="py-2">
              {SECTIONS.map(section => (
                <div key={section.id}>
                  <button
                    onClick={() => {
                      if (section.children) toggleExpand(section.id)
                      else scrollTo(section.id)
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2 text-sm transition-colors text-left ${
                      activeSection === section.id
                        ? 'text-white bg-purple-600/15'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}>
                    <span className="flex items-center gap-2">
                      <span>{section.label}</span>
                    </span>
                    {section.children && (
                      <svg
                        className={`w-3 h-3 shrink-0 transition-transform ${expanded.includes(section.id) ? 'rotate-180' : ''}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </button>

                  {section.children && expanded.includes(section.id) && (
                    <div className="border-l border-zinc-800/60 ml-4 mb-1">
                      {section.children.map(child => (
                        <button
                          key={child.id}
                          onClick={() => scrollTo(child.id)}
                          className={`w-full text-left px-4 py-1.5 text-xs transition-colors ${
                            activeSection === child.id
                              ? 'text-purple-300'
                              : 'text-zinc-500 hover:text-zinc-300'
                          }`}>
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      {/* SAĞ İÇERİK */}
      <main className="flex-1 min-w-0 space-y-16">

        {/* INTRODUCTION */}
        <section id="introduction">
          <h1 className="text-3xl font-bold text-white uppercase mb-6"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}>
            Guidelines
          </h1>

          <InfoBox color="blue">
            The following text contains information about the <strong>guidelines</strong> that explain
            how this Demonlist works in terms of <strong>accepting records</strong>, recognizing permitted
            and prohibited software, <strong>assigning levels</strong>, creating player profiles, and
            establishing the <strong>duties and areas of responsibility</strong> of the list staff.
          </InfoBox>

          <div className="mt-4">
            <InfoBox color="yellow">
              These rules are <strong>subject to change</strong>, which will be announced in notifications
              on the website and on the list's official social media accounts. Players should stay up to
              date with any changes to avoid unexpected problems.
            </InfoBox>
          </div>

          <div className="mt-4">
            <InfoBox color="green">
              If you have any questions about the rules, please feel free to contact the list staff.{' '}
              <strong>All suggestions for amendments</strong> will be considered, and if they are{' '}
              <strong>fair</strong>, they will be accepted with the next update of the guidelines.
            </InfoBox>
          </div>
        </section>

        {/* ACCEPTANCE OF RECORDS */}
        <section id="acceptance">
          <SectionTitle>Acceptance of Records</SectionTitle>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">
            This section of the guidelines contains information about <strong className="text-zinc-200">the
            procedure for accepting records</strong> sent via the "Submit a Record" page and everything
            related to them, including <strong className="text-zinc-200">requirements for proof of
            legitimacy, tolerance and leniency policies</strong>, as well as the{' '}
            <strong className="text-zinc-200">concept of cheating and penalty system</strong>.
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed">
            As a rule, the records that are <strong className="text-zinc-200">first in queue</strong> are
            checked first, but there are exceptions, so if another player's later record was accepted
            earlier, it should not be assumed that your record was deleted or lost — it will be checked
            in order of queue.
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed mt-3">
            When a record is rejected or accepted the player receives a{' '}
            <strong className="text-zinc-200">notification on the website</strong> containing a comment
            from the staff member who checked it, with the reason for rejection or general recommendations
            for acceptance, if any. The status of all records is available{' '}
            <strong className="text-zinc-200">in the player's profile</strong>.
          </p>
        </section>

        {/* PROOF OF LEGITIMACY */}
        <section id="proof-legitimacy">
          <h2 className="text-2xl font-bold text-white mb-4"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Requirements for proof of legitimacy
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-5">
            Before submitting a record, you must familiarize yourself with the{' '}
            <strong className="text-zinc-200">list of mandatory proof of legitimacy</strong>, as well as
            the <strong className="text-zinc-200">requirements for it</strong>, to ensure that the record
            you are submitting complies with them, otherwise it will be immediately rejected, even before
            the verification stage.
          </p>

          <RequirementBox title="FOR ALL LEVELS:">
            <ol className="space-y-4 text-sm text-zinc-400">
              <li>
                <strong className="text-zinc-200">A video recording of the record attempt that:</strong>
                <ul className="mt-2 space-y-1.5 ml-4">
                  {[
                    'meets or exceeds the preferred minimum quality — at least 480p 50 FPS;',
                    'may be recorded in vertical format, but the classic horizontal recording remains the recommended option;',
                    'is posted on a public video hosting site accessible to people of all ages (YouTube, Twitch, Bilibili, RuTube, Medal, and similar sites), where access via a link is allowed;',
                    'does not violate the rules of the video hosting service itself, as well as the laws of the country in which it is based;',
                    'belongs to the account owner and is not satirical/humorous;',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-purple-400 shrink-0 mt-0.5">•</span>
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <strong className="text-zinc-200">The sound of clicks/taps that:</strong>
                <ul className="mt-2 space-y-1.5 ml-4">
                  {[
                    'is <strong class="text-zinc-200">clearly audible</strong> throughout the entire record attempt;',
                    'is recorded with a <strong class="text-zinc-200">physical microphone</strong> (using Click Sounds and similar tools is considered proof tampering and <strong class="text-zinc-200">may result in a ban</strong>);',
                    'can be partially or completely cut from the video recording of the record attempt, in which case the <strong class="text-zinc-200">player is obliged</strong> to upload the original recording at least with access via a link and attach it in the notes field.',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-purple-400 shrink-0 mt-0.5">•</span>
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <strong className="text-zinc-200">If the completion was performed after July 5th, 2024, and any mod menu is used</strong>,
                be it Mega Hack, QOLMod, GDH, or another, then:
                <ul className="mt-2 space-y-1.5 ml-4">
                  {[
                    'display the cheat indicator (<strong class="text-zinc-200">Indicate No Cheats</strong>) in the corner of the screen throughout the entire record attempt;',
                    '<strong class="text-zinc-200">OR</strong>',
                    'display the cheat indicator on the victory screen (in this case, <strong class="text-zinc-200">it becomes mandatory to reach it during the completion</strong>);',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-purple-400 shrink-0 mt-0.5">•</span>
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ul>
                <div className="mt-2 px-3 py-2 rounded-lg border border-yellow-600/30 text-yellow-400/80 text-xs"
                  style={{ background: 'rgba(234,179,8,0.06)' }}>
                  IN ADDITION, FOR LEVELS FROM THE TOP-300:
                </div>
              </li>
              <li>
                <strong className="text-zinc-200">The unedited raw footage file, which:</strong>
                <ul className="mt-2 space-y-1.5 ml-4">
                  {[
                    'contains two (or more) audio tracks — one with clicks/taps; another with system sounds; the order does not matter;',
                    'uploaded to a <strong class="text-zinc-200">cloud storage</strong> (Google/Yandex Drive, MediaFire, but <strong class="text-zinc-200">not</strong> YouTube or any other public video hosting!), with access open to anyone who has the link;',
                    'preferably lasts <strong class="text-zinc-200">3-7 minutes longer than the level</strong>;',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-purple-400 shrink-0 mt-0.5">•</span>
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ul>
              </li>
            </ol>
          </RequirementBox>
        </section>

        {/* TOLERANCE & LENIENCY */}
        <section id="tolerance-leniency">
          <h2 className="text-2xl font-bold text-white mb-4"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Tolerance and leniency policy
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-3">
            There are many different ways to record a record, third-party software for the game, and even
            some in-game conveniences, but{' '}
            <strong className="text-zinc-200">not all of them are recognized as acceptable</strong> for
            inclusion in the record list.
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed mb-5">
            <strong className="text-zinc-200">The following list</strong> provides a clear distinction
            between what is permitted and what is prohibited, and in order to avoid unexpected problems,
            players are strongly advised to read it carefully.
          </p>

          <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Section I. Acceptable recording options
          </h3>
          <ol className="space-y-4 text-sm text-zinc-400 mb-8">
            <li>
              <strong className="text-zinc-200">Classic screen recording using software</strong> (OBS,
              Bandicam, NVIDIA ShadowPlay, Radeon ReLive, and similar) is the{' '}
              <strong className="text-zinc-200">recommended option</strong> and is accepted for any level
              in the list.
            </li>
            <li>
              <strong className="text-zinc-200">Liveplay</strong> (recording the screen on a third-party
              camera) is a suitable option if the player has a{' '}
              <strong className="text-zinc-200">low-performance device</strong>. The recording level
              according to option 1{' '}
              <strong className="text-zinc-200">does not exceed 120 FPS</strong>.
            </li>
            <li>
              <strong className="text-zinc-200">A stream recording</strong> may be accepted as a video
              recording of a record attempt, but{' '}
              <strong className="text-zinc-200">not as the unedited raw footage file</strong>.
            </li>
          </ol>

          <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Section II. Third-party interference in the gameplay
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed mb-3">
            This section is a detailed description of allowed and prohibited options of third-party
            interference in the gameplay.
          </p>
          <ol className="space-y-3 text-sm text-zinc-400">
            <li>
              <strong className="text-zinc-200">Any software that distorts the essence of the gameplay
              is prohibited.</strong> These include:
              <ul className="mt-2 space-y-1.5 ml-4">
                {[
                  'GDBit in any form and any other reproduction of pre-recorded macros;',
                  'Noclip, No Spikes, Hitbox Multiplier, and any similar utility that changes the way of character\'s interaction with hitboxes;',
                  'Speedhack, Game Guardian, Frame Stepper, and similar (which is equivalent to severe slowdown with Lock Delta or abuse of the Smooth Fix function);',
                  'Instant Complete, Jump Hack, and any other utility that affects game physics or physical constants.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-400 shrink-0 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          </ol>
        </section>

        {/* LEVEL PLACEMENT */}
        <section id="level-placement">
          <SectionTitle>Level Placement</SectionTitle>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">
            This section contains information about how levels are placed on the list, including the{' '}
            <strong className="text-zinc-200">criteria for inclusion</strong>, the{' '}
            <strong className="text-zinc-200">classic list</strong>, and the{' '}
            <strong className="text-zinc-200">upcoming list</strong>.
          </p>
        </section>

        <section id="placement-overview">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Overview</h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Levels are placed on the list based on their difficulty and community consensus. Staff members
            review level placement requests and make decisions based on established criteria.
          </p>
        </section>

        <section id="classic-list">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Classic List</h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            The classic list contains all ranked Nine Circles demons, ordered by difficulty from hardest
            to easiest. Each level has a specific point value based on its position.
          </p>
        </section>

        <section id="upcoming-list">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Upcoming List</h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            The upcoming list contains levels that are expected to be added to the main list soon. These
            levels have been verified but are pending final placement decisions.
          </p>
        </section>

        {/* PLAYER PROFILE */}
        <section id="player-profile">
          <SectionTitle>Player Profile</SectionTitle>
          <p className="text-zinc-400 text-sm leading-relaxed">
            This section explains how player profiles work, including personalization options, level
            division, and the points and rankings system.
          </p>
        </section>

        <section id="personalization">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Personalization — nicknames, flag, badge
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Players can personalize their profiles with a display name, country flag, and achievement
            badges. Display names must follow community guidelines and cannot impersonate other players
            or staff members.
          </p>
        </section>

        <section id="points-rankings">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Points and rankings
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-3">
            Points are awarded based on the position of the demon on the list. Higher-ranked demons
            award more points. The formula is:
          </p>
          <div className="rounded-xl border border-zinc-800/60 p-4 font-mono text-sm text-purple-300"
            style={{ background: 'rgba(124,58,237,0.06)' }}>
            points = max(0, 100 - (position - 1) × 0.5)
          </div>
        </section>

        {/* CONTENT POLICY */}
        <section id="content-policy">
          <SectionTitle>Content Policy</SectionTitle>
          <p className="text-zinc-400 text-sm leading-relaxed">
            This section covers the rules around submitted content including records, level thumbnails,
            and other media associated with the list.
          </p>
        </section>

        {/* TECHNICAL SUPPORT */}
        <section id="technical-support">
          <SectionTitle>Technical Support</SectionTitle>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">
            This section explains the structure of the list staff and their responsibilities.
          </p>
        </section>

        <section id="staff-roles">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Staff roles and their areas of responsibility
          </h2>
          <div className="space-y-3">
            {[
              {
                role: 'List Leader',
                color: 'text-yellow-400',
                border: 'border-yellow-800/40',
                bg: 'rgba(234,179,8,0.05)',
                duties: [
                  'Full control over the list and all staff members.',
                  'Final decision on disputed cases.',
                  'Managing List Moderators and List Helpers.',
                  'Adding, removing, and repositioning levels.',
                ],
              },
              {
                role: 'List Moderator',
                color: 'text-blue-400',
                border: 'border-blue-800/40',
                bg: 'rgba(37,99,235,0.05)',
                duties: [
                  'Reviewing and approving/rejecting submitted records.',
                  'Adding and repositioning levels.',
                  'Managing player profiles (flags, bans).',
                  'Managing List Helpers.',
                ],
              },
              {
                role: 'List Helper',
                color: 'text-emerald-400',
                border: 'border-emerald-800/40',
                bg: 'rgba(16,185,129,0.05)',
                duties: [
                  'Reviewing and approving/rejecting submitted records.',
                  'Assisting moderators with list management.',
                ],
              },
            ].map(({ role, color, border, bg, duties }) => (
              <div key={role} className={`rounded-xl border ${border} p-4`} style={{ background: bg }}>
                <h3 className={`font-bold text-sm mb-2 ${color}`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  {role}
                </h3>
                <ul className="space-y-1">
                  {duties.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                      <span className={`shrink-0 mt-0.5 ${color}`}>•</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}

// ── Yardımcı componentler ──────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-3xl font-bold text-white uppercase mb-6"
      style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}>
      {children}
    </h1>
  )
}

function InfoBox({ color, children }: { color: 'blue' | 'yellow' | 'green'; children: React.ReactNode }) {
  const styles = {
    blue:   { bg: 'rgba(37,99,235,0.08)',   border: 'border-blue-800/40',   icon: '🔵' },
    yellow: { bg: 'rgba(234,179,8,0.08)',   border: 'border-yellow-800/40', icon: '⚠️' },
    green:  { bg: 'rgba(16,185,129,0.08)',  border: 'border-emerald-800/40',icon: '💬' },
  }
  const s = styles[color]
  return (
    <div className={`flex items-start gap-3 rounded-xl border ${s.border} px-4 py-3`}
      style={{ background: s.bg }}>
      <span className="text-sm shrink-0 mt-0.5">{s.icon}</span>
      <p className="text-sm text-zinc-300 leading-relaxed">{children}</p>
    </div>
  )
}

function RequirementBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-zinc-800/40 overflow-hidden">
      <div className="px-4 py-2 border-b border-zinc-800/40"
        style={{ background: 'rgba(124,58,237,0.08)' }}>
        <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">{title}</span>
      </div>
      <div className="p-5" style={{ background: 'rgba(255,255,255,0.01)' }}>
        {children}
      </div>
    </div>
  )
}