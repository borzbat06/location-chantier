// Modifiez les catégories et les tarifs ici. null signifie « sur devis ».
const catalogue = [
  {
    id: 'mini-pelles',
    nom: 'Mini-pelles',
    description: 'Compactes et maniables pour les travaux de précision.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/20150724_libramont095.JPG/960px-20150724_libramont095.JPG',
    imageAlt: 'Mini-pelle Bobcat sur chenilles',
    tarifs: [
      { nom: '1 T / 1,5 T', jour: 72, mois: 1250 },
      { nom: '2,5 T', jour: 84, mois: 1390 },
      { nom: '3 / 3,5 T', jour: 100, mois: 1550 },
      { nom: '5 / 6 T', jour: 145, mois: 2000 },
      { nom: '8 / 10 T', jour: 190, mois: 2550 },
      { nom: '14 / 15 T', jour: 275, mois: 4500 }
    ]
  },
  {
    id: 'pelles',
    nom: 'Pelles',
    description: 'Pelles sur chenilles ou sur pneus pour les chantiers de terrassement.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Excavator_side.jpg/960px-Excavator_side.jpg',
    imageAlt: 'Pelle Caterpillar sur chenilles',
    tarifs: [
      { nom: 'Sur chenilles — 18 T / 22 T', jour: 320, mois: 5200 },
      { nom: 'Sur chenilles — 25 T / 27 T', jour: 390, mois: 5800 },
      { nom: 'Sur chenilles — 30 T / 35 T', jour: 460, mois: 7500 },
      { nom: 'Sur chenilles — 40 T', jour: 500, mois: 8400 },
      { nom: 'Sur chenilles — 50 T', jour: 610, mois: 11700 },
      { nom: 'Sur pneus — 18 T', jour: 340, mois: 5550 }
    ]
  },
  {
    id: 'chariots-telescopiques',
    nom: 'Chariots télescopiques',
    description: 'Pour lever et déplacer vos matériaux sur chantier.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Magni_RTH_7.26.jpg/960px-Magni_RTH_7.26.jpg',
    imageAlt: 'Chariot télescopique Magni',
    tarifs: [
      { nom: '6 mètres', jour: 90, mois: 1390 },
      { nom: '17 mètres', jour: 190, mois: 2450 },
      { nom: '25 mètres roto', jour: 500, mois: 8900 }
    ]
  },
  {
    id: 'dumpers',
    nom: 'Dumpers',
    description: 'Sur pneus ou sur chenilles, pour le transport de matériaux.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Articulated_Front_Dump_Truck_Loxam_Rental_-_Flickr_-_Joost_J._Bakker_IJmuiden.jpg/960px-Articulated_Front_Dump_Truck_Loxam_Rental_-_Flickr_-_Joost_J._Bakker_IJmuiden.jpg',
    imageAlt: 'Dumper articulé sur pneus',
    tarifs: [
      { nom: 'Sur pneus — 2,3 T', jour: 100, mois: 1500 },
      { nom: 'Sur pneus — 4,5 T', jour: 122, mois: 1900 },
      { nom: 'Sur pneus — 6 T', jour: 145, mois: 2450 },
      { nom: 'Sur pneus — 9 T', jour: 170, mois: 2750 },
      { nom: 'Sur chenilles — 2,5 T', jour: 125, mois: 1900 },
      { nom: 'Sur chenilles — 6 T', jour: 235, mois: 3550 }
    ]
  },
  {
    id: 'brise-roches',
    nom: 'Brise-roches',
    description: 'Des équipements adaptés aux travaux de démolition.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Warsaw_Excavator_006.jpg/960px-Warsaw_Excavator_006.jpg',
    imageAlt: 'Brise-roche hydraulique monté sur une pelle de démolition',
    tarifs: [
      { nom: '1,5 T', jour: 40, mois: 600 },
      { nom: '2,5 T / 3 T', jour: 50, mois: 850 },
      { nom: '5 T / 6 T', jour: 55, mois: 900 },
      { nom: '8 T / 10 T', jour: 100, mois: 1100 },
      { nom: '14 T / 17 T', jour: 155, mois: 1550 },
      { nom: '20 T / 25 T', jour: 200, mois: 2000 },
      { nom: '30 T / 35 T', jour: 280, mois: 3100 }
    ]
  },
  {
    id: 'accessoires',
    nom: 'Accessoires',
    description: 'Des équipements complémentaires pour vos pelles, sur devis.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Anbauger%C3%A4t_Greifer.JPG/960px-Anbauger%C3%A4t_Greifer.JPG',
    imageAlt: 'Pince de préhension pour pelle',
    tarifs: [
      { nom: 'Pince de démolition pour pelle de 2 T à 30 T', jour: null, mois: null },
      { nom: 'Pince pour tri pour pelle de 8 T à 30 T', jour: null, mois: null },
      { nom: 'Godet cribleur pour pelle de 8 T à 25 T', jour: null, mois: null },
      { nom: 'Dent de déroctage pour pelle de 8 T à 45 T', jour: null, mois: null },
      { nom: 'Fraise hydrologique pour pelle de 8 T à 30 T', jour: null, mois: null }
    ]
  },
  {
    id: 'rouleaux-compacteurs',
    nom: 'Rouleaux compacteurs',
    description: 'Pour les travaux de compactage.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Road_roller_ride-on_articulating-swivel_small_01.jpg/960px-Road_roller_ride-on_articulating-swivel_small_01.jpg',
    imageAlt: 'Rouleau compacteur articulé',
    tarifs: [
      { nom: '100', jour: 100, mois: 1500 },
      { nom: '120', jour: 110, mois: 2050 },
      { nom: 'VLA', jour: 210, mois: 2650 },
      { nom: 'Pied de mouton', jour: 100, mois: 1500 }
    ]
  },
  {
    id: 'chargeuses',
    nom: 'Chargeuses',
    description: 'Pour charger et déplacer efficacement vos matériaux.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Front_end_loader_2.jpg/960px-Front_end_loader_2.jpg',
    imageAlt: 'Chargeuses sur pneus équipées de godets',
    tarifs: [
      { nom: '250 L', jour: 105, mois: 1600 },
      { nom: '400 L', jour: 135, mois: 1850 },
      { nom: '450 L', jour: 220, mois: 3300 },
      { nom: '800 L', jour: 90, mois: 1400 },
      { nom: '1500 L', jour: 155, mois: 2400 },
      { nom: '2000 L', jour: 235, mois: 3300 },
      { nom: '3500 L avec peson', jour: 330, mois: 4100 }
    ]
  },
  {
    id: 'autres-materiels',
    nom: 'Autres matériels',
    description: 'Contactez-nous pour connaître les autres matériels disponibles.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Keestrack_B3_jaw_crusher.jpg/960px-Keestrack_B3_jaw_crusher.jpg',
    imageAlt: 'Concasseur mobile',
    tarifs: [
      { nom: 'Autres matériels', jour: null, mois: null }
    ]
  }
];
