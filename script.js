const formatPrix = prix => prix == null
  ? 'Sur devis'
  : `${new Intl.NumberFormat('fr-FR').format(prix)} €`;

const creerElement = (balise, texte, classe) => {
  const element = document.createElement(balise);
  if (texte !== undefined) element.textContent = texte;
  if (classe) element.className = classe;
  return element;
};

const grille = document.querySelector('#catalogue');
if (grille) {
  grille.replaceChildren();
  catalogue.forEach((categorie, index) => {
    const carte = creerElement('article', undefined, 'machine-card');
    const numero = creerElement('span', String(index + 1).padStart(2, '0'), 'card-number');
    const titre = creerElement('h3', categorie.nom);
    const description = creerElement('p', categorie.description);
    const prix = categorie.tarifs.filter(tarif => tarif.jour != null).map(tarif => tarif.jour);
    const indication = creerElement('p', prix.length ? `À partir de ${formatPrix(Math.min(...prix))} / jour` : 'Tarifs sur devis', 'card-price');
    const lien = creerElement('a', 'Voir les tarifs et détails →', 'card-link');
    lien.href = `materiel.html?id=${encodeURIComponent(categorie.id)}`;
    if (categorie.image) {
      const image = creerElement('img', undefined, 'card-image');
      image.src = categorie.image;
      image.alt = categorie.imageAlt;
      image.loading = 'lazy';
      carte.append(image);
    }
    carte.append(numero, titre, description, indication, lien);
    grille.append(carte);
  });
}

const detail = document.querySelector('#detail-materiel');
if (detail) {
  const id = new URLSearchParams(location.search).get('id');
  const categorie = catalogue.find(item => item.id === id);
  if (!categorie) {
    detail.replaceChildren(
      creerElement('p', 'CATALOGUE', 'tag'),
      creerElement('h1', 'Matériel introuvable'),
      creerElement('p', 'Cette catégorie ne figure pas dans notre catalogue. Retrouvez tous nos matériels sur la page d’accueil.')
    );
    const retour = creerElement('a', '← Retour au catalogue', 'text-link');
    retour.href = 'index.html#machines';
    detail.append(retour);
  } else {
    document.title = `Location : ${categorie.nom} en Côte d’Azur | Borz Bat 06`;
    document.querySelector('meta[name="description"]').content =
      `Location de matériel : ${categorie.nom} sur la Côte d’Azur pour particuliers et professionnels. Consultez nos tarifs et demandez un devis.`;
    const retour = creerElement('a', '← Retour au catalogue', 'text-link');
    retour.href = 'index.html#machines';
    const tableau = creerElement('table');
    const legende = creerElement('caption', `Tarifs : ${categorie.nom}`);
    const entete = creerElement('thead');
    const ligneEntete = creerElement('tr');
    ['Modèle / capacité', 'Par jour', 'Par mois'].forEach(texte => {
      const cellule = creerElement('th', texte);
      cellule.scope = 'col';
      ligneEntete.append(cellule);
    });
    entete.append(ligneEntete);
    const corps = creerElement('tbody');
    categorie.tarifs.forEach(tarif => {
      const ligne = creerElement('tr');
      const nom = creerElement('th', tarif.nom);
      nom.scope = 'row';
      ligne.append(nom, creerElement('td', formatPrix(tarif.jour)), creerElement('td', formatPrix(tarif.mois)));
      corps.append(ligne);
    });
    tableau.append(legende, entete, corps);
    const cadre = creerElement('div', undefined, 'table-wrap');
    cadre.append(tableau);
    const contact = creerElement('a', 'Demander un devis ↗', 'btn');
    contact.href = `mailto:borz.bat.06@gmail.com?subject=${encodeURIComponent(`Demande de devis : ${categorie.nom}`)}`;
    detail.replaceChildren(
      retour,
      creerElement('p', 'NOTRE PARC MATÉRIEL', 'tag'),
      creerElement('h1', categorie.nom),
      creerElement('p', categorie.description, 'detail-intro'),
      cadre,
      creerElement('p', 'Tarifs issus de notre grille de location. Contactez-nous pour les disponibilités et les conditions.', 'tarif-note'),
      contact
    );
    if (categorie.image) {
      const fond = creerElement('div', undefined, 'detail-background');
      fond.setAttribute('aria-hidden', 'true');
      const image = creerElement('img');
      image.src = categorie.image;
      image.alt = '';
      fond.append(image);
      detail.prepend(fond);
    }
  }
}
