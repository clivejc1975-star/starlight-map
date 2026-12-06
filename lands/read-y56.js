/* Year 5 and Year 6 reading books (NC 2014 Years 5/6: summarise, figurative language, fact and opinion, author's choices,
   comparing texts, retrieve and record, explain and justify). Append-only to STORY after Y4BOOKS; same page format. */
const Y56BOOKS=[
 {t:'The Lighthouse Keeper\'s Daughter',yr:'Year 5',whole:true,p:[
  ['The storm arrived like a wolf, howling round the lighthouse and clawing at the shutters.','🌊🌩️','What does the writer compare the storm to?',['a wolf','a lighthouse','a shutter'],'language'],
  ['Father had rowed to the mainland at noon. Now the lamp was dark, and somewhere out there a ship\'s bell was ringing.','🔔🚢','Why is it dangerous that the lamp is dark?',['ships cannot see the rocks','Father will be cold','the bell will stop'],'infer'],
  ['Grace had never lit the great lamp alone. Her hands shook as she climbed the hundred and twelve steps.','👧🪜','Which detail shows Grace is frightened?',['her hands shook','she climbed the steps','the lamp was great'],'infer'],
  ['The wick caught. Light swept across the black water, once, twice, and the ship\'s bell fell silent as the vessel turned away from the reef.','💡⛵','What does "vessel" mean here?',['a ship','a jug','a blood tube'],'vocab'],
  ['By morning, the sea lay flat and grey, as if it were ashamed of itself.','🌫️🌊','Which technique is "as if it were ashamed of itself"?',['personification','alliteration','a fact'],'language'],
  ['Father found her asleep on the top step, her face black with soot and smiling.','👨👧','Which sentence best summarises the whole story?',['Grace bravely lights the lamp alone and saves a ship.','A wolf attacks a lighthouse.','Father rows to the shops for soot.'],'main'],
  ['Father found her asleep on the top step, her face black with soot and smiling.','🏝️','Why did the writer choose a storm for this story?',['to create danger and test Grace\'s courage','to explain the weather forecast','to describe a holiday'],'author']]},
 {t:'Should Children Have Homework?',yr:'Year 5',whole:true,p:[
  ['Homework is set in most schools in England. Some people think it helps children learn; others think it takes away time for play.','📚⚖️','What kind of text is this?',['a balanced argument','a fairy tale','a recipe'],'organise'],
  ['Fact: The Education Endowment Foundation found homework in secondary schools adds about five months of progress.','📊','Is this a fact or an opinion?',['a fact','an opinion','a joke'],'fact'],
  ['Many parents say homework is boring and stressful.','😩','Is "homework is boring" a fact or an opinion?',['an opinion','a fact','a statistic'],'fact'],
  ['On the other hand, reading at home every day helps children build vocabulary.','📖','Which phrase shows the writer is giving the other side?',['On the other hand','every day','helps children'],'organise'],
  ['Children also need time to play, rest and be outdoors, which is important for their health.','🌳','What is the main point of this paragraph?',['play and rest matter too','homework is always good','outdoors is dangerous'],'main'],
  ['In conclusion, a little well-chosen homework, like reading, may help most; too much can do harm.','✅','What does the writer conclude?',['a little homework can help, but not too much','all homework should stop','children should do homework all day'],'main']]},
 {t:'Two Accounts of the Titanic',yr:'Year 6',whole:true,p:[
  ['Newspaper, 16 April 1912: "The Titanic, the largest ship afloat, struck an iceberg and sank. More than 1,500 lives are feared lost."','📰🚢','What is the purpose of this text?',['to report the news','to persuade you to sail','to tell a fairy tale'],'author'],
  ['Survivor\'s letter: "I shall never forget the cold. We sat in the lifeboat in silence, listening to the cries across the water."','✉️🛶','How is the letter different from the newspaper?',['it gives personal feelings','it has more numbers','it is about a different ship'],'compare'],
  ['Newspaper: "Lifeboats carried only about 700 people."','📰','Why might a historian use BOTH sources?',['one gives facts, the other shows what it felt like','they are identical','neither is useful'],'compare'],
  ['Survivor: "The band played on to the very end, brave men every one."','🎻','What does "brave men every one" tell us about the writer\'s view of the band?',['she admired them','she was angry with them','she did not notice them'],'infer'],
  ['Newspaper: "Questions are being asked about why there were too few lifeboats."','❓','What does this suggest will happen next?',['there will be inquiries and new safety rules','more ships will sink on purpose','nobody will care'],'predict'],
  ['Survivor: "When dawn came, the sea was calm and glittering, as if nothing had happened."','🌅','Why is this image so powerful?',['the calm sea contrasts with the terrible night','it tells us the time','it describes the ship\'s engines'],'language'],
  ['Newspaper: "More than 1,500 lives are feared lost." Survivor: "So many, so many lost."','📚','Which source is more reliable for the number of people lost?',['the newspaper, but later records are best','the letter','neither has any facts'],'evaluate']]},
 {t:'The Tyger (extract)',yr:'Year 6',whole:true,p:[
  ['Tyger Tyger, burning bright, / In the forests of the night;','🐅🔥','Why does William Blake say the tiger is "burning bright"?',['its orange stripes glow like fire','it is on fire','it is a lamp'],'language'],
  ['What immortal hand or eye, / Could frame thy fearful symmetry?','✋👁️','What is the poet wondering about?',['who could have made such a creature','what the tiger eats','where the forest is'],'main'],
  ['In what distant deeps or skies / Burnt the fire of thine eyes?','✨','What does "deeps" most likely mean?',['the depths of the ocean','tall mountains','deep sleep'],'vocab'],
  ['Tyger Tyger, burning bright, / In the forests of the night;','🐅','What is the mood of the poem?',['awe and a little fear','silly and funny','sleepy and calm'],'author'],
  ['Tyger Tyger, burning bright,','📜','Which technique is "Tyger Tyger"?',['repetition','a simile','onomatopoeia'],'language'],
  ['Tyger Tyger, burning bright,','📜','The poem was written in 1794. Why is "tiger" spelt "tyger"?',['that was an older spelling','it is a mistake','it is French'],'context']]}];
/* append-only: STORY.push(...Y56BOOKS.map(b=>({...b,after:<Year 5 / Year 6 RSTG stage index>}))) at merge. */
