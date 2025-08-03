# Générateur Regex Autobrr

Une application web simple et intuitive pour générer des expressions régulières compatibles avec Autobrr, spécialement conçue pour les torrents français.

## 🚀 Fonctionnalités

- **Interface intuitive** : Saisie de mots-clés avec options configurables
- **Support multiformat** : Séries, films, documentaires, émissions TV
- **Personnalisation avancée** : Qualité, source, codec, équipes de release
- **Aperçu en temps réel** : Visualisation des correspondances
- **Test automatique** : Validation sur des exemples réels
- **Copie rapide** : Bouton de copie en un clic

## 📱 Utilisation

1. **Entrez le titre** du contenu recherché dans le champ "Mots-clés"
2. **Sélectionnez les options** correspondantes :
   - Type de contenu (Série, Film, Documentaire, Émission TV)
   - Qualité (1080p, 720p, 2160p)
   - Source (WEB, WEBRip, BluRay, SUBFRENCH, FRENCH, VOSTFR)
   - Codec (x264, x265, H264, H265)
3. **Configurez les options avancées** si nécessaire
4. La regex se génère automatiquement
5. **Copiez la regex** avec le bouton de copie
6. **Collez-la dans Autobrr**

## 🎯 Exemples supportés

L'application génère des regex pour des torrents comme :

### Séries d'animation
```
Witch.Watch.S01E16.MULTi.1080p.WEB-DL.x264-T3KASHi
Rascal.Does.Not.Dream.of.Bunny.Girl.Senpai.S02E01.MULTi.1080p.WEBRip.x265-T3KASHi
```

### Films
```
Dans.Ma.Peau.2002.VOF.Bluray.Remux.2160p.HEVC.HDR10.DV.DTS-HDMA.ZatNik07
Olympus.Has.Fallen.2013.MULTi.VFF.Bluray.Remux.1080p.x264.AVC.DTS-HD
```

### Documentaires
```
Faites.entrer.l.accuse.S19E01.23.01.2019.DOC.FRENCH.720p.WEB.H264-THESYNDICATE
Les.100.lieux.qu.il.faut.voir.S12E05.03.08.2025.DOC.FRENCH.AD.1080p.WEB.H264-THESYNDICATE
```

### Émissions TV
```
Secret.Story.S13E57.Zone.Secrete.10.FRENCH.1080p.WEB.H264-BTT
Fort.Boyard.S36E05.Association.Gregory.Lemarchal.02.08.2025.FRENCH.1080p.WEB.H264-THESYNDICATE
```

## 🛠 Technologies

- **HTML5** : Structure de l'application
- **CSS3** : Styles responsive avec dégradés et animations
- **JavaScript vanilla** : Logique de génération des regex
- **Responsive design** : Compatible mobile et desktop
- **Aucune dépendance externe**

## 📦 Installation

1. Clonez ce repository :
```bash
git clone https://github.com/maxtouf/autobrr-regex-generator.git
```

2. Ouvrez `index.html` dans votre navigateur

Ou utilisez directement la version en ligne !

## 🎨 Caractéristiques techniques

- **Gestion des accents** : Support complet des caractères français
- **Échappement automatique** : Les caractères spéciaux sont gérés automatiquement
- **Patterns flexibles** : Les espaces et séparateurs sont gérés intelligemment
- **Validation en temps réel** : Test automatique sur une base d'exemples
- **Interface responsive** : Optimisée pour tous les écrans

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Ouvrir des issues pour signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation
- Ajouter de nouveaux exemples de torrents

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

## 🙏 Remerciements

Merci à la communauté Autobrr pour l'inspiration et les patterns de torrents utilisés comme exemples.