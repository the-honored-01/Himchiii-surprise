// Original, light-hearted personality quizzes: entertainment, not assessment.
import {questions,results} from './model.js';
const r=(icon,title,description)=>({icon,title,description});
const q=(q,...a)=>({q,a});
export const quizPacks=[
 {id:'anime',icon:'🔮',title:'Anime Personality',intro:'Four little questions. Discover your magical alter ego.',questions,results},
 {id:'flower',icon:'🌷',title:'What Flower Are You?',intro:'Find the flower that suits your favorite little moments.',questions:[
 q('Pick a garden morning.','Pink blossoms after rain','A sunny meadow','A peaceful lavender path','A moonlit pond'),
 q('What color feels cozy today?','Blush pink','Golden yellow','Soft violet','Pearl white'),
 q('Choose a perfect gift.','A fresh bouquet','A cheerful surprise','A handmade keepsake','A quiet evening')],
 results:[r('🌷','The Tulip','Soft, playful and quietly confident.'),r('🌻','The Sunflower','A warm little spark who enjoys bright moments.'),r('🪻','The Lavender','A gentle, thoughtful soul who loves calming details.'),r('🪷','The Lotus','An imaginative spirit who blooms in her own time.')]},
 {id:'bunny',icon:'🐰',title:'Your Bunny Twin',intro:'If you were a tiny rabbit, what would your personality be?',questions:[
 q('Your bunny kingdom needs…','A pile of cushions','A never-ending snack shelf','A flower-filled garden','A secret tunnel'),
 q('Pick a bunny hobby.','Nap by a window','Bunny-food tasting','Arrange tiny flowers','Explore every corner'),
 q('How would you greet a friend?','A gentle nose boop','Bring snacks','A little flower','A surprising adventure')],
 results:[r('🐇','The Snuggle Specialist','Expert at cozy naps and gentle company.'),r('🥕','The Snack Minister','You bring snacks and cheerful chaos.'),r('🌸','The Garden Guardian','Tiny details and thoughtful gifts make your day.'),r('🐰','The Curious Adventurer','A little mischievous, very curious, and always exploring.')]},
 {id:'chocolate',icon:'🍫',title:'Chocolate Personality',intro:'A completely sweet personality quiz.',questions:[
 q('Pick a chocolate treat.','Milk chocolate','Caramel chocolate','Dark chocolate','Strawberry chocolate'),
 q('Your ideal snack spot?','A cozy sofa','A bustling café','A quiet balcony','A picnic under flowers'),
 q('Pick a little mood.','Comfort','Fun','Reflection','Dreaminess')],
 results:[r('🍫','Classic Milk Chocolate','Warm, familiar, and a little comforting.'),r('🍮','Caramel Swirl','Playful and full of lovely surprises.'),r('🍫','Dark Chocolate','Thoughtful, with lots of interesting little layers.'),r('🍓','Strawberry Chocolate','A dreamy mix of soft sweetness and adventure.')]},
 {id:'momo',icon:'🥟',title:'Official Momo Identity',intro:'Bunny chef takes snack science extremely seriously.',questions:[
 q('Choose a momo style.','Steamed','Fried','Tandoori','Chocolate dessert momo'),
 q('Pick a side.','Warm soup','Spicy chutney','Crunchy vegetables','A sweet treat'),
 q('Where are we eating?','At home','Street-food adventure','A lively café','An imaginary dessert palace')],
 results:[r('🥟','The Steamed Momo Queen','Comfort-class royalty. Gentle, classic, undefeated.'),r('🔥','The Spicy Snack Adventurer','You bring the party and reach for chutney.'),r('🥘','The Café Foodie','You enjoy trying something new with good company.'),r('🍫','The Dessert Innovator','Unexpected combinations are your superpower.')]},
 {id:'ramen',icon:'🍜',title:'Build Your Ramen Soul',intro:'An imaginary ramen bowl says a lot. Mostly that ramen is good.',questions:[
 q('Choose your broth.','Mild mushroom','Spicy chili','Creamy sesame','Miso'),
 q('Ideal toppings?','Soft egg and greens','Extra chili and corn','Tofu and seaweed','Mushrooms and spring onion'),
 q('Best ramen weather?','A rainy evening','A festival night','A chilly winter day','A sleepy afternoon')],
 results:[r('🍜','The Cozy Ramen Bowl','Warm, comforting and perfect for slow moments.'),r('🌶️','The Firecracker Bowl','Energetic, bold and full of surprises.'),r('🥢','The Dreamy Bowl','Balanced, imaginative and a little magical.'),r('🍄','The Woodland Bowl','Grounded, curious and fond of peaceful details.')]},
 {id:'sky',icon:'🌙',title:'Your Soul’s Sky',intro:'Paint the sky in the colors you like today.',questions:[
 q('Pick a sky.','Pink sunrise','Bright blue midday','Golden sunset','Starry midnight'),
 q('What floats above you?','Soft clouds','Kites','Fireflies','A crescent moon'),
 q('Your favorite outdoor moment?','Morning walk','Afternoon adventure','Evening picnic','Stargazing')],
 results:[r('🌅','Blush Sunrise','You love fresh starts and soft little moments.'),r('☀️','Blue-Sky Spark','Cheerful, curious, and open to little adventures.'),r('🌇','Golden Hour','Warmth and beautiful memories make you feel at home.'),r('🌌','Midnight Stars','A dreamy, thoughtful heart with galaxies of ideas.')]},
 {id:'power',icon:'✨',title:'Your Secret Superpower',intro:'Every little kindness can be a superpower.',questions:[
 q('A friend needs something. What do you offer?','A listening ear','A funny distraction','A thoughtful gift','Space and time'),
 q('Pick a magic tool.','A warm lantern','A sparkle wand','A growing seed','A tiny moon'),
 q('Your mission?','Make a safe place','Bring laughter','Create beauty','Help dreams bloom')],
 results:[r('🏮','Light Keeper','You bring gentle understanding to dark corners.'),r('🎉','Joy Bringer','A little laughter changes the whole room.'),r('🌱','Kindness Gardener','Thoughtful details are your quiet magic.'),r('🌙','Dream Protector','You appreciate imagination and room to breathe.')]},
 {id:'world',icon:'🚪',title:'Your Dream World',intro:'Choose the universe you would visit for a day.',questions:[
 q('Pick a magical doorway.','A cottage covered in roses','A lantern-lit food market','An ocean garden','A train station among stars'),
 q('Choose a companion.','Tiny bunny','Funny cat','Glowing butterfly','Friendly moon spirit'),
 q('Take one item.','A cozy scarf','A snack bag','A flower press','A telescope')],
 results:[r('🏡','Blossom Cottage','Soft blankets, bunnies and blooms await.'),r('🏮','Festival Village','Good food and joyful little discoveries await.'),r('🪷','The Floating Garden','A calm, lovely world full of nature awaits.'),r('🚂','Starlight Express','Your next station is anywhere your imagination goes.')]},
 {id:'date',icon:'🌹',title:'Your Dream Day Out',intro:'Design a fun, fictional day with any companion you choose.',questions:[
 q('Start the day at…','A flower shop','A momo café','A cinema','A quiet rooftop'),
 q('Your ideal activity?','Make bouquets','Taste new food','Watch anime','Look at constellations'),
 q('End with…','A sunset walk','Chocolate dessert','A cozy movie','Soft music under the stars')],
 results:[r('💐','The Flower & Sunset Day','A gentle day filled with tiny beautiful details.'),r('🍜','The Foodie Adventure','Momos, ramen and an extra dessert, obviously.'),r('🎞️','The Anime Movie Day','A blanket, your favorite stories, and good company.'),r('🌌','The Starlight Evening','A quiet place, music, and a beautiful sky.')]},
 {id:'comfort',icon:'🫂',title:'What Comfort Fits Today?',intro:'A playful suggestion for the next little moment, not a diagnosis.',questions:[
 q('Pick something inviting.','Soft blanket','A silly game','A garden','A notebook'),
 q('What sounds nice?','A hot drink','Laughing at a bunny joke','Watching petals fall','Writing a wish'),
 q('How much energy do you have?','Just a little','Enough for some fun','Enough for gentle exploration','Enough to reflect')],
 results:[r('🧸','A Cozy Pause','A warm drink and a quiet moment might feel nice.'),r('🎡','A Playful Break','Try one little game for a bit of fun.'),r('💐','A Gentle Garden','Make a bouquet or watch the garden film.'),r('🌙','A Calm Moment','Write a small wish if you feel like it.')]},
 {id:'cat',icon:'🐱',title:'Which Cat Are You?',intro:'A very serious research project by a bunny.',questions:[
 q('Your cat kingdom is…','A sunbeam','A cardboard box','A windowsill','A secret cupboard'),
 q('Select a cat activity.','Nap','Chase a toy','Watch the birds','Investigate a bag'),
 q('A human visits.','Accept a cuddle','Start a game','Watch politely','Disappear mysteriously')],
 results:[r('😽','Sunbeam Cat','Soft, peaceful, and a professional napping expert.'),r('😹','Playful Chaos Cat','A tiny whirlwind with a delightful sense of fun.'),r('🐈','Window Watcher','Thoughtful and curious about the world outside.'),r('🐈‍⬛','Mystery Cat','Independent, imaginative and secretly hilarious.')]},
 {id:'season',icon:'🍂',title:'Your Magical Season',intro:'Explore the tiny joys of four beautiful seasons.',questions:[
 q('Pick a view.','Cherry blossoms','Golden beach','Rustling autumn leaves','Snowy cottage'),
 q('Pick a treat.','Strawberry cake','Ice cream','Hot ramen','Hot chocolate'),
 q('Pick a moment.','Planting flowers','Picnic with friends','A scenic walk','Blanket and anime')],
 results:[r('🌸','Spring Blossom','A fresh, bright little dreamer.'),r('☀️','Summer Spark','A sunny explorer who loves memories with friends.'),r('🍂','Autumn Storybook','Cozy, thoughtful, and in love with tiny details.'),r('❄️','Winter Wonderland','A snuggly soul with a wonderful imagination.')]},
 {id:'petal',icon:'🦋',title:'Your Fairy Familiar',intro:'Find the magical creature who would join your adventure.',questions:[
 q('Choose a magical element.','Earth','Fire','Air','Water'),
 q('Pick a tiny home.','A flower pot','A lantern','A cloud','A pond'),
 q('Choose your guide’s power.','Grow flowers','Light up paths','Fly through stars','Make ripples sparkle')],
 results:[r('🦋','Petal Butterfly','A gentle friend with a love for blossoms.'),r('🦊','Little Ember Fox','Mischievous, warm, and ready for adventure.'),r('🕊️','Cloud Bird','Curious, creative and free to explore.'),r('🐉','Water Dragon','Dreamy, calm and full of tiny magical surprises.')]},
 {id:'song',icon:'🎧',title:'Your Music Mood',intro:'Choose a mood, then find a listening suggestion in the Melody Room.',questions:[
 q('Pick a scene.','A rainy window','A sunset road trip','A quiet garden','A midnight city'),
 q('Choose a feeling.','Cozy calm','Excited','Dreamy','Reflective'),
 q('Where would you listen?','Under a blanket','On a walk','Near flowers','Looking at stars')],
 results:[r('☕','Cozy Acoustics','A warm, gentle song might fit your moment.'),r('🚗','Main Character Energy','An upbeat road-trip kind of song.'),r('🌷','Flower Garden Daydream','Something sweet and airy might fit your moment.'),r('🌙','Moonlit Thoughts','A slower, reflective melody for your quiet corner.')]}
];
export function resultFor(pack,answers){
 const counts=[0,0,0,0];for(const a of answers)if(Number.isInteger(a)&&a>=0&&a<4)counts[a]++;
 return pack.results[counts.indexOf(Math.max(...counts))];
}
export const extraLetters=[
 ['A slow morning','Good morning, Himchi. You do not need to rush into the day. Start with a small thing that feels nice and let the rest arrive when it arrives.'],
 ['A restless afternoon','Maybe today is a snack-and-a-breath kind of day. A moment of rest is still a moment worth having.'],
 ['A rainy day','Imagine a warm window, soft rain, and a little bunny tucked into a blanket. You are invited to the quietest corner of that picture.'],
 ['A beautiful sunset','If the sky looks lovely today, pause for a second. This tiny corner of the universe is cheering for good little moments like that.'],
 ['Feeling unsure','It is okay not to have a plan for everything. Your next step can be small, and you are allowed to change your mind.'],
 ['Missing someone','It is possible to miss someone and still look after yourself. Let your feelings exist without asking them to decide your future.'],
 ['Needing a break','No one needs you to be productive every minute. Here is an imaginary permission slip to rest for a little while.'],
 ['A flower day','If I could send a little bouquet through the screen, it would contain tulips, tiny daisies and one flower the bunny insisted was a carrot.'],
 ['An anime evening','May your episode have the perfect ending, your blanket be cozy, and your fictional villains be defeated before bedtime.'],
 ['A tiny victory','Your tiny victory counts. Even if no one else noticed it, you can take a moment to appreciate yourself.'],
 ['Feeling misunderstood','You are allowed to be more complicated than other people’s first impressions. You do not have to explain every part of yourself today.'],
 ['An ordinary Tuesday','This letter exists for no dramatic reason. Ordinary days deserve a little thoughtfulness too.'],
 ['A momo craving','The bunny has decided that a mountain of steaming momos is the natural solution to a snack emergency. Unfortunately, this is a purely imaginary mountain.'],
 ['A ramen evening','Picture steam rising from a bowl of ramen while the world slows down outside. May you find that kind of cozy moment today.'],
 ['A lonely evening','A quiet evening need not be a verdict about your life. You deserve warmth, friendship and kindness at your own pace.'],
 ['Feeling brave','Sometimes courage is simply showing up for one small thing. You do not need to make a grand entrance to be brave.'],
 ['Feeling playful','Bunny’s latest scientific finding: a flower, a laugh, and a slightly ridiculous joke improve today’s chances of being a fun day.'],
 ['A day to celebrate','There are so many reasons to celebrate little things: a great meal, a finished task, a beautiful song, a new favorite episode. Pick one.'],
 ['A cool night','Take whatever warmth you need from this little universe. It is here for you to explore or leave whenever you like.'],
 ['Needing a little kindness','You do not have to earn kindness by getting everything right. You are allowed to receive it simply because you are a person.'],
 ['Feeling creative','Make something tiny and imperfect today if you feel like it. The world has plenty of room for unfinished sketches and unexpected colors.'],
 ['A good day','I hope today brings more of whatever made you smile. Save the memory in your own little way.'],
 ['A quiet moment','There is nothing you need to do with this note. You can read it, take a breath, and carry on with whatever you were doing.'],
 ['Just because','Someone thought of you and made this little corner. It is a gift, not a request, and you can enjoy it however you want.']
];
export const smiles=[
 'You deserve flowers just because.','Your little joys are worth celebrating.','There is no perfect pace for life.','Your kindness is a lovely kind of strength.','May today surprise you with a good song.','You are allowed to rest before everything is finished.','A small smile is still a smile.','May your ramen be warm and your worries be lighter.','The bunny votes for more cozy days.','You deserve thoughtful little things.','You can bloom at your own speed.','May a beautiful flower catch your eye today.','Your favorite stories are waiting whenever you need them.','It is okay to take a break.','May you find some peace in ordinary moments.','Chocolate emergencies are officially allowed in this universe.','You can be both soft and strong.','May your evening be filled with gentle little surprises.','Your happiness matters in its own right.','You do not need to be perfect to deserve care.','A new day can mean a different little possibility.','Bunny says you have excellent taste in snacks.','You are allowed to be a work in progress.','A quiet day can still be a lovely day.','May your next laugh be completely unexpected.','Your imagination is a beautiful place.','Eat something delicious, if it is snack time.','Let today be as simple as it needs to be.','A tiny flower can make a whole room brighter.','May you be surrounded by people who respect your pace.','You deserve company when you want it and space when you need it.','Your tiny wins count.','May your next episode be a good one.','You are worth getting to know slowly and kindly.','Somewhere in this universe, a bunny is cheering for your little adventure.','Taking care of yourself is always worth doing.','May your favorite playlist find you at just the right moment.','You do not owe the world a constant smile.','There is room for laughter, rest, and all the feelings in between.','The world is better with gentle moments in it.'
];
export const snackRiddles=[
 {q:'I am folded into tiny pockets and love a spicy chutney. What am I?',a:['Momos','Ramen','Chocolate','Cake'],correct:0},
 {q:'I have noodles, steam, broth, and a great place for toppings.',a:['Dumpling','Ramen','Cookie','Ice cream'],correct:1},
 {q:'I am sweet, made with cocoa, and a frequent snack emergency.',a:['Carrot','Momo','Chocolate','Bread'],correct:2},
 {q:'I come in a bouquet but please don’t eat me as a snack.',a:['Strawberry','Popcorn','Chocolate','Tulip'],correct:3},
 {q:'The bunny’s favorite crunchy imaginary payment.',a:['Carrot','Ramen','Momo','Moon'],correct:0}
];
export const oddRounds=[
 {items:['🌷','🌷','🐰','🌷'],odd:2},{items:['🍜','🥟','🥟','🥟'],odd:0},{items:['🍫','🍫','🍫','🌙'],odd:3},
 {items:['⭐','🌸','⭐','⭐'],odd:1},{items:['🐱','🐱','🦋','🐱'],odd:2},{items:['🍓','🍓','🍓','🥕'],odd:3}
];
export const roomItems={
 walls:[['rose','Rosy blush'],['lilac','Lavender'],['sage','Sage green'],['peach','Peach glow']],
 plush:[['🐰','Bunny'],['🧸','Teddy'],['🐱','Kitten'],['🦊','Fox']],
 decor:[['💐','Flowers'],['🎧','Headphones'],['🍫','Chocolate'],['🌙','Moon lamp']]
};
