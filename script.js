var nodes = [
  {
    id: "start",
    text: "Great Britain, 1893. The Empire no longer stood on confidence, but on habit.\n\nFor years, distrust in the monarchy had festered among the working class, sharpened by hunger, dangerous labour, and promises that never reached the mines. When the Miners' Federation of Great Britain called for a coal strike in South Wales on February 13th, 1892, it was meant to be an act of pressure, not rebellion.\n\nThe government answered with soldiers.\n\nAt first, the lines held. Miners faced rifles. Officers shouted orders. Then, without warning, shots rang out. No one ever agreed on who fired first.\n\nBy nightfall, the strike had become a riot. News travelled faster than troops could march. Wales burned, then the Midlands. Rail lines were sabotaged, factories seized, and loyalist militias formed in the name of the Crown and order. Workers armed themselves with stolen weapons, fighting not for ideology, but survival.\n\nBy the winter of 1893, Great Britain was no longer a nation. It was a battlefield. Cities chose sides. Families were split by loyalty and blood. And as the Crown tightened its grip, a simple truth became impossible to ignore:\n\nThis was no longer a strike. It was a civil war.",
    choices: [
      { label: "Continue", next: "sheffield" }
    ]
  },

  {
    id: "sheffield",
    text: "Sheffield wakes before the sun.\n\nThe mill gates loom ahead, black with soot, breathing heat into the morning air. Inside, steel screams as it bends. You are Thomas Hale. You do not speak much anymore. No one does.\n\nAt dinner, a paper circulates. Wales. Soldiers. Shots fired.\n\nAfter work, a man you barely know falls into step beside you.\n\n\"There's a meeting tonight in the warehouse,\" he says. \"Just talk.\"\n\nYou consider it.",
    choices: [
      { label: "Follow the canal toward the warehouse", next: "1a" },
      { label: "Go home and stay inside", next: "1b" },
      { label: "Walk to the station office", next: "1c" }
    ]
  },

  {
    id: "1a",
    text: "Smoke thickens the air, curling toward the ceiling in slow, restless spirals. Low voices drift through the warehouse, layered and cautious, never rising above a murmur. Words slip through the haze — independence, loyalty, unfinished business — spoken like promises, or threats.\n\nA map is spread across a wooden crate, weighed down by a revolver and a half-empty bottle. Fingers trace borders. Plans are whispered. Outside, the wind rattles loose metal sheets against the walls — a hollow, warning sound.\n\nThen — a shout erupts outside. Sharp. Panicked.\n\nThe room freezes.\n\nGlass explodes inward. Shards scatter across the floor like sudden rain. Someone ducks. Someone swears. The bottle tips and shatters. Smoke mixes with dust as footsteps pound toward the door.\n\nSilence lasts half a second.\n\nThen chaos.",
    choices: [
      { label: "Barricade the doors", next: "2a" },
      { label: "Help the wounded", next: "2ab" },
      { label: "Slip away unnoticed", next: "1b" }
    ]
  },


  {
    id: "1b",
    text: "Boots pass your window — slow, heavy, deliberate. The sound drags across the glass like a warning. You don't move. You don't breathe.\n\nThe street outside has been quiet for hours, but the quiet never feels empty. It feels watched.\n\nLater, a knock. Not loud. Not frantic. Measured. Three times. Then silence.\n\nYou wait for it to come again. It doesn't.\n\nWhen you finally open the door, the night air spills in, cold and metallic. A man lies half-curled against your step, one hand gripping the frame as if he tried to hold himself upright. Blood darkens his shirt, seeps into the cracks of the stone, pools where your welcome mat should be.\n\nHis eyes find yours — unfocused but urgent.\n\n\"A minute,\" he rasps. \"Just a minute.\"\n\nBehind him, somewhere down the street, boots pass again.",
    choices: [
      { label: "Pull him inside", next: "3a" },
      { label: "Refuse involvement", next: "2b" },
      { label: "Call the patrol", next: "2c" }
    ]
  },


  {
    id: "1c",
    text: "The officer smiles too easily, as if the decision has already been made and he is simply waiting for you to realise it. His uniform is spotless, his boots polished to a mirror shine, but his eyes are calculating — measuring, weighing.\n\n\"We could use men like you.\"\n\nHe says it casually, almost kindly, like it is an opportunity. Like it is a compliment. But there is something rehearsed in the way the words fall from his mouth — something that makes it sound less like an offer and more like a door quietly closing behind you.",
    choices: [
      { label: "Accept enlistment", next: "path_c_start" },
      { label: "Agree to inform on the workers", next: "3bc" },
      { label: "Refuse and leave", next: "3b" }
    ]
  },


  {
    id: "2a",
    text: "You throw your weight against the doors. Others follow. Wood groans. Someone presses a beam across the frame. The shouting outside grows louder, then closer, then everywhere at once.\n\nIn the chaos, you find yourself standing next to men you have never met, holding a line together.\n\nWhen dawn comes and the street falls quiet, no one leaves right away. You sit in the dark, breathing slowly, and someone passes you a cup of cold tea.\n\n\"You stayed,\" a voice says. It is not a question.\n\nBy spring, Sheffield no longer pretends to be neutral. The mill shuts down for weeks at a time. Soldiers guard rail yards. Arrests come quietly at dawn.\n\nThomas became useful before he became important.",
    choices: [
      { label: "Continue", next: "path_a_rise" }
    ]
  },

  {
    id: "2ab",
    text: "You go to the nearest man on the floor. His shoulder is cut from the glass. You press your jacket against the wound and keep pressure on it until his breathing steadies.\n\nHe looks up at you. \"I don't know you.\"\n\n\"No,\" you say.\n\nHe nods like that is enough.\n\nBy spring, Sheffield no longer pretends to be neutral. The mill shuts down for weeks at a time. Soldiers guard rail yards. Arrests come quietly at dawn.\n\nThomas became useful before he became important.",
    choices: [
      { label: "Continue", next: "path_a_rise" }
    ]
  },

  {
    id: "3a",
    text: "You pull him inside and close the door.\n\nYou don't ask his name. You find a cloth and press it against his side. He talks anyway — fragments, names you don't recognise, a place in Wales, a march that ended badly.\n\nBy morning he is gone. He leaves nothing behind except a folded pamphlet on your kitchen table.\n\nYou read it twice. Then you burn it. Then you think about it for a week.\n\nBy spring, Sheffield no longer pretends to be neutral. The mill shuts down for weeks at a time. Soldiers guard rail yards. Arrests come quietly at dawn.\n\nThomas became useful before he became important.",
    choices: [
      { label: "Continue", next: "path_a_rise" }
    ]
  },

  {
    id: "3b",
    text: "You walk away without answering.\n\nThe officer does not follow. He doesn't need to. You can feel his eyes on your back until you turn the corner.\n\nThe streets feel different after that — not safer, just more honest about how unsafe they are.\n\nYou find yourself walking north. Then further north. By the time you reach the docks at Liverpool, you understand that you have already made the decision.\n\nThomas chose exile before exile could choose him.",
    choices: [
      { label: "Continue", next: "path_b_start" }
    ]
  },

  {
    id: "2b",
    text: "You close the door.\n\nYou stand with your back to it for a long time. You hear him shift against the stone, then go still.\n\nIn the morning you leave early. You don't look at the step.\n\nDays pass. Then weeks. The city tightens around you. Soldiers at corners. Names disappearing from the mill roster. You learn to look ahead and keep walking.\n\nOne morning you realise you are the only person left who doesn't seem to have made a choice. You understand then that not choosing is also a choice — and the city has been making it for you.\n\nYou walk to the docks. You buy a ticket with the last of your savings.\n\nThomas chose exile before exile could choose him.",
    choices: [
      { label: "Continue", next: "path_b_start" }
    ]
  },

  {
    id: "2c",
    text: "You wave down the patrol.\n\nIt takes less than a minute. The soldiers are efficient. They lift the man from your step without speaking to you.\n\nOne of them pauses at your door. \"Good man,\" he says. He means it as a compliment.\n\nThat night you lie awake and cannot explain to yourself why the words sit so badly in your chest.\n\nA week later an officer visits the mill and asks if you would be interested in a more formal arrangement. The pay is regular. The work is simple. You would just need to keep your eyes open.\n\nThomas wore a uniform he had once feared.",
    choices: [
      { label: "Continue", next: "path_c_start" }
    ]
  },

  {
    id: "3bc",
    text: "You agree to pass along names. Small things at first — who attends meetings, who has been talking.\n\nThe officer nods slowly. \"We appreciate men who understand the situation.\"\n\nYou are not sure what situation he means. You are not sure it matters.\n\nThe work feels manageable until it doesn't. By the time you understand how far in you are, there is no clean way out. The Crown has a use for you now, and it intends to keep you.\n\nThomas wore a uniform he had once feared.",
    choices: [
      { label: "Continue", next: "path_c_start" }
    ]
  },


  {
    id: "path_a_rise",
    text: "At first, Thomas carried messages through alleyways and factory floors, memorising names and faces. He learned who was hungry, who was angry, and who was afraid. He listened more than he spoke. People began to trust him — not because he promised change, but because he remembered their stories.\n\nThen he stood watch. Then he spoke — quietly at first, then louder, then to rooms that listened. When a strike threatened to collapse, Thomas stepped forward to negotiate. When police broke up a march, Thomas was the one who returned the next day with twice the number of people.\n\nThe movement began to call itself the Independent Labour Party. Thomas did not choose the name, but he became its voice.\n\nHow does he spend his nights?",
    choices: [
      { label: "Organising workers in secret meetings", next: "a_loyalty" },
      { label: "Gathering information on local officials", next: "a_leverage" },
      { label: "Writing pamphlets under a false name", next: "a_influence" }
    ]
  },

  {
    id: "a_loyalty",
    text: "He builds trust one room at a time. Workers memorise his face. Families invite him to dinner. He learns the names of their children.\n\nHis reputation grows not as a strategist or a speaker, but as a man who shows up.\n\nThe movement hardens around him. Committees form. Then committees above them. Thomas is asked to chair them — first temporarily, then permanently.\n\nThen comes the speech.",
    choices: [
      { label: "Continue", next: "a_speech" }
    ]
  },

  {
    id: "a_leverage",
    text: "He builds a quiet picture of who holds power and how it is held. A constable who takes bribes. A mill owner who fears his creditors. An alderman with secrets.\n\nNone of it is used carelessly. But it is used.\n\nThe movement grows because its opponents keep discovering, to their surprise, that challenging it is more costly than they expected.\n\nThe committees form. Thomas chairs them. Then comes the speech.",
    choices: [
      { label: "Continue", next: "a_speech" }
    ]
  },

  {
    id: "a_influence",
    text: "The pamphlets spread further than he expects. Words travel through factories and lodging houses and church halls. People quote them without knowing who wrote them.\n\nWhen Thomas finally speaks in public under his own name, it is to audiences who already know what he believes.\n\nThe committees form. Thomas chairs them. Then comes the speech.",
    choices: [
      { label: "Continue", next: "a_speech" }
    ]
  },

  {
    id: "a_speech",
    text: "Violence came whether he wanted it or not.\n\nA factory burned. A constable was killed. A rumour spread that Thomas had approved it. The question was no longer whether change would come, but how.\n\nHe is asked to address the movement. Every word will matter.\n\nWhat does he say?",
    choices: [
      { label: "Call for peaceful reform — argue that change must be earned through patience", next: "a_peace" },
      { label: "Demand immediate structural change — let the moment carry them", next: "a_radical" },
      { label: "Refuse to speak — let others lead and protect your distance", next: "a_silent" }
    ]
  },

  {
    id: "a_peace",
    text: "The radicals grumble. Some leave. But the public listens, and newspapers begin to print his name without contempt.\n\nThe movement slows — but it does not stop. Stability becomes its own kind of strength.\n\nWhen violence comes anyway, Thomas's restraint gives the movement a moral argument to stand behind.\n\nNow the question becomes: when it is over, how should it be held together?",
    choices: [
      { label: "Continue", next: "a_structure" }
    ]
  },

  {
    id: "a_radical",
    text: "The room erupts. People who had been cautious find themselves on their feet.\n\nThe state responds harshly. Arrests accelerate. Two men Thomas knows are hanged.\n\nBut the movement does not break. It doubles. The momentum feels like gravity.\n\nWhen it is finally over — when the last loyalist militia has laid down its arms — the country is exhausted and Thomas is standing at the centre of something that does not yet have a name.\n\nNow the question becomes: how should it be held together?",
    choices: [
      { label: "Continue", next: "a_structure" }
    ]
  },

  {
    id: "a_silent",
    text: "Others take the stage. Factions grow. Some pull toward moderation, others toward confrontation.\n\nThomas watches from the edges. He remains trusted by many sides — precisely because he has not committed to any.\n\nWhen the conflict ends and alliances must be made permanent, Thomas is the only figure that all factions will accept as a chair.\n\nHe did not lead the revolution. He survived it.\n\nNow the question becomes: how should it be held together?",
    choices: [
      { label: "Continue", next: "a_structure" }
    ]
  },

  {
    id: "a_structure",
    text: "The Crown fell in pieces, not flames. Titles were abolished. Records rewritten. A Commonwealth was declared.\n\nThomas Hale did not rule. He symbolised.\n\nBut symbols can be shaped.\n\nHow should the new order be structured?",
    choices: [
      { label: "Build a strict hierarchy to prevent betrayal", next: "a_hier" },
      { label: "Create a council with shared authority", next: "a_council" },
      { label: "Keep structures loose and flexible", next: "a_loose" }
    ]
  },

  {
    id: "a_hier",
    text: "Order increases. Dissent becomes difficult. Personal power rises.\n\nThomas tells himself it is temporary — that once the country is stable, the controls can be loosened. That is what he tells himself.\n\nYears pass. The controls do not loosen.\n\nNow he must decide how history will remember him.",
    choices: [
      { label: "Continue", next: "a_legacy" }
    ]
  },

  {
    id: "a_council",
    text: "He has less control. Decisions take longer. The council argues — sometimes bitterly — but it holds.\n\nThe Commonwealth earns a legitimacy that a single ruler never could.\n\nWhen Thomas eventually steps back, there is something there to step back from — a structure that does not need him to function.\n\nNow he must decide how history will remember him.",
    choices: [
      { label: "Continue", next: "a_legacy" }
    ]
  },

  {
    id: "a_loose",
    text: "In the short term it works. Factions cooperate because the structure asks little of them.\n\nIn the long term, without clear authority, the movement fractures. Smaller leaders carve out territories. The Commonwealth holds in name but splinters in practice.\n\nThomas spends his later years trying to repair what he chose not to build.\n\nNow he must decide how history will remember him.",
    choices: [
      { label: "Continue", next: "a_legacy" }
    ]
  },

  {
    id: "a_legacy",
    text: "Years later, after the cheering had stopped and the borders had closed, the country grew quieter than it had ever been. Hunger ended. So did argument. Children learned the approved past. Workers were guaranteed employment — and watched.\n\nThomas's speeches survived him, shortened and perfected.\n\nHow does he choose to be remembered?",
    choices: [
      { label: "Allow artists and writers to mythologise him", next: "a_end_mythologise" },
      { label: "Insist on historical accuracy", next: "a_end_accurate" },
      { label: "Commission an official biography during his lifetime", next: "a_end_biography" }
    ]
  },

  {
    id: "a_end_mythologise",
    text: "The paintings grow larger. The speeches grow shorter. The man who once listened in smoky warehouses becomes a marble figure holding a torch.\n\nBy 1984, Britain no longer argued with itself. It corrected itself.\n\nSchoolchildren recite his words. None of them know he once sat up all night worrying that he had made a terrible mistake.\n\nThe legend endures. The man is gone.\n\nThomas Hale is remembered as The Unifier — the man who held a broken country together, whatever the cost.\n\n— END —\n\nAcross Europe, the German Central Powers and the remnants of old empires clashed in endless conflicts. Socialist Britain, having supported uprisings across the continent, found itself abandoned by 1944. Stripped of allies and influence, Britain retreated into itself — a European fortress of surveillance and silence. Cities that had once burned with debate went still. The revolution that promised everything delivered a different kind of cage.\n\nIn the end, Britain did not fall. It merely forgot how to speak.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  },

  {
    id: "a_end_accurate",
    text: "He refuses the portraits. He corrects the pamphlets. He publishes his own account, including his doubts, his failures, and the men whose names were forgotten.\n\nThe book is not popular. It is too honest for a country that prefers its heroes clean.\n\nBut it survives. Decades later, historians find it useful.\n\nThomas Hale is remembered as The Founder — imperfect, contested, and real.\n\n— END —\n\nAcross Europe, the German Central Powers and the remnants of old empires clashed in endless conflicts. Socialist Britain, having supported uprisings across the continent, found itself abandoned by 1944. Stripped of allies and influence, Britain retreated into itself — a European fortress of surveillance and silence. Cities that had once burned with debate went still. The revolution that promised everything delivered a different kind of cage.\n\nIn the end, Britain did not fall. It merely forgot how to speak.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  },

  {
    id: "a_end_biography",
    text: "The biography is careful, thorough, and authorised. It tells the truth — most of it.\n\nThomas shapes the narrative while he still can. Certain meetings are omitted. Certain decisions are framed more generously than they deserve.\n\nWhen he dies, the book is the version people know. It works.\n\nBut his closest colleagues always hold something back when they speak of him in private.\n\nThomas Hale is remembered as The Architect — a man who built something that outlasted him, and made sure the blueprints bore his name.\n\n— END —\n\nAcross Europe, the German Central Powers and the remnants of old empires clashed in endless conflicts. Socialist Britain, having supported uprisings across the continent, found itself abandoned by 1944. Stripped of allies and influence, Britain retreated into itself — a European fortress of surveillance and silence. Cities that had once burned with debate went still. The revolution that promised everything delivered a different kind of cage.\n\nIn the end, Britain did not fall. It merely forgot how to speak.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  },


  {
    id: "path_b_start",
    text: "He left at night, without ceremony. Liverpool smelled of salt and fear. Ships carried families, deserters, and men who refused to choose between crown and crowd. Canada waited like a rumour — cold, wide, indifferent.\n\nHe owned little enough to fit into one case.\n\nWhat does he take?",
    choices: [
      { label: "Pack only necessities — travel light", next: "b_pack_light" },
      { label: "Hide political papers among his clothes", next: "b_pack_papers" },
      { label: "Burn everything before leaving", next: "b_pack_burn" }
    ]
  },

  {
    id: "b_pack_light",
    text: "He leaves sentiment behind with everything else. A clean start.\n\nAt the docks, officials ask questions without looking up.",
    choices: [
      { label: "Continue", next: "b_docks" }
    ]
  },

  {
    id: "b_pack_papers",
    text: "The papers are dangerous and he knows it. But they are also proof — of what happened, of what was said, of what cannot be denied if someone ever asks.\n\nHe folds them between two shirts and fastens the case.\n\nAt the docks, officials ask questions without looking up.",
    choices: [
      { label: "Continue", next: "b_docks" }
    ]
  },

  {
    id: "b_pack_burn",
    text: "He feeds the pages into the stove one by one. It takes longer than he expects. He watches them until there is nothing left but ash and the shape of what they were.\n\nHe arrives at the docks with less than he thought he could bear to lose.\n\nAt the docks, officials ask questions without looking up.",
    choices: [
      { label: "Continue", next: "b_docks" }
    ]
  },

  {
    id: "b_docks",
    text: "Name. Occupation. Destination. Purpose of travel.\n\nHow does Thomas answer?",
    choices: [
      { label: "Give simple, forgettable answers", next: "b_voyage" },
      { label: "Invent a new purpose — begin building a new identity", next: "b_voyage" },
      { label: "Refuse to explain himself", next: "b_voyage_marked" }
    ]
  },

  {
    id: "b_voyage_marked",
    text: "The official marks something in his ledger. He does not say what.\n\nThomas boards the ship with the feeling that he has already made his first mistake in a country he has not yet left.\n\nThe voyage is long and crowded. The sea does not care who he had been.",
    choices: [
      { label: "Keep to himself below deck", next: "b_canada" },
      { label: "Speak with other migrants and trade stories", next: "b_canada_community" },
      { label: "Observe quietly and memorise names", next: "b_canada_connections" }
    ]
  },

  {
    id: "b_voyage",
    text: "The official nods and stamps the page. He is already looking at the next person.\n\nThe voyage is long and crowded. The sea does not care who he had been.\n\nHow does Thomas spend the crossing?",
    choices: [
      { label: "Keep to himself below deck", next: "b_canada" },
      { label: "Speak with other migrants and trade stories", next: "b_canada_community" },
      { label: "Observe quietly and memorise names", next: "b_canada_connections" }
    ]
  },

  {
    id: "b_canada",
    text: "He sleeps, reads what he can find, and speaks to no one. Safety increases. So does the silence.\n\nCanada does not welcome. It processes.\n\nWork is offered on the rail lines — iron stretching across frozen earth.\n\nWhat does Thomas do?",
    choices: [
      { label: "Accept immediately", next: "b_rail" },
      { label: "Hold out for factory work in the city", next: "b_factory" },
      { label: "Refuse both and move further west", next: "b_west" }
    ]
  },

  {
    id: "b_canada_community",
    text: "He listens to a Scottish family who lost their home to a mill fire. A Welsh miner who saw the soldiers at Merthyr. A woman travelling alone who says only that she is meeting her brother in Toronto.\n\nBy the time the ship docks, he knows more about these strangers than he knows about most people he has spent years beside.\n\nCanada does not welcome. It processes.\n\nWork is offered on the rail lines — iron stretching across frozen earth.\n\nWhat does Thomas do?",
    choices: [
      { label: "Accept immediately", next: "b_rail" },
      { label: "Hold out for factory work in the city", next: "b_factory" },
      { label: "Refuse both and move further west", next: "b_west" }
    ]
  },

  {
    id: "b_canada_connections",
    text: "He watches. A union man from Glasgow. A printer who ran a radical paper. A doctor who treated strike wounds.\n\nHe says very little. But he remembers everything.\n\nCanada does not welcome. It processes.\n\nWork is offered on the rail lines — iron stretching across frozen earth.\n\nWhat does Thomas do?",
    choices: [
      { label: "Accept immediately", next: "b_rail" },
      { label: "Hold out for factory work in the city", next: "b_factory" },
      { label: "Refuse both and move further west", next: "b_west" }
    ]
  },

  {
    id: "b_rail",
    text: "Income arrives. Ambition waits.\n\nHe learns the cold. He learns to lay iron. He learns that the men around him work without complaint because complaint costs them a day's pay.\n\nHe reads about Britain in folded papers that arrive months late. Strikes. Speeches. Arrests. Victories that feel distant.",
    choices: [
      { label: "Continue", next: "b_letters" }
    ]
  },

  {
    id: "b_factory",
    text: "The factory work takes time to find. Three weeks of uncertain meals and a rented room that smells of pine and cold.\n\nBut he finds it. And in the factory, he finds people he recognises — not by name, but by the way they carry themselves.\n\nHe reads about Britain in folded papers that arrive months late. Strikes. Speeches. Arrests. Victories that feel distant.",
    choices: [
      { label: "Continue", next: "b_letters" }
    ]
  },

  {
    id: "b_west",
    text: "Freedom increases. Stability does not follow.\n\nHe moves through three provinces in two years. He learns to sleep on trains. He learns to arrive in a new place and make himself useful quickly.\n\nHe reads about Britain in folded papers that arrive months late. Strikes. Speeches. Arrests. Victories that feel distant.",
    choices: [
      { label: "Continue", next: "b_letters" }
    ]
  },

  {
    id: "b_letters",
    text: "Years passed. His accent softened. His hands hardened.\n\nThe news from Britain is never good.\n\nWhat does he do with the distance?",
    choices: [
      { label: "Stop reading and focus on the life in front of him", next: "b_local" },
      { label: "Write letters home under his real name", next: "b_write_real" },
      { label: "Write under a false name to influence from afar", next: "b_write_false" }
    ]
  },

  {
    id: "b_local",
    text: "He puts the papers down. He grows a small garden. He learns which neighbours can be trusted.\n\nWhen local workers begin to organise, they notice the way he listens.",
    choices: [
      { label: "Continue", next: "b_organise" }
    ]
  },

  {
    id: "b_write_real",
    text: "The letters go. Some come back. Most don't.\n\nHe does not know if anyone reads them. He does not know if writing them makes anything better or simply makes him feel less useless.\n\nWhen local workers begin to organise, they notice the way he listens.",
    choices: [
      { label: "Continue", next: "b_organise" }
    ]
  },

  {
    id: "b_write_false",
    text: "The pamphlets travel under a different name. He does not know if they reach anyone who matters. But the writing keeps something alive in him — a thread back to what he once believed.\n\nHe is Thomas Hale here. Somewhere in the mail he is someone else entirely.\n\nWhen local workers begin to organise, they notice the way he listens.",
    choices: [
      { label: "Continue", next: "b_organise" }
    ]
  },

  {
    id: "b_organise",
    text: "The workers in his town have begun to push back against the company that runs the logging operation. Hours. Safety. Pay.\n\nThey have noticed the way he listens, the questions he asks, the way he never seems surprised by what they tell him.\n\nWhat does he do?",
    choices: [
      { label: "Remain silent and protect his anonymity", next: "b_end_settler" },
      { label: "Advise quietly from the background", next: "b_end_organiser" },
      { label: "Step forward and help lead", next: "b_end_exile" }
    ]
  },

  {
    id: "b_end_settler",
    text: "He stays quiet. He tends his life. He is kind to his neighbours and reliable at his work.\n\nWhen he dies, the people who knew him say he was a good man. They do not know the half of it.\n\nThomas Hale is remembered as The Settler — a man who made peace with a smaller life, and made it well.\n\n— END —\n\nAcross the Atlantic, letters from those still trapped in Britain told of ration lines, mandatory obedience, and the constant gaze of the state. Every day, the exiles watched the newspapers for scraps of news, piecing together what had become of their homeland.\n\nHere, beneath a wider sky, they had escaped tyranny. Each quiet morning was a reminder that the Britain they had known — the one of laughter, debate, and possibility — had vanished. And somewhere, far across the ocean, it waited: a warning of what happens when idealism becomes absolute, and revolution consumes the very people it once sought to free.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  },

  {
    id: "b_end_organiser",
    text: "He speaks to one man at a time. He explains how these things have worked before, and how they can work here. He stays out of the meeting rooms.\n\nThe workers win their demands. They never know how much he helped.\n\nIn time, no one asks where he came from. Only what he stands for.\n\nThomas Hale is remembered as The Organiser Abroad — a man who carried something across an ocean and planted it somewhere new.\n\n— END —\n\nAcross the Atlantic, letters from those still trapped in Britain told of ration lines, mandatory obedience, and the constant gaze of the state. Every day, the exiles watched the newspapers for scraps of news, piecing together what had become of their homeland.\n\nHere, beneath a wider sky, they had escaped tyranny. Each quiet morning was a reminder that the Britain they had known — the one of laughter, debate, and possibility — had vanished. And somewhere, far across the ocean, it waited: a warning of what happens when idealism becomes absolute, and revolution consumes the very people it once sought to free.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  },

  {
    id: "b_end_exile",
    text: "He steps forward.\n\nHis name means nothing here. His history means nothing here. But what he knows — how to hold a room, how to listen until someone has said the thing they were afraid to say, how to make an argument land without making an enemy — that travels.\n\nThe company settles. The workers remember.\n\nHe is Thomas Hale. It is enough.\n\nThomas Hale is remembered as The Exile Who Never Left — a man who carried Britain in his chest across every mile of ocean and iron.\n\n— END —\n\nAcross the Atlantic, letters from those still trapped in Britain told of ration lines, mandatory obedience, and the constant gaze of the state. Every day, the exiles watched the newspapers for scraps of news, piecing together what had become of their homeland.\n\nHere, beneath a wider sky, they had escaped tyranny. Each quiet morning was a reminder that the Britain they had known — the one of laughter, debate, and possibility — had vanished. And somewhere, far across the ocean, it waited: a warning of what happens when idealism becomes absolute, and revolution consumes the very people it once sought to free.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  },


  {
    id: "path_c_start",
    text: "Thomas wore a uniform he had once feared.\n\nHe guarded mills instead of working them. Broke strikes instead of joining them. Gave orders to men who would not meet his eyes. The Crown praised restraint, then demanded results.\n\nEach decision felt small at the time.\n\nHow does he approach his early career?",
    choices: [
      { label: "Uphold tradition — follow orders and earn trust slowly", next: "c_obey" },
      { label: "Push for authority and personal control", next: "c_authority" },
      { label: "Build alliances quietly — friends are more useful than rank", next: "c_allies" }
    ]
  },

  {
    id: "c_obey",
    text: "He follows orders. He does not ask what they are for.\n\nHis superiors find him reliable. Reliability, in this world, is its own kind of power.\n\nYears pass. He is trusted with larger things.\n\nThe first real test arrives: a strike at the city mills.",
    choices: [
      { label: "Continue", next: "c_mills" }
    ]
  },

  {
    id: "c_authority",
    text: "He pushes. Not always wisely, but consistently. His superiors notice. Some respect it. Others make a note.\n\nHe is given responsibility early — partly as a test, partly to keep him busy.\n\nThe first real test arrives: a strike at the city mills.",
    choices: [
      { label: "Continue", next: "c_mills" }
    ]
  },

  {
    id: "c_allies",
    text: "He learns who drinks with whom. Who owes whom a favour. Who can be moved and who cannot.\n\nBy the time he is given his first real assignment, he already has three men who will speak well of him to the right people.\n\nThe first real test arrives: a strike at the city mills.",
    choices: [
      { label: "Continue", next: "c_mills" }
    ]
  },

  {
    id: "c_mills",
    text: "Several hundred workers have stopped production and locked themselves inside the east mill. The owner wants them removed. The workers want a representative at the negotiating table.\n\nThomas has been sent to resolve it.\n\nHow?",
    choices: [
      { label: "Lead the suppression personally — demonstrate strength", next: "c_suppress" },
      { label: "Mediate secretly between the two sides", next: "c_mediate" },
      { label: "Refer the matter upward and let superiors decide", next: "c_report" }
    ]
  },

  {
    id: "c_suppress",
    text: "The men are removed. Three are arrested. The mill reopens in two days.\n\nHis superiors are pleased. The workers remember his face.\n\nHis reputation as a man who gets results follows him into the next decade.",
    choices: [
      { label: "Continue", next: "c_rise" }
    ]
  },

  {
    id: "c_mediate",
    text: "Neither side knows the other is talking. Thomas carries messages, adjusts positions, and presents both parties with a settlement that each believes it won.\n\nThe mill reopens. No one is arrested. No one is entirely happy.\n\nHis superiors are puzzled but satisfied. His colleagues begin to understand that Thomas is useful in ways that do not always show up in reports.",
    choices: [
      { label: "Continue", next: "c_rise" }
    ]
  },

  {
    id: "c_report",
    text: "He files his assessment and waits for instructions.\n\nThe instructions arrive three days late. The situation has hardened in the meantime and the settlement costs more than it would have.\n\nHis superiors note his caution. They are not sure whether it is wisdom or hesitation.\n\nThomas files a second report explaining his reasoning. It is well-written. It does not help.",
    choices: [
      { label: "Continue", next: "c_rise" }
    ]
  },

  {
    id: "c_rise",
    text: "Years pass. Thomas's reputation grows. His decisions now affect not only men but entire towns.\n\nWhat does he focus on?",
    choices: [
      { label: "Absolute loyalty to the Crown above all else", next: "c_loyal" },
      { label: "Expanding personal influence through politics", next: "c_political" },
      { label: "Championing quiet reforms that benefit workers and elites alike", next: "c_reform" }
    ]
  },

  {
    id: "c_loyal",
    text: "He does not question. He delivers. The Crown rewards him with rank and title.\n\nHe learns not to look too closely at what he is protecting.\n\nA rebellion breaks out in the northern provinces.",
    choices: [
      { label: "Continue", next: "c_rebellion" }
    ]
  },

  {
    id: "c_political",
    text: "He learns to speak in two languages — the language of the barracks and the language of the drawing room. He is useful at dinner parties. He is invited to more of them.\n\nA rebellion breaks out in the northern provinces.",
    choices: [
      { label: "Continue", next: "c_rebellion" }
    ]
  },

  {
    id: "c_reform",
    text: "He pushes, carefully, for changes that make the system work better without threatening those who run it. A few take hold. Most don't.\n\nHe is respected by moderates and distrusted by everyone else.\n\nA rebellion breaks out in the northern provinces.",
    choices: [
      { label: "Continue", next: "c_rebellion" }
    ]
  },

  {
    id: "c_rebellion",
    text: "The northern provinces have been refusing Crown authority for months. Now it has become something harder to ignore.\n\nThomas is sent north with broad powers and a mandate to resolve it.\n\nHow?",
    choices: [
      { label: "Crush the rebellion decisively — establish authority through force", next: "c_crush" },
      { label: "Negotiate terms that limit bloodshed", next: "c_negotiate" },
      { label: "Use intelligence and internal pressure to collapse the rebellion from within", next: "c_undermine" }
    ]
  },

  {
    id: "c_crush",
    text: "The rebellion is broken in six weeks. The ringleaders are tried. Two are executed.\n\nThe north is quiet. It stays quiet in the way that places stay quiet when they have learned it is not worth speaking.\n\nThomas is promoted.\n\nHis name is now whispered in councils — feared by rivals, respected by peers.",
    choices: [
      { label: "Continue", next: "c_summit" }
    ]
  },

  {
    id: "c_negotiate",
    text: "The terms are not generous. But they leave the northern leaders alive and the region something to lose.\n\nThe rebellion ends. Quietly, over years, some of what was agreed actually happens.\n\nThomas is promoted. The credit is shared, but his name is attached to it.\n\nHis name is now whispered in councils — feared by rivals, respected by peers.",
    choices: [
      { label: "Continue", next: "c_summit" }
    ]
  },

  {
    id: "c_undermine",
    text: "He finds the fractures in the rebel leadership and applies pressure to each one separately. Promises here. Evidence there. A rumour placed at exactly the right moment.\n\nThe rebellion collapses without a single engagement. The men involved spend years wondering what happened.\n\nThomas is promoted. No one outside a very small room knows exactly why.\n\nHis name is now whispered in councils — feared by rivals, respected by peers.",
    choices: [
      { label: "Continue", next: "c_summit" }
    ]
  },

  {
    id: "c_summit",
    text: "The monarchy itself wavers. Crises at home and abroad have left the Crown exposed. Thomas's decisions now carry the weight of a nation.\n\nWhere does he place that weight?",
    choices: [
      { label: "Support the monarchy fully — enforce loyalty, restore discipline", next: "c_end_strategist" },
      { label: "Align with industrialists and financiers — build a new kind of power", next: "c_end_reformer" },
      { label: "Protect the people quietly — resist the harshest measures from within", next: "c_end_kingmaker" }
    ]
  },

  {
    id: "c_end_strategist",
    text: "He holds the line. The Crown survives the crisis. It is harder and narrower than before, but it survives.\n\nBritain becomes sharper, colder, more divided. Authority replaces trust. Order replaces mercy.\n\nSome call him a hero. Others call him a shadow.\n\nHistory remembers the system he built more than the man himself.\n\nThomas Hale is remembered as The Strategist — the man who held the old order together by making it worth fearing.\n\n— END —\n\nIn the decades that followed, Britain's cities grew silent under the weight of authority. What had been enforced by soldiers became enforced by habit. Children learned obedience before they learned to question. The class divisions deepened, hardened, and were taught in schools as the natural order of things.\n\nThomas's uniform hung in a museum. His portrait hung in Parliament. Neither looked like the man who had once stood outside a mill in the cold, deciding which way to walk.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  },

  {
    id: "c_end_reformer",
    text: "He pivots. The monarchy lives on paper. The real power shifts to the men who own things.\n\nBritain modernises — factories hum, rail lines multiply, capital flows. The people at the bottom of the system barely notice the difference.\n\nThomas retires wealthy and respected by the right people.\n\nThomas Hale is remembered as The Reformer — a man who changed how Britain was run without changing who it was run for.\n\n— END —\n\nIn the decades that followed, Britain's cities grew silent under the weight of authority. What had been enforced by soldiers became enforced by habit. Children learned obedience before they learned to question. The class divisions deepened, hardened, and were taught in schools as the natural order of things.\n\nThomas's uniform hung in a museum. His portrait hung in Parliament. Neither looked like the man who had once stood outside a mill in the cold, deciding which way to walk.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  },

  {
    id: "c_end_kingmaker",
    text: "He does not make himself king. He makes the king he can live with.\n\nBehind every moderate policy of the next twenty years, if you look closely enough, you will find Thomas's hand. A word here. A blocked appointment there. A report buried. A letter forwarded.\n\nHe never holds the highest office. He never needs to.\n\nThomas Hale is remembered as The Kingmaker — the man behind the men, who shaped a century from the shadows of it.\n\n— END —\n\nIn the decades that followed, Britain's cities grew silent under the weight of authority. What had been enforced by soldiers became enforced by habit. Children learned obedience before they learned to question. The class divisions deepened, hardened, and were taught in schools as the natural order of things.\n\nThomas's uniform hung in a museum. His portrait hung in Parliament. Neither looked like the man who had once stood outside a mill in the cold, deciding which way to walk.",
    choices: [
      { label: "Play again", next: "start" }
    ]
  }

];

// ─── ENGINE ─────────────────────────────────────────────────────────────────

function findNode(id) {
  for (var i = 0; i < nodes.length; i++) {
    if (nodes[i].id === id) return nodes[i];
  }
  return null;
}

function showNode(id) {
  var node = findNode(id);
  if (!node) return;

  document.getElementById("story-text").textContent = node.text;

  var choicesBox = document.getElementById("choices-box");
  choicesBox.innerHTML = "";

  for (var i = 0; i < node.choices.length; i++) {
    var btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = node.choices[i].label;
    btn.setAttribute("data-next", node.choices[i].next);
    btn.onclick = function () {
      showNode(this.getAttribute("data-next"));
      window.scrollTo(0, 0);
    };
    choicesBox.appendChild(btn);
  }
}

showNode("start");