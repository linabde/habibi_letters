const DATA = {

  lettres: {
    triste: [
      "Ma douce, si tu lis ces mots c'est que ton cœur porte quelque chose de lourd ce soir. Sache que ta tristesse n'est pas une faiblesse — c'est la preuve que tu ressens profondément, et c'est l'une des choses que j'aime le plus en toi. Je suis là, même dans le silence. Ton mari qui t'aime.",
      "Je ne sais pas ce qui pèse sur toi en ce moment, mais je voudrais que tu saches que tu n'es jamais seule dans cette épreuve. Chaque larme que tu verses, Allah la voit. Et moi, de loin ou de près, je veille sur toi avec tout l'amour que j'ai. Ton mari qui t'aime.",
      "La tristesse passe, comme passe la nuit. Et à l'aube, il y a toujours une lumière nouvelle. Tu es ma lumière à moi, même dans tes jours les plus sombres. Tiens bon, ma belle. Ton mari qui t'aime.",
      "Je t'aurais pris dans mes bras si j'avais pu. À défaut, prends ces mots comme une étreinte — tu es précieuse, tu es aimée, et cette douleur n'est que temporaire. Ton mari qui t'aime.",
      "Il y a des jours où le cœur pleure sans raison apparente. C'est permis. Tu n'as pas besoin d'être forte en permanence. Repose-toi dans la certitude que tu es chérie. Ton mari qui t'aime."
    ],
    stressée: [
      "Quand je t'imagine stressée, j'aimerais pouvoir effacer tout ce qui te pèse d'un seul souffle. Tu fais tellement, tu portes tellement — mais rappelle-toi que tu n'es pas seule à porter ce poids. Pose-le un instant. Respire. Je suis avec toi. Ton mari qui t'aime.",
      "Le stress te fait oublier à quel point tu es capable. Mais moi je n'oublie jamais. Tu as traversé des choses bien plus difficiles avec une grâce qui me laisse sans voix. Celui-ci aussi passera. Ton mari qui t'aime.",
      "Ferme les yeux trente secondes. Inspire lentement. Expire. Tu viens de faire quelque chose pour toi. Continue comme ça. Je suis fier de toi, même dans les moments difficiles. Ton mari qui t'aime.",
      "Ma chérie, le monde peut attendre. Ton bien-être, lui, ne peut pas. Accorde-toi la permission de ralentir ce soir. Tout ce qui n'est pas fait aujourd'hui sera fait demain — ou ne sera pas fait, et ce sera acceptable. Ton mari qui t'aime.",
      "Je sais que tu veux tout contrôler, tout gérer parfaitement. Mais parfois la plus grande force c'est de lâcher prise et de faire confiance à Allah. Il est Al-Wakil, le Gardien parfait. Ton mari qui t'aime."
    ],
    fatiguée: [
      "Tu as le droit d'être fatiguée. Tu as travaillé, souri, donné, aimé — tout ça demande une énergie immense. Ce soir, repose-toi sans culpabilité. Demain est un nouveau jour. Ton mari qui t'aime.",
      "La fatigue que tu ressens est la trace de tout ce que tu as accompli. C'est une marque d'honneur, même si ça ne se voit pas comme ça. Pose-toi, ma douce. Le monde peut continuer sans toi quelques heures. Ton mari qui t'aime.",
      "J'espère que tu vas boire quelque chose de chaud, t'envelopper dans quelque chose de doux, et t'autoriser à ne rien faire. Tu le mérites pleinement. Ton mari qui t'aime.",
      "Le sommeil est un don d'Allah. Il a créé la nuit pour que tu puisses te reposer. Ce soir, accepte ce cadeau. Ferme les yeux, et sache qu'en te réveillant tu seras plus forte. Ton mari qui t'aime.",
      "Tu n'es pas une machine. Tu es une femme — avec des émotions, des limites, et une âme qui a besoin de silence. Offre-toi ce silence ce soir. Je t'aime dans ton repos autant que dans ton élan. Ton mari qui t'aime."
    ],
    amour: [
      "Tu es venue ici parce que ton cœur avait besoin d'amour. Alors reçois le mien en entier, sans retenue. Tu es la chose la plus précieuse que la vie m'ait donnée, et je remercie Allah chaque jour de t'avoir mise sur mon chemin. Ton mari qui t'aime éperdument.",
      "Je pense à toi dans les moments les plus ordinaires — et c'est là que je réalise à quel point tu es extraordinaire. Dans une tasse de café, dans un rayon de soleil, dans un silence partagé. Tu es partout où il fait bon être. Ton mari qui t'aime.",
      "Savoir que tu existes quelque part dans ce monde me suffit à sourire. Mais savoir que tu es à moi — c'est une grâce que je n'aurai jamais fini de savourer. Ton mari qui t'aime.",
      "Mon amour pour toi n'a pas de condition, pas de saison, pas de limite. Il est là dans mes jours heureux comme dans mes jours difficiles. Il est là en ce moment même, pendant que tu lis ces mots. Ton mari qui t'aime.",
      "Tu mérites d'être aimée comme tu aimes — complètement, sincèrement, avec tout ce qu'on a. Et c'est ce que je m'engage à te donner, chaque jour, inch'Allah. Ton mari qui t'aime."
    ],
    allah: [
      "Quand tu viens ici en cherchant Allah, sache que c'est déjà une marque de foi immense. Le fait même de te tourner vers Lui est une ibadah. Il est proche — plus proche que ta veine jugulaire. Ton mari qui t'aime et qui prie pour toi.",
      "Dans les moments où tout semble obscur, souviens-toi : Allah est An-Nur, la Lumière. Et Il ne laisse jamais une âme sincère dans les ténèbres pour toujours. Accroche-toi à Lui. Ton mari qui t'aime et qui est avec toi.",
      "Le Prophète ﷺ disait que Allah dit : 'Je suis avec Mon serviteur quand il pense à Moi.' Alors pense à Lui, parle-Lui, pleure devant Lui. Il entend tout. Ton mari qui t'aime.",
      "Il n'y a pas de dua trop petit, pas de besoin trop insignifiant pour Allah. Tends les mains ce soir et demande-Lui tout ce que ton cœur porte. Il est Al-Mujib, Celui qui répond. Ton mari qui t'aime et qui fait dua pour toi aussi.",
      "La foi n'est pas l'absence de doute. C'est le choix de revenir, encore et encore, malgré tout. Et toi, tu reviens. C'est beau. Allah voit ça. Ton mari qui t'aime et qui est fier de toi."
    ]
  },

  versets: {
    triste: [
      {
        arabe: "أَلَا إِنَّ نَصْرَ اللَّهِ قَرِيبٌ",
        traduction: "\"Certes, le secours d'Allah est proche.\"",
        reference: "Sourate Al-Baqarah — 2:214"
      },
      {
        arabe: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        traduction: "\"Car avec la difficulté vient la facilité. Oui, avec la difficulté vient la facilité.\"",
        reference: "Sourate Ash-Sharh — 94:5-6"
      },
      {
        arabe: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ",
        traduction: "\"Ne vous découragez pas et ne vous attristez pas — vous serez les plus élevés.\"",
        reference: "Sourate Ali 'Imran — 3:139"
      },
      {
        arabe: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        traduction: "\"Allah est avec ceux qui font preuve de patience.\"",
        reference: "Sourate Al-Baqarah — 2:153"
      },
      {
        arabe: "وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ",
        traduction: "\"Il se peut que vous ayez de l'aversion pour une chose alors qu'elle est un bien pour vous.\"",
        reference: "Sourate Al-Baqarah — 2:216"
      }
    ],
    stressée: [
      {
        arabe: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        traduction: "\"N'est-ce pas par l'évocation d'Allah que les cœurs s'apaisent ?\"",
        reference: "Sourate Ar-Ra'd — 13:28"
      },
      {
        arabe: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
        traduction: "\"Quiconque place sa confiance en Allah — Il lui suffit.\"",
        reference: "Sourate At-Talaq — 65:3"
      },
      {
        arabe: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
        traduction: "\"Allah n'impose à aucune âme une charge supérieure à sa capacité.\"",
        reference: "Sourate Al-Baqarah — 2:286"
      },
      {
        arabe: "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ",
        traduction: "\"Ne désespérez jamais de la miséricorde d'Allah.\"",
        reference: "Sourate Yusuf — 12:87"
      },
      {
        arabe: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        traduction: "\"Allah nous suffit — Il est le meilleur Gardien des affaires.\"",
        reference: "Sourate Ali 'Imran — 3:173"
      }
    ],
    fatiguée: [
      {
        arabe: "وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا",
        traduction: "\"Et Nous avons fait de votre sommeil un repos.\"",
        reference: "Sourate An-Naba — 78:9"
      },
      {
        arabe: "وَاللَّهُ جَعَلَ لَكُم مِّن بُيُوتِكُمْ سَكَنًا",
        traduction: "\"Et Allah a fait de vos demeures un lieu de repos et de tranquillité.\"",
        reference: "Sourate An-Nahl — 16:80"
      },
      {
        arabe: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        traduction: "\"Certes, avec la difficulté vient la facilité.\"",
        reference: "Sourate Ash-Sharh — 94:6"
      },
      {
        arabe: "وَهُوَ الَّذِي جَعَلَ لَكُمُ اللَّيْلَ لِبَاسًا",
        traduction: "\"Et c'est Lui qui a fait de la nuit un vêtement pour vous.\"",
        reference: "Sourate Al-Furqan — 25:47"
      },
      {
        arabe: "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا",
        traduction: "\"Seigneur, ne nous châtie pas si nous oublions ou si nous commettons une erreur.\"",
        reference: "Sourate Al-Baqarah — 2:286"
      }
    ],
    amour: [
      {
        arabe: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
        traduction: "\"Et parmi Ses signes, Il a créé pour vous des épouses afin que vous viviez en tranquillité auprès d'elles, et Il a mis entre vous l'affection et la bonté.\"",
        reference: "Sourate Ar-Rum — 30:21"
      },
      {
        arabe: "هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ",
        traduction: "\"Elles sont un vêtement pour vous et vous êtes un vêtement pour elles.\"",
        reference: "Sourate Al-Baqarah — 2:187"
      },
      {
        arabe: "وَالَّذِينَ آمَنُوا وَاتَّبَعَتْهُمْ ذُرِّيَّتُهُم بِإِيمَانٍ أَلْحَقْنَا بِهِمْ ذُرِّيَّتَهُمْ",
        traduction: "\"Ceux qui ont cru et dont la descendance les a suivis dans la foi — Nous leur réunirons leur descendance.\"",
        reference: "Sourate At-Tur — 52:21"
      },
      {
        arabe: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
        traduction: "\"Seigneur, accorde-nous en nos épouses et nos descendants la joie de nos yeux.\"",
        reference: "Sourate Al-Furqan — 25:74"
      },
      {
        arabe: "إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ",
        traduction: "\"Allah aime ceux qui Lui font confiance.\"",
        reference: "Sourate Ali 'Imran — 3:159"
      }
    ],
    allah: [
      {
        arabe: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
        traduction: "\"Lorsque Mes serviteurs t'interrogent sur Moi — Je suis proche. Je réponds à l'appel de celui qui M'invoque quand il M'invoque.\"",
        reference: "Sourate Al-Baqarah — 2:186"
      },
      {
        arabe: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
        traduction: "\"Dis : Ô Mes serviteurs qui avez commis des excès — ne désespérez pas de la miséricorde d'Allah.\"",
        reference: "Sourate Az-Zumar — 39:53"
      },
      {
        arabe: "إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ",
        traduction: "\"Certes Allah ne laisse pas se perdre la récompense de ceux qui font le bien.\"",
        reference: "Sourate At-Tawbah — 9:120"
      },
      {
        arabe: "وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ",
        traduction: "\"Et Nous sommes plus proche de lui que sa veine jugulaire.\"",
        reference: "Sourate Qaf — 50:16"
      },
      {
        arabe: "إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ",
        traduction: "\"Allah est certes Pardonneur et Très Miséricordieux.\"",
        reference: "Sourate Al-Baqarah — 2:173"
      }
    ]
  },

  faitsIslamiques: [
    {
      texte: "C'est une Sunnah de boire et de manger assis. Le Prophète ﷺ a dit : 'Que nul d'entre vous ne boive debout.'",
      source: "Sahih Muslim"
    },
    {
      texte: "Le Prophète ﷺ souriait souvent et avait le visage le plus beau et le plus rayonnant de tous ceux que ses compagnons avaient vus.",
      source: "Ash-Shama'il Al-Muhammadiyya"
    },
    {
      texte: "C'est une Sunnah de commencer toute action importante par Bismillah. Même entrer chez soi en disant Bismillah éloigne le Shaytan.",
      source: "Sahih Muslim"
    },
    {
      texte: "Le Prophète ﷺ était d'une douceur exceptionnelle avec les femmes. Il disait : 'Le meilleur d'entre vous est celui qui est le meilleur avec sa famille.'",
      source: "Sunan At-Tirmidhi"
    },
    {
      texte: "Se brosser les dents avec le Siwak est une Sunnah fortement recommandée. Le Prophète ﷺ ne se levait presque jamais sans utiliser le Siwak.",
      source: "Sahih Al-Bukhari"
    },
    {
      texte: "Le Prophète ﷺ commençait toujours par le côté droit — pour se chausser, se coiffer, se laver. La droite est honorée en Islam.",
      source: "Sahih Al-Bukhari & Muslim"
    },
    {
      texte: "Dire 'Alhamdulillah' après avoir éternué est une Sunnah, et celui qui l'entend doit répondre 'Yarhamukallah' (qu'Allah te fasse miséricorde).",
      source: "Sahih Al-Bukhari"
    },
    {
      texte: "Le Prophète ﷺ ne refusait jamais un parfum qu'on lui offrait. Il aimait les bonnes odeurs et en portait régulièrement.",
      source: "Sahih Al-Bukhari"
    },
    {
      texte: "Enlever une nuisance du chemin des gens — une pierre, une branche — est considéré comme une Sadaqa, une aumône en Islam.",
      source: "Sahih Muslim"
    },
    {
      texte: "Le Prophète ﷺ se comportait avec bienveillance même envers ceux qui lui faisaient du mal. Quand une femme lui jetait des ordures chaque jour, et qu'elle tomba malade, il alla lui rendre visite.",
      source: "Histoire rapportée dans les siyer"
    },
    {
      texte: "Réciter Ayat Al-Kursi après chaque prière obligatoire protège jusqu'à la prière suivante. C'est l'un des actes les plus bénéfiques du quotidien.",
      source: "An-Nasa'i"
    },
    {
      texte: "Le sourire adressé à ton frère ou ta sœur est une Sadaqa. Chaque bonne action, même la plus simple, est récompensée par Allah.",
      source: "Sunan At-Tirmidhi"
    },
    {
      texte: "Le Prophète ﷺ mangeait toujours avec trois doigts et léchait ses doigts à la fin du repas, disant : 'On ne sait pas dans quelle partie du repas se trouve la bénédiction.'",
      source: "Sahih Muslim"
    },
    {
      texte: "Lire Sourate Al-Kahf le vendredi illumine d'une lumière entre les deux vendredis. C'est une Sunnah hebdomadaire recommandée.",
      source: "Sahih Al-Jami'"
    },
    {
      texte: "Le Prophète ﷺ ne se vengeait jamais pour lui-même. Il ne se mettait en colère que lorsque les limites d'Allah étaient transgressées.",
      source: "Sahih Al-Bukhari"
    },
    {
      texte: "Faire ses ablutions (wudu) avant de dormir est une Sunnah. Le Prophète ﷺ a dit que l'ange reste avec celui qui dort en état de pureté.",
      source: "Sahih Ibn Hibban"
    },
    {
      texte: "Le dhikr 'SubhanAllah wa bihamdihi' dit 100 fois par jour efface les péchés même s'ils sont aussi nombreux que l'écume de la mer.",
      source: "Sahih Al-Bukhari"
    },
    {
      texte: "Le Prophète ﷺ aidait dans les tâches ménagères à la maison. Aisha (ra) rapportait qu'il cousait lui-même ses vêtements et réparait ses sandales.",
      source: "Sahih Al-Bukhari"
    }
  ]
};