/* Lessons, reasons and walk-throughs: Discovery Academy Science Lab (a-sci), Music School (a-mus) and Art Gallery (a-art).
   Bank skills use T.bank: a short concept lesson, a true reason for every bank question (BC, below) and authored "why" questions.
   The three music-reading skills (m3note, m3val, m3bar) are generated, so they get a step-by-step walk on the question itself. */
(function(){
const T=TEACH,b=T.b,rv=T.rv,esc=T.esc;
/* the true reason behind every bank question, keyed by skill id then exact question text */
const BC={
"s3pjob": {
"Which part of a plant takes in water from the soil?": "Roots spread out through the soil and soak up water through tiny root hairs.",
"Which part holds the plant up and carries water to the leaves?": "The stem is the plant's backbone: it keeps it upright, and tubes inside it carry water up to the leaves.",
"Which part of a plant makes food using sunlight?": "Leaves are green because they hold chlorophyll, which traps sunlight to turn water and air into food.",
"Which part of a plant often has bright petals to attract insects?": "Bright petals and sweet smells act like a sign that says \"food here\", so insects visit and carry pollen.",
"Which part of a plant holds it firmly in the ground?": "Roots grow down and spread out like an anchor, so wind and rain cannot pull the plant over.",
"What do leaves need to make food for the plant?": "Sunlight is the energy leaves use to make food. Without light, a plant cannot make food at all.",
"What gas do leaves take in from the air to make food?": "Leaves take in carbon dioxide through tiny holes. They join it with water to make sugar.",
"What gas do plants give out that we breathe?": "When leaves make food, oxygen is left over. They let it out into the air, and we breathe it in.",
"What carries water up from the roots to the leaves?": "The stem has thin tubes, like drinking straws, that draw water from the roots up to the leaves.",
"A white flower stands in blue water. What happens to its petals?": "The coloured water travels up the tubes in the stem all the way to the petals, so they change colour.",
"What does a plant need from the soil?": "Plants make their own food in the leaves, but they get water and minerals (nutrients) from the soil through their roots.",
"A plant is kept in a dark cupboard. What will happen?": "Without light, leaves cannot make food or stay green, so the plant grows pale, thin and floppy.",
"What do we call the plant food made in the leaves?": "Leaves join water and carbon dioxide using sunlight to make sugar, which gives the plant energy to grow.",
"Which part of a plant usually grows under the ground?": "Roots grow downwards, because they need to reach water and hold on to the soil."
},
"s3plife": {
"What is the yellow dust made by flowers called?": "Pollen is the fine yellow powder made by the stamens. It carries the male cells a flower needs to make seeds.",
"What do we call it when pollen moves from one flower to another?": "Pollination means pollen getting from one flower to another, often carried by insects or the wind.",
"Which animal often carries pollen from flower to flower?": "Bees visit flowers to drink nectar. Pollen sticks to their hairy bodies and rubs off on the next flower.",
"What do we call it when a seed starts to grow?": "Germination is when a seed wakes up: it splits open and sends out a root and a shoot.",
"After pollination, what does a flower make?": "Once pollen reaches a flower, the flower can make seeds, which can grow into new plants.",
"Why do flowers make sweet nectar?": "Nectar is a sweet reward. Insects come to drink it and carry pollen from flower to flower without meaning to.",
"How are dandelion seeds spread?": "Each dandelion seed has a fluffy parachute, so the wind can carry it far away.",
"How are sycamore seeds spread?": "Sycamore seeds have wings, so they spin like helicopters and drift away from the tree.",
"How do many berry seeds get spread?": "Animals eat the tasty fruit and the seeds come out in their droppings, far from the parent plant.",
"How are coconuts spread to new islands?": "Coconuts have a light, air-filled husk, so they float across the sea and wash up on new shores.",
"How are burdock seeds with tiny hooks spread?": "Burdock seeds have tiny hooks that catch on fur and clothes, so animals carry them away.",
"What is the right order of a flowering plant life cycle?": "A seed germinates into a seedling, grows into an adult plant, then flowers to make new seeds.",
"Why do seeds need to be spread away from the parent plant?": "If seeds land right under the parent plant, they must compete with it for light, water and space.",
"What does a seed need to germinate?": "Water makes the seed swell and split open, and warmth wakes it up. Many seeds start growing in the dark soil."
},
"s3food": {
"Which food group helps us grow and repair our bodies?": "Protein is the building material for muscles, skin and other body parts, so it helps us grow and heal.",
"Which of these is a good source of protein?": "Eggs are packed with protein, the food group our bodies use to grow and repair.",
"Which food group gives us quick energy?": "Carbohydrates are broken down into sugars, which our body can quickly use for energy.",
"Which of these is mostly carbohydrate?": "Pasta is made from wheat flour, which is mostly starch, a carbohydrate.",
"Which of these is high in fat?": "Butter is made from the fat in cream, so it is almost all fat.",
"Which food group helps our guts to work well?": "Fibre is the rough part of plants that we cannot fully digest. It helps food move through our gut.",
"Which mineral helps make strong bones and teeth?": "Calcium is the mineral that makes bones and teeth hard and strong.",
"Which drink is a good source of calcium?": "Milk is rich in calcium, which helps build strong bones and teeth.",
"Why do animals need to eat food?": "Food gives animals the energy to move and keep warm, and the materials to grow and heal.",
"Plants make their own food. What about animals?": "Animals cannot make their own food like plants do, so they must get it by eating plants or other animals.",
"Which of these gives us vitamin C?": "Oranges and other citrus fruits are full of vitamin C, which helps keep our skin and gums healthy.",
"What is a balanced diet?": "Each food group does a different job, so we need some of each in the right amounts to stay healthy.",
"Which of these should we eat only a little of?": "Sweets are full of sugar but have few vitamins or minerals, and too much sugar harms our teeth."
},
"s3bone": {
"What is the name for all the bones in a body?": "Our skeleton is the frame made of all our bones joined together.",
"Which bones protect the heart and lungs?": "The ribs form a cage around the chest, keeping the heart and lungs safe.",
"Which bone protects the brain?": "The skull is a hard bony case around the brain, like a helmet.",
"What is the longest bone in the human body?": "The femur is the thigh bone. It is the longest and strongest bone in your body.",
"What is the backbone also called?": "The spine is a column of small bones called vertebrae running down your back.",
"How do muscles move bones?": "Muscles can only pull, never push. They get shorter to pull a bone, so muscles work in pairs.",
"Where two bones meet, what do we call it?": "A joint is where bones meet, like your elbow or knee. Joints let the skeleton bend.",
"Which animal has an exoskeleton on the outside?": "A beetle's skeleton is a hard shell on the outside of its body. This is called an exoskeleton.",
"Which animal has no skeleton at all?": "A jellyfish has a soft body with no bones at all. The water around it holds it up.",
"Which animal has a skeleton inside its body?": "A horse is a vertebrate: it has a bony skeleton inside its body, with a backbone.",
"How many bones does an adult human have?": "An adult skeleton has 206 bones. Babies have more, but some join together as they grow.",
"When you bend your arm, the muscle at the front gets...": "To bend your arm, the biceps muscle at the front contracts: it gets shorter and fatter as it pulls.",
"What are three jobs of the skeleton?": "The skeleton holds us up (support), guards soft organs (protect), and gives muscles something to pull on (move)."
},
"s3rock": {
"Which rock forms when hot magma cools down?": "Igneous comes from the Latin word for fire. Melted rock cools and hardens into crystals.",
"Which rock forms from layers of sand and mud pressed together?": "Over a long time, layers of sand and mud are squashed by the layers on top, and they glue into rock.",
"Which rock forms when other rock is changed by heat and pressure?": "Metamorphic means \"changed shape\". Heat and squeezing deep underground change old rock into new rock.",
"Granite is which type of rock?": "Granite forms when magma cools slowly underground, which is why it has big, speckled crystals.",
"Chalk is which type of rock?": "Chalk is made from the tiny shells of sea creatures that piled up on the sea floor and pressed together.",
"Marble is which type of rock?": "Marble forms when limestone is heated and squeezed deep underground.",
"Sandstone is which type of rock?": "Sandstone is grains of sand pressed and cemented together in layers.",
"Slate, used on roofs, is which type of rock?": "Slate forms when mudstone is heated and squeezed, which makes it split into thin flat sheets.",
"Which rock lets water soak into it?": "Chalk has lots of tiny gaps between its grains, so water can seep into it. It is permeable.",
"Why is slate good for roofs?": "Slate has no gaps for water to soak into, and it splits into thin flat sheets that make neat tiles.",
"What is hot liquid rock under the ground called?": "Rock that has melted deep inside the Earth is called magma. When it comes out of a volcano, we call it lava.",
"Which rock is formed from volcanic lava?": "Basalt is an igneous rock made when lava cools quickly on the Earth's surface.",
"Which rock is hardest to scratch?": "Granite is made of tightly locked, hard crystals, so it is very hard to scratch. Chalk and sandstone crumble easily."
},
"s3foss": {
"What is a fossil?": "When a living thing dies and is buried, its hard parts are slowly replaced by minerals and turn into stone.",
"In which type of rock are fossils usually found?": "Sedimentary rock forms in gentle layers of mud and sand that can bury and keep bodies. Heat would destroy them in other rocks.",
"What helps a fossil to form?": "Mud covers the body quickly, so it is not eaten or rotted away, and the layers can slowly turn it to stone.",
"Which part of an animal usually becomes a fossil?": "Soft parts rot away quickly. Hard parts like bones, teeth and shells last long enough to be turned into stone.",
"Who was a famous English fossil hunter from Lyme Regis?": "Mary Anning found ichthyosaur and plesiosaur fossils on the cliffs at Lyme Regis over 200 years ago.",
"A fossil of a sea creature is found on a hill. What does this tell us?": "The creature lived in the sea, so the rock it is in must have formed under the sea. Later the land was pushed up.",
"What is soil made from?": "Soil is made from tiny bits of broken rock mixed with humus, which is rotted plants and animals.",
"What do we call rotted plant and animal material in soil?": "When leaves and dead animals rot, they become dark, crumbly humus, which feeds plants.",
"Which soil holds the most water?": "Clay is made of very tiny grains packed close together, so water gets stuck and drains slowly.",
"Which soil lets water drain through fastest?": "Sand grains are big with large gaps between them, so water runs through quickly.",
"Which creature mixes and airs the soil?": "Earthworms tunnel through the soil, letting air in, and drag dead leaves down to mix in.",
"Which is the oldest layer in a cliff of rock layers?": "Layers are laid down one on top of another, so the bottom layer was laid down first.",
"An ammonite is a fossil of a...": "Ammonites were sea animals that lived in coiled shells. They died out with the dinosaurs."
},
"s3lite": {
"What do we need in order to see things?": "We see when light bounces off things and goes into our eyes. With no light, there is nothing to see.",
"What is darkness?": "Dark is not a thing of its own. It is simply what happens when there is no light.",
"Which of these is a light source?": "The Sun makes its own light by being very, very hot. That makes it a light source.",
"Is the Moon a light source?": "The Moon is a big rock. It looks bright only because sunlight bounces off it.",
"Which of these is NOT a light source?": "A mirror makes no light of its own. It only bounces back light that hits it.",
"What does a mirror do to light?": "A mirror is very smooth and shiny, so it bounces light back neatly. We call this reflection.",
"Which surface reflects light best?": "Smooth, shiny surfaces bounce light back neatly. Rough surfaces scatter it, and dark surfaces soak it up.",
"Why do cyclists wear reflective strips?": "The strips bounce car headlights back towards the driver, so the cyclist shows up in the dark.",
"Why should we never look straight at the Sun?": "Sunlight is so strong that it can burn the back of the eye and damage it for good.",
"What protects our eyes from the Sun?": "Sunglasses block some of the light and harmful rays, so less reaches our eyes.",
"Light travels in...": "Light goes straight until something stops it or bounces it. That is why it cannot bend round corners.",
"How do we see a book in a lit room?": "Light from the lamp bounces off the book and travels into our eyes, so we see it.",
"Which is the brightest light source in our sky?": "The Sun is a star much closer to us than any other star, so it is by far the brightest thing in our sky."
},
"s3shad": {
"What makes a shadow?": "Light travels in straight lines, so when an object blocks it, a dark patch with no light forms behind it.",
"Which material makes the darkest shadow?": "Opaque materials let no light through at all, so they leave the darkest shadow.",
"What is a material that lets all light through called?": "Transparent means see-through: light passes straight through, like glass.",
"What is a material that lets some light through called?": "Translucent materials let some light through but scatter it, so things behind look blurry.",
"What is a material that lets no light through called?": "Opaque materials block all the light, so you cannot see through them at all.",
"Tracing paper is...": "Tracing paper lets some light through, so you can see faint shapes behind it, but not clearly.",
"A window pane is...": "Glass lets almost all light pass straight through, so we can see clearly out of a window.",
"A torch moves closer to a puppet. The shadow gets...": "Closer to the torch, the puppet blocks a wider cone of light, so the shadow grows.",
"A torch moves away from a puppet. The shadow gets...": "Further from the torch, the puppet blocks a narrower part of the light, so the shadow shrinks.",
"When is your shadow shortest on a sunny day?": "At midday the Sun is at its highest, shining down from above, so shadows are short.",
"Why is your shadow long in the early morning?": "When the Sun is low, its light hits you from the side, so your shadow stretches out long.",
"A shadow is always on which side of the object?": "Light comes from the source and is blocked by the object, so the dark patch forms on the far side.",
"What shape is the shadow of a ball?": "A ball is round from every side, so it blocks a round patch of light."
},
"s3forc": {
"Opening a drawer is a...": "To open a drawer, you move it towards you. A force that moves something towards you is a pull.",
"Kicking a ball is a...": "Your foot moves the ball away from you. A force that moves something away is a push.",
"What is the force that slows things down when surfaces rub?": "Friction acts when two surfaces rub together. It works against movement, so things slow down.",
"On which surface would a toy car travel furthest?": "Ice is very smooth, so there is little friction to slow the car down.",
"Why do trainers have grippy soles?": "Grippy soles rub hard against the ground. More friction stops us slipping.",
"Why do we put oil on a squeaky bike chain?": "Oil makes a slippery layer between the metal parts, so they rub less and move freely.",
"Which needs MORE friction to work well?": "Brakes work by rubbing against the wheel. More friction means the bike stops more quickly.",
"Which force pulls things down to the ground?": "Gravity pulls everything towards the centre of the Earth. That is why things fall when we drop them.",
"A force can make an object...": "Forces can make things start moving, slow down, speed up, stop, change direction or change shape.",
"Why do we grit icy roads in winter?": "Grit makes the icy surface rough, so tyres grip the road better and do not skid.",
"A rougher ramp makes a car go...": "A rough surface makes more friction, which slows the car down sooner.",
"What do we measure forces in?": "Forces are measured in newtons, named after the scientist Isaac Newton."
},
"s3mag": {
"Which of these is attracted to a magnet?": "Iron is a magnetic metal, so a magnet pulls an iron nail towards it.",
"Which of these is NOT attracted to a magnet?": "Aluminium is a metal, but it is not magnetic. Only a few metals are.",
"Which metals are magnetic?": "Iron, nickel and cobalt are the magnetic metals. Steel is mostly iron, so it is magnetic too.",
"What are the two ends of a magnet called?": "Every magnet has two ends called poles, a north pole and a south pole, where its pull is strongest.",
"A north pole and a south pole will...": "Different poles attract each other. North and south pull together.",
"Two north poles will...": "Poles that are the same push each other away. This is called repelling.",
"Two south poles will...": "Like poles repel, so two south poles push apart.",
"Can a magnet work through paper?": "A magnet's force can pass through thin materials like paper, card and water.",
"Is every metal magnetic?": "Most metals, like gold, copper and aluminium, are not magnetic. Only iron, nickel and cobalt are.",
"A compass needle is a tiny magnet that points...": "The Earth acts like a giant magnet, so the needle lines up and points north.",
"Magnets can pull without touching. This is called acting at a...": "Magnets do not need to touch something to pull it. Their force reaches across a gap.",
"Which object uses a magnet?": "Fridge doors have a magnetic strip in the rubber seal that holds the door shut against the steel frame.",
"Which magnet shape looks like a U?": "A horseshoe magnet is bent into a U so both poles sit side by side, making a strong pull."
},
"s4key": {
"An animal has a backbone. What is it called?": "The backbone is a column of bones called vertebrae, so animals with one are vertebrates.",
"An animal has no backbone. What is it called?": "\"In-\" means \"not\", so an invertebrate is an animal without a backbone, like a worm or an insect.",
"Which group has feathers and lays eggs?": "Feathers are found only on birds, and all birds lay eggs with hard shells.",
"Which group has fur and feeds its babies milk?": "Only mammals have fur or hair and feed their young on milk.",
"Which group has dry scaly skin and lays eggs on land?": "Reptiles have dry, scaly, waterproof skin, and their eggs have tough shells, so they can live and lay eggs on land.",
"Which group lives in water and on land, with smooth damp skin?": "Amphibians start life in water and can live on land as adults. Their thin, damp skin must stay moist.",
"Which group breathes with gills and has fins?": "Fish take oxygen from the water with gills, and swim using fins.",
"How many legs does an insect have?": "All insects have six legs and three body parts: head, thorax and abdomen.",
"How many legs does a spider have?": "Spiders are arachnids, not insects. Arachnids have eight legs and two body parts.",
"A whale is a...": "Whales breathe air with lungs and feed their babies milk, just like other mammals.",
"A frog is an...": "Frogs start as tadpoles in water and live on land as adults, with damp skin. That makes them amphibians.",
"A snake is a...": "Snakes have dry scaly skin, breathe air and most lay eggs on land, so they are reptiles.",
"A bat is a...": "Bats have fur and feed their babies milk. They are the only mammals that can truly fly.",
"A snail is an...": "A snail has a shell but no backbone inside it, so it is an invertebrate."
},
"s4env": {
"Which is a natural change that can harm a habitat?": "A flood happens naturally and can wash away homes, drown plants and wreck burrows.",
"Which human action helps wildlife?": "Hedgerows give birds, insects and small mammals food, shelter and safe paths to travel.",
"Why are cleared rainforests a danger to animals?": "Rainforests are home to huge numbers of living things. When trees are cut down, their homes and food go too.",
"What can plastic in the sea do to animals?": "Animals can get tangled in plastic or swallow it, thinking it is food.",
"What is a nature reserve?": "A nature reserve is land protected so that wild plants and animals can live safely.",
"Why is a garden pond good for wildlife?": "A pond gives frogs a place to breed, and gives insects and birds water to drink and live near.",
"What happens to a habitat when a road is built through it?": "A road cuts a habitat into smaller pieces and makes it dangerous for animals to cross.",
"Why do bees matter to us?": "Bees carry pollen between flowers, and many fruit and vegetable crops need that to grow.",
"What do we call a plant or animal at risk of dying out?": "Endangered means there are so few left that the living thing could soon die out.",
"What do we call an animal that has died out completely?": "Extinct means none of that living thing are left anywhere in the world, like the dodo.",
"Why are hedgehogs helped by holes in garden fences?": "Hedgehogs walk a long way each night to find food and mates, so they need gaps to get between gardens.",
"Which helps habitats most?": "Recycling and making less waste means less rubbish and pollution ends up in habitats."
},
"s4dig": {
"Which teeth are sharp and pointed for tearing?": "Canines are long and pointed, so they can grip food and tear it, like a dog's fangs.",
"Which teeth are flat and cut food at the front?": "Incisors are thin and sharp like a chisel, so they slice and bite off pieces of food.",
"Which teeth are big and flat for grinding?": "Molars sit at the back with wide, bumpy tops for crushing and grinding food.",
"Where does digestion start?": "Teeth break food into small pieces, and saliva begins to break it down, all in the mouth.",
"Which tube carries food from the mouth to the stomach?": "The oesophagus (food pipe) squeezes food down into the stomach. The windpipe carries air instead.",
"Where is food churned up with acid?": "The stomach has strong muscles that churn food and acid that helps break it down.",
"Where are most nutrients absorbed into the blood?": "The small intestine is very long, and its walls let tiny bits of digested food pass into the blood.",
"Where is water taken back from waste food?": "By the time food reaches the large intestine, most nutrients are gone, so it soaks up the water.",
"What does saliva do?": "Saliva makes food wet and slippery to swallow, and it has a chemical that starts to break down starch.",
"How many sets of teeth do humans grow?": "We grow milk teeth as children, then adult teeth push them out. There is no third set.",
"What causes tooth decay?": "Bacteria in plaque feed on sugar and make acid, which slowly makes holes in teeth.",
"How long should you brush your teeth for?": "Two minutes gives you time to clean every surface of every tooth properly.",
"Herbivores like cows have lots of which teeth?": "Cows chew grass for a long time, so they need lots of flat molars to grind it up."
},
"s4chain": {
"What does every food chain start with?": "Plants make their own food using energy from the Sun. Every other living thing in the chain depends on them.",
"What is a producer?": "A producer makes its own food from sunlight. Green plants are producers.",
"What is a predator?": "A predator is an animal that hunts and eats other animals.",
"What is prey?": "Prey is an animal that is hunted and eaten by a predator.",
"In grass, rabbit, fox, which is the predator?": "The fox hunts and eats the rabbit, so the fox is the predator.",
"In leaf, caterpillar, bird, which is the producer?": "The leaf makes its own food from sunlight, so it is the producer at the start of the chain.",
"In seaweed, winkle, crab, gull, what eats the crab?": "Each living thing is eaten by the next one in the chain. After the crab comes the gull.",
"What do the arrows in a food chain mean?": "An arrow points from the food to the eater. It shows the way the energy flows.",
"What is an animal that eats only plants?": "\"Herb\" means plant. Herbivores, like rabbits, eat only plants.",
"What is an animal that eats only meat?": "\"Carn\" means meat. Carnivores, like lions, eat only other animals.",
"What is an animal that eats plants and meat?": "\"Omni\" means all. Omnivores, like humans and badgers, eat both plants and animals.",
"Where does the energy in a food chain first come from?": "Plants capture energy from sunlight, and this energy passes along the chain as animals eat.",
"If all the rabbits vanished, what would happen to the foxes?": "Foxes eat rabbits, so without them, the foxes would go hungry or have to find other food."
},
"s4state": {
"Which keeps its own shape?": "The particles in a solid are packed tightly and held in place, so it keeps its shape.",
"Which takes the shape of its container but stays the same amount?": "Liquid particles are close together but can slide past each other, so liquids flow and take the container's shape.",
"Which spreads out to fill any space?": "Gas particles are far apart and zoom about in all directions, so a gas spreads out to fill any space.",
"Ice is water as a...": "Ice is frozen water. It is hard and keeps its shape, so it is a solid.",
"Steam is water as a...": "When water boils, it turns into an invisible gas called steam, or water vapour.",
"What do we call a solid turning into a liquid?": "Heating a solid makes its particles move more until they break free and flow. That is melting.",
"What do we call a liquid turning into a solid?": "Cooling a liquid slows its particles until they lock into place as a solid. That is freezing.",
"What do we call a liquid turning into a gas?": "Heating gives liquid particles enough energy to escape into the air as a gas. That is evaporating.",
"What do we call a gas turning back into a liquid?": "When a gas cools, its particles slow down and come together as a liquid, like drops on a cold mirror.",
"At what temperature does water freeze?": "Water turns to ice at 0 degrees Celsius. That is its freezing point.",
"At what temperature does water boil?": "Water boils at 100 degrees Celsius, when it turns quickly into steam.",
"Why do puddles dry up on a sunny day?": "The Sun warms the water, and it turns into water vapour that drifts away into the air.",
"Why does a cold window get wet in a warm kitchen?": "Warm air has water vapour in it. When it touches the cold glass, it cools and turns back into droplets.",
"Sand can be poured. Is it a liquid?": "Each grain of sand keeps its own shape. It only pours because the grains are so small."
},
"s4cycle": {
"What makes water evaporate from the sea?": "The Sun warms the sea, giving the water enough energy to turn into water vapour and rise.",
"Water vapour cools high up. What does it form?": "High up the air is cold, so water vapour condenses into tiny droplets that gather as clouds.",
"What do we call rain, snow, sleet and hail?": "Precipitation is any water that falls from clouds, whether it is liquid or frozen.",
"After rain falls, where does the water collect?": "Rain runs downhill into streams and rivers, and collects in lakes and the sea.",
"What is the right order of the water cycle?": "First the water evaporates, then it condenses into clouds, falls as precipitation, and collects again.",
"Why do clothes dry faster on a warm, windy day?": "Warmth gives the water more energy, and the wind carries the damp air away, so the water evaporates faster.",
"What is water vapour?": "Water vapour is water as an invisible gas, mixed into the air.",
"Plants give off water from their leaves. This adds to...": "Water evaporates from tiny holes in leaves and rises into the air, just like water from the sea.",
"Is the water you drink new?": "The same water has been going round the water cycle again and again, for millions of years.",
"When is evaporation fastest?": "Heat gives water particles more energy to escape, so the hotter it is, the faster water evaporates.",
"Where in the water cycle does snow belong?": "Snow falls from clouds, and anything that falls from clouds is precipitation.",
"What happens to rain that soaks into the ground?": "Water seeps down through the soil and rock and slowly flows underground into rivers and the sea."
},
"s4snd": {
"What makes a sound?": "All sounds are made by something vibrating, moving quickly back and forth, like a plucked string.",
"How does sound reach our ears?": "The vibrating object makes the air vibrate, and the vibrations pass through the air to our ears.",
"Can sound travel through space where there is no air?": "Sound needs something to travel through, like air or water. Space is empty, so sound cannot cross it.",
"What happens to a sound as you move away from it?": "The vibrations spread out and get weaker as they travel, so the sound gets quieter.",
"What is pitch?": "High sounds, like a whistle, have a high pitch. Low sounds, like a big drum, have a low pitch.",
"A short, tight guitar string makes a...": "Short, tight strings vibrate faster, and faster vibrations make a higher note.",
"A long, loose string makes a...": "Long, loose strings vibrate more slowly, and slower vibrations make a lower note.",
"Hitting a drum harder makes the sound...": "A harder hit makes bigger vibrations, and bigger vibrations make a louder sound.",
"Which bottle makes the highest note when you blow across it?": "More water leaves less air in the bottle. A shorter column of air vibrates faster, so the note is higher.",
"Which part of the ear vibrates when sound arrives?": "The eardrum is a thin skin inside the ear. Sound vibrations make it shake, and the brain turns that into sound.",
"Sound travels faster through...": "In a solid the particles are packed close together, so they pass vibrations along more quickly.",
"Which material is best for muffling sound?": "Soft, thick foam soaks up vibrations instead of passing them on, so less sound gets through.",
"Why do we see lightning before we hear thunder?": "Lightning and thunder happen at the same time, but light reaches us far faster than sound."
},
"s4circ": {
"What does a circuit need to light a bulb?": "Electricity can only flow round a complete loop with no gaps. The cell gives it the push.",
"What is a cell (battery) for?": "A cell gives the push that makes electricity flow round the circuit.",
"What does a switch do?": "A switch opens a gap to stop the flow, or closes it to let electricity flow again.",
"A bulb will not light. What could be wrong?": "If there is a gap, electricity cannot flow all the way round, so the bulb stays off.",
"Which material is an electrical conductor?": "Copper is a metal. Metals let electricity flow through them easily, so they are conductors.",
"Which material is an electrical insulator?": "Plastic does not let electricity flow through it, so it is an insulator.",
"Why are wires covered in plastic?": "Plastic does not let electricity pass, so it stops the electricity in the wire reaching our hands.",
"Which of these runs on mains electricity?": "A fridge plugs into the wall socket, so it runs on mains electricity.",
"Which of these uses batteries?": "A torch is carried around with no wire, so it needs batteries to power it.",
"Why must we never touch plug sockets with wet hands?": "Water lets electricity flow through it, so wet hands could carry electricity into your body.",
"Is a coin a conductor or an insulator?": "Coins are made of metal, and metals let electricity flow, so a coin is a conductor.",
"Is a rubber band a conductor or an insulator?": "Rubber does not let electricity flow through it, so it is an insulator.",
"Adding a second cell to a circuit makes the bulb...": "Two cells give a bigger push, so more electricity flows and the bulb glows brighter."
},
"s4fair": {
"{KID} tests which ball bounces highest. What must stay the same for a fair test?": "To find which ball bounces best, only the ball can change. Dropping from the same height keeps it fair.",
"She tests which paper towel soaks up most water. What does she change?": "Changing only the paper towel means any difference must come from the towel itself.",
"She tests which paper towel soaks up most water. What does she measure?": "Measuring how much water each towel soaks up tells us which one is best.",
"A plant test: one plant gets light, one is kept in the dark. What should be the same?": "Only the light should change. If the water, soil and pot are the same, any difference is caused by light.",
"Why do scientists repeat a test?": "A result that comes out the same each time can be trusted. One test on its own might be a fluke.",
"Which is a prediction?": "A prediction says what you think will happen, before you test it. \"I think...\" is a clue.",
"What is the thing you change in a test called?": "In a fair test, you change just one thing, the variable, and keep everything else the same.",
"Which tool measures how hot water is?": "A thermometer measures temperature, which tells us how hot or cold something is.",
"Which tool times how long ice takes to melt?": "A stopwatch measures how much time passes, in seconds and minutes.",
"Which tool helps you look closely at a tiny insect?": "A hand lens is a magnifying glass. It makes small things look bigger so we can see detail.",
"Which tool measures a pull in newtons?": "A force meter has a spring inside. The harder the pull, the further it stretches, shown in newtons.",
"Toy cars roll down ramps of different heights. Which must stay the same?": "The test is about ramp height, so only the height changes. Using the same car keeps it fair.",
"What is a conclusion?": "A conclusion explains what you found out, using the results as evidence.",
"A result is very different from all the others. What should you do?": "One very different result might be a mistake, so testing again checks if it is real."
},
"s4results": {
"Shadow lengths: 9 am 80 cm, 12 noon 20 cm, 3 pm 60 cm. When was the shadow shortest?": "The 12 noon shadow was 20 cm, the smallest number in the results, because the Sun was highest then.",
"Shadow lengths: 9 am 80 cm, 12 noon 20 cm, 3 pm 60 cm. When was the shadow longest?": "The 9 am shadow was 80 cm, the biggest number, because the Sun was lowest in the sky then.",
"Ice melted in: sun 5 min, shade 15 min, fridge 60 min. Where did it melt fastest?": "The ice in the sun melted in only 5 minutes, the shortest time. A shorter time means faster melting.",
"Ice melted in: sun 5 min, shade 15 min, fridge 60 min. How much longer did the shade take than the sun?": "The shade took 15 minutes and the sun took 5. 15 take away 5 is 10.",
"Bounce heights: rubber 60 cm, tennis 45 cm, foam 10 cm. Which bounced highest?": "Rubber bounced 60 cm, the biggest height in the results.",
"Bounce heights: rubber 60 cm, tennis 45 cm, foam 10 cm. Which bounced lowest?": "Foam bounced only 10 cm, the smallest height in the results.",
"Plant heights after a week: window 12 cm, cupboard 3 cm. What does this suggest?": "The plant by the window grew 12 cm but the one in the dark grew only 3 cm. The only difference was light.",
"Water left after a day: covered cup 200 ml, open cup 150 ml. Why is there less in the open cup?": "The covered cup kept its water, so the open cup's water must have gone into the air as vapour.",
"Water left after a day: covered cup 200 ml, open cup 150 ml. How much evaporated from the open cup?": "The covered cup shows how much was there to start with: 200 ml. 200 take away 150 leaves 50 ml.",
"A bar chart shows how many birds came each day. What does the tallest bar show?": "The taller the bar, the bigger the number it stands for, so the tallest bar shows the most birds.",
"A line graph of temperature goes up all morning. What happened to the temperature?": "A line going up means the numbers are getting bigger, so the temperature was rising.",
"Magnets: A picked up 12 clips, B picked up 4, C picked up 8. Order them from strongest.": "Picking up more clips means a stronger magnet: 12 is more than 8, and 8 is more than 4.",
"Sound tests: a drum was heard 30 m away, a whistle 50 m, a clap 10 m. Which could be heard furthest away?": "The whistle was heard 50 m away, the biggest distance in the results."
},
"s5cyc": {
"What are the four stages of a butterfly's life cycle?": "A butterfly hatches from an egg as a caterpillar, makes a chrysalis, and comes out as an adult butterfly.",
"What is the name for a big change in body shape as an animal grows, like a tadpole to a frog?": "Metamorphosis means \"change of shape\". The young animal's body is rebuilt into a very different adult form.",
"Which animal goes through egg, tadpole, froglet, adult?": "Frogs lay eggs called frogspawn. Tadpoles hatch and grow legs to become froglets, then adult frogs.",
"Mammals usually...": "Almost all mammals grow their babies inside the mother, and all mammals feed their young on milk.",
"Birds reproduce by...": "Bird eggs have hard shells to protect the chick as it grows, and the parents keep them warm.",
"Which mammal lays eggs?": "The platypus is a mammal: it has fur and feeds milk to its young. But it lays eggs.",
"How can some plants reproduce without seeds?": "Some plants can grow a whole new plant from a piece of themselves, like a runner, a bulb or a cutting.",
"Strawberry plants send out long stems that grow new plants. These are called...": "Runners are stems that creep along the ground and put down roots to grow new plants.",
"Sexual reproduction in plants needs...": "In sexual reproduction, pollen from a flower must join with an egg cell so that a seed can form.",
"Which part of the flower makes pollen?": "The stamen is the male part of the flower. The anther at its tip makes pollen.",
"Which part of the flower catches pollen?": "The stigma is the sticky top of the female part, so pollen sticks to it.",
"Who studied chimpanzees in Tanzania for over 60 years?": "Jane Goodall watched wild chimpanzees at Gombe in Tanzania and found that they make and use tools.",
"Which British naturalist presents wildlife films, like Blue Planet?": "Sir David Attenborough has made nature films for over 70 years, including Blue Planet."
},
"s5age": {
"What are the stages of human life in order?": "We are born as babies, grow into children and teenagers, become adults, and then grow old.",
"What do we call the time when a child's body changes into an adult's?": "During puberty, hormones make a child's body change and grow into an adult body.",
"About how long does a human baby grow inside its mother?": "A human baby grows in the womb for about 40 weeks, which is around nine months.",
"What is the time a baby grows inside its mother called?": "Gestation is the time from when a baby starts growing in its mother until it is born.",
"Which animal has the longest gestation, about 22 months?": "An elephant baby is very big and takes a long time to develop: almost two years.",
"Which animal has one of the shortest gestations, about 3 weeks?": "Mice are tiny and their babies are born small and helpless, after only about three weeks.",
"As people get very old, what often happens?": "As we age, bones can lose calcium and grow weaker, and hair loses its colour and goes grey.",
"When do humans grow fastest?": "Babies grow very quickly: most double their weight in their first five months.",
"How long is a horse's gestation?": "A foal grows inside its mother for about 11 months, so it can walk soon after it is born.",
"What helps people stay healthy as they age?": "Exercise keeps the heart, muscles and bones strong, and a balanced diet gives the body what it needs.",
"Teenagers are going through...": "Adolescence is the time between childhood and adulthood, when the teenage body and mind are changing.",
"Which stage comes straight after childhood?": "After childhood, around the age of 10 to 13, we begin adolescence, the teenage years."
},
"s5mat": {
"Sugar stirred into hot tea disappears. What has it done?": "The sugar has broken into tiny pieces too small to see, spread through the tea. It has not melted.",
"A liquid with something dissolved in it is called a...": "A solution is a liquid with something dissolved in it, like salt water.",
"How can you get salt back from salty water?": "When the water evaporates, it goes into the air, but the salt cannot, so it is left behind as crystals.",
"How can you separate sand from water?": "The water passes through the tiny holes in filter paper, but the sand grains are too big and get caught.",
"How can you separate iron filings from sand?": "Iron is magnetic and sand is not, so the magnet pulls out only the iron.",
"How can you separate rice from flour?": "Rice grains are too big to pass through the sieve, but the fine flour falls through.",
"Which of these does NOT dissolve in water?": "Sand does not break up in water. It just sinks to the bottom, so it is insoluble.",
"A material that dissolves is...": "Soluble means it can dissolve. Salt and sugar are soluble in water.",
"Melting chocolate is a...": "Melted chocolate sets solid again when it cools, so you can undo the change.",
"Baking a cake is an...": "Heat makes the mixture change into a new material. You cannot get the eggs and flour back.",
"Burning wood is an...": "Burning turns wood into ash, smoke and gases. You cannot turn them back into wood.",
"Mixing vinegar and bicarbonate of soda makes...": "The vinegar and bicarbonate of soda react to make a new substance: bubbles of carbon dioxide gas.",
"Rusting iron is an...": "Iron joins with oxygen and water to make rust, a new material. You cannot easily turn rust back into iron.",
"Which material is a good thermal insulator?": "Wool traps lots of air, which stops heat moving through it, so it keeps warm things warm."
},
"s5sp": {
"Which planet is closest to the Sun?": "Mercury's orbit is the smallest, so it is the closest planet to the Sun.",
"Which is the largest planet?": "Jupiter is a giant gas planet so big that more than 1,000 Earths could fit inside it.",
"Which planet is famous for its rings?": "Saturn has huge, bright rings made of billions of pieces of ice and rock.",
"Which planet is called the Red Planet?": "Mars is covered in rusty, iron-rich dust, which makes it look red.",
"Which planet is furthest from the Sun?": "Neptune is the eighth planet, so it is the furthest from the Sun. Pluto is now called a dwarf planet.",
"Which is the hottest planet?": "Venus has very thick air, mostly carbon dioxide, that traps heat like a blanket, so it is even hotter than Mercury.",
"How long does the Earth take to go round the Sun?": "One trip round the Sun is one year, about 365 days long.",
"Why do we have day and night?": "As the Earth spins, our side faces the Sun (day), then turns away from it (night).",
"How long does the Earth take to spin once?": "One full spin of the Earth gives one day and one night: about 24 hours.",
"How long does the Moon take to go once around the Earth?": "The Moon goes round the Earth about once a month. That is where the word \"month\" comes from.",
"What shape are the Sun, Earth and Moon?": "Gravity pulls a planet's material in from all sides, so the Sun, Earth and Moon are round, like balls.",
"Which way does the Sun appear to move across the sky?": "The Earth spins from west to east, so the Sun seems to rise in the east and set in the west.",
"Who first walked on the Moon in 1969?": "Neil Armstrong stepped onto the Moon in 1969, on the Apollo 11 mission.",
"How many planets are in our solar system?": "The eight planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune."
},
"s5frc": {
"What force pulls objects towards the Earth?": "Gravity pulls everything towards the centre of the Earth. That is why dropped things fall.",
"Which scientist is famous for thinking about gravity after seeing an apple fall?": "Isaac Newton wondered why apples fall straight down, and worked out the force of gravity.",
"What slows a parachute as it falls?": "A parachute is big and wide, so it pushes against lots of air. The air pushes back and slows it down.",
"Why are boats pointed at the front?": "A pointed front cuts through the water, so less water pushes against the boat to slow it down.",
"A lever helps you lift heavy things with...": "A lever turns a small push over a long distance into a big push over a short distance.",
"What is the fixed point a lever turns on called?": "The pivot, or fulcrum, is the point the lever turns on, like the middle of a seesaw.",
"Which simple machine uses a wheel and rope to lift things?": "Pulling down on the rope over a wheel lifts the load up. It changes the direction of the force.",
"Interlocking wheels with teeth are called...": "Gears are wheels with teeth that lock together, so one turning wheel turns the next one.",
"Which is an example of a lever?": "A seesaw is a long bar that turns on a pivot in the middle, so it is a lever.",
"A big gear turns a small gear. The small gear turns...": "A small gear has fewer teeth, so it must turn round more times to keep up with the big gear.",
"What do we call the weight of an object on Earth?": "Weight is how hard gravity pulls on an object. The more mass it has, the more it weighs.",
"Weight is measured in...": "Weight is a force, and all forces are measured in newtons. Mass is measured in kilograms.",
"Why does a ball roll further on a smooth floor than on grass?": "A smooth floor has less friction than grass, so less force slows the ball down."
},
"s5props": {
"Which material is transparent?": "Glass lets light pass straight through, so we can see through it.",
"Which material is a good conductor of electricity?": "Copper is a metal. Metals let electricity flow through them easily.",
"Which would keep a drink hot for longest?": "Wool traps air, which is a poor conductor of heat, so the heat stays in the drink.",
"Which material is attracted to a magnet?": "Iron is a magnetic metal. Copper, aluminium and plastic are not attracted to magnets.",
"Why are pan handles often made of plastic or wood?": "Plastic and wood are thermal insulators: heat moves through them slowly, so the handle stays cool to hold.",
"Why are electrical wires covered in plastic?": "Plastic does not let electricity flow through it, so it stops us getting a shock from the wire.",
"A material that lets no light through is...": "Opaque materials block all light, so we cannot see through them.",
"Frosted glass lets some light through, but you cannot see clearly through it. It is...": "Frosted glass lets light through but scatters it, so shapes look blurry. That is translucent.",
"Which of these is the hardest?": "Diamond is the hardest natural material. It can scratch almost anything.",
"Which material is flexible?": "Rubber can bend and stretch, then spring back without breaking.",
"Which of these dissolves in water?": "Sugar breaks into tiny pieces and spreads through water, so it is soluble.",
"Why are windows made of glass?": "Glass lets light in so we can see out, and it keeps rain and wind out.",
"Which is the best material for a raincoat?": "Plastic does not let water through, so it keeps you dry in the rain.",
"Why are saucepans made of metal?": "Metal lets heat pass through it quickly, from the hob to the food.",
"Which object would a magnet pick up?": "Steel is mostly iron, which is magnetic, so a magnet can pick up a steel paperclip."
},
"s6cls": {
"Which scientist invented the two-part naming system for living things?": "Carl Linnaeus gave every living thing a two-part Latin name, like Homo sapiens for humans.",
"Humans are called Homo sapiens. What is this kind of name called?": "A binomial name has two parts: the genus first, then the species. Scientists all over the world use it.",
"What are tiny living things seen only with a microscope called?": "\"Micro\" means very small. Micro-organisms are too small to see without a microscope.",
"Which micro-organism makes bread rise?": "Yeast is a tiny fungus that feeds on sugar in the dough and gives off gas bubbles, which make bread rise.",
"What grows on old bread and is a kind of fungus?": "Mould is a fungus that grows on food, feeding on it as it slowly rots it.",
"Are mushrooms plants?": "Fungi cannot make their own food from sunlight like plants. They feed on dead or rotting things.",
"Which group do spiders belong to?": "Spiders have eight legs and two body parts, so they are arachnids, like scorpions.",
"Which group do crabs and lobsters belong to?": "Crabs and lobsters have hard outer shells, jointed legs and two pairs of feelers, so they are crustaceans.",
"Which group do snails and octopuses belong to?": "Molluscs have soft bodies, and many, like snails, have a shell. Octopuses are molluscs without an outer shell.",
"What do we call the kingdom that includes all animals?": "Living things are sorted into big groups called kingdoms. All animals belong to the animal kingdom.",
"Which feature puts a whale in the mammal group?": "Whales breathe air with lungs and feed their young milk. Those are mammal features, not fish features.",
"Plants that make seeds inside fruit are called...": "Flowering plants make flowers, which grow into fruits with seeds inside.",
"Which plants reproduce with spores, not seeds?": "Ferns do not have flowers. They make tiny spores, usually under their leaves, which grow into new ferns."
},
"s6evo": {
"Who wrote On the Origin of Species?": "Charles Darwin published On the Origin of Species in 1859, explaining evolution by natural selection.",
"Which islands helped Darwin form his ideas, with their finches and tortoises?": "On the Galápagos Islands, Darwin saw that finches on different islands had different beaks, suited to their food.",
"What is passing features from parents to children called?": "Children inherit features, like eye colour, from their parents through their genes.",
"What is a feature that helps an animal survive in its habitat?": "An adaptation is a feature that suits a living thing to its habitat, like a camel's hump.",
"Why do polar bears have thick white fur?": "Thick fur keeps out the Arctic cold, and white fur blends into the snow so prey do not see the bear.",
"Why do cacti have spines instead of leaves?": "Spines have far less surface than leaves, so less water escapes, and they protect the cactus from being eaten.",
"What is the slow change of living things over many generations?": "Over many generations, small changes build up, and living things slowly change. This is evolution.",
"What does \"survival of the fittest\" mean?": "\"Fittest\" means best suited to the habitat, not strongest. Those living things survive and pass on their features.",
"How do fossils give evidence for evolution?": "Fossils from different ages show how living things slowly changed over millions of years.",
"Why do offspring look similar but not identical to their parents?": "Each child gets a mix of features from both parents, so they are similar but not the same.",
"Which scientist worked out evolution by natural selection at the same time as Darwin?": "Alfred Russel Wallace came up with the same idea on his own. His and Darwin's papers were read together in 1858.",
"Which feature helps a woodpecker get insects from trees?": "A woodpecker's strong, pointed beak can chisel into bark to reach insects hiding inside.",
"Why are giraffes' long necks useful?": "A long neck lets giraffes reach leaves high up that other animals cannot get."
},
"s6hrt": {
"What pumps blood around the body?": "The heart is a strong muscle that squeezes about once a second to push blood round the body.",
"Which blood vessels carry blood away from the heart?": "Arteries carry blood away from the heart. Remember: A for artery, A for away.",
"Which blood vessels carry blood back to the heart?": "Veins bring blood back to the heart. They have valves to stop it flowing backwards.",
"What are the tiniest blood vessels called?": "Capillaries are thinner than a hair, so oxygen and food can pass through their walls to the body.",
"Where does blood collect oxygen?": "In the lungs, oxygen from the air we breathe passes into the blood in the capillaries.",
"How many chambers does the human heart have?": "The heart has four chambers: two atria at the top and two ventricles at the bottom.",
"What does blood carry to the muscles?": "Muscles need oxygen and nutrients to release energy, and the blood brings them.",
"Which waste gas does blood carry back to the lungs?": "Muscles make carbon dioxide as waste. The blood carries it to the lungs, and we breathe it out.",
"What happens to your heart rate when you exercise?": "Working muscles need more oxygen, so the heart beats faster to pump more blood to them.",
"Where can you feel your pulse?": "At your wrist and neck, an artery runs close to the skin, so you can feel each heartbeat.",
"Who discovered that blood circulates round the body, in 1628?": "William Harvey showed that the heart pumps the same blood round and round the body.",
"Which harmful substance in cigarettes is addictive?": "Nicotine is a drug that makes people want more and more, so it is hard to stop smoking.",
"Why is regular exercise good for the heart?": "The heart is a muscle, and like all muscles, it gets stronger when it is used regularly."
},
"s6lit": {
"Light travels in...": "Light travels in straight lines until something stops it, bends it or reflects it.",
"How do we see an object?": "We see an object when light from it, or reflected off it, travels into our eyes.",
"What happens to light when it goes from air into water?": "Light slows down when it goes into water, so it changes direction. This is called refraction.",
"What splits white light into a rainbow?": "A prism bends each colour of light by a different amount, so white light spreads out into a rainbow.",
"How many colours are in a rainbow?": "We usually name seven colours: red, orange, yellow, green, blue, indigo and violet.",
"Why does a periscope work?": "A periscope has two angled mirrors. The light bounces off each in turn, so you can see over walls.",
"What is the circuit symbol of a cell made of?": "In the cell symbol, the long line is the positive end and the short line is the negative end.",
"What does a circle with a cross inside show in a circuit diagram?": "The cross inside the circle stands for the glowing wire inside a bulb.",
"What happens to a bulb when you add more cells?": "More cells give a bigger push (more volts), so more electricity flows through the bulb.",
"What happens to bulbs when you add more bulbs on one cell?": "The cell's push is shared between the bulbs, so each one gets less and glows more dimly.",
"What is the push of a battery measured in?": "A volt measures how hard a cell pushes the electricity round a circuit.",
"Why do we see the Moon?": "The Moon makes no light of its own. Sunlight bounces off it and comes to our eyes.",
"Why are shadows the same shape as the object?": "Light travels in straight lines, so the object blocks a patch with exactly its own outline."
},
"m3word": {
"What does forte mean?": "Musicians use Italian words. Forte is Italian for \"strong\", so it means play loudly. It is written f.",
"What does piano mean in music?": "Piano is Italian for \"soft\", so it means play quietly. It is written p. The instrument's full name, pianoforte, means soft-loud.",
"What does tempo mean?": "Tempo is Italian for \"time\". It tells you how fast or slow to play.",
"What does pitch mean?": "Pitch is about high and low: a bird's tweet has a high pitch, a tuba has a low pitch.",
"What do we call the five lines music is written on?": "Music is written on five lines and four spaces. Together they are called the stave.",
"What do we call the sign at the start of the stave for high notes?": "The treble clef is curly and sits at the start of the stave. It shows the notes are high ones.",
"What does crescendo mean?": "Crescendo is Italian for \"growing\". The sound grows louder bit by bit.",
"What does diminuendo mean?": "Diminuendo is Italian for \"getting smaller\". The sound shrinks and gets quieter bit by bit.",
"What is a rest in music?": "A rest tells you not to play for a moment. Each rest lasts a set number of beats.",
"What does allegro mean?": "Allegro is Italian for \"cheerful\". It means play quickly and brightly.",
"What does adagio mean?": "Adagio is Italian for \"at ease\". It means play slowly and calmly.",
"What separates music into bars?": "Bar lines are the upright lines across the stave. They split the music into equal groups of beats.",
"What is the pulse of the music called?": "The beat is the steady pulse you can tap your foot to, like a heartbeat."
},
"m4fam": {
"Which family is the violin in?": "The violin makes its sound with strings that are bowed or plucked, so it is in the string family.",
"Which family is the trumpet in?": "You buzz your lips into a brass mouthpiece to play a trumpet, so it is in the brass family.",
"Which family is the flute in?": "The flute is played by blowing across a hole, like woodwind. Flutes were once made of wood.",
"Which family is the timpani in?": "Timpani are big kettle drums that you hit with sticks. Instruments you hit or shake are percussion.",
"Which family is the cello in?": "The cello is played with a bow on its strings, like a big violin that rests on the floor.",
"Which family is the clarinet in?": "The clarinet is made of wood and you blow through a reed, so it is woodwind.",
"Which family is the French horn in?": "You buzz your lips into the mouthpiece of a French horn, so it is brass, even though it is curly.",
"Which family is the xylophone in?": "A xylophone is played by hitting wooden bars with beaters, so it is percussion.",
"Which family is the oboe in?": "The oboe has a double reed that vibrates when you blow, so it is in the woodwind family.",
"Which family is the tuba in?": "The tuba is the biggest, lowest brass instrument. You buzz your lips into its mouthpiece.",
"Which is the biggest, lowest instrument of the string family?": "The double bass has the longest, thickest strings, and longer strings make lower notes.",
"Who leads the orchestra by waving a baton?": "The conductor beats time with a baton and shows the players how fast, loud or soft to play.",
"Which family is the bassoon in?": "The bassoon has a double reed, like the oboe, so it is a woodwind instrument. It plays low notes."
},
"m4time": {
"In 4/4 time, how many beats are in a bar?": "The top number tells you how many beats are in a bar. In 4/4, the top number is 4.",
"In 3/4 time, how many beats are in a bar?": "The top number, 3, means three beats in every bar.",
"In 2/4 time, how many beats are in a bar?": "The top number, 2, means two beats in every bar.",
"Which time signature is a waltz usually in?": "A waltz is a dance with three steps that go ONE-two-three, so it fits three beats in a bar.",
"Which time signature is a march usually in?": "A march goes LEFT-right, LEFT-right: two beats in a bar, a strong one then a weak one.",
"What does the top number of a time signature tell you?": "The top number counts the beats in each bar, so you know where each bar line comes.",
"What does 4 on the bottom of a time signature mean?": "The bottom number tells you what kind of note gets one beat. A 4 means a quarter note, a crotchet.",
"In 4/4 time, how many minims fill a bar?": "A minim lasts 2 beats, and 2 + 2 = 4, so two minims fill a 4/4 bar.",
"In 3/4 time, how many crotchets fill a bar?": "A crotchet lasts 1 beat, so three crotchets make the 3 beats in a 3/4 bar.",
"In 4/4 time, how many quavers fill a bar?": "A quaver lasts half a beat, so you need two quavers for each beat. 4 beats × 2 = 8 quavers.",
"In 4/4 time, which single note fills a whole bar?": "A semibreve lasts 4 beats, exactly the length of a 4/4 bar.",
"Which time signature is also called common time?": "4/4 is used so often that it is called common time, and it can be written as a big C.",
"In 2/4 time, which single note fills a bar?": "A minim lasts 2 beats, exactly the length of a 2/4 bar."
},
"m5comp": {
"Which composer wrote The Four Seasons?": "Antonio Vivaldi wrote four violin concertos, one for each season, about 300 years ago.",
"Which composer kept writing music after he went deaf?": "Beethoven slowly lost his hearing but still wrote great music, like his Ninth Symphony.",
"Which child prodigy composed The Magic Flute?": "Mozart wrote music from the age of five and composed the opera The Magic Flute near the end of his life.",
"Which composer wrote The Planets suite?": "Gustav Holst, an English composer, wrote a piece for seven of the planets, like Mars and Jupiter.",
"Which composer wrote The Nutcracker ballet?": "Tchaikovsky wrote The Nutcracker, with the famous Dance of the Sugar Plum Fairy.",
"Which composer wrote the Hallelujah chorus in Messiah?": "George Frideric Handel wrote Messiah in London. Its Hallelujah chorus is sung all over the world.",
"Which English composer wrote Land of Hope and Glory?": "Elgar's Pomp and Circumstance March No. 1 is the tune of Land of Hope and Glory.",
"Which composer wrote Peter and the Wolf?": "Sergei Prokofiev, from Russia, gave each character an instrument, like the flute for the bird.",
"Which composer wrote the Brandenburg Concertos?": "Johann Sebastian Bach wrote the six Brandenburg Concertos for a German nobleman.",
"Which Polish composer wrote many piano pieces called nocturnes?": "Frédéric Chopin was born in Poland and wrote mostly for the piano, including dreamy nocturnes.",
"Which composer wrote The Carnival of the Animals?": "Camille Saint-Saëns was French. His Carnival of the Animals has tunes for lions, swans and more.",
"Which English composer wrote The Young Person's Guide to the Orchestra?": "Britten wrote it to show young people each instrument family in turn.",
"Which composer wrote Swan Lake?": "Tchaikovsky wrote the music for the ballet Swan Lake, as well as The Nutcracker."
},
"m5era": {
"Which came first: Baroque, Classical or Romantic?": "The Baroque period came first (about 1600 to 1750), then Classical, then Romantic.",
"Bach, Vivaldi and Handel were...": "Bach, Vivaldi and Handel all lived and wrote between about 1600 and 1750, the Baroque period.",
"Mozart and Haydn were...": "Mozart and Haydn wrote in the Classical period, about 1750 to 1820, with clear, balanced tunes.",
"Tchaikovsky and Chopin were...": "Tchaikovsky and Chopin wrote in the 1800s, the Romantic period, full of big feelings.",
"Which keyboard instrument was common in Baroque times before the piano?": "The harpsichord plucks its strings, and it was used before the piano was invented around 1700.",
"Which music style started in New Orleans in the early 1900s?": "Jazz grew up in New Orleans, mixing blues and ragtime with lots of making it up as you go.",
"What is an opera?": "In an opera, the story is acted on a stage and the characters sing instead of speaking.",
"What is a symphony?": "A symphony is a big piece for the whole orchestra, usually in four parts called movements.",
"What is a concerto?": "In a concerto, one star player, the soloist, plays with the orchestra behind them.",
"What is a choir?": "A choir is a group of people who sing together.",
"Which group made Yellow Submarine and came from Liverpool?": "The Beatles were a band from Liverpool, famous in the 1960s for songs like Yellow Submarine.",
"Medieval monks sang a simple chant called...": "Plainsong, or Gregorian chant, is a single tune sung in Latin with no instruments.",
"Roughly when was the Classical period in music?": "The Classical period came after Baroque, starting around 1750 and ending around 1820."
},
"m6thy": {
"What does a sharp sign (♯) do to a note?": "A semitone is the smallest step on a piano, so a sharp moves a note to the very next key up.",
"What does a flat sign (♭) do to a note?": "A flat moves a note down a semitone, to the very next key below.",
"What does a natural sign (♮) do?": "A natural sign tells you to play the plain note again, without the sharp or flat.",
"What does pp (pianissimo) mean?": "Pianissimo means very soft. Two p's mean even quieter than piano.",
"What does ff (fortissimo) mean?": "Fortissimo means very loud. Two f's mean even louder than forte.",
"What does mf (mezzo forte) mean?": "Mezzo means \"half\" or \"medium\", so mezzo forte is medium loud.",
"What does staccato mean?": "Staccato notes are played short and spiky, with a little gap after each one. It is shown by dots.",
"What does legato mean?": "Legato means \"tied together\", so the notes flow smoothly from one to the next.",
"How many semitones in an octave?": "Count every key, black and white, from one C up to the next C: there are 12 steps.",
"What is a chord?": "A chord is several notes sounded at the same time.",
"Which notes make a C major chord?": "A major chord uses the 1st, 3rd and 5th notes of the scale. In C major they are C, E and G.",
"What does a dot after a note do?": "A dot adds half the note's length again, so a dotted minim lasts 2 + 1 = 3 beats.",
"What does a tempo mean?": "After the music speeds up or slows down, a tempo means go back to the first speed."
},
"a3mix": {
"Which are the three primary colours in painting?": "You cannot mix red, yellow or blue from other paints, but you can mix lots of other colours from them.",
"Red and yellow make...": "Orange sits between red and yellow on the colour wheel, because it is made by mixing them.",
"Blue and yellow make...": "Green sits between blue and yellow on the colour wheel, because it is made by mixing them.",
"Red and blue make...": "Purple sits between red and blue on the colour wheel, because it is made by mixing them.",
"What are orange, green and purple called?": "Each one is made by mixing two primary colours, so they are called secondary colours.",
"What do you add to a colour to make a tint?": "Adding white makes a colour lighter and softer. Red plus white makes pink, a tint.",
"What do you add to a colour to make a shade?": "Adding black makes a colour darker. That darker version is called a shade.",
"Which is a warm colour?": "Orange reminds us of fire and the sun, so it feels warm.",
"Which is a cool colour?": "Blue reminds us of water, ice and the sky, so it feels cool.",
"What is the colour opposite red on the colour wheel?": "Green is mixed from blue and yellow, with no red in it at all, so it sits opposite red.",
"What is the colour opposite blue on the colour wheel?": "Orange is mixed from red and yellow, with no blue in it at all, so it sits opposite blue.",
"What is the colour opposite yellow on the colour wheel?": "Purple is mixed from red and blue, with no yellow in it at all, so it sits opposite yellow.",
"Colours opposite each other on the wheel are called...": "Complementary colours sit opposite each other. Side by side, they make each other look brighter."
},
"a3tool": {
"What is a sketchbook for?": "Artists use sketchbooks to try ideas, practise and make mistakes. They do not need to be perfect.",
"Which pencil makes the darkest line?": "B stands for black: the higher the number, the softer and darker the lead. 6B is very soft.",
"Which pencil makes the lightest line?": "H stands for hard: the higher the number, the harder and lighter the lead. 4H is the hardest here.",
"What is shading with lots of crossing lines called?": "Hatching is drawing lines side by side. When a second set crosses the first, it is cross-hatching.",
"What is shading with tiny dots called?": "Stippling builds up dark and light areas with lots of tiny dots. More dots look darker.",
"What is a drawing of a bowl of fruit or objects called?": "A still life is a picture of objects that do not move, like fruit, flowers or a jug.",
"What is a picture of a person called?": "A portrait shows a person, often their face, so you can see what they look like.",
"What is a picture of countryside called?": "A landscape shows a view of the land, like hills, fields and trees.",
"What is a picture of yourself called?": "\"Self\" means you, so a self-portrait is a portrait the artist makes of themselves.",
"Which tool smudges charcoal or pastel?": "A blending stump is a stick of rolled paper used to smudge and blend charcoal or pastel.",
"What is the outside edge of a shape called in drawing?": "The outline is the line round the edge of a shape that shows where it starts and stops.",
"What do we call how something feels, like rough or smooth?": "Texture is how a surface feels, or looks like it would feel, like rough bark or smooth glass.",
"What do we call how light or dark something is?": "Tone means lightness and darkness. Artists use it to make things look solid."
},
"a4art": {
"Who painted Sunflowers and The Starry Night?": "Vincent van Gogh painted with thick, swirling brushstrokes. Sunflowers and The Starry Night are his best-known paintings.",
"Who painted the Mona Lisa?": "Leonardo da Vinci painted the Mona Lisa in Italy over 500 years ago.",
"Who painted many pictures of water lilies in his garden?": "Claude Monet painted the water lily pond in his garden at Giverny, France, again and again.",
"Who painted busy northern towns full of matchstick people?": "L. S. Lowry painted the factory towns of north-west England, with small, thin people.",
"Who made colourful cut-out paper shapes like The Snail?": "When Henri Matisse became ill and could not stand to paint, he cut shapes from painted paper instead.",
"Who helped start Cubism, painting faces from many sides at once?": "Picasso and Georges Braque began Cubism, showing a face or object from several sides at once.",
"Who painted The Hay Wain, a Suffolk river scene?": "John Constable loved the Suffolk countryside where he grew up, and painted The Hay Wain there.",
"Who painted stormy seas and glowing skies, like The Fighting Temeraire?": "J. M. W. Turner painted swirling light, storms and seas, including The Fighting Temeraire.",
"Which Mexican artist painted many self-portraits with flowers?": "Frida Kahlo, from Mexico, painted herself many times, often with flowers in her hair.",
"Who made pop art prints of soup cans?": "Andy Warhol, a Pop artist, made prints of everyday things like Campbell's soup cans.",
"Who painted giant close-up flowers in America?": "Georgia O'Keeffe painted flowers huge and close up, so people would really look at them.",
"Which sculptor made smooth curved shapes with holes, like Reclining Figure?": "Henry Moore made big, smooth sculptures of people lying down, often with holes through them.",
"Who painted the ceiling of the Sistine Chapel?": "Michelangelo spent four years painting the Sistine Chapel ceiling in the Vatican, in Rome."
},
"a4move": {
"Which artists painted light and colour quickly, outdoors?": "The Impressionists painted outside, using quick brushstrokes to catch changing light.",
"Claude Monet was an...": "Monet's painting Impression, Sunrise gave the Impressionist movement its name.",
"Pablo Picasso is best known for...": "Picasso helped invent Cubism, painting things in broken-up, block-like shapes from different sides.",
"Andy Warhol is best known for...": "Warhol made art from everyday things like soup cans and famous faces. That is Pop art.",
"Where were the oldest paintings found?": "The oldest paintings we know of are on cave walls, painted tens of thousands of years ago.",
"Which period gave us the Mona Lisa?": "The Mona Lisa was painted around 500 years ago, during the Renaissance, a time of great art and learning.",
"What do we call art made of small dots of colour, like Seurat's?": "Pointillism uses tiny dots of pure colour. Up close you see dots; step back, and they blend together.",
"What is a sculpture?": "A sculpture is three-dimensional: it has height, width and depth, so you can walk round it.",
"What is a self-portrait?": "\"Self\" means the artist, so a self-portrait is a picture an artist makes of themselves.",
"What does an architect design?": "An architect designs buildings and draws the plans that builders follow.",
"Who designed St Paul's Cathedral in London?": "Sir Christopher Wren designed St Paul's Cathedral after the Great Fire of London in 1666.",
"Which designer made famous patterned wallpapers with leaves and birds?": "William Morris was a Victorian designer whose wallpapers were full of plants, flowers and birds.",
"What do we call a painting done on wet plaster?": "Fresco means \"fresh\" in Italian. The paint soaks into wet plaster and becomes part of the wall."
},
"a5tech": {
"Which paint is thick, dries fast and can be used on canvas?": "Acrylic paint is thick and plastic-based, and it dries quickly, so you can paint over it soon.",
"Which paint is see-through and used with lots of water?": "Watercolour is thinned with lots of water, so the colours are light and you can see through them.",
"Which paint dries very slowly and was used by the Old Masters?": "Oil paint dries very slowly, so artists like Leonardo could blend it for days.",
"What is a collage?": "Collage comes from a French word for \"glue\". You stick on paper, fabric and other materials.",
"What is printing?": "Printing lets you copy the same pattern many times by pressing an inked block onto paper.",
"What is perspective in drawing?": "Things look smaller the further away they are, so drawing them smaller makes a picture look deep.",
"What is the line where the land meets the sky called?": "The horizon is the line where the land or sea seems to meet the sky.",
"Where lines meet in the distance in a perspective drawing?": "Parallel lines, like the two sides of a road, seem to meet at one spot in the distance: the vanishing point.",
"What part of a picture is nearest to you?": "The foreground is the front of the picture, closest to you. The background is furthest away.",
"What is clay hardened in a hot oven called?": "Firing heats clay in a very hot oven called a kiln, which makes it hard for good.",
"What do we call a 3D artwork carved from stone or modelled in clay?": "A sculpture is a 3D artwork, made by carving, modelling or building.",
"What is a mood board?": "Designers collect pictures, colours and materials on a mood board to plan the feel of their work.",
"Which tool spreads thick paint like butter?": "A palette knife has a flat, bendy blade, used for mixing paint and spreading it thickly."
},
"a6his": {
"Which movement did Salvador Dalí belong to, with melting clocks?": "Dalí was a Surrealist. Surrealists painted strange, dream-like scenes, like his melting clocks.",
"Which British artist is known for a shark preserved in a tank and for spot paintings?": "Damien Hirst became famous in the 1990s for a shark in a tank and for rows of coloured spots.",
"Which artist made dripped and splashed paintings called action painting?": "Jackson Pollock laid his canvas on the floor and dripped and flung paint onto it.",
"Who painted Girl with a Pearl Earring?": "Johannes Vermeer was a Dutch painter. He painted Girl with a Pearl Earring around 1665.",
"Which artist painted The Scream?": "Edvard Munch was a Norwegian artist who painted The Scream to show a feeling of fear.",
"Which street artist from Bristol is famous but keeps their identity secret?": "Banksy paints with stencils on walls, starting in Bristol, but nobody knows for sure who Banksy is.",
"Which British artist painted bright swimming pools in California?": "David Hockney moved to California and painted sunny swimming pools, like A Bigger Splash.",
"Which sculptor made the Angel of the North?": "Antony Gormley made the huge steel Angel of the North, which stands near Gateshead.",
"Which Yorkshire-born sculptor, who worked in St Ives, made smooth abstract forms with holes?": "Barbara Hepworth was born in Wakefield, Yorkshire, and worked in St Ives, Cornwall, carving smooth shapes with holes through them.",
"Which Japanese artist made the woodblock print The Great Wave?": "Katsushika Hokusai made The Great Wave as a woodblock print in Japan about 200 years ago.",
"What is abstract art?": "Abstract art uses shapes, colours and lines to show ideas or feelings, not real-looking things.",
"Which art gallery in London is in an old power station?": "Tate Modern is in the old Bankside Power Station by the River Thames. Its huge Turbine Hall once held the generators.",
"Which Renaissance artist designed flying machines in his notebooks?": "Leonardo da Vinci filled notebooks with drawings of machines, including ideas for flying machines."
}
};

/* ---------- pictures ---------- */
const E=(s,sz)=>`<div style="font-size:${sz||52}px;line-height:1.3">${s}</div>`;
const lab=a=>`<div class="tv-row">${a.map(([e,t])=>`<div style="text-align:center;margin:4px 10px"><div style="font-size:46px;line-height:1.2">${e}</div><div style="font-size:19px;font-weight:600">${t}</div></div>`).join('')}</div>`;
const arrow=(a,sym='→')=>`<div class="tv-row" style="font-size:22px">${a.map(([e,t])=>`<div style="text-align:center;margin:2px 4px"><div style="font-size:44px">${e}</div><div style="font-weight:600">${t}</div></div>`).join(`<span style="font-size:34px">${sym}</span>`)}</div>`;
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto"><rect width="${w}" height="${h}" rx="14" fill="#fffdf6"/>${body}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||18}" font-weight="${o.w||600}" fill="${o.c||'#2b2350'}" text-anchor="${o.a||'middle'}" font-family="Fredoka,sans-serif">${t}</text>`;
/* torch, object and shadow on a screen */
const shadowPic=(near)=>{const ox=near?150:230,h=near?110:62;return svg(460,200,`<circle cx="40" cy="100" r="18" fill="#ffd34d"/><path d="M58 100 L${ox} ${100-(near?22:14)} M58 100 L${ox} ${100+(near?22:14)}" stroke="#ffd34d" stroke-width="3" opacity=".7"/>
 <rect x="${ox}" y="${100-(near?22:14)}" width="14" height="${near?44:28}" rx="4" fill="#8a5a2b"/><rect x="400" y="20" width="10" height="160" fill="#999"/>
 <rect x="384" y="${100-h/2}" width="16" height="${h}" rx="4" fill="#333" opacity=".8"/>${tx(40,150,'torch')}${tx(ox+7,175,'object')}${tx(392,195,'shadow')}`)};
/* colour wheel: 3 primaries + 3 secondaries */
const wheel=()=>{const C=[['red','#e53935'],['orange','#fb8c00'],['yellow','#fdd835'],['green','#43a047'],['blue','#1e88e5'],['purple','#8e24aa']];
 const seg=(i)=>{const a0=(i*60-120)*Math.PI/180,a1=((i+1)*60-120)*Math.PI/180,r=80;return `M100 100 L${100+r*Math.cos(a0)} ${100+r*Math.sin(a0)} A${r} ${r} 0 0 1 ${100+r*Math.cos(a1)} ${100+r*Math.sin(a1)}Z`};
 return svg(200,200,C.map(([n,c],i)=>`<path d="${seg(i)}" fill="${c}" stroke="#fff" stroke-width="3"/>`).join('')+C.map(([n],i)=>{const a=((i+.5)*60-120)*Math.PI/180;return tx(100+52*Math.cos(a),106+52*Math.sin(a),n,{s:14,c:'#fff'})}).join(''))};
/* circuit: cell, bulb, switch in one loop */
const circuit=(open)=>svg(360,200,`<path d="M60 60 H300 V150 H60 Z" fill="none" stroke="#2b2350" stroke-width="4"/>
 <rect x="150" y="46" width="40" height="28" fill="#fffdf6"/><line x1="160" y1="40" x2="160" y2="80" stroke="#2b2350" stroke-width="4"/><line x1="176" y1="50" x2="176" y2="70" stroke="#2b2350" stroke-width="7"/>
 <circle cx="300" cy="105" r="20" fill="${open?'#fffdf6':'#fff3a0'}" stroke="#2b2350" stroke-width="4"/><path d="M286 91 L314 119 M314 91 L286 119" stroke="#2b2350" stroke-width="3"/>
 <rect x="150" y="140" width="60" height="20" fill="#fffdf6"/><circle cx="150" cy="150" r="5" fill="#2b2350"/><circle cx="210" cy="150" r="5" fill="#2b2350"/><line x1="150" y1="150" x2="${open?200:210}" y2="${open?122:150}" stroke="#2b2350" stroke-width="4"/>
 ${tx(168,30,'cell')}${tx(272,111,'bulb',{a:'end'})}${tx(180,190,open?'switch open: off':'switch closed: on')}`);
/* stave with clef, optional letter labels, optional note at step st (0 = bottom line E) */
const ys=s=>168-s*11;
const stave=(o={})=>{let s='';for(let i=0;i<5;i++)s+=`<line x1="20" x2="256" y1="${ys(i*2)}" y2="${ys(i*2)}" stroke="#333" stroke-width="2.4"/>`;
 s+=`<g transform="translate(52 ${ys(-1)}) scale(1.57)"><path d="M0 0c-6 4-12 2-12-4s8-8 12-2l-6-84c-2-10 8-14 10-6s-8 18-18 30-10 26 6 28 16-10 8-18-16-4-14 4" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/></g>`;
 if(o.labels==='lines')['E','G','B','D','F'].forEach((l,i)=>s+=tx(280,ys(i*2)+6,l,{s:18,c:'#c2185b',w:800}));
 if(o.labels==='spaces')['F','A','C','E'].forEach((l,i)=>s+=tx(280,ys(i*2+1)+6,l,{s:18,c:'#1565c0',w:800}));
 if(o.note!==undefined){const st=o.note,y=ys(st);if(st<=-2)s+=`<line x1="134" x2="186" y1="${ys(-2)}" y2="${ys(-2)}" stroke="#333" stroke-width="2"/>`;
  s+=`<ellipse cx="160" cy="${y}" rx="14" ry="10" transform="rotate(-20 160 ${y})" fill="#333"/>`+(st<4?`<line x1="172" x2="172" y1="${y}" y2="${y-70}" stroke="#333" stroke-width="3"/>`:`<line x1="148" x2="148" y1="${y}" y2="${y+70}" stroke="#333" stroke-width="3"/>`)}
 return svg(320,210,s)};
/* note values */
const note=k=>{const h=f=>`<ellipse cx="30" cy="60" rx="11" ry="8" transform="rotate(-20 30 60)" fill="${f?'#333':'#fffdf6'}" stroke="#333" stroke-width="3"/>`,st='<line x1="40" x2="40" y1="58" y2="12" stroke="#333" stroke-width="3"/>';
 return `<svg viewBox="0 0 70 80" width="80" height="92"><rect width="70" height="80" rx="12" fill="#fffdf6"/>${{semibreve:h(0),minim:h(0)+st,crotchet:h(1)+st,quaver:h(1)+st+'<path d="M40 12c4 14 18 18 14 34" stroke="#333" stroke-width="3.5" fill="none"/>'}[k]}</svg>`};
const notes=ks=>`<div class="tv-row">${ks.map(k=>`<div style="text-align:center">${note(k)}<div style="font-size:18px;font-weight:600">${k}</div></div>`).join('')}</div>`;

/* ---------- registering bank skills ---------- */
const ROOM={s:'a-sci',m:'a-mus',a:'a-art'};
const S=(id,y,beats,why)=>{const key=`K:${ROOM[id[0]]}:${id}`;const bc=BC[id];if(!bc)throw new Error('teach-sci: no reasons for '+id);
 T.bank(key,{y,lesson:beats.map(x=>Array.isArray(x)?b(x[0],x[1]):b(x)),because:bc,why:T.mcs(why)})};

/* ================= SCIENCE: Year 3 ================= */
S('s3pjob',3,[['Every part of a plant has a job. Roots, stem, leaves and flower work as a team.',lab([['🟫','roots'],['🌱','stem'],['🍃','leaves'],['🌸','flower']])],
 ['Roots hold the plant in the ground and soak up water and nutrients from the soil.',E('🌱<br>〰️💧〰️')],
 ['The stem holds the plant up. Thin tubes inside carry water up from the roots to the leaves.',E('💧⬆️🌿')],
 ['Leaves make food. They use sunlight, water and carbon dioxide gas to make sugar, and give out oxygen.',E('☀️ + 💧 + CO₂ → 🍃 → sugar + O₂',34)],
 ['The flower has bright petals and nectar to attract insects, which carry pollen so seeds can form.',E('🌸🐝')]],
 [['Why does a plant in a dark cupboard grow pale and weak?','Its leaves need light to make food',['Cupboards are too cold for roots','Plants do not like being alone'],'Without sunlight, leaves cannot make the sugar the plant lives on.'],
  ['Why does a white flower in blue water turn blue?','Tubes in the stem carry the water up to the petals',['The petals soak up blue light','The flower paints itself'],'Water travels up the stem to every part of the plant, colour and all.']]);
S('s3plife',3,[['A flowering plant goes round a life cycle: seed, seedling, adult plant, flower, then new seeds.',arrow([['🌰','seed'],['🌱','seedling'],['🪴','plant'],['🌸','flower']])],
 ['Pollination: insects like bees visit flowers for sweet nectar. Yellow pollen sticks to them and rubs off on the next flower.',E('🌼 🐝 ➡️ 🌸')],
 ['After pollination, the flower makes seeds. Seeds are spread away by wind, animals, water, or by hooking onto fur.',lab([['🌬️','wind'],['🐿️','animals'],['🌊','water'],['🦊','fur hooks']])],
 ['Germination is when a seed starts to grow. It needs water and warmth.',E('🌰 + 💧 + 🌡️ → 🌱')]],
 [['Why do plants spread their seeds far away?','So the new plants have their own space, light and water',['So the parent plant can rest','Because seeds dislike each other'],'Seeds right next to the parent would have to share its light, water and space.'],
  ['Why do dandelion seeds have fluffy parachutes?','So the wind can carry them far',['To keep them warm','So bees can eat them'],'The fluff catches the wind, like a parachute.']]);
S('s3food',3,[['Animals, including us, cannot make their own food. We eat to get energy and to grow.',E('🍽️ → ⚡ + 📏')],
 ['Carbohydrates, like pasta, bread and rice, give us energy. Protein, like eggs, fish and meat, helps us grow and repair.',lab([['🍝','carbohydrate'],['🥚','protein'],['🧈','fat']])],
 ['Fruit and vegetables give vitamins and fibre. Fibre helps our gut. Calcium in milk builds bones and teeth.',lab([['🍊','vitamin C'],['🥦','fibre'],['🥛','calcium']])],
 ['A balanced diet means the right amounts of every food group. Sweets and fat only a little.',E('🥦🍝🥚🥛🍎 … 🍬')]],
 [['Why is a balanced diet better than eating only fruit?','Each food group does a different job in the body',['Fruit is bad for you','Fruit has no energy at all'],'We need protein to grow, carbohydrates for energy, and vitamins and minerals to stay healthy.']]);
S('s3bone',3,[['Our skeleton is all our bones together. It supports us, protects our organs and helps us move.',E('💀🦴')],
 ['The skull protects the brain. The ribs protect the heart and lungs. The spine is the backbone. The femur, in the thigh, is longest.',lab([['🧠','skull'],['🫁','ribs'],['🦴','spine and femur']])],
 ['Muscles move bones by pulling. When a muscle contracts, it gets shorter and fatter. Bones bend at joints.',E('💪')],
 ['Some animals have a skeleton inside, like a horse. Some, like a beetle, have an exoskeleton outside. A jellyfish has no skeleton.',lab([['🐴','inside'],['🪲','outside'],['🪼','none']])]],
 [['Why do muscles work in pairs?','A muscle can only pull, so another muscle pulls the bone back',['Two muscles are twice as strong','One is spare in case it breaks'],'Muscles can pull but never push.']]);
S('s3rock',3,[['There are three types of rock. They are named after how they were made.',lab([['🌋','igneous'],['🏖️','sedimentary'],['🔥⬇️','metamorphic']])],
 ['Igneous rock forms when hot melted rock, magma or lava, cools and hardens. Granite and basalt are igneous.',E('🌋 → 🪨')],
 ['Sedimentary rock forms from layers of sand, mud and shells pressed together. Chalk and sandstone are sedimentary.',`<div style="width:220px;margin:auto">${['#e8d5a3','#c9a86b','#efe9dc','#b08850'].map(c=>`<div style="height:22px;background:${c};border:1px solid #8a6d3b"></div>`).join('')}</div>`],
 ['Metamorphic rock is old rock changed by heat and pressure deep underground. Marble and slate are metamorphic.',E('🪨 + 🔥 + ⬇️ = 💎')],
 ['Rocks behave differently. Chalk soaks up water. Slate and granite are hard, and water cannot soak in.',lab([['🧽','chalk: soaks'],['🛡️','slate: waterproof']])]],
 [['How can you tell sedimentary rock apart?','It is often in layers and may have fossils',['It always glows','It is always black and shiny'],'It is made by layers settling on top of each other, which can bury living things.']]);
S('s3foss',3,[['A fossil is the remains of a living thing turned to rock. Hard parts like bones and shells last longest.',E('🦴🐚 → 🪨')],
 ['How a fossil forms: an animal dies, mud buries it quickly, the layers turn to rock, then minerals replace the bones.',arrow([['🐟','dies'],['🟫','buried'],['🪨','turns to rock']])],
 ['Fossils are found in sedimentary rock. Mary Anning found famous sea-reptile fossils at Lyme Regis.',E('🦕🔍')],
 ['Soil is tiny bits of rock mixed with humus, which is rotted plants and animals. Worms mix it and let air in.',E('🪨 + 🍂 + 🪱 = 🟫')],
 ['Clay soil has tiny grains and holds water. Sandy soil has big grains, so water drains through fast.',lab([['🧱','clay: holds water'],['🏖️','sand: drains fast']])]],
 [['Why are fossils not found in igneous rock?','Igneous rock was melted, which would destroy any remains',['Igneous rock is too young','Animals never lived near volcanoes'],'Igneous rock forms from molten rock, so nothing living could be kept in it.']]);
S('s3lite',3,[['We need light to see. Darkness is simply no light.',E('💡👀')],
 ['A light source makes its own light, like the Sun, a candle or a torch. The Moon and mirrors only reflect light.',lab([['☀️','source'],['🕯️','source'],['🌕','reflects'],['🪞','reflects']])],
 ['Light travels in straight lines. It bounces off things and into our eyes. That is how we see a book.',svg(360,140,`<text x="40" y="70" font-size="40">💡</text><line x1="80" y1="60" x2="200" y2="100" stroke="#f9a825" stroke-width="4"/><text x="190" y="125" font-size="34">📕</text><line x1="225" y1="100" x2="300" y2="55" stroke="#f9a825" stroke-width="4"/><text x="300" y="60" font-size="34">👁️</text>`)],
 ['Smooth, shiny surfaces reflect light best. That is why reflective strips help cyclists be seen.',E('🚲✨')],
 ['Never look straight at the Sun: its light can damage your eyes. Sunglasses help protect them.',E('🕶️☀️')]],
 [['Why can we see the Moon at night?','It reflects light from the Sun',['It makes its own light','Street lights shine on it'],'The Moon is a rock: it only bounces sunlight back to us.']]);
S('s3shad',3,[['A shadow forms when an object blocks light. Light travels in straight lines, so it cannot bend round.',shadowPic(false)],
 ['Opaque things block all light and make dark shadows. Translucent things let some through. Transparent things let all light through.',lab([['🪵','opaque'],['📜','translucent'],['🪟','transparent']])],
 ['Move the torch closer to the object, and the shadow gets bigger. Move it away, and the shadow gets smaller.',shadowPic(true)],
 ['Sun high at midday: short shadow. Sun low, morning or evening: long shadow. Shadows fall away from the light.',E('🌅 long … ☀️ short … 🌇 long',34)]],
 [['Why is a shadow the same shape as the object?','Light travels in straight lines, so it is blocked in the object\'s outline',['Shadows copy what they see','The object paints it'],'Straight light rays are stopped exactly at the edge of the object.']]);
S('s3forc',3,[['A force is a push or a pull. Forces can make things start, stop, speed up, slow down or change shape.',lab([['🦶⚽','push'],['🗄️','pull']])],
 ['Friction is a force between surfaces that rub. It slows things down. Rough surfaces make more friction than smooth ones.',lab([['🧊','smooth: little friction'],['🟫','carpet: lots']])],
 ['Sometimes we want more friction, like grippy trainers, brakes and grit on ice. Sometimes less, like oil on a chain.',E('👟🚲🧂')],
 ['Gravity pulls things down to the Earth. We measure forces in newtons.',E('🍎⬇️🌍')]],
 [['Why does a toy car go further on ice than on carpet?','Ice is smooth, so there is less friction',['Ice is colder','Carpet pulls cars backwards'],'Less friction means less force slowing the car down.']]);
S('s3mag',3,[['Magnets attract some metals: iron, nickel and cobalt. Steel is mostly iron, so it is magnetic too. Most metals are not.',lab([['🔩','iron: yes'],['🥫','aluminium: no'],['🪙','copper: no']])],
 ['A magnet has a north pole and a south pole. Different poles attract. The same poles repel, pushing apart.',E('N S ➡️⬅️ N S &nbsp;&nbsp; N ⬅️➡️ N',36)],
 ['Magnets act at a distance, and their pull can pass through paper and card.',E('🧲 ... 📄 ... 📎')],
 ['A compass needle is a tiny magnet. It lines up with the Earth and points north.',E('🧭')]],
 [['Why does a compass needle point north?','It is a magnet lining up with the Earth\'s magnetism',['North is downhill','The wind blows it'],'The Earth acts like a giant magnet.']]);

/* ================= SCIENCE: Year 4 ================= */
S('s4key',4,[['Animals with a backbone are vertebrates. Animals without one are invertebrates, like snails and insects.',lab([['🐟','vertebrate'],['🐌','invertebrate']])],
 ['Vertebrates are in five groups: mammals, birds, fish, reptiles and amphibians.',lab([['🐄','mammals'],['🐦','birds'],['🐟','fish'],['🦎','reptiles'],['🐸','amphibians']])],
 ['Mammals have fur and feed babies milk. Birds have feathers. Fish have gills and fins. Reptiles have dry scaly skin. Amphibians have damp skin.',E('🦇🐋 = mammals',38)],
 ['A classification key asks yes or no questions to sort living things. Does it have six legs? Insect. Eight legs? Spider.',lab([['🐜','6 legs: insect'],['🕷️','8 legs: spider']])]],
 [['Why is a whale a mammal, not a fish?','It breathes air and feeds its baby milk',['It is very big','It lives in the sea'],'Living in water does not make an animal a fish. Mammals breathe air and make milk.']]);
S('s4env',4,[['Habitats can change. Some changes are natural, like floods. Some are made by people, like roads and cutting down forests.',lab([['🌊','flood'],['🛣️','road'],['🪓','felling']])],
 ['When a habitat is lost, animals lose their homes and food. Some become endangered. If all die, they are extinct.',lab([['🐼','endangered'],['🦤','extinct']])],
 ['People can help: planting hedgerows, making ponds, nature reserves, hedgehog holes, and recycling to cut litter and plastic.',E('🌳🐸🦔♻️')],
 ['Bees matter because they pollinate our crops. Many fruits need them.',E('🐝🍎🍓')]],
 [['Why is plastic litter in the sea dangerous?','Animals can get trapped in it or swallow it',['It makes the sea warmer','It feeds the fish'],'Turtles and birds can mistake plastic for food or get tangled.']]);
S('s4dig',4,[['We have three main kinds of teeth: incisors cut, canines tear, and molars grind.',lab([['🔪','incisors: cut'],['🐺','canines: tear'],['⚙️','molars: grind']])],
 ['Digestion starts in the mouth. Teeth chew, and saliva softens food. The oesophagus carries it to the stomach.',arrow([['👄','mouth'],['⬇️','oesophagus'],['🫃','stomach']])],
 ['The stomach churns food with acid. The small intestine absorbs nutrients into the blood. The large intestine takes back water.',arrow([['🫃','stomach'],['〰️','small intestine'],['💧','large intestine']])],
 ['Sugar and plaque cause tooth decay. Brush for two minutes, twice a day. We grow two sets of teeth.',E('🪥🦷⏱️')]],
 [['Why do cows have lots of molars?','They grind tough grass all day',['They tear meat','They need them to drink'],'Flat molars are made for grinding plants.']]);
S('s4chain',4,[['A food chain shows what eats what. It always starts with a plant, the producer, which makes food from sunlight.',arrow([['☀️','Sun'],['🌿','grass'],['🐇','rabbit'],['🦊','fox']])],
 ['The arrows mean "is eaten by". The arrow points from the food to the eater, showing where the energy goes.',E('🌿 → 🐇',44)],
 ['A predator hunts other animals. The animals it hunts are its prey. The fox is the predator, the rabbit the prey.',lab([['🦊','predator'],['🐇','prey']])],
 ['Herbivores eat only plants. Carnivores eat only meat. Omnivores eat both.',lab([['🐄','herbivore'],['🦁','carnivore'],['🦡','omnivore']])]],
 [['Why does every food chain start with a plant?','Plants make their own food from sunlight',['Plants are the biggest','Animals are scared of plants'],'Every other living thing in the chain relies on the energy the plant trapped.']]);
S('s4state',4,[['Everything is a solid, a liquid or a gas. Water can be all three: ice, water and steam.',lab([['🧊','solid'],['💧','liquid'],['♨️','gas']])],
 ['A solid keeps its shape. A liquid flows and takes the shape of its container. A gas spreads out to fill any space.',E('🧱 🥛 🎈')],
 ['Melting: solid to liquid. Freezing: liquid to solid. Evaporating: liquid to gas. Condensing: gas to liquid.',arrow([['🧊','melting'],['💧','evaporating'],['♨️','']],'⇄')],
 ['Water freezes at 0 °C and boils at 100 °C. Puddles evaporate. Water vapour condenses on cold windows.',E('🌡️ 0 °C 🧊 &nbsp; 100 °C ♨️',34)]],
 [['Why is sand not a liquid, even though you can pour it?','Each grain is a tiny solid that keeps its shape',['It is a liquid when dry','It is a gas'],'Pouring is not enough: each grain keeps its own shape, so sand is a solid.']]);
S('s4cycle',4,[['The water cycle: the same water goes round and round, for millions of years.',arrow([['☀️🌊','evaporation'],['☁️','condensation'],['🌧️','precipitation'],['🏞️','collection']])],
 ['Evaporation: the Sun heats water in seas and lakes, and it rises as water vapour, a gas. It is faster when warm and windy.',E('☀️ ➡️ 🌊 ⬆️')],
 ['Condensation: high up it is cold, so water vapour turns into tiny drops that form clouds.',E('♨️ ➡️ ☁️')],
 ['Precipitation is rain, snow, sleet or hail. Then the water collects in rivers, lakes, seas and underground.',E('🌧️❄️ ➡️ 🏞️')]],
 [['Why do clothes dry faster on a warm, windy day?','Warmth and wind make water evaporate faster',['The wind squeezes them dry','Warm air is wetter'],'Heat gives water energy to escape, and wind carries the damp air away.']]);
S('s4snd',4,[['Sound is made when something vibrates. The vibrations travel through the air to our ears, where the eardrum vibrates.',E('🥁〰️〰️👂')],
 ['Sound needs something to travel through. It is faster in solids than in air, and cannot cross empty space.',lab([['🧱','solid: fastest'],['💨','air'],['🌌','space: none']])],
 ['Pitch is how high or low a sound is. Short, tight strings vibrate fast and make high notes. Long, loose strings make low notes.',lab([['🎻','high'],['🎸','low']])],
 ['Bigger vibrations make louder sounds, like hitting a drum harder. Sounds get fainter as they travel further away.',E('🥁💥🔊')],
 ['Light is much faster than sound. That is why we see lightning before we hear thunder.',E('⚡ … 🔊')]],
 [['Why does a bottle with more water make a higher note?','There is less air inside, so it vibrates faster',['Water sings','Heavy bottles are louder'],'A shorter column of air vibrates faster, giving a higher pitch.']]);
S('s4circ',4,[['A bulb lights only if the circuit is a complete loop with a cell. Any gap stops the electricity.',circuit(false)],
 ['A switch makes or breaks the gap. Open switch: gap, bulb off. Closed switch: complete loop, bulb on.',circuit(true)],
 ['Conductors, like copper and other metals, let electricity through. Insulators, like plastic and rubber, do not.',lab([['🪙','conductor'],['🧤','insulator']])],
 ['Mains electricity comes from plug sockets and is dangerous. Water conducts electricity, so keep wet hands away.',E('🔌⚠️💧')]],
 [['Why are wires covered in plastic?','Plastic is an insulator, so electricity cannot reach us',['Plastic makes it flow faster','It is only for colour'],'The metal inside carries the electricity; the plastic keeps it in.']]);
S('s4fair',4,[['In a fair test, change only one thing, the variable. Keep everything else the same.',E('🔁 1 change · everything else the same',30)],
 ['Testing balls? Change the ball. Keep the same height and floor. Measure how high each one bounces.',E('🏀⚽🎾 ⬇️ 📏')],
 ['A prediction is what you think will happen, before the test. A conclusion is what the results show, after.',lab([['🤔','prediction: before'],['✅','conclusion: after']])],
 ['Repeat tests to check they are reliable. If one result is very different, test it again.',E('🔁🔁🔁')],
 ['Use the right tool: thermometer for temperature, stopwatch for time, hand lens to look closely, force meter for newtons.',lab([['🌡️','thermometer'],['⏱️','stopwatch'],['🔍','hand lens']])]],
 [['Why must only one thing change in a fair test?','So we know what caused any difference',['So the test is quicker','So nobody can cheat'],'If two things change, you cannot tell which one made the difference.']]);
S('s4results',4,[['Results are numbers. To find the biggest or smallest, compare the numbers carefully.',V2([['rubber','60 cm'],['tennis','45 cm'],['foam','10 cm']])],
 ['To find a difference, take the smaller number from the bigger one. 15 minutes take away 5 minutes is 10 minutes.',E('15 − 5 = 10',40)],
 ['On a bar chart, the tallest bar is the biggest number. A line going up on a line graph means the amount is increasing.',`<svg viewBox="0 0 220 120" width="220"><rect width="220" height="120" rx="10" fill="#fffdf6"/><rect x="30" y="60" width="30" height="50" fill="#7cd6ff"/><rect x="80" y="20" width="30" height="90" fill="#ff8fc0"/><rect x="130" y="80" width="30" height="30" fill="#ffe48a"/><line x1="20" y1="110" x2="200" y2="110" stroke="#333" stroke-width="2"/></svg>`],
 ['Then ask what the results mean. The plant in the light grew more, so light helps plants grow.',E('🪟🌱📏')]],
 [['A faster melt takes more or fewer minutes?','Fewer minutes',['More minutes','The same minutes'],'The quickest one finishes first, so it has the smallest time.']]);

/* ================= SCIENCE: Year 5 ================= */
S('s5cyc',5,[['Animals have life cycles. Mammals give birth to live young and feed them milk. Birds lay hard-shelled eggs.',lab([['🐄','live young'],['🥚','eggs']])],
 ['Some animals change shape completely as they grow. This is metamorphosis.',arrow([['🥚','egg'],['🐛','caterpillar'],['🫘','chrysalis'],['🦋','adult']])],
 ['A frog goes from egg to tadpole to froglet to adult.',arrow([['🫧','egg'],['〰️','tadpole'],['🐸','froglet'],['🐸','adult']])],
 ['In a flower, the stamen makes pollen and the stigma catches it. Then seeds form. Plants can also grow from runners, bulbs or cuttings.',lab([['🌸','stamen and stigma'],['🍓','runners'],['🧅','bulbs']])],
 ['Jane Goodall studied chimpanzees. David Attenborough makes wildlife films like Blue Planet.',E('🐒🎥')]],
 [['Why is the platypus surprising?','It is a mammal that lays eggs',['It is a bird with fur','It is a fish that walks'],'It has fur and makes milk, like all mammals, but it lays eggs.']]);
S('s5age',5,[['Humans grow through stages: baby, child, teenager, adult, old age.',arrow([['👶','baby'],['🧒','child'],['🧑','teenager'],['🧔','adult'],['👵','old age']])],
 ['Gestation is the time a baby grows inside its mother. For humans it is about 9 months.',E('🤰 9 months',40)],
 ['Bigger animals usually have longer gestation: elephant about 22 months, horse 11 months, mouse about 3 weeks.',lab([['🐘','22 months'],['🐴','11 months'],['🐭','3 weeks']])],
 ['Adolescence comes after childhood. Puberty is when the body changes into an adult body. In old age, bones weaken and hair turns grey.',E('🧒➡️🧑 ... 👴')],
 ['Babies grow fastest. Exercise and a balanced diet keep us healthy as we age.',E('🏃🥗')]],
 [['Why does an elephant take so long to be born?','Its baby is huge and needs a long time to grow',['Elephants are lazy','It waits for warm weather'],'Bigger babies generally take longer to develop.']]);
S('s5mat',5,[['When sugar dissolves, it breaks into tiny bits, too small to see, that mix with the water. That makes a solution.',E('🧂 + 💧 = 🥤')],
 ['Separating: sieve big bits, filter out sand, use a magnet for iron, and evaporate water to get salt back.',lab([['🥣','sieve'],['☕','filter'],['🧲','magnet'],['☀️','evaporate']])],
 ['Reversible changes can be undone, like melting chocolate or dissolving salt.',E('🍫 ⇄ 🫗')],
 ['Irreversible changes make new materials and cannot be undone: burning, baking, rusting, and vinegar with bicarbonate making carbon dioxide gas.',lab([['🔥','burning'],['🎂','baking'],['🔩','rusting']])]],
 [['Why is baking a cake irreversible?','Heat makes new materials, so you cannot get the eggs back',['The cake is too big','The oven locks it in'],'A new material has formed.']]);
S('s5sp',5,[['Eight planets orbit the Sun. In order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.',E('☀️ ☿ ♀ 🌍 ♂ ♃ ♄ ⛢ ♆',34)],
 ['Mercury is closest. Venus is hottest. Mars is the Red Planet. Jupiter is the largest. Saturn has rings. Neptune is furthest.',lab([['🔴','Mars'],['🟠','Jupiter'],['🪐','Saturn']])],
 ['The Earth spins once every 24 hours, giving day and night. The Sun seems to move from east to west.',E('🌍🔄 ☀️')],
 ['The Earth orbits the Sun in about 365 days. The Moon orbits the Earth in about 28 days. All three are roughly spheres.',E('🌕 ➰ 🌍 ➰ ☀️')],
 ['In 1969, Neil Armstrong became the first person to walk on the Moon.',E('🧑‍🚀🌕')]],
 [['Why do we have day and night?','The Earth spins on its axis',['The Sun goes round the Earth','The Moon covers the Sun'],'Our side of the Earth turns towards the Sun, then away.']]);
S('s5frc',5,[['Gravity pulls everything towards the Earth. Weight is the force of gravity, measured in newtons. Isaac Newton studied it.',E('🍎⬇️🌍')],
 ['Air resistance and water resistance slow moving things. Parachutes catch lots of air; pointed boats cut through water.',lab([['🪂','air resistance'],['⛵','water resistance']])],
 ['Friction acts when surfaces rub. A smooth floor has less friction than grass.',E('⚽ ➡️➡️')],
 ['Simple machines help us. A lever turns on a pivot. A pulley lifts with a wheel and rope. Gears are toothed wheels.',lab([['⚖️','lever'],['🏗️','pulley'],['⚙️','gears']])],
 ['A big gear turns a small gear faster, because the small one has fewer teeth to go round.',E('⚙️⚙️')]],
 [['Why does a lever make lifting easier?','A long arm turns a small push into a big push',['It makes things lighter','It uses magnets'],'Pushing a long way at one end gives a big force over a short distance at the other.']]);
S('s5props',5,[['We choose materials for their properties: is it transparent, hard, flexible, waterproof, magnetic?',lab([['🪟','transparent'],['💎','hard'],['🎈','flexible'],['☔','waterproof']])],
 ['Metals conduct heat and electricity. Plastic, wood and wool are insulators.',lab([['🍳','metal: conductor'],['🧤','plastic: insulator']])],
 ['Transparent lets all light through. Translucent lets some through. Opaque lets none through.',lab([['🪟','glass'],['🌫️','frosted'],['🧱','brick']])],
 ['Some materials are magnetic, like iron and steel. Some dissolve, like sugar. Diamond is the hardest.',E('🧲📎 &nbsp; 🍬💧 &nbsp; 💎')]],
 [['Why is a saucepan made of metal with a plastic handle?','Metal carries heat to the food; plastic keeps the handle cool',['Plastic is stronger','Metal is see-through'],'Choose each material for its job: a conductor for cooking, an insulator for holding.']]);

/* ================= SCIENCE: Year 6 ================= */
S('s6cls',6,[['Carl Linnaeus gave living things two-part scientific names, like Homo sapiens for humans.',E('📜 Homo sapiens',34)],
 ['Living things are sorted into big groups: animals, plants, fungi and micro-organisms.',lab([['🐾','animals'],['🌳','plants'],['🍄','fungi'],['🦠','micro-organisms']])],
 ['Micro-organisms are tiny. Yeast makes bread rise; mould grows on old bread. Mushrooms are fungi, not plants.',lab([['🍞','yeast'],['🍄','mushroom']])],
 ['Invertebrate groups: insects have six legs, arachnids like spiders eight, crustaceans like crabs have hard shells, molluscs like snails are soft-bodied.',lab([['🐜','insect'],['🕷️','arachnid'],['🦀','crustacean'],['🐌','mollusc']])],
 ['Plants: flowering plants make seeds in fruit. Ferns and mosses use spores.',lab([['🌻','seeds'],['🌿','spores']])]],
 [['Why are mushrooms not plants?','They cannot make food from sunlight',['They are too small','They grow in the dark'],'Fungi feed on dead or rotting things instead.']]);
S('s6evo',6,[['Children inherit features from both parents, so they look similar but not identical.',E('👩 + 👨 ➡️ 🧒')],
 ['An adaptation is a feature that helps a living thing survive: a polar bear\'s white fur, a cactus\'s spines, a giraffe\'s long neck.',lab([['🐻‍❄️','white fur'],['🌵','spines'],['🦒','long neck']])],
 ['Natural selection: the best-suited survive and have young, passing on their features. Over many generations, this is evolution.',E('🐦🐦🐦 ➡️ 🐦🐦 ➡️ 🦜')],
 ['Charles Darwin studied finches on the Galápagos Islands and wrote On the Origin of Species. Alfred Russel Wallace had the same idea.',E('🐢🐦📖')],
 ['Fossils give evidence: they show living things changing over time.',E('🦴⏳')]],
 [['What does "fittest" mean in "survival of the fittest"?','Best suited to the habitat',['Strongest at sport','Biggest animal'],'It is about being well suited, not about muscles.']]);
S('s6hrt',6,[['The heart is a muscle that pumps blood round the body. It has four chambers.',E('❤️')],
 ['Arteries carry blood away from the heart. Veins carry it back. Capillaries are the tiniest vessels.',lab([['➡️','arteries: away'],['⬅️','veins: back'],['〰️','capillaries']])],
 ['Blood picks up oxygen in the lungs and takes oxygen and nutrients to the muscles. It brings carbon dioxide back to the lungs.',arrow([['🫁','lungs: oxygen in'],['❤️','heart'],['💪','muscles']])],
 ['Exercise makes your heart rate go up and makes the heart stronger. You can feel your pulse at your wrist or neck.',E('🏃❤️📈')],
 ['William Harvey discovered blood circulates, in 1628. Smoking harms the body; nicotine is addictive.',E('📜🚭')]],
 [['Why does your heart beat faster when you run?','Your muscles need more oxygen, so more blood must be pumped',['The heart is scared','Running shakes it'],'Working muscles use more oxygen.']]);
S('s6lit',6,[['Light travels in straight lines. We see things when light from them enters our eyes.',E('💡➡️📕➡️👁️')],
 ['Light bends, or refracts, when it passes from air into water. A prism splits white light into seven rainbow colours.',E('🔺🌈')],
 ['Mirrors reflect light. A periscope uses two mirrors to see round corners.',E('🪞↪️🪞')],
 ['Circuit symbols: a cell is a long and a short line. A bulb is a circle with a cross.',svg(300,110,`<line x1="40" y1="30" x2="40" y2="80" stroke="#333" stroke-width="4"/><line x1="56" y1="42" x2="56" y2="68" stroke="#333" stroke-width="8"/>${tx(48,104,'cell')}<circle cx="200" cy="55" r="24" fill="none" stroke="#333" stroke-width="4"/><path d="M183 38 L217 72 M217 38 L183 72" stroke="#333" stroke-width="3"/>${tx(200,104,'bulb')}`)],
 ['More cells, measured in volts, make bulbs brighter. More bulbs on one cell make each one dimmer.',lab([['🔋🔋💡','brighter'],['🔋💡💡','dimmer']])]],
 [['Why is light bending in water called refraction?','Light changes direction as it slows down in water',['Water reflects it back','Water makes new light'],'Light slows in water, so its path bends.']]);

/* ================= MUSIC ================= */
S('m3word',3,[['Music uses Italian words. Forte means loud. Piano means quiet.',lab([['🔊','forte: loud'],['🔈','piano: quiet']])],
 ['Crescendo means getting louder. Diminuendo means getting quieter.',E('&lt; crescendo &nbsp; &gt; diminuendo',32)],
 ['Tempo is the speed. Allegro is fast and lively. Adagio is slow.',lab([['🐇','allegro'],['🐢','adagio']])],
 ['Music is written on five lines called the stave. The treble clef is for high notes. Bar lines split it into bars.',stave()],
 ['Pitch is how high or low. The beat is the steady pulse. A rest is a silence.',E('🎵 ⬆️⬇️ &nbsp; 💓 &nbsp; 🤫',34)]],
 [['Why do musicians all over the world use Italian words?','Italian composers wrote them first and everyone learned them',['Italian is the only language with music','They are secret codes'],'Long ago Italy led the way in music, so its words became the shared language.']]);
S('m4fam',4,[['The orchestra has four families: strings, woodwind, brass and percussion.',lab([['🎻','strings'],['🪈','woodwind'],['🎺','brass'],['🥁','percussion']])],
 ['Strings are bowed or plucked: violin, viola, cello, double bass. The biggest is the lowest.',E('🎻 … 🎻🎻')],
 ['Woodwind: blow across a hole or through a reed: flute, clarinet, oboe, bassoon. Brass: buzz your lips: trumpet, French horn, tuba.',lab([['🪈','woodwind'],['🎺','brass']])],
 ['Percussion is hit or shaken: timpani, xylophone, drums. The conductor leads with a baton.',lab([['🥁','percussion'],['🪄','conductor']])]],
 [['Why is the flute in the woodwind family even though it is metal?','You play it by blowing across a hole, like early wooden flutes',['It sounds like wind','It is very light'],'Families go by how the sound is made.']]);
S('m4time',4,[['A time signature has two numbers. The top number tells you how many beats are in each bar.',E('4/4 · 3/4 · 2/4',40)],
 ['The bottom number 4 means each beat is a crotchet.',notes(['crotchet'])],
 ['Note lengths: semibreve 4 beats, minim 2, crotchet 1, quaver half a beat.',notes(['semibreve','minim','crotchet','quaver'])],
 ['To fill a bar, add notes to make the top number. In 4/4: two minims, or four crotchets, or eight quavers, or one semibreve.',E('2 + 2 = 4',40)],
 ['4/4 is common time. A waltz is in 3/4: ONE-two-three. A march is in 2/4: LEFT-right.',lab([['💃','waltz 3/4'],['🥁','march 2/4']])]],
 [['How many crotchets fill a bar of 2/4?','2',['4','1'],'The top number says 2 beats, and a crotchet is 1 beat.']]);
S('m5comp',5,[['Every great piece has a composer. Link the composer to their famous work.',E('🎹✍️')],
 ['Vivaldi: The Four Seasons. Bach: Brandenburg Concertos. Handel: Messiah. Mozart: The Magic Flute. Beethoven kept composing when deaf.',lab([['🍂','Vivaldi'],['🎶','Bach'],['🙌','Handel'],['🪈','Mozart']])],
 ['Tchaikovsky: The Nutcracker and Swan Lake. Chopin: piano nocturnes. Saint-Saëns: The Carnival of the Animals. Prokofiev: Peter and the Wolf.',lab([['🩰','Tchaikovsky'],['🌙','Chopin'],['🦁','Saint-Saëns'],['🐺','Prokofiev']])],
 ['English composers: Holst wrote The Planets, Elgar wrote Land of Hope and Glory, Britten wrote The Young Person\'s Guide to the Orchestra.',lab([['🪐','Holst'],['🇬🇧','Elgar'],['🎻','Britten']])]],
 [['Why did Prokofiev give each character in Peter and the Wolf its own instrument?','So children can hear and learn the instruments',['To save money','Because he only had four players'],'Each character, like the bird on flute, teaches an instrument\'s sound.']]);
S('m5era',5,[['Music history has periods: Medieval plainsong, then Baroque, Classical, Romantic, and modern styles like jazz and pop.',arrow([['⛪','Medieval'],['🎼','Baroque'],['🎻','Classical'],['🌹','Romantic'],['🎷','Modern']])],
 ['Baroque, about 1600 to 1750: Bach, Vivaldi, Handel, played on the harpsichord. Classical, about 1750 to 1820: Mozart and Haydn.',lab([['🎹','harpsichord'],['🎼','Mozart']])],
 ['Romantic, the 1800s: Tchaikovsky and Chopin. Jazz began in New Orleans. The Beatles came from Liverpool.',lab([['🌹','Romantic'],['🎷','jazz'],['🎸','Beatles']])],
 ['Opera: a sung play. Symphony: for full orchestra. Concerto: a soloist and orchestra. Choir: a group of singers.',lab([['🎭','opera'],['🎻','symphony'],['🎹','concerto'],['🎤','choir']])]],
 [['Why did Baroque musicians play the harpsichord, not the piano?','The piano had not yet become common',['Pianos were too loud','The harpsichord is electric'],'The piano was invented around 1700 and spread later.']]);
S('m6thy',6,[['A sharp raises a note by a semitone. A flat lowers it by a semitone. A natural cancels them. An octave has 12 semitones.',E('♯ ⬆️ &nbsp; ♭ ⬇️ &nbsp; ♮',40)],
 ['Dynamics: pp very quiet, p quiet, mf moderately loud, f loud, ff very loud.',E('pp p mf f ff',40)],
 ['Staccato: short and detached. Legato: smooth and joined. A tempo: back to the first speed.',lab([['• • •','staccato'],['⌒','legato']])],
 ['A chord is three or more notes together. C major is C, E and G. A dot adds half the note\'s length again.',E('C E G',40)]],
 [['A dotted crotchet lasts how many beats?','one and a half',['two','half a beat'],'A crotchet is 1 beat; the dot adds half of that, so 1 + ½ = 1½.']]);

/* ================= ART ================= */
S('a3mix',3,[['The three primary colours are red, yellow and blue. You cannot mix them from other paints.',lab([['🔴','red'],['🟡','yellow'],['🔵','blue']])],
 ['Mix two primaries to make a secondary colour: red and yellow make orange, blue and yellow make green, red and blue make purple.',wheel()],
 ['Add white to make a lighter tint. Add black to make a darker shade.',lab([['⚪','tint'],['⚫','shade']])],
 ['Warm colours, like red and orange, feel like fire. Cool colours, like blue, feel like water.',lab([['🔥','warm'],['💧','cool']])],
 ['Complementary colours sit opposite on the colour wheel: red and green, blue and orange, yellow and purple.',wheel()]],
 [['Why is green opposite red on the colour wheel?','Green is mixed from the two other primaries, with no red in it',['They are the same colour','Green is warm and red is cool'],'Each secondary sits opposite the primary it does not contain.']]);
S('a3tool',3,[['A sketchbook is for trying ideas and practising. Mistakes are fine.',E('📓✏️')],
 ['Pencils: H means hard and light, B means soft and dark. 6B is darker than 2B, and 4H is lighter than 2H.',E('4H · 2H · HB · 2B · 6B',32)],
 ['Shading: hatching is lines side by side, cross-hatching is crossing lines, stippling is dots. A blending stump smudges.',E('//// &nbsp; #### &nbsp; ⋯⋯',38)],
 ['Kinds of picture: portrait (a person), self-portrait (you), landscape (countryside), still life (objects).',lab([['🧑','portrait'],['🏞️','landscape'],['🍎','still life']])],
 ['Art words: outline is the edge, texture is how it feels, tone is how light or dark.',lab([['⬜','outline'],['🪵','texture'],['🌗','tone']])]],
 [['Which pencil would you choose for a very dark shadow?','6B',['4H','2H'],'The B pencils are soft; the higher the number, the darker.']]);
S('a4art',4,[['Famous artists have their own styles. Learn one big work for each.',E('🖼️🎨')],
 ['Van Gogh: Sunflowers and The Starry Night. Monet: water lilies. Leonardo: the Mona Lisa. Michelangelo: the Sistine Chapel ceiling.',lab([['🌻','Van Gogh'],['🪷','Monet'],['🖼️','Leonardo'],['⛪','Michelangelo']])],
 ['British artists: Constable painted The Hay Wain, Turner stormy seas, Lowry matchstick people, Henry Moore curved sculptures.',lab([['🌾','Constable'],['🌊','Turner'],['🏭','Lowry'],['🗿','Moore']])],
 ['Picasso painted faces from many sides (Cubism). Matisse made paper cut-outs. Warhol printed soup cans. Kahlo painted self-portraits. O\'Keeffe painted giant flowers.',lab([['🔷','Picasso'],['✂️','Matisse'],['🥫','Warhol'],['🌺','Kahlo']])]],
 [['Why did Matisse make paper cut-outs late in life?','He was ill and could not easily stand to paint',['Paint was banned','He ran out of brushes'],'Cutting painted paper let him keep making bold art.']]);
S('a4move',4,[['Art has movements: groups of artists with a shared style.',E('🎨🎨🎨')],
 ['The oldest art is cave painting. The Renaissance gave us the Mona Lisa. Frescoes are painted on wet plaster.',arrow([['🦬','cave'],['🖼️','Renaissance'],['🌅','Impressionism'],['🔷','Cubism'],['🥫','Pop art']])],
 ['Impressionists, like Monet, painted light quickly, outdoors. Pointillism, like Seurat, uses dots. Cubism is Picasso. Pop art is Warhol.',lab([['🌅','Impressionism'],['⚫','pointillism'],['🔷','Cubism'],['🥫','Pop art']])],
 ['A sculpture is 3D. An architect designs buildings: Wren designed St Paul\'s. William Morris designed patterned wallpaper.',lab([['🗿','sculpture'],['⛪','Wren'],['🌿','Morris']])]],
 [['Why did Impressionists paint quickly?','To catch the light before it changed',['They were late for dinner','Their paint dried in seconds'],'Outdoor light changes minute by minute.']]);
S('a5tech',5,[['Paints: watercolour is thin and see-through; acrylic is thick and dries fast; oil dries slowly.',lab([['💧','watercolour'],['🎨','acrylic'],['🛢️','oil']])],
 ['Collage sticks materials onto a surface. Printing presses an inked surface onto paper to copy a pattern.',lab([['✂️','collage'],['🖨️','printing']])],
 ['Perspective makes far things smaller. The horizon is where land meets sky. Lines meet at the vanishing point. The foreground is nearest.',svg(300,160,`<line x1="0" y1="60" x2="300" y2="60" stroke="#1565c0" stroke-width="3"/><path d="M40 160 L150 60 L260 160" fill="#ddd" stroke="#333" stroke-width="3"/><circle cx="150" cy="60" r="6" fill="#c2185b"/>${tx(240,50,'horizon',{s:15})}${tx(150,40,'vanishing point',{s:15,c:'#c2185b'})}${tx(150,150,'foreground',{s:15})}`)],
 ['Sculpture is 3D, carved or modelled. Clay is fired in a kiln. A palette knife spreads thick paint. A mood board collects ideas.',lab([['🏺','fired clay'],['🔪','palette knife'],['📌','mood board']])]],
 [['Why do far-away trees look smaller in a good drawing?','Things look smaller the further away they are',['Far trees are baby trees','To save paint'],'That is perspective: it makes a flat picture look deep.']]);
S('a6his',6,[['Modern art has many styles. Surrealism is dream-like, like Dalí\'s melting clocks. Abstract art does not show things realistically.',lab([['🕰️','Surrealism'],['🔺','abstract']])],
 ['Pollock dripped paint. Munch painted The Scream. Vermeer painted Girl with a Pearl Earring. Hokusai made The Great Wave print.',lab([['💦','Pollock'],['😱','Munch'],['💎','Vermeer'],['🌊','Hokusai']])],
 ['British artists: Hockney painted pools, Hirst a shark in a tank, Banksy street art, Gormley the Angel of the North, Hepworth smooth sculptures.',lab([['🏊','Hockney'],['🦈','Hirst'],['🎭','Banksy'],['👼','Gormley']])],
 ['Tate Modern in London is in an old power station. Leonardo da Vinci designed flying machines in his notebooks.',lab([['🏭','Tate Modern'],['🪽','Leonardo']])]],
 [['Why is Banksy\'s identity a mystery?','Banksy keeps it secret',['Banksy is a robot','Banksy is many famous painters'],'The artist has chosen to stay anonymous.']]);

/* ================= MUSIC READING (generated questions) ================= */
const NN=['C','D','E','F','G','A','B'],nameOf=st=>NN[(st+2+70)%7];
const ORD=['first','second','third','fourth','fifth'];
const noteWalk=it=>{const st=+String(it.key).slice(4),a=nameOf(st);const pic=stave({note:st});
 let where,how,pic2;
 if(st>=0&&st<=8&&st%2===0){const i=st/2;where=`The note sits on a line: the line goes through its middle. It is the ${ORD[i]} line from the bottom.`;how=`Lines from the bottom spell E, G, B, D, F: Every Good Boy Deserves Football. The ${ORD[i]} line is ${a}.`;pic2=stave({note:st,labels:'lines'})}
 else if(st>=1&&st<=7){const i=(st-1)/2;where=`The note sits in a space between two lines. It is the ${ORD[i]} space from the bottom.`;how=`The spaces, from the bottom, spell FACE. The ${ORD[i]} space is ${a}.`;pic2=stave({note:st,labels:'spaces'})}
 else if(st===-1){where='The note hangs just below the bottom line.';how='The bottom line is E. One step down from E is D.';pic2=stave({note:st,labels:'lines'})}
 else if(st===-2){where='The note sits on its own short extra line below the stave, called a ledger line.';how='One step below the bottom line is D. One more step down, on the ledger line, is middle C.';pic2=stave({note:st,labels:'lines'})}
 else{where='The note sits just above the top line.';how='The top line is F. One step up from F is G.';pic2=stave({note:st,labels:'lines'})}
 return[b('First: is the note on a line or in a space? '+where,pic),b(how,pic2),rv(`So this note is ${a}.`,pic2)]};
T.add('K:a-mus:m3note',{y:3,lesson:T.les([b('Notes sit on the five lines, or in the four spaces between them. Higher on the stave means a higher note.',stave()),
 b('The lines, from the bottom, are E, G, B, D, F: Every Good Boy Deserves Football.',stave({labels:'lines'})),
 b('The spaces, from the bottom, spell the word FACE.',stave({labels:'spaces'}))],noteWalk,{askHtml:ex=>ex.html||''}),walk:noteWalk,
 cue:'Line or space? Lines: E G B D F. Spaces: F A C E.',
 why:T.mcs([['A note is in the bottom space of the treble stave. What is it?','F',['E','A'],'The spaces spell FACE from the bottom, so the bottom space is F.'],
  ['How can you remember the notes on the lines?','Every Good Boy Deserves Football',['FACE','A B C D E'],'The first letters give E, G, B, D, F, from the bottom line up.'],
  ['Mia says the top line of the treble stave is E. Is she right?','No, it is F',['Yes, it is E','No, it is G'],'Lines go E, G, B, D, F, so the top line is F.']])});
const VAL={semibreve:'4 beats',minim:'2 beats',crotchet:'1 beat',quaver:'half a beat'};
const LOOK={semibreve:'a hollow head and no stem',minim:'a hollow head with a stem',crotchet:'a filled-in head with a stem',quaver:'a filled-in head, a stem and a tail'};
const valWalk=it=>{const t=String(it.key)[1],k=String(it.key).slice(2);
 const ladder=b('Each note lasts half as long as the one before: semibreve 4 beats, minim 2, crotchet 1, quaver half a beat.',notes(['semibreve','minim','crotchet','quaver']));
 if(t==='0')return[b(`Look at each note's head and stem. A ${k} has ${LOOK[k]}.`),ladder,rv(`So the ${k} is this one: ${LOOK[k]}.`,notes([k]))];
 const look=b(`Look at the head: hollow or filled in? Is there a stem? A tail? This note has ${LOOK[k]}.`,`<div class="tv-row">${note(k)}</div>`);
 if(t==='1')return[look,b(`${LOOK[k][0].toUpperCase()+LOOK[k].slice(1)} means it is a ${k}.`),ladder,rv(`A ${k} lasts ${VAL[k]}.`)];
 return[look,ladder,rv(`It is a ${k}. It lasts ${VAL[k]}.`)]};
T.add('K:a-mus:m3val',{y:3,lesson:T.les([b('Note shapes tell you how long to play. Look at the head, the stem and the tail.',notes(['semibreve','minim','crotchet','quaver'])),
 b('Hollow head, no stem: semibreve, 4 beats. Hollow with a stem: minim, 2 beats.',notes(['semibreve','minim'])),
 b('Filled-in with a stem: crotchet, 1 beat. Add a tail: quaver, half a beat.',notes(['crotchet','quaver']))],valWalk,{askHtml:ex=>ex.html||T.v.big(ex.say)}),walk:valWalk,
 cue:'Hollow or filled? Stem? Tail? Semibreve 4, minim 2, crotchet 1, quaver ½.',
 why:T.mcs([['How many crotchets last as long as one minim?','2',['4','1'],'A minim is 2 beats and a crotchet is 1 beat.'],
  ['What does adding a tail to a crotchet do?','Makes it a quaver, half as long',['Makes it twice as long','Makes it louder'],'A quaver lasts half a beat, half a crotchet.'],
  ['How many minims last as long as one semibreve?','2',['4','3'],'A semibreve is 4 beats and a minim is 2.']])});
const BEAT={semibreve:4,minim:2,crotchet:1,quaver:0.5};const bt=v=>v===0.5?'½':String(v);const bw=v=>v===0.5?'half a beat':v===1?'1 beat':v+' beats';
const barWalk=it=>{const seq=String(it.key).slice(3).split(',').filter(Boolean);const tot=seq.reduce((s,k)=>s+BEAT[k],0);
 const out=[b('Name each note, then write how many beats it lasts.',`<div class="tv-row">${seq.map(note).join('')}</div>`),
  b(seq.map(k=>`${k[0].toUpperCase()+k.slice(1)}: ${bw(BEAT[k])}`).join('. ')+'.',V2(seq.map(k=>[k,bt(BEAT[k])])))];
 if(seq.includes('quaver'))out.push(b('Two quavers make one whole beat.'));
 out.push(rv(`${seq.map(k=>bt(BEAT[k])).join(' + ')} = ${tot}. That makes ${tot} ${tot===1?'beat':'beats'} altogether.`));return out};
T.add('K:a-mus:m3bar',{y:3,lesson:T.les([b('Each note shape is worth some beats: minim 2, crotchet 1, quaver half a beat.',notes(['minim','crotchet','quaver'])),
 b('To count a bar, write the beats under each note, then add them up. Two quavers make 1 beat.',E('2 + 1 + ½ + ½ = 4',36))],barWalk,{askHtml:ex=>ex.html||''}),walk:barWalk,
 cue:'Minim 2, crotchet 1, quaver ½. Add them up.',
 why:T.mcs([['A bar has a minim and two crotchets. How many beats?','4',['3','2'],'2 + 1 + 1 = 4.'],
  ['Why do two quavers make one beat?','Each quaver is half a beat, and two halves make one',['Quavers are always in pairs','Their tails join'],'½ + ½ = 1.']])});
function V2(rows){return T.v.table([rows.map(r=>r[0]),rows.map(r=>`<b>${r[1]}</b>`)],{fs:20})}
})();
