import { REHEARSAL_GUIDES } from './rehearsal-guides';

export interface WorkshopGuide {
  slug: string;
  /** Date of the most recent editorial revision, if later than publication. */
  lastmod?: string;
  title: string;
  description: string;
  keywords: string[];
  section: 'Pedalboards' | 'Guitar setup' | 'Rehearsal';
  question: string;
  kit: string;
  steps: { title: string; instruction: string; observation: string }[];
  handoff: string;
  sources: { label: string; href: string }[];
  related: string[];
  nextSteps?: { label: string; href: string; reason: string }[];
}

export const WORKSHOP_GUIDES: WorkshopGuide[] = [
  {
    slug: 'silent-pedalboard',
    lastmod: '2026-12-13',
    keywords: ['silent pedalboard', 'pedalboard has no sound', 'guitar signal chain troubleshooting'],
    title: 'Why your guitar pedalboard has no sound',
    description: 'Test your guitar and amp first, then reconnect the pedals one at a time to find the cable, power supply or pedal that cuts the signal.',
    section: 'Pedalboards',
    question: 'Why is there no sound through my pedalboard?',
    kit: 'Your guitar and amp, two instrument leads, a spare patch cable and the power supply specified for each pedal.',
    steps: [
      {
        title: 'Get one note through the amp',
        instruction: 'Turn the amp volume down before moving plugs. Leave the speaker connected as usual. Remove the board from the audio path and plug the guitar straight into the normal instrument input. Select a clean channel, turn up the guitar and bring the amp up gently. Try each long lead this way.',
        observation: 'Set aside any lead that fails this test. If neither works, try a known-working guitar or amp before rebuilding the board. A working direct connection gives you a reference you can return to.',
      },
      {
        title: 'Trace the two ends of the board',
        instruction: 'Follow the lead from the guitar to the first pedal’s instrument input. Follow the final pedal’s mono output to the amp. Check the labels, especially on a tuner with two outputs. Disengage tuner mute and put any volume pedal in the toe-down position.',
        observation: 'If sound returns, repeat the switch or treadle movement to confirm the cause. A lit LED shows a pedal has power but tells you little about where the guitar signal went.',
      },
      {
        title: 'Build back from a working connection',
        instruction: 'Start with one pedal between the two tested leads. Play the same note with the effect off and on. Add the next patch cable and pedal, then repeat. Turn down the amp each time you move a plug.',
        observation: 'When sound first disappears, substitute your spare patch. If that restores sound, keep the failing cable out of the chain. If the fault stays, test the newly added pedal on its own.',
      },
      {
        title: 'Check how the suspect pedal powers up',
        instruction: 'Read its jack and supply labels. Match the specified AC or DC type, voltage, polarity and current requirement. On many battery-powered pedals a mono plug in a designated audio jack completes the power circuit. The manual identifies which jack.',
        observation: 'If a pedal works with a supported fresh battery or its correct individual supply, recheck the board’s power connection. If bypass works but engaging the effect mutes it, check its output level and test again.',
      },
    ],
    handoff: 'If a single pedal still goes silent on two tested leads with the specified supply, give the technician its model, the power source and the result in each switch position. That is enough to reproduce the fault without dismantling your board.',
    sources: [
      { label: 'BOSS compact pedal connections and battery test', href: 'https://support.roland.com/hc/en-us/articles/19336679160731-BOSS-Compact-Stompbox-Pedals-Changing-the-battery-and-testing' },
    ],
    related: ['pedal-volume-drop', 'four-cable-method'],
  },
  {
    slug: 'pedal-volume-drop',
    lastmod: '2026-12-13',
    keywords: ['guitar pedal volume drop', 'pedal gain staging', 'effect level vs bypass'],
    title: 'Why your guitar volume drops when you turn on a pedal',
    description: 'Compare bypass and effect levels with the same guitar part. Test the pedal alone and with other guitar effects to find the volume drop.',
    section: 'Pedalboards',
    question: 'Why does this pedal cut my volume?',
    kit: 'A clean amp channel, two working instrument cables and the usual pedal supply. A looper ahead of the pedal makes comparisons easier.',
    steps: [
      {
        title: 'Keep the guitar part the same',
        instruction: 'Photograph the settings. Use a clean amp at modest volume and play the same short chord figure while alternating bypass and effect. Keep the guitar volume, pickup selection and picking strength steady. If you have a looper, play one recorded pass into the pedal.',
        observation: 'Listen to the first pick attack and then the ringing chord. A compressor or drive can soften the initial peak while the held note stays just as audible. Check which part actually disappears.',
      },
      {
        title: 'Match the output at your chosen sound',
        instruction: 'On a drive pedal, choose the amount of distortion you want. Adjust the control marked level, output or volume in small steps and compare each setting with bypass. On a multi-effect, check both the effect block level and the saved patch volume.',
        observation: 'Mark the setting where the two sounds seem equally loud. The position varies by pedal. If the effect sits well alone but disappears with the band, compare a setting with more midrange at the same listening level.',
      },
      {
        title: 'Repeat with the pedal alone',
        instruction: 'Use two cables tested straight into the amp. Wire just the suspect pedal between them, with its specified power source. Try the bypass and effect again, then restore the next pedal downstream and compare once more.',
        observation: 'A level drop that follows the isolated pedal narrows the check to its controls, supply or hardware. If it only appears in the stack, turn down the gain on the next stage and repeat. A saturated stage can turn extra input into more distortion with little extra volume.',
      },
    ],
    handoff: 'If the pedal alone stays markedly quieter at every usable output setting, save a short recording that switches between bypass and effect. Include the supply, knob positions and whether bypass matches the direct guitar.',
    sources: [
      { label: 'BOSS DS-1 controls and operating specifications', href: 'https://www.boss.info/us/products/ds-1/' },
      { label: 'BOSS compact pedal battery and audio test', href: 'https://support.roland.com/hc/en-us/articles/19336679160731-BOSS-Compact-Stompbox-Pedals-Changing-the-battery-and-testing' },
    ],
    related: ['match-rhythm-and-lead-levels', 'silent-pedalboard', 'noisy-pedalboard'],
  },
  {
    slug: 'noisy-pedalboard',
    lastmod: '2026-12-13',
    keywords: ['pedalboard hum', 'pedalboard power supply noise', 'guitar signal chain noise'],
    title: 'How to trace hum, hiss or whine on a guitar pedalboard',
    description: 'Compare the guitar and amp on their own, then isolate a noisy pedal, a shared power connection or interference in the room.',
    section: 'Pedalboards',
    question: 'Where is the hum or whine coming from?',
    kit: 'A working guitar lead, one spare patch cable and, if available, an approved individual supply or a battery supported by the pedal.',
    steps: [
      {
        title: 'Listen to the guitar and amp alone',
        instruction: 'At your usual listening position, connect straight to the clean amp input. Listen with the guitar volume up and then down. Turn the guitar slowly away from screens, lamps and power bricks with the volume back up.',
        observation: 'If noise varies with orientation and disappears when the guitar volume goes down, the pickups may be hearing the room. If the same noise is present with the board completely removed, keep that sound as your baseline.',
      },
      {
        title: 'Find the first noisy change',
        instruction: 'With the amp turned down between cable changes, add one pedal and patch at a time. Listen with each effect bypassed and then engaged. Hold guitar and amp settings steady, and match the effected volume to bypass where possible.',
        observation: 'Some hiss rises with gain. A large jump in the bypassed chain points you toward the newest cable, pedal or power connection. Swap the patch first. The pitch of a noise alone cannot identify its cause.',
      },
      {
        title: 'Separate the audio and power tests',
        instruction: 'Keep the audio connections fixed. Power the suspect pedal from an appropriate isolated output or its manufacturer-approved supply. If it supports a battery, disconnect the external DC lead and compare with a fresh battery. Observe the pedal’s voltage, polarity and current requirements.',
        observation: 'If whine disappears when only the power connection changes, check which pedals share the original output. If it persists, try that pedal alone on the tested cables and move its audio lead away from the supply brick.',
      },
    ],
    handoff: 'Bring the smallest combination that reliably produces the noise, plus a photo of the power connections. If touching the guitar or microphone causes a shock or tingle, stop using the rig and have the equipment and outlet checked. Leave protective mains earth connections intact.',
    sources: [
      { label: 'Voodoo Lab ISO-5 manual on power isolation', href: 'https://voodoolab.com/wp-content/uploads/2022/08/pedal_power_iso-5_manual.pdf' },
      { label: 'BOSS compact pedal battery and audio test', href: 'https://support.roland.com/hc/en-us/articles/19336679160731-BOSS-Compact-Stompbox-Pedals-Changing-the-battery-and-testing' },
    ],
    related: ['silent-pedalboard', 'pedal-volume-drop'],
  },
  {
    slug: 'four-cable-method',
    keywords: ['four cable method', 'guitar effects loop', 'multi-effects routing'],
    title: 'Four cable method for guitar: wire and test an effects loop',
    description: 'Connect a multi-effects unit to an amp’s input and effects loop, then verify that the amp preamp sits between your effects.',
    section: 'Pedalboards',
    question: 'Where do the four cables go on my processor and amp?',
    kit: 'Four tested instrument cables, a processor with an assignable send/return block and an amp with an effects loop. Have both manuals nearby.',
    steps: [
      {
        title: 'Identify both loops before connecting',
        instruction: 'Find the processor input, send, return and mono output. Find the amp instrument input and its FX send and FX return. Keep the amp’s normal speaker or required load attached. Speaker outputs carry power and must never feed a processor or an effects return.',
        observation: 'If either unit lacks the required send/return connections, this routing is unavailable. If the amp offers a parallel loop, consult its manual for a series or fully wet setting for this test.',
      },
      {
        title: 'Connect the front of the amp',
        instruction: 'Power down the amp and lower the processor output. Cable 1 runs from guitar output to processor INPUT. Cable 2 runs from processor SEND to the amp’s front instrument INPUT.',
        observation: 'Trace those two runs with your hand. They carry the guitar through any effects placed before the processor’s send/return block and into the amp’s own preamp.',
      },
      {
        title: 'Return the preamp signal to the processor',
        instruction: 'Cable 3 runs from amp FX SEND to processor RETURN. Cable 4 runs from processor OUTPUT L/MONO to amp FX RETURN. Follow the manuals for compatible loop levels, and set the processor output low before bringing the system back up.',
        observation: 'Cable 3 carries the amp’s preamp sound into the processor. Cable 4 delivers the processed sound to the amp’s power section. The amp’s FX return can be loud even when its front-panel gain is low.',
      },
      {
        title: 'Prove the preamp is in the path',
        instruction: 'Enable the amp loop if it is switchable. Choose a plain processor patch with an enabled serial send/return block and its amp and cab models off. Start quietly. Change the amp’s preamp gain, then put drive before the loop block and delay after it.',
        observation: 'A gain change should affect the played note. If the amp gain barely changes the sound, inspect the patch for a bypassed loop block or a parallel dry path. If the patch is silent, check the two send-to-input and send-to-return runs against their labels, then test the four cables individually.',
      },
    ],
    handoff: 'If the direct guitar-to-amp path works but this routing still fails, send support both model numbers, photos showing the jack labels at each end of the cables, and a screenshot of the patch with its send/return block visible.',
    sources: [
      { label: 'BOSS GX-100 four-cable wiring diagram and connection list', href: 'https://support.roland.com/hc/en-us/articles/6345128863515-GX-100-Four-Cable-Method-Connections' },
      { label: 'GX-100 manual on the send/return and mono output', href: 'https://static.roland.com/manuals/gx-100_reference_v200/en-US/6867175594733835.html' },
    ],
    related: ['silent-pedalboard', 'noisy-pedalboard'],
  },
  {
    slug: 'fretted-notes-sharp',
    lastmod: '2026-12-13',
    keywords: ['guitar setup intonation', 'guitar intonation', '12th fret sharp'],
    title: 'Guitar intonation check: why fretted notes sound sharp',
    description: 'Use a tuner to compare the open string, 12th-fret harmonic and fretted octave, then check whether the error is confined to the first few frets.',
    section: 'Guitar setup',
    question: 'Why do fretted notes sound sharp after tuning?',
    kit: 'A chromatic tuner that shows cents, your usual pick and a note of your tuning and string gauge. Remove any capo.',
    steps: [
      {
        title: 'Get a steady reading on one string',
        instruction: 'Hold the guitar in playing position. Tune the open string with your normal picking attack and read the pitch once the initial attack settles. Repeat with the other strings muted. Use the same tuner calibration for every reading.',
        observation: 'If the open pitch drifts each time you play, settle the tuning first. For old, kinked or heavily worn strings, fit your usual gauge and let the tuning stabilize before judging the setup.',
      },
      {
        title: 'Compare two versions of the octave',
        instruction: 'Lightly touch the string directly over the 12th fret wire, pluck it and lift your finger to let the harmonic ring. Note the cents reading. Now fret the same string just behind the 12th fret with enough pressure for a clear note and record that reading. Repeat three times.',
        observation: 'If the harmonic reads zero and the fretted note repeatedly reads +12 cents, the fretted octave is 12 cents sharp. If the difference disappears when you ease your grip or stop pulling the string sideways, use that lighter touch for the remaining tests.',
      },
      {
        title: 'Check where the error starts',
        instruction: 'Retune the open string and check individual notes at frets 1, 3 and 12 with the same light grip. Log each string separately. If the issue happens only with a capo, repeat with its pressure reduced to the minimum that sounds clean.',
        observation: 'A consistent sharp octave on a stable fresh string points toward a setup and intonation check. If the octave agrees but the first few frets are sharp, a technician can check nut slot height and action. A bridge adjustment based on the octave alone would miss that pattern.',
      },
    ],
    handoff: 'Bring the readings, your tuning and string gauge, plus the date of any recent changes. A technician can check relief and action before finalizing saddle compensation, especially on a fixed acoustic saddle or a bridge already at its limit.',
    sources: [
      { label: 'Fender on comparing the fretted octave and harmonic', href: 'https://www.fender.com/articles/maintenance/intonation-101' },
      { label: 'Taylor acoustic setup workshop with John LeVan', href: 'https://blog.taylorguitars.com/acoustic-guitar-setup-workshop-with-john-levan' },
    ],
    nextSteps: [
      { label: 'Compare readings with Intonation Coach in Suede Guitar Tuner & Studio', href: 'https://fretpulse.suedeai.ai', reason: 'Open Intonation Coach and repeat the open-string and fretted-octave comparison. Bring your per-string results to a guitar setup service if the sharpness repeats with stable tuning.' },
    ],
    related: ['fret-buzz-by-location', 'pedal-volume-drop'],
  },
  {
    slug: 'fret-buzz-by-location',
    lastmod: '2026-12-13',
    keywords: ['guitar action', 'fret buzz', 'guitar string height'],
    title: 'Check guitar action and map fret buzz by string',
    description: 'Measure guitar action and map fret buzz by string, fret and picking strength. Bring the measurements to a setup or repair appointment.',
    section: 'Guitar setup',
    question: 'Why does my guitar buzz only on certain frets?',
    kit: 'A tuner, your normal pick, a string-action gauge or a ruler graduated from its edge, and paper for a fret map. Use a clean amp if the guitar is electric.',
    steps: [
      {
        title: 'Make the noise repeatable',
        instruction: 'Tune to your usual pitch and play the problem note with the guitar in playing position. Place your finger close behind the fret, clear of the wire. Pick lightly, then with your normal attack. On an electric, compare the unplugged sound with a clean amp.',
        observation: 'Record whether the note rings, rattles briefly or dies early. A rattle that occurs only on a much harder attack and stays out of the amplified sound is a different service request from a normal note cutting off.',
      },
      {
        title: 'Separate an open-string buzz from a fretted buzz',
        instruction: 'Play the open string, then frets 1, 2 and 3 with the same attack. Compare one neighboring string. If a single old string is affected, repeat with a fresh string of the same gauge once its tuning settles.',
        observation: 'A buzz that disappears at fret 1 makes the open-string contact at the nut worth checking. If the same rattle occurs across several different notes, listen for loose external hardware or another string ringing along before blaming a specific fret.',
      },
      {
        title: 'Map the edges of the buzzing area',
        instruction: 'Move up the affected string one fret at a time. Write down the last clean note below the buzz and the first clean note above it. Repeat over that range on adjacent strings. Mark any spot where a bent note dies even though the unbent note rings.',
        observation: 'One repeatable dead spot gives a repairer a small region to inspect for uneven or worn frets. A broad band across several strings calls for measuring relief and action together. A note’s location alone is insufficient to choose a truss-rod adjustment.',
      },
      {
        title: 'Measure the action before changing the bridge',
        instruction: 'Guitar action is the gap from the top of a fret to the underside of a string. With the guitar tuned and held in playing position, leave the strings open. Rest a string-action gauge on the 12th fret and read the gap under the low and high E strings. Record the fret and units with both readings. If your maker specifies another fret or a capo, take a separate reading using that method.',
        observation: 'Compare with an earlier buzz-free measurement taken the same way. A lower reading and a broad patch of buzz after a gauge or tuning change give a technician a reason to check action and relief together. One dead note among clean neighbors calls for inspection of those frets before raising the entire bridge.',
      },
    ],
    handoff: 'Take the fret map and a short recording at your usual playing strength to the shop if notes choke, the buzz reaches the amp or it persists across new strings. Include any recent string-gauge, tuning or humidity change so the repairer can reproduce the conditions.',
    sources: [
      { label: 'Fender on nut, fret and setup causes of buzz', href: 'https://www.fender.com/articles/maintenance/buzz-off-how-to-deal-with-fret-buzz' },
      { label: 'Taylor on isolating string buzz', href: 'https://www.taylorguitars.com/support/repair/fixing-string-buzz' },
    ],
    nextSteps: [
      { label: 'Log a setup baseline in Suede Guitar Tuner & Studio', href: 'https://fretpulse.suedeai.ai', reason: 'Choose Setup Baseline to record the action and relief you measured. Keep the same measurement method so the next reading is comparable.' },
    ],
    related: ['fretted-notes-sharp', 'noisy-pedalboard'],
  },
  ...REHEARSAL_GUIDES,
];
