import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Page de titre
    {
      type: 'title',
      title: 'LA ROME ANTIQUE',
      subtitle: 'Un Modèle Démocratique ?',
      problematique: 'En quoi la Rome Antique est-elle un pays démocratique ?',
      background: 'linear-gradient(135deg, #8B0000 0%, #DC143C 50%, #FFD700 100%)',
    },
    
    // Slide 2: Introduction
    {
      type: 'content',
      title: 'Introduction : La République Romaine',
      subtitle: 'Une Démocratie Complexe et Unique',
      content: [
        {
          heading: '📜 Contexte Historique',
          text: 'La République romaine (509-27 av. J.-C.) représente une période fascinante où Rome a développé un système politique sophistiqué qui a influencé les démocraties modernes.',
        },
        {
          heading: '🏛️ Un Système Mixte',
          text: 'Rome n\'était pas une démocratie pure comme Athènes, mais plutôt une république aristocratique avec des éléments démocratiques, oligarchiques et monarchiques.',
        },
        {
          heading: '⚖️ La Question Centrale',
          text: 'Peut-on vraiment qualifier Rome d\'État démocratique ? Cette question nécessite une analyse approfondie des institutions, du pouvoir populaire et des limites du système.',
        },
      ],
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    },

    // Slide 3: Les Institutions Démocratiques
    {
      type: 'content',
      title: 'I. Les Institutions Démocratiques Romaines',
      subtitle: 'Le Pouvoir du Peuple Romain',
      content: [
        {
          heading: '🗳️ Les Comices (Assemblées Populaires)',
          text: 'Les comices centuriates élisaient les magistrats supérieurs (consuls, préteurs) et votaient les lois. Les comices tributes votaient également sur les lois proposées par les tribuns. Les comices curiates confirmaient les pouvoirs des magistrats.',
        },
        {
          heading: '👥 Le Sénat Romain',
          text: 'Composé de 300 membres (puis 600 sous César), le Sénat contrôlait la politique étrangère, les finances publiques et donnait des avis consultatifs (senatus consultum). Bien qu\'aristocratique, il représentait une forme de gouvernement collectif.',
        },
        {
          heading: '⚡ Les Magistratures',
          text: 'Système de magistratures électives annuelles : 2 consuls (pouvoir exécutif), préteurs (justice), édiles (administration urbaine), questeurs (finances), censeurs (recensement et mœurs). Principe de collégialité et d\'annualité pour éviter la tyrannie.',
        },
      ],
      background: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    },

    // Slide 4: Le Tribunat de la Plèbe
    {
      type: 'content',
      title: 'II. Le Tribunat de la Plèbe',
      subtitle: 'La Voix du Peuple',
      content: [
        {
          heading: '🛡️ Origine et Pouvoir',
          text: 'Créé en 494 av. J.-C. après la sécession de la plèbe, le tribunat représentait les intérêts du peuple. Les tribuns (10 au total) possédaient le droit de veto (intercessio) contre toute décision des magistrats ou du Sénat.',
        },
        {
          heading: '⚔️ Sacrosanctitas',
          text: 'Les tribuns étaient sacro-saints : leur personne était inviolable. Quiconque portait atteinte à un tribun était maudit et pouvait être tué impunément. Cette protection garantissait leur indépendance.',
        },
        {
          heading: '📢 Défenseurs du Peuple',
          text: 'Les tribuns convoquaient les assemblées plébéiennes, proposaient des lois (plébiscites), et défendaient les citoyens contre l\'arbitraire des magistrats patriciens. Ils incarnaient le pouvoir populaire face à l\'aristocratie.',
        },
      ],
      background: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
    },

    // Slide 5: Les Lois et Droits
    {
      type: 'content',
      title: 'III. Les Lois et les Droits des Citoyens',
      subtitle: 'L\'État de Droit Romain',
      content: [
        {
          heading: '📋 La Loi des Douze Tables (450 av. J.-C.)',
          text: 'Premier code de lois écrit romain, affiché publiquement au Forum. Il établissait l\'égalité juridique entre patriciens et plébéiens, garantissait le droit d\'appel (provocatio ad populum) et limitait l\'arbitraire des magistrats.',
        },
        {
          heading: '⚖️ Égalité Juridique Progressive',
          text: 'Lex Canuleia (445 av. J.-C.) : autorisation des mariages mixtes patriciens-plébéiens. Leges Liciniae Sextiae (367 av. J.-C.) : accès des plébéiens au consulat. Lex Hortensia (287 av. J.-C.) : les plébiscites ont force de loi pour tous.',
        },
        {
          heading: '🔔 Droit d\'Appel',
          text: 'Tout citoyen romain pouvait faire appel au peuple (provocatio) contre une sentence de mort ou une amende importante. Ce droit fondamental protégeait contre l\'arbitraire et garantissait un procès équitable.',
        },
      ],
      background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
    },

    // Slide 6: Participation Citoyenne
    {
      type: 'content',
      title: 'IV. La Participation Citoyenne',
      subtitle: 'Le Rôle Actif du Citoyen Romain',
      content: [
        {
          heading: '🗳️ Le Vote et les Élections',
          text: 'Les citoyens romains votaient régulièrement pour élire les magistrats et approuver les lois. Le vote se faisait par centuries ou tribus, créant un système représentatif complexe où chaque groupe avait une voix collective.',
        },
        {
          heading: '🎭 Le Forum : Espace Public',
          text: 'Le Forum romain était le cœur de la vie politique. Les citoyens s\'y rassemblaient pour débattre, écouter les discours des candidats (contiones), et participer aux décisions collectives. C\'était un véritable espace démocratique.',
        },
        {
          heading: '⚔️ Service Militaire et Citoyenneté',
          text: 'Le service militaire était un devoir civique. Les soldats-citoyens défendaient la République et participaient aux assemblées militaires. Cette implication renforçait le lien entre droits politiques et devoirs envers l\'État.',
        },
      ],
      background: 'linear-gradient(135deg, #8e44ad 0%, #c0392b 100%)',
    },

    // Slide 7: Les Limites de la Démocratie
    {
      type: 'content',
      title: 'V. Les Limites de la Démocratie Romaine',
      subtitle: 'Une République Aristocratique',
      content: [
        {
          heading: '👑 Domination Aristocratique',
          text: 'Le Sénat était dominé par les patriciens et les nobles (nobilitas). Les magistratures supérieures étaient monopolisées par quelques grandes familles. Le cursus honorum nécessitait une fortune considérable, excluant les citoyens pauvres.',
        },
        {
          heading: '💰 Vote Censitaire et Inégalités',
          text: 'Dans les comices centuriates, le vote était organisé par classes de richesse. Les centuries les plus riches votaient en premier et pouvaient décider seules du résultat. Les citoyens pauvres avaient peu d\'influence réelle.',
        },
        {
          heading: '🚫 Exclusions Massives',
          text: 'Les femmes, les esclaves (environ 30% de la population), les affranchis (droits limités) et les non-citoyens étaient exclus de la vie politique. Seuls les citoyens mâles adultes pouvaient voter, soit une minorité de la population.',
        },
      ],
      background: 'linear-gradient(135deg, #c0392b 0%, #8e44ad 100%)',
    },

    // Slide 8: Clientélisme et Corruption
    {
      type: 'content',
      title: 'VI. Clientélisme et Corruption',
      subtitle: 'Les Dérives du Système',
      content: [
        {
          heading: '🤝 Le Système Clientéliste',
          text: 'La société romaine reposait sur des relations patron-client. Les nobles (patroni) offraient protection et avantages à leurs clients en échange de soutien politique. Ce système créait des réseaux de dépendance qui faussaient le vote "libre".',
        },
        {
          heading: '💸 Corruption Électorale',
          text: 'L\'ambitus (corruption électorale) était répandu : distribution d\'argent, de nourriture, organisation de jeux pour acheter les votes. Malgré des lois anti-corruption (leges de ambitu), la pratique persistait et minait la légitimité démocratique.',
        },
        {
          heading: '🎪 Panem et Circenses',
          text: '"Du pain et des jeux" : les élites utilisaient les distributions de blé gratuit et les spectacles (gladiateurs, courses de chars) pour manipuler l\'opinion publique et détourner l\'attention des vrais enjeux politiques.',
        },
      ],
      background: 'linear-gradient(135deg, #e74c3c 0%, #e67e22 100%)',
    },

    // Slide 9: Comparaison avec Athènes
    {
      type: 'comparison',
      title: 'VII. Rome vs Athènes : Deux Modèles',
      subtitle: 'Comparaison des Systèmes Démocratiques',
      leftColumn: {
        title: '🏛️ ATHÈNES',
        items: [
          'Démocratie directe : tous les citoyens votent directement les lois',
          'Tirage au sort pour la plupart des magistratures',
          'Ecclésia : assemblée souveraine de tous les citoyens',
          'Isonomie : égalité devant la loi',
          'Rotation rapide des charges publiques',
          'Misthos : indemnité pour participation politique',
        ],
      },
      rightColumn: {
        title: '🏺 ROME',
        items: [
          'République représentative : vote par groupes (centuries, tribus)',
          'Élection des magistrats par les assemblées',
          'Sénat : organe aristocratique dominant',
          'Hiérarchie sociale marquée (patriciens/plébéiens)',
          'Magistratures annuelles mais cursus honorum long',
          'Pas d\'indemnité : seuls les riches peuvent gouverner',
        ],
      },
      background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
    },

    // Slide 10: L'Héritage Démocratique
    {
      type: 'content',
      title: 'VIII. L\'Héritage Démocratique de Rome',
      subtitle: 'Influence sur les Démocraties Modernes',
      content: [
        {
          heading: '🏛️ Séparation des Pouvoirs',
          text: 'Le système romain de checks and balances (équilibre des pouvoirs) entre consuls, Sénat et assemblées a inspiré Montesquieu et les constitutions modernes. L\'idée que le pouvoir doit être divisé pour éviter la tyrannie vient de Rome.',
        },
        {
          heading: '📜 État de Droit',
          text: 'Le concept de loi écrite, publique et applicable à tous (même aux magistrats) est un héritage romain fondamental. Le droit romain a influencé tous les systèmes juridiques occidentaux et l\'idée de constitution.',
        },
        {
          heading: '🗳️ République Représentative',
          text: 'Le modèle républicain romain (élection de représentants, mandats limités, responsabilité des magistrats) a inspiré les États-Unis, la France et de nombreuses démocraties modernes. Le mot "république" vient du latin res publica.',
        },
      ],
      background: 'linear-gradient(135deg, #16a085 0%, #f4d03f 100%)',
    },

    // Slide 11: Conclusion
    {
      type: 'content',
      title: 'Conclusion : Rome, une Démocratie ?',
      subtitle: 'Synthèse et Réponse à la Problématique',
      content: [
        {
          heading: '✅ Éléments Démocratiques',
          text: 'Rome possédait des institutions démocratiques réelles : élections, assemblées populaires, tribunat de la plèbe, droit d\'appel, lois votées par le peuple. Le citoyen romain avait un rôle politique actif et des droits garantis.',
        },
        {
          heading: '❌ Limites Importantes',
          text: 'Cependant, la domination aristocratique, les inégalités de vote, l\'exclusion de la majorité de la population, le clientélisme et la corruption limitaient fortement le caractère démocratique du système.',
        },
        {
          heading: '🎯 Verdict Nuancé',
          text: 'Rome n\'était pas une démocratie au sens moderne ou athénien, mais une république aristocratique avec des éléments démocratiques significatifs. C\'est cette combinaison unique qui a fait sa force et son influence durable sur l\'histoire politique occidentale.',
        },
      ],
      background: 'linear-gradient(135deg, #8B0000 0%, #DC143C 50%, #FFD700 100%)',
    },

    // Slide 12: Sources et Bibliographie
    {
      type: 'sources',
      title: 'Sources et Bibliographie',
      subtitle: 'Pour Approfondir',
      sources: [
        {
          category: 'Sources Antiques',
          items: [
            'Tite-Live, Histoire romaine (Ab Urbe Condita)',
            'Polybe, Histoires (Livre VI sur la constitution romaine)',
            'Cicéron, De la République (De Re Publica)',
            'Plutarque, Vies parallèles',
          ],
        },
        {
          category: 'Ouvrages Modernes',
          items: [
            'Claude Nicolet, Le métier de citoyen dans la Rome républicaine (1976)',
            'Fergus Millar, The Crowd in Rome in the Late Republic (1998)',
            'Mary Beard, SPQR : Histoire de l\'ancienne Rome (2015)',
            'Paul Veyne, L\'Empire gréco-romain (2005)',
          ],
        },
        {
          category: 'Concepts Clés',
          items: [
            'SPQR : Senatus Populusque Romanus (Le Sénat et le Peuple Romain)',
            'Res Publica : La chose publique, l\'État',
            'Imperium : Le pouvoir de commandement',
            'Auctoritas : L\'autorité morale du Sénat',
          ],
        },
      ],
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    },

    // Slide 13: Merci
    {
      type: 'end',
      title: 'Merci de Votre Attention',
      subtitle: 'Questions ?',
      quote: '"Senatus Populusque Romanus"',
      quoteAuthor: 'Le Sénat et le Peuple Romain',
      background: 'linear-gradient(135deg, #8B0000 0%, #DC143C 50%, #FFD700 100%)',
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: slide.background }}>
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          {slide.type === 'title' && (
            <div className="text-center animate-fade-in">
              <h1 className="text-7xl font-bold text-white mb-6 drop-shadow-2xl">
                {slide.title}
              </h1>
              <h2 className="text-4xl text-yellow-300 mb-12 font-semibold drop-shadow-lg">
                {slide.subtitle}
              </h2>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border-2 border-white/30 max-w-3xl mx-auto">
                <p className="text-2xl text-white font-medium italic">
                  {slide.problematique}
                </p>
              </div>
            </div>
          )}

          {slide.type === 'content' && (
            <div className="animate-fade-in">
              <h2 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
                {slide.title}
              </h2>
              <h3 className="text-2xl text-yellow-300 mb-8 font-medium">
                {slide.subtitle}
              </h3>
              <div className="space-y-6">
                {slide.content.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <h4 className="text-2xl font-bold text-yellow-300 mb-3">
                      {item.heading}
                    </h4>
                    <p className="text-lg text-white leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'comparison' && (
            <div className="animate-fade-in">
              <h2 className="text-5xl font-bold text-white mb-4 text-center drop-shadow-lg">
                {slide.title}
              </h2>
              <h3 className="text-2xl text-yellow-300 mb-8 text-center font-medium">
                {slide.subtitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-blue-900/30 backdrop-blur-md rounded-xl p-6 border-2 border-blue-400/50">
                  <h4 className="text-3xl font-bold text-blue-300 mb-6 text-center">
                    {slide.leftColumn.title}
                  </h4>
                  <ul className="space-y-4">
                    {slide.leftColumn.items.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-400 mr-3 text-xl">▸</span>
                        <span className="text-white text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-red-900/30 backdrop-blur-md rounded-xl p-6 border-2 border-red-400/50">
                  <h4 className="text-3xl font-bold text-red-300 mb-6 text-center">
                    {slide.rightColumn.title}
                  </h4>
                  <ul className="space-y-4">
                    {slide.rightColumn.items.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-red-400 mr-3 text-xl">▸</span>
                        <span className="text-white text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {slide.type === 'sources' && (
            <div className="animate-fade-in">
              <h2 className="text-5xl font-bold text-white mb-4 text-center drop-shadow-lg">
                {slide.title}
              </h2>
              <h3 className="text-2xl text-yellow-300 mb-8 text-center font-medium">
                {slide.subtitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {slide.sources.map((source, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
                  >
                    <h4 className="text-2xl font-bold text-yellow-300 mb-4">
                      {source.category}
                    </h4>
                    <ul className="space-y-3">
                      {source.items.map((item, idx) => (
                        <li key={idx} className="text-white text-sm leading-relaxed">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'end' && (
            <div className="text-center animate-fade-in">
              <h1 className="text-7xl font-bold text-white mb-6 drop-shadow-2xl">
                {slide.title}
              </h1>
              <h2 className="text-4xl text-yellow-300 mb-12 font-semibold drop-shadow-lg">
                {slide.subtitle}
              </h2>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border-2 border-white/30 max-w-3xl mx-auto">
                <p className="text-3xl text-white font-bold italic mb-4">
                  {slide.quote}
                </p>
                <p className="text-xl text-yellow-300">
                  — {slide.quoteAuthor}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="bg-black/30 backdrop-blur-sm p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="px-6 py-3 bg-white/20 hover:bg-white/30 disabled:bg-white/5 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all duration-300 border border-white/30"
          >
            ← Précédent
          </button>

          <div className="flex items-center space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-yellow-400 w-8'
                    : 'bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="px-6 py-3 bg-white/20 hover:bg-white/30 disabled:bg-white/5 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all duration-300 border border-white/30"
          >
            Suivant →
          </button>
        </div>

        <div className="text-center mt-3 text-white/70 text-sm">
          Diapositive {currentSlide + 1} / {slides.length}
        </div>
      </div>

      {/* Keyboard Navigation */}
      <div
        className="fixed inset-0 pointer-events-none"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') nextSlide();
          if (e.key === 'ArrowLeft') prevSlide();
        }}
        tabIndex={0}
      />
    </div>
  );
}

export default App;
