/* THE UNDERSTORY - the story.
   N(text)        narration
   say(who,text)  a character speaks
   act(fn)        something happens
   choice(...)    a question with options
   Room positions are fractions of the screen (0..1); sprite w/h are pixels. */
(function (global) {
  'use strict';

  var S = {};

  function N(text) { return { who: '', text: text }; }
  function say(who, text) { return { who: who, text: text }; }
  function act(fn) { return { action: fn }; }
  function choice(prompt, options) { return { choice: true, prompt: prompt, options: options }; }

  /* ---------------- prologue: the bottom of the well ---------------- */
  S.prologue = [
    N('WREN FELL DOWN THE WELL BEHIND HER GRANDMOTHER\'S HOUSE ON A TUESDAY.'),
    N('IT WAS NOT A PARTICULARLY INTERESTING TUESDAY. THE SKY WAS GRAY, THE WASHING WAS STILL ON THE LINE, AND HER GRANDMOTHER HAD TOLD HER THREE TIMES NOT TO PLAY NEAR THE OLD WELL.'),
    N('NATURALLY, WREN HAD BEEN PLAYING NEAR THE OLD WELL.'),
    N('SHE HAD BEEN TRYING TO RETRIEVE A BLUE MARBLE THAT HAD ROLLED BENEATH THE WOODEN COVER WHEN ONE OF THE BOARDS GAVE WAY.'),
    N('THERE WAS A BRIEF, UNPLEASANT SENSATION OF FALLING, A SCRAPE AGAINST STONE, AND THEN DARKNESS. SHE LANDED ON SOMETHING SOFT.'),
    N('ABOVE HER, THE OPENING OF THE WELL WAS NO BIGGER THAN A COIN. BELOW IT STRETCHED A FOREST OF PALE ROOTS, CROOKED TREES, AND LITTLE YELLOW LIGHTS.'),
    N('SHE WAS LYING ON A MATTRESS OF DEAD LEAVES THAT SMELLED LIKE RAIN.'),
    say('WREN', 'WELL.'),
    say('COAT', 'YES. THAT IS GENERALLY WHAT THEY CALL IT.'),
    N('A LONG BROWN COAT STOOD BESIDE HER. IT HAD NO ARMS INSIDE IT, NO LEGS, AND CERTAINLY NO PERSON WEARING IT.'),
    N('NEVERTHELESS, IT STOOD UPRIGHT WITH THE CONFIDENCE OF SOMEONE WHO HAD SOMEWHERE IMPORTANT TO BE.'),
    say('WREN', 'ARE YOU TALKING TO ME?'),
    say('COAT', 'I WAS TALKING TO THE LEAVES, BUT THEY HAVE BECOME TERRIBLY UNRESPONSIVE LATELY.'),
    say('COAT', 'YOU\'RE NEW.'),
    say('WREN', 'I THINK SO.'),
    say('COAT', 'THAT\'S UNFORTUNATE. NEW THINGS TEND TO GET LOST.'),
    N('SOMETHING ENORMOUS FLUTTERED OVERHEAD. A MOTH, EASILY THE SIZE OF A DINNER PLATE, DRIFTED DOWN AND LANDED ON WREN\'S HEAD.'),
    say('MOTH', 'HELLO. I\'M MOTH.'),
    say('WREN', 'THAT\'S A STRANGE NAME.'),
    say('MOTH', 'IT\'S A PERFECTLY ORDINARY NAME FOR A MOTH. COME ALONG. YOU\'LL CATCH A COLD SITTING THERE.'),
    say('WREN', 'CAN YOU CATCH A COLD DOWN HERE?'),
    say('MOTH', 'EVERYTHING CATCHES SOMETHING EVENTUALLY.'),
    N('AND WITH THAT, MOTH FLEW AHEAD. WREN FOLLOWED.')
  ];

  S.coatTalk = [
    N('THE COAT HANGS AT THE EDGE OF THE LIGHT, AS THOUGH IT IS TRYING TO LOOK CASUAL.'),
    say('COAT', 'MIND THE ROOTS. THEY BITE.'),
    N('IT DOES NOT BITE. IT IS JUST A COAT, AND IT IS CLEARLY PLEASED THAT SOMEONE SPOKE TO IT.')
  ];

  S.mothTalk = [
    say('MOTH', 'THE FALL IS THE EASY PART. THE GETTING BACK IS THE BIT PEOPLE FORGET TO PRACTISE.'),
    N('MOTH FLEXES HER WINGS. TINY SILVER DOTS CATCH THE LIGHT OF THE CANDLES.')
  ];

  /* ---------------- I: the rule beneath ---------------- */
  S.forest = [
    N('THE FOREST WAS UNLIKE ANYTHING WREN HAD EVER SEEN.'),
    N('THE TREES GREW UPSIDE DOWN, THEIR ROOTS REACHING FOR THE SKY AND THEIR BRANCHES DISAPPEARING INTO THE EARTH.'),
    N('CANDLES SPROUTED FROM THE SOIL LIKE MUSHROOMS, BURNING WITHOUT MELTING. SMALL WINDOWS GLOWED INSIDE THE TRUNKS, AND OCCASIONALLY SOMETHING MOVED BEHIND THEM.'),
    N('A PAIR OF SHOES WALKED PAST WITHOUT FEET. A TINY UMBRELLA DRAGGED ITSELF THROUGH A PUDDLE. SOMETHING LIKE A RABBIT WATCHED HER, THEN VANISHED.'),
    say('WREN', 'WHERE AM I?'),
    say('MOTH', 'UNDERNEATH.'),
    say('WREN', 'UNDERNEATH WHAT?'),
    say('MOTH', 'EVERYTHING.'),
    N('THEY CAME TO A LITTLE WOODEN BRIDGE OVER A STREAM OF BLACK WATER. BESIDE IT SAT A KETTLE WITH TWO SMALL FEET, AND IT WAS CRYING.'),
    say('KETTLE', 'OH, DEAR. OH, TERRIBLY DEAR.'),
    say('MOTH', 'WHAT\'S WRONG WITH YOU NOW?'),
    say('KETTLE', 'I HAVE BEEN SITTING HERE FOR EIGHTY-THREE YEARS. I WAS MADE TO DO ONE THING. ONE LITTLE THING. AND NOBODY HAS EVER ASKED ME.'),
    say('KETTLE', 'PLEASE DON\'T LEAVE ME HERE.'),
    say('WREN', 'IS THERE SOMETHING I CAN DO?'),
    say('MOTH', 'THERE\'S A RULE DOWN HERE. ONLY ONE, REALLY. INSIDE YOU IS A SILVER THREAD. WHEN SOMETHING TRIES TO HURT YOU, YOU MAY STRIKE IT.'),
    say('MOTH', 'OR YOU MAY ASK IT.'),
    say('WREN', 'ASK IT WHAT?'),
    say('MOTH', 'WHAT IT WANTS. NOT WHAT IT SAYS IT WANTS. WHAT IT WANTS WHEN NOBODY IS WATCHING.'),
    say('MOTH', 'MOST PEOPLE DOWN HERE NEVER ASK. ASKING IS LOOKING AT SOMETHING THAT WOULD RATHER BE HIDDEN. ALMOST NOBODY ASKS.'),
    choice('THE KETTLE IS CRYING. IT HAS TWO SMALL FEET.', [
      {
        label: 'ASK', lines: [
          N('WREN PUT HER HAND ON THE KETTLE\'S LID. THE SILVER THREAD IN HER CHEST PULLED TIGHT.'),
          N('THE KETTLE DID NOT WANT GOLD, OR JEWELS, OR A WAY OUT OF THE FOREST. IT WANTED TO BE USED. JUST ONCE. PROPERLY.'),
          say('WREN', 'WOULD YOU BOIL SOME WATER FOR ME?'),
          N('SLOWLY, A LITTLE FLAME APPEARED BENEATH IT. THE WATER WARMED. THE KETTLE BEGAN TO SING.'),
          N('IT WAS NOT A PARTICULARLY GOOD SONG, BUT IT WAS THE HAPPIEST NOISE WREN HAD EVER HEARD.'),
          say('KETTLE', 'THANK YOU. THANK YOU.'),
          act(function (g) {
            if (!g.flags.spoon) {
              g.flags.spoon = true;
              g.items.push('SPOON');
              g.mercy++;
              global.Sound.chime();
              g.fx.sparkle(g.player.x + 14, g.player.y + 20);
            }
            g.flags.kettle = 1;
          })
        ]
      },
      {
        label: 'STRIKE', lines: [
          N('WREN SWUNG AT THE KETTLE. IT RANG LIKE A BELL AND SLID SIDEWAYS INTO THE MUD.'),
          say('KETTLE', 'OH. OH, I SEE. THAT IS ALSO WHAT PEOPLE DO.'),
          N('IT DID NOT CRY AGAIN. THAT WAS WORSE, SOMEHOW.'),
          act(function (g) {
            g.flags.kettle = 2;
            g.struck++;
            global.Sound.strike();
            g.fx.dust(g.player.x + 20, g.player.y + 26);
          })
        ]
      }
    ])
  ];

  /* ---------------- II: the coat without a person ---------------- */
  S.clearing = [
    N('THEY FOLLOWED THE STREAM UNTIL THEY REACHED A CLEARING.'),
    N('IN THE MIDDLE OF IT STOOD A COAT RACK, AND ON THE RACK HUNG DOZENS OF COATS, JACKETS, SCARVES AND HATS.'),
    N('ONE BROWN COAT STOOD APART FROM THE REST. IT WAS THE COAT WREN HAD MET IN THE WELL, EXCEPT THAT NOW IT WAS CONSIDERABLY LARGER.'),
    say('MOTH', 'AH. THIS AGAIN.'),
    say('COAT', 'YOU\'RE GOING TO HAVE TO GIVE ME THAT.'),
    say('WREN', 'GIVE YOU WHAT?'),
    say('COAT', 'YOUR WARMTH.'),
    N('THE COAT OPENED ITSELF. IT WAS DARK INSIDE, DARKER THAN THE FOREST AROUND THEM. WREN STEPPED BACK. THE COAT MOVED CLOSER.'),
    choice('THE COAT WANTS SOMETHING. ITS SLEEVES ARE HELD OPEN LIKE A DOORWAY.', [
      {
        label: 'ASK', lines: [
          N('THE SILVER THREAD PULLED. AND WREN SAW A LITTLE BOY STANDING IN THE RAIN.'),
          N('HE WORE THE COAT WHEN IT WAS NEW. HE RAN THROUGH PUDDLES, CLIMBED TREES, AND HID BENEATH IT WHENEVER HE WAS FRIGHTENED.'),
          N('THE BOY GREW OLDER. THEN ONE DAY HE TOOK IT OFF AND LEFT IT ON A HOOK, AND NEVER CAME BACK. THE COAT HAD WAITED. AND WAITED. AND WAITED.'),
          say('WREN', 'WOULD YOU LIKE ME TO TRY YOU ON?'),
          say('COAT', 'REALLY?'),
          say('WREN', 'WELL. YOU\'RE A LITTLE BIG.'),
          say('COAT', 'I CAN FOLD THE SLEEVES.'),
          N('IT SWALLOWED HER ALMOST ENTIRELY. THE SLEEVES COVERED HER HANDS AND THE BOTTOM DRAGGED ON THE GROUND. BUT IT WAS WARM.'),
          N('THE COAT GAVE A SMALL, SHUDDERING SIGH. THEN A BUTTON FELL INTO WREN\'S PALM.'),
          say('COAT', 'KEEP IT. I THINK I\'VE BEEN HOLDING ONTO IT FOR SOMEONE.'),
          act(function (g) {
            if (!g.flags.button) {
              g.flags.button = true;
              g.items.push('BUTTON');
              g.mercy++;
              global.Sound.chime();
              g.fx.sparkle(g.player.x + 14, g.player.y + 20);
            }
            g.flags.coat = 1;
          })
        ]
      },
      {
        label: 'STRIKE', lines: [
          N('WREN GRABBED A SLEEVE AND YANKED. THE COAT TORE FROM SHOULDER TO HEM, AND SOMETHING INSIDE IT WENT OUT LIKE A LAMP.'),
          say('COAT', 'I WAS ONLY COLD.'),
          N('IT FOLDED ITSELF SMALL AND DID NOT SAY ANYTHING ELSE.'),
          act(function (g) {
            g.flags.coat = 2;
            g.struck++;
            global.Sound.strike();
            g.fx.dust(g.player.x + 20, g.player.y + 26);
          })
        ]
      }
    ])
  ];

  /* ---------------- III: the village of little things ---------------- */
  S.village = [
    N('BY EVENING THEY REACHED A VILLAGE MADE OF CROOKED HOUSES AND LEANING CHIMNEYS, WITH DOORS FAR TOO SMALL FOR THE BUILDINGS THEY BELONGED TO.'),
    N('THERE WERE NO PEOPLE. INSTEAD THE VILLAGE WAS FULL OF LITTLE THINGS: A WOODEN HORSE OUTSIDE A BAKERY, A CRACKED TEACUP WATCHING THE ROAD, A RED BALLOON TIED TO NOTHING.'),
    say('WREN', 'WHY IS NOBODY HERE?'),
    say('MOTH', 'THEY ARE HERE. THEY SIMPLY DON\'T HAVE ANYONE TO BE WITH.'),
    N('WREN STOPPED BESIDE THE WOODEN HORSE. ITS PAINT WAS CHIPPED AND ONE OF ITS WHEELS WAS MISSING.'),
    say('WREN', 'WHAT\'S YOUR NAME?'),
    say('HORSE', 'NOBODY GAVE ME ONE.'),
    choice('THE WOODEN HORSE WAITS TO BE NAMED. IT HAS BEEN WAITING A LONG TIME.', [
      {
        label: 'OLIVER', lines: [
          say('WREN', 'HOW ABOUT OLIVER?'),
          say('HORSE', 'OLIVER.'),
          N('IT ROLLED IN A SMALL CIRCLE, THE WAY A HORSE WOULD IF A HORSE COULD BE PLEASED.'),
          say('HORSE', 'I LIKE THAT.'),
          act(function (g) {
            g.flags.oliver = true;
            if (!g.items.length || g.items.indexOf('HORSE') < 0) g.items.push('HORSE');
            global.Sound.pickup();
          })
        ]
      },
      {
        label: 'LEAVE IT', lines: [
          N('WREN TOOK HER HAND AWAY. THE HORSE DID NOT LOOK UP AGAIN.'),
          say('MOTH', 'NAMES ARE CHEAP TO GIVE AND EXPENSIVE TO WITHHOLD.'),
          act(function (g) { g.flags.oliver = false; })
        ]
      }
    ]),
    N('SHE STRAIGHTENED THE BALLOON\'S STRING AND SET THE CRACKED TEACUP ON A WINDOWSILL WHERE IT COULD SEE THE STREET.'),
    N('THEN SHE FOUND A LITTLE WOODEN BIRD WITH ONE BROKEN WING. IT DID NOT SPEAK. IT SIMPLY SAT IN THE DUST.'),
    say('WREN', 'DO YOU WANT TO COME WITH ME?'),
    N('THE BIRD DID NOT ANSWER. WREN PUT IT IN HER POCKET ANYWAY.'),
    say('MOTH', 'WHY DID YOU TAKE IT?'),
    say('WREN', 'I DON\'T KNOW. IT LOOKED LONELY.'),
    say('MOTH', 'THAT IS USUALLY HOW IT BEGINS.'),
    N('AT THE EDGE OF THE VILLAGE, WREN NOTICED ENORMOUS FOOTPRINTS IN THE MUD. EACH ONE HELD DOZENS OF TINY OBJECTS: BUTTONS, MARBLES, BROKEN TOYS AND SCRAPS OF PAPER.'),
    say('MOTH', 'STAY CLOSE. SOMETHING HAS BEEN WALKING THROUGH HERE. SOMETHING THAT DOESN\'T LIKE BEING ASKED QUESTIONS.'),
    act(function (g) {
      if (!g.flags.bird) { g.flags.bird = true; g.items.push('BIRD'); global.Sound.pickup(); }
    })
  ];

  /* ---------------- IV: the warden's house ---------------- */
  S.house = [
    N('AT THE END OF THE FOREST STOOD A HOUSE, LARGER THAN THE OTHERS, WITH A CROOKED CHIMNEY AND WARM LIGHT SPILLING FROM ITS WINDOWS.'),
    N('A WOODEN SIGN HUNG ABOVE THE DOOR: THE WARDEN\'S HOUSE.'),
    N('INSIDE, A WOMAN STOOD AT THE KITCHEN SINK. SHE HAD FLOUR ON HER HANDS, GRAY IN HER HAIR, AND FORTY KEYS ON HER BELT. SHE WAS MAKING BREAD.'),
    say('WARDEN', 'AH. ANOTHER ONE. COME IN, CHILD. YOU\'RE FREEZING.'),
    N('THE HOUSE SMELLED OF CINNAMON, WARM BREAD, AND SOMETHING ELSE WREN COULDN\'T NAME. SOMETHING THAT REMINDED HER OF BEING SAFE.'),
    N('THE WARDEN SET DOWN A PLATE: BREAD, HONEY, A GLASS OF MILK. SHE DID NOT ASK WHERE WREN HAD COME FROM. SHE SIMPLY SAT ACROSS FROM HER UNTIL SHE HAD FINISHED.'),
    N('FOR AN ENTIRE HOUR NEITHER OF THEM SAID ANYTHING IMPORTANT. WREN THOUGHT IT WAS THE NICEST HOUR SHE HAD EVER SPENT.'),
    say('WARDEN', 'YOU CAN STAY HERE IF YOU\'D LIKE. THERE\'S A BED. THERE ARE ALWAYS BEDS. THE SHOES ARE THE ONLY THING I RUN OUT OF.'),
    N('BEYOND THE KITCHEN RAN A LONG CORRIDOR OF DOZENS OF DOORS. EACH HAD A NAME SCRATCHED INTO THE WOOD. JUNE. AMOS. LITTLE PIP. ELEANOR. THOMAS.'),
    N('BESIDE EVERY DOOR SAT A SMALL PAIR OF SHOES. SOME POLISHED. SOME MUDDY. SOME SO SMALL THEY LOOKED AS THOUGH THEY BELONGED TO DOLLS. NONE OF THE DOORS OPENED.'),
    say('WREN', 'WHO ARE THEY?'),
    say('WARDEN', 'CHILDREN.'),
    say('WREN', 'WHERE ARE THEY NOW?'),
    say('WARDEN', 'UP. OR NOWHERE. IT\'S HARD TO TELL THE DIFFERENCE FROM DOWN HERE. SOME COME BACK. SOME FORGET THE WAY.'),
    N('THAT EVENING THE WARDEN SHOWED HER A LITTLE ROOM: A WOODEN BED, A ROUND WINDOW, A TINY DESK WITH AN OLD MUSIC BOX. ITS LID WAS PAINTED WITH A GIRL BENEATH A TREE.'),
    say('WREN', 'WHO DOES THIS BELONG TO?'),
    say('WARDEN', 'SOMEONE WHO USED TO SING.'),
    say('WARDEN', 'GET SOME SLEEP, WREN. AND IF YOU HEAR FOOTSTEPS IN THE HALLWAY TONIGHT, DON\'T FOLLOW THEM.'),
    act(function (g) { g.flags.houseDone = true; })
  ];

  S.warden = [
    say('WARDEN', 'SIT DOWN. EAT SOMETHING. THERE IS TIME ENOUGH TO BE LOST TOMORROW.'),
    say('WARDEN', 'PAST THE HALLWAY THERE\'S THE CELLAR. I WOULDN\'T GO DOWN THERE TONIGHT.'),
    N('SHE WIPES HER HANDS ON HER APRON AND LOOKS AT THE HALLWAY FOR A MOMENT TOO LONG.')
  ];

  /* ---------------- V: the music box ---------------- */
  S.hallNight = [
    N('WREN WOKE SOMETIME AFTER MIDNIGHT. THERE WAS MUSIC COMING FROM THE HALLWAY: A LITTLE MELODY, SLOW AND UNEVEN.'),
    N('SHE OPENED HER DOOR. AT THE END OF THE CORRIDOR STOOD A LITTLE GIRL IN A YELLOW DRESS, HOLDING SOMETHING AGAINST HER CHEST. A MUSIC BOX.'),
    say('WREN', 'HELLO?'),
    say('JUNE', 'HAVE YOU SEEN MY MOTHER?'),
    say('WREN', 'WHO IS YOUR MOTHER?'),
    N('THE GIRL POINTED TOWARD THE WARDEN\'S BEDROOM.'),
    say('JUNE', 'SHE SAID SHE\'D COME BACK.'),
    say('WREN', 'WHAT\'S YOUR NAME?'),
    N('THE GIRL OPENED HER MOUTH. BUT BEFORE SHE COULD ANSWER, THE HALLWAY LIGHTS FLICKERED, AND SHE WAS GONE. ONLY THE MUSIC REMAINED.'),
    N('THEN, FROM SOMEWHERE DEEP BENEATH THE HOUSE, CAME A TREMENDOUS THUD. THE FLOOR SHOOK.'),
    N('THE WARDEN\'S DOOR OPENED. SHE EMERGED HOLDING A CANDLE, AND HER EXPRESSION CHANGED WHEN SHE SAW WREN.'),
    say('WARDEN', 'YOU HEARD IT.'),
    say('MOTH', 'HE\'S COMING.'),
    say('WARDEN', 'NOT TONIGHT.'),
    N('THE FLOOR SHOOK AGAIN. AND THIS TIME, SOMETHING ANSWERED FROM BELOW. A VOICE AS DEEP AS THE WELL ITSELF.'),
    say('KING', 'GIVE THEM BACK.'),
    act(function (g) { g.flags.nightDone = true; })
  ];

  /* ---------------- VI: the hollow king ---------------- */
  S.cellar = [
    N('THE WARDEN LED WREN INTO THE KITCHEN, OPENED A CUPBOARD, AND TOOK OUT A SMALL IRON KEY, BLACK, WITH A LITTLE SILVER STAR CARVED INTO ITS HANDLE.'),
    say('WREN', 'WHAT DOES IT OPEN?'),
    say('WARDEN', 'THE DOOR BENEATH THE HOUSE.'),
    say('MOTH', 'YOU CAN\'T BE SERIOUS.'),
    say('WARDEN', 'LONG BEFORE I KEPT THIS PLACE, SOMEONE ELSE WATCHED OVER THE CHILDREN. THE KING. HE WAS A GENTLE CREATURE. HE GATHERED FORGOTTEN THINGS AND KEPT THEM SAFE.'),
    say('WARDEN', 'BUT MORE AND MORE CHILDREN STOPPED RETURNING. SO HE BEGAN COLLECTING EVERYTHING THEY LEFT BEHIND. FIRST TOYS. THEN DRAWINGS. THEN MEMORIES.'),
    say('WARDEN', 'EVENTUALLY HE BEGAN COLLECTING THE CHILDREN THEMSELVES. HE BELIEVED THAT IF HE KEPT EVERYTHING TOGETHER, NOTHING WOULD EVER BE FORGOTTEN AGAIN.'),
    say('WARDEN', 'THE MORE HE COLLECTED, THE LESS HE UNDERSTOOD. HE COULD NO LONGER TELL KEEPING SOMEONE SAFE FROM KEEPING THEM PRISONER.'),
    say('WREN', 'THE HOLLOW KING.'),
    say('WARDEN', 'HE LIVES BENEATH THE HOUSE, BEHIND THE OLDEST DOOR. I HELPED HIM BUILD IT. I THOUGHT I WAS SAVING THEM TOO.'),
    N('A HEAVY CRASH CAME FROM THE HALLWAY. THE KITCHEN WINDOWS RATTLED. THE WARDEN KNELT BESIDE WREN AND HELD THE BLACK KEY OUT.'),
    say('WARDEN', 'THE SILVER THREAD WILL SHOW YOU WHAT HE WANTS. BUT WANTING SOMETHING DOESN\'T ALWAYS MEAN YOU CAN GIVE IT TO HIM. FIND OUT WHAT HE HAS FORGOTTEN.'),
    act(function (g) { g.flags.key = true; })
  ];

  /* ---------------- VII: the throne room ---------------- */
  S.chamber = [
    N('THE OLDEST DOOR STOOD BEHIND THE PANTRY, DARK WOOD COVERED IN SCRATCHES AND LITTLE DRAWINGS. THE KEY TURNED. THE DOOR OPENED.'),
    N('BEYOND IT A STAIRCASE DESCENDED INTO DARKNESS. THE AIR GREW COLDER WITH EVERY STEP.'),
    N('AT THE BOTTOM WAS A VAST CHAMBER FILLED WITH THOUSANDS OF OBJECTS. TOYS HUNG FROM THE CEILING. BOOKS WERE STACKED INTO TOWERS. LITTLE SHOES LINED THE WALLS.'),
    N('IN THE CENTRE STOOD A THRONE. AND UPON IT SAT THE HOLLOW KING.'),
    N('HIS BODY WAS MADE FROM LAYERS OF FORGOTTEN THINGS, PILED TOGETHER UNTIL THEY FORMED THE SHAPE OF A KING. A CROWN OF BROKEN RULERS RESTED ON HIS HEAD.'),
    N('WHERE HIS FACE SHOULD HAVE BEEN WAS A DARK OPENING, SURROUNDED BY THE GLOWING EYES OF ABANDONED TOYS. HE ROSE, AND THE ENTIRE CHAMBER TREMBLED.'),
    say('KING', 'ANOTHER CHILD.'),
    say('WARDEN', 'LEAVE HER ALONE.'),
    say('KING', 'YOU BROUGHT HER HERE.'),
    say('WARDEN', 'I BROUGHT HER SOMEWHERE SAFE.'),
    say('KING', 'SAFE? YOU CALL THIS SAFE? I HAVE KEPT EVERYTHING. NOTHING DISAPPEARS HERE.'),
    say('WREN', 'WHY DO YOU KEEP THEM?'),
    say('KING', 'BECAUSE SOMEONE MUST.'),
    N('THE SILVER THREAD TIGHTENED, AND WREN SAW A SMALL BOY SITTING ALONE IN A ROOM, HOLDING A WOODEN CROWN, WEARING A COAT FAR TOO LARGE FOR HIM. HE WAS WAITING FOR SOMEONE TO RETURN.'),
    say('WREN', 'YOU WERE A CHILD ONCE.'),
    say('KING', 'SILENCE.'),
    say('WREN', 'YOU WERE WAITING FOR SOMEONE. WHO WERE YOU WAITING FOR?'),
    say('KING', 'YOU KNOW NOTHING!'),
    N('THE KING RAISED ONE ENORMOUS ARM. BOOKS FLEW FROM THEIR TOWERS. A RING OF DARKNESS SPREAD ACROSS THE CHAMBER, THROWING THE WARDEN AND MOTH TOWARD THE WALLS.'),
    N('WREN FELL TO HER KNEES. THEN A STRANGE LIGHT APPEARED IN FRONT OF HER: A SMALL SILVER HEART, BEATING SLOWLY.'),
    N('WORDS APPEARED ABOVE IT. THE HOLLOW KING. THE FORGOTTEN DO NOT LEAVE QUIETLY.')
  ];

  /* ---------------- after the fight ---------------- */
  S.afterKing = [
    N('THE MUSIC STOPPED. COMPLETELY. THE KING\'S ENORMOUS BODY BEGAN TO COLLAPSE INWARD, AND THE CROWN FELL FROM HIS HEAD WITH A TERRIBLE METALLIC SOUND.'),
    N('WHERE THE KING HAD STOOD WAS NOW A LITTLE BOY IN AN OVERSIZED COAT, HOLDING A WOODEN CROWN. HE WAS CRYING.'),
    say('EDWIN', 'WHY WON\'T YOU LEAVE ME ALONE?'),
    say('WREN', 'BECAUSE YOU\'RE ALONE.'),
    say('EDWIN', 'NOBODY REMEMBERS ME.'),
    N('THE THREAD TIGHTENED ONE FINAL TIME. A SMALL BOY IN A ROOM, HOLDING A WOODEN BIRD. HIS MOTHER LEAVING THROUGH A DOORWAY, PROMISING TO RETURN. HE WAITED UNTIL WAITING BECAME THE ONLY THING HE KNEW.'),
    say('WREN', 'WHAT\'S YOUR NAME?'),
    say('EDWIN', 'KINGS DON\'T HAVE NAMES.'),
    say('WREN', 'EVERYBODY HAS A NAME.'),
    say('EDWIN', 'I FORGOT MINE.'),
    N('WREN REMEMBERED THE VISION. SHE TOOK THE LITTLE WOODEN BIRD FROM HER POCKET AND PLACED IT BESIDE HIS. TWO LITTLE BIRDS. BOTH BROKEN. BOTH STILL HERE.'),
    say('WREN', 'EDWIN. DO YOU REMEMBER WHAT YOUR MOTHER GAVE YOU?'),
    say('EDWIN', 'SHE MADE IT FOR ME.'),
    N('A WARM LIGHT SPREAD ACROSS THE ROOM. THE ENORMOUS THRONE DISAPPEARED, AND THE THOUSANDS OF OBJECTS THAT HAD BEEN TRAPPED INSIDE THE KING FLOATED GENTLY DOWNWARD.'),
    say('EDWIN', 'I DON\'T WANT TO BE ALONE ANYMORE.'),
    say('WREN', 'THEN DON\'T BE.'),
    N('THE SCREEN FILLED WITH LIGHT. AND THE HOLLOW KING WAS GONE. THERE WAS ONLY EDWIN, A LITTLE BOY WHO HAD BEEN WAITING FOR SOMEONE TO COME HOME.')
  ];

  /* ---------------- XI: the way back ---------------- */
  S.stairs = [
    N('NOBODY SPOKE FOR A LONG TIME. THE WARDEN SAT BESIDE EDWIN. MOTH EMERGED FROM BENEATH A PILE OF BOOKS, LOOKING RATHER ANNOYED.'),
    say('MOTH', 'WELL. THAT WAS UNPLEASANT.'),
    N('WREN LAUGHED. IT WAS THE FIRST TIME SHE HAD LAUGHED SINCE ENTERING THE CHAMBER.'),
    say('WARDEN', 'IT\'S TIME TO GO HOME.'),
    say('WREN', 'WILL HE BE OKAY?'),
    say('WARDEN', 'HE HAS A LONG WAY TO GO. BUT HE DOESN\'T HAVE TO DO IT ALONE ANYMORE.'),
    say('EDWIN', 'WILL YOU COME BACK?'),
    say('WREN', 'I DON\'T KNOW.'),
    say('EDWIN', 'THAT\'S OKAY.'),
    N('AT THE TOP OF THE STAIRCASE, THE WARDEN HANDED WREN A CANDLE. ITS FLAME WAS PERFECTLY STILL.'),
    say('WARDEN', 'TAKE THIS. IT REMEMBERS THE WAY. IF YOU EVER WANT TO RETURN, PLACE IT BESIDE THE WELL AND WAIT.'),
    say('WREN', 'WILL YOU STILL BE HERE?'),
    say('WARDEN', 'YES, CHILD. I\'LL BE HERE.'),
    N('MOTH HOVERED AT THE BOTTOM OF THE STEPS.'),
    say('MOTH', 'GOODBYE, WREN. AND WREN? DON\'T FORGET TO LOOK UNDERNEATH THINGS SOMETIMES.'),
    act(function (g) { g.flags.candle = true; if (g.items.indexOf('CANDLE') < 0) g.items.push('CANDLE'); })
  ];

  /* ---------------- XII: ordinary tuesday ---------------- */
  S.garden = [
    N('WREN CLIMBED OUT OF THE WELL AND LANDED IN THE GRASS BEHIND HER GRANDMOTHER\'S HOUSE. THE WASHING WAS STILL HANGING ON THE LINE. THE SKY WAS STILL GRAY.'),
    N('HER GRANDMOTHER CAME RUNNING. SHE HELD HER SO TIGHTLY THAT WREN COULD HARDLY BREATHE. "WHERE HAVE YOU BEEN? I\'VE BEEN LOOKING EVERYWHERE!"'),
    N('WREN LOOKED AT THE WELL. FOR A MOMENT SHE THOUGHT SHE COULD SEE A TINY YELLOW LIGHT FAR BELOW. THEN IT WAS GONE.'),
    N('THAT NIGHT, WREN PLACED THE CANDLE BESIDE HER BEDROOM WINDOW. SHE DID NOT LIGHT IT. SHE SIMPLY WATCHED IT FOR A WHILE.'),
    N('THEN SHE OPENED HER CLOSET, FOUND A PENCIL, AND WROTE FOUR NAMES ON THE INSIDE OF THE DOOR. JUNE. AMOS. PIP. EDWIN.'),
    N('SHE DIDN\'T KNOW WHY SHE CHOSE THOSE FOUR. SHE ONLY KNEW THE NAMES BELONGED SOMEWHERE. BEFORE SHE SLEPT, SHE TOUCHED THE LITTLE CANDLE. IT WAS WARM.'),
    N('FAR BENEATH THE ROOTS OF THE WORLD, THE WARDEN RETURNED TO HER KITCHEN. SHE OPENED JUNE\'S DOOR. THEN AMOS\'S. THEN PIP\'S. AND FINALLY EDWIN\'S.'),
    say('EDWIN', 'DO YOU THINK THEY\'LL REMEMBER ME?'),
    say('WARDEN', 'I THINK SOME PEOPLE NEVER STOP REMEMBERING. EVEN IF THEY\'RE FAR AWAY. ESPECIALLY THEN.'),
    N('IN THE KITCHEN THE KETTLE BEGAN TO BOIL, AND WHISTLED SO LOUDLY THAT THE WARDEN NEARLY DROPPED HER CUP.'),
    say('KETTLE', 'I\'M SORRY. I\'M JUST SO TERRIBLY HAPPY.'),
    say('WARDEN', 'OH, HONESTLY.'),
    N('IT WAS A SMALL SOUND. A RUSTY SOUND. BUT IT WAS A LAUGH.'),
    N('AND SOMEWHERE FAR ABOVE, A GIRL SLEPT WITH A CANDLE BESIDE HER WINDOW. SHE WOULD GROW OLDER. SHE WOULD FORGET THINGS.'),
    N('BUT PERHAPS, EVERY NOW AND THEN, SHE WOULD REMEMBER A LITTLE WORLD BENEATH THE WORLD. A PLACE WHERE THE FORGOTTEN WERE NOT NECESSARILY GONE.'),
    N('A PLACE WHERE EVEN THE FRIGHTENING THINGS HAD ONCE BEEN SMALL. WHERE A KING COULD BECOME A CHILD AGAIN. AND WHERE, IF YOU WERE BRAVE ENOUGH, YOU COULD ALWAYS ASK.'),
    N('BECAUSE SOMETIMES THE DIFFERENCE BETWEEN A MONSTER AND A LOST THING IS SIMPLY THAT NOBODY EVER STOPPED TO LISTEN.'),
    act(function (g) { g.scene = 'ending'; g.endingIndex = 0; })
  ];

  /* ---------------- the map ---------------- */
  global.World = { S: S, rooms: [] };

  global.World.rooms = [
    {
      id: 'fall', theme: 'forest', draw: 'roomFall',
      spawn: { x: 0.48, y: 0.26, dir: 'down' },
      intro: S.prologue,
      npcs: [
        { id: 'coat0', art: 'coat', type: 'talk', x: 0.60, y: 0.50, w: 40, h: 48, script: function () { return S.coatTalk; } },
        { id: 'moth0', art: 'moth', type: 'talk', x: 0.22, y: 0.36, w: 44, h: 40, script: function () { return S.mothTalk; } }
      ],
      exits: [{ x: 0.30, y: 0.93, w: 0.40, h: 0.07, to: 1, spawn: { x: 0.5, y: 0.16, dir: 'down' } }]
    },
    {
      id: 'forest', theme: 'forest', draw: 'roomForest',
      chapter: { num: 'I', title: 'THE RULE BENEATH' },
      spawn: { x: 0.5, y: 0.16, dir: 'down' },
      intro: S.forest.slice(0, 8),
      npcs: [
        { id: 'kettle', art: 'kettle', type: 'encounter', x: 0.43, y: 0.47, w: 44, h: 44, script: function () { return S.forest.slice(8); } }
      ],
      exits: [
        { x: 0.30, y: 0.93, w: 0.40, h: 0.07, to: 2, spawn: { x: 0.5, y: 0.16, dir: 'down' } },
        { x: 0.30, y: 0, w: 0.40, h: 0.07, to: 0, spawn: { x: 0.5, y: 0.86, dir: 'up' } }
      ]
    },
    {
      id: 'clearing', theme: 'forest', draw: 'roomClearing',
      chapter: { num: 'II', title: 'THE COAT WITHOUT A PERSON' },
      spawn: { x: 0.5, y: 0.16, dir: 'down' },
      intro: S.clearing,
      npcs: [
        { id: 'coat', art: 'coat', type: 'encounter', x: 0.40, y: 0.48, w: 40, h: 48, script: function () { return S.clearing.slice(5); } }
      ],
      exits: [{ x: 0.30, y: 0.93, w: 0.40, h: 0.07, to: 3, spawn: { x: 0.5, y: 0.16, dir: 'down' } }]
    },
    {
      id: 'village', theme: 'village', draw: 'roomVillage',
      chapter: { num: 'III', title: 'THE VILLAGE OF LITTLE THINGS' },
      spawn: { x: 0.5, y: 0.16, dir: 'down' },
      intro: S.village,
      npcs: [
        { id: 'horse', art: 'horse', type: 'talk', x: 0.16, y: 0.70, w: 44, h: 32, script: function () { return [say('HORSE', 'HELLO. I HAVE NEVER HAD A NAME. WREN GAVE ME ONE ONCE.')]; } },
        { id: 'teacup', art: 'teacup', type: 'talk', x: 0.58, y: 0.56, w: 22, h: 18, script: function () { return [N('THE CRACKED TEACUP IS SITTING ON THE WINDOWSILL, WATCHING THE STREET THE WAY OLD PEOPLE WATCH THE ROAD.'), say('WREN', 'MORNING.')]; } },
        { id: 'bird', art: 'bird', type: 'talk', x: 0.72, y: 0.78, w: 20, h: 20, script: function () { return [N('THE LITTLE WOODEN BIRD WITH THE BROKEN WING IS IN WREN\'S POCKET. IT DOES NOTHING AT ALL, AND THAT IS COMFORTING.')]; } },
        { id: 'balloon', art: 'balloon', type: 'talk', x: 0.84, y: 0.52, w: 24, h: 34, script: function () { return [N('THE RED BALLOON BOBS UNDER THE LAMP. ITS STRING IS TIED TO NOTHING, BUT IT HASN\'T LEFT YET.')]; } }
      ],
      exits: [{ x: 0.30, y: 0.93, w: 0.40, h: 0.07, to: 4, spawn: { x: 0.5, y: 0.16, dir: 'down' } }]
    },
    {
      id: 'house', theme: 'house', draw: 'roomHouse',
      chapter: { num: 'IV', title: 'THE WARDEN\'S HOUSE' },
      spawn: { x: 0.5, y: 0.16, dir: 'down' },
      intro: S.house,
      npcs: [
        { id: 'warden', art: 'warden', type: 'talk', x: 0.42, y: 0.45, w: 52, h: 72, script: function () { return S.warden; } }
      ],
      exits: [
        {
          x: 0.30, y: 0.93, w: 0.40, h: 0.07, to: 5, spawn: { x: 0.5, y: 0.16, dir: 'down' },
          need: function (g) { return !!g.flags.houseDone; },
          blocked: 'THE WARDEN HASN\'T SHOWN YOU THE HALLWAY YET.'
        }
      ]
    },
    {
      id: 'hall', theme: 'house', draw: 'roomHall',
      chapter: { num: 'V', title: 'THE MUSIC BOX' },
      spawn: { x: 0.5, y: 0.16, dir: 'down' },
      intro: S.hallNight,
      npcs: [
        { id: 'june', art: 'june', type: 'decor', x: 0.46, y: 0.58, w: 28, h: 44, visible: function (g) { return !g.flags.nightDone; } }
      ],
      exits: [
        {
          x: 0.30, y: 0.93, w: 0.40, h: 0.07, to: 6, spawn: { x: 0.5, y: 0.16, dir: 'down' },
          need: function (g) { return !!g.flags.nightDone; },
          blocked: 'THE LIGHTS IN THE HALLWAY HAVE NOT STOPPED FLICKERING.'
        }
      ]
    },
    {
      id: 'cellar', theme: 'house', draw: 'roomCellar',
      chapter: { num: 'VI', title: 'THE HOLLOW KING' },
      spawn: { x: 0.5, y: 0.86, dir: 'up' },
      intro: S.cellar,
      npcs: [],
      exits: [
        {
          x: 0.30, y: 0.10, w: 0.40, h: 0.14, to: 7, spawn: { x: 0.5, y: 0.62, dir: 'up' },
          need: function (g) { return !!g.flags.key; },
          blocked: 'THE OLDEST DOOR IS LOCKED.'
        }
      ]
    },
    {
      id: 'chamber', theme: 'hollow', draw: 'roomChamber',
      chapter: { num: 'VII', title: 'THE THRONE ROOM' },
      spawn: { x: 0.5, y: 0.62, dir: 'up' },
      intro: S.chamber,
      boss: true,
      npcs: [],
      exits: []
    },
    {
      id: 'stairs', theme: 'house', draw: 'roomStairs',
      chapter: { num: 'XI', title: 'THE WAY BACK' },
      spawn: { x: 0.5, y: 0.86, dir: 'up' },
      intro: S.stairs,
      npcs: [],
      exits: [{ x: 0.32, y: 0.10, w: 0.36, h: 0.14, to: 9, spawn: { x: 0.5, y: 0.86, dir: 'up' } }]
    },
    {
      id: 'garden', theme: 'ending', draw: 'roomGarden',
      chapter: { num: 'XII', title: 'ORDINARY TUESDAY' },
      spawn: { x: 0.5, y: 0.86, dir: 'up' },
      intro: [],
      npcs: [],
      exits: [],
      zones: [{ x: 0.22, y: 0.58, w: 0.56, h: 0.10, once: true, script: function () { return S.garden; } }]
    }
  ];
})(window);
