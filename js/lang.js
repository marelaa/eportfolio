/* FR / EN switch. English is the default language of index.html. */
(function () {
  // Long paragraphs: [start of the English text, French HTML]
  const P = [
    ["Electronics Engineering student at", "Élève ingénieure en électronique à l'<strong>ENSEEIHT</strong>, passionnée par les <strong>systèmes embarqués</strong> et la <strong>programmation</strong>. Je conçois des solutions concrètes qui associent matériel et logiciel."],
    ["I'm an Electronics Engineering student", "Je suis élève ingénieure en <strong class='metallic-blue-text'>électronique</strong> à l'ENSEEIHT (Toulouse, France), en double diplôme avec l'ENSAM Rabat. Je m'intéresse aux systèmes intégrés, au traitement du signal et à la conception sur FPGA. Je recherche un stage de trois mois à partir de juin pour concevoir du matériel et du logiciel qui résolvent des problèmes concrets."],
    ["Design of the audio chain", "Conception de la <strong>chaîne audio d'une liaison optique à modulation analogique</strong>. Le signal audio traverse un filtre d'entrée puis pilote un VCO, dont la sortie commande une LED infrarouge via un driver MOSFET. Le récepteur (amplification, PLL et filtre audio) restitue le signal d'origine. Caractéristiques : fréquence centrale de <strong>260 kHz</strong>, bande passante de <strong>16,9 kHz</strong> et alimentation <strong>5 V</strong>."],
    ["Developed and optimi", "Développement et optimisation d'un modulateur FSK en <strong>C</strong> (échantillonnage à 192 kHz), vérifié par rapport à une <strong>référence MATLAB</strong>. J'ai comparé une version standard à une version optimisée (déroulage de boucle, valeurs précalculées) et mesuré le temps d'exécution avec le timer matériel du DSP."],
    ["4WD robot with", "<strong>Robot 4 roues motrices avec suivi de ligne et commande Bluetooth</strong>. Trois capteurs IR permettent de suivre la ligne, et une pince actionnée par un servomoteur saisit et transporte un cube. Les moteurs sont pilotés par un driver L298N."],
    ["A digital system that", "Système numérique qui mesure la <strong>fréquence des franges</strong> du signal d'un capteur optique sur un <strong>FPGA Artix 7</strong>. Le signal est échantillonné à 1 MHz par un CAN 12 bits, puis traité (filtrage passe-haut, dérivation et détection de seuil) pour repérer les fronts raides. La fréquence est affichée sur 4 chiffres."],
    ["FIR filtering in", "Filtrage FIR en <strong>C</strong> et en <strong>assembleur C6000</strong> avec <strong>pipeline logiciel</strong> (SPLOOP). Nous avons construit un tableau d'ordonnancement sur Excel pour trouver l'intervalle d'initiation (II) optimal, puis mesuré les cycles d'exécution et comparé les sorties au signal de référence."],
    ["A neural network trained", "Réseau de neurones entraîné sur le jeu de données Kaggle <strong>LANL Earthquake Prediction</strong> pour prédire le <strong>temps restant avant un séisme en laboratoire</strong> à partir de signaux acoustiques. Nettoyage des données, standardisation, entraînement et évaluation (MSE, MAE)."],
    ["This project developed", "Projet réalisé pendant une <strong>formation au scripting Bash sur la plateforme The Construct</strong> : des paramètres <strong>ROS 2</strong> et cinq mesures laser permettent au robot de contourner les obstacles."],
    ["Design and simulation of", "Conception et <strong>simulation</strong> d'un <strong>filtre passe-bas de Butterworth d'ordre 6</strong> qui élimine les hautes fréquences indésirables avant la <strong>conversion analogique-numérique</strong>. Caractéristiques : <strong>coupure à 100 kHz</strong>, environ <strong>84 dB d'atténuation</strong> à 500 kHz, <strong>trois étages en cascade</strong> et une coupure réglable par la <strong>fréquence d'horloge</strong> (10 MHz)."],
    ["Applied deep learning", "Application de l'apprentissage profond au <strong>diagnostic de défauts de roulements de moteurs</strong> à partir de signaux vibratoires."],
    ["Automated workflow tracking", "Automatisation du suivi des tâches de <strong>4 robots mobiles autonomes (AMR)</strong>."],
    ["Download my CV to", "Téléchargez mon CV pour découvrir ma <strong>formation</strong>, mon <strong>expérience</strong> et mes <strong>compétences techniques</strong>. Il est à jour avec mes derniers projets."],
    ["On mobile devices", "Sur mobile, l'aperçu du CV est limité. Ouvrez-le en plein écran ou téléchargez le PDF."],
    ["I am currently on", "Je suis actuellement en mobilité internationale dans le cadre d'un <strong>double diplôme</strong> entre l'<strong>ENSAM Rabat</strong> et l'<strong>ENSEEIHT</strong>. Étudier dans deux écoles et deux pays me fait découvrir différentes méthodes d'enseignement et cultures d'ingénierie."],
    ["Regular volunteer in", "Bénévole régulière pour des <strong>distributions alimentaires</strong>. Chaque séance est un travail d'équipe qui demande une bonne coordination."],
    ["Member of the", "Membre de l'<strong>Association des Marocains aux Grandes Écoles (AMGE)</strong>, je participe à des conférences et à l'organisation d'événements."],
    ["In charge of", "Responsable de la <strong>communication</strong> du forum de l'école, des premières annonces jusqu'au jour J."],
    ["Taught high-school", "<strong>Cours donnés à des lycéens</strong> dans le cadre des actions éducatives du comité."],
    ["Took part in the", "Participation à l'<strong>organisation de l'Olympiade de l'école</strong>, de la préparation au déroulement."],
    ["During the COVID-19", "Pendant la période du Covid-19, j'ai pris goût à la lecture et lu <strong>environ 50 livres</strong>. La lecture m'a ouvert à <strong>d'autres cultures, à de nouvelles idées et à d'autres points de vue</strong>."],
    ["I play badminton", "Je pratique le badminton, qui a développé ma concentration et mes réflexes. J'y ai appris à décider vite et à garder mon calme sous pression."],
    ["I'm always interested", "Je suis toujours ouverte à de <strong>nouvelles opportunités</strong> et à des <strong>projets stimulants</strong>. Une question ou un simple bonjour : n'hésitez pas à m'écrire !"],
    ["Send me a message", "Utilisez le formulaire ci-dessous ou l'un des moyens de contact."]
  ];

  // Short texts: English : French
  const T = {
    "Welcome":"Accueil","Engineering":"Ingénierie","Career":"Parcours","Mobility":"Mobilité","Engagement":"Engagement","Activities":"Activités","contact":"Contact",
    "Hello, I'm":"Bonjour, je suis","Electronics Student":"Étudiante en électronique","Embedded Systems Enthusiast":"Passionnée de systèmes embarqués",
    "View My Work":"Voir mes projets","Get In Touch":"Me contacter",
    "Projects and skills from my engineering studies":"Projets et compétences issus de ma formation d'ingénieure",
    "Projects":"Projets","Filter by Category:":"Filtrer par catégorie :","All Projects":"Tous les projets","Hardware":"Matériel","Software":"Logiciel",
    "Loudspeaker: Full Audio Chain":"Haut-parleur : chaîne audio complète",
    "FSK Modulation on DSP TMS320C6713":"Modulation FSK sur DSP TMS320C6713",
    "4WD Line Follower & Gripper Robot":"Robot 4WD suiveur de ligne à pince",
    "FPGA Front-End Acquisition System":"Système d'acquisition front-end sur FPGA",
    "FIR Filter on DSP TMS320C6678":"Filtre FIR sur DSP TMS320C6678",
    "Laboratory Earthquake Time Prediction":"Prédiction de séismes en laboratoire",
    "Robot Obstacle Avoidance":"Robot à évitement d'obstacles",
    "Switched Capacitor Anti-Aliasing Filter":"Filtre anti-repliement à capacités commutées",
    "Signal Processing":"Traitement du signal","Loop unrolling":"Déroulage de boucle","Filters":"Filtres","IR Sensors":"Capteurs IR","Servo Motor":"Servomoteur",
    "Digital Electronics":"Électronique numérique","Assembly":"Assembleur","Software Pipelining":"Pipeline logiciel","Loop Scheduling":"Ordonnancement de boucle",
    "Memory Management":"Gestion mémoire","Robotics":"Robotique","Analog Electronics":"Électronique analogique","Switched Capacitors":"Capacités commutées","Filter Design":"Conception de filtres",
    "Skills & Technologies":"Compétences et technologies","Programming Languages":"Langages de programmation",
    "Electronics & Embedded Systems":"Électronique et systèmes embarqués","Data Processing":"Traitement des données","Softwares":"Logiciels","Soft Skills":"Savoir-être",
    "Microcontrollers":"Microcontrôleurs","Sensors & IoT":"Capteurs et IoT","Circuit Design":"Conception de circuits",
    "Teamwork":"Travail d'équipe","Project Management":"Gestion de projet","Curiosity":"Curiosité","Problem Solving":"Résolution de problèmes","Adaptability":"Adaptabilité",
    "Experience":"Expérience",
    "R&D Intern – AI Predictive Maintenance":"Stagiaire R&D – Maintenance prédictive par IA",
    "Nov 2025 – May 2026":"Nov. 2025 – mai 2026","ENSAM Rabat Laboratory":"Laboratoire de l'ENSAM Rabat","Rabat, Morocco":"Rabat, Maroc",
    "CWT time-frequency analysis of vibration signals across 7 classes: normal, 3 fault types and their combinations":"Analyse temps-fréquence (CWT) de signaux vibratoires sur 7 classes : état normal, 3 types de défauts et leurs combinaisons",
    "Optimized and compared pretrained models (ResNet, MobileNetV2…) on accuracy vs. training time":"Optimisation et comparaison de modèles préentraînés (ResNet, MobileNetV2…) : précision et temps d'entraînement",
    "Built a hybrid model reaching 99% accuracy at constant load and 97% under varying loads (0W, 200W, 400W)":"Modèle hybride atteignant 99 % de précision à charge constante et 97 % à charge variable (0, 200, 400 W)",
    "Deep Learning":"Apprentissage profond",
    "Optimization & Automation Intern":"Stagiaire optimisation et automatisation","Jun 2025 – Aug 2025":"Juin 2025 – août 2025","Tangier, Morocco":"Tanger, Maroc",
    "Automated data processing and tasks with Excel-VBA for AMR workflow tracking":"Automatisation du traitement des données avec Excel-VBA pour le suivi des AMR",
    "Visualized and analyzed results with Python and Power BI":"Visualisation et analyse des résultats avec Python et Power BI",
    "Optimized the workflow: doubled the number of missions over the same period":"Optimisation du flux : nombre de missions doublé sur la même durée",
    "Download CV":"Télécharger le CV","Full View":"Plein écran","Loading CV...":"Chargement du CV...","CV Preview":"Aperçu du CV","View Full CV":"Voir le CV",
    "Downloaded!":"Téléchargé !","Opening CV...":"Ouverture du CV...","Message Sent!":"Message envoyé !",
    "Language skills and international experience.":"Compétences linguistiques et expérience internationale.",
    "Languages":"Langues","English":"Anglais","French":"Français","Fluent":"Courant","Current Mobility":"Mobilité actuelle",
    "Strengthened soft skills: adaptability and communication in multicultural environments":"Savoir-être renforcé : adaptabilité et communication en milieu multiculturel",
    "Discovery of other cultures and ways of collaborating across them":"Découverte d'autres cultures et de nouvelles façons de collaborer",
    "High-level technical experience in electronics, embedded systems and AI":"Expérience technique de haut niveau en électronique, systèmes embarqués et IA",
    "Intercultural":"Interculturel","Double degree":"Double diplôme",
    "Volunteering, leadership and community involvement.":"Bénévolat, responsabilités et vie associative.",
    "🥖 Volunteer – COP1":"🥖 Bénévole – COP1","Since October · Ongoing":"Depuis octobre · En cours",
    "Working in a group and communicating clearly to keep the distribution running smoothly":"Travailler en groupe et communiquer clairement pour une distribution fluide",
    "Organising and managing the distribution process with the rest of the team":"Organiser et gérer la distribution avec l'équipe",
    "Direct contact with people in need, developing empathy and a sense of service":"Contact direct avec les bénéficiaires, développant l'empathie et le sens du service",
    "Solidarity":"Solidarité",
    "🚌 Volunteer – AMGE Caravane":"🚌 Bénévole – AMGE Caravane","Ongoing":"En cours",
    "Attending conferences to learn from professionals and share experiences":"Assister à des conférences pour apprendre des professionnels et partager",
    "Helping organise events alongside other students from Grandes Écoles":"Aider à organiser des événements avec d'autres élèves de grandes écoles",
    "Building a network of students and professionals":"Développer un réseau d'étudiants et de professionnels",
    "Event organisation":"Organisation d'événements","Networking":"Réseautage","Conferences":"Conférences",
    "📣 Communication Manager – Forum Committee, ENSAM Rabat":"📣 Responsable communication – Comité Forum, ENSAM Rabat","February – August":"Février – août",
    "Time management: balancing deadlines, studies and a long preparation period":"Gestion du temps : concilier échéances, études et longue préparation",
    "Convincing and engaging people, including HR professionals, to attend the forum":"Convaincre et mobiliser, notamment des professionnels RH, pour venir au forum",
    "Using organisation tools to plan tasks and coordinate the team":"Utiliser des outils d'organisation pour planifier et coordonner l'équipe",
    "Time management":"Gestion du temps","Organisation tools":"Outils d'organisation",
    "📚 Volunteer – Social & Cultural Committee, ENSAM Rabat":"📚 Bénévole – Comité social et culturel, ENSAM Rabat","March – June 2024/2025":"Mars – juin 2024/2025",
    "Learned to express my ideas simply, so that everyone can understand":"Apprendre à exprimer mes idées simplement, pour être comprise de tous",
    "Supported and encouraged younger students in their learning":"Accompagner et encourager des élèves plus jeunes",
    "Developed patience, pedagogy and confidence when speaking":"Développer patience, pédagogie et aisance à l'oral",
    "Teaching":"Enseignement","Pedagogy":"Pédagogie","Mentoring":"Mentorat","Social impact":"Impact social",
    "🏅 Volunteer – Olympiade ENSAM Rabat":"🏅 Bénévole – Olympiade ENSAM Rabat",
    "Contributing to the planning and day-to-day running of a large student event":"Contribuer à la planification et au déroulement d'un grand événement étudiant",
    "Working with many teams to deliver the event together":"Travailler avec de nombreuses équipes pour réussir l'événement",
    "Passions outside of engineering.":"Mes passions en dehors de l'ingénierie.",
    "Reading":"Lecture",
    "Discovering other cultures through stories and authors from different backgrounds":"Découvrir d'autres cultures à travers des récits et des auteurs variés",
    "Exploring new ideas and learning to see a subject from several points of view":"Explorer des idées et voir un sujet sous plusieurs angles",
    "Open-mindedness":"Ouverture d'esprit","Focus":"Concentration","Quick decision-making":"Prise de décision rapide",
    "Let's Work Together":"Travaillons ensemble","Send Message":"Envoyer le message",
    "Name":"Nom","Email":"E-mail","Subject":"Objet",
    "© 2026 Ghazaoui Marwa. All rights reserved.":"© 2026 Ghazaoui Marwa. Tous droits réservés."
  };

  const clean = s => s.replace(/\s+/g, " ").trim();
  const reverse = {};
  Object.keys(T).forEach(k => { reverse[T[k]] = k; });

  let lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}

  function swapText(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest("script, style, #lang-btn")) return;
    const key = clean(node.nodeValue);
    const map = lang === "fr" ? T : reverse;
    if (key && Object.prototype.hasOwnProperty.call(map, key) && map[key] !== key) {
      const before = /^\s/.test(node.nodeValue) ? " " : "";
      const after = /\s$/.test(node.nodeValue) ? " " : "";
      node.nodeValue = before + map[key] + after;
    }
  }

  function walk(root) {
    if (root.nodeType === 3) return swapText(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(swapText);
  }

  function start() {
    // Remember each long paragraph and its French version
    const paragraphs = [];
    document.querySelectorAll("main p").forEach(el => {
      const text = clean(el.textContent);
      const match = P.find(p => text.startsWith(p[0]));
      if (match) paragraphs.push({ el: el, en: el.innerHTML, fr: match[1] });
    });

    const button = document.createElement("button");
    button.id = "lang-btn";
    button.type = "button";
    button.style.cssText = "position:fixed;top:80px;right:20px;z-index:9999;padding:10px 18px;border-radius:999px;border:1px solid #38bdf8;background:rgba(0,0,0,.75);color:#38bdf8;font-weight:600;cursor:pointer;";
    document.body.appendChild(button);

    function apply() {
      paragraphs.forEach(p => { p.el.innerHTML = lang === "fr" ? p.fr : p.en; });
      walk(document.body);
      document.documentElement.lang = lang;
      button.textContent = lang === "fr" ? "English" : "Français";
    }

    button.addEventListener("click", function () {
      lang = lang === "fr" ? "en" : "fr";
      try { localStorage.setItem("lang", lang); } catch (e) {}
      apply();
    });

    apply();

    // Translate messages added later (Message Sent!, Downloaded!...)
    new MutationObserver(changes => {
      if (lang !== "fr") return;
      changes.forEach(c => c.addedNodes.forEach(walk));
    }).observe(document.querySelector("main"), { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
