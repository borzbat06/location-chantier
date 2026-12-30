BORZ BAT 06
1. Décompressez le fichier ZIP.
2. Ouvrez le dossier location-chantier dans Visual Studio Code (Fichier > Ouvrir le dossier).
3. Ouvrez index.html et lancez-le avec Live Server, ou double-cliquez sur index.html.
Les photos illustratives sont chargées depuis Internet ; leurs auteurs et licences sont indiqués en pied de page. Le site est une maquette, sans système de réservation ni paiement.

Modifier le catalogue :
- Ouvrez catalogue.js : chaque catégorie possède un identifiant unique (id), un nom, une description et une liste de tarifs.
- Chaque tarif contient un nom, un prix par jour (jour) et un prix par mois (mois), en euros. Utilisez null pour afficher « Sur devis ».
- Pour ajouter une photo à une catégorie, renseignez image (son adresse ou son chemin) et imageAlt (sa description). Elle apparaît sur la carte et en arrière-plan de la page de détail. Vérifiez les droits d'utilisation et ajoutez les crédits nécessaires.
- Ajoutez ou retirez une catégorie ou un tarif en suivant les exemples du fichier. Gardez les identifiants uniques et évitez de modifier un identifiant existant pour préserver les liens.
- Mettez également à jour les liens de secours dans index.html lors de l'ajout ou de la suppression d'une catégorie.
- Les cartes de l'accueil et les tableaux de la page materiel.html utilisent ce même fichier. JavaScript doit être activé ; aucun serveur ni installation n'est nécessaire.
- Vérifiez les prix et les conditions avant publication. Le document source ne précise pas si les tarifs sont HT ou TTC.
- Les coordonnées de contact figurent dans index.html et l'adresse e-mail utilisée pour les demandes par catégorie dans script.js.

Pour une future connexion du catalogue à Firebase avec GitHub Pages, consultez INTEGRATION_FIREBASE.txt.
Pour préparer l'indexation et le référencement, consultez REFERENCEMENT.txt.

Suivi des versions avec Git :
1. Vérifiez les fichiers modifiés : git status
2. Préparez les modifications : git add .
3. Enregistrez une version : git commit -m "Description des modifications"
Les fichiers .env et les fichiers système .DS_Store sont exclus du suivi.
