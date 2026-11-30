// Curated from the demo site; review these answers whenever the source pages change.
export const answers = {
  hours: {
    topic: "Regular opening hours, open today or now, holidays",
    fr: "Les heures affichées sont de 8 h à 22 h tous les jours. Les heures des jours fériés peuvent varier : appelez pour confirmer.",
    en: "The posted hours are 8 a.m. to 10 p.m. every day. Holiday hours may vary: please call to confirm.",
    path: "contact.html",
  },
  contact: {
    topic: "Store address, phone number, email, location",
    fr: "Le marché se trouve au 126, rue Principale, Aylmer, Gatineau (Québec) J9H 3M4. Téléphone : (819) 684-4156. Courriel : info@marchelaflamme.com.",
    en: "The market is at 126, rue Principale, Aylmer, Gatineau, Quebec J9H 3M4. Phone: (819) 684-4156. Email: info@marchelaflamme.com.",
    path: "contact.html",
  },
  cakes: {
    topic: "Custom cake sizes, prices, flavours, ordering notice",
    fr: "Gâteaux personnalisés : rond 8 po, 1 étage, 11,99 $; rond 8 po, 2 étages, 17,99 $; 1 slab, 1 étage, 19,99 $; 1 slab, 2 étages, 29,99 $; 2 slabs côte à côte, 2 étages, 59,99 $. Image comestible : supplément de 10 $. Saveurs : vanille, chocolat ou moitié-moitié. Prévoir 24 h. Prix, portions et disponibilité à confirmer.",
    en: "Custom cakes: 8-inch round, one layer, $11.99; 8-inch round, two layers, $17.99; one slab, one layer, $19.99; one slab, two layers, $29.99; two slabs side by side, two layers, $59.99. An edible image adds $10. Flavours: vanilla, chocolate or half-and-half. Allow 24 hours. Confirm prices, servings and availability.",
    path: "boulangerie.html#gateaux",
  },
  cupcakes: {
    topic: "Cupcake prices and flavours",
    fr: "Cupcakes : vanille, chocolat ou red velvet. Prix affichés : 0,99 $ chacun pour 1 à 99; 0,89 $ chacun pour 100 et plus. Confirmez les prix et la disponibilité avec le marché.",
    en: "Cupcakes: vanilla, chocolate or red velvet. Posted prices: $0.99 each for 1–99; $0.89 each for 100 or more. Confirm prices and availability with the market.",
    path: "boulangerie.html#cupcakes",
  },
  delivery: {
    topic: "Delivery area, pickup, delivery fees and conditions",
    fr: "La livraison est annoncée dans un rayon de 5 km. Pour une commande par téléphone ou Laflamme Express, les frais affichés sont de 6 $ au-dessus de 50 $ et de 8 $ en dessous de 50 $. Pour les articles choisis en magasin, la livraison est annoncée gratuite au-dessus de 50 $. Le tarif à exactement 50 $ n’est pas précisé. Confirmez votre adresse et les modalités avec le marché. Laflamme Express sur ce site est une démonstration.",
    en: "Delivery is advertised within a 5 km radius. For phone or Laflamme Express orders, the posted fee is $6 above $50 and $8 below $50. Delivery of items selected in store is advertised as free above $50. The fee at exactly $50 is not specified. Confirm your address and terms with the market. Laflamme Express on this site is a demonstration.",
    path: "livraison.html",
  },
  catering: {
    topic: "Catering menu categories, catering prices and orders",
    fr: "Le menu traiteur présente notamment des déjeuners, tapas, sandwichs, salades, fromages, charcuteries, desserts et fruits. Les choix, prix et disponibilités sont à confirmer auprès du marché. Le formulaire de ce site est une démonstration et ne transmet pas de commande.",
    en: "The catering menu includes breakfast items, tapas, sandwiches, salads, cheese, cold cuts, desserts and fruit. Confirm choices, prices and availability with the market. The form on this site is a demonstration and does not send an order.",
    path: "service-traiteur.html",
  },
  produce: {
    topic: "Fruit or vegetable platters and salads, their menu and ordering notice",
    fr: "Les plateaux de fruits et légumes et les salades sont présentés avec leurs prix et ingrédients sur la page Fruits et légumes. Prévoyez au moins 48 h et confirmez les prix, portions et disponibilités avec le marché.",
    en: "Fruit and vegetable platters and salads, with their posted prices and ingredients, are listed on the Fruit and Vegetables page. Allow at least 48 hours and confirm prices, servings and availability with the market.",
    path: "fruits-legumes.html#produce-platters",
  },
  butcher: {
    topic: "Butcher service, custom cuts, ground meat and sausages",
    fr: "Le marché indique que la viande hachée est produite en magasin et que des bouchers préparent des coupes personnalisées. Appelez une journée à l’avance pour une coupe personnalisée et confirmez les prix et disponibilités.",
    en: "The market says ground meat is prepared in store and butchers offer custom cuts. Call one day ahead for a custom cut and confirm prices and availability.",
    path: "service-boucherie.html",
  },
  prepared: {
    topic: "Ready-to-eat meals, prepared foods and daily meal prices",
    fr: "Le comptoir propose notamment des sandwichs, pizzas, collations et plats préparés. Appelez pour connaître les plats, formats et prix du jour.",
    en: "The counter offers sandwiches, pizzas, snacks and prepared meals. Call for today's dishes, sizes and prices.",
    path: "pret-a-manger.html",
  },
  specials: {
    topic: "Current weekly specials, flyer, promotions",
    fr: "Les spéciaux du site sont une copie datée, sans mise à jour automatique. Consultez la circulaire officielle pour les offres actuelles.",
    en: "The specials shown on this site are a dated copy and are not updated automatically. Check the official flyer for current offers.",
    path: "speciaux-hebdomadaires.html",
  },
};

const producePath = "fruits-legumes.html#produce-platters";
const produceItems = [
  ["fruit_explosion", "L’explosion de fruits", "Fruit explosion", "36,99 $", "$36.99",
    "Melon miel, cantaloup, raisins rouges et verts, fraises, framboises et oranges. 10 à 12 personnes.",
    "Honeydew, cantaloupe, red and green grapes, strawberries, raspberries and oranges. Serves 10–12."],
  ["fruit_dip", "Fruits et trempette de yogourt ou chocolat", "Fruit with yogurt or chocolate dip", "34,99 $", "$34.99",
    "Bleuets, clémentines, raisins rouges et verts, cantaloup, melon miel, ananas et fraises, avec trempette au yogourt à la vanille ou au chocolat. 10 à 12 personnes.",
    "Blueberries, clementines, red and green grapes, cantaloupe, honeydew, pineapple and strawberries, with vanilla yogurt or chocolate dip. Serves 10–12."],
  ["tutti_frutti", "Tutti Frutti", "Tutti Frutti", "29,99 $", "$29.99",
    "Melon d’eau, oranges, ananas, mûres et framboises. 10 à 12 personnes.",
    "Watermelon, oranges, pineapple, blackberries and raspberries. Serves 10–12."],
  ["fruit_salad", "Salade de fruits", "Fruit salad", "15,99 $ / kg", "$15.99 / kg",
    "Cantaloup, melon miel, melon d’eau, fraises, framboises, bleuets et raisins rouges et verts. Vendu au poids.",
    "Cantaloupe, honeydew, watermelon, strawberries, raspberries, blueberries, and red and green grapes. Sold by weight."],
  ["chocolate_strawberries", "Fraises aux deux chocolats", "Strawberries with two chocolates", "29,99 $", "$29.99",
    "Fraises au chocolat au lait, décorées de chocolat blanc. 6 à 8 personnes.",
    "Milk-chocolate strawberries decorated with white chocolate. Serves 6–8."],
  ["chocolate_berries", "Folie chocolatée et ses petits fruits", "Chocolate and berry delight", "49,99 $", "$49.99",
    "Fruits des champs, tablettes de chocolat et petites boules croquantes au chocolat. 10 à 12 personnes.",
    "Berries, chocolate bars and small crunchy chocolate balls. Serves 10–12."],
  ["market_discoveries", "Découvertes du marché", "Market discoveries", "35,99 $", "$35.99",
    "Concombres libanais, poivrons jaunes et rouges, tomates et carottes nantaises, avec houmous au choix. 10 à 12 personnes.",
    "Lebanese cucumbers, yellow and red peppers, tomatoes and Nantes carrots, with a choice of hummus. Serves 10–12."],
  ["vitamine", "Le vitaminé", "Le vitaminé vegetable platter", "34,99 $", "$34.99",
    "Carottes miniatures, concombres, tomates cerises, brocoli, chou-fleur, poivrons et céleri, avec trempette de légumes au choix. 10 à 12 personnes.",
    "Baby carrots, cucumbers, cherry tomatoes, broccoli, cauliflower, peppers and celery, with a choice of vegetable dip. Serves 10–12."],
  ["chef_salad", "Salade du chef", "Chef salad", "14,99 $", "$14.99",
    "Poivrons rouges, concombres, tomates, carottes et oignons rouges, avec vinaigrette au choix.",
    "Red peppers, cucumbers, tomatoes, carrots and red onions, with a choice of dressing."],
  ["caesar_salad", "Salade César", "Caesar salad", "18,99 $", "$18.99",
    "Laitue romaine, parmesan et bacon, avec vinaigrette César.",
    "Romaine lettuce, parmesan and bacon, with Caesar dressing."],
  ["arugula_salad", "Salade de roquette, fraises et noix", "Arugula, strawberry and nut salad", "20,99 $", "$20.99",
    "Roquette, fraises, morceaux de pacanes et pétales de parmesan, avec vinaigrette au choix.",
    "Arugula, strawberries, pecan pieces and parmesan shavings, with a choice of dressing."],
  ["green_salad", "Salade verte aux fruits et noix", "Green salad with fruit and nuts", "12,99 $", "$12.99",
    "Salade verte, mandarines, fruits séchés et noix, avec vinaigrette au choix.",
    "Green salad, mandarins, dried fruit and nuts, with a choice of dressing."],
  ["tuscan_salad", "Salade toscane", "Tuscan salad", "26,99 $", "$26.99",
    "Mélange de salade, tomates cerises, concombres libanais, poivrons rouges, artichauts et oignons rouges, avec vinaigrette au choix.",
    "Mixed greens, cherry tomatoes, Lebanese cucumbers, red peppers, artichokes and red onions, with a choice of dressing."],
  ["caprese_salad", "Salade caprese", "Caprese salad", "29,99 $", "$29.99",
    "Bocconcini, tomates italiennes et olives méli-mélo sur un lit de roquette.",
    "Bocconcini, Italian tomatoes and mixed olives on a bed of arugula."],
];

for (const [id, nameFr, nameEn, priceFr, priceEn, detailsFr, detailsEn] of produceItems) {
  answers[id] = {
    topic: `Price, ingredients or servings of the specific product "${nameFr}" / "${nameEn}"`,
    fr: `${nameFr} : prix affiché ${priceFr}. ${detailsFr} Prix vérifié sur le site le 25 octobre 2026; confirmez le prix, les ingrédients et la disponibilité avec le marché. Prévoir au moins 48 h.`,
    en: `${nameEn}: posted price ${priceEn}. ${detailsEn} Price checked on the site October 25, 2026; confirm the price, ingredients and availability with the market. Allow at least 48 hours.`,
    path: producePath,
  };
}

export const fallback = {
  fr: "Je ne trouve pas cette information dans les renseignements disponibles. Appelez le marché au (819) 684-4156 pour confirmer.",
  en: "I can't find that information in the available details. Please call the market at (819) 684-4156 to confirm.",
};
