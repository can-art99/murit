// SOHBET SORULARI. kim: soran, s: soru, c: üç cevap. tip: icten (müritmetreyi yükseltir), guldur (biraz yükseltir), ovun (para getirir, düşürür). y: düğmedeki ad, t: anlatılan söz.
const SOHBET = [
  { kim: 'genc', s: "I work so hard, mate, and it's not happening. Should I quit?", c: [
    { tip: 'icten', y: "Tell about my first tea", t: "For three years I made weak tea and everyone drank it in silence. In the fourth, someone said “that's it”. You're only on your second pot." },
    { tip: 'guldur', y: "Use the samovar", t: "Our samovar grumbles “it's not happening” every morning and boils by noon. Nobody tells it to resign." },
    { tip: 'ovun', y: "I got it first time", t: "Whatever I touched worked first time. How it happened, even I was amazed by me." }] },
  { kim: 'manav', s: "I've fallen out with the shop opposite. Who takes the first step?", c: [
    { tip: 'icten', y: "Bring a plate of börek", t: "It takes two to fall out, but one to start making up. Take a plate of börek and let the börek do the talking." },
    { tip: 'guldur', y: "Let the cat step in", t: "Our cat eats at both houses and has no quarrel with anyone. The secret, clearly, is to sit near the börek." },
    { tip: 'ovun', y: "Nobody sulks at me", t: "Nobody ever fell out with me. If they did I didn't hear, because I was talking at the time." }] },
  { kim: 'postaci', s: "I carry letters to everyone. None ever come to me.", c: [
    { tip: 'icten', y: "Let's write you one tonight", t: "Tonight everyone writes you two lines, and the first is mine. Tomorrow your own name will be in your bag." },
    { tip: 'guldur', y: "Write to yourself", t: "Write to yourself and post it. You'll get a letter, and find out whether the postman is on time." },
    { tip: 'ovun', y: "I get forty a day", t: "I get forty letters a day. Thirty-nine are bills, but the envelopes are lovely." }] },
  { kim: 'balikci', s: "I'm scared when I see a storm at sea. Is that shameful?", c: [
    { tip: 'icten', y: "A good captain fears", t: "Fear keeps your hands firm on the wheel. Many ask about the boat of the captain who feared nothing. Nobody has seen it." },
    { tip: 'guldur', y: "The fish are scared too", t: "The fish are scared of you as well. In a storm you're all equal, only the seagull enjoys it." },
    { tip: 'ovun', y: "I fear nothing", t: "I'm never scared. When the cat knocked over the lamp that wasn't me screaming, it's just how my voice came out." }] },
  { kim: 'zengin', s: "I do lots of good, but nobody knows. What should I do?", c: [
    { tip: 'icten', y: "Let them not know", t: "If nobody knows, you did it right. Bread left in secret fills you just the same, and never sticks in the throat." },
    { tip: 'guldur', y: "The cat knows", t: "The cat knows but tells nobody. Its lips are sealed, though its tail talks a little." },
    { tip: 'ovun', y: "Hang a banner", t: "Let's hang a banner, and I'll sign it too. Big letters, so it can be seen from afar." }] },
  { kim: 'saat', s: "When my apprentice asks, I can't say “I don't know”.", c: [
    { tip: 'icten', y: "Say it once and see", t: "Just once say “I don't know, let's look together”. The whole shop starts searching, and that day the apprentice learns the most." },
    { tip: 'guldur', y: "Look at the ceiling", t: "Look at the ceiling, say “good question”, and keep looking till the clocks chime. I make do with the hole in our roof." },
    { tip: 'ovun', y: "I know everything", t: "Let them ask me. I know the rivers, I know the mountains, and what I don't know I say very convincingly." }] },
  { kim: 'mufettis', s: "I looked for faults for forty years. Now I do it at home too.", c: [
    { tip: 'icten', y: "Write down the good too", t: "Turn to the back page of your ledger and write one good thing a day. The first week is hard, then you run out of page." },
    { tip: 'guldur', y: "Inspect your pillow", t: "Inspect your pillow every night, until morning. You can file the report by snoring." },
    { tip: 'ovun', y: "I have no faults", t: "Look for faults in me, you won't find any. Found one? That's not a fault, that's decoration." }] },
  { kim: 'ruya', s: "I can't sleep at night, my child. My mind won't close like a shop.", c: [
    { tip: 'icten', y: "Count three good things", t: "Before bed, count three good things from the day, and the shutter comes down. I've never made it to five." },
    { tip: 'guldur', y: "Count camels", t: "Don't count sheep, count camels. A camel is slow, you'll be asleep before it gets there." },
    { tip: 'ovun', y: "Listen to me, you'll sleep", t: "Everyone who listens to me falls asleep, I've tested forty people. It's my depth, don't misunderstand." }] },
  { kim: 'baharat', s: "My grandchild only looks at the phone, never at me.", c: [
    { tip: 'icten', y: "Sit down and ask", t: "Sit down beside them and say “show me too”. Two days they talk, and on the third it's your turn." },
    { tip: 'guldur', y: "Call from the next room", t: "Ring from the next room, they'll pick up at once. Say “dinner's ready” and hang up. Watch them come." },
    { tip: 'ovun', y: "Everyone looks at me", t: "When I walk in, every phone goes dark. The power goes out too, but I think that's because of me." }] },
  { kim: 'balikci', s: "When I catch little I'm sad, when I catch a lot I can't carry it.", c: [
    { tip: 'icten', y: "Share the extra", t: "On a big day, leave some at every door. On a small day, one of those doors will open for you." },
    { tip: 'guldur', y: "Strike a deal with the fish", t: "Send word to the fish to come in the same number each day. Send back any that arrive unsigned." },
    { tip: 'ovun', y: "I always get it right", t: "I went into the sea once and the fish formed a queue. I have no witness, but the story is solid." }] },
  { kim: 'postaci', s: "I grumble inside when I climb the street with the steps.", c: [
    { tip: 'icten', y: "Someone waits up there", t: "On every step think of the one waiting up there. The letter isn't heavy, waiting is. You make it lighter." },
    { tip: 'guldur', y: "Lay the steps flat", t: "Write a petition to have the steps laid flat. Flat steps are called a road, very handy." },
    { tip: 'ovun', y: "I run up them", t: "I run up that street. Halfway I sit down and admire the view, but that's another matter." }] },
  { kim: 'ruya', s: "I've grown old. I feel I'm no use any more.", c: [
    { tip: 'icten', y: "Tell your own story", t: "Without you we'd never know who brewed the first tea on this stove. Tell it again tomorrow, there are newcomers." },
    { tip: 'guldur', y: "Your cane is older", t: "Your cane is older than you and still takes you everywhere. Neither of you should retire." },
    { tip: 'ovun', y: "I never age", t: "I don't age, I brew. I only look in the mirror through steam, and I look wonderful." }] },
  { kim: 'genc', s: "Mate, everyone became something. I'm still washing glasses.", c: [
    { tip: 'icten', y: "I washed them too", t: "Everyone at this stove started with glasses. Whoever notices a clean glass will one day notice you." },
    { tip: 'guldur', y: "The glasses talk of you", t: "The glasses talk about you up on the shelf. “Gentle hands,” they say. The plates are a bit jealous." },
    { tip: 'ovun', y: "I never washed any", t: "I've never washed a glass, they cleaned themselves. Out of respect, I suppose." }] },
  { kim: 'berber', s: "My new apprentice never talks. How do I get him to?", c: [
    { tip: 'icten', y: "You go quiet first", t: "Sit beside him and ask nothing. When the silence belongs to both of you, he'll say the first word." },
    { tip: 'guldur', y: "Bring him here", t: "Bring him here to sit next to Dreamer Grandpa. He'll have to speak up just to stop him." },
    { tip: 'ovun', y: "Just let me talk to him", t: "Give me half an hour and I'll do the talking. He still won't speak, but at least he'll have a reason." }] },
  { kim: 'simitci', s: "I'm sad when simit is left over in the evening. What should I do?", c: [
    { tip: 'icten', y: "Hang it on the door", t: "Put it in a bag and hang it on the door. Don't ask who took it. If the bag's empty by morning, you made a profit." },
    { tip: 'guldur', y: "Sell sparrows tickets", t: "Sell tickets to the sparrows. Twenty of them come every day, you're playing to a full house." },
    { tip: 'ovun', y: "I never have any left", t: "If I sold them, none would be left. I once held a simit and got photographed. I took the photo." }] },
  { kim: 'simitci', s: "I get up at four every morning and nobody sees.", c: [
    { tip: 'icten', y: "Everyone smells it", t: "We don't see you, but the street wakes to that smell. Some work has no signature, only steam." },
    { tip: 'guldur', y: "The rooster sees", t: "The rooster sees, and he's jealous. You're up first, so he's been moved to the support team." },
    { tip: 'ovun', y: "I get up at three", t: "I get up at three. Then I go back to bed, but it still counts." }] },
  { kim: 'sofor', s: "I get angry so fast in traffic. How do I stop?", c: [
    { tip: 'icten', y: "Give way once", t: "Give way to one person tomorrow and let them wave. That hand will keep you going till evening." },
    { tip: 'guldur', y: "Change your horn", t: "Make your horn a bird song. The angrier you get, the more it's spring, and others will open their windows to listen." },
    { tip: 'ovun', y: "They give way to me", t: "Everyone gives way to me. Maybe because I'm on foot, but I call it respect." }] },
  { kim: 'sofor', s: "The same road all day long. I never arrive anywhere.", c: [
    { tip: 'icten', y: "Your riders arrive", t: "It's the same road for you, but a hundred people a day arrive somewhere because of it. Shared arrivals multiply." },
    { tip: 'guldur', y: "Drive it backwards once", t: "One day drive the route in reverse. Same road, but the view will be surprised." },
    { tip: 'ovun', y: "I arrived long ago", t: "I arrived long ago and I'm waiting for you all. Meanwhile I watch myself, so I'm never bored." }] },
  { kim: 'pehlivan', s: "Everyone expects me to be strong. I'm tired.", c: [
    { tip: 'icten', y: "Sit down today", t: "Strong people sit down too. Today the cushion is yours, and I'll carry the tea." },
    { tip: 'guldur', y: "Fail to open a jar", t: "Fail to open a pickle jar, just once. The whole street will relax, and you'll be free of pickles." },
    { tip: 'ovun', y: "I never get tired", t: "I never tire. I lifted the samovar with one hand. It was empty, but nobody asked." }] },
  { kim: 'pehlivan', s: "When I lose, I don't leave the house for two days.", c: [
    { tip: 'icten', y: "Invite the winner for tea", t: "Invite the one who beat you for tea. You were on your back, so only you saw the sky. Tell them about it." },
    { tip: 'guldur', y: "Blame the mat", t: "Say “it wasn't my rival, the mat beat me”. The mat won't object, we sit on it." },
    { tip: 'ovun', y: "I've never lost", t: "I've never lost. I've never wrestled either. The two go very well together." }] },
  { kim: 'bekci', s: "I'm alone on the street at night. You get bored of your own voice.", c: [
    { tip: 'icten', y: "Look for lit windows", t: "Look at the lit windows. They're at ease because you're out there. Tomorrow night I'll bring you the flask." },
    { tip: 'guldur', y: "Answer your whistle", t: "Blow the whistle, turn the corner and answer yourself. They'll think there are two of you. Ask for two wages." },
    { tip: 'ovun', y: "I love my own voice", t: "I never tire of my own voice. I've been talking for forty minutes and it felt short to me." }] },
  { kim: 'bekci', s: "I've kept watch for forty years and nothing ever happened.", c: [
    { tip: 'icten', y: "That's your doing", t: "Nobody claps for what doesn't happen, but it has its worth. A street that slept well for forty years is your work." },
    { tip: 'guldur', y: "The cat did something", t: "Something did: the cat stole an anchovy from the Fisherman. The case is still open, and the suspect is asleep on your lap." },
    { tip: 'ovun', y: "They feared me", t: "Of course not, I was here. The thieves heard me and bought a house in another town." }] },
];
if (typeof module !== 'undefined') module.exports = SOHBET;
