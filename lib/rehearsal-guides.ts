import type { WorkshopGuide } from './workshop-guides';

export const REHEARSAL_GUIDES: WorkshopGuide[] = [
  {
    slug: 'soundcheck-guitar-and-vocal-mic',
    keywords: ['guitar and vocal soundcheck', 'vocal mic feedback'],
    title: 'Soundcheck a vocal mic alongside an amplified guitar',
    description: 'Set the vocal level, position the guitar amp and monitor, and check a chorus from the audience side before the band starts.',
    section: 'Rehearsal',
    question: 'Why do the words disappear when the guitar comes in?',
    kit: 'The vocal mic and stand, a PA with a vocal channel, the guitar rig and someone who can listen from the audience side.',
    steps: [
      {
        title: 'Give the singer and guitarist separate listening positions',
        instruction: 'Start with PA outputs down. Place the main speakers ahead of the vocal mic, pointing toward the audience. Angle the guitar amp toward the guitarist’s ears and away from the open mic. If the singer needs a wedge monitor, check the mic’s polar pattern. A cardioid mic rejects best from its rear. A supercardioid mic has rear pickup, so use the angles in its manual.',
        observation: 'Have the guitarist play a few notes at a comfortable level. If the singer takes the brunt of the amp while the guitarist can barely hear it, turn or tilt the amp before opening the vocal channel.',
      },
      {
        title: 'Set the vocal with the guitar resting',
        instruction: 'Have the singer stand where they will perform and sing the strongest line of the chorus at their normal mic distance. Adjust input gain using the mixer’s input meter, leaving room below clipping for louder peaks. Bring the vocal into the mains gently. Add only as much monitor as the singer needs. Keep a hand on the monitor send while adjusting it.',
        observation: 'A clear input signal can still feed back through a speaker. If a steady ringing tone starts, reduce the relevant send or output immediately. Reposition the mic or speaker at the lower level before trying again.',
      },
      {
        title: 'Bring the band in on an actual line',
        instruction: 'Repeat two bars of vocal alone, then the same two bars with the rhythm guitar part. Ask the listener out front to repeat the words they heard. Ask the singer separately whether they could hear their own entry. Keep the vocal settings fixed for this pass.',
        observation: 'If the words disappear only when the guitar enters, soften the strum or lower the guitar’s level for the verse and repeat. If the words are clear out front but the singer misses their entry, check monitor placement and the singer’s mix.',
      },
      {
        title: 'Check the transition into the loudest section',
        instruction: 'Play the last two bars of the verse and the first two bars of the chorus with the planned guitar patch change. Have the listener name the first chorus word, then repeat once from exactly the same point. Mark the amp, mic stand and monitor positions when it works.',
        observation: 'The setup should pass both listening tests twice. If a ringing vocal or buried chorus recurs, write down which mix, guitar patch and stage position reproduced it.',
      },
    ],
    handoff: 'Pass the engineer the mic model, stage positions, guitar patch and the line that exposes the problem. “The chorus is clear out front, but I lose my first word in the wedge when the lead patch comes on” identifies a specific mix to check.',
    sources: [
      { label: 'Shure on microphone placement and feedback', href: 'https://www.shure.com/en-US/insights/how-to-control-feedback-in-a-sound-system' },
    ],
    nextSteps: [
      { label: 'Rehearse mic distance with Suede Sing', href: 'https://sing.suedeai.ai/learn/voice/signature/the-room/microphone-and-phrase-rehearsal', reason: 'Use the same chorus line to practice a consistent mic position before repeating the band soundcheck.' },
    ],
    related: ['match-rhythm-and-lead-levels', 'record-comparable-guitar-takes'],
  },
  {
    slug: 'match-rhythm-and-lead-levels',
    keywords: ['rhythm and lead guitar levels', 'guitar patch volume'],
    title: 'Set repeatable rhythm and lead guitar patch levels',
    description: 'Build a matched pair of patches, test the solo lift against a band and save levels you can recall at the next rehearsal.',
    section: 'Rehearsal',
    question: 'How do I make a solo audible without a sudden volume jump?',
    kit: 'Two writable patch slots or footswitch settings, your rehearsal rig, a short rhythm and lead passage, and a listener. A looper is optional.',
    steps: [
      {
        title: 'Save a rhythm reference you can return to',
        instruction: 'Choose the pickup, guitar volume and amp channel you use for the song. Photograph the amp and global output settings. Play the busiest rhythm part with the band at a comfortable rehearsal level. When the chords support the singer clearly, save the patch and make a copy in the lead slot.',
        observation: 'Switch between the two copies while playing the same chord. If they already sound different, check each patch’s assigned pedal position, output routing and saved level before changing the tone.',
      },
      {
        title: 'Separate extra sustain from extra loudness',
        instruction: 'Set the lead tone on the copy. If you have a looper, put it before the patch-changing device and use the same recorded phrase through both sounds. Otherwise repeat one short phrase. Start with the patches at similar perceived loudness. Use the saved level near the end of the lead patch for subsequent adjustments. Leave the global output fixed.',
        observation: 'If adding drive lengthens the note but its attack still disappears, listen for compression or a saturated stage downstream. Reducing the drive feeding that stage can make room for a level change. An output meter is useful for spotting peaks, while a listener can tell you which notes vanish.',
      },
      {
        title: 'Play the handoff into and out of the solo',
        instruction: 'Loop four bars with the band. Play two bars behind the singer, take a one-bar fill during the vocal rest, then return to rhythm on the next downbeat. Ask a listener to identify the start and end of the fill with eyes closed. Move the saved lead level in small steps and run the four bars again.',
        observation: 'If the fill is loud alone but its melody is hard to hear against the band, try a narrower rhythm part underneath or a little more midrange in the lead sound. Check that the delay tail leaves room for the returning lyric.',
      },
      {
        title: 'Recall the patches from another song',
        instruction: 'Save both patches using the device’s write procedure. Change to another patch, return to the pair and repeat the four bars with the strongest pick attack you use in the song. Listen for clipping or an unexpectedly loud first note after the switch.',
        observation: 'Write down the patch names and slots, guitar pickup, global output setting and which player hears the transition best. Those details let you repeat the check after moving to a different stage.',
      },
    ],
    handoff: 'Give the sound engineer the names of the two patches and the exact solo entry to listen for. When changing venues, start quietly and check the relationship in the new mix before changing the stored levels.',
    sources: [
      { label: 'BOSS GX-100 manual on memory-level controls', href: 'https://static.roland.com/manuals/gx-100_parameter_v200/en-US/9152999596064907.html' },
    ],
    nextSteps: [
      { label: 'Compare settings in Suede Social’s Tone Talk', href: 'https://suede.social/forum/tone-talk', reason: 'Read how other guitarists set their levels. Sign in to ask for feedback on your amp channel and the point in the chain where your level changes.' },
    ],
    related: ['pedal-volume-drop', 'soundcheck-guitar-and-vocal-mic'],
  },
  {
    slug: 'record-comparable-guitar-takes',
    keywords: ['record guitar takes', 'compare guitar tone'],
    title: 'Record two guitar takes a bandmate can compare',
    description: 'Keep the riff, recording position and input level fixed, then ask a bandmate one question about the change between takes.',
    section: 'Rehearsal',
    question: 'How do I record an A/B test that gives my bandmate a fair comparison?',
    kit: 'A recorder or phone on a steady surface, the guitar rig, a short repeatable part and headphones for playback. A click or a looper can keep the performances comparable.',
    steps: [
      {
        title: 'Write the question before recording',
        instruction: 'Choose one musical decision. For example, “Can you hear the low notes of this riff more clearly with less gain?” Choose two bars with a low note, a chord attack and a ringing ending. Write down the tempo, pickup and guitar volume. The change between takes will be the drive setting.',
        observation: 'If the second take also changes pickup, tempo or backing level, it may be a useful arrangement demo but it cannot tell you which change clarified the low notes.',
      },
      {
        title: 'Mark the recorder position and try the loudest note',
        instruction: 'Set the phone on a stand or fix the mic in front of the amp. Mark distance and angle so a nudge is easy to spot. Play the loudest chord in the example. Check for a clean recording with room below clipping on the input meter, if provided. Once set, leave the input gain alone.',
        observation: 'Play the trial take back. A crunchy peak on a clean setting or an obviously pumping background can come from the recording setup. Lower the input if it clips. If automatic gain cannot be disabled, judge articulation from that recorder and use an in-room listener for loudness comparisons.',
      },
      {
        title: 'Capture the same phrase twice',
        instruction: 'Play the two bars for A, leave a short pause to capture the tail, then change only the chosen setting and record B. Keep the same count-in, picking strength and ending. For a pedal-tone test, a looper feeding the pedal can send an identical performance through both settings.',
        observation: 'Compare the attack and tempo at the start of both takes. A much harder first pick or an early entrance is enough reason to redo a take. Preserve the originals if later you trim silence or balance copies for a tone comparison.',
      },
      {
        title: 'Ask for one answer at a known moment',
        instruction: 'Label the clips A and B and describe the two-bar part without revealing your preference. For a tone decision, match playback loudness by ear and swap the playback order. For a level decision, leave both recordings at their captured levels with the same fixed input gain.',
        observation: 'A reply such as “B, the low E on beat three is easier to follow” identifies a sound you can check together. If the listener changes their answer with play order, repeat once or try both versions against the rest of the arrangement.',
      },
    ],
    handoff: 'Give the bandmate the two clips, the comparison question and the bar or timestamp to check. Keep a separate note of what A and B actually were so their answer can become a repeatable rig setting.',
    sources: [
      { label: 'Audacity manual on input meters and clipping indicators', href: 'https://manual.audacityteam.org/man/meter_toolbar.html' },
    ],
    nextSteps: [
      { label: 'Record and replay A/B takes in Suede Sing', href: 'https://sing.suedeai.ai/recorder', reason: 'Use the browser recorder to capture the two passes locally and switch between them before choosing what to share.' },
      { label: 'Share a stage-rig comparison in Suede Social’s Rig Diaries', href: 'https://suede.social/forum/rig-diaries', reason: 'If the test changes what you will use at a gig, sign in to share the settings and the bar where listeners can hear the difference.' },
    ],
    related: ['match-rhythm-and-lead-levels', 'rehearse-count-ins-and-stops'],
  },
  {
    slug: 'rehearse-count-ins-and-stops',
    keywords: ['band count-in', 'vocal pickup', 'band rehearsal cues'],
    title: 'Rehearse clean count-ins and stops with a singer',
    description: 'Agree on the pickup, downbeat and release beat, then practice a two-bar passage until the singer and guitarist can cue it together.',
    section: 'Rehearsal',
    question: 'How do we enter and stop together when the vocal has a pickup?',
    kit: 'One singer, one guitarist, a metronome and the first and last two bars of the section you need to fix.',
    steps: [
      {
        title: 'Mark three different events',
        instruction: 'Choose a four-beat passage and write down the first sung syllable, the first guitar attack and the beat when the last chord should become silent. In this drill the singer enters on the “and” after beat four of the count-in. The guitar enters on beat one of the song. In bar two, play on beat three and release exactly on four.',
        observation: 'Both players should be able to point to each event on a count of “one and two and three and four and.” Saying “stop on four” can mean two things. Agree that four is the silence in this exercise.',
      },
      {
        title: 'Speak the pickup before adding the chord',
        instruction: 'Set a comfortable click, such as 72 BPM in 4/4. Let the guitarist give one full bar of quarters and a visible cue on beat four. The singer breathes beforehand, enters on the following eighth-note pickup and carries the phrase over beat one. Tap the guitar body on the downbeat for the first two runs.',
        observation: 'If the tap follows the singer too early, the guitarist is treating the pickup as beat one. Count the final “four and” aloud once, then have the breath, syllable and tap fill their separate places again.',
      },
      {
        title: 'Practice the release as its own event',
        instruction: 'Play just the last bar. Strike the final chord on beat three, let it last one quarter note, then mute it on four. The singer can sustain a syllable through the release if that is the arrangement. Listen through the silent beat and the next downbeat before resetting.',
        observation: 'If an extra strum lands on four, rehearse the muting hand alone while tapping quarters. If the timing feels right but the amp still rings, check whether open strings or a delay or reverb tail is filling the intended space.',
      },
      {
        title: 'Run the entrance and ending from one cue',
        instruction: 'Link the pickup and the two-bar ending. After two clean passes with the click, turn it off and have the same player give the count. Record one pass and listen back together. Then begin from a different spoken starting point so the cue still works after a rehearsal interruption.',
        observation: 'Listen for three audible landmarks on playback: the sung pickup, the downbeat attack and silence on beat four. If only one landmark slips, isolate that beat at a slower tempo before running the whole section again.',
      },
    ],
    handoff: 'Write a cue such as “72 BPM, one bar in, vocal on the and of four, guitar on one, last chord on three, mute on four.” Give the cue to a substitute player and see whether the group can start without another explanation.',
    sources: [
      { label: 'Soundtrap on setting the metronome count-in', href: 'https://support.soundtrap.com/hc/en-us/articles/4784964292114-How-to-Change-Metronome-Settings-in-Soundtrap' },
    ],
    nextSteps: [
      { label: 'Run the count-in with GuitarHub’s practice metronome', href: 'https://guitarhub.org/practice', reason: 'Set a steady pulse for the pickup and release drill, then try one pass using only the guitarist’s spoken count.' },
    ],
    related: ['record-comparable-guitar-takes', 'soundcheck-guitar-and-vocal-mic'],
  },
];
