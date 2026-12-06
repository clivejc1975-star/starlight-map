/* Year 4 reading books (NC 2014 Year 3/4 comprehension: inference with evidence, word meaning in context, predicting,
   main ideas, how language and structure shape meaning, retrieving from non-fiction). APPEND-ONLY to STORY (index-keyed).
   Page = [text, picture, question, [right, wrong, wrong], questionType]. Pictures are scene emoji only, never a word's meaning.
   Wiring needs (at merge): a 'Year 4' RSTG stage or yr override for these books, readUnits() yi to include 'Year 4', and RTOTAL recomputed. */
const Y4BOOKS=[
 {t:'The Secret of Saltmarsh Mill',yr:'Year 4',whole:true,p:[
  ['Nobody had opened the door of Saltmarsh Mill for forty years. Its sails hung still, and ivy had crept across every window like green fingers.','🌾🏚️','Which words tell you the mill had been empty for a long time?',['ivy had crept across every window','its sails hung still in the wind today','nobody liked windmills'],'infer'],
  ['Maya pressed her ear to the wood. Somewhere inside, very faintly, something was ticking.','👧🚪','What does "faintly" mean here?',['very quietly','very loudly','very quickly'],'vocab'],
  ['Her brother Leo grabbed her sleeve. "Let\'s go home," he whispered, glancing back at the darkening lane.','👦🌒','How is Leo feeling?',['nervous','bored','excited to explore'],'infer'],
  ['"Not yet," said Maya. She found a rusty key under a loose stone, exactly where Grandpa\'s old map had shown a tiny cross.','🗝️🗺️','How did Maya know where to look?',['Grandpa\'s map showed a cross there','Leo told her','she guessed'],'retrieve'],
  ['The key turned with a groan. Inside, a great clock filled the wall, its brass hands still moving after all those years.','🕰️','Why is it surprising that the clock is still moving?',['nobody had wound it for forty years','clocks always stop at night','it was made of wood'],'infer'],
  ['On the clock face, someone had painted a message: "When the hands meet at midnight, the mill will remember."','🌙🕛','What do you think will happen next?',['something will happen at midnight','Maya will go to school','Leo will paint the clock'],'predict'],
  ['Maya and Leo looked at each other. Midnight was only three hours away.','👧👦','What time is it now?',['nine o\'clock at night','midnight','three in the afternoon'],'infer']]},
 {t:'Honeybees: A Fact File',yr:'Year 4',whole:true,p:[
  ['Contents: 1. The hive  2. The queen  3. Workers  4. Making honey  5. Why bees matter','📖🐝','Which section would tell you how honey is made?',['section 4','section 1','section 2'],'organise'],
  ['The hive. A honeybee colony can hold up to 60,000 bees. They live in a nest of wax cells, each with six sides, called a honeycomb.','🐝🍯','What shape is each wax cell?',['a hexagon','a square','a circle'],'retrieve'],
  ['The queen. Each colony has just one queen. She can lay up to 2,000 eggs in a single day.','👑🐝','How many queens live in one colony?',['one','sixty thousand','two thousand'],'retrieve'],
  ['Workers. Worker bees are all female. Young workers clean the hive and feed the larvae. Older workers fly out to collect nectar and pollen.','🐝🌼','Which word in this section means baby bees?',['larvae','workers','nectar'],'vocab'],
  ['Making honey. Bees suck nectar from flowers and carry it home. They fan it with their wings until most of the water evaporates, leaving thick honey.','🌸🍯','Why do the bees fan the nectar?',['to make the water evaporate','to keep it cold','to scare wasps'],'retrieve'],
  ['Why bees matter. As bees visit flowers, they carry pollen from plant to plant. About a third of the food we eat depends on pollination by insects like bees.','🍎🐝','What is the main idea of this section?',['bees help plants make our food','bees sting people','honey is sweet'],'main'],
  ['Glossary. Colony: a group of animals living together. Nectar: a sweet liquid made by flowers.','📖','Where would you look to find the meaning of a hard word?',['the glossary','the contents','the title'],'organise']]},
 {t:'The Night Train',yr:'Year 4',whole:true,p:[
  ['The night train rattles north, a silver snake through sleeping fields.','🚂🌙','What is the train compared to?',['a silver snake','a sleeping field','a star'],'language'],
  ['Its windows glow like lanterns, strung along the dark.','🏮🚂','Why does the poet say the windows are like lanterns?',['they shine in the dark','they are made of paper','they swing in the wind'],'language'],
  ['Clickety-clack, clickety-clack, it sings to the stars.','🎵✨','Why does the poet use "clickety-clack"?',['to copy the sound of the wheels','because it rhymes with stars','to show the train has stopped'],'language'],
  ['Inside, the passengers drift into dreams of the cities waiting at dawn.','😴🏙️','What are the passengers doing?',['falling asleep','eating dinner','getting off the train'],'infer'],
  ['And on it runs, through tunnel and town, till morning paints the sky.','🌅','What does "morning paints the sky" mean?',['the sunrise colours the sky','someone paints the sky','it starts to rain'],'language'],
  ['The night train rattles north, through tunnel and town, till morning paints the sky.','🚂','What is the whole poem mostly about?',['a train journey through the night','a snake in a field','a painter at dawn'],'main']]}];
/* append-only: STORY.push(...Y4BOOKS.map(b=>({...b,after:<index of the Year 4 RSTG stage>}))) at merge. */
