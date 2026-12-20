// Flashback — Verified Historical Events Database & Curated Editions
// All years are integer astronomical/historical years (negative = BCE, positive = CE).
// Every clue is written without date spoilers so chronological deduction drives play.

(function (global) {
  const EVENTS = [
    // === ANCIENT & CLASSICAL ===
    {
      id: "first-olympics",
      year: -776,
      title: "First Recorded Olympic Games",
      clue: "Athletes gather at Olympia in Greece for the earliest recorded pan-Hellenic athletic festival.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "The earliest recorded Olympic event featured a single footrace, the stadion, won by a cook from Elis named Coroebus."
    },
    {
      id: "roman-republic",
      year: -509,
      title: "Founding of the Roman Republic",
      clue: "Rome overthrows its last king, Tarquin the Proud, establishing a republic governed by elected magistrates.",
      category: "World History",
      icon: "monument",
      note: "Traditional Roman chronology places the birth of the Republic right after the expulsion of the Etruscan monarchy."
    },
    {
      id: "battle-marathon",
      year: -490,
      title: "Battle of Marathon",
      clue: "Outnumbered Athenian hoplites defeat a Persian invasion force on the coastal plain northeast of Athens.",
      category: "World History",
      icon: "crown",
      note: "The decisive victory inspired the later legend of a messenger running to Athens, giving modern marathons their name."
    },
    {
      id: "parthenon-completed",
      year: -432,
      title: "Parthenon Completed on the Acropolis",
      clue: "Sculptors finish work on Athens' grand marble temple dedicated to Athena.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Built under Pericles and overseen by Phidias, the Parthenon's subtle optical curves keep its columns appearing straight."
    },
    {
      id: "socrates-trial",
      year: -399,
      title: "Trial and Death of Socrates",
      clue: "An Athenian jury convicts the philosopher Socrates of impiety and corrupting the youth.",
      category: "Philosophy & Law",
      icon: "scroll",
      note: "Refusing exile, Socrates drank hemlock, a moment immortalized in Plato's dialogues."
    },
    {
      id: "alexander-gaugamela",
      year: -331,
      title: "Alexander the Great Wins at Gaugamela",
      clue: "Macedonian forces crush Darius III's army, sealing the fall of the Achaemenid Persian Empire.",
      category: "World History",
      icon: "crown",
      note: "The victory opened Babylon, Susa, and Persepolis to Alexander, reshaping culture across the Near East."
    },
    {
      id: "qin-unifies-china",
      year: -221,
      title: "Qin Shi Huang Unifies China",
      clue: "The state of Qin conquers the last Warring States rival, creating China's first imperial dynasty.",
      category: "World History",
      icon: "crown",
      note: "The First Emperor standardized weights, script, axle widths, and currency, and commissioned the Terracotta Army."
    },
    {
      id: "rosetta-stone",
      year: -196,
      title: "Rosetta Stone Decree Inscribed",
      clue: "Priests in Egypt carve a royal decree for Ptolemy V in hieroglyphs, Demotic, and Ancient Greek.",
      category: "Arts & Culture",
      icon: "scroll",
      note: "Rediscovered by French troops in 1799, the trilingual stele unlocked the decipherment of Egyptian hieroglyphs."
    },
    {
      id: "julius-caesar",
      year: -44,
      title: "Assassination of Julius Caesar",
      clue: "A conspiracy of Roman senators strikes down the dictator on the Ides of March.",
      category: "World History",
      icon: "monument",
      note: "Rather than saving the Republic, Caesar's murder triggered civil wars that brought Augustus to power as first emperor."
    },
    {
      id: "vesuvius-pompeii",
      year: 79,
      title: "Mount Vesuvius Buries Pompeii",
      clue: "A catastrophic volcanic eruption entombs Pompeii and Herculaneum beneath meters of ash and pumice.",
      category: "World History",
      icon: "globe",
      note: "Pliny the Younger's eyewitness letters from across the Bay of Naples gave volcanologists the term 'Plinian eruption.'"
    },
    {
      id: "cai-lun-paper",
      year: 105,
      title: "Cai Lun Presents Improved Papermaking",
      clue: "A Han dynasty court official standardizes paper made from mulberry bark, hemp, rags, and fishing nets.",
      category: "Inventions",
      icon: "scroll",
      note: "Lighter than bamboo strips and cheaper than silk, paper transformed recordkeeping across Asia and eventually the globe."
    },
    {
      id: "hadrians-wall",
      year: 122,
      title: "Construction Begins on Hadrian's Wall",
      clue: "Roman legions start fortifying a stone frontier stretching coast to coast across northern Britain.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Spanning 73 Roman miles, the wall served as both a military barrier and a customs checkpoint."
    },
    {
      id: "constantinople-founded",
      year: 330,
      title: "Constantinople Dedicated as New Rome",
      clue: "Emperor Constantine consecrates a grand eastern imperial capital on the Bosporus strait.",
      category: "World History",
      icon: "crown",
      note: "Rebuilt on the site of ancient Byzantium, the city anchored the Byzantine Empire for over a millennium."
    },
    {
      id: "fall-western-rome",
      year: 476,
      title: "Deposition of the Last Western Roman Emperor",
      clue: "Germanic general Odoacer removes young emperor Romulus Augustulus from the throne in Ravenna.",
      category: "World History",
      icon: "crown",
      note: "Historians traditionally mark this moment as the end of the Western Roman Empire, though Eastern Rome thrived."
    },

    // === MEDIEVAL & POST-CLASSICAL ===
    {
      id: "hagia-sophia",
      year: 537,
      title: "Hagia Sophia Dedicated in Constantinople",
      clue: "Emperor Justinian unveils a colossal domed cathedral engineered by Isidore of Miletus and Anthemius of Tralles.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Its pendentive dome remained the world's largest cathedral interior space for nearly a thousand years."
    },
    {
      id: "hijra",
      year: 622,
      title: "The Hijra from Mecca to Medina",
      clue: "The Prophet Muhammad and his followers migrate northward, establishing the first Muslim community in Medina.",
      category: "World History",
      icon: "compass",
      note: "The migration marks year 1 of the Islamic lunar calendar (Anno Hegirae)."
    },
    {
      id: "charlemagne-crowned",
      year: 800,
      title: "Charlemagne Crowned Emperor",
      clue: "Pope Leo III crowns the Frankish king as Emperor of the Romans on Christmas Day in St. Peter's Basilica.",
      category: "World History",
      icon: "crown",
      note: "Charlemagne's Carolingian Renaissance revived Latin literacy and standardized handwriting across Western Europe."
    },
    {
      id: "al-qarawiyyin",
      year: 859,
      title: "Founding of Al-Qarawiyyin in Fez",
      clue: "Fatima al-Fihri establishes a mosque and center of learning in Morocco recognized as the oldest continuously operating university.",
      category: "Science & Learning",
      icon: "book",
      note: "Scholars from across the Mediterranean studied astronomy, medicine, and jurisprudence in its famous library."
    },
    {
      id: "leif-erikson",
      year: 1000,
      title: "Norse Voyagers Reach North America",
      clue: "Leif Erikson's expedition sails west from Greenland and establishes a short-lived outpost in Vinland.",
      category: "Exploration",
      icon: "compass",
      note: "Archaeological remains at L'Anse aux Meadows in Newfoundland confirmed the Icelandic sagas five centuries before Columbus."
    },
    {
      id: "tale-of-genji",
      year: 1008,
      title: "Murasaki Shikibu Circulates 'The Tale of Genji'",
      clue: "A noblewoman at Japan's Heian imperial court composes a sweeping psychological narrative often called the world's first novel.",
      category: "Arts & Culture",
      icon: "book",
      note: "Spanning 54 chapters, the work captures court poetry, etiquette, and fleeting beauty in Kyoto."
    },
    {
      id: "battle-hastings",
      year: 1066,
      title: "Battle of Hastings",
      clue: "William of Normandy defeats King Harold II, initiating the Norman Conquest of England.",
      category: "World History",
      icon: "crown",
      note: "The conquest fused Norman French with Old English and reshaped English law, architecture, and landholding."
    },
    {
      id: "angkor-wat",
      year: 1150,
      title: "Angkor Wat Completed in Cambodia",
      clue: "Khmer artisans finish the vast temple complex commissioned by King Suryavarman II.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Originally dedicated to Vishnu before becoming a Buddhist site, it remains the largest religious monument on Earth."
    },
    {
      id: "genghis-khan",
      year: 1206,
      title: "Temujin Proclaimed Genghis Khan",
      clue: "A grand assembly on the Mongolian steppe unites rival nomadic tribes under a single universal ruler.",
      category: "World History",
      icon: "crown",
      note: "Within decades, the Mongol Empire became the largest contiguous land empire in human history."
    },
    {
      id: "magna-carta",
      year: 1215,
      title: "Magna Carta Sealed at Runnymede",
      clue: "Rebellious English barons compel King John to accept a charter limiting royal authority under the law.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Though quickly annulled and reissued, its clauses on due process became cornerstones of constitutional law."
    },
    {
      id: "marco-polo",
      year: 1271,
      title: "Marco Polo Departs Venice for Asia",
      clue: "A Venetian merchant family sets out overland toward Kublai Khan's court in China.",
      category: "Exploration",
      icon: "compass",
      note: "His dictated travelogue introduced European readers to paper money, coal, and the postal system of Yuan China."
    },
    {
      id: "mansa-musa-hajj",
      year: 1324,
      title: "Mansa Musa's Pilgrimage to Mecca",
      clue: "The emperor of Mali crosses the Sahara with a dazzling caravan carrying tons of West African gold.",
      category: "World History",
      icon: "compass",
      note: "His lavish spending in Cairo reportedly depressed the local value of gold for years and put Timbuktu on European maps."
    },
    {
      id: "black-death-europe",
      year: 1347,
      title: "Black Death Arrives in Mediterranean Ports",
      clue: "Genoese trading ships fleeing Crimea bring bubonic plague to Sicily, sparking a devastating pandemic.",
      category: "World History",
      icon: "medicine",
      note: "The pandemic killed an estimated one-third to one-half of Europe's population, transforming wages and feudal society."
    },
    {
      id: "zheng-he",
      year: 1405,
      title: "Admiral Zheng He Launches First Treasure Voyage",
      clue: "A massive Ming dynasty fleet of hundreds of ships sets sail across the Indian Ocean.",
      category: "Exploration",
      icon: "compass",
      note: "Seven grand voyages reached Southeast Asia, India, Arabia, and the Swahili coast of East Africa."
    },

    // === EARLY MODERN (1440–1750) ===
    {
      id: "gutenberg-press",
      year: 1440,
      title: "Gutenberg Develops Movable-Type Printing",
      clue: "A Mainz goldsmith combines metal type alloys, oil-based ink, and a screw press to mass-produce text.",
      category: "Inventions",
      icon: "book",
      note: "Printed books plummeted in cost, accelerating the Renaissance, Reformation, and scientific exchange."
    },
    {
      id: "machu-picchu",
      year: 1450,
      title: "Inca Builders Raise Machu Picchu",
      clue: "Under Emperor Pachacuti, dry-stone masons construct a royal citadel high in the Peruvian Andes.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Precision-fitted granite blocks interlock without mortar, allowing structures to withstand Andean earthquakes."
    },
    {
      id: "fall-constantinople",
      year: 1453,
      title: "Ottoman Forces Capture Constantinople",
      clue: "Sultan Mehmed II breaches the ancient Theodosian Walls with massive bronze cannons.",
      category: "World History",
      icon: "crown",
      note: "The fall ended the Byzantine Empire and prompted Western European powers to seek ocean trade routes to Asia."
    },
    {
      id: "columbus-caribbean",
      year: 1492,
      title: "Columbus Reaches the Caribbean",
      clue: "Three Spanish-backed vessels make landfall in the Bahamas, initiating sustained transatlantic contact.",
      category: "Exploration",
      icon: "compass",
      note: "The resulting Columbian Exchange transformed global agriculture, ecology, and demographics."
    },
    {
      id: "mona-lisa",
      year: 1503,
      title: "Leonardo da Vinci Begins the 'Mona Lisa'",
      clue: "In Florence, the Renaissance polymath starts painting his enigmatic oil portrait on a poplar panel.",
      category: "Arts & Culture",
      icon: "palette",
      note: "Leonardo kept refining the portrait with delicate sfumato glazes for years and carried it with him to France."
    },
    {
      id: "ninety-five-theses",
      year: 1517,
      title: "Martin Luther Issues the Ninety-Five Theses",
      clue: "A German theology professor challenges the sale of papal indulgences in Wittenberg.",
      category: "World History",
      icon: "scroll",
      note: "Rapidly reprinted across Europe, the protest sparked the Protestant Reformation."
    },
    {
      id: "magellan-circumnavigation",
      year: 1522,
      title: "First Circumnavigation of the Globe Completed",
      clue: "The battered carrack Victoria limps back into Spain under Juan Sebastian Elcano, finishing Magellan's voyage.",
      category: "Exploration",
      icon: "globe",
      note: "Of five ships and roughly 270 crewmen who departed three years earlier, just 18 European sailors completed the circuit."
    },
    {
      id: "copernicus-heliocentrism",
      year: 1543,
      title: "Copernicus Publishes Heliocentric Model",
      clue: "A Polish astronomer releases 'De revolutionibus,' placing the Sun rather than the Earth at the center of planetary orbits.",
      category: "Science & Tech",
      icon: "atom",
      note: "Published just before his death, the treatise overturned over a millennium of Ptolemaic cosmology."
    },
    {
      id: "gregorian-calendar",
      year: 1582,
      title: "Gregorian Calendar Introduced",
      clue: "Pope Gregory XIII reforms leap-year rules and skips ten days in October to realign the calendar with the equinox.",
      category: "Science & Tech",
      icon: "globe",
      note: "Catholic nations adopted the reform immediately; Britain and its American colonies waited until 1752."
    },
    {
      id: "globe-theatre",
      year: 1599,
      title: "The Globe Theatre Opens in London",
      clue: "Shakespeare's playing company dismantles an older playhouse and rebuilds an open-air amphitheater on Bankside.",
      category: "Arts & Culture",
      icon: "book",
      note: "The timber-framed venue premiered 'Hamlet,' 'Othello,' 'King Lear,' and 'Macbeth.'"
    },
    {
      id: "don-quixote",
      year: 1605,
      title: "Cervantes Publishes 'Don Quixote'",
      clue: "A Spanish satire of an idealistic nobleman tilting at windmills becomes an instant European bestseller.",
      category: "Arts & Culture",
      icon: "book",
      note: "Miguel de Cervantes' inventive meta-fiction is widely hailed as the founding masterpiece of the modern Western novel."
    },
    {
      id: "galileo-telescope",
      year: 1609,
      title: "Galileo Turns a Telescope Toward the Heavens",
      clue: "Refining a Dutch optical toy in Padua, an Italian astronomer sketches lunar craters and tracks Jupiter's moons.",
      category: "Science & Tech",
      icon: "atom",
      note: "Observing four moons orbiting Jupiter proved directly that not every celestial body circled the Earth."
    },
    {
      id: "new-amsterdam-founded",
      year: 1624,
      title: "Dutch West India Company Settles New Netherland",
      clue: "Colonists arrive in New York Harbor on Governors Island and soon fortify the southern tip of Manhattan.",
      category: "NYC & Urban",
      icon: "skyline",
      note: "The fur-trading settlement of New Amsterdam laid out Broadway, Wall Street, and Pearl Street."
    },
    {
      id: "taj-mahal-begun",
      year: 1632,
      title: "Mughal Emperor Shah Jahan Commissions the Taj Mahal",
      clue: "Builders begin raising a white marble mausoleum along the Yamuna River in Agra for Mumtaz Mahal.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "More than 20,000 artisans inlaid semi-precious stones into Makrana marble over two decades."
    },
    {
      id: "great-fire-london",
      year: 1666,
      title: "The Great Fire of London",
      clue: "A blaze starting in a Pudding Lane bakery sweeps through the medieval timber city for four days.",
      category: "NYC & Urban",
      icon: "skyline",
      note: "The disaster destroyed St. Paul's Cathedral and prompted Christopher Wren's baroque reconstruction and brick building codes."
    },
    {
      id: "newton-principia",
      year: 1687,
      title: "Isaac Newton Publishes 'Principia Mathematica'",
      clue: "A landmark three-volume work lays out the laws of motion and universal gravitation.",
      category: "Science & Tech",
      icon: "atom",
      note: "Edmund Halley personally funded the printing after the Royal Society ran short of cash."
    },
    {
      id: "salem-witch-trials",
      year: 1692,
      title: "Salem Witch Trials Begin",
      clue: "Hysteria over witchcraft accusations sweeps colonial Massachusetts, leading to special court hearings.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Twenty people were executed before Governor William Phips dissolved the court and halted the prosecutions."
    },
    {
      id: "pianoforte-invented",
      year: 1700,
      title: "Bartolomeo Cristofori Builds the First Piano",
      clue: "A Medici instrument maker in Florence invents a hammered keyboard capable of playing both soft and loud.",
      category: "Arts & Culture",
      icon: "music",
      note: "Its Italian name, gravicembalo col piano e forte, was eventually shortened to 'piano.'"
    },

    // === AGE OF REVOLUTIONS & 19TH CENTURY (1751–1899) ===
    {
      id: "watt-steam-engine",
      year: 1769,
      title: "James Watt Patents the Separate Condenser",
      clue: "A Scottish instrument maker dramatically boosts the efficiency of coal-fired steam engines.",
      category: "Inventions",
      icon: "gear",
      note: "Watt's breakthrough cut fuel use by roughly three-quarters and powered Britain's Industrial Revolution."
    },
    {
      id: "us-declaration",
      year: 1776,
      title: "American Declaration of Independence Adopted",
      clue: "Delegates in Philadelphia formally proclaim the thirteen colonies free from British rule.",
      category: "Politics & Rights",
      icon: "scroll",
      note: "Drafted primarily by Thomas Jefferson, the document was approved on July 4 and signed over the following months."
    },
    {
      id: "montgolfier-balloon",
      year: 1783,
      title: "First Untethered Human Hot-Air Balloon Flight",
      clue: "Two French aeronauts drift over Paris in a linen-and-paper Montgolfier balloon.",
      category: "Exploration",
      icon: "rocket",
      note: "Benjamin Franklin watched from the crowd and reportedly asked a skeptic, 'What good is a newborn baby?'"
    },
    {
      id: "storming-bastille",
      year: 1789,
      title: "Storming of the Bastille in Paris",
      clue: "Armed Parisians seize a royal fortress and armory, igniting the French Revolution.",
      category: "World History",
      icon: "scale",
      note: "Though only seven prisoners were held inside, the fortress symbolized royal absolutism."
    },
    {
      id: "haitian-revolution",
      year: 1791,
      title: "Haitian Revolution Begins",
      clue: "Enslaved people across Saint-Domingue rise up in the largest and most successful slave revolt in history.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Led by figures including Toussaint Louverture and Jean-Jacques Dessalines, Haiti won independence in 1804."
    },
    {
      id: "jenner-vaccine",
      year: 1796,
      title: "Edward Jenner Tests Smallpox Vaccination",
      clue: "An English country physician inoculates a boy with mild cowpox to confer immunity against deadly smallpox.",
      category: "Science & Tech",
      icon: "medicine",
      note: "The Latin word for cow, 'vacca,' gave the new practice of vaccination its name."
    },
    {
      id: "manhattan-commissioners-plan",
      year: 1811,
      title: "Manhattan Street Grid Adopted",
      clue: "New York commissioners unveil a stark blueprint of avenues and numbered cross-streets above Houston Street.",
      category: "NYC & Urban",
      icon: "skyline",
      note: "The 1811 plan drew 12 broad avenues and 155 cross-streets—leaving out Central Park, which had to be carved out decades later."
    },
    {
      id: "battle-waterloo",
      year: 1815,
      title: "Napoleon Defeated at Waterloo",
      clue: "Allied British and Prussian armies end Napoleon Bonaparte's dramatic return to power in Belgium.",
      category: "World History",
      icon: "crown",
      note: "Exiled to remote Saint Helena in the South Atlantic, Napoleon never returned to Europe."
    },
    {
      id: "frankenstein-published",
      year: 1818,
      title: "Mary Shelley Publishes 'Frankenstein'",
      clue: "Conceived during a stormy ghost-story contest by Lake Geneva, a Gothic tale launches modern science fiction.",
      category: "Arts & Culture",
      icon: "book",
      note: "Mary Shelley was just 20 when the first edition appeared anonymously in London."
    },
    {
      id: "erie-canal",
      year: 1825,
      title: "Erie Canal Opens Across New York",
      clue: "Boats travel continuously from Lake Erie to the Hudson River, linking the Great Lakes to the Atlantic.",
      category: "NYC & Urban",
      icon: "bridge",
      note: "By slashing freight costs by over 90 percent, the canal cemented New York City as America's premier commercial port."
    },
    {
      id: "beethoven-ninth",
      year: 1824,
      title: "Beethoven's Ninth Symphony Premieres in Vienna",
      clue: "A profoundly deaf composer conducts the debut of his choral symphony featuring 'Ode to Joy.'",
      category: "Arts & Culture",
      icon: "music",
      note: "After the finale, a soloist gently turned Beethoven around so he could see the roaring applause he could not hear."
    },
    {
      id: "daguerreotype",
      year: 1839,
      title: "Daguerreotype Photography Announced in Paris",
      clue: "Louis Daguerre unveils the first publicly practical process for capturing sharp permanent images on silver-plated copper.",
      category: "Inventions",
      icon: "film",
      note: "The French government bought the patent and gifted the technique 'free to the world.'"
    },
    {
      id: "morse-telegraph",
      year: 1844,
      title: "First Long-Distance Telegraph Message Sent",
      clue: "Samuel Morse taps 'What hath God wrought' over wires connecting Washington, D.C., and Baltimore.",
      category: "Inventions",
      icon: "signal",
      note: "For the first time in history, information could travel faster than any horse, ship, or locomotive."
    },
    {
      id: "seneca-falls",
      year: 1848,
      title: "Seneca Falls Women's Rights Convention",
      clue: "Reformers gather in upstate New York to sign the Declaration of Sentiments calling for women's suffrage.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Organized by Elizabeth Cady Stanton and Lucretia Mott, it drew roughly 300 attendees including Frederick Douglass."
    },
    {
      id: "great-exhibition",
      year: 1851,
      title: "The Crystal Palace Opens in London",
      clue: "Britain hosts the first World's Fair inside a gleaming cast-iron and plate-glass hall in Hyde Park.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Six million visitors came to see steam presses, telegraphs, and global artifacts—and the Koh-i-Noor diamond."
    },
    {
      id: "central-park-opens",
      year: 1858,
      title: "Central Park Opens Its First Section",
      clue: "New Yorkers skate on the newly flooded pond as Frederick Law Olmsted and Calvert Vaux's Greensward Plan takes shape.",
      category: "NYC & Urban",
      icon: "skyline",
      note: "Creating the 843-acre park displaced roughly 1,600 residents, including the thriving Black community of Seneca Village."
    },
    {
      id: "origin-of-species",
      year: 1859,
      title: "Charles Darwin Publishes 'On the Origin of Species'",
      clue: "A naturalist presents compelling evidence that life evolves through natural selection.",
      category: "Science & Tech",
      icon: "medicine",
      note: "The first print run of 1,250 copies sold out to booksellers on its very first day."
    },
    {
      id: "london-underground",
      year: 1863,
      title: "World's First Underground Railway Opens",
      clue: "Steam-hauled wooden carriages begin ferrying passengers beneath London streets on the Metropolitan Railway.",
      category: "NYC & Urban",
      icon: "train",
      note: "Nearly 38,000 curious Londoners rode the inaugural line between Paddington and Farringdon on opening day."
    },
    {
      id: "transcontinental-railroad",
      year: 1869,
      title: "First U.S. Transcontinental Railroad Completed",
      clue: "Central Pacific and Union Pacific tracks meet at Promontory Summit, Utah, with the driving of a ceremonial golden spike.",
      category: "Exploration",
      icon: "train",
      note: "Built largely by Chinese and Irish immigrant laborers, the line shrank coast-to-coast travel from months to a week."
    },
    {
      id: "impressionist-exhibition",
      year: 1874,
      title: "First Impressionist Exhibition in Paris",
      clue: "Monet, Renoir, Degas, and Pissarro defy the official Salon to mount an independent show in Nadar's studio.",
      category: "Arts & Culture",
      icon: "palette",
      note: "A critic meant 'Impressionist' as an insult aimed at Monet's 'Impression, Sunrise,' but the artists embraced it."
    },
    {
      id: "bell-telephone",
      year: 1876,
      title: "Alexander Graham Bell Patents the Telephone",
      clue: "Days after securing a contested patent, an inventor transmits clear speech to assistant Thomas Watson in the next room.",
      category: "Inventions",
      icon: "signal",
      note: "Elisha Gray filed a telephone caveat at the U.S. Patent Office on the exact same day."
    },
    {
      id: "edison-phonograph",
      year: 1877,
      title: "Thomas Edison Demonstrates the Phonograph",
      clue: "At Menlo Park, a rotating tin-foil cylinder records and plays back 'Mary Had a Little Lamb.'",
      category: "Inventions",
      icon: "music",
      note: "Edison's own engineers were stunned when the machine echoed his voice back at them."
    },
    {
      id: "brooklyn-bridge",
      year: 1883,
      title: "Brooklyn Bridge Opens Across the East River",
      clue: "The world's first steel-wire suspension bridge links Manhattan and Brooklyn, then two separate cities.",
      category: "NYC & Urban",
      icon: "bridge",
      note: "After chief engineer Washington Roebling was sidelined by caisson disease, his wife Emily Warren Roebling supervised construction for a decade."
    },
    {
      id: "statue-of-liberty",
      year: 1886,
      title: "Statue of Liberty Dedicated in New York Harbor",
      clue: "Shipped in 350 copper pieces from France, Frederic Auguste Bartholdi's colossus is unveiled on Bedloe's Island.",
      category: "NYC & Urban",
      icon: "monument",
      note: "Its internal wrought-iron skeleton was engineered by Gustave Eiffel, three years before his famous Paris tower."
    },
    {
      id: "eiffel-tower",
      year: 1889,
      title: "Eiffel Tower Opens for the Paris Exposition",
      clue: "A 300-meter iron lattice tower rises above the Champ de Mars as the world's tallest human-made structure.",
      category: "Arts & Architecture",
      icon: "skyline",
      note: "Originally permitted for just 20 years, it was saved from demolition because its height made it ideal for radio antennas."
    },
    {
      id: "basketball-invented",
      year: 1891,
      title: "James Naismith Invents Basketball",
      clue: "A gym instructor in Springfield, Massachusetts, nails two peach baskets to a balcony rail for an indoor winter game.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Early games used a soccer ball, and a janitor had to climb a ladder after every made basket until the bottoms were cut out."
    },
    {
      id: "nz-womens-suffrage",
      year: 1893,
      title: "New Zealand Grants Women the Right to Vote",
      clue: "Following a massive petition led by Kate Sheppard, a self-governing nation becomes the first to enact universal female suffrage.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Nearly one in four adult women in New Zealand signed the historic suffrage petition presented to Parliament."
    },
    {
      id: "lumiere-cinema",
      year: 1895,
      title: "Lumiere Brothers Hold First Public Film Screening",
      clue: "Paying audiences in a Paris basement café watch short projected moving pictures on a screen.",
      category: "Arts & Culture",
      icon: "film",
      note: "The program of ten 50-second films included 'Workers Leaving the Lumiere Factory.'"
    },
    {
      id: "modern-olympics",
      year: 1896,
      title: "First Modern Olympic Games Held in Athens",
      clue: "Athletes from 14 nations compete in the restored marble Panathenaic Stadium.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Winners received silver medals and olive branches rather than gold medals."
    },
    {
      id: "nyc-consolidation",
      year: 1898,
      title: "Five Boroughs Consolidate into Greater New York",
      clue: "Manhattan, Brooklyn, Queens, the Bronx, and Staten Island merge into a single metropolis.",
      category: "NYC & Urban",
      icon: "skyline",
      note: "Brooklynites bitterly dubbed the narrow vote 'the Great Mistake of '98,' though consolidation instantly made NYC the world's second-largest city."
    },

    // === EARLY 20TH CENTURY (1900–1949) ===
    {
      id: "marconi-transatlantic",
      year: 1901,
      title: "Marconi Receives First Transatlantic Radio Signal",
      clue: "A wireless receiver in Newfoundland picks up three Morse-code dots for the letter 'S' transmitted from Cornwall.",
      category: "Science & Tech",
      icon: "signal",
      note: "Physicists had assumed Earth's curvature would block radio waves, unaware the ionosphere bounced them back down."
    },
    {
      id: "wright-brothers",
      year: 1903,
      title: "Wright Brothers Fly at Kitty Hawk",
      clue: "Orville Wright pilots a powered, heavier-than-air biplane for 12 seconds across a windy North Carolina dune.",
      category: "Inventions",
      icon: "rocket",
      note: "The first flight covered 120 feet—shorter than the wingspan of a modern Boeing 747."
    },
    {
      id: "nyc-subway-opens",
      year: 1904,
      title: "New York City Subway Opens",
      clue: "Mayor George McClellan takes the controls of the inaugural IRT train departing City Hall Station.",
      category: "NYC & Urban",
      icon: "train",
      note: "A ride cost a nickel—and the fare stayed five cents for more than four decades."
    },
    {
      id: "einstein-relativity",
      year: 1905,
      title: "Einstein's 'Miracle Year' Papers Published",
      clue: "A 26-year-old Swiss patent clerk publishes four groundbreaking physics papers, including special relativity and E=mc².",
      category: "Science & Tech",
      icon: "atom",
      note: "His paper explaining the photoelectric effect—not relativity—ultimately earned him the Nobel Prize."
    },
    {
      id: "model-t",
      year: 1908,
      title: "Ford Introduces the Model T",
      clue: "A sturdy, affordable automobile rolls out of Detroit, putting car ownership within reach of ordinary families.",
      category: "Inventions",
      icon: "gear",
      note: "Moving assembly lines later cut chassis assembly time from over 12 hours to about 93 minutes."
    },
    {
      id: "amundsen-south-pole",
      year: 1911,
      title: "Roald Amundsen Reaches the South Pole",
      clue: "A Norwegian sled-dog expedition plants its flag at the southernmost point on Earth weeks ahead of a British team.",
      category: "Exploration",
      icon: "compass",
      note: "Amundsen's careful preparation and Greenland Inuit travel techniques brought his entire crew home safely."
    },
    {
      id: "titanic-sinks",
      year: 1912,
      title: "RMS Titanic Sinks in the North Atlantic",
      clue: "The celebrated ocean liner strikes an iceberg on its maiden voyage from Southampton to New York.",
      category: "World History",
      icon: "compass",
      note: "The tragedy led directly to the International Ice Patrol and laws requiring enough lifeboats for every person aboard."
    },
    {
      id: "grand-central-opens",
      year: 1913,
      title: "Grand Central Terminal Opens in Midtown",
      clue: "New York unveils a Beaux-Arts rail cathedral featuring a starry celestial ceiling and hidden subterranean tracks.",
      category: "NYC & Urban",
      icon: "train",
      note: "Electric trains allowed engineers to bury the rail yard and create Park Avenue's grand boulevard overhead."
    },
    {
      id: "panama-canal",
      year: 1914,
      title: "Panama Canal Opens to Shipping",
      clue: "The cargo vessel SS Ancon makes the first official lock-to-lock transit linking the Atlantic and Pacific oceans.",
      category: "Arts & Architecture",
      icon: "bridge",
      note: "The 51-mile shortcut spared ships a perilous 8,000-mile voyage around Cape Horn."
    },
    {
      id: "russian-revolution",
      year: 1917,
      title: "Russian Revolution Topples the Tsarist Regime",
      clue: "Mass strikes and mutinies end centuries of Romanov rule, followed months later by the Bolshevik seizure of power.",
      category: "World History",
      icon: "crown",
      note: "Because Russia still used the Julian calendar, the 'October Revolution' actually occurred in November by Gregorian dates."
    },
    {
      id: "armistice-wwi",
      year: 1918,
      title: "World War I Armistice Signed",
      clue: "Fighting on the Western Front halts at the eleventh hour of the eleventh day of the eleventh month.",
      category: "World History",
      icon: "scale",
      note: "Signed in a railway carriage in Compiègne Forest, the truce ended four years of industrialized trench warfare."
    },
    {
      id: "nineteenth-amendment",
      year: 1920,
      title: "U.S. Ratifies the 19th Amendment",
      clue: "Tennessee casts the decisive vote enshrining women's constitutional right to vote nationwide.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Young legislator Harry Burn switched his vote to 'aye' after reading a letter from his mother urging him to 'be a good boy.'"
    },
    {
      id: "tutankhamun-tomb",
      year: 1922,
      title: "Howard Carter Opens Tutankhamun's Tomb",
      clue: "An archaeological dig in Egypt's Valley of the Kings uncovers the nearly intact burial chamber of a boy pharaoh.",
      category: "Exploration",
      icon: "monument",
      note: "Asked by Lord Carnarvon if he could see anything by candlelight, Carter famously replied, 'Yes, wonderful things.'"
    },
    {
      id: "lindbergh-flight",
      year: 1927,
      title: "Charles Lindbergh Completes Solo Transatlantic Flight",
      clue: "Piloting the Spirit of St. Louis, an airmail flyer crosses nonstop from Long Island to Paris in 33.5 hours.",
      category: "Exploration",
      icon: "rocket",
      note: "To save weight, the plane had no radio and no front windshield—only a periscope."
    },
    {
      id: "fleming-penicillin",
      year: 1928,
      title: "Alexander Fleming Discovers Penicillin",
      clue: "Returning from vacation, a Scottish bacteriologist spots stray mold killing bacteria on an unwashed petri dish.",
      category: "Science & Tech",
      icon: "medicine",
      note: "It took another decade before Oxford researchers Howard Florey and Ernst Chain purified it into a life-saving drug."
    },
    {
      id: "wall-street-crash",
      year: 1929,
      title: "Wall Street Stock Market Crash",
      clue: "Panic selling on Black Tuesday wipes out billions in paper wealth, ushering in the Great Depression.",
      category: "World History",
      icon: "skyline",
      note: "More than 16 million shares changed hands on the New York Stock Exchange in a single frantic session."
    },
    {
      id: "first-world-cup",
      year: 1930,
      title: "Inaugural FIFA World Cup Held in Uruguay",
      clue: "Thirteen national teams gather in Montevideo for soccer's first global championship tournament.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Hosts Uruguay defeated neighbors Argentina 4–2 in the final, using each finalist's preferred ball for one half."
    },
    {
      id: "empire-state-building",
      year: 1931,
      title: "Empire State Building Opens in New York",
      clue: "Completed in just over a year during the Depression, an Art Deco skyscraper claims the title of world's tallest building.",
      category: "NYC & Urban",
      icon: "skyline",
      note: "Its steel frame rose at an astonishing pace of about four and a half stories per week."
    },
    {
      id: "golden-gate-bridge",
      year: 1937,
      title: "Golden Gate Bridge Opens in San Francisco",
      clue: "Two hundred thousand pedestrians stroll across the newly completed Art Deco suspension span in International Orange.",
      category: "Arts & Architecture",
      icon: "bridge",
      note: "Architect Irving Morrow chose the warm vermilion hue because it stood out against fog and harmonized with the Marin hills."
    },
    {
      id: "wizard-of-oz",
      year: 1939,
      title: "'The Wizard of Oz' Premieres in Technicolor",
      clue: "Audiences gasp as Dorothy opens a sepia farmhouse door onto a dazzling full-color Munchkinland.",
      category: "Arts & Culture",
      icon: "film",
      note: "The film earned only modest box office initially before annual television broadcasts made it a beloved classic."
    },
    {
      id: "d-day",
      year: 1944,
      title: "Allied Forces Land in Normandy on D-Day",
      clue: "The largest amphibious invasion in history breaches the Atlantic Wall across five French beaches.",
      category: "World History",
      icon: "compass",
      note: "Deception operations convinced German command that the main assault would target Pas-de-Calais instead."
    },
    {
      id: "united-nations-founded",
      year: 1945,
      title: "United Nations Charter Enters into Force",
      clue: "Fifty nations ratify a new international organization aimed at preventing another world war.",
      category: "Politics & Rights",
      icon: "globe",
      note: "Its permanent headquarters later rose along Manhattan's East River on land bought with a Rockefeller donation."
    },
    {
      id: "jackie-robinson",
      year: 1947,
      title: "Jackie Robinson Breaks Baseball's Color Barrier",
      clue: "Taking first base for the Brooklyn Dodgers at Ebbets Field, a rookie ends decades of Major League segregation.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Robinson went on to win the inaugural Rookie of the Year award and led the Dodgers to six pennants."
    },
    {
      id: "bell-labs-transistor",
      year: 1947,
      title: "Bell Labs Invents the Transistor",
      clue: "Physicists in Murray Hill, New Jersey, build a tiny semiconductor amplifier destined to replace bulky vacuum tubes.",
      category: "Science & Tech",
      icon: "chip",
      note: "John Bardeen, Walter Brattain, and William Shockley shared the Nobel Prize for sparking the digital age."
    },
    {
      id: "universal-declaration-hr",
      year: 1948,
      title: "U.N. Adopts Universal Declaration of Human Rights",
      clue: "Drafted by an international committee chaired by Eleanor Roosevelt, a 30-article charter sets global dignity standards.",
      category: "Politics & Rights",
      icon: "scale",
      note: "It holds the Guinness record as the most translated document in human history."
    },

    // === MID-20TH CENTURY (1950–1979) ===
    {
      id: "dna-double-helix",
      year: 1953,
      title: "Structure of the DNA Double Helix Published",
      clue: "Papers in 'Nature' unveil the twisted-ladder geometry of genetic molecules, aided by Rosalind Franklin's X-ray diffraction.",
      category: "Science & Tech",
      icon: "medicine",
      note: "Watson and Crick's landmark paper ran barely over one printed page."
    },
    {
      id: "everest-summited",
      year: 1953,
      title: "Tenzing Norgay and Edmund Hillary Summit Everest",
      clue: "Two mountaineers stand atop Earth's highest peak, news of which reaches London just in time for Queen Elizabeth II's coronation.",
      category: "Exploration",
      icon: "compass",
      note: "They spent about 15 minutes at the summit, snapping photos and burying small offerings in the snow."
    },
    {
      id: "four-minute-mile",
      year: 1954,
      title: "Roger Bannister Breaks the Four-Minute Mile",
      clue: "A medical student clocks 3:59.4 on a blustery Oxford cinder track, shattering a long-standing athletic barrier.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Once the psychological ceiling fell, Australian rival John Landy broke Bannister's record just 46 days later."
    },
    {
      id: "disneyland-opens",
      year: 1955,
      title: "Disneyland Opens in Anaheim",
      clue: "Walt Disney welcomes crowds to an immersive California theme park built on former orange groves.",
      category: "Arts & Culture",
      icon: "film",
      note: "Roughly 70 million Americans watched the chaotic live television broadcast of opening day."
    },
    {
      id: "sputnik-launch",
      year: 1957,
      title: "Soviet Union Launches Sputnik 1",
      clue: "A polished beach-ball-sized metal sphere orbits Earth broadcasting steady radio beeps, opening the Space Age.",
      category: "Science & Tech",
      icon: "rocket",
      note: "Ham radio operators worldwide tuned in to hear Sputnik pass overhead every 96 minutes."
    },
    {
      id: "lego-brick-patent",
      year: 1958,
      title: "Modern Interlocking LEGO Brick Patented",
      clue: "A Danish toy workshop introduces inner coupling tubes that lock plastic bricks together firmly yet release cleanly.",
      category: "Inventions",
      icon: "gear",
      note: "Bricks molded back then still snap seamlessly onto new LEGO pieces produced today."
    },
    {
      id: "guggenheim-opens",
      year: 1959,
      title: "Frank Lloyd Wright's Guggenheim Museum Opens",
      clue: "New Yorkers queue outside a swirling white concrete spiral on Fifth Avenue to view modern art along a quarter-mile ramp.",
      category: "NYC & Urban",
      icon: "palette",
      note: "Wright passed away six months before the museum's opening, after 16 years of design revisions."
    },
    {
      id: "yuri-gagarin",
      year: 1961,
      title: "Yuri Gagarin Becomes First Human in Space",
      clue: "A Soviet cosmonaut completes a 108-minute orbit around Earth aboard Vostok 1.",
      category: "Exploration",
      icon: "rocket",
      note: "Before landing, Gagarin ejected from the capsule at 23,000 feet and parachuted into a plowed field."
    },
    {
      id: "silent-spring",
      year: 1962,
      title: "Rachel Carson Publishes 'Silent Spring'",
      clue: "A marine biologist exposes the ecological toll of indiscriminate synthetic pesticides, galvanizing modern environmentalism.",
      category: "Science & Tech",
      icon: "globe",
      note: "Her book helped spur the creation of the U.S. Environmental Protection Agency and bans on DDT."
    },
    {
      id: "march-on-washington",
      year: 1963,
      title: "March on Washington for Jobs and Freedom",
      clue: "A quarter-million demonstrators gather before the Lincoln Memorial, where Martin Luther King Jr. delivers 'I Have a Dream.'",
      category: "Politics & Rights",
      icon: "scale",
      note: "King set aside his prepared notes mid-speech when gospel singer Mahalia Jackson called out, 'Tell them about the dream, Martin!'"
    },
    {
      id: "beatles-ed-sullivan",
      year: 1964,
      title: "The Beatles Debut on 'The Ed Sullivan Show'",
      clue: "Four Liverpool musicians play live in New York before a record 73 million American television viewers.",
      category: "Arts & Culture",
      icon: "music",
      note: "Their appearance sparked full-blown Beatlemania and inspired a generation of garage bands."
    },
    {
      id: "stonewall-uprising",
      year: 1969,
      title: "Stonewall Uprising in Greenwich Village",
      clue: "Patrons resist a police raid at a Christopher Street tavern, catalyzing the modern LGBTQ+ rights movement.",
      category: "NYC & Urban",
      icon: "scale",
      note: "The first Pride marches took place in New York, Los Angeles, and Chicago one year later to mark the anniversary."
    },
    {
      id: "apollo-11",
      year: 1969,
      title: "Apollo 11 Lands Humans on the Moon",
      clue: "Neil Armstrong and Buzz Aldrin descend to the Sea of Tranquility as hundreds of millions watch live on television.",
      category: "Exploration",
      icon: "rocket",
      note: "The Lunar Module's guidance computer ran with roughly 72 kilobytes of read-only memory."
    },
    {
      id: "first-earth-day",
      year: 1970,
      title: "First Earth Day Mobilizes Millions",
      clue: "Teach-ins, cleanups, and street closures—including Manhattan's Fifth Avenue—draw 20 million Americans for environmental action.",
      category: "Politics & Rights",
      icon: "globe",
      note: "Senator Gaylord Nelson and organizer Denis Hayes turned a campus idea into a nationwide movement."
    },
    {
      id: "pong-arcade",
      year: 1972,
      title: "Atari Releases 'Pong' in Arcades",
      clue: "A minimalist black-and-white table-tennis cabinet becomes the first commercially blockbuster video game.",
      category: "Inventions",
      icon: "chip",
      note: "The prototype at a Sunnyvale tavern reportedly broke down after two days simply because the coin box overflowed with quarters."
    },
    {
      id: "hip-hop-bronx",
      year: 1973,
      title: "DJ Kool Herc Hosts Historic Bronx Block Party",
      clue: "In a Sedgwick Avenue recreation room, a Jamaican-born DJ isolates drum breaks on twin turntables, birthing hip-hop.",
      category: "NYC & Urban",
      icon: "music",
      note: "The back-to-school party charged 25 cents for girls and 50 cents for boys, launching a global cultural force."
    },
    {
      id: "sydney-opera-house",
      year: 1973,
      title: "Sydney Opera House Officially Opens",
      clue: "Sculptural sail-like precast concrete shells crown Bennelong Point on Sydney Harbour.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Danish architect Jørn Utzon solved the complex roof geometry by deriving every shell from sections of a single sphere."
    },
    {
      id: "rubiks-cube",
      year: 1974,
      title: "Erno Rubik Builds the First Magic Cube",
      clue: "A Hungarian architecture professor crafts a twisting wooden 3x3 puzzle to help students visualize 3D geometry.",
      category: "Inventions",
      icon: "gear",
      note: "It took Rubik himself over a month to solve his own prototype for the very first time."
    },
    {
      id: "star-wars-release",
      year: 1977,
      title: "'Star Wars' Opens in Movie Theaters",
      clue: "Opening in just 32 theaters, George Lucas's space opera triggers block-long lines and reshapes Hollywood.",
      category: "Arts & Culture",
      icon: "film",
      note: "Its revolutionary motion-control visual effects led to the founding of Industrial Light & Magic."
    },
    {
      id: "sony-walkman",
      year: 1979,
      title: "Sony Launches the Walkman",
      clue: "A pocket-sized stereo cassette player with lightweight headphones turns music listening into a personal mobile soundtrack.",
      category: "Inventions",
      icon: "music",
      note: "The original TPS-L2 included two headphone jacks so two people could share a tape together."
    },

    // === LATE 20TH CENTURY (1980–1999) ===
    {
      id: "smallpox-eradicated",
      year: 1980,
      title: "World Health Organization Declares Smallpox Eradicated",
      clue: "A coordinated global vaccination campaign officially eliminates one of history's deadliest human diseases.",
      category: "Science & Tech",
      icon: "medicine",
      note: "To this day, smallpox remains the only human infectious disease completely wiped out worldwide."
    },
    {
      id: "mtv-launches",
      year: 1981,
      title: "MTV Goes on the Air",
      clue: "A 24-hour cable music-video network debuts just after midnight with 'Video Killed the Radio Star.'",
      category: "Arts & Culture",
      icon: "music",
      note: "Early on, the channel had so few music videos available that Rod Stewart and Pat Benatar clips played repeatedly."
    },
    {
      id: "cd-player-debut",
      year: 1982,
      title: "First Commercial Compact Discs Hit Shelves",
      clue: "Laser-read digital audio discs debut in Japan, beginning with Billy Joel's '52nd Street.'",
      category: "Inventions",
      icon: "music",
      note: "Philips and Sony engineers standardized the 12-centimeter diameter, giving each disc 74 minutes of audio."
    },
    {
      id: "apple-macintosh",
      year: 1984,
      title: "Apple Unveils the Macintosh",
      clue: "Heralded by a dystopian Super Bowl commercial, a compact beige personal computer brings the graphical desktop and mouse to the mainstream.",
      category: "Science & Tech",
      icon: "chip",
      note: "At its launch event, the Mac literally spoke out loud to introduce itself—and teased IBM."
    },
    {
      id: "live-aid",
      year: 1985,
      title: "Live Aid Benefit Concerts Broadcast Globally",
      clue: "Twin stadium shows in London and Philadelphia link via satellite to raise famine relief funds before an estimated 1.9 billion viewers.",
      category: "Arts & Culture",
      icon: "music",
      note: "Queen's electrifying 20-minute set at Wembley is frequently voted the greatest live rock performance ever staged."
    },
    {
      id: "simpsons-premiere",
      year: 1989,
      title: "'The Simpsons' Premieres as a Half-Hour Series",
      clue: "A yellow-skinned animated family from Springfield debuts on prime-time network television with a Christmas special.",
      category: "Arts & Culture",
      icon: "film",
      note: "Spun off from short sketches on 'The Tracey Ullman Show,' it became the longest-running scripted U.S. prime-time series."
    },
    {
      id: "berlin-wall-falls",
      year: 1989,
      title: "Fall of the Berlin Wall",
      clue: "Jubilant crowds climb and hammer through the concrete barrier dividing East and West Berlin for 28 years.",
      category: "World History",
      icon: "monument",
      note: "An impromptu misstatement at an East German press conference triggered thousands to rush the border checkpoints that night."
    },
    {
      id: "hubble-launched",
      year: 1990,
      title: "Hubble Space Telescope Deployed in Orbit",
      clue: "Space Shuttle Discovery releases an observatory above Earth's blurring atmosphere to peer deep into cosmic history.",
      category: "Science & Tech",
      icon: "rocket",
      note: "After a 1993 spacewalk installed corrective optics for a microscopic mirror flaw, Hubble delivered iconic images of distant galaxies."
    },
    {
      id: "first-website",
      year: 1991,
      title: "World's First Website Goes Public",
      clue: "Tim Berners-Lee opens the World Wide Web project at CERN to external internet users with a simple hypertext guide.",
      category: "Science & Tech",
      icon: "signal",
      note: "Hosted on a NeXT computer carrying a hand-written sticker warning 'DO NOT POWER DOWN!!', the page is still preserved online."
    },
    {
      id: "mandela-president",
      year: 1994,
      title: "Nelson Mandela Elected President of South Africa",
      clue: "Millions wait in winding lines for South Africa's first multiracial democratic election, formally ending apartheid.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Mandela had been released from 27 years of imprisonment just four years earlier."
    },
    {
      id: "toy-story",
      year: 1995,
      title: "Pixar Releases 'Toy Story'",
      clue: "Woody and Buzz Lightyear star in cinema's first entirely computer-animated feature film.",
      category: "Arts & Culture",
      icon: "film",
      note: "Rendering each frame took anywhere from 45 minutes to 30 hours on Pixar's 117-computer render farm."
    },
    {
      id: "dolly-sheep",
      year: 1996,
      title: "Dolly the Sheep Born in Scotland",
      clue: "Researchers at the Roslin Institute clone the first mammal from an adult somatic cell.",
      category: "Science & Tech",
      icon: "medicine",
      note: "She was named after country singer Dolly Parton because the donor cell came from a mammary gland."
    },
    {
      id: "deep-blue-kasparov",
      year: 1997,
      title: "IBM's Deep Blue Defeats Garry Kasparov",
      clue: "A specialized chess supercomputer beats the reigning world champion in a six-game tournament match in New York.",
      category: "Science & Tech",
      icon: "chip",
      note: "Deep Blue could evaluate up to 200 million board positions per second."
    },
    {
      id: "google-founded",
      year: 1998,
      title: "Google Incorporated in a Menlo Park Garage",
      clue: "Two Stanford Ph.D. students turn their link-ranking BackRub research project into a search engine company.",
      category: "Science & Tech",
      icon: "chip",
      note: "The name playfully misspelled 'googol,' the number 1 followed by 100 zeros."
    },
    {
      id: "euro-introduced",
      year: 1999,
      title: "The Euro Launches as an Electronic Currency",
      clue: "Eleven European nations lock exchange rates to adopt a shared monetary unit for financial markets and accounting.",
      category: "World History",
      icon: "globe",
      note: "Physical euro banknotes and coins entered everyday pockets three years later."
    },

    // === 21ST CENTURY (2000–2024) ===
    {
      id: "wikipedia-launches",
      year: 2001,
      title: "Wikipedia Launches Online",
      clue: "A crowdsourced, freely editable online encyclopedia opens to volunteers and quickly overtakes traditional print sets.",
      category: "Science & Tech",
      icon: "book",
      note: "Originally conceived as a feeder project for an expert-reviewed encyclopedia called Nupedia, it surpassed 20,000 articles in its first year."
    },
    {
      id: "human-genome-completed",
      year: 2003,
      title: "Human Genome Project Declared Complete",
      clue: "An international biology consortium finishes mapping the sequence of roughly three billion human DNA base pairs.",
      category: "Science & Tech",
      icon: "medicine",
      note: "Scientists were surprised to learn humans carry only about 20,000 protein-coding genes—far fewer than the 100,000 once expected."
    },
    {
      id: "youtube-launches",
      year: 2005,
      title: "YouTube Uploads Its First Video",
      clue: "An 18-second clip titled 'Me at the zoo' inaugurates a platform that transforms online video sharing.",
      category: "Science & Tech",
      icon: "film",
      note: "Co-founder Jawed Karim filmed the debut clip in front of the elephant enclosure at the San Diego Zoo."
    },
    {
      id: "pluto-reclassified",
      year: 2006,
      title: "Pluto Reclassified as a Dwarf Planet",
      clue: "Astronomers at the International Astronomical Union formalize a definition of 'planet' that demotes our distant ninth world.",
      category: "Science & Tech",
      icon: "rocket",
      note: "The decision followed the discovery of Eris and other icy Kuiper Belt objects of comparable size."
    },
    {
      id: "first-iphone",
      year: 2007,
      title: "Apple Releases the Original iPhone",
      clue: "Steve Jobs introduces a glass multi-touch handset merging a phone, widescreen iPod, and internet communicator.",
      category: "Inventions",
      icon: "chip",
      note: "The first model shipped without an App Store, copy-and-paste, or 3G cellular data."
    },
    {
      id: "usain-bolt-beijing",
      year: 2008,
      title: "Usain Bolt Shatters Sprint Records in Beijing",
      clue: "A Jamaican sprinter glides to 100-meter Olympic gold in 9.69 seconds while celebrating meters before the finish line.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Physicists estimated he might have run close to 9.55 seconds had he not eased up to thump his chest."
    },
    {
      id: "high-line-opens",
      year: 2009,
      title: "The High Line Park Opens in Manhattan",
      clue: "A derelict elevated West Side freight rail viaduct reopens as a wildflower-lined linear park above Chelsea.",
      category: "NYC & Urban",
      icon: "skyline",
      note: "Saved from demolition by two neighborhood residents, it sparked adaptive-reuse park projects worldwide."
    },
    {
      id: "higgs-boson",
      year: 2012,
      title: "CERN Announces Discovery of the Higgs Boson",
      clue: "Experiments at the Large Hadron Collider confirm the long-sought particle responsible for giving fundamental matter mass.",
      category: "Science & Tech",
      icon: "atom",
      note: "Physicists had hunted for the particle for nearly half a century after Peter Higgs and others predicted it."
    },
    {
      id: "citibike-launches",
      year: 2013,
      title: "Citi Bike Launches Across New York City",
      clue: "Thousands of bright blue docked bicycles hit Manhattan and Brooklyn streets in America's largest bike-share system.",
      category: "NYC & Urban",
      icon: "bridge",
      note: "Despite skepticism before launch, riders logged more than 10 million trips within its first 14 months."
    },
    {
      id: "paris-climate-agreement",
      year: 2015,
      title: "Nations Adopt the Paris Climate Agreement",
      clue: "Nearly 200 countries pledge to curb greenhouse emissions and limit global warming well below 2 degrees Celsius.",
      category: "Politics & Rights",
      icon: "globe",
      note: "French diplomat Laurent Fabius struck a green leaf-shaped gavel to seal the accord."
    },
    {
      id: "ligo-gravitational-waves",
      year: 2016,
      title: "Scientists Announce First Detection of Gravitational Waves",
      clue: "Twin laser interferometers confirm tiny ripples in spacetime caused by two colliding black holes over a billion light-years away.",
      category: "Science & Tech",
      icon: "atom",
      note: "The detection verified a century-old prediction from Albert Einstein's general relativity."
    },
    {
      id: "black-hole-image",
      year: 2019,
      title: "First Direct Image of a Black Hole Unveiled",
      clue: "The Event Horizon Telescope links observatories worldwide to reveal a glowing orange ring of superheated gas in galaxy M87.",
      category: "Science & Tech",
      icon: "rocket",
      note: "Combining eight radio telescopes effectively created a virtual dish the size of planet Earth."
    },
    {
      id: "parasite-oscar",
      year: 2020,
      title: "'Parasite' Wins Best Picture at the Oscars",
      clue: "Bong Joon Ho's razor-sharp South Korean thriller becomes the first non-English-language film to claim Hollywood's top prize.",
      category: "Arts & Culture",
      icon: "film",
      note: "The movie swept four Academy Awards, including Best Director and Best Original Screenplay."
    },
    {
      id: "jwst-first-images",
      year: 2022,
      title: "James Webb Space Telescope Releases First Deep Field",
      clue: "A gold-mirrored infrared observatory a million miles from Earth reveals ancient galaxies glittering from the dawn of time.",
      category: "Science & Tech",
      icon: "rocket",
      note: "Its 18 hexagonal beryllium mirrors had to unfold autonomously like origami in deep space."
    },
    {
      id: "india-chandrayaan-3",
      year: 2023,
      title: "India's Chandrayaan-3 Lands Near the Lunar South Pole",
      clue: "ISRO's Vikram lander achieves the first soft touchdown in the Moon's rugged south polar region.",
      category: "Exploration",
      icon: "rocket",
      note: "The mission made India the fourth nation to achieve a controlled landing on the lunar surface."
    },
    {
      id: "paris-olympics-seine",
      year: 2024,
      title: "Paris Opens the Summer Olympics on the Seine",
      clue: "Athletes parade past Notre-Dame and the Louvre aboard riverboats in the first Olympic opening ceremony staged outside a stadium.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Paris joined London as the only cities to host the modern Summer Games three times."
    },

    // === ADDITIONAL HIGH-VARIETY EVENTS FOR RICH DAILY PLAY ===
    {
      id: "dead-sea-scrolls-found",
      year: 1947,
      title: "Bedouin Shepherds Find the Dead Sea Scrolls",
      clue: "Ancient parchment manuscripts sealed in clay jars emerge from caves overlooking Qumran.",
      category: "Arts & Culture",
      icon: "scroll",
      note: "The finds included the oldest known surviving manuscripts of books from the Hebrew Bible."
    },
    {
      id: "stamps-penny-black",
      year: 1840,
      title: "Britain Issues the Penny Black Stamp",
      clue: "The world's first adhesive postage stamp debuts, bearing a crisp profile of young Queen Victoria.",
      category: "Inventions",
      icon: "scroll",
      note: "Before prepaid stamps, recipients—not senders—usually had to pay the postman upon delivery."
    },
    {
      id: "bicycle-safety",
      year: 1885,
      title: "Rover Safety Bicycle Popularizes Modern Cycling",
      clue: "John Kemp Starley introduces a chain-driven bike with two equal-sized wheels, replacing perilous high-wheel penny-farthings.",
      category: "Inventions",
      icon: "gear",
      note: "Combined with pneumatic tires soon after, the safety bicycle sparked a global cycling craze and helped liberate women's dress."
    },
    {
      id: "xrays-discovered",
      year: 1895,
      title: "Wilhelm Rontgen Discovers X-Rays",
      clue: "A German physicist captures an eerie radiograph of the bones and wedding ring inside his wife's hand.",
      category: "Science & Tech",
      icon: "medicine",
      note: "He called them 'X-rays' for the mathematical unknown, and refused to patent the discovery so hospitals could adopt it freely."
    },
    {
      id: "color-tv-broadcast",
      year: 1954,
      title: "First Coast-to-Coast U.S. Color TV Broadcast",
      clue: "NBC airs the Tournament of Roses Parade in compatible color, though only a few thousand households own color sets.",
      category: "Arts & Culture",
      icon: "signal",
      note: "Color televisions remained expensive novelties until prices dropped and networks went all-color in the mid-1960s."
    },
    {
      id: "concorde-first-flight",
      year: 1969,
      title: "Concorde Makes Its Maiden Flight",
      clue: "A sleek delta-wing Anglo-French airliner takes off in Toulouse, heralding supersonic passenger travel.",
      category: "Inventions",
      icon: "rocket",
      note: "At Mach 2, Concorde could cross from London to New York in under three and a half hours."
    },
    {
      id: "voyager-launched",
      year: 1977,
      title: "NASA Launches the Voyager Twin Probes",
      clue: "Two spacecraft embark on a rare Grand Tour of the outer gas giants, each carrying a Golden Record of Earth's sights and sounds.",
      category: "Exploration",
      icon: "rocket",
      note: "Decades later, Voyager 1 became the first human-made object to enter interstellar space."
    },
    {
      id: "chunnel-opens",
      year: 1994,
      title: "Channel Tunnel Links Britain and France",
      clue: "Queen Elizabeth II and President Francois Mitterrand inaugurate a 31-mile undersea rail link beneath the English Channel.",
      category: "Arts & Architecture",
      icon: "train",
      note: "Its 23.5-mile submarine section remains the longest undersea stretch of any tunnel in the world."
    },
    {
      id: "harry-potter-debut",
      year: 1997,
      title: "'Harry Potter and the Philosopher's Stone' Published",
      clue: "Bloomsbury prints an initial run of 500 hardcover copies introducing a young wizard living under the stairs.",
      category: "Arts & Culture",
      icon: "book",
      note: "Three hundred of those first-edition hardcovers were sent straight to British public libraries."
    },
    {
      id: "burj-khalifa-opens",
      year: 2010,
      title: "Burj Khalifa Opens in Dubai",
      clue: "A tapering 828-meter supertall skyscraper shatters the world height record by more than 300 meters.",
      category: "Arts & Architecture",
      icon: "skyline",
      note: "On clear days, residents near the top can watch the sunset twice—first from the ground, then minutes later from the upper floors."
    },
    {
      id: "crispr-paper",
      year: 2012,
      title: "CRISPR-Cas9 Programmable Gene Editing Published",
      clue: "Jennifer Doudna, Emmanuelle Charpentier, and colleagues show how a bacterial defense system can precisely snip DNA.",
      category: "Science & Tech",
      icon: "medicine",
      note: "Their breakthrough earned the 2020 Nobel Prize in Chemistry and revolutionized genetics."
    },
    {
      id: "hamilton-broadway",
      year: 2015,
      title: "'Hamilton' Opens on Broadway",
      clue: "Lin-Manuel Miranda's hip-hop-infused musical about a Founding Father transfers from the Public Theater to the Richard Rodgers.",
      category: "NYC & Urban",
      icon: "music",
      note: "The production earned a record 16 Tony nominations and the Pulitzer Prize for Drama."
    },
    {
      id: "suez-canal-opens",
      year: 1869,
      title: "Suez Canal Opens in Egypt",
      clue: "A sea-level artificial waterway connects the Mediterranean and Red Seas, slashing sailing times between Europe and Asia.",
      category: "World History",
      icon: "compass",
      note: "Unlike the Panama Canal, the Suez Canal requires no locks because the two seas sit at nearly the same level."
    },
    {
      id: "kinder-first-crossword",
      year: 1913,
      title: "First Modern Crossword Puzzle Published",
      clue: "Journalist Arthur Wynne prints a diamond-shaped 'Word-Cross' puzzle in the Sunday fun section of the New York World.",
      category: "NYC & Urban",
      icon: "book",
      note: "A typesetter's error later flipped the name to 'Cross-Word,' sparking a craze that eventually reached The New York Times in 1942."
    },
    {
      id: "prohibition-begins",
      year: 1920,
      title: "U.S. Prohibition Takes Effect",
      clue: "The 18th Amendment bans the manufacture, sale, and transport of intoxicating liquors across the United States.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Instead of curbing drinking, the 'Noble Experiment' fueled speakeasies and bootlegging until its repeal in 1933."
    },
    {
      id: "penicillin-mass-production",
      year: 1944,
      title: "Mass-Produced Penicillin Treats D-Day Wounded",
      clue: "Deep-tank fermentation plants churn out hundreds of billions of antibiotic units in time for Allied landings in Europe.",
      category: "Science & Tech",
      icon: "medicine",
      note: "A humble moldy cantaloupe found in a Peoria, Illinois market provided the high-yield strain that made industrial output possible."
    },
    {
      id: "rosa-parks",
      year: 1955,
      title: "Rosa Parks Sparks the Montgomery Bus Boycott",
      clue: "A seamstress and NAACP activist refuses to surrender her bus seat in Alabama, launching a 381-day boycott.",
      category: "Politics & Rights",
      icon: "scale",
      note: "The Supreme Court ultimately ruled segregated bus seating unconstitutional, elevating a young Martin Luther King Jr. to national leadership."
    },
    {
      id: "woodstock-festival",
      year: 1969,
      title: "Woodstock Music Festival Draws 400,000",
      clue: "Three days of peace, rain, and rock music transform a Sullivan County dairy farm into a defining counterculture landmark.",
      category: "Arts & Culture",
      icon: "music",
      note: "So many fans arrived that organizers tore down the fences and declared the festival free."
    },
    {
      id: "miracle-on-ice",
      year: 1980,
      title: "U.S. Hockey Team Pulls Off the 'Miracle on Ice'",
      clue: "A squad of American college players upsets the four-time defending gold-medal Soviet team at the Lake Placid Winter Olympics.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Broadcaster Al Michaels' final-seconds call—'Do you believe in miracles? Yes!'—became sports television legend."
    },
    {
      id: "chernobyl-disaster",
      year: 1986,
      title: "Chernobyl Nuclear Disaster Occurs",
      clue: "A flawed late-night safety test triggers an explosion and reactor core fire at a power station in Soviet Ukraine.",
      category: "World History",
      icon: "atom",
      note: "Swedish radiation monitors over 600 miles away were the first outside the USSR to detect the drifting radioactive plume."
    },
    {
      id: "pokemon-debut",
      year: 1996,
      title: "'Pokemon Red and Green' Launch in Japan",
      clue: "Inspired by childhood insect collecting, Satoshi Tajiri's Game Boy RPG invites players to catch and trade 151 pocket monsters.",
      category: "Arts & Culture",
      icon: "chip",
      note: "Released late in the original Game Boy's lifespan, the franchise went on to become the highest-grossing media property in history."
    },
    {
      id: "spotify-launches",
      year: 2008,
      title: "Spotify Launches Music Streaming in Europe",
      clue: "A Swedish startup introduces near-instant, ad-supported and subscription audio streaming to counter digital piracy.",
      category: "Arts & Culture",
      icon: "music",
      note: "Its founders originally tested low-latency peer-to-peer caching so songs would play as quickly as local MP3 files."
    },
    {
      id: "minecraft-alpha",
      year: 2009,
      title: "Markus Persson Releases Early 'Minecraft' Build",
      clue: "A blocky indie sandbox game coded in Java debuts on an internet forum, letting players mine and build voxel worlds.",
      category: "Arts & Culture",
      icon: "chip",
      note: "With zero initial marketing budget, word of mouth turned it into the best-selling video game of all time."
    },
    {
      id: "curiosity-mars",
      year: 2012,
      title: "Curiosity Rover Touches Down on Mars",
      clue: "A car-sized nuclear-powered NASA rover survives 'seven minutes of terror' via rocket sky crane into Gale Crater.",
      category: "Exploration",
      icon: "rocket",
      note: "Its rock drills soon proved Mars once harbored fresh water lakes capable of supporting microbial life."
    },
    {
      id: "obergefell-ruling",
      year: 2015,
      title: "U.S. Supreme Court Legalizes Same-Sex Marriage Nationwide",
      clue: "In Obergefell v. Hodges, a 5–4 decision guarantees the fundamental right to marry across all fifty states.",
      category: "Politics & Rights",
      icon: "scale",
      note: "Lead plaintiff Jim Obergefell had sought to have his name listed as surviving spouse on his late husband's Ohio death certificate."
    },
    {
      id: "notre-dame-fire",
      year: 2019,
      title: "Fire Strikes Notre-Dame de Paris",
      clue: "Flames engulf the medieval oak roof timbers and topple the iconic spire of Paris's beloved cathedral.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Firefighters saved both bell towers and key relics; a five-year restoration reopened the cathedral in December 2024."
    },
    {
      id: "mrna-covid-vaccines",
      year: 2020,
      title: "First mRNA Vaccines Authorized for Public Use",
      clue: "Built on decades of modified-RNA research, rapid pandemic vaccines usher in a new platform for preventive medicine.",
      category: "Science & Tech",
      icon: "medicine",
      note: "Katalin Kariko and Drew Weissman received the 2023 Nobel Prize in Physiology or Medicine for the underlying mRNA breakthrough."
    },
    {
      id: "rosetta-comet-landing",
      year: 2014,
      title: "Philae Probe Lands on a Moving Comet",
      clue: "Detaching from Europe's Rosetta orbiter after a ten-year chase, a washing-machine-sized lander touches down on Comet 67P.",
      category: "Exploration",
      icon: "rocket",
      note: "After bouncing twice in the comet's whisper-weak gravity, Philae transmitted valuable surface chemistry data."
    },
    {
      id: "second-avenue-subway",
      year: 2017,
      title: "Second Avenue Subway Phase 1 Opens",
      clue: "Nearly a century after its first proposals, Q trains begin rolling into three gleaming Upper East Side stations.",
      category: "NYC & Urban",
      icon: "train",
      note: "The stations at 72nd, 86th, and 96th Streets featured permanent mosaic murals by Vik Muniz, Chuck Close, and Sarah Sze."
    },
    {
      id: "verrazzano-bridge",
      year: 1964,
      title: "Verrazzano-Narrows Bridge Opens",
      clue: "Connecting Brooklyn and Staten Island, Othmar Ammann's double-deck suspension span becomes the world's longest.",
      category: "NYC & Urban",
      icon: "bridge",
      note: "Its towers stand so far apart that engineers had to account for Earth's curvature—they are 1.6 inches farther apart at the top than at the base."
    },
    {
      id: "lincoln-center-opens",
      year: 1962,
      title: "Lincoln Center Opens with Philharmonic Hall",
      clue: "Leonard Bernstein conducts the New York Philharmonic before First Lady Jacqueline Kennedy in Manhattan's new performing arts complex.",
      category: "NYC & Urban",
      icon: "music",
      note: "The 16-acre campus consolidated the Metropolitan Opera, New York City Ballet, and Juilliard around a central plaza."
    },
    {
      id: "nyc-public-library",
      year: 1911,
      title: "New York Public Library Main Branch Opens",
      clue: "Flanked by marble lions Patience and Fortitude, a Beaux-Arts temple of free books welcomes 50,000 visitors on day one.",
      category: "NYC & Urban",
      icon: "book",
      note: "Built on the former Croton Distributing Reservoir site, its Rose Main Reading Room stretches nearly the length of a city block."
    },
    {
      id: "flatiron-building",
      year: 1902,
      title: "Flatiron Building Completed in Manhattan",
      clue: "Daniel Burnham's narrow, triangular steel-framed tower rises where Broadway slices across Fifth Avenue.",
      category: "NYC & Urban",
      icon: "skyline",
      note: "Skeptics bet 'Burnham's Folly' would topple in a strong wind, though its steel skeleton proved rock-solid."
    },
    {
      id: "coca-cola-invented",
      year: 1886,
      title: "John Pemberton Serves First Coca-Cola in Atlanta",
      clue: "A pharmacist mixes a caramel-colored syrup with carbonated water at Jacobs' Pharmacy for five cents a glass.",
      category: "Inventions",
      icon: "gear",
      note: "Pemberton's bookkeeper Frank Robinson coined the name and penned the flowing Spencerian script logo."
    },
    {
      id: "yellowstone-park",
      year: 1872,
      title: "Yellowstone Established as First National Park",
      clue: "Congress sets aside more than two million acres of geysers, canyons, and wilderness 'for the benefit and enjoyment of the people.'",
      category: "Politics & Rights",
      icon: "globe",
      note: "Thomas Moran's vivid watercolors and William Henry Jackson's photographs helped persuade lawmakers the geysers were real."
    },
    {
      id: "louvre-public-museum",
      year: 1793,
      title: "The Louvre Opens as a Public Art Museum",
      clue: "During the French Revolution, the former royal palace throws open its Grande Galerie to ordinary citizens.",
      category: "Arts & Culture",
      icon: "palette",
      note: "Its inaugural display showcased 537 paintings—most confiscated from royal collections and churches."
    },
    {
      id: "gutenberg-bible-completed",
      year: 1455,
      title: "Gutenberg's 42-Line Bible Completed",
      clue: "Roughly 180 lavishly printed folio Bibles emerge from Mainz, proving mechanical type can rival scribal calligraphy.",
      category: "Arts & Culture",
      icon: "book",
      note: "Just 49 copies survive today—and only about 21 remain completely intact."
    },
    {
      id: "pisa-tower-begun",
      year: 1173,
      title: "Builders Lay Foundations of the Leaning Tower of Pisa",
      clue: "Construction begins on a white marble cathedral bell tower over soft Tuscan clay that starts tilting within five years.",
      category: "Arts & Architecture",
      icon: "monument",
      note: "Wars paused construction for nearly a century, allowing the soil to settle enough that the tower did not collapse."
    },
    {
      id: "pompeii-rediscovered",
      year: 1748,
      title: "Systematic Excavations Begin at Pompeii",
      clue: "Workers digging an aqueduct near Naples uncover frescoed walls and intact Roman streets buried for nearly seventeen centuries.",
      category: "Exploration",
      icon: "monument",
      note: "The discoveries ignited Europe's Neoclassical obsession with Greco-Roman art, fashion, and architecture."
    },
    {
      id: "lewis-clark-expedition",
      year: 1804,
      title: "Lewis and Clark Depart St. Louis",
      clue: "The Corps of Discovery pushes up the Missouri River to map the newly purchased Louisiana Territory to the Pacific.",
      category: "Exploration",
      icon: "compass",
      note: "Guided and aided by Shoshone interpreter Sacagawea, the expedition cataloged hundreds of plants and animals unknown to eastern science."
    },
    {
      id: "mendeleev-periodic-table",
      year: 1869,
      title: "Dmitri Mendeleev Publishes the Periodic Table",
      clue: "A Russian chemist arranges known elements by atomic weight—boldly leaving blank spaces for undiscovered elements.",
      category: "Science & Tech",
      icon: "atom",
      note: "When gallium, scandium, and germanium were later found with the exact properties he predicted, his table triumphed."
    },
    {
      id: "wright-first-female-nobel",
      year: 1903,
      title: "Marie Curie Wins Her First Nobel Prize",
      clue: "Sharing the Physics prize for research on radiation, a Polish-born scientist becomes the first woman Nobel laureate.",
      category: "Science & Tech",
      icon: "atom",
      note: "Eight years later she won the Chemistry Nobel too—remaining the only person to win in two distinct sciences."
    },
    {
      id: "earhart-atlantic",
      year: 1932,
      title: "Amelia Earhart Flies Solo Across the Atlantic",
      clue: "Battling ice and a cracked exhaust manifold, a red Lockheed Vega lands in a Northern Ireland cow pasture after 15 hours aloft.",
      category: "Exploration",
      icon: "rocket",
      note: "She became the first woman—and only the second person after Lindbergh—to complete the solo crossing."
    },
    {
      id: "anne-frank-diary",
      year: 1947,
      title: "'The Diary of a Young Girl' First Published",
      clue: "Otto Frank publishes the notebooks his daughter Anne kept while hiding in an Amsterdam canal-house annex.",
      category: "Arts & Culture",
      icon: "book",
      note: "Translated into more than 70 languages, Anne's candid voice remains one of the most widely read testimonies of the Holocaust."
    },
    {
      id: "sears-tower-willis",
      year: 1973,
      title: "Chicago's Sears Tower Tops Out as World's Tallest",
      clue: "Using an innovative bundled-tube structural grid, a 110-story dark aluminum skyscraper claims the world height crown.",
      category: "Arts & Architecture",
      icon: "skyline",
      note: "Engineered by Fazlur Rahman Khan, the tower held the world's tallest title for nearly 25 years."
    },
    {
      id: "world-wide-web-mosaic",
      year: 1993,
      title: "Mosaic Web Browser Launches",
      clue: "Built at the University of Illinois, a point-and-click browser displays inline images alongside text, popularizing the web.",
      category: "Science & Tech",
      icon: "chip",
      note: "Co-creator Marc Andreessen soon moved to California to launch Netscape Navigator."
    },
    {
      id: "chatgpt-release",
      year: 2022,
      title: "OpenAI Releases ChatGPT Research Preview",
      clue: "A conversational large language model reaches 100 million monthly users within two months, sparking a global AI boom.",
      category: "Science & Tech",
      icon: "chip",
      note: "It became the fastest-growing consumer software application in internet history up to that point."
    },
    {
      id: "super-bowl-i",
      year: 1967,
      title: "First AFL-NFL World Championship Game Played",
      clue: "Green Bay defeats Kansas City in Los Angeles in the inaugural title clash later retroactively dubbed Super Bowl I.",
      category: "Sports & Culture",
      icon: "laurel",
      note: "Despite the spectacle, more than 30,000 seats in the Los Angeles Coliseum went unsold—the only Super Bowl not to sell out."
    },
    {
      id: "titanic-wreck-found",
      year: 1985,
      title: "Robert Ballard Discovers the Wreck of the Titanic",
      clue: "A deep-sea camera sled glides two miles beneath the North Atlantic and spots one of the sunken liner's massive boilers.",
      category: "Exploration",
      icon: "compass",
      note: "The expedition was secretly funded by the U.S. Navy as cover for surveying two sunken Cold War nuclear submarines."
    },
    {
      id: "apollo-8-earthrise",
      year: 1968,
      title: "Apollo 8 Captures the Iconic 'Earthrise' Photograph",
      clue: "Becoming the first humans to orbit the Moon, astronauts photograph a fragile blue Earth rising above gray lunar craters.",
      category: "Exploration",
      icon: "rocket",
      note: "Astronaut Bill Anders snapped the shot on 70mm color film after scrambling to load a color cartridge."
    },
    {
      id: "printing-newspaper-times",
      year: 1851,
      title: "The New-York Daily Times Publishes Its First Issue",
      clue: "Founded by Henry Jarvis Raymond and George Jones, a penny paper debuts promising 'All the News That's Fit to Print' decades later.",
      category: "NYC & Urban",
      icon: "book",
      note: "The first four-page issue cost one cent and carried local shipping tables, European dispatches, and city gossip."
    },
    {
      id: "moma-opens",
      year: 1929,
      title: "Museum of Modern Art Opens in Manhattan",
      clue: "Opening nine days after the Wall Street crash, a gallery in the Heckscher Building champions Cézanne, Gauguin, and Van Gogh.",
      category: "NYC & Urban",
      icon: "palette",
      note: "Founded by Abby Aldrich Rockefeller, Lillie P. Bliss, and Mary Quinn Sullivan, it was the first museum devoted entirely to modern art."
    },
    {
      id: "ellis-island-opens",
      year: 1892,
      title: "Ellis Island Immigration Station Opens",
      clue: "Teenager Annie Moore from County Cork becomes the first passenger processed at New York Harbor's federal gateway.",
      category: "NYC & Urban",
      icon: "compass",
      note: "Over the next 62 years, more than 12 million immigrants passed through its Great Hall."
    },
    {
      id: "great-blizzard-nyc",
      year: 1888,
      title: "The Great Blizzard Paralyzes the Northeast",
      clue: "Up to 50 inches of snow and 40-foot drifts bury New York City, snapping overhead telegraph wires and halting elevated trains.",
      category: "NYC & Urban",
      icon: "train",
      note: "The storm convinced New York leaders to bury power lines underground and finally build an underground subway."
    },
    {
      id: "penn-station-demolished",
      year: 1963,
      title: "Demolition of Original Penn Station Begins",
      clue: "Wrecking crews dismantle McKim, Mead & White's grand pink-granite rail terminal to build Madison Square Garden.",
      category: "NYC & Urban",
      icon: "monument",
      note: "Public outrage over the loss directly inspired New York City's 1965 Landmarks Preservation Law—saving Grand Central years later."
    }
  ];

  // Curated Themed Editions (each has 1 anchor + 8 events, strictly unique years!)
  const EDITIONS = [
    {
      id: "classic-world",
      title: "The Weekly Classic",
      subtitle: "From ancient Olympia to the space telescope",
      tag: "Signature Mix",
      anchorId: "gutenberg-press",
      eventIds: [
        "first-olympics",
        "magna-carta",
        "apollo-11",
        "statue-of-liberty",
        "origin-of-species",
        "fall-constantinople",
        "first-iphone",
        "berlin-wall-falls"
      ]
    },
    {
      id: "nyc-chronicle",
      title: "Gotham Chronicle",
      subtitle: "Four centuries of New York City milestones",
      tag: "NYC Special",
      anchorId: "brooklyn-bridge",
      eventIds: [
        "new-amsterdam-founded",
        "manhattan-commissioners-plan",
        "central-park-opens",
        "nyc-subway-opens",
        "empire-state-building",
        "hip-hop-bronx",
        "high-line-opens",
        "second-avenue-subway"
      ]
    },
    {
      id: "inventions-everyday",
      title: "How We Made the Modern World",
      subtitle: "Breakthroughs that rewired everyday life",
      tag: "Inventions",
      anchorId: "bell-telephone",
      eventIds: [
        "cai-lun-paper",
        "watt-steam-engine",
        "morse-telegraph",
        "wright-brothers",
        "bell-labs-transistor",
        "lego-brick-patent",
        "sony-walkman",
        "first-website"
      ]
    },
    {
      id: "science-cosmos",
      title: "Cosmos & Discovery",
      subtitle: "Telescopes, genomes, and leaps into the unknown",
      tag: "Science",
      anchorId: "einstein-relativity",
      eventIds: [
        "copernicus-heliocentrism",
        "galileo-telescope",
        "newton-principia",
        "jenner-vaccine",
        "fleming-penicillin",
        "dna-double-helix",
        "hubble-launched",
        "jwst-first-images"
      ]
    },
    {
      id: "arts-pop-culture",
      title: "Stage, Screen & Sound",
      subtitle: "Books, films, records, and cultural lightning bolts",
      tag: "Culture",
      anchorId: "wizard-of-oz",
      eventIds: [
        "tale-of-genji",
        "globe-theatre",
        "frankenstein-published",
        "impressionist-exhibition",
        "beatles-ed-sullivan",
        "star-wars-release",
        "toy-story",
        "parasite-oscar"
      ]
    },
    {
      id: "twentieth-century",
      title: "Twentieth Century Sprint",
      subtitle: "Tighter intervals across one turbulent century",
      tag: "Harder",
      anchorId: "united-nations-founded",
      eventIds: [
        "titanic-sinks",
        "wall-street-crash",
        "sputnik-launch",
        "march-on-washington",
        "pong-arcade",
        "apple-macintosh",
        "mandela-president",
        "google-founded"
      ]
    },
    {
      id: "empires-revolutions",
      title: "Crowns & Constitutions",
      subtitle: "Turning points in power, law, and human rights",
      tag: "History",
      anchorId: "us-declaration",
      eventIds: [
        "roman-republic",
        "charlemagne-crowned",
        "battle-hastings",
        "storming-bastille",
        "seneca-falls",
        "nz-womens-suffrage",
        "nineteenth-amendment",
        "paris-climate-agreement"
      ]
    },
    {
      id: "explorers-sky",
      title: "Maps, Oceans & Orbit",
      subtitle: "Journeys that redrew the boundaries of the known",
      tag: "Exploration",
      anchorId: "transcontinental-railroad",
      eventIds: [
        "leif-erikson",
        "marco-polo",
        "zheng-he",
        "magellan-circumnavigation",
        "montgolfier-balloon",
        "amundsen-south-pole",
        "yuri-gagarin",
        "india-chandrayaan-3"
      ]
    },
    {
      id: "nyc-deep-cut",
      title: "New York Deep Cuts",
      subtitle: "Blizzards, stations, art, and bike lanes",
      tag: "NYC Vol. II",
      anchorId: "nyc-public-library",
      eventIds: [
        "erie-canal",
        "printing-newspaper-times",
        "great-blizzard-nyc",
        "ellis-island-opens",
        "grand-central-opens",
        "moma-opens",
        "penn-station-demolished",
        "citibike-launches"
      ]
    },
    {
      id: "digital-age",
      title: "The Digital Century",
      subtitle: "Tricky close-range tech & pop milestones",
      tag: "Expert",
      anchorId: "wikipedia-launches",
      eventIds: [
        "cd-player-debut",
        "world-wide-web-mosaic",
        "deep-blue-kasparov",
        "youtube-launches",
        "pluto-reclassified",
        "minecraft-alpha",
        "higgs-boson",
        "chatgpt-release"
      ]
    }
  ];

  global.FlashbackData = {
    EVENTS,
    EDITIONS,
    EVENTS_BY_ID: Object.fromEntries(EVENTS.map((ev) => [ev.id, ev]))
  };
})(window);
