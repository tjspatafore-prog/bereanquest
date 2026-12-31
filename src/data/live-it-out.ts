import type { Lesson } from "@/data/tracks/types";

/**
 * Curated "Live It Out Today" practical steps for all 84 Beginner lessons—
 * short, doable, zero-guilt actions designed for teens & new believers at home.
 */
const BEGINNER_LIVE_IT_OUT: Record<string, string> = {
  "creation-days-1-4": "Step outside for 30 seconds tonight, look up at the stars or sky, and thank God for speaking light into the dark.",
  "creation-days-5-7": "Pause for 10 quiet minutes with zero screens today—rest on purpose because even God built rest into His week.",
  "garden-of-eden-creation-of-man": "Thank God for one real person in your life who makes you feel less alone.",
  "the-fall-of-man": "Instead of hiding one mistake or bad mood today, tell God honestly about it—He already loves you.",
  "consequences-and-first-promise": "Replace one thought of 'I ruined everything' with 'God still writes good chapters out of messes.'",
  "noah-builds-the-ark": "Do one quiet, faithful thing today even if nobody else around you thinks it's cool.",
  "noah-flood-waters": "When life feels noisy today, find one safe corner to take 3 deep breaths and ask Jesus to hold you steady.",
  "noah-rainbow-covenant": "Put one favorite promise from Scripture on your phone lock screen or a sticky note.",
  "tower-of-babel": "Let go of needing to prove yourself to everyone today—focus on honoring God in one small choice.",
  "call-of-abraham": "Take one simple step of trust today even if you can't see the whole map ahead.",
  "abraham-starry-promise": "Write down one hope or prayer you're waiting on, and add 'I trust Your timing, God.'",
  "birth-of-isaac": "Tell a friend or family member one thing that made you genuinely laugh or smile today.",
  "abraham-isaac-mount-moriah": "Hand over one worry about tomorrow by saying, 'Lord, You will provide what I need.'",
  "jacobs-ladder-bethel": "Before walking into school, work, or home today, whisper: 'God is right here in this place.'",
  "jacob-wrestles-god-israel": "Stay honest in prayer tonight—tell God what you're wrestling with instead of pretending.",
  "joseph-coat-and-dreams": "If someone acts jealous or unfair today, pause 5 seconds before reacting.",
  "joseph-pit-to-palace": "Do your best on one small, ordinary task today—God notices faithful work even in hidden seasons.",
  "joseph-forgives-his-brothers": "Pray a 1-sentence blessing for someone who frustrated or hurt you this week.",
  "joseph-meant-for-good": "Look back at one hard moment from the past year and ask God to bring something good from it.",
  "job-faith-in-loss": "Be honest with God about one thing that hurts right now—worship includes honesty, not fake smiles.",
  "god-answers-job": "Look closely at one detail in nature today and remember how much bigger God is than your stress.",
  "baby-moses-nile": "Ask God to look after someone vulnerable in your family or neighborhood today.",
  "moses-burning-bush": "When you feel unqualified for something right, say: 'I can try because I AM is with me.'",
  "beginner-passover-lamb": "Whisper a quick thank-you to Jesus for rescuing you—not because you earned it, but by grace.",
  "crossing-the-red-sea": "Write down one problem that feels like a dead end and pray, 'Lord, You make a way.'",
  "manna-in-the-wilderness": "Focus only on today's 1–2 priorities and trust God with the rest until tomorrow.",
  "the-ten-commandments": "Pick one way to honor God with your words today—no trash-talking, lying, or harsh comebacks.",
  "joshua-strong-and-courageous": "Do one brave, kind thing you've been nervous to do (like checking on a quiet classmate).",
  "walls-of-jericho": "Keep showing up for one small good habit today even when you don't see instant results.",
  "samson-calling-and-strength": "Ask God to help you use your energy and strengths to protect people, not impress them.",
  "samson-and-delilah": "Notice one area where pride or peer pressure pulls you—talk to God honestly about it.",
  "samson-final-prayer": "Never think it's too late to pray. Send God one honest prayer for a fresh start right now.",
  "hannah-and-young-samuel": "Write one deep wish or prayer inside My Stones—God hears whispered prayers.",
  "god-calls-young-samuel": "Sit silently for 60 seconds after reading today's verse and pray, 'Speak, Lord, I'm listening.'",
  "saul-chosen-as-king": "Stay humble when something goes well today—thank God instead of keeping all the credit.",
  "saul-and-david": "Do one kind act behind the scenes today without posting or bragging about it.",
  "david-goliath-part-1": "Notice who is speaking louder in your head today—fear or God's truth.",
  "david-goliath-part-2": "Stop comparing yourself to other people's 'armor'—use the actual gifts God gave you today.",
  "david-goliath-part-3": "Name one giant worrying you right now and place it under Jesus' name in prayer.",
  "david-and-jonathan-friendship": "Send a 1-line check-in text to a loyal friend or mentor: 'Thinking of you—how are you really doing?'",
  "david-eternal-throne-promise": "Thank Jesus that His kingdom lasts forever, no matter how shaky the news feels.",
  "the-shepherd-psalm": "Read Psalm 23 out loud slowly once today—let every line feel like a deep breath.",
  "psalm-139-wonderfully-made": "Catch one harsh thought about yourself today and replace it with 'I am fearfully and wonderfully made.'",
  "proverbs-3-trust-in-the-lord": "Before making one small choice today, pause and ask, 'Jesus, what's wise here?'",
  "beg-e6-elijah-mount-carmel-fire": "Put God first in the first 5 minutes of your morning before opening social media.",
  "beg-e6-elijah-gentle-whisper-horeb": "Drink a glass of water, eat a real meal, and give yourself grace to rest tonight.",
  "jonah-and-great-fish": "Stop running from one small good thing you know you should do (like apologizing or calling someone back).",
  "jonah-mercy-to-nineveh": "Be genuinely kind to someone who normally gets on your nerves today.",
  "beg-e6-isaiah-sees-the-lord-holy": "Whisper 'Here I am, Lord' and look for one small way to help out at home or school.",
  "daniel-fiery-furnace": "Stay true to who you are in Jesus even if the crowd pushes you to laugh along with something mean.",
  "daniel-lions-den-part-1": "Set a 1-minute alarm today just to pause and pray, no matter how busy life feels.",
  "daniel-lions-den-part-2": "Thank God for one moment where He kept you safe this week.",
  "beg-e8-ezra-rebuilding-temple-joy": "Write down one thing you miss AND one thing you're thankful for right now.",
  "esther-for-such-a-time": "Use your voice kindly to stand up for or sit with someone who feels left out today.",
  "esther-courage-and-rescue": "Tell the truth kindly in a moment where bending the truth would be easier.",
  "beg-e8-nehemiah-rebuilds-wall-prayer": "Pick one tiny brick of progress on a big goal today instead of stressing over the whole wall.",
  "beg-e8-malachi-sun-of-righteousness": "Sit near sunlight or step outside for 2 minutes and thank Jesus for bringing new mornings.",
  "birth-of-jesus-bethlehem": "Say a genuine thank-you to someone who does quiet, overlooked work today.",
  "jesus-baptism-and-temptation": "Remind yourself before doing anything else today: 'God already loves me before I perform.'",
  "jesus-and-nicodemus": "Replace one feeling of shame with John 3:17—Jesus came to rescue you, not crush you.",
  "beginner-beatitudes": "Let your light shine quietly with one patient answer, warm smile, or opened door today.",
  "jesus-calms-the-storm": "Drop your shoulders and unclench your jaw while whispering 'Jesus, peace be still.'",
  "feeding-five-thousand": "Share something small today—a snack, 10 minutes of listening, or helping a sibling/roommate.",
  "parable-of-the-prodigal-son": "If you skipped a few days of prayer, talk to God right now—no long apology speech required.",
  "last-supper-and-gethsemane": "Pray honestly like Jesus did: 'Here's what I want, God—and I trust Your plan even more.'",
  "the-cross-it-is-finished": "Write down one old regret on scratch paper, cross it out, and write 'Paid in Full by Jesus.'",
  "he-is-risen-john-20": "Pray using your own name: 'Risen Jesus, thank You for knowing me and calling me by name.'",
  "pentecost-holy-spirit": "Invite the Holy Spirit to guide your words before your next tough conversation.",
  "saul-damascus-road": "Pray for one person you used to think was too far from God to ever change.",
  "peter-and-cornelius": "Greet or include someone today who usually blends into the background.",
  "paul-and-silas-in-prison": "Play one hopeful or worship song during a heavy moment today.",
  "galatians-5-fruit-of-the-spirit": "Pick ONE fruit of the Spirit (patience, kindness, or self-control) to practice all day.",
  "1-corinthians-13-love": "Drop one silent grudge or stop keeping score with a friend or family member today.",
  "romans-5-peace-with-god": "Thank Jesus for loving you on your worst day, not just your polished days.",
  "life-in-the-spirit": "Whenever self-hate pops up today, repeat Romans 8:1: 'No condemnation in Christ.'",
  "beginner-ephesians-2-grace": "Do one thoughtful act purely out of gratitude—never to earn points.",
  "philippians-4-peace-and-contentment": "Turn your top 3 worries today into a 3-line prayer inside My Stones.",
  "1-john-god-is-light-and-love": "Keep short accounts: apologize quickly if you snap at someone today.",
  "1-john-5-assurance-eternal-life": "Read 1 John 5:13 out loud whenever doubt whispers that you don't belong to Jesus.",
  "beg-e12-revelation-1-fear-not-risen-jesus": "Trade 5 minutes of scrolling drama today for reading 5 verses in the Gospels.",
  "revelation-5-worthy-is-the-lamb": "Whisper 'Jesus, You are worthy' during one quiet moment today.",
  "beg-e12-revelation-7-every-nation-throne": "Remind yourself or a hurting friend: 'This hard chapter isn't the end of the story.'",
  "revelation-21-all-things-new": "Clean up one tiny corner of your room or bag as a small sign of fresh beginnings.",
  "beg-e12-revelation-22-river-of-life-grace": "Pause and accept Jesus' free grace again today—no price tag, just mercy.",
};

/**
 * Resolves a concrete, level-appropriate "Live It Out Today" challenge for EVERY lesson
 * across all 5 tracks (explicit override -> Scholar 6-part livingApplication -> Beginner map -> tailored pillar/character step).
 */
export function getLessonLiveItOut(lesson: Lesson): string {
  if (lesson.liveItOut?.trim()) return lesson.liveItOut.trim();

  if (lesson.track === "beginner" && BEGINNER_LIVE_IT_OUT[lesson.id]) {
    return BEGINNER_LIVE_IT_OUT[lesson.id];
  }

  if (lesson.scholarGuide?.faithSignificance?.livingApplication?.trim()) {
    return lesson.scholarGuide.faithSignificance.livingApplication.trim();
  }

  const ref = lesson.passages[0]?.label ?? "today's passage";
  const attr = (lesson.godCharacterRecap?.attributes?.[0] ?? "faithful").toLowerCase();

  if (lesson.track === "word-study") {
    return `Keep the key Hebrew/Greek word from "${lesson.title}" on your heart today—when a choice or stress pops up, remember God is ${attr} and pray one sentence from ${ref}.`;
  }

  if (lesson.track === "intermediate") {
    return `Share one insight from ${ref} with a friend, family member, or Crew—and practice one small action today that reflects God's ${attr} heart.`;
  }

  if (lesson.track === "advanced") {
    return `Turn today's theology from ${ref} into worship and action: identify one place your culture pulls against Scripture and respond today with ${attr} faithfulness.`;
  }

  return `Read ${ref} once more slowly today, thank God for being ${attr}, and act on one truth from this lesson before the day ends.`;
}
