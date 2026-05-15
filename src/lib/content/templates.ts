// ─────────────────────────────────────────────────────────────────────────────
// DSP – Éphéméride Quotidienne · templates.ts
// 150+ templates de contenu par phase narrative
// Adapté aux étudiants en droit, jeunes juristes et avocats
// ─────────────────────────────────────────────────────────────────────────────

import type { PhaseId } from '../core/types';

export interface PhaseTemplates {
  dynamiques: string[];
  attentions: string[];
  vigilances: string[];
  orientations: string[];
  relationnels: string[];
  phrases: string[];
}

// ─── Phase 1 · Fondation ─────────────────────────────────────────────────────

const PHASE_1: PhaseTemplates = {
  dynamiques: [
    'Journée d\'ancrage. L\'énergie invite à poser les bases plutôt qu\'à s\'élancer. Ce qui est fondé avec soin aujourd\'hui résistera aux tensions de demain.',
    'Clarté intérieure. La pensée est nette, les intentions se précisent. Moment propice pour définir ce qui compte vraiment.',
    'Solidité tranquille. Ni agitation ni passivité : une présence posée qui permet d\'avancer avec assurance.',
    'Réveil progressif. Les ressources se mobilisent lentement mais sûrement. Respecter ce rythme, ne pas forcer l\'élan.',
    'Concentration naturelle. L\'esprit se focalise sans effort sur l\'essentiel. Laisser cette qualité d\'attention guider les choix.',
    'Terrain fertile. Ce qui est semé aujourd\'hui trouve un sol favorable. Choisir avec soin ce que l\'on initie.',
    'Sérénité active. La calme de ce jour n\'est pas inertie — c\'est la qualité de présence qui permet l\'action juste.',
    'Orientation fondamentale. Journée propice aux décisions de fond, celles qui structureront les semaines à venir.',
  ],
  attentions: [
    'Identifier vos deux ou trois priorités absolues pour la semaine et refuser toute dilution de l\'attention.',
    'Organiser votre espace de travail : un environnement structuré reflète et soutient une pensée structurée.',
    'Relire les textes fondamentaux de votre discipline — la maîtrise des bases différencie le juriste du lecteur.',
    'Noter par écrit vos objectifs du jour avant de commencer : l\'intention formulée précède l\'action efficace.',
    'Identifier un point flou dans votre compréhension et le clarifier entièrement plutôt que de le contourner.',
    'Vérifier que votre agenda reflète vos vraies priorités et non les urgences imposées par les autres.',
    'Prendre le temps de bien comprendre une notion avant de passer à la suivante — la profondeur prime la vitesse.',
    'Distinguer ce qui est urgent de ce qui est important : travailler sur l\'important avant qu\'il devienne urgent.',
    'Relire vos notes de cours ou de dossier avec un crayon à la main — l\'annotation active la compréhension.',
    'Vérifier la cohérence entre vos engagements et vos actions : la crédibilité se construit dans les détails.',
    'Planifier une plage de travail en profondeur, sans interruption, sur le dossier ou le sujet le plus exigeant.',
  ],
  vigilances: [
    'Éviter la dispersion : vouloir tout commencer à la fois est la façon la plus sûre de ne rien achever.',
    'Ne pas confondre activité et productivité. Être occupé ne signifie pas avancer vers l\'essentiel.',
    'Résister à la tentation de reporter les tâches difficiles — elles ne disparaissent pas, elles s\'alourdissent.',
    'Surveiller la tendance au perfectionnisme paralysant : la progression vaut mieux que l\'immobilité parfaite.',
    'Ne pas sous-estimer l\'importance des fondamentaux : les raccourcis fragilisent les constructions.',
  ],
  orientations: [
    'Consacrer la première heure de la journée à votre tâche la plus importante, avant toute sollicitation extérieure.',
    'Rédiger une liste courte (3 éléments max) de ce que cette journée doit absolument produire.',
    'Choisir un concept juridique et en maîtriser toutes les nuances — définition, conditions, effets, exceptions.',
    'Établir un plan de travail pour les prochains jours et l\'afficher visiblement.',
    'Prendre dix minutes en fin de journée pour évaluer ce qui a avancé et ce qui nécessite plus d\'attention demain.',
    'Identifier une lacune dans votre préparation et concevoir un plan précis pour la combler.',
    'Relire un arrêt fondateur de votre domaine et en extraire les principes qui structurent encore la matière.',
  ],
  relationnels: [
    'Écouter activement avant de répondre : la qualité de votre écoute détermine la qualité de votre influence.',
    'Exprimer vos attentes avec clarté et bienveillance — l\'implicite génère les malentendus.',
    'Observer comment les juristes expérimentés que vous admirez gèrent les échanges difficiles.',
    'Prendre du recul avant de réagir à une critique : comprendre avant de défendre.',
    'Choisir vos mots avec soin — en droit comme en relation, la précision du langage est un signe de respect.',
    'Remercier sincèrement quelqu\'un qui vous a aidé récemment : la gratitude entretient les réseaux de confiance.',
  ],
  phrases: [
    '"La connaissance du droit sans la sagesse de son application n\'est qu\'un instrument dangereux." — Montesquieu',
    '"Il faut toujours viser la lune, car même en cas d\'échec, on atterrit dans les étoiles." — Oscar Wilde',
    '"La justice est la première vertu des institutions sociales, comme la vérité est celle des systèmes de pensée." — John Rawls',
    '"Ce n\'est pas parce que les choses sont difficiles que nous n\'osons pas ; c\'est parce que nous n\'osons pas qu\'elles sont difficiles." — Sénèque',
    '"La patience est la compagne de la sagesse." — Saint Augustin',
    '"Toute grande carrière commence par la décision de se distinguer non pas de la masse, mais de soi-même." — Anonyme',
    '"Le droit est la puissance mise au service de la justice." — Victor Hugo',
    '"L\'excellence n\'est pas une performance, c\'est une habitude." — Aristote',
  ],
};

// ─── Phase 2 · Expansion ─────────────────────────────────────────────────────

const PHASE_2: PhaseTemplates = {
  dynamiques: [
    'Élan intellectuel. La curiosité est au sommet de sa puissance — chaque concept explore ouvre de nouvelles perspectives. Profiter de cette capacité d\'absorption.',
    'Connexions fertiles. La pensée fait des liens inattendus entre des domaines distincts. C\'est la signature du juriste complet qui se forme.',
    'Expansion maîtrisée. L\'énergie est forte, l\'appétit d\'apprentissage intact. Canaliser cet élan vers ce qui compte vraiment.',
    'Momentum favorable. Les efforts portent leurs fruits avec une efficacité remarquable. Capitaliser sur cette dynamique.',
    'Ouverture structurée. Ce jour invite à explorer sans perdre le fil — curiosité avec méthode.',
    'Vivacité d\'esprit. La réflexion est rapide, les intuitions pertinentes. Prendre le temps de formaliser ce qui émerge.',
    'Générosité intellectuelle. Partager ses connaissances consolide les siennes — l\'enseignement est une forme d\'apprentissage.',
    'Confiance croissante. La compétence accumulée se traduit en assurance tranquille. La légitimité se construit.',
  ],
  attentions: [
    'Approfondir une matière connexe à votre spécialité — l\'interdisciplinarité est un atout décisif en pratique.',
    'Lire un arrêt de la semaine et en décortiquer la logique argumentative point par point.',
    'Explorer la dimension européenne ou internationale d\'une question qui vous semblait purement nationale.',
    'Discuter d\'un point de droit avec un pair — la confrontation des analyses affûte le raisonnement.',
    'Identifier un auteur de référence dans votre domaine et lire un article fondamental de sa bibliographie.',
    'Rédiger un commentaire d\'arrêt, même court — l\'écriture révèle les lacunes que la lecture dissimule.',
    'Chercher la source d\'une règle juridique plutôt que d\'en retenir seulement le contenu.',
    'Cartographier un domaine entier : notions clés, sources, exceptions, évolutions récentes.',
    'Préparer une question précise à soumettre à votre tuteur, maître de stage ou enseignant.',
    'Analyser un cas pratique en autonomie complète avant de consulter une solution ou un corrigé.',
    'Explorer les travaux préparatoires d\'une loi récente pour comprendre l\'intention du législateur.',
  ],
  vigilances: [
    'Éviter la boulimie intellectuelle : accumuler sans structurer crée l\'illusion de savoir sans la substance.',
    'Ne pas confondre la rapidité de compréhension avec la profondeur de maîtrise.',
    'Résister à l\'envie de passer à un nouveau sujet avant d\'avoir solide les fondamentaux du précédent.',
    'Surveiller la tendance à briller dans les discussions sans avoir vérifié ses propres certitudes.',
    'Ne pas négliger les révisions des matières déjà vues — la connaissance non entretenue s\'efface.',
  ],
  orientations: [
    'Rédiger un plan détaillé sur un sujet complexe et le soumettre à un regard extérieur pour critique constructive.',
    'Créer une fiche de synthèse sur un thème traité cette semaine — la synthèse est la marque de la maîtrise.',
    'Établir des connexions entre deux matières distinctes et rédiger un paragraphe sur leurs points de contact.',
    'Consacrer une heure à la lecture d\'une revue juridique spécialisée hors de votre spécialité habituelle.',
    'Identifier une controverse doctrinale et former votre propre position argumentée.',
    'Pratiquer l\'exposé oral d\'une question complexe en moins de cinq minutes — l\'éloquence est un outil professionnel.',
  ],
  relationnels: [
    'Partager une découverte intellectuelle avec un collègue ou un pair — la générosité crée des alliances durables.',
    'Poser une question ouverte plutôt qu\'une question fermée dans vos échanges — l\'exploration nourrit la relation.',
    'Observer comment un professionnel expérimenté présente un raisonnement complexe de façon accessible.',
    'Valoriser le travail d\'un pair en lui faisant un retour précis et constructif sur sa production.',
    'Chercher à comprendre le point de vue de votre interlocuteur avant de développer le vôtre.',
    'Cultiver la relation avec un mentor, fût-elle brève — un conseil juste au bon moment vaut des mois de travail.',
  ],
  phrases: [
    '"Le savoir est la seule richesse que l\'on ne peut vous voler." — Aristote',
    '"Ce que l\'on conçoit bien s\'énonce clairement, et les mots pour le dire arrivent aisément." — Nicolas Boileau',
    '"La grandeur d\'un homme réside dans sa décision de dépasser les circonstances." — Nelson Mandela',
    '"On ne voit bien qu\'avec le cœur, l\'essentiel est invisible pour les yeux." — Antoine de Saint-Exupéry',
    '"Il ne suffit pas de savoir, il faut aussi appliquer ; il ne suffit pas de vouloir, il faut aussi agir." — Goethe',
    '"L\'avocat doit être la conscience du droit là où le droit risque de perdre conscience de lui-même." — René Capitant',
    '"La curiosité est la mère de toutes les vertus intellectuelles." — Simone Weil',
    '"Celui qui apprend mais ne pense pas est perdu. Celui qui pense mais n\'apprend pas est en danger." — Confucius',
  ],
};

// ─── Phase 3 · Épreuve ───────────────────────────────────────────────────────

const PHASE_3: PhaseTemplates = {
  dynamiques: [
    'Résistance productive. La difficulté du moment n\'est pas un obstacle — c\'est la matière première de la compétence. Ce qui résiste forge.',
    'Densité exigeante. La charge est réelle, la pression perceptible. Ce n\'est pas le signe d\'un problème, mais d\'un processus de formation accéléré.',
    'Profondeur requise. La surface ne suffit plus — les enjeux invitent à plonger dans la complexité avec courage.',
    'Moment de vérité. Ce que l\'on fait aujourd\'hui, sous pression, révèle ce que l\'on est vraiment. Et ce qu\'il reste à bâtir.',
    'Rigueur maximale. Journée propice à l\'analyse la plus précise, au raisonnement le plus exigeant.',
    'Clarté dans la complexité. Même les situations les plus denses ont une structure — trouver le fil conducteur.',
    'Endurance intellectuelle. La fatigue est réelle mais temporaire. La compétence acquise dans l\'effort est permanente.',
    'Solidité testée. Ce qui est solide résiste à l\'épreuve. Ce qui ne résiste pas avait besoin d\'être retravaillé.',
  ],
  attentions: [
    'Décomposer le problème le plus difficile en étapes fractionnées — la complexité n\'est jamais que plusieurs niveaux de simplicité empilés.',
    'Identifier précisément où se situe le blocage : est-ce une question de méthode, de connaissance, ou de confiance ?',
    'Prendre une courte pause quand le cerveau sature — dix minutes de marche valent une heure de piétinement mental.',
    'Vérifier la solidité de votre raisonnement en l\'exposant à voix haute, seul ou devant quelqu\'un.',
    'Distinguer les problèmes solubles maintenant de ceux qui demandent du temps — agir sur les premiers, accepter les seconds.',
    'Revisiter la méthodologie de base avant de chercher une solution complexe — l\'erreur est souvent en amont.',
    'Ne pas laisser une difficulté devenir une source de doute sur vos capacités globales : un obstacle est local.',
    'Documenter le problème par écrit — l\'écriture clarifie la pensée et révèle parfois la solution.',
    'Chercher dans la jurisprudence ou la doctrine un cas analogue à ce qui vous résiste — vous n\'êtes jamais le premier.',
    'Consulter sans honte : demander de l\'aide face à une difficulté est un signe d\'intelligence, non de faiblesse.',
  ],
  vigilances: [
    'Éviter le découragement face à la longueur du chemin — regarder le chemin parcouru plutôt que la distance restante.',
    'Ne pas laisser le perfectionnisme bloquer la production — une réponse imparfaite soumise vaut mieux qu\'une réponse parfaite inachevée.',
    'Résister à la tentation de tout abandonner au pic de la difficulté — c\'est précisément là que tout se joue.',
    'Ne pas comparer votre progression avec celle des autres — chaque parcours a sa propre temporalité.',
    'Éviter de négliger le soin de soi sous la pression : la fatigue dégrade autant la performance que l\'ignorance.',
  ],
  orientations: [
    'Attaquer frontalement le problème que vous évitez depuis plusieurs jours — l\'évitement coûte plus cher que l\'affrontement.',
    'Rédiger une première version imparfaite plutôt que d\'attendre d\'avoir tout compris pour commencer.',
    'Utiliser la technique Pomodoro : 25 minutes de concentration totale, 5 minutes de pause, répéter.',
    'Transformer un échec récent en source d\'apprentissage : écrire trois choses précises qu\'il vous a appris.',
    'Fixer un objectif minimal atteignable pour aujourd\'hui et l\'accomplir absolument, quoi qu\'il arrive.',
    'Relire vos meilleurs travaux passés pour rappeler à votre cerveau ce dont vous êtes capable.',
  ],
  relationnels: [
    'Exprimer votre difficulté clairement plutôt que de la dissimuler — la transparence est une forme de force.',
    'Chercher un pair qui traverse une difficulté similaire — la solidarité dans l\'effort renforce les deux parties.',
    'Ne pas projeter votre stress sur vos interlocuteurs — identifier la source du stress avant d\'entrer en relation.',
    'Reformuler la position de votre adversaire avec précision avant de la réfuter — cela renforce votre argumentation.',
    'Maintenir votre posture professionnelle même sous pression — la maîtrise de soi est perçue comme de la compétence.',
    'Accepter un retour négatif avec ouverture — la critique juste est un cadeau que l\'on n\'a pas commandé.',
  ],
  phrases: [
    '"Ce qui ne me tue pas me rend plus fort." — Friedrich Nietzsche',
    '"Le génie, c\'est un pour cent d\'inspiration et quatre-vingt-dix-neuf pour cent de transpiration." — Thomas Edison',
    '"La difficulté donne de la valeur aux choses." — Montesquieu',
    '"Persévérez. La résistance est souvent le dernier obstacle avant la percée." — Winston Churchill',
    '"Le caractère ne peut être développé dans la facilité et la tranquillité. C\'est dans l\'épreuve et la souffrance que l\'âme est fortifiée." — Helen Keller',
    '"On ne juge pas un homme à ses succès, mais à sa façon de se relever." — Nelson Mandela',
    '"La justice retardée est une justice refusée." — William E. Gladstone',
    '"La robe de l\'avocat est le manteau du courage autant que celui de la science." — Henri Robert',
  ],
};

// ─── Phase 4 · Intégration ───────────────────────────────────────────────────

const PHASE_4: PhaseTemplates = {
  dynamiques: [
    'Cristallisation des acquis. Ce qui a été semé et travaillé commence à prendre forme cohérente. La vision d\'ensemble s\'affine.',
    'Maturation profonde. Sous la surface, les apprentissages se consolident en réflexes. Le savoir devient savoir-faire.',
    'Synthèse naturelle. La pensée fait des connexions fluides là où elle cherchait péniblement auparavant.',
    'Assurance progressive. Non pas la certitude de tout savoir, mais la confiance dans sa propre capacité à trouver.',
    'Construction solide. Chaque journée de ce cycle ajoute une strate à l\'édifice professionnel en cours de bâtissage.',
    'Identité en cours de définition. Le professionnel que vous devenez prend forme — il mérite que vous lui fassiez confiance.',
    'Profondeur maîtrisée. La complexité n\'impressionne plus comme avant — elle invite à l\'analyse.',
    'Équilibre fertile. Entre exigence et bienveillance envers soi-même, un équilibre productif s\'installe.',
  ],
  attentions: [
    'Réviser de façon active : se tester plutôt que relire — l\'effort de rappel consolide bien plus que la relecture passive.',
    'Identifier les lacunes qui subsistent et y consacrer une attention spécifique plutôt que de travailler ses points forts.',
    'Relier les apprentissages épars en une vision d\'ensemble cohérente : construire la carte mentale du domaine.',
    'Anticiper les questions que l\'on pourrait vous poser et préparer des réponses précises et structurées.',
    'Consolider les fiches de synthèse et les organiser en un système de révision efficace.',
    'Travailler sur la transversalité : comment les règles d\'une matière interagissent-elles avec une autre ?',
    'Pratiquer l\'argumentation contradictoire : défendre une position puis son opposé pour renforcer l\'analyse.',
    'Identifier un domaine spécifique dans lequel vous souhaitez devenir une référence et y concentrer des efforts particuliers.',
    'Évaluer honnêtement votre niveau réel — non pour vous juger, mais pour calibrer vos efforts restants.',
    'Partager vos synthèses avec un pair — enseigner est la forme la plus efficace de consolider.',
  ],
  vigilances: [
    'Éviter la fausse assurance : maîtriser les bases d\'un sujet n\'est pas le maîtriser entièrement.',
    'Ne pas relâcher l\'effort au moment précis où les résultats commencent à apparaître.',
    'Résister à la tentation de la comparaison — le seul baromètre valide est votre propre progression.',
    'Ne pas négliger les détails procéduraux : en droit, la forme est souvent aussi importante que le fond.',
    'Éviter l\'orgueil intellectuel — la vraie maîtrise reste humble face à la vastitude de ce qu\'elle ignore encore.',
  ],
  orientations: [
    'Construire une "carte du savoir" visuelle sur votre domaine principal — arbre, schéma ou tableau synthétique.',
    'Rédiger un document de synthèse complet sur un thème maîtrisé, comme si vous l\'enseigniez à quelqu\'un.',
    'Identifier les cinq questions les plus difficiles qui pourraient vous être posées et préparer des réponses solides.',
    'Simuler un oral ou un examen en conditions réelles avec un pair ou seul face à un chronomètre.',
    'Finaliser un travail laissé en suspens depuis plusieurs semaines — la clôture libère de l\'énergie.',
    'Écrire une note de synthèse sur l\'évolution récente d\'un domaine du droit — l\'actualité est un terrain de performance.',
  ],
  relationnels: [
    'Adopter la posture de l\'expert qui sait rendre accessible : simplifier sans appauvrir est une compétence rare.',
    'Offrir votre aide à quelqu\'un qui débute — transmettre consolide et enrichit.',
    'Cultiver la relation avec des professionnels du secteur visé : les rencontres façonnent les opportunités.',
    'Savoir dire non à des sollicitations qui vous détournent de vos objectifs — la délimitation est du respect de soi.',
    'Exprimer vos ambitions avec clarté — ceux qui savent où vous allez peuvent vous aider à y arriver.',
    'Pratiquer l\'art de la question précise : poser la bonne question au bon interlocuteur est une forme d\'intelligence relationnelle.',
  ],
  phrases: [
    '"Le succès, c\'est se lever une fois de plus qu\'on ne tombe." — Olivier Lockert',
    '"La véritable connaissance, c\'est savoir l\'étendue de son ignorance." — Confucius',
    '"Une heure de réflexion vaut plus que dix heures de travail mécanique." — William Osler',
    '"La compétence est la somme de ce que vous avez appris et de ce que vous avez osé mettre en pratique." — Anonyme',
    '"Éduquez-vous sans trêve, mais ne perdez jamais de vue que la sagesse est la couronne de l\'éducation." — Romain Rolland',
    '"Le droit, c\'est la raison humaine en tant qu\'elle gouverne tous les peuples de la terre." — Montesquieu',
    '"Ce n\'est pas la force mais la persévérance qui fait les grandes choses." — Samuel Johnson',
    '"La confiance en soi est le premier secret du succès." — Ralph Waldo Emerson',
  ],
};

// ─── Phase 5 · Accomplissement ───────────────────────────────────────────────

const PHASE_5: PhaseTemplates = {
  dynamiques: [
    'Expression accomplie. Ce qui a été bâti mérite d\'être montré. La compétence acquise cherche naturellement à se manifester.',
    'Plénitude productive. Journée d\'élan clair, d\'efficacité naturelle. Ce que vous faites aujourd\'hui porte la marque de qui vous êtes devenu.',
    'Rayonnement tranquille. La confiance n\'est plus à construire — elle s\'exprime. Laisser cette assurance guider les pas.',
    'Épilogue et ouverture. Une période se clôt, une autre s\'annonce. Ce qui a été accompli est réel — ce qui vient le prolonge.',
    'Légitimité incarnée. Le juriste que vous avez construit ces mois est désormais une réalité. Il peut s\'affirmer.',
    'Clarté finale. Les nébuleuses du début se sont dissipées. La vision est précise, les moyens connus, la voie dégagée.',
    'Maturité discrète. La force de ce moment n\'est pas dans l\'éclat, mais dans la solidité tranquille de ce qui a été forgé.',
    'Accomplissement en mouvement. Ce n\'est pas une arrivée mais un seuil — ce qui a été acquis est le socle de ce qui vient.',
  ],
  attentions: [
    'Formaliser par écrit ce que vous avez appris sur vous-même au cours de ces mois — l\'auto-connaissance est une boussole.',
    'Identifier les compétences clés développées et savoir les présenter avec précision à un recruteur ou jury.',
    'Achever les travaux inachevés — la clôture nette est une forme d\'excellence professionnelle.',
    'Mettre à jour votre CV, portfolio ou dossier de candidature en intégrant les acquis récents.',
    'Préparer les questions que vous souhaitez poser lors de vos prochains entretiens ou rencontres professionnelles.',
    'Consolider votre réseau : un message sincère à une personne qui vous a influencé durant cette période.',
    'Concevoir les premières étapes de votre prochaine phase d\'apprentissage ou de développement professionnel.',
    'Relire vos premiers travaux de la période pour mesurer le chemin parcouru — la progression est réelle.',
    'Réfléchir au type de juriste que vous voulez être et aux valeurs qui structureront votre pratique.',
    'Documenter vos méthodes de travail efficaces — elles vous serviront dans la prochaine étape.',
  ],
  vigilances: [
    'Éviter le relâchement prématuré à l\'approche de la fin — les derniers jours révèlent le caractère autant que les premiers.',
    'Ne pas minimiser ce qui a été accompli : la modestie mal placée est une forme de déni de réalité.',
    'Résister à l\'anxiété de la prochaine étape : célébrer ce qui a été fait avant d\'anticiper ce qui reste.',
    'Éviter de comparer votre trajectoire à celle de vos pairs — chaque parcours est unique et valide.',
    'Ne pas négliger les transitions : elles demandent autant de soin que les périodes actives.',
  ],
  orientations: [
    'Écrire une lettre à vous-même le premier jour de la prochaine étape : rappeler ce que vous avez appris ici.',
    'Identifier trois personnes de votre réseau professionnel à contacter dans les deux prochaines semaines.',
    'Préparer une présentation courte (5 minutes) de votre parcours et de vos ambitions.',
    'Finaliser et relire tous vos supports importants avec un regard neuf et exigeant.',
    'Définir un objectif professionnel concret pour les six prochains mois et ses premières étapes.',
    'Prendre le temps d\'une vraie pause restauratrice — le repos est aussi un investissement dans la performance future.',
  ],
  relationnels: [
    'Exprimer votre gratitude aux personnes qui ont contribué à votre développement — la reconnaissance crée du lien durable.',
    'Présenter votre parcours avec assurance, sans fausse modestie ni excès — la justesse impressionne plus que la prouesse.',
    'Initier une relation professionnelle nouvelle, depuis cette posture de confiance que vous avez acquise.',
    'Partager généreusement vos apprentissages avec des personnes qui débutent — c\'est aussi une façon de les consolider.',
    'Aborder les futurs entretiens ou évaluations comme des échanges, non comme des jugements.',
    'Cultiver la posture du juriste qui sait — non pas tout, mais comment trouver et comment raisonner.',
  ],
  phrases: [
    '"Le succès appartient à ceux qui croient que leurs rêves sont réalisables." — Theodore Roosevelt',
    '"Toute réussite est l\'aboutissement d\'une longue suite de petits efforts qui n\'ont pas été abandonnés." — Anonyme',
    '"L\'avocat est le gardien des droits de l\'humanité, et ses armes sont la parole et la loi." — Alexis de Tocqueville',
    '"La fin d\'un travail est comme l\'aube d\'un autre." — André Malraux',
    '"Ce n\'est pas parce que vous avez terminé que vous avez fini de grandir." — Anonyme',
    '"La mesure de l\'intelligence est la capacité à changer." — Albert Einstein',
    '"Toute victoire sur soi-même est une victoire sur les circonstances." — Épictète',
    '"Être juriste, c\'est habiter un univers où les mots ont le poids du monde." — Simone Veil',
  ],
};

// ─── Table d\'indexation ──────────────────────────────────────────────────────

const TEMPLATES_BY_PHASE: Record<PhaseId, PhaseTemplates> = {
  1: PHASE_1,
  2: PHASE_2,
  3: PHASE_3,
  4: PHASE_4,
  5: PHASE_5,
};

/**
 * Retourne l\'ensemble des templates pour une phase donnée
 */
export function getTemplatesForPhase(phaseId: PhaseId): PhaseTemplates {
  return TEMPLATES_BY_PHASE[phaseId];
}
