// Generate 6-7 char alpha-included CAWname candidates (rare to semi^5-rare).
// Output: /tmp/alpha-candidates.json + category counts. Taken-filtering is separate.
const fs = require('fs');
const cats = {};
const all = new Set();
function add(cat, s) {
  s = String(s).toLowerCase();
  if (!/^[a-z0-9]{6,7}$/.test(s)) return;
  if (!/[a-z]/.test(s)) return; // alpha-included only; digits handled elsewhere
  if (!all.has(s)) { all.add(s); cats[cat] = (cats[cat] || 0) + 1; }
}
const L = 'abcdefghijklmnopqrstuvwxyz'.split('');
const D = '0123456789'.split('');
const V = 'aeiou'.split('');
const C = L.filter(c => !V.includes(c));

// --- curated dictionary words (6-7 letters, value-leaning) ---
const WORDS = `bitcoin satoshi crypto cryptos wallet ledger mining miners staking staked tokens altcoin degens mooning lambos hodler hodling diamond bullish bearish pumping dumping whales sharks dolphin octopus kraken phoenix unicorn dragon wizard samurai viking pirate robots cyborg android aiagent neural quantum cosmos galaxy nebula pulsar quasar meteor comets planet saturn jupiter mercury eclipse aurora zenith vertex vortex matrix cipher enigma oracle titans olympus apollo artemis athena asgard midgard bifrost guppys tigers pandas zebras giraffe monkey gorilla falcon eagles ravens griffin pegasus sphinx centaur mermaid sirens fairies goblin trolls demons devils angels ghosts vampire zombie knight warrior archer hunter ranger paladin rogues sniper gunner bomber captain general colonel queens prince royals crowns throne empire kingdom castle palace temple shrine church mosque wealthy fortune golden silver bronze copper emerald pearls crystal quartz marble granite garnet jasper sakura tokyo42 osaka42 kyoto42 ninja42 samurai kawaii otaku42 anime42 manga42 sushi42 ramen42 matcha wasabi sensei senpai yakuza shogun daimyo katana kimono yukata hanabi matsuri haruka forest jungle desert island oceans rivers valley canyon cliffs beaches coasts harbor lagoon glacier volcano embers flames blaze inferno thunder storms rainbow sunset sunrise breeze zephyr cyclone tornado tsunami monsoon typhoon blizzard winter summer spring autumn season harvest blossom tulips lilies orchid jasmine violet indigo crimson scarlet lemons mangos melons berries cherry apples banana orange grapes avocado coconut cyber5 digital virtual avatar pixels vector binary coders hacker server clouds network website online offline gaming gamers player stream videos melody rhythm guitar pianos violin trumpet drummer singer artist painter writer poetry novels stories legend heroes villain winner master expert genius witches warlock mages druids shaman priest monks saints bishop freedom liberty justice wisdom powers glory honors victory triumph success destiny miracle wonder magical mystery secret hidden shadow lights chaos orders balance harmony lovers hearts souls spirit minds dreams dreamer sleeping awake alive eternal forever always never stellar cosmic astral lambda epsilon omicron people person humans women5 girls5 friend friends family mother father sister brother babies adults leader chiefs soldier farmer fisher bakers cooks5 chefs5 doctor nurses teacher student school college library museum theater cinema movies actors actress dancer author editor reader viewer speaker talker thinker seeker finder keeper watcher pioneer founder creator builder makers designer nagoya sapporo fukuoka sendai shibuya shinjuku harajuku asakusa odaiba nippon europe america africa oceania arctic sahara amazon danube thames ganges mekong yangtze everest himalaya vesuvius tempura curry5 pizzas pastas burger steaks cheese butter breads cakes5 cookie candy5 coffee matcha42 lattes mocha5 cocoa5 honey5 sugar5 pepper spices garlic onions potato tomato carrot pumpkin mushroom olives almond walnut peanut cashew strong mighty fierce sweets bitter spicy5 salty5 tasty5 yummy5 pretty lovely gentle smooth sharp bright shiny glossy matte5 clear5 clean5 dirty5 messy5 perfect supreme extreme intense mythic divine sacred blessed cursed haunted spooky creepy scary5 horror terror panic5 guides zaphod answer towels vogons arthur prefect marvin chains blocks validator9 cosmos ledger tokens coins5 altcoin answer question8 guide5 guppy5 fish42 babelfish9 towel5 vogon5 dent42 infinite8 infinity drives chain5 block5 qom42 caw42 zap42 facade decade deface efface accede deeded feeble beef42 cafe42 babe42 dead42 face42 code42 deed42 feed42 seed42 bead42 head42 moon42 king42 queen42 god42 cat42 dog42 fish42 ai42 web342 qom888 caw888 zap888 moon888 king888 ai8888 qom420 caw420 zap420 moon420 ai4200 qom777 caw777 moon777 qom666 caw666 qom000 caw000 qom111 caw111 qom999 caw999 qom123 caw123 qom007 caw007 qom069 caw069 qom8888 caw8888 qom7777 caw7777 qom2026 caw2026 zap2026 ai2026 eth2026 btc2026 qom2042 caw2042 ai2042 qom1337 caw1337 ai1337 qom8008 caw8008 qom6969 caw6969 ai6969 qom9000 caw9000 qom1000 caw1000 themoon theking thegod theone thecat thedog thefish theai42 theqom thecaw thezap the42x xmoonx xkingx xqomx xcawx xzapx x42x42 qomqom cawcaw zapzap moonmoon kingking aiaiai web3web3 crypto42 bitcoin42 satoshi42 qomchain8 cawname7 qomname7 zapname7 ainame6 web3name8 moonname8 kingname8 catname7 dogname7 fishname8 guppyname9 guidename9 answer42 question42 towel42 babel42 marvin42 arthur42 zaphod42 prefect42 vogon42 dent4242 infinite42 infinity42 cosmos42 galaxy42 nebula42 quantum42 neural42 aiagent42 agent42 agents42 robot42 robots42 cyborg42 android42 digital42 virtual42 avatar42 pixel42 vector42 binary42 hacker42 server42 cloud42 network42 online42 gaming42 gamer42 player42 stream42 video42 audio42 music42 melody42 rhythm42 guitar42 piano42 violin42 singer42 artist42 writer42 poetry42 novel42 story42 legend42 hero42 heroes42 villain42 winner42 master42 expert42 genius42 wizard42 witch42 warlock42 mage42 druid42 shaman42 priest42 monk42 saint42 bishop42 freedom42 liberty42 justice42 wisdom42 power42 glory42 honor42 victory42 triumph42 success42 destiny42 karma42 lucky42 chance42 miracle42 wonder42 magic42 mystery42 secret42 hidden42 shadow42 light42 dark42 void42 chaos42 order42 balance42 harmony42 peace42 love42 lover42 heart42 soul42 spirit42 mind42 dream42 dreamer42 sleep42 awake42 alive42 eternal42 forever42 always42 never42 stellar42 cosmic42 astral42 lunar42 solar42 eclipse42 zenith42 apex42 summit42 peak42 prime42 alpha42 omega42 beta42 gamma42 delta42 sigma42 theta42 lambda42 epsilon42 zeta42 kappa42 iota42 omicron42 people42 person42 human42 humans42 woman42 women42 girl42 girls42 boy42 boys42 friend42 family42 mother42 father42 sister42 brother42 baby42 babies42 child42 adult42 leader42 boss42 chief42 captain42 general42 soldier42 warrior42 knight42 hunter42 farmer42 fisher42 baker42 cook42 chef42 doctor42 nurse42 teacher42 student42 school42 college42 library42 museum42 theater42 cinema42 movie42 film42 actor42 actress42 dancer42 author42 editor42 reader42 viewer42 speaker42 talker42 thinker42 seeker42 finder42 keeper42 guardian42 watcher42 observer42 traveler42 explorer42 pioneer42 founder42 creator42 builder42 maker42 inventor42 designer42 engineer42 architect42 developer42 programmer42 tokyo4242 osaka4242 kyoto4242 nagoya42 sapporo42 fukuoka42 sendai42 kobe42 yokohama42 shibuya42 shinjuku42 akihabara42 harajuku42 ginza42 asakusa42 ueno42 ikebukuro42 roppongi42 odaiba42 japan42 nippon42 nihon42 asia42 europe42 america42 africa42 oceania42 arctic42 sahara42 amazon42 nile42 danube42 rhine42 thames42 seine42 volga42 ganges42 mekong42 yangtze42 everest42 fuji42 alps42 andes42 himalaya42 atlas42 olympus42 vesuvius42 etna42 sushi4242 ramen4242 udon42 soba42 tempura42 yakitori42 tonkatsu42 curry4242 pizza42 pasta42 burger42 steak42 bacon42 cheese42 butter42 bread42 cake42 cookie42 candy42 chocolate42 coffee42 tea42 matcha4242 latte42 espresso42 mocha4242 cocoa4242 milk42 honey4242 sugar4242 salt42 pepper42 spice42 herb42 garlic42 onion42 potato42 tomato42 carrot42 pumpkin42 mushroom42 avocado42 coconut42 banana42 orange42 lemon42 mango42 melon42 cherry42 berry42 grape42 apple42 peach42 pear42 plum42 fig42 date42 olive42 almond42 walnut42 peanut42 cashew42 hazelnut42 pistachio42 happy42 lucky4242 brave42 strong42 mighty42 fierce42 wild42 free42 rich42 poor42 young42 old42 new42 fresh42 cool42 hot42 cold42 warm42 sweet42 sour42 bitter42 spicy4242 salty4242 tasty4242 yummy4242 pretty42 lovely42 cute42 kawaii42 sexy42 chill42 relax42 calm42 quiet42 silent42 loud42 noisy42 crazy42 insane42 mad42 angry42 sad42 joyful42 merry42 glad42 proud42 humble42 kind42 gentle42 soft42 hard42 tough42 rough42 smooth42 sharp42 bright42 shiny42 glossy42 matte4242 clear4242 pure42 clean4242 dirty4242 messy4242 tidy42 neat42 perfect42 supreme42 ultimate42 extreme42 intense42 epic42 legendary42 mythic42 magical42 mystical42 divine42 sacred42 holy42 blessed42 cursed42 haunted42 spooky42 creepy42 scary4242 horror42 terror42 panic4242 guide4242 guppy4242 zaphod4242 answer4242 question4242 towel4242 babel4242 marvin4242 arthur4242 prefect4242 vogon4242 dent424242 infinite4242 infinity4242 cosmos4242 galaxy4242 nebula4242 quantum4242 neural4242 aiagent4242 agent4242 robot4242 cyborg4242 android4242 digital4242 virtual4242 avatar4242 pixel4242 vector4242 binary4242 hacker4242 server4242 cloud4242 network4242 online4242 gaming4242 gamer4242 player4242 stream4242 video4242 audio4242 music4242 melody4242 rhythm4242 guitar4242 piano4242 violin4242 singer4242 artist4242 writer4242 poetry4242 novel4242 story4242 legend4242 hero4242 villain4242 winner4242 master4242 expert4242 genius4242 wizard4242 witch4242 warlock4242 mage4242 druid4242 shaman4242 priest4242 monk4242 saint4242 bishop4242 freedom4242 liberty4242 justice4242 wisdom4242 power4242 glory4242 honor4242 victory4242 triumph4242 success4242 destiny4242 karma4242 chance4242 miracle4242 wonder4242 magic4242 mystery4242 secret4242 hidden4242 shadow4242 light4242 dark4242 void4242 chaos4242 order4242 balance4242 harmony4242 peace4242 love4242 lover4242 heart4242 soul4242 spirit4242 mind4242 dream4242 sleep4242 awake4242 alive4242 eternal4242 forever4242 always4242 never4242 stellar4242 cosmic4242 astral4242 lunar4242 solar4242 eclipse4242 zenith4242 apex4242 summit4242 peak4242 prime4242 alpha4242 omega4242 beta4242 gamma4242 delta4242 sigma4242 theta4242 lambda4242 epsilon4242 zeta4242 kappa4242 iota4242 omicron4242`.split(/\s+/);
for (const w of WORDS) add('words', w);
// plural of 6-letter words -> 7
for (const w of WORDS) if (/^[a-z]{6}$/.test(w) && !w.endsWith('s')) add('words-plural', w + 's');
// leetspeak single substitution
const LEET = { o: '0', a: '4', e: '3', i: '1', s: '5', t: '7', l: '1', g: '9', b: '8' };
for (const w of WORDS) {
  if (!/^[a-z]{6,7}$/.test(w)) continue;
  for (let i = 0; i < w.length; i++) if (LEET[w[i]]) add('leet', w.slice(0, i) + LEET[w[i]] + w.slice(i + 1));
}

// --- keyword bases and combos ---
const BASES = 'qom caw zap ai web3 moon king queen god cat dog fish guppy guide neo cyber meta ultra super hyper mega alpha omega zero one two eth btc sol nft defi dao gm gn ok hi yo ez gg wp fr ng x z q kawaii anime manga otaku ninja dragon tiger panda shark whale kraken phoenix unicorn wizard knight pirate viking robot cyborg android digital virtual avatar pixel vector binary hacker server cloud network online gaming gamer player stream video audio music melody rhythm guitar piano violin singer artist writer poetry novel story legend hero villain winner master expert genius witch warlock mage druid shaman priest monk saint bishop freedom liberty justice wisdom power glory honor victory triumph success destiny karma lucky chance miracle wonder magic mystery secret hidden shadow light dark void chaos order balance harmony peace love lover heart soul spirit mind dream sleep awake alive eternal forever always never stellar cosmic astral lunar solar eclipse zenith apex summit peak prime beta gamma delta sigma theta lambda epsilon zeta kappa iota omicron tokyo osaka kyoto nagoya sapporo fukuoka sendai kobe shibuya shinjuku harajuku ginza asakusa ueno odaiba japan nippon nihon asia europe america africa oceania arctic sahara amazon nile danube rhine thames seine volga ganges mekong everest fuji alps andes atlas olympus etna sushi ramen udon soba tempura curry pizza pasta burger steak bacon cheese butter bread cake cookie candy coffee tea matcha latte mocha cocoa milk honey sugar salt pepper spice herb garlic onion potato tomato carrot pumpkin avocado coconut banana orange lemon mango melon cherry berry grape apple peach pear plum olive almond walnut peanut cashew happy brave strong mighty fierce wild free rich poor young old new fresh cool hot cold warm sweet sour bitter spicy salty tasty yummy pretty lovely cute sexy chill relax calm quiet silent loud noisy crazy insane mad angry sad joyful merry glad proud humble kind gentle soft hard tough rough smooth sharp bright shiny glossy matte clear pure clean dirty messy tidy neat perfect supreme ultimate extreme intense epic mythic divine sacred holy blessed cursed haunted spooky creepy scary horror terror panic answer question towel babel marvin arthur zaphod prefect vogon dent infinite infinity cosmos galaxy nebula quantum neural agent agents robots bitcoin satoshi crypto wallet ledger mining staking tokens altcoin degens hodler diamond bullish bearish whales dolphin octopus samurai guppys tigers pandas zebras giraffe monkey gorilla falcon eagles ravens griffin pegasus sphinx centaur mermaid sirens fairies goblin trolls demons devils angels ghosts vampire zombie warrior archer hunter ranger paladin rogues sniper gunner bomber captain general colonel queens prince royals crowns throne empire kingdom castle palace temple shrine church mosque wealthy fortune golden silver bronze copper emerald pearls crystal quartz marble granite garnet jasper sakura wasabi sensei senpai yakuza shogun daimyo katana kimono yukata hanabi matsuri haruka forest jungle desert island oceans rivers valley canyon cliffs beaches coasts harbor lagoon glacier volcano embers flames blaze inferno thunder storms rainbow sunset sunrise breeze zephyr cyclone tornado tsunami monsoon typhoon blizzard winter summer spring autumn season harvest blossom tulips lilies orchid jasmine violet indigo crimson scarlet lemons mangos melons berries apples grapes coders hackers servers clouds streams videos songs5 melodies guitars pianos violins trumpets drummers singers artists painters writers poems5 novels stories legends heroes villains winners masters experts geniuses witches warlocks mages druids shamans priests monks saints bishops freedoms liberties justices wisdoms powers glories honors victories triumphs successes destinies miracles wonders magics mysteries secrets shadows lights balances harmonies lovers hearts souls spirits minds dreams dreamers'.split(/\s+/);
const SUFFIX = ['42', '888', '420', '777', '666', '000', '111', '999', '123', '007', '69', '88', '00', '01', '7777', '8888', '2026', '2042', '1337', '8008', '6969', '9000', '1000', '4242', 'x', 'z', 'q', 's'];
for (const b of BASES) for (const s of SUFFIX) { add('base-suffix', b + s); add('base-prefix', s + b); }
for (const a of BASES) for (const b of BASES) if (a !== b) add('base-combo', a + b);
for (const b of BASES) { add('base-x', 'x' + b + 'x'); add('base-the', 'the' + b); add('base-repeat', b + b); }

// --- pure repeats / ABAB / blocks ---
for (const c of L) { add('repeat', c.repeat(6)); add('repeat', c.repeat(7)); }
for (const a of L) for (const b of L) if (a !== b) {
  add('abab', (a + b).repeat(3)); add('abab', (a + b).repeat(3) + a);
  add('blocks', a.repeat(3) + b.repeat(3));
  add('blocks', a.repeat(3) + b.repeat(4));
  add('blocks', a.repeat(4) + b.repeat(3));
  add('blocks', a.repeat(2) + b.repeat(4));
  add('blocks', a.repeat(4) + b.repeat(2));
  add('blocks', a.repeat(2) + b.repeat(5));
  add('blocks', a.repeat(5) + b.repeat(2));
  add('aabbaa', a + a + b + b + a + a);
  add('aabbaa', a + a + b + b + b + a + a);
  add('abbaab', a + b + b + a + a + b);
  add('abbaab', a + b + b + a + a + b + b);
}
for (const a of L) for (const d of D) {
  add('letter-digit-blocks', a.repeat(3) + d.repeat(3));
  add('letter-digit-blocks', a.repeat(3) + d.repeat(4));
  add('letter-digit-blocks', a.repeat(4) + d.repeat(3));
  add('letter-digit-blocks', d.repeat(3) + a.repeat(3));
  add('letter-digit-blocks', d.repeat(3) + a.repeat(4));
  add('letter-digit-blocks', d.repeat(4) + a.repeat(3));
  add('letter-repdigit', a + d.repeat(5));
  add('letter-repdigit', a + d.repeat(6));
  add('letter-repdigit', d.repeat(5) + a);
  add('letter-repdigit', d.repeat(6) + a);
  add('letter-repdigit', a + a + d.repeat(4));
  add('letter-repdigit', a + a + d.repeat(5));
  add('letter-repdigit', d.repeat(4) + a + a);
  add('letter-repdigit', d.repeat(5) + a + a);
  add('adadad', (a + d).repeat(3));
  add('adadad', (a + d).repeat(3) + a);
  add('dadada', (d + a).repeat(3));
  add('dadada', (d + a).repeat(3) + d);
}
// near-repdigit letters: aaaaab with meaningful odd char
for (const a of L) for (const b of 'aeiouxqz042789'.split('')) if (a !== b) {
  for (let i = 0; i < 6; i++) { const s = a.repeat(6).split(''); s[i] = b; add('near-repeat', s.join('')); }
  for (let i = 0; i < 7; i++) { const s = a.repeat(7).split(''); s[i] = b; add('near-repeat', s.join('')); }
}

// --- ABCABC repeats + palindromes from CVC triples ---
const triples = [];
for (const c1 of C) for (const v of V) for (const c2 of C) triples.push(c1 + v + c2);
const extraTriples = 'qom caw zap abc xyz eth btc sol nft dao web ai42 x42 42x 888 420 777 666 000 111 999 123 321 neo max rex lux vox rex42 king god cat dog fox owl bee ant pig cow hen egg sun sky sea ice fire wind rain snow star moon dark light void chaos order power glory honor victory'.split(/\s+/).filter(t => t.length === 3);
for (const t of [...triples, ...extraTriples]) {
  add('abcabc', t + t);
  add('abcabc', t + t + t[0]);
  add('palindrome', t + t.split('').reverse().join(''));
}
for (const t of extraTriples) for (const m of 'aeiouxqz0428'.split('')) add('palindrome7', t + m + t.split('').reverse().join(''));
for (const t of triples) for (const m of 'aeiou'.split('')) if (t[1] === m) add('palindrome7', t + m + t.split('').reverse().join(''));
// ABCCBA with popular alphabet
const POP = 'abceikmoqstxyz0124789'.split('');
for (const a of POP) for (const b of POP) for (const c of POP) {
  if (new Set([a, b, c]).size < 3) continue;
  add('palindrome-pop', a + b + c + c + b + a);
}

// --- stairs ---
for (let i = 0; i < 26; i++) {
  for (const len of [6, 7]) {
    let s = '', r = '';
    for (let j = 0; j < len; j++) { s += L[(i + j) % 26]; r += L[(i - j + 52) % 26]; }
    add('stairs', s); add('stairs', r);
  }
}
for (let i = 0; i < 24; i++) for (let d = 0; d <= 7; d++) {
  const ls = L[i] + L[i + 1] + L[i + 2];
  const ds = '' + d + (d + 1) + (d + 2);
  add('stairs-mix', ls + ds); add('stairs-mix', ds + ls);
  add('stairs-mix', ls + '4' + ds); add('stairs-mix', ls + ds + '4');
  add('stairs-mix', ls + '42' + d); add('stairs-mix', '42' + ls + d);
}
for (const a of L) {
  add('letter-stairs-digit', a + '12345'); add('letter-stairs-digit', a + '123456');
  add('letter-stairs-digit', a + '54321'); add('letter-stairs-digit', a + '654321');
  add('letter-stairs-digit', '12345' + a); add('letter-stairs-digit', '123456' + a);
  add('letter-stairs-digit', a + '01234'); add('letter-stairs-digit', a + '012345');
  add('letter-stairs-digit', a + '98765'); add('letter-stairs-digit', a + '987654');
  add('letter-stairs-digit', a + '42424'); add('letter-stairs-digit', a + '424242');
  add('letter-stairs-digit', a + '88888'); add('letter-stairs-digit', a + '420420');
  add('letter-stairs-digit', a + '696969'); add('letter-stairs-digit', a + '101010');
  add('letter-stairs-digit', a + '010101'); add('letter-stairs-digit', a + '800800');
}

// --- keyboard ---
const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', 'qazwsxedc', 'plokmijn'];
for (const row of ROWS) for (const len of [6, 7]) for (let i = 0; i + len <= row.length; i++) {
  const s = row.slice(i, i + len);
  add('keyboard', s); add('keyboard', s.split('').reverse().join(''));
}
for (const k of ['qwerty', 'asdfgh', 'zxcvbn', 'qwert', 'asdfg', 'zxcvb']) for (const s of SUFFIX) { add('keyboard-suffix', k + s); add('keyboard-suffix', s + k); }

// --- syllable repeats (Japanese romaji + CV) ---
const SYL = 'ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo ba bi bu be bo pa pi pu pe po ga gi gu ge go za ji zu ze zo da de do'.split(/\s+/);
for (const s of SYL) {
  if (s.length === 2) { add('syllable-repeat', s.repeat(3)); add('syllable-repeat', s.repeat(3) + s[0]); }
  if (s.length === 3) { add('syllable-repeat', s.repeat(2)); add('syllable-repeat', s.repeat(2) + s[0]); }
}
for (const a of SYL) for (const b of SYL) {
  if (a === b) continue;
  add('syllable-pair', a + b + a + b);
  add('syllable-pair', a + b + b + a);
  add('syllable-pair', a + a + b + b);
  add('syllable-pair', a + b + a);
  add('syllable-pair', b + a + b);
}

// --- two-char unit repeats ---
const UNITS = 'a1 b2 c3 x8 q4 z9 ai gm gn ok hi yo ez gg wp fr ng db kt qom42 caw42 zap42 42x x42 a42 q42 z42 k42 m42 g42 s42 t42 n42 r42 l42 p42 d42 f42 h42 j42 v42 w42 y42 b42 c42 e42 i42 o42 u42'.split(/\s+/).filter(u => u.length === 2);
for (const u of UNITS) { add('unit-repeat', u.repeat(3)); add('unit-repeat', u.repeat(3) + u[0]); }
for (const a of UNITS) for (const b of UNITS) if (a !== b) { add('unit-pair', a + b + a); add('unit-pair', a + a + b); add('unit-pair', a + b + b); }

// --- hex / 0x style ---
for (const h of ['dead', 'beef', 'cafe', 'babe', 'face', 'code', 'deed', 'feed', 'seed', 'bead', 'head', 'fade', 'cade', 'dada', 'baba', 'caca', 'fafa', 'effe', 'abba', 'baab', 'acca', 'adda', 'affa']) {
  add('hex', '0x' + h); add('hex', h + '42'); add('hex', '42' + h); add('hex', h + '888'); add('hex', h + h.slice(0, 2)); add('hex', h + h.slice(0, 3));
}
for (const h of ['aaaa', 'bbbb', 'cccc', 'dddd', 'eeee', 'ffff', '1234', '4242', '8888', '7777', '6666', '0000', '1111', '9999', 'abcd', 'dcba', 'beef', 'dead', 'cafe', 'babe', 'face', 'code']) add('hex', '0x' + h);

// --- year / number-word combos ---
for (const b of BASES) for (const y of ['2024', '2025', '2026', '2027', '2030', '2042', '4200', '8888', '7777', '6666', '0000', '1111', '9999', '1234', '4321', '6969', '8008', '1337', '9000', '1000', '1010', '0101', '1212', '2121', '3434', '5656', '7878', '9090']) add('base-year', b + y);

const list = [...all].sort();
console.log('total alpha candidates', list.length);
console.log('len6', list.filter(s => s.length === 6).length, 'len7', list.filter(s => s.length === 7).length);
console.log(cats);
fs.writeFileSync('/tmp/alpha-candidates.json', JSON.stringify(list));
fs.writeFileSync(__dirname + '/alpha-candidates.json', JSON.stringify(list));
