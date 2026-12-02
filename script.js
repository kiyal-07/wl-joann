const annee = 2026;

const compteARebours = document.getElementById("compte-a-rebours");
const dateCible = new Date(annee, 11, 1);

const mettreAJour = function () {
  const instant = new Date();
  const difference = dateCible - instant;
  const joursRestants = Math.floor(difference / (1000 * 60 * 60 * 24));
  const heuresRestantes = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutesRestantes = Math.floor((difference / (1000 * 60)) % 60);
  const secondesRestantes = Math.floor((difference / 1000) % 60);
  if (dateCible > instant) {
    compteARebours.textContent =
      "C'est décembre dans " +
      joursRestants +
      " jours, " +
      heuresRestantes +
      " heures, " +
      minutesRestantes +
      " minutes et " +
      secondesRestantes +
      " secondes !";
  } else {
    compteARebours.textContent = "C'est décembre !";
  }
};
const compliment = [
  "Je suis exceptionnel, c'est mathématique.",
  "Le monde a de la chance de m'avoir. Il ne le sait pas encore.",
  "Même mes erreurs ont du style.",
  "Si j'étais un livre, je serais un best-seller… et le film serait meilleur.",
  "Je n'ai pas de défauts, seulement des particularités très charismatiques.",
  "Quand je fais des efforts, l'univers prend des notes.",
  "Je ne suis pas en retard : les événements commencent quand j'arrive.",
  "Aujourd'hui encore, j'ai failli tout réussir. Demain, je finis le travail.",
  "Je doute parfois, mais seulement de ce que les autres pensent de moi. Jamais de moi.",
  "Sans moi, vous n'êtes rien. Avec moi, vous êtes… quelqu'un qui me connaît.",
];
const boost = document.getElementById("boost");
const phraseBoost = document.getElementById("phrase-boost");
let dernierIndice = -1;
boost.addEventListener("click", function () {
  let indice;
  do {
    indice = Math.floor(Math.random() * compliment.length);
    phraseBoost.textContent = compliment[indice];
  } while (indice === dernierIndice);
  dernierIndice = indice;
  phraseBoost.textContent = compliment[indice];

});

const calendrier = document.getElementById("calendrier");
const messageFinal = document.getElementById("messageFinal");
const maintenant = new Date();
const noel = new Date(annee, 11, 25);
const afterNoel = new Date(annee + 1, 0, 1);

// Pour le message de Noël

const dateDuJour = new Date(
  maintenant.getFullYear(),
  maintenant.getMonth(),
  maintenant.getDate(),
);
const modal = document.getElementById("modal");
const texteMessage = document.getElementById("texte-message");
const boutonFermer = document.getElementById("fermer");

const messages = [
  "Moi, Joann, je me souhaite la bienvenue dans ce calendrier. Oui, je me l'offre : qui d'autre aurait eu une idée aussi brillante ? Personne. Pendant 24 jours, je vais me rappeler à quel point je suis exceptionnel. Et si quelqu'un doute : sans moi, vous n'êtes rien. 😎",

  "Aujourd'hui, un seul objectif : être meilleur qu'hier. Facile, hier j'étais déjà incroyable, donc je dois me surpasser. Pas de pression. Enfin, juste celle d'être moi.",

  "Rappel important : je n'ai pas besoin d'être parfait pour être génial. Je suis les deux, certes, mais le second suffit. Aujourd'hui, je pardonne une petite erreur à mon futur chef-d'œuvre de personne.",

  "Révision du jour : trente minutes sans téléphone. Oui, le grand Joann peut tenir trente minutes sans scroller. Ensuite, je me félicite. Beaucoup. Pas trop fort, les voisins dorment.",

  "Il y a des jours où tout est lourd. Ces jours-là, je me rappelle que même les génies ont des jours de pluie. La différence, c'est que moi, je me lève quand même. Avec classe, de préférence.",

  "Je suis drôle. C'est un fait, pas une opinion. Aujourd'hui, je fais rire quelqu'un, ne serait-ce qu'un sourire. Sans moi, vous n'êtes rien, mais avec mon humour, vous êtes au moins de bonne humeur. 😄",

  "Je ne me compare pas aux autres. Pas par humilité, bien sûr, mais parce que la comparaison est injuste… pour eux. Plus sérieusement : mon chemin est le mien, et ce n'est pas une course. Aujourd'hui, j'avance à mon rythme.",

  "Le bac, la vie, les projets : tout se gagne un petit pas à la fois. Aujourd'hui, je fais le premier pas de la chose que je repousse depuis trop longtemps. Un seul. Le reste suivra.",

  "J'écris trois choses dont je suis fier cette semaine. Même une petite. Surtout une petite : ce sont elles qui construisent les grandes.",

  "J'ai le droit de me reposer. Même les légendes dorment, c'est bien connu. Ce soir, je dors tôt, sans culpabilité. Le monde peut survivre quelques heures sans moi, et croyez-moi, c'est la seule fois.",

  "Quand j'ai peur de rater, je me souviens de tout ce que j'ai déjà réussi alors que je doutais. La peur est une alarme un peu trop zélée : je la remercie, puis je continue.",

  "Mi-parcours ! Douze jours que je me motive moi-même, et c'est un succès, évidemment. Aujourd'hui, je fais une chose difficile que je repoussais, juste pour prouver que je peux. Spoiler : je peux.",

  "Je dis non quand il le faut. Mon énergie est précieuse, et je ne la distribue pas à n'importe qui. Qu'est-ce que je peux refuser aujourd'hui, avec le sourire ?",

  "Il y a des gens qui m'aiment : ceux qui supportent mon ego, mes blagues et mes monologues. Aujourd'hui, je leur envoie un message. Un vrai. Ils le méritent, ces héros. 💙",

  "Mes rêves ne sont pas trop grands, ce sont les cases qui sont trop petites. Je note le rêve que je garde secret, et le plus petit pas qui m'en rapproche. Aujourd'hui, j'en fais la moitié.",

  "Mes échecs ne me définissent pas. Ils sont le brouillon d'un chef-d'œuvre. Un brouillon un peu ridicule parfois, mais personne ne le verra dans le livre final. Surtout pas moi.",

  "Bouger un peu : une marche, de la musique, quelques étirements. Le corps de Joann est un outil précieux, il mérite un minimum d'entretien. Et un cerveau qui respire travaille mieux, surtout avant un examen.",

  "Ce que je ressens est légitime, même quand je le cache sous des blagues. Aujourd'hui, si ça ne va pas, je le dis à quelqu'un. Un génie sait demander de l'aide, c'est ce qui le distingue des simples prétentieux.",

  "Je ne suis pas en retard, je suis en chemin. Certains courent, d'autres marchent, et moi, je prends la voie panoramique. Elle est plus belle, et la vue est meilleure, évidemment.",

  "Je me parle comme à un ami que j'adore : avec douceur, avec humour, et avec un peu de mauvaise foi bien placée. Aujourd'hui, je me dis une phrase gentille, à voix haute, sans rougir.",

  "Dans quelques jours, c'est Noël. Je pense à ce que je veux pour l'année qui vient : une chose pour moi, une chose pour les autres. Je les écris en deux phrases et je les garde précieusement.",

  "Je remercie quelqu'un aujourd'hui, et pas seulement moi-même, même si je le mérite. Un merci sincère change une journée, la sienne et la mienne. Qui a besoin de l'entendre ?",

  "Je relis les messages des jours précédents : lequel m'a le plus fait du bien ? Je le garde près de moi. Voilà le secret : tout ça était déjà en moi. Je n'ai fait que me le rappeler.",

  "Demain, c'est Noël. Vingt-quatre jours à me dire que je suis génial, et le plus drôle, c'est que c'est presque vrai. J'ai avancé, je me suis encouragé, et je remercie ceux qui m'aiment malgré mon ego. Sans moi, vous n'êtes rien… mais sans vous, je ne serais pas grand-chose non plus. Joyeux Noël, Joann. 🎄",
];
for (let i = 1; i <= 24; i++) {
  const caseJour = document.createElement("div");

  caseJour.className = "caseJour";
  caseJour.textContent = i;
  calendrier.appendChild(caseJour);

  let dateCase = new Date(annee, 11, i);
  let estOuverte = maintenant >= dateCase;

  if (!estOuverte) {
    caseJour.classList.add("verrouillage");
  }
  caseJour.addEventListener("click", function () {
    let message;
    if (estOuverte) {
      message = messages[i - 1] || "Un message t'attend, reviens bientôt.";
    } else {
      message =
        "Pas encore, Joann 😏\nMême moi, je dois attendre la date. Patience, génie.";
    }

    texteMessage.textContent = message;
    modal.classList.add("visible");
  });
}
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("visible");
  }
});
boutonFermer.addEventListener("click", function () {
  modal.classList.remove("visible");
});
if (dateDuJour.getTime() === noel.getTime()) {
  messageFinal.textContent =
    "Joyeux Noël, Joann 🎄\n\nAujourd'hui, il n'y a rien à ouvrir : tu as déjà tout reçu. 24 jours à te rappeler que tu comptes, et c'est toi qui as fait le travail.\n\nSans moi, vous n'êtes rien. Mais avec toi, on est plutôt bien.\n\n— Joann";
} else if (dateDuJour > noel && dateDuJour < afterNoel) {
  messageFinal.textContent =
    "Noël est passé, mais le génie reste.\n\nToutes les cases sont ouvertes : reviens te relire quand tu en as besoin. Je suis toujours disponible, évidemment. 😎";
} else if (dateDuJour >= afterNoel) {
  messageFinal.textContent =
    "Nouvelle année, nouveau chapitre.\n\nJe me la souhaite audacieuse, drôle et pleine de petites victoires. Bonne année, Joann ! 🎉\n\n— Joann";
} else {
  messageFinal.textContent = "C'est bientôt Noël ! 🎅";
}
