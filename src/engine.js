
const CORNER_RUMOURS = [
    {
        id: "crisps",
        question: "Pete’s been seen circling the chip shop. What’s he afraid of?",
        clue: "A sleeve of crisps will draw him off. The grudge is your call.",
        hint: "crisps, chips, crumbs, or snacks",
        pattern: /\b(crisps?|chips?|crumbs?|bread|corn|snack|sleeve|pasty|pasties)\b/i,
        strength: "Crisps on the wind",
        moves: [{ name: "Crisp decoy", kind: "trick" }, { name: "Lid slam", kind: "strike" }, { name: "Play dead", kind: "brace" }],
        counterText: (actor) => `${actor.name} flashes the crisp packet. Pete forgets the entire sport.`,
        preset: {
            title: "Crumb-Drunk Pete",
            power: 5, speed: 6, guard: 4,
            flaw: "Cannot resist the crinkle of greasy chip wrappers.",
            moves: [{ name: "Crumb flurry", kind: "strike" }, { name: "Wing tax", kind: "trick" }, { name: "Hop back", kind: "brace" }],
        },
    },
    {
        id: "mirrors",
        question: "Pete spent the morning pacing the jeweller’s alley. What dazzles him?",
        clue: "Foil sheets or polished chrome blind his peck. Keep it shiny.",
        hint: "foil, mirrors, chrome, or shiny reflections",
        pattern: /\b(foil|mirrors?|chrome|shiny|glint|reflection|silver|flash|prism)\b/i,
        strength: "Blinding reflections",
        moves: [{ name: "Foil glare", kind: "trick" }, { name: "Prism flash", kind: "feint" }, { name: "Duck low", kind: "brace" }],
        counterText: (actor) => `${actor.name} catches the light with polished foil. Pete pecks his own reflection.`,
        preset: {
            title: "Flashy Pete",
            power: 4, speed: 7, guard: 4,
            flaw: "Stares at polished metal and pecks his own reflection.",
            moves: [{ name: "Mirror dart", kind: "feint" }, { name: "Beak jab", kind: "strike" }, { name: "Wing shield", kind: "brace" }],
        },
    },
    {
        id: "water",
        question: "Pete won’t fly anywhere near the canal lock gates. What weighs him down?",
        clue: "Soak his wings with water or heavy rain. Drenched feathers can’t dodge.",
        hint: "water, rain, puddles, splash, or sponges",
        pattern: /\b(water|rain|sponge|splash|bucket|drench|hose|puddle|tea|kettle)\b/i,
        strength: "Heavy downpour",
        moves: [{ name: "Canal splash", kind: "trick" }, { name: "Soaked jab", kind: "strike" }, { name: "Tuck in", kind: "brace" }],
        counterText: (actor) => `${actor.name} unloads a bucket of murky canal water. Pete’s wings double in weight.`,
        preset: {
            title: "Canal-Drenched Pete",
            power: 6, speed: 4, guard: 5,
            flaw: "Waterlogged primary feathers double his turning circle.",
            moves: [{ name: "Heavy barge", kind: "strike" }, { name: "Gutter splash", kind: "trick" }, { name: "Duck low", kind: "brace" }],
        },
    },
    {
        id: "horns",
        question: "The church bells rang at noon and Pete dropped to the cobbles. Why?",
        clue: "Loud clatters, brass horns, and sudden rattles ruin his inner ear.",
        hint: "horns, bells, whistles, sirens, or loud noise",
        pattern: /\b(bell|horn|whistle|gong|siren|cymbal|shout|rattle|trumpet|alarm)s?\b|\bloud noise\b/i,
        strength: "Deafening clamour",
        moves: [{ name: "Klaxon blast", kind: "trick" }, { name: "Rattle feint", kind: "feint" }, { name: "Cover ears", kind: "brace" }],
        counterText: (actor) => `${actor.name} sounds a deafening horn blast. Pete covers his head in panic.`,
        preset: {
            title: "Rattled Pete",
            power: 4, speed: 6, guard: 5,
            flaw: "Loud brass bells disorient his inner ear completely.",
            moves: [{ name: "Diving elbow", kind: "trick" }, { name: "Wing swipe", kind: "strike" }, { name: "Cover head", kind: "brace" }],
        },
    },
    {
        id: "felines",
        question: "Someone saw Pete bolt off the gutter yesterday. Who was prowling up there?",
        clue: "He still owes the ginger tom three feathers. Bring claws or feline swagger.",
        hint: "cats, claws, paws, felines, or whiskers",
        pattern: /\b(cats?|feline|claws?|whiskers?|paws?|kitten|tiger|purr)\b/i,
        strength: "Alley cat swagger",
        moves: [{ name: "Alley hiss", kind: "trick" }, { name: "Pounce", kind: "strike" }, { name: "Arch back", kind: "brace" }],
        counterText: (actor) => `${actor.name} gives a low alley-cat hiss. Pete leaps clean out of his boots.`,
        preset: {
            title: "Skittish Pete",
            power: 5, speed: 7, guard: 3,
            flaw: "Still owes the rooftop ginger tom three tail feathers.",
            moves: [{ name: "Alley scramble", kind: "feint" }, { name: "Spur claw", kind: "strike" }, { name: "Perch leap", kind: "brace" }],
        },
    },
    {
        id: "owls",
        question: "Pete won’t roost on the park pergola anymore. What’s perched there?",
        clue: "Carved stone owls and frozen statues give him nightmares. Stand dead still.",
        hint: "owls, statues, scarecrows, stone, or frozen poses",
        pattern: /\b(owl|statue|scarecrow|stone|hawk|marble|frozen|gargoyle)\b/i,
        strength: "Rigid owl stare",
        moves: [{ name: "Owl stare", kind: "trick" }, { name: "Stone feint", kind: "feint" }, { name: "Freeze pose", kind: "brace" }],
        counterText: (actor) => `${actor.name} locks into a rigid predator pose. Pete freezes stiff in terror.`,
        preset: {
            title: "Spooked Pete",
            power: 6, speed: 5, guard: 4,
            flaw: "Frozen raptor statues reduce him to shivering stone.",
            moves: [{ name: "Panic flurry", kind: "strike" }, { name: "Feather feint", kind: "feint" }, { name: "Tuck tight", kind: "brace" }],
        },
    },
    {
        id: "shadows",
        question: "Pete won’t step into the unlit coal cellar. What lurks in the gloom?",
        clue: "Sudden cast shadows and dark trench coats make him duck for phantom hawks.",
        hint: "shadows, silhouettes, cloaks, darkness, or shade",
        pattern: /\b(shadows?|silhouette|cloaks?|darkness|shade|night|blackout|dusk)\b/i,
        strength: "Imposing silhouette",
        moves: [{ name: "Shadow loom", kind: "trick" }, { name: "Gloom jab", kind: "strike" }, { name: "Slip the light", kind: "brace" }],
        counterText: (actor) => `${actor.name} casts a towering shadow across the ring. Pete ducks for cover under an invisible hawk.`,
        preset: {
            title: "Shadow-Shy Pete",
            power: 5, speed: 5, guard: 5,
            flaw: "Flinches at any silhouette taller than a chimney pot.",
            moves: [{ name: "Corner dart", kind: "feint" }, { name: "Beak flurry", kind: "strike" }, { name: "Duck the dark", kind: "brace" }],
        },
    },
    {
        id: "garlic",
        question: "Pete sneezed himself off the bakery roof at dawn. What stung his beak?",
        clue: "Pungent garlic cloves and raw onions overpower his sensitive navigation scent.",
        hint: "garlic, onions, cloves, spices, or pungent herbs",
        pattern: /\b(garlic|onions?|cloves?|spice|pungent|herbs?|curry|mustard)\b/i,
        strength: "Pungent vapour",
        moves: [{ name: "Garlic exhale", kind: "trick" }, { name: "Spicy hook", kind: "strike" }, { name: "Hold breath", kind: "brace" }],
        counterText: (actor) => `${actor.name} exhales a cloud of raw garlic. Pete's eyes water as his beak goes completely numb.`,
        preset: {
            title: "Stung-Beak Pete",
            power: 6, speed: 4, guard: 5,
            flaw: "Overpowered by spicy aromatics and pungent vapours.",
            moves: [{ name: "Blind rush", kind: "strike" }, { name: "Sneeze feint", kind: "feint" }, { name: "Wing cover", kind: "brace" }],
        },
    },
    {
        id: "clocks",
        question: "Pete stood frozen on the watchmaker’s sill for three hours. What trapped him?",
        clue: "A strict ticking metronome or mechanical clock syncs his head bob and steals his timing.",
        hint: "clocks, ticking, watches, metronomes, or pendulums",
        pattern: /\b(clocks?|ticks?|ticking|watch(?:es)?|metronome|pendulum|chime)\b/i,
        strength: "Mechanical tempo",
        moves: [{ name: "Metronome tap", kind: "trick" }, { name: "Cadence hook", kind: "strike" }, { name: "Pendulum sway", kind: "brace" }],
        counterText: (actor) => `${actor.name} starts ticking in strict waltz time. Pete bobs his head to the rhythm and walks onto a jab.`,
        preset: {
            title: "Hypnotised Pete",
            power: 4, speed: 7, guard: 4,
            flaw: "Trapped in involuntary rhythmic head-bobbing.",
            moves: [{ name: "Staccato peck", kind: "strike" }, { name: "Waltz step", kind: "feint" }, { name: "Clock guard", kind: "brace" }],
        },
    },
    {
        id: "grease",
        question: "Pete took a nasty tumble near the depot switch points. What was underfoot?",
        clue: "Greasy soles and buttered cobblestones rob his talons of all traction.",
        hint: "grease, butter, oil, slippery, or slick floors",
        pattern: /\b(grease|butter|oils?|slippery|slick|wax|slime|skid)\b/i,
        strength: "Oily slide",
        moves: [{ name: "Grease toss", kind: "trick" }, { name: "Sliding jab", kind: "strike" }, { name: "Low pivot", kind: "brace" }],
        counterText: (actor) => `${actor.name} slicks the canvas with axle grease. Pete spins helplessly like an oily bowling pin.`,
        preset: {
            title: "Skidding Pete",
            power: 6, speed: 5, guard: 4,
            flaw: "Cannot grip greasy timber or oiled cobblestones.",
            moves: [{ name: "Wheel spin", kind: "feint" }, { name: "Stumble punch", kind: "strike" }, { name: "Slide stop", kind: "brace" }],
        },
    },
    {
        id: "squeaks",
        question: "Why did Pete abandon his perch when the cellar hatch swung open?",
        clue: "High-pitched iron squeaks and rubber dog toys grate right on his nerves.",
        hint: "squeaks, hinges, mice, rubber toys, or shrill cries",
        pattern: /\b(squeaks?|hinges?|mice|mouse|rubber|toys?|shrill|screech)\b/i,
        strength: "Piercing screech",
        moves: [{ name: "Squeak pinch", kind: "trick" }, { name: "Spur counter", kind: "strike" }, { name: "Hedge stance", kind: "brace" }],
        counterText: (actor) => `${actor.name} pinches a shrill squeak toy. Pete covers both ears with his wings in pure agony.`,
        preset: {
            title: "Nerve-Rattled Pete",
            power: 4, speed: 6, guard: 5,
            flaw: "Despises high-frequency squeaks and rusty hinges.",
            moves: [{ name: "Wincing rush", kind: "strike" }, { name: "Hiss feint", kind: "feint" }, { name: "Ear tuck", kind: "brace" }],
        },
    },
    {
        id: "umbrellas",
        question: "A commuter opened a brolly on the platform and Pete panicked. Why?",
        clue: "The sudden snap of an opening umbrella mimics a giant hawk spreading wings.",
        hint: "umbrellas, brollies, parasols, canopies, or snaps",
        pattern: /\b(umbrellas?|broll(?:y|ies)|parasols?|canop(?:y|ies)|awning)\b/i,
        strength: "Canopy snap",
        moves: [{ name: "Brolly snap", kind: "trick" }, { name: "Rib thrust", kind: "strike" }, { name: "Shield canopy", kind: "brace" }],
        counterText: (actor) => `${actor.name} snaps open a black umbrella with a crack. Pete scrambles backward into the ropes.`,
        preset: {
            title: "Brolly-Battered Pete",
            power: 5, speed: 6, guard: 4,
            flaw: "Fears umbrellas opening like giant predatory wings.",
            moves: [{ name: "Blind flurry", kind: "strike" }, { name: "Feather flash", kind: "feint" }, { name: "Rope cling", kind: "brace" }],
        },
    },
    {
        id: "laundry",
        question: "Pete got tangled above the courtyard yesterday. What was flapping?",
        clue: "Gusts of billowing white bedsheets and laundry blind his peripheral vision.",
        hint: "laundry, sheets, washing, towels, or flapping cloth",
        pattern: /\b(laundry|sheets?|washings?|towels?|linen|curtains?|flapping)\b/i,
        strength: "Billowing linen",
        moves: [{ name: "Towel flick", kind: "trick" }, { name: "Linen cross", kind: "strike" }, { name: "Wrap guard", kind: "brace" }],
        counterText: (actor) => `${actor.name} whips out a damp hotel towel. Pete gets wrapped in linen and pecks blindly.`,
        preset: {
            title: "Tangled Pete",
            power: 4, speed: 5, guard: 6,
            flaw: "Easily snared and confused by flapping laundry.",
            moves: [{ name: "Blind peck", kind: "strike" }, { name: "Wind flutter", kind: "feint" }, { name: "Wing knot", kind: "brace" }],
        },
    },
    {
        id: "salt",
        question: "Pete knocked over the salt pot in the greasy spoon and flew off screaming. Why?",
        clue: "Coarse rock salt stings old scrapes on his taped knuckles and wings.",
        hint: "salt, brine, seasoning, saline, or rock salt",
        pattern: /\b(salts?|brine|saline|seasoning|sodium|pickl(?:e|es|ed))\b/i,
        strength: "Stinging brine",
        moves: [{ name: "Salt pinch", kind: "trick" }, { name: "Brine jab", kind: "strike" }, { name: "Tight tuck", kind: "brace" }],
        counterText: (actor) => `${actor.name} tosses a pinch of coarse sea salt. Pete's wing scrapes sting and his stance folds.`,
        preset: {
            title: "Brine-Stung Pete",
            power: 6, speed: 5, guard: 4,
            flaw: "Can't bear salt stinging his scarred wing joints.",
            moves: [{ name: "Desperate jab", kind: "strike" }, { name: "Scrape feint", kind: "feint" }, { name: "Crouch fold", kind: "brace" }],
        },
    },
    {
        id: "magnets",
        question: "Pete won’t land near the rail yard crane. What’s pulling his compass?",
        clue: "Heavy horseshoe magnets scramble the natural lodestone in his beak.",
        hint: "magnets, magnetic, compass, iron, or metal filings",
        pattern: /\b(magnets?|magnetic|compass|lodestone|iron|filings?)\b/i,
        strength: "Magnetic distortion",
        moves: [{ name: "Magnet wave", kind: "trick" }, { name: "Polar punch", kind: "strike" }, { name: "Iron wall", kind: "brace" }],
        counterText: (actor) => `${actor.name} brandishes a heavy horseshoe magnet. Pete's internal navigation steers him straight into the post.`,
        preset: {
            title: "Disoriented Pete",
            power: 4, speed: 7, guard: 4,
            flaw: "Magnetic fields spin his beak compass completely upside down.",
            moves: [{ name: "Erratic hop", kind: "feint" }, { name: "Spinning peck", kind: "strike" }, { name: "Head shake", kind: "brace" }],
        },
    },
    {
        id: "smoke",
        question: "The fishmonger lit the smoker and Pete vanished. What choked him?",
        clue: "Pungent woodsmoke and thick tobacco billows clog his air sacs in seconds.",
        hint: "smoke, tobacco, pipes, fog, or cigars",
        pattern: /\b(smoke|tobacco|pipes?|cigars?|fumes?|fog|smokey|billow)\b/i,
        strength: "Dense smoke screen",
        moves: [{ name: "Pipe puff", kind: "trick" }, { name: "Smoky cross", kind: "strike" }, { name: "Cough slip", kind: "brace" }],
        counterText: (actor) => `${actor.name} puffs a thick ring of pipe tobacco. Pete coughs up feathers and loses his footing.`,
        preset: {
            title: "Wheezing Pete",
            power: 5, speed: 4, guard: 6,
            flaw: "Sensitive air sacs struggle in smoky cellars.",
            moves: [{ name: "Choking rush", kind: "strike" }, { name: "Smog dart", kind: "feint" }, { name: "Huddle low", kind: "brace" }],
        },
    },
    {
        id: "glitter",
        question: "Pete was seen scrubbing his feathers in the gutter after the parade. Why?",
        clue: "Sticky party glitter clogs his plumage and ruins his street credibility.",
        hint: "glitter, confetti, sparkles, party poppers, or sequins",
        pattern: /\b(glitter|confetti|sparkles?|sequins?|shimmer|poppers?)\b/i,
        strength: "Sparkling shower",
        moves: [{ name: "Popper blast", kind: "trick" }, { name: "Sequined jab", kind: "strike" }, { name: "Shiny shell", kind: "brace" }],
        counterText: (actor) => `${actor.name} cracks a party popper full of glitter. Pete shrieks as his feathers sparkle pink.`,
        preset: {
            title: "Sparkle-Stained Pete",
            power: 5, speed: 6, guard: 4,
            flaw: "Terrified of colourful festive glitter sticking to his coat.",
            moves: [{ name: "Dignity swipe", kind: "strike" }, { name: "Groom feint", kind: "feint" }, { name: "Dusting tuck", kind: "brace" }],
        },
    },
    {
        id: "dummies",
        question: "Pete attacked the tailor's window display and broke a wing claw. What fooled him?",
        clue: "Stiff tailor dummies and headless coats confuse his target selection completely.",
        hint: "dummies, mannequin, scarecrow, tailor, or decoy",
        pattern: /\b(dummies|dummy|mannequins?|tailor|decoy|scarecrows?|waxwork)\b/i,
        strength: "Wooden decoy",
        moves: [{ name: "Mannequin stand", kind: "trick" }, { name: "Coat swing", kind: "strike" }, { name: "Dummy block", kind: "brace" }],
        counterText: (actor) => `${actor.name} plants a wooden coat dummy in mid-ring. Pete unloads a 5-hit combo on empty tweed.`,
        preset: {
            title: "Bamboozled Pete",
            power: 7, speed: 4, guard: 4,
            flaw: "Throws power punches at wooden coats and tailor mannequins.",
            moves: [{ name: "Tweed assault", kind: "strike" }, { name: "Whirlwind jab", kind: "strike" }, { name: "Baffled step", kind: "brace" }],
        },
    },
    {
        id: "lasers",
        question: "Someone pointed a red beam near the bus stop and Pete chased it in circles. Why?",
        clue: "A red laser dot triggers his compulsive alley-pecking reflex without fail.",
        hint: "lasers, red dot, pointer, beam, or torchlight",
        pattern: /\b(lasers?|pointer|red dot|beams?|torch(?:light)?|flashlight)\b/i,
        strength: "Dancing red dot",
        moves: [{ name: "Beam bait", kind: "trick" }, { name: "Flash jab", kind: "strike" }, { name: "Spot dodge", kind: "brace" }],
        counterText: (actor) => `${actor.name} clicks a red pointer onto the canvas. Pete drops to his knees to peck the red dot.`,
        preset: {
            title: "Dot-Chasing Pete",
            power: 4, speed: 7, guard: 4,
            flaw: "Compulsively pecks any moving red light beam.",
            moves: [{ name: "Peck circle", kind: "feint" }, { name: "Dart strike", kind: "strike" }, { name: "Pavement crouch", kind: "brace" }],
        },
    },
    {
        id: "chalk",
        question: "The bookie clapped the board dusters and Pete coughed himself silly. What happened?",
        clue: "Fine chalk dust clogs his nostrils and coats his wing feathers in white powder.",
        hint: "chalk, powder, dust, blackboard, or plaster",
        pattern: /\b(chalk|powders?|blackboard|dusty?|plaster|talc(?:um)?)\b/i,
        strength: "Blinding white chalk",
        moves: [{ name: "Chalk clap", kind: "trick" }, { name: "Powder hook", kind: "strike" }, { name: "Dust guard", kind: "brace" }],
        counterText: (actor) => `${actor.name} claps two blackboard dusters together. Pete is enveloped in white chalk and sneezes blindly.`,
        preset: {
            title: "Dusty Pete",
            power: 6, speed: 4, guard: 5,
            flaw: "Easily choked by powdery chalk and blackboard dust.",
            moves: [{ name: "Sneeze charge", kind: "strike" }, { name: "Blind swat", kind: "feint" }, { name: "Cough shell", kind: "brace" }],
        },
    },
    {
        id: "whistles",
        question: "The 8:15 express sounded its guard whistle and Pete jumped two feet in the air. Why?",
        clue: "A shrill referee's pea-whistle makes him think the railway guards have caught him.",
        hint: "whistles, referee whistle, pea-whistle, shrill, or siren",
        pattern: /\b(whistles?|pea-whistle|referee|trill|shrill|siren)\b/i,
        strength: "Piercing trill",
        moves: [{ name: "Whistle blast", kind: "trick" }, { name: "Guardsman jab", kind: "strike" }, { name: "Ticket guard", kind: "brace" }],
        counterText: (actor) => `${actor.name} blows a piercing metal pea-whistle. Pete freezes in panic expecting the railway police.`,
        preset: {
            title: "Guard-Dreading Pete",
            power: 5, speed: 6, guard: 4,
            flaw: "Convinced railway conductors are hunting him down.",
            moves: [{ name: "Ticket dash", kind: "feint" }, { name: "Panic swing", kind: "strike" }, { name: "Corner squat", kind: "brace" }],
        },
    },
    {
        id: "balloons",
        question: "A child dropped a rubber balloon on the pier and Pete wouldn’t land. What scares him?",
        clue: "Static electricity on rubber balloons tugs his head crest and sudden pops make him jump.",
        hint: "balloons, rubber, pop, squeak, or static",
        pattern: /\b(balloons?|rubber|static|popping|popped|inflated)\b/i,
        strength: "Static shock",
        moves: [{ name: "Balloon pop", kind: "trick" }, { name: "Rubber snap", kind: "strike" }, { name: "Static shell", kind: "brace" }],
        counterText: (actor) => `${actor.name} pops a red carnival balloon with a pin. Pete launches three feet straight up into the air.`,
        preset: {
            title: "Pop-Panicked Pete",
            power: 4, speed: 6, guard: 5,
            flaw: "Terrified of sudden balloon pops and static cling.",
            moves: [{ name: "High bounce", kind: "feint" }, { name: "Startled jab", kind: "strike" }, { name: "Crest shield", kind: "brace" }],
        },
    },
    {
        id: "feathers",
        question: "The antique shop lady swept the doorway and Pete backed off in terror. What was she holding?",
        clue: "A giant ostrich feather duster looks like the wing of an ancient titan.",
        hint: "duster, feathers, plume, peacock, or ostrich",
        pattern: /\b(dusters?|feathers?|plumes?|peacock|ostrich|quill)\b/i,
        strength: "Majestic plume",
        moves: [{ name: "Duster sweep", kind: "trick" }, { name: "Plume hook", kind: "strike" }, { name: "Feather fan", kind: "brace" }],
        counterText: (actor) => `${actor.name} produces an enormous peacock feather duster. Pete salutes what he believes is the avian king.`,
        preset: {
            title: "Reverent Pete",
            power: 5, speed: 5, guard: 5,
            flaw: "Submits in awe to oversized decorative plumes.",
            moves: [{ name: "Bowing jab", kind: "strike" }, { name: "Wing dip", kind: "feint" }, { name: "Salute stance", kind: "brace" }],
        },
    },
    {
        id: "warped-glass",
        question: "Pete peered through the greenhouse bottle-glass and started screeching. What did he see?",
        clue: "Distorted magnifying glass makes opponents look fifteen feet tall.",
        hint: "lens, magnifying glass, warped glass, prism, or spectacles",
        pattern: /\b(lens(?:es)?|magnif(?:y|ying)|glass|spectacles|bifocals|prism|curved)\b/i,
        strength: "Distorted magnifying lens",
        moves: [{ name: "Glass glare", kind: "trick" }, { name: "Magnified blow", kind: "strike" }, { name: "Curved defence", kind: "brace" }],
        counterText: (actor) => `${actor.name} peers through a heavy magnifying monocle. To Pete's eyes, the opponent has grown ten times larger.`,
        preset: {
            title: "Hallucinating Pete",
            power: 6, speed: 4, guard: 5,
            flaw: "Easily tricked by curved lenses into seeing giants.",
            moves: [{ name: "Giant-swat", kind: "strike" }, { name: "Dizzy flutter", kind: "feint" }, { name: "Squint guard", kind: "brace" }],
        },
    },
    {
        id: "accordion",
        question: "A busker unpacked a squeeze-box under the arches and Pete flew straight into a billboard. Why?",
        clue: "The wheezing groan of an accordion sounds like a wounded predator calling for backup.",
        hint: "accordion, squeeze-box, concertina, busker, or bellows",
        pattern: /\b(accordion|squeeze-?box|concertina|bellows|polka|busker)\b/i,
        strength: "Wheezing squeeze-box",
        moves: [{ name: "Bellows groan", kind: "trick" }, { name: "Polka jab", kind: "strike" }, { name: "Reed shell", kind: "brace" }],
        counterText: (actor) => `${actor.name} pulls open a squealing pocket squeeze-box. Pete turns pale and flaps into the turnbuckle.`,
        preset: {
            title: "Squeeze-Box Pete",
            power: 5, speed: 5, guard: 5,
            flaw: "Cannot stand the wheeze of underpass squeeze-boxes.",
            moves: [{ name: "Off-key rush", kind: "strike" }, { name: "Tempo skip", kind: "feint" }, { name: "Turnbuckle tuck", kind: "brace" }],
        },
    },
];

const PETE_ROSTER = [
    {
        id: "pigeon",
        name: "Pigeon Pete",
        title: "Alleyway Featherweight",
        silhouette: "pigeon",
        visualLook: "A scarred street-pigeon boxer in green track shorts with taped wing knuckles and yellow eyes.",
        habit: "Darts in fast early, then gets rattled when crowded past round three.",
        stats: { power: 5, speed: 6, guard: 4 },
        moves: [
            { name: "Wing hook", kind: "strike" },
            { name: "Gutter feint", kind: "feint" },
            { name: "Feather tuck", kind: "brace" },
        ],
        behaviour: { early: "speed", late: "rattled" },
    },
    {
        id: "prawn",
        name: "Prawn Pete",
        title: "Dockside Crustacean",
        silhouette: "prawn",
        visualLook: "An upright dockyard prawn pugilist in a waxed apron with thick shell-plated boxing mitts.",
        habit: "Hides behind heavy shell wraps early, then snaps wild claws once dented.",
        stats: { power: 5, speed: 4, guard: 6 },
        moves: [
            { name: "Claw snap", kind: "strike" },
            { name: "Brine flick", kind: "trick" },
            { name: "Carapace shell", kind: "brace" },
        ],
        behaviour: { early: "shell", late: "wild" },
    },
    {
        id: "postbox",
        name: "Postbox Pete",
        title: "Cast-Iron Pillar",
        silhouette: "postbox",
        visualLook: "A dented red British cast-iron pillar box in canvas shorts with brass-rimmed eye slits and oxblood gloves.",
        habit: "Plants heavy iron feet behind a high guard; loses balance against feints.",
        stats: { power: 6, speed: 2, guard: 7 },
        moves: [
            { name: "Parcel slam", kind: "strike" },
            { name: "First-class trap", kind: "trick" },
            { name: "Iron slot guard", kind: "brace" },
        ],
        behaviour: { early: "shell", late: "heavy" },
    },
    {
        id: "boiler",
        name: "Boiler-Suit Pete",
        title: "Cellar Stoker",
        silhouette: "boiler",
        visualLook: "A soot-streaked furnace stoker wearing a brass diving-style boiler hood, greasy overalls and wrench-taped gloves.",
        habit: "Swings wrench-heavy hooks early, then fades fast once his steam runs thin.",
        stats: { power: 7, speed: 4, guard: 4 },
        moves: [
            { name: "Stoker haymaker", kind: "strike" },
            { name: "Cinder puff", kind: "trick" },
            { name: "Valve duck", kind: "brace" },
        ],
        behaviour: { early: "heavy", late: "gassed" },
    },
    {
        id: "turnstile",
        name: "Turnstile Pete",
        title: "Brass Gatekeeper",
        silhouette: "turnstile",
        visualLook: "A grim station gatekeeper with a brass turnstile bar across his chest, ticket punch gloves and a flat cap.",
        habit: "Reads straight punches and counters cleanly; hates messy corner tricks.",
        stats: { power: 4, speed: 6, guard: 5 },
        moves: [
            { name: "Ticket punch", kind: "strike" },
            { name: "Gate step", kind: "feint" },
            { name: "Brass bar block", kind: "brace" },
        ],
        behaviour: { early: "counter", late: "counter" },
    },
    {
        id: "kettledrum",
        name: "Kettle-Drum Pete",
        title: "Tin-Hat Rattler",
        silhouette: "kettledrum",
        visualLook: "A barrel-chested brass-band bruiser wearing a copper kettledrum belt, tin helmet and felt-padded mallets.",
        habit: "Drums erratic tempo shifts and hits harder the more bruises he collects.",
        stats: { power: 6, speed: 5, guard: 4 },
        moves: [
            { name: "Mallet roll", kind: "strike" },
            { name: "Off-beat skip", kind: "feint" },
            { name: "Copper rim", kind: "brace" },
        ],
        behaviour: { early: "erratic", late: "wild" },
    },
];

const RING_RULES = [
    {
        id: "boiler-steam",
        venueId: "boiler",
        effectId: "steam_vent",
        title: "Rising Steam",
        description: "Speed drops an extra point from round 4; heavy strikes deal 15% more damage.",
    },
    {
        id: "boiler-pressure",
        venueId: "boiler",
        effectId: "boiler_pressure",
        title: "Boiler Pressure",
        description: "Early blows build head of steam: landing hits in rounds 1 to 2 boosts round 3 damage by 20%.",
    },
    {
        id: "arch-echo",
        venueId: "arch",
        effectId: "echo_vault",
        title: "Echoing Vault",
        description: "Feints land 15% easier and rattle the target’s footing on the next exchange.",
    },
    {
        id: "arch-draft",
        venueId: "arch",
        effectId: "arch_ambush",
        title: "Drafty Arch",
        description: "Whoever swings first each round gains +10% accuracy and +15% critical chance.",
    },
    {
        id: "lock-planks",
        venueId: "lock",
        effectId: "slick_planks",
        title: "Slick Planks",
        description: "Missing a strike leaves your guard open, adding 20% to the next incoming hit.",
    },
    {
        id: "lock-current",
        venueId: "lock",
        effectId: "lock_current",
        title: "Canal Sway",
        description: "Tricks and feints hit 20% harder; standing still to brace costs 1 speed next round.",
    },
    {
        id: "print-ink",
        venueId: "print",
        effectId: "wet_ink",
        title: "Wet Ink",
        description: "Critical hits stain the defender, adding 15% damage taken on the following round.",
    },
    {
        id: "print-jam",
        venueId: "print",
        effectId: "press_jam",
        title: "Type-Case Jam",
        description: "Switching move kinds back-to-back grants +15% damage on the second swing.",
    },
    {
        id: "bay-ropes",
        venueId: "bay",
        effectId: "tight_ropes",
        title: "Tight Ropes",
        description: "Bracing rebounds cleanly, restoring 3 HP on every guarded round.",
    },
    {
        id: "bay-crate",
        venueId: "bay",
        effectId: "bay_crate",
        title: "Crate Corners",
        description: "Once rounds 5 to 7 hit the pocket, strikes and tricks deal 20% extra damage.",
    },
];

const CORNER_EDGES = [
    {
        id: "flask",
        name: "Cutman’s Flask",
        kind: "active",
        summary: "Corner call (1/series): recover 18 HP and shake off 1 point of speed fatigue.",
    },
    {
        id: "taunt",
        name: "Bucket Rattle",
        kind: "active",
        summary: "Corner call (1/series): break Pete’s guard and goad him into a reckless swing.",
    },
    {
        id: "bellringer",
        name: "Corner Bell",
        kind: "active",
        summary: "Corner call (1/series): snap Pete off-balance for 6 stun damage and +3 speed next round.",
    },
    {
        id: "wraps",
        name: "Lead-Taped Wraps",
        kind: "passive",
        summary: "Strikes deal 20% more damage in rounds 1 to 3; -1 starting speed.",
    },
    {
        id: "footwork",
        name: "Alley Shuffle",
        kind: "passive",
        summary: "Feints gain +15% accuracy and blunt Pete’s counter accuracy.",
    },
    {
        id: "sponge",
        name: "Cold Sponge",
        kind: "passive",
        summary: "Brace absorbs 65% of incoming damage instead of 45%.",
    },
    {
        id: "grit",
        name: "Second Wind",
        kind: "passive",
        summary: "Below 35% HP, all moves gain +15% accuracy and +15% critical chance.",
    },
    {
        id: "rosin",
        name: "Rosin Bucket",
        kind: "passive",
        summary: "Your first strike each round gains +15% accuracy and ignores slick-plank slips.",
    },
];

function drawCornerEdges(seed = 1) {
    const draw = randomFrom(Number(seed) >>> 0);
    const pool = [...CORNER_EDGES];
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(draw() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 3);
}

function buildFightBill(venueId = "boiler", peteIndexOrCustom = 0, seed = 1) {
    const draw = randomFrom(hash(`${venueId}|${seed}`));
    const venueRules = RING_RULES.filter((rule) => rule.venueId === venueId);
    const rulePool = venueRules.length ? venueRules : RING_RULES;
    const rule = rulePool[Math.floor(draw() * rulePool.length)];
    const pete = typeof peteIndexOrCustom === "object" && peteIndexOrCustom
        ? peteIndexOrCustom
        : PETE_ROSTER[((Number(peteIndexOrCustom) || 0) % PETE_ROSTER.length + PETE_ROSTER.length) % PETE_ROSTER.length];
    return {
        seed: Number(seed) >>> 0,
        venueId,
        pete,
        rule,
        edges: drawCornerEdges(hash(`${venueId}|${pete.id}|${seed}`)),
    };
}

function makeChallengerFromBill(bill, boutIndex = 0, adaptation = null) {
    const pete = bill?.pete || PETE_ROSTER[0];
    const baseStats = { ...pete.stats };
    if (adaptation?.statDelta) {
        for (const [stat, delta] of Object.entries(adaptation.statDelta)) {
            if (typeof baseStats[stat] === "number") baseStats[stat] = clamp(baseStats[stat] + delta, 1, 8);
        }
    }
    const seedNum = hash(`${bill?.seed || 1}|${pete.id}|${boutIndex}`);
    const maxHp = 52 + baseStats.guard * 4 + (seedNum % 8) + 4;
    const earlyQuirks = {
        speed: "Quick off the mark",
        shell: "Stubborn behind tight wraps",
        heavy: "Swings from the boots",
        counter: "Baits the lead hand",
        erratic: "Unpredictable tempo",
    };
    return {
        name: pete.name,
        title: pete.title,
        silhouette: pete.silhouette || "pigeon",
        visualLook: pete.visualLook,
        habit: pete.habit,
        line: pete.title,
        look: pete.visualLook,
        strength: pete.habit,
        weakness: adaptation?.summary || "Settling into the first bell.",
        quirk: boutIndex === 2 ? "Championship form · leaves nothing in the corner." : (earlyQuirks[pete.behaviour?.early] || "Basement regular"),
        stats: baseStats,
        moves: pete.moves.map((move) => ({ ...move })),
        behaviour: pete.behaviour || { early: "speed", late: "wild" },
        maxHp,
        hp: maxHp,
    };
}

const houseStyles = [
    {
        kit: "canal", title: "Canal Lock Pete", power: 7, speed: 3, guard: 5,
        look: "A lock keeper’s towel hangs off one shoulder. His oxblood gloves are still wet.",
        strength: "Plants his feet and throws a hook fit to shift a lock gate.",
        signature: { name: "Lock gate hook", kind: "trick" },
        jab: "Mooring jab", guardMove: "Towel tuck",
        tells: ["Both boots scrape the boards. He might be loading that hook.", "One glove comes up to wring his towel. There could be room inside."],
    },
    {
        kit: "roof", title: "Rooftop Pete", power: 5, speed: 7, guard: 3,
        look: "A green racing visor shades his beak. One trainer still has a chimney tile stuck to it.",
        strength: "Skips sideways along the ropes, then jabs on the way out.",
        signature: { name: "Chimney pot jab", kind: "strike" },
        jab: "Gutter step", guardMove: "Parapet duck",
        tells: ["His back heel lifts. He likes to jab off that foot.", "His trainer catches the bottom rope. Now might be the time to crowd him."],
    },
    {
        kit: "sunday", title: "Sunday Best Pete", power: 5, speed: 3, guard: 7,
        look: "A tweed flat cap, a buttoned waistcoat and white wraps pressed for the occasion.",
        strength: "Lets the first glove past his lapel and sends the bill by return.",
        signature: { name: "Sunday counter", kind: "trick" },
        jab: "Buttonhole jab", guardMove: "Lapel guard",
        tells: ["His cap dips and his back wing draws level. Watch for the counter.", "He smooths his lapel with both wings. That leaves a gap, if you fancy it."],
    },
];

function makeChallenger(rumour = CORNER_RUMOURS[0], seed = 0, ticket = null) {
    const activeRumour = rumour || CORNER_RUMOURS[0];
    const defaultPreset = {
        title: "Crumb-Drunk Pete",
        power: 5, speed: 6, guard: 4,
        flaw: "Cannot resist the crinkle of greasy chip wrappers.",
        moves: [{ name: "Crumb flurry", kind: "strike" }, { name: "Wing tax", kind: "trick" }, { name: "Hop back", kind: "brace" }],
    };
    const preset = activeRumour.preset || defaultPreset;
    const seedNum = hash(`${activeRumour.id}|${seed}`);
    const staminaRoll = (seedNum % 9) + 4;
    const maxHp = 50 + preset.guard * 4 + staminaRoll;
    if (ticket) {
        const draw = randomFrom(ticket.seed);
        const first = Math.floor(draw() * houseStyles.length);
        const direction = draw() < 0.5 ? 1 : 2;
        const style = houseStyles[(first + seed * direction) % houseStyles.length];
        const scout = randomFrom(hash(`${ticket.seed}|${seed}|corner`));
        const intent = scout() < 0.5 ? 0 : 1;
        const followsTell = scout() < 0.72;
        const stats = { power: style.power, speed: style.speed, guard: style.guard };
        const hp = 50 + stats.guard * 4 + Math.floor(scout() * 9) + 4;
        return {
            name: "Pigeon Pete", title: style.title, kit: style.kit, look: style.look,
            line: style.title, strength: style.strength, weakness: activeRumour.clue, quirk: preset.flaw,
            stats, maxHp: hp, hp,
            tell: style.tells[intent],
            tellCall: intent === 0 ? "brace" : "push",
            cornerMove: followsTell ? intent * 2 : (1 - intent) * 2,
            moves: [style.signature, { name: style.jab, kind: "strike" }, { name: style.guardMove, kind: "brace" }],
        };
    }
    return {
        name: "Pigeon Pete",
        title: preset.title,
        line: "The cellar champion · undefeated in the alleyway circuit",
        look: "A scruffy street pigeon birdman in green track shorts, scarred beak, taped wing knuckles",
        strength: "Cobblestone grit and lightning wing-hooks.",
        weakness: activeRumour.clue,
        quirk: preset.flaw,
        stats: { power: preset.power, speed: preset.speed, guard: preset.guard },
        moves: preset.moves,
        maxHp,
        hp: maxHp,
    };
}

const PETE_TAGLINES = [
    "LOCAL MENACE · EST. TUESDAY",
    "CRUMB MAGNATE · 14 FIGHTS UNDEFEATED",
    "GUTTER EMPEROR · UNPAID FINES",
    "SQUARE MILE TYRANT · NO WEIGH-IN",
    "COBBLESTONE TERROR · SHARP BEAK",
    "FEATHERWEIGHT DICTATOR · 0 TAXES",
    "CHIP BIN BARON · ZERO REMORSE",
    "STATUE CLIMBER · SELF-APPOINTED",
    "BREADCRUMB BANDIT · STILL HUNGRY",
    "BUS STOP BOSS · NO TICKET",
    "LAMPPOST LORD · RENT FREE",
    "STALE BREAD SCHOLAR · CRUMBS OVER CASH",
    "SEAGULL SLAYER · ALLEGEDLY",
    "FLAPPY HEAVYWEIGHT · SKIPS LEG DAY",
    "PAVEMENT PROFESSOR · BITES FIRST",
    "RAINY DAY ROYALTY · ALWAYS DAMP",
    "PIGEONHOLED · NOT FOR LONG",
];

const HOME_TAGLINES = [
    "HAND-CUT CONTENDER · BAD IDEAS",
    "TAPED KNUCKLES · NO REGRETS",
    "BASEMENT WILDCARD · DEBT-FREE",
    "CHIP SHOP REGULAR · UNTESTED",
    "ROUND FOUR SPECIALIST · RAW GRIT",
    "FLAT CAP & BANDAGES · READY",
    "TEA BREAK ASSASSIN · BACK BY FIVE",
    "DRESSING GOWN DESTROYER · HALF AWAKE",
    "CAR PARK CHAMPION · PAID FOR 2 HOURS",
    "ONE-LINER LEGEND · NO SECOND DRAFT",
    "CORNER SHOP KNIGHT · EXACT CHANGE",
    "SUNDAY LEAGUE HERO · KNEES GONE",
    "BORROWED GLOVES · BIG HOPES",
    "SELF-FUNDED UNDERDOG · NO SPONSORS",
    "LAST MINUTE ENTRY · FIRST CLASS NERVES",
    "WELL-READ UNDERDOG · ONE LINE ONLY",
    "SPARE KEY HOLDER · EVERYONE'S NEIGHBOUR",
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function hash(value) {
    let result = 2166136261;
    for (const char of value) result = Math.imul(result ^ char.codePointAt(0), 16777619);
    return result >>> 0;
}

function randomFrom(seed) {
    let value = seed;
    return () => {
        value += 0x6d2b79f5;
        let next = value;
        next = Math.imul(next ^ (next >>> 15), next | 1);
        next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
        return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
    };
}

function fighterName(line) {
    const words = line.match(/[\p{L}\p{N}']+/gu) ?? [];
    const filler = new Set(["a", "an", "the", "my", "who", "that", "with", "from", "before", "after", "and", "then", "of", "in", "on"]);
    const name = words.filter((word) => !filler.has(word.toLocaleLowerCase("en-GB")))
        .slice(0, 3)
        .map((word) => {
            const readable = word.toLocaleLowerCase("en-GB");
            return readable[0].toLocaleUpperCase("en-GB") + readable.slice(1);
        })
        .join(" ");
    return name || "The Unknown";
}

function fighterLean(line) {
    const signals = [
        [/\b(heavy|strong|giant|brute|tank|hammer|massive|stout)\b/i, "power"],
        [/\b(fast|quick|light|ghost|sprint|slippery|blink|wind)\b/i, "speed"],
        [/\b(shield|armou?r|stone|iron|wall|shell|brick|sturdy)\b/i, "guard"],
    ];
    return signals.find(([pattern]) => pattern.test(line))?.[1] ?? "speed";
}

function makeFighter(line, rumour = null) {
    const lean = fighterLean(line);
    const stats = { power: 5, speed: 5, guard: 5 };
    stats[lean] += 2;
    for (const stat of Object.keys(stats)) if (stat !== lean) stats[stat] -= 1;
    const words = line.match(/[\p{L}\p{N}']+/gu) ?? [];
    const specificity = clamp(Math.floor(new Set(words.map((word) => word.toLocaleLowerCase("en-GB"))).size / 4), 0, 3);
    const hasExploit = Boolean(rumour?.pattern?.test(line));
    const weakness = /\b(only|unless|afraid|scared|hates?|cannot|can't)\b/i.test(line) ? "A very specific problem" : "A short attention span";
    const strength = hasExploit ? (rumour.strength ?? "Spotted the flaw") : ({ power: "Heavy hands", speed: "Too quick to pin", guard: "A walking wall" })[lean];
    const quirk = /\b(polite|sorry|apolog|retired|haunted|tiny|very)\b/i.test(line) ? "A strange little habit" : "Hears the crowd";
    const leanMoves = {
        power: [{ name: "Cellar haymaker", kind: "strike" }, { name: "Shoulder feint", kind: "feint" }, { name: "Heavy shell", kind: "brace" }],
        speed: [{ name: "Snapping jab", kind: "strike" }, { name: "Step-around trick", kind: "trick" }, { name: "Slip and tuck", kind: "brace" }],
        guard: [{ name: "Counter hook", kind: "strike" }, { name: "Rope bait", kind: "feint" }, { name: "Iron elbow wall", kind: "brace" }],
    };
    const moves = hasExploit ? rumour.moves : leanMoves[lean];
    const seedNum = hash(`${line}|${rumour?.id || "home"}`);
    const staminaRoll = (seedNum % 11) + 2;
    const maxHp = 48 + stats.guard * 4 + staminaRoll;
    return {
        name: fighterName(line),
        line,
        stats,
        maxHp,
        hp: maxHp,
        specificity,
        hasCrisps: hasExploit,
        hasExploit,
        strength,
        weakness,
        quirk,
        moves,
        look: "A hand-cut contender in taped gloves and a jacket that has seen things.",
    };
}

function restoreFighter(value, line, rumour = CORNER_RUMOURS[0]) {
    if (!value || typeof value !== "object") return makeFighter(line, rumour);
    const clean = (text, fallback, limit) => {
        if (typeof text !== "string") return fallback;
        const normalized = text.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
        if (!normalized) return fallback;
        if (normalized.length <= limit) return normalized;
        const sliced = normalized.slice(0, limit);
        const lastSpace = sliced.lastIndexOf(" ");
        return (lastSpace > limit * 0.65 ? sliced.slice(0, lastSpace) : sliced).trim() || fallback;
    };
    const readable = (text, fallback, limit) => {
        const val = clean(text, fallback, limit);
        return val === val.toLocaleUpperCase("en-GB")
            ? val.toLocaleLowerCase("en-GB").replace(/(^|\s)\p{L}/gu, (letter) => letter.toLocaleUpperCase("en-GB"))
            : val;
    };
    const stats = Object.fromEntries(["power", "speed", "guard"].map((key) => [key, clamp(Number(value.stats?.[key]) || 1, 1, 8)]));
    while (stats.power + stats.speed + stats.guard > 15) {
        const largest = Object.keys(stats).sort((a, b) => stats[b] - stats[a])[0];
        if (stats[largest] <= 1) break;
        stats[largest] -= 1;
    }
    while (stats.power + stats.speed + stats.guard < 15) {
        const smallest = Object.keys(stats).sort((a, b) => stats[a] - stats[b])[0];
        if (stats[smallest] >= 8) break;
        stats[smallest] += 1;
    }
    const defaults = makeFighter(line, rumour);
    const moves = Array.isArray(value.moves) ? value.moves.slice(0, 3).map((move, index) => ({
        name: readable(move?.name, defaults.moves[index]?.name ?? "Body shot", 36),
        kind: ["strike", "trick", "feint", "brace"].includes(move?.kind) ? move.kind : "strike",
    })) : defaults.moves;
    while (moves.length < 3) moves.push(defaults.moves[moves.length]);
    const hasExploit = value.hasExploit === true || value.hasCrisps === true || Boolean(rumour?.pattern?.test(line));
    const maxHp = Number(value.maxHp) || defaults.maxHp;
    return {
        ...defaults,
        name: readable(value.name, defaults.name, 36),
        line,
        look: readable(value.look, defaults.look, 240),
        strength: readable(value.strength, defaults.strength, 180),
        weakness: readable(value.weakness, defaults.weakness, 180),
        quirk: readable(value.quirk, defaults.quirk, 180),
        stats,
        maxHp,
        hp: maxHp,
        specificity: clamp(Number(value.specificity) || 0, 0, 3),
        hasCrisps: hasExploit,
        hasExploit,
        moves,
    };
}

function combatant(fighter, isHome) {
    const maxHp = Number(fighter.maxHp) || (56 + fighter.stats.guard * 4);
    return {
        ...fighter,
        stats: { ...fighter.stats },
        isHome,
        baseSpeed: fighter.stats.speed,
        maxHp,
        hp: maxHp,
        guardUp: false,
        cornerCalled: false,
    };
}

function narrate(actor, target, move, kind, damage, critical, counter, activeRumour, random = Math.random) {
    if (kind === "brace") {
        const lines = [
            `${actor.name} anchors down behind ${move}. ${target.name} has to reset the angle.`,
            `${actor.name} sets a heavy guard with ${move}. Nothing getting through cleanly.`,
            `${actor.name} uses ${move}. ${target.name} probes but finds only elbows and gloves.`,
        ];
        return lines[Math.floor(random() * lines.length)];
    }
    if (kind === "feint") {
        if (damage) {
            const lines = [
                `${actor.name} sells ${move} completely. ${target.name} buys it at full price.`,
                `${actor.name} disguises ${move} smoothly. ${target.name} bites and leaves an opening.`,
                `${actor.name} fakes ${move} and steps inside. ${target.name} looks the wrong way.`,
            ];
            return lines[Math.floor(random() * lines.length)];
        }
        const lines = [
            `${actor.name} tries ${move}. ${target.name} stays patient and doesn’t flinch.`,
            `${actor.name} shows ${move}, but ${target.name} reads the deception calmly.`,
        ];
        return lines[Math.floor(random() * lines.length)];
    }
    if (!damage) {
        const lines = [
            `${actor.name} swings with ${move}. ${target.name} slips out of range.`,
            `${actor.name} uncorks ${move}, but ${target.name} bobs cleanly under the breeze.`,
            `${target.name} times the distance perfectly and steps around ${actor.name}’s ${move}.`,
            `${actor.name} overextends on ${move}. ${target.name} lets the leather pass harmlessly.`,
            `${actor.name} launches ${move}, but only catches cellar draught.`,
        ];
        return lines[Math.floor(random() * lines.length)];
    }
    if (counter) {
        return activeRumour?.counterText ? activeRumour.counterText(actor) : `${actor.name} exploits the secret flaw. Pete forgets the entire sport.`;
    }
    if (critical) {
        const lines = [
            `${actor.name} catches ${target.name} clean with ${move}. The front row scrambles for cover.`,
            `${actor.name} detonates a vicious ${move}! ${target.name} spins like a top on the cobbles.`,
            `${actor.name} connects flush with ${move}. That shot echoed off the cellar beams.`,
            `${actor.name} lands ${move} with monstrous force. The referee winces in disbelief.`,
        ];
        return lines[Math.floor(random() * lines.length)];
    }
    const lines = [
        `${actor.name} lands ${move}. The crowd roars in approval.`,
        `${actor.name} steps inside and drives ${move} home on ${target.name}.`,
        `${actor.name} connects with ${move}. Chalk dust flies off ${target.name}.`,
        `${actor.name} snaps ${move} right through ${target.name}’s guard.`,
        `${actor.name} times ${move} to perfection and scores to the ribs.`,
        `${actor.name} catches ${target.name} off-balance with ${move}.`,
    ];
    return lines[Math.floor(random() * lines.length)];
}

function attack(actor, target, moveData, random, round, activeRumour) {
    const move = moveData.name;
    const kind = moveData.kind;
    if (kind === "brace") {
        actor.guardUp = true;
        return {
            actor: actor.name,
            target: target.name,
            isHome: actor.isHome,
            move,
            damage: 0,
            critical: false,
            counter: false,
            text: narrate(actor, target, move, kind, 0, false, false, activeRumour, random),
            round,
            homeHp: actor.isHome ? actor.hp : target.hp,
            awayHp: actor.isHome ? target.hp : actor.hp,
            homeMaxHp: actor.isHome ? actor.maxHp : target.maxHp,
            awayMaxHp: actor.isHome ? target.maxHp : actor.maxHp,
            homeSpeed: actor.isHome ? actor.stats.speed : target.stats.speed,
            awaySpeed: actor.isHome ? target.stats.speed : actor.stats.speed,
        };
    }
    const opening = target.kit === "roof" && target.lastMove === "strike" ? 0.08 : 0;
    const lateDistraction = actor.ticket?.counterRound === 6 && round === 6;
    const timing = 0.69 + (actor.stats.speed - target.stats.speed) * 0.025 + opening;
    const hitChance = lateDistraction ? clamp(timing - 0.14, 0.45, 0.9) : clamp(timing, 0.5, 0.9);
    const hit = random() < hitChance;
    const critical = hit && random() < 0.04 + (actor.specificity || 0) * 0.025;
    const prepared = actor.isHome && (actor.hasExploit || actor.hasCrisps);
    const counter = prepared && (!actor.ticket || actor.ticket.counterRound === round);
    const tactic = actor.isHome && round === 4 && !actor.cornerCalled ? actor.tactic : "";
    const moveScale = kind === "trick" ? 1.25 : kind === "feint" ? 0.75 : 1;
    let tacticScale = 1;
    if (tactic) {
        actor.cornerCalled = true;
        if (tactic === "push") {
            tacticScale = actor.ticket ? 1.35 : 1.2;
            if (actor.ticket?.adapts && actor.ticket.wary) tacticScale += 0.12;
        }
        if (tactic === "gamble") tacticScale = actor.ticket
            ? (random() < 0.45 ? 1.9 : 0.45)
            : (random() < 0.35 ? 1.6 : 0.6);
    }
    let damage = hit ? Math.round((6 + actor.stats.power + random() * 4) * moveScale * tacticScale * (counter ? 1.25 : 1) * (critical ? 1.5 : 1)) : 0;
    if (target.guardUp && !(counter && actor.ticket && !actor.ticket.wary)) damage = Math.round(damage * 0.55);
    if (counter && actor.ticket?.wary) damage = Math.round(damage * 0.85);
    if (actor.kit === "sunday" && moveData === actor.moves[0] && target.lastMove === "strike") damage = Math.round(damage * 1.15);
    if (target.isHome && target.tactic === "push" && round === 4) damage = Math.round(damage * 1.2);
    if (target.isHome && target.tactic === "brace" && round === 4) damage = Math.round(damage * 0.7);
    target.hp = Math.max(0, target.hp - damage);
    actor.guardUp = false;
    return {
        actor: actor.name,
        target: target.name,
        isHome: actor.isHome,
        move,
        damage,
        critical,
        counter: Boolean(counter && damage > 0),
        text: counter && actor.ticket && !damage ? "Pete spots the distraction and hops clear. The chance has gone."
            : narrate(actor, target, move, kind, damage, critical, counter, activeRumour, random),
        round,
        homeHp: actor.isHome ? actor.hp : target.hp,
        awayHp: actor.isHome ? target.hp : actor.hp,
        homeMaxHp: actor.isHome ? actor.maxHp : target.maxHp,
        awayMaxHp: actor.isHome ? target.maxHp : actor.maxHp,
        homeSpeed: actor.isHome ? actor.stats.speed : target.stats.speed,
        awaySpeed: actor.isHome ? target.stats.speed : actor.stats.speed,
    };
}

const MAX_ROUNDS = 7;

function simulateFight(line, tactic = "push", rematch = 0, fighterProfile = null, rumour = CORNER_RUMOURS[0], ticket = null) {
    const activeRumour = rumour || CORNER_RUMOURS[0];
    const profile = fighterProfile || makeFighter(line, activeRumour);
    const boutSeed = `${line}|pigeon-pete|${rematch}|${activeRumour.id}`;
    const random = randomFrom(hash(ticket ? `${boutSeed}|${ticket.seed}` : boutSeed));
    const home = combatant(profile, true);
    home.tactic = tactic;
    home.ticket = ticket;
    const away = combatant(makeChallenger(activeRumour, rematch, ticket), false);
    const log = [];

    for (let round = 1; round <= MAX_ROUNDS && home.hp > 0 && away.hp > 0; round++) {
        // Dynamic fatigue after round 3 and when wounded
        if (round >= 4) {
            home.stats.speed = Math.max(2, home.baseSpeed - (home.hp < home.maxHp * 0.4 ? 2 : 1));
            away.stats.speed = Math.max(2, away.baseSpeed - (away.hp < away.maxHp * 0.4 ? 2 : 1));
        }

        const first = home.stats.speed + random() * 4 >= away.stats.speed + random() * 4 ? home : away;
        const second = first === home ? away : home;
        for (const actor of [first, second]) {
            const target = actor === home ? away : home;
            let move = actor.moves[Math.floor(random() * actor.moves.length)];
            if (ticket && round === 4 && actor === away) move = away.moves[away.cornerMove];
            if (ticket && round === 4 && actor === home && move.kind === "brace" && ["push", "gamble"].includes(tactic)) {
                move = home.moves.find((option) => option.kind !== "brace") ?? { name: "Corner jab", kind: "strike" };
            }
            if (ticket?.counterRound === round && actor === home && (home.hasExploit || home.hasCrisps)) {
                move = { name: "Corner distraction", kind: "trick" };
            }
            log.push(attack(actor, target, move, random, round, activeRumour));
            actor.lastMove = move.kind;
            if (home.hp <= 0 || away.hp <= 0) break;
        }
    }

    // Sudden-death tie breaker if neither is KO'd and HP is close after round 7
    const homePctInitial = home.hp / home.maxHp;
    const awayPctInitial = away.hp / away.maxHp;
    const isTiedOrClose = home.hp > 0 && away.hp > 0 && Math.abs(homePctInitial - awayPctInitial) <= 0.14;

    if (isTiedOrClose) {
        const tieRound = 8;
        const first = home.stats.speed + random() * 4 >= away.stats.speed + random() * 4 ? home : away;
        const second = first === home ? away : home;
        for (const actor of [first, second]) {
            const target = actor === home ? away : home;
            const move = actor.moves[0] ?? { name: "Desperation strike", kind: "strike" };
            const tieEvent = attack(actor, target, move, random, tieRound, activeRumour);
            tieEvent.text = `[SUDDEN DEATH] ${tieEvent.text}`;
            log.push(tieEvent);
            if (home.hp <= 0 || away.hp <= 0) break;
        }
    }

    let winner;
    let verdict;
    const hadTieBreaker = log.some((e) => e.round === 8);
    if (home.hp <= 0) {
        winner = away;
        verdict = hadTieBreaker ? "SUDDEN-DEATH KNOCKOUT" : "KNOCKOUT";
    } else if (away.hp <= 0) {
        winner = home;
        verdict = hadTieBreaker ? "SUDDEN-DEATH KNOCKOUT" : "KNOCKOUT";
    } else {
        const homePct = home.hp / home.maxHp;
        const awayPct = away.hp / away.maxHp;
        if (Math.abs(homePct - awayPct) >= 0.04) {
            winner = homePct > awayPct ? home : away;
            verdict = hadTieBreaker ? "TIE-BREAKER DECISION" : "UNANIMOUS DECISION";
        } else {
            const homeDamage = log.filter((e) => e.isHome).reduce((sum, e) => sum + e.damage, 0);
            const awayDamage = log.filter((e) => !e.isHome).reduce((sum, e) => sum + e.damage, 0);
            if (homeDamage !== awayDamage) {
                winner = homeDamage > awayDamage ? home : away;
                verdict = hadTieBreaker ? "TIE-BREAKER DECISION" : "SPLIT DECISION";
            } else {
                winner = homeDamage >= awayDamage ? home : away;
                verdict = hadTieBreaker ? "TIE-BREAKER DECISION" : "UNDERGROUND VERDICT";
            }
        }
    }

    return {
        fighter: home,
        challenger: away,
        winner: winner.name,
        won: winner === home,
        rounds: log.at(-1)?.round ?? 0,
        verdict,
        log,
    };
}

const CORNER_READS = {
    "Winding Up": {
        expectedKind: "strike",
        hint: "plants his back boot and cocks the heavy glove. Brace or beat him to it.",
    },
    "Shelled Up": {
        expectedKind: "brace",
        hint: "locks both elbows tight across his chin. Feints or tricks prise him open.",
    },
    Rattled: {
        expectedKind: "feint",
        hint: "footwork goes ragged and wide. A straight strike lands clean.",
    },
    "Counter-Ready": {
        expectedKind: "trick",
        hint: "baits your lead hand for a snap return. Tricks or a patient guard break his tempo.",
    },
    Desperate: {
        expectedKind: "strike",
        hint: "drops all caution and swings from the heels. Keep your guard high.",
    },
};

function getPeteCornerRead(pete, round, state = {}, adaptation = null) {
    const hpRatio = state.peteHpRatio ?? 1;
    const behaviour = pete?.behaviour || { early: "speed", late: "wild" };
    let mood;
    if (hpRatio < 0.36) {
        mood = "Desperate";
    } else if (round <= 3 && adaptation?.tag === "Iron Shell") {
        mood = "Shelled Up";
    } else if (round <= 3 && adaptation?.tag === "Wary Eyes") {
        mood = "Counter-Ready";
    } else if (round <= 3 && adaptation?.tag === "Cocky Champion") {
        mood = "Winding Up";
    } else {
        const phaseTrait = round <= 3 ? behaviour.early : behaviour.late;
        mood = ({
            shell: "Shelled Up",
            counter: "Counter-Ready",
            heavy: "Winding Up",
            erratic: "Rattled",
            rattled: "Rattled",
            wild: "Desperate",
            gassed: "Rattled",
            speed: round >= 4 ? "Rattled" : "Winding Up",
        })[phaseTrait] || "Winding Up";
    }
    const detail = CORNER_READS[mood];
    return {
        mood,
        expectedKind: detail.expectedKind,
        tell: `${pete?.name || "Pete"} ${detail.hint}`,
    };
}

function deriveAdaptation(prevBout, prevAdaptation = null) {
    const nextBoutIndex = prevAdaptation ? Math.min(2, (prevAdaptation.boutIndex || 1) + 1) : 1;
    const counts = { strike: 0, feint: 0, trick: 0, brace: 0 };
    for (const event of prevBout?.log || []) {
        if (event.isHome && !event.edgeEvent && event.moveKind && counts[event.moveKind] !== undefined) {
            counts[event.moveKind] += 1;
        }
    }
    const dominantKind = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "strike";
    if (nextBoutIndex >= 2) {
        return prevBout?.won
            ? {
                boutIndex: 2,
                tag: "Cornered Championship",
                statDelta: { speed: 1, guard: -1 },
                preferredKind: "strike",
                waryOf: dominantKind,
                summary: "Cornered in the decider; steps inside fast and chases a knockout.",
            }
            : {
                boutIndex: 2,
                tag: "All-In Championship",
                statDelta: { power: 1, guard: -1 },
                preferredKind: "strike",
                waryOf: dominantKind,
                summary: "All-in for the Odd Belt; swings heavy to close out the series.",
            };
    }
    if (prevBout?.won && (dominantKind === "feint" || dominantKind === "trick")) {
        return {
            boutIndex: 1,
            tag: "Wary Eyes",
            statDelta: { speed: 1, power: -1 },
            preferredKind: "trick",
            waryOf: dominantKind,
            summary: "Wary of tricks after bout 1; keeps his eyes on your lead hand.",
        };
    }
    if (prevBout?.won) {
        return {
            boutIndex: 1,
            tag: "Iron Shell",
            statDelta: { guard: 1, speed: -1 },
            preferredKind: "brace",
            waryOf: "strike",
            summary: "Tucks deeper behind his guard after taking heavy leather in bout 1.",
        };
    }
    return {
        boutIndex: 1,
        tag: "Cocky Champion",
        statDelta: { power: 1, guard: -1 },
        preferredKind: "strike",
        waryOf: null,
        summary: "Feeling cocky after bout 1; swings harder and leaves gaps upstairs.",
    };
}

function isGoodCornerCounter(moveKind, mood) {
    if (mood === "Shelled Up") return moveKind === "feint" || moveKind === "trick";
    if (mood === "Winding Up" || mood === "Desperate") return moveKind === "brace" || moveKind === "trick";
    if (mood === "Rattled") return moveKind === "strike";
    if (mood === "Counter-Ready") return moveKind === "trick" || moveKind === "brace";
    return false;
}

function makeBillLogEntry(actor, target, move, kind, damage, critical, text, round, home, away, extra = {}) {
    return {
        actor: actor.name,
        target: target.name,
        isHome: actor.isHome,
        move,
        moveKind: kind,
        damage,
        critical,
        counter: Boolean(extra.counter),
        edgeEvent: Boolean(extra.edgeEvent),
        braceHeal: extra.braceHeal || 0,
        text,
        round,
        homeHp: home.hp,
        awayHp: away.hp,
        homeMaxHp: home.maxHp,
        awayMaxHp: away.maxHp,
        homeSpeed: home.stats.speed,
        awaySpeed: away.stats.speed,
    };
}

function resolveBillAttack(actor, target, moveData, random, round, bill, home, away, context = {}) {
    const effectId = bill?.rule?.effectId || "";
    const edgeBase = actor.isHome ? actor.edgeBase : null;
    const targetEdgeBase = target.isHome ? target.edgeBase : null;
    const move = moveData.name;
    const kind = moveData.kind;

    if (kind === "brace") {
        actor.guardUp = true;
        let braceHeal = 0;
        if (effectId === "tight_ropes") {
            braceHeal = Math.min(3, actor.maxHp - actor.hp);
            actor.hp += braceHeal;
        }
        if (effectId === "lock_current") actor.speedPenalty = 1;
        const suffix = braceHeal > 0 ? ` Tight ropes rebound for +${braceHeal} HP.` : "";
        return makeBillLogEntry(
            actor,
            target,
            move,
            kind,
            0,
            false,
            narrate(actor, target, move, kind, 0, false, false, null, random) + suffix,
            round,
            home,
            away,
            { braceHeal },
        );
    }

    let acc = 0.70 + (actor.stats.speed - target.stats.speed) * 0.025;
    if (effectId === "echo_vault" && kind === "feint") acc += 0.15;
    if (effectId === "arch_ambush" && context.isFirstInRound) acc += 0.10;
    if (edgeBase === "footwork" && kind === "feint") acc += 0.15;
    if (edgeBase === "grit" && actor.hp < actor.maxHp * 0.35) acc += 0.15;
    if (edgeBase === "rosin" && kind === "strike" && !actor.usedRosinRound) {
        acc += 0.15;
        actor.usedRosinRound = true;
    }
    if (targetEdgeBase === "footwork" && !actor.isHome && context.mood === "Counter-Ready") acc -= 0.10;
    if (actor.unsettled) {
        acc -= 0.12;
        actor.unsettled = false;
    }
    if (actor.forcedReckless) acc -= 0.15;

    const hit = random() < clamp(acc, 0.42, 0.94);
    let critChance = 0.05 + (actor.specificity || 0) * 0.025;
    if (effectId === "arch_ambush" && context.isFirstInRound) critChance += 0.15;
    if (edgeBase === "grit" && actor.hp < actor.maxHp * 0.35) critChance += 0.15;
    const critical = hit && random() < critChance;

    const moveScale = kind === "trick" ? 1.2 : kind === "feint" ? 0.8 : 1;
    let dmg = hit ? (6 + actor.stats.power + random() * 4) * moveScale * (critical ? 1.5 : 1) : 0;

    if (hit) {
        if (effectId === "steam_vent" && kind === "strike") dmg *= 1.15;
        if (effectId === "boiler_pressure" && round <= 2) actor.steamCharged = true;
        if (effectId === "boiler_pressure" && round === 3 && actor.steamCharged) {
            dmg *= 1.2;
            actor.steamCharged = false;
        }
        if (effectId === "lock_current" && (kind === "trick" || kind === "feint")) dmg *= 1.2;
        if (effectId === "press_jam" && actor.lastMove && actor.lastMove !== kind) dmg *= 1.15;
        if (effectId === "bay_crate" && round >= 5 && (kind === "strike" || kind === "trick")) dmg *= 1.2;
        if (edgeBase === "wraps" && kind === "strike" && round <= 3) dmg *= 1.2;
        if (context.counterRead) dmg *= 1.22;
        if (target.slipped) {
            dmg *= 1.2;
            target.slipped = false;
        }
        if (target.stained) {
            dmg *= 1.15;
            target.stained = false;
        }
        if (target.forcedReckless) {
            dmg *= 1.2;
        }
        if (target.guardUp) {
            const pierceGuard = (kind === "feint" || kind === "trick") && context.counterRead;
            if (!pierceGuard) {
                dmg *= targetEdgeBase === "sponge" ? 0.35 : 0.55;
            }
        }
        if (effectId === "echo_vault" && kind === "feint") target.unsettled = true;
        if (effectId === "wet_ink" && critical) target.stained = true;
    } else if (effectId === "slick_planks" && kind === "strike" && edgeBase !== "rosin") {
        actor.slipped = true;
    }

    const finalDamage = hit ? Math.max(1, Math.round(dmg)) : 0;
    target.hp = Math.max(0, target.hp - finalDamage);
    actor.guardUp = false;

    const text = narrate(actor, target, move, kind, finalDamage, critical, false, null, random);
    return makeBillLogEntry(actor, target, move, kind, finalDamage, critical, text, round, home, away, {
        counter: Boolean(hit && context.counterRead),
    });
}

function resolveActiveEdgeTurn(home, away, edge, round, log) {
    if (edge.baseId === "flask") {
        const heal = Math.min(18, home.maxHp - home.hp);
        home.hp += heal;
        home.fatigueClear = 1;
        log.push(makeBillLogEntry(
            home,
            away,
            edge.name,
            "brace",
            0,
            false,
            `${home.name} drinks from ${edge.name}, recovering ${heal} HP and clearing a step of fatigue.`,
            round,
            home,
            away,
            { edgeEvent: true },
        ));
    } else if (edge.baseId === "taunt") {
        away.guardUp = false;
        away.forcedReckless = true;
        log.push(makeBillLogEntry(
            home,
            away,
            edge.name,
            "trick",
            0,
            false,
            `${home.name} springs ${edge.name}! ${away.name} drops his guard and rushes in recklessly.`,
            round,
            home,
            away,
            { edgeEvent: true },
        ));
    } else if (edge.baseId === "bellringer") {
        const stun = Math.min(6, away.hp);
        away.hp = Math.max(0, away.hp - stun);
        home.speedBoost = 3;
        log.push(makeBillLogEntry(
            home,
            away,
            edge.name,
            "trick",
            stun,
            false,
            `${home.name} rings ${edge.name}, snapping ${away.name} off-balance for ${stun} stun damage!`,
            round,
            home,
            away,
            { edgeEvent: true },
        ));
    }
}

function simulateBillFight(fighterProfile, bill, options = {}) {
    const boutIndex = options.boutIndex || 0;
    const adaptation = options.adaptation || null;
    const phaseCalls = options.phaseCalls || {};
    const billEdges = bill?.edges || [];
    const activeEdgeObj = billEdges.find((item) => item.id === options.edgeId)
        || CORNER_EDGES.find((item) => item.id === options.edgeId)
        || CORNER_EDGES[0];
    const edgeBaseId = activeEdgeObj.baseId || activeEdgeObj.id;

    const home = combatant(fighterProfile, true);
    home.edgeBase = edgeBaseId;
    if (edgeBaseId === "wraps") home.baseSpeed = Math.max(1, home.baseSpeed - 1);
    home.stats.speed = home.baseSpeed;

    const away = combatant(makeChallengerFromBill(bill, boutIndex, adaptation), false);
    const log = [];
    const reads = {};
    let edgeSpent = Boolean(options.edgeSpent);
    let activePhaseCall = null;

    for (let round = 1; round <= MAX_ROUNDS && home.hp > 0 && away.hp > 0; round++) {
        const pauseRound = round === 2 || round === 4 || round === 6;
        const phaseKey = round <= 1
            ? "open"
            : round <= 3
                ? (phaseCalls[2] || "auto")
                : round <= 5
                    ? (phaseCalls[4] || "auto")
                    : (phaseCalls[6] || "auto");
        const roundRand = randomFrom(hash(`${bill?.seed || 1}|${boutIndex}|r${round}|${phaseKey}`));

        const fatigueDrop = (round >= 4 ? (bill?.rule?.effectId === "steam_vent" ? 2 : 1) : 0);
        const computeBillSpeed = (fighter, extraClear = 0) => {
            const woundDrop = fighter.hp < fighter.maxHp * 0.4 ? 1 : 0;
            const netFatigue = Math.max(0, fatigueDrop + woundDrop - extraClear);
            return Math.max(1, fighter.baseSpeed - netFatigue + (fighter.speedBoost || 0) - (fighter.speedPenalty || 0));
        };
        home.stats.speed = computeBillSpeed(home, home.fatigueClear || 0);
        away.stats.speed = computeBillSpeed(away, 0);
        home.speedBoost = 0;
        home.speedPenalty = 0;
        away.speedPenalty = 0;
        home.usedRosinRound = false;

        let currentRead = null;
        if (pauseRound) {
            currentRead = getPeteCornerRead(away, round, {
                peteHpRatio: away.hp / away.maxHp,
                playerHpRatio: home.hp / home.maxHp,
                peteLastKind: away.lastMove,
            }, adaptation);
            reads[round] = currentRead;
            activePhaseCall = phaseCalls[round] || null;
        }

        let edgeTriggeredThisRound = false;
        if (pauseRound && activePhaseCall === "edge" && !edgeSpent && activeEdgeObj.kind === "active") {
            edgeSpent = true;
            edgeTriggeredThisRound = true;
            resolveActiveEdgeTurn(home, away, { ...activeEdgeObj, baseId: edgeBaseId }, round, log);
            home.stats.speed = computeBillSpeed(home, home.fatigueClear || 0);
            home.speedBoost = 0;
            if (log.length > 0) log[log.length - 1].homeSpeed = home.stats.speed;
            if (away.hp <= 0) break;
        }

        const first = home.stats.speed + roundRand() * 4 >= away.stats.speed + roundRand() * 4 ? home : away;
        const second = first === home ? away : home;

        for (const actor of [first, second]) {
            const target = actor === home ? away : home;
            let move;
            let counterRead = false;

            if (actor === home) {
                if (pauseRound && !edgeTriggeredThisRound && /^move-[012]$/.test(activePhaseCall || "")) {
                    const idx = Number(activePhaseCall.slice(-1));
                    move = home.moves[idx] || home.moves[0];
                    counterRead = Boolean(currentRead && isGoodCornerCounter(move.kind, currentRead.mood));
                } else if (!pauseRound && /^move-[012]$/.test(activePhaseCall || "") && roundRand() < 0.55) {
                    const idx = Number(activePhaseCall.slice(-1));
                    move = home.moves[idx] || home.moves[0];
                } else {
                    move = home.moves[Math.floor(roundRand() * home.moves.length)];
                }
            } else if (away.forcedReckless) {
                move = away.moves.find((item) => item.kind === "strike")
                    || away.moves.find((item) => item.kind !== "brace")
                    || away.moves[0];
            } else {
                const readKind = currentRead?.expectedKind || adaptation?.preferredKind;
                if (readKind && (pauseRound || roundRand() < 0.45)) {
                    move = away.moves.find((item) => item.kind === readKind) || away.moves[Math.floor(roundRand() * away.moves.length)];
                } else {
                    move = away.moves[Math.floor(roundRand() * away.moves.length)];
                }
            }

            log.push(resolveBillAttack(actor, target, move, roundRand, round, bill, home, away, {
                isFirstInRound: actor === first,
                counterRead,
                mood: currentRead?.mood,
            }));
            actor.lastMove = move.kind;
            if (home.hp <= 0 || away.hp <= 0) break;
        }
        away.forcedReckless = false;
    }

    const homePctInitial = home.hp / home.maxHp;
    const awayPctInitial = away.hp / away.maxHp;
    if (home.hp > 0 && away.hp > 0 && Math.abs(homePctInitial - awayPctInitial) <= 0.14) {
        const tieRand = randomFrom(hash(`${bill?.seed || 1}|${boutIndex}|r8|tie`));
        const first = home.stats.speed + tieRand() * 4 >= away.stats.speed + tieRand() * 4 ? home : away;
        const second = first === home ? away : home;
        for (const actor of [first, second]) {
            const target = actor === home ? away : home;
            const move = actor.moves[0] ?? { name: "Desperation strike", kind: "strike" };
            const tieEvent = resolveBillAttack(actor, target, move, tieRand, 8, bill, home, away, { isFirstInRound: actor === first });
            tieEvent.text = `[SUDDEN DEATH] ${tieEvent.text}`;
            log.push(tieEvent);
            if (home.hp <= 0 || away.hp <= 0) break;
        }
    }

    let winner;
    let verdict;
    const hadTieBreaker = log.some((entry) => entry.round === 8);
    if (home.hp <= 0) {
        winner = away;
        verdict = hadTieBreaker ? "SUDDEN-DEATH KNOCKOUT" : "KNOCKOUT";
    } else if (away.hp <= 0) {
        winner = home;
        verdict = hadTieBreaker ? "SUDDEN-DEATH KNOCKOUT" : "KNOCKOUT";
    } else {
        const homePct = home.hp / home.maxHp;
        const awayPct = away.hp / away.maxHp;
        if (Math.abs(homePct - awayPct) >= 0.04) {
            winner = homePct > awayPct ? home : away;
            verdict = hadTieBreaker ? "TIE-BREAKER DECISION" : "UNANIMOUS DECISION";
        } else {
            const homeDamage = log.filter((entry) => entry.isHome).reduce((sum, entry) => sum + entry.damage, 0);
            const awayDamage = log.filter((entry) => !entry.isHome).reduce((sum, entry) => sum + entry.damage, 0);
            winner = homeDamage >= awayDamage ? home : away;
            verdict = hadTieBreaker ? "TIE-BREAKER DECISION" : homeDamage !== awayDamage ? "SPLIT DECISION" : "UNDERGROUND VERDICT";
        }
    }

    return {
        fighter: home,
        challenger: away,
        winner: winner.name,
        won: winner === home,
        rounds: log.at(-1)?.round ?? 0,
        verdict,
        log,
        reads,
        edgeSpentOut: edgeSpent,
    };
}

function validateContenderLine(line) {
    if (typeof line !== "string") return { ok: false, reason: "Give your contender a proper name or description." };
    const clean = line.trim().replace(/\s+/g, " ");
    if (!clean) return { ok: false, reason: "Write a line for your contender before inking the card." };
    const words = clean.match(/[\p{L}\p{N}']+/gu) ?? [];
    const alphanumeric = clean.replace(/[^\p{L}\p{N}]/gu, "");
    const letters = clean.replace(/[^\p{L}]/gu, "");
    if (alphanumeric.length < 3 || letters.length < 1) {
        return { ok: false, reason: "Give your contender a bit more character (at least 3 characters)." };
    }
    if (/(.)\1{3,}/iu.test(clean)) {
        return { ok: false, reason: "The promoter won’t sanction repeated keys. Give Pete a real opponent." };
    }
    const MASH_PATTERNS = [
        /(asdf|sdfg|dfgh|fghj|ghjk|hjkl|zxcv|xcvb|cvbn|vbnm|qwer|wert|tyui|uiop)/i,
        /(lkjh|kjhg|jhgf|hgfd|gfdsa|mnbv|nbvc|bvcx|vcxz|poiuy|rewq)/i,
        /(wasd|asdw|dsaw|wdsa|sdwa|awsd)/i,
        /(asdih|asidh|asdf|asdg|sddf|dfsa|hjkla)/i,
    ];
    for (const pattern of MASH_PATTERNS) {
        if (pattern.test(clean)) {
            return { ok: false, reason: "The promoter won’t sanction keyboard mash. Give your contender a proper description." };
        }
    }
    for (const word of words) {
        if (word.length >= 6 && /^(.{2,4})\1+$/i.test(word)) {
            return { ok: false, reason: "That looks like keyboard mashing. Give your contender a proper description." };
        }
        const unique = new Set(word.toLocaleLowerCase("en-GB")).size;
        if (word.length >= 5 && unique <= 2) {
            return { ok: false, reason: "The crowd won’t chant that. Give your contender a proper name." };
        }
        const hasVowel = /[aeiouy]/i.test(word);
        const hasLetter = /\p{L}/u.test(word);
        if (hasLetter && word.length >= 3 && !hasVowel && !/^(brr|shh|hmm|tsk|nth|mr|dr|st)$/i.test(word) && !/^\d+$/.test(word)) {
            return { ok: false, reason: "The referee can’t pronounce that. Check for accidental keysmashes." };
        }
        if (/[bcdfghjklmnpqrstvwxz]{5,}/i.test(word)) {
            return { ok: false, reason: "The referee can’t pronounce that. Check for accidental keysmashes." };
        }
    }
    if (words.length === 1) {
        const single = words[0].toLocaleLowerCase("en-GB");
        if (single.length === 4 && /[bcdfghjklmnpqrstvwxz]{3,}$/i.test(single) && !single.endsWith("s")) {
            return { ok: false, reason: "The promoter won’t sanction keyboard mash. Give your contender a proper description." };
        }
    }
    return { ok: true };
}

export {
    CORNER_RUMOURS,
    PETE_ROSTER,
    RING_RULES,
    CORNER_EDGES,
    PETE_TAGLINES,
    HOME_TAGLINES,
    drawCornerEdges,
    buildFightBill,
    makeChallengerFromBill,
    getPeteCornerRead,
    deriveAdaptation,
    simulateBillFight,
    makeFighter,
    makeChallenger,
    restoreFighter,
    simulateFight,
    validateContenderLine,
};
