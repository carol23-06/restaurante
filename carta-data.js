// Carta transcrita del PDF "MENU SUSHIKO 2022 – Mediodía España".
// Compartida por la web del cliente (index.html) y el panel admin (staff.html, "Restaurar carta del PDF").
// Iconos: c = pescado crudo, p = pescado cocido, h = poco picante, v = vegetariano, m = carne cocida.

export const ALERGENOS = {A:"Gluten",B:"Pescado",C:"Crustáceos",D:"Moluscos",E:"Lácteo",F:"Huevos",G:"Soja",H:"Frutos de cáscara",I:"Cacahuetes",L:"Apio",M:"Mostaza",N:"Grano de sésamo",O:"Dióxido de azufre y sulfitos",P:"Altramuces"};
export const ICONOS = {c:["🐟","Pescado crudo"],p:["🍤","Pescado cocido"],h:["🌶️","Poco picante"],v:["🌿","Vegetariano"],m:["🍲","Carne cocida"]};

export const INFO = [
  "La elección del MENÚ INFINITY es válida solo para toda la mesa.",
  "Cada persona puede pedir un máximo de 5 platos a la vez. Pide con cuidado de no desperdiciar comida: los excesos se cobran con un suplemento.",
  "El orden de entrega varía según el tiempo de preparación de cada plato.",
  "No incluye bebida ni postre. Es obligatorio pedir como mínimo 1 bebida por persona.",
  "Niños de hasta 1 m no pagan. De 1 m a 1,35 m pagan solo la mitad de un menú.",
  "*El producto puede estar congelado. El pescado destinado a consumirse crudo o casi crudo ha sido congelado conforme al Reglamento CE 853/2004, sección VIII, capítulo III, letra D, punto 3.",
  "En caso de alergias o intolerancias, avisa al personal del comedor.",
  "Todas las imágenes son solo ilustrativas. Los platos finales pueden cambiar."
];

export const CAT_NOTAS = {
  "Special Sushi": "Platos especiales +1 €: no están incluidos en el menú Infinity y se piden añadiendo 1 € por plato.",
  "Special Cooked": "Platos especiales +1 €: no están incluidos en el menú Infinity y se piden añadiendo 1 € por plato.",
  "Dolci": "Los postres no están incluidos en el menú.",
  "Bebidas y cervezas": "Las bebidas no están incluidas en el menú."
};

const L = []; let n = 0;
// Plato del menú Infinity (o suplemento fijo): fila = [num, nombre, descripción, alérgenos, iconos, nuevo?]
const M = (category, sub, price, rows) => rows.forEach(r => L.push({n:n++, num:String(r[0]), category, sub:sub||"", name:r[1], desc:r[2]||"", alerg:r[3]||"", icons:(r[4]||"").split(""), nuevo:!!r[5], price, extras:[], active:true, beb:false}));
// Plato con precio propio (postres, bebidas): fila = [nombre, descripción, alérgenos, precio, nuevo?]
const D = (category, sub, beb, rows) => rows.forEach(r => L.push({n:n++, num:"", category, sub:sub||"", name:r[0], desc:r[1]||"", alerg:r[2]||"", icons:[], nuevo:!!r[4], price:r[3], extras:[], active:true, beb}));

M("Nigiri","Cada porción 2 piezas",0,[
 [6,"Nigiri Shake","Salmón*","B","c"],[2,"Nigiri Maguro","Atún*","B","c"],[3,"Nigiri Ebi","Langostino* cocido","C","p"],
 [4,"Nigiri Tako","Pulpo*","D","p"],[270,"Nigiri Unagi","Anguila*, salsa teriyaki","B-G","p"],[7,"Nigiri Shiromi","Lubina*","B","c"],
 [10,"Nigiri Shake Fire","Salmón* flambeado, salsa teriyaki, jengibre marinado, sésamo","B-G-N","c"],
 [11,"Nigiri Maguro Fire","Atún* flambeado, salsa teriyaki, jengibre marinado, cebollino, sésamo","B-G-N","c"],
 [9,"Nigiri Shiromi Fire","Lubina* flambeada, rodaja de limón, salsa teriyaki, sésamo","B-G-N","c"],
 [8,"Nigiri Shake Cheese Fire","Salmón* flambeado, queso, spicy mayo, sésamo","B-E-M-N","ch"]]);

M("Temaki","Cada porción 2 piezas",0,[
 [26,"Temaki Rosa Angel","Langostino* en tempura, aguacate, philadelphia y patatas picadas, envuelto en hoja de soja","A-C-E-G","p"],
 [25,"Temaki Spicy Tori","Pollo* en costra de almendras y pimentón, ensalada y spicy mayo","A-F-H-M-N","mh"],
 [27,"Temaki Black Angel","Arroz venere, salmón*, aguacate, philadelphia, crema de rúcula, envuelto en hoja de soja","A-C-E-G-N","c"],
 [23,"Temaki Ebi","Langostino* cocido, aguacate, philadelphia, sésamo","C-E-N","p"],
 [24,"Temaki Spicy Shake","Salmón, spicy mayo, ensalada, cebollino","B-F","ch",1],
 [22,"Temaki Ebitem","Langostino* en tempura, ensalada, salsa teriyaki","A-C-G","p"],
 [21,"Temaki Shake","Salmón*, pepino, mayonesa, sésamo","B-F-N","c"],
 [30,"Temaki Spicy Maguro","Atún, spicy mayo, ensalada, cebollino","B-F","ch",1]]);

M("Entrées","",0,[
 [141,"Miso Soup","Sopa de miso","G","v"],[142,"Wanton Soup","Sopa de miso con wanton*","A-F-G","m"],
 [301,"Sopa Agripicante","Pollo, tofu, zanahoria, bambú, setas, huevo","F","mh",1],
 [148,"Arroz Blanco","Arroz blanco con sésamo","N","v"],[143,"Mantou Frito","Pan* japonés frito","A","v"],
 [144,"Pan Japonés Frito","Guabao* cocido al vapor","A-E","v"],
 [145,"Spicy Tori Salad","Ensalada con pollo* en costra de almendras y pimentón, salsa para ensalada","A-F-G-H","mh"],
 [150,"Edamame","Alubia de soja japonesa* hervida","G","v"],[149,"Goma Wakame","Ensalada de algas ligeramente picante","G-N","vh"],
 [147,"Ebi Salad","Ensalada con langostino* en tempura, salsa para ensalada","A-C-G-N","p"]]);

M("Frito","",0,[
 [216,"Calamar Rebozado","Calamar* rebozado","A-D-F","p"],[207,"Spicy Tori","Tiras de pollo* en costra de almendras y pimentón","A-F-H","mh"],
 [210,"Patatas Fritas","Patatas fritas*","","v"],[302,"Tempura Kakiage","Tempura de verduras","A","v",1],
 [213,"Flores de Calabacín","Tempura de flores de calabacín","","v"],[212,"Tempura Ebi","Langostino* en tempura","A-C-G","p"],
 [278,"Samurai Stick (2 pz)","Rollos* de langostino y edamame","A-C-D-E-G-N","p"],
 [279,"Tostada de Langostino (2 pz)","Pollo* picado, langostino, sésamo","A-C-E-F-G-N","pm"],
 [214,"Harumaki Ebi","Rollos* japoneses de langostino","A-B-C-D-E","p"],
 [215,"Harumaki Tori","Rollos* japoneses de pollo y verduras, poco picante","A-B-D","mh"],
 [303,"Harumaki Yasai","Rollitos de primavera de verduras","A","v",1],
 [277,"Cong You Bing","Focaccia con cebolletas","A","v"],
 [304,"Cong You Bing con Panceta","Cong you bing con panceta de cerdo y cebollino","A","m",1],
 [206,"Japan Korokke","Croquetas* japonesas con patatas y verduras, salsa teriyaki","A-E-G","v"]]);

M("Uramaki","Cada porción 4 piezas",0,[
 [36,"Uramaki Fuji","Salmón*, philadelphia, aguacate, cebolla frita y sésamo","B-E-N","c"],
 [37,"Uramaki Yasai","Verduras mixtas, philadelphia, sésamo","E-N","v"],
 [43,"Uramaki Ebitem","Langostino* en tempura, mayonesa, salsa teriyaki, sésamo","A-C-F-G-N","p"],
 [41,"Uramaki Exotic","Surimi*, mango, aguacate, sésamo y salsa de mango","B-F-N","p"],
 [39,"Uramaki Spicy Tuna","Atún*, pepino, togarashi, huevo tobiko*, tabasco","B-G-M-N","ch"],
 [38,"Uramaki Spicy Shake","Salmón*, pepino, togarashi, huevo tobiko*, tabasco","B-M-N","ch"],
 [44,"Uramaki Philadelphia","Salmón*, aguacate, philadelphia, sésamo","B-E-N","c"],
 [48,"Uramaki Mediterráneo","Tomate seco, aguacate, philadelphia, cebolla frita, sésamo","E-N","v"],
 [46,"Uramaki Miura","Salmón* a la plancha, aguacate, philadelphia, salsa teriyaki, sésamo","B-E-G-N","p"],
 [47,"Uramaki Shake","Salmón*, pepino, sésamo","B-N","c"],
 [45,"Uramaki Spicy Tori","Pollo* en costra de almendras y pimentón, ensalada, salsa sweet chili, sésamo","A-F-H-N","mh"],
 [68,"Uramaki Black Shake","Salmón*, aguacate, philadelphia, arroz venere","B-E","c"],
 [52,"Uramaki Banana","Salmón* a la plancha, aguacate, banana, philadelphia, salsa teriyaki, sésamo","B-E-G-N","p"],
 [49,"Uramaki Canyon","Langostino* en tempura, aguacate, julienne de patata frita, salsa teriyaki, sésamo","A-C-F-G-N","p"]]);
M("Uramaki","Cada porción 8 piezas",0,[
 [57,"Uramaki Ghibli","Langostino* en tempura, arroz inflado, tartar de salmón*, salsa teriyaki, aguacate","A-C-F-G-N","cp"],
 [59,"Uramaki Dragon","Langostino* en tempura, aguacate, mayonesa, tobiko*, salsa teriyaki","A-C-F-G","p"],
 [60,"Uramaki Dragon New","Langostino* en tempura, salmón* flambeado, aguacate, mayonesa, tobiko*, salsa teriyaki","A-B-C-F-G","cp"],
 [62,"Uramaki Futo Ebiten","Langostinos* en tempura, arroz venere, mayonesa, pasta kataifi y salsa teriyaki","A-C-F-G","p"],
 [67,"Uramaki Salmon Plus","Salmón* a la plancha, philadelphia, aguacate recubierto de salmón* flambeado, pistacho, queso, sésamo y salsa teriyaki","A-B-E-H","cp"],
 [61,"Uramaki Fruit","Langostinos* en tempura, fresas, ensalada, arroz inflado, philadelphia, topping de fresa","A-C-E-F","p"]]);

M("Tartar","",0,[
 [129,"Tartar Black","Tartar de salmón* y arroz venere recubierto de aguacate, tempura de harina y salsa mango","A-B","c"],
 [128,"Tartar White","Tartar de salmón* y arroz recubierto de aguacate, tempura de harina y salsa teriyaki","A-B-G","c"]]);
M("Gunkan","Cada porción 2 piezas",0,[
 [107,"Gunkan Shake (2 pz)","Tartar de salmón*, mayonesa, copos de almendras","B-F-H","c"],
 [106,"Gunkan Tobiko (2 pz)","Huevo tobiko* de pez volador","B-G","c"]]);

M("Ura Roll","Cada porción 4 piezas",0,[
 [53,"Ura Roll Deluxe","Aguacate, philadelphia, mango, almendras, sésamo, salsa teriyaki","E-G-H-N","v"],
 [55,"Ura Roll Shake","Aguacate, philadelphia, salmón*, sésamo, cebollín","B-E-N","c"],
 [310,"Ura Roll Canyon Flambè","Tempura de langostino, aguacate, queso philadelphia flameado, cebolla frita, salsa teriyaki y arroz venus","A-C-B-E","p",1],
 [312,"Ura Roll Spicy Tori Flambè","Spicy tori, lechuga, philadelphia flameado y salsa sweet chilly","A-F-H-N-E","mh",1],
 [311,"Ura Roll Philadelphia Flambè","Salmón, aguacate, queso philadelphia flameado, salsa teriyaki","B-E","c",1]]);

M("Hosomaki","Cada porción 4 piezas",0,[
 [91,"Mangomaki (4 pz)","Salmón*, philadelphia, mango y salsa de mango","A-E","p"],
 [90,"Strawberry (4 pz)","Salmón*, philadelphia, fresa y topping de fresa","A-E","p"],
 [88,"Hot Roll (4 pz)","Tartar de salmón*, philadelphia, surimi*, salsa teriyaki, sésamo, cebollín","A-B-C-E-F-G-M","cp"],
 [89,"Shakefurai (4 pz)","Salmón*, philadelphia, salsa teriyaki, sésamo, cebollín","A-B-E-G-N","p"],
 [81,"Kanimaki","Surimi*","A-B-C-F-G","p"],[83,"Avomaki","Aguacate","","v"],
 [85,"Miuramaki","Salmón* a la plancha, spicy mayo","B-L-M-N","ph"],[82,"Tekkamaki","Atún*","B","c"],[84,"Shakemaki","Salmón*","B","c"],
 [87,"Futomaki Miura (5 pz)","Salmón* a la plancha, aguacate, salsa bearnesa, salsa teriyaki","A-B-F-G-M","p"],
 [86,"Futomaki Shake (5 pz)","Salmón*, philadelphia, pepino, salsa bearnesa, salsa teriyaki","B-E-F-G-M","c"]]);

M("Guabao","",0,[
 [194,"Guabao Spicy Tori","Relleno de pollo* en costra de almendras y pimentón, ensalada, pepino, tomate, spicy mayo, sésamo","A-E-F-G-H-M-N","mh"],
 [193,"Guabao Pork","Relleno de panceta de cerdo y verduras","N","m",1],
 [192,"Guabao Shake Delight","Relleno de salmón* rebozado, ensalada, tomate, pepino, salsa bearnesa, sésamo","A-B-E-F-G-N","p"]]);
M("Donburi","",0,[
 [274,"Donburi Gongbao Ebi","Arroz cubierto de langostinos* con verduras, cacahuetes, salsa poco picante","A-C-D-G-H-I","ph"],
 [276,"Donburi Ma Po Pork Spicy","Arroz cubierto de panceta de cerdo* picada, pimientos, cebolla, cebolleta, salsa poco picante","A-D-G","mh"],
 [275,"Donburi Sushiko Special","Arroz cubierto de ternera*, pollo*, langostinos*, calamares*, pimientos, bambú, zanahoria","A-C-D-G","pm"]]);
M("Onigiri","Cada porción 1 pieza",0,[
 [118,"Onigiri Shake (1 pz)","Salmón*, philadelphia, sésamo","B-E-M-N","c"],
 [119,"Onigiri Miura (1 pz)","Salmón* a la plancha, philadelphia, spicy mayo, sésamo","B-E-M-N","ph"],
 [120,"Onigiri Tuna (1 pz)","Atún en aceite de oliva, philadelphia, spicy mayo","B-E-M-N","ph"]]);

M("Dim-Sum","Cada porción 3 piezas",0,[
 [196,"Tagoji (3 pz)","Dumpling* de té matcha con verduras y bayas de goji al vapor","A-B-E-G","v"],
 [197,"Toga (3 pz)","Dumpling* de arroz venere (lleva carne) con calamar y langostinos cocido al vapor","A-C-D-G","p"],
 [201,"Shaomai Ebi (3 pz)","Dumpling* de langostinos (lleva carne) cocido al vapor","A-B-C-D-E-G","p"],
 [198,"Ebi Gyoza (3 pz)","Dumpling* de langostinos (lleva carne) y verduras cocido al vapor","A-C-E-G","p"],
 [273,"Shaomai Special (3 pz)","Dumpling* de langostinos (lleva carne) y calamar cocido al vapor","A-B-C-G","p"],
 [199,"Niku Gyoza (3 pz)","Dumpling* de carne cocido al vapor","A-G","m"],
 [200,"Niku Yaki Gyoza (3 pz)","Dumpling* de carne cocido a la plancha","A-G","m"]]);
M("Ramen","",0,[
 [315,"Ramen Pork","Ramen con panceta de cerdo, brote de soja y cebolleta","A-G","m",1],
 [314,"Ramen Beef","Ramen con ternera, brote de soja y cebolleta","A-G","m",1]]);

M("Sushi Mixto","",0,[
 [131,"Shake Mix","3 hosomaki, 4 uramaki, 3 nigiri","","c"],[132,"Maki Mixto","4 uramaki, 3 hosomaki","","cp"],
 [135,"Hosomaki Mixto","9 hosomaki","","cp"],[133,"Sushi Mixto","3 hosomaki, 4 uramaki, 3 nigiri","","cp"],
 [271,"Sushikotto","4 hosomaki shakefurai, 3 miuramaki, 4 uramaki ebitem","","p"],
 [137,"Uramaki Mixto","8 piezas","","cp"],[138,"Nigiri Mixto","5 nigiri","","cp"]]);

M("Poke","",0,[
 [317,"Poke Shake","Arroz, salmón, edamame, aguacate, goma wakame, pasta kataifi, salsa poke","A-B","c",1],
 [318,"Poke Sea Fresh","Arroz, atún, salmón, aguacate, goma wakame, mango, salsa ponzu","A-B","c",1],
 [316,"Poke Maguro","Arroz, atún, piña, aguacate, cebolla frita y salsa teriyaki","A-B","c",1]]);

M("Primeros Platos","Yaki Udon",0,[
 [161,"Yaki Udon Yasai","Noodles con verduras","A-G","v"],[162,"Yaki Udon Tori","Noodles con pollo* y verduras","A-F-G","m"],
 [163,"Yaki Udon Gyu","Noodles con ternera* y verduras, un poco picante","A-F-G","mh"],[164,"Yaki Udon Kaisen","Noodles con marisco*","A-B-C-D-F-G","p"]]);
M("Primeros Platos","Yaki Soba",0,[
 [165,"Yaki Soba Kaisen","Espaguetis de trigo sarraceno con marisco* y huevo","A-B-C-D-F-G","p"],
 [166,"Yaki Soba Tori","Espaguetis de trigo sarraceno con pollo*, verduras y huevo","A-F-G","m"],
 [167,"Yaki Soba Yasai","Espaguetis de trigo sarraceno con verduras y huevo","A-F-G","v"]]);
M("Primeros Platos","Arroz Venere",0,[
 [168,"Arroz Venere con Verduras","Arroz venere con verduras y huevo","A-F","v"],[169,"Arroz Venere con Marisco","Arroz venere con marisco* y huevo","A-B-C-D-F","p"]]);
M("Primeros Platos","Fideos de Soja",0,[
 [176,"Fideos de Soja Gyu","Con ternera*, verduras y huevo, un poco picante","A-F-G","mh"],[177,"Fideos de Soja Tori","Con pollo*, verduras y huevo","A-F-G","m"],
 [178,"Fideos de Soja Yasai","Con verduras y huevo","A-F-G","v"],[179,"Fideos de Soja Kaisen","Con marisco*, verduras y huevo","A-B-C-F-G","p"]]);
M("Primeros Platos","Fideos de Arroz",0,[
 [180,"Fideos de Arroz Yasai","Con verduras y huevo","A-F-G","v"],[183,"Fideos de Arroz Kaisen","Con marisco*, verduras y huevo","A-B-C-F-G","p"],
 [181,"Fideos de Arroz Tori","Con pollo*, verduras y huevo","A-F-G","m"],[182,"Fideos de Arroz Gyu","Con ternera*, verduras y huevo, un poco picante","A-F-G","mh"]]);
M("Primeros Platos","Yaki Meshi",0,[
 [170,"Yaki Meshi Yasai","Arroz con verduras y huevo","A-F-G","v"],[171,"Yaki Meshi Tori","Arroz con pollo*, verduras y huevo","A-F-G","m"],
 [172,"Yaki Meshi Gyu","Arroz con ternera*, verduras y huevo, un poco picante","A-F-G","mh"],[173,"Yaki Meshi Kaisen","Arroz con marisco* y huevo","A-B-C-D-F-G","p"],
 [174,"Yaki Meshi Curry Tori","Arroz con pollo*, verduras, salsa curry y huevo","A-F-G","m"],[272,"Arroz Tres Delicias","Arroz con jamón cocido, guisantes, panceta marinada y huevo","A-F","m"]]);

M("Teppanyaki y Wok","",0,[
 [241,"Ternera Picante","Ternera*, pimientos, cebollas, salsa picante","A-F-G","mh"],[221,"Shiromi Yaki","Pescado blanco* a la plancha, cebolleta","B","p"],
 [237,"Gongbao Ebi","Langostinos* con verduras, cacahuetes, salsa poco picante","C-F-H-I","ph"],[222,"Yakitori","Pincho de pollo* a la plancha con salsa teriyaki","F-G","m"],
 [233,"Verduras Mixta","Verduras salteadas en el wok","","v"],[281,"Lemon Tori","Pollo* en salsa limón","F","m"],
 [230,"Curry Tori","Wok de pollo* con salsa de curry","A-E-F-M","m"],[238,"Cerdo Agridulce","Cerdo* rebozado, manzana, piña, pimientos, salsa agridulce","A","m"],
 [245,"Pollo con Bambú y Setas","Pollo*, bambú y setas","A-D-F-G","m"],[242,"Langostinos con Bambú y Setas","Langostinos*, bambú y setas","A-C-D-F-G-N","p"],
 [283,"Ternera con Bambú y Setas","Ternera*, bambú y setas","A-D-F-G-N","m"],[232,"Pollo con Almendras","Pollo*, almendras","A-F-G-H","m"],
 [229,"Calamar y Langostinos con Sal y Pimienta","Calamar*, langostinos*, pimientos, jengibre y cebolleta","C-D-F","p"],
 [235,"Ternera con Verduras","Ternera* salteada con verduras","A-F-G","m"],[239,"Gongbao Tori","Wok de pollo* (lleva cacahuetes) con salsa gongbao poco picante","F-H-I","mh"],
 [226,"Gyu Yaki","Filete de ternera* con salsa de soja y mantequilla","A-E-G","m"]]);

M("Special Sushi","",1,[
 [76,"Carpaccio Flambeado Mixta","Carpaccio flameado mixta de salmón*, lubina* y langostino* en salsa ponzu y sésamo","B-C-G-N","c"],
 [77,"Carpaccio Mixta","Carpaccio de salmón*, lubina* y atún* en salsa ponzu y sésamo","B-G-N","c"],
 [113,"Carpaccio de Pulpo","Carpaccio de pulpo* en salsa ponzu y sésamo","B-G-N","p"],[136,"Sashimi Mixto","9 piezas de sashimi","","c"],
 [130,"Tartar Mango Shake","Tartar de salmón*, mango, aguacate, arroz inflado, pasta kataifi, salsa mango","A-B","c"],
 [126,"Tartar de Salmón","Tartar de salmón* marinado con aguacate, salsa ponzu, mayonesa, sésamo y pasta kataifi","A-B-F-G-N","c"],
 [127,"Tartar de Atún","Tartar de atún* marinado con aguacate, salsa ponzu, mayonesa, aceite de sésamo y pasta kataifi","A-B-F-G-N","c"],
 [101,"Sashimi Shake (5 pz)","Salmón*","B","c"],[102,"Sashimi Maguro (5 pz)","Atún*","B","c"],[104,"Sashimi Shiromi (5 pz)","Lubina*","B","c"],
 [103,"Sashimi Tako (5 pz)","Pulpo*","D","p"],
 [109,"Gunkan Shake Roll (2 pz)","Gunkan envuelto en salmón* con tartar de salmón*, arroz y cebolletas","B","c"],
 [110,"Gunkan Maguro Roll (2 pz)","Gunkan envuelto en atún* con tartar de atún*, arroz y cebolletas","B","c"],
 [134,"Susalovers","3 hosomaki, 4 uramaki, 2 nigiri, 5 sashimi","","cp"]]);

M("Special Cooked","",1,[
 [308,"Uramaki Black Dragon","Arroz venus, tempura de langostino, aguacate, mayonesa, tobiko y salsa teriyaki","A-C-F-B","p"],
 [306,"Uramaki Black Dragon New","Arroz venus, tempura de langostino, salmón flambeado, aguacate, mayonesa, tobiko y salsa teriyaki","A-B-C-F","cp",1],
 [63,"Uramaki Black Ebiten","Rollo de arroz venere con langostino* en tempura cubierto de salmón*, almendras y salsa de rúcula","A-B-F-H","pc"],
 [319,"Shakeroll Yasai","Pepino, philadelphia, salmón y sésamo","B-E-N","c",1],
 [320,"Shakeroll Ebi","Tempura de langostino, philadelphia, salsa teriyaki, pasta kataifi, salmón flambeado","B-A-C","cp",1],
 [227,"Langostino al Wok Sal y Pimienta","Langostinos*, ajos y cebolleta","B","p"],[223,"Ebi Kushi","Pincho de langostinos* a la plancha con salsa teriyaki","C-G","p"],
 [225,"Shake Teriyaki","Salmón* a la plancha","B-F","p"],[224,"Ebi Yaki","Langostinos* a la plancha","C","p"],
 [323,"Meat Wok","Wok de pollo, ternera, setas, repollo","A","mh",1],
 [324,"Fish Wok","Wok de gambas, sepia, surimi, setas, repollo y salsa picante","A-C","ph",1],
 [305,"Takoyaki (2 pz)","Albóndigas rellenas de pulpo","A-C","p",1]]);

D("Dolci","",false,[
 ["Sushi Choco Strawberry (4 pz)","Sushi relleno de nutella y fresas","E-G-H",6],["Sushi Choco Banana (4 pz)","Sushi relleno de nutella y bananas","E-G-H",6],
 ["Piña Fresca","","",4.5],["Fresas con Chocolate","","E",6],["Suflé de Chocolate","Con helado de té verde","A-E-F-G",6.5],
 ["Helado de Coco Relleno","","A-E-F-G-H",5],["Helado de Limón Relleno","","A-E-F-G-H",5],
 ["Helado","Té verde, vainilla, limón o café","E-F",4],["Sorbete de Limón","","E",4],["Sorbete de Café","","E",4],
 ["Waffle","Gofre con helado","A-F-G",6],["Coco Dulce","Dulce de coco frito","",5,1],["Helado Frito","Helado frito","",5,1],
 ["Mochi (2 pz)","Bola de arroz glutinoso. 2 gustos a elegir: fresa, mango, vainilla, té verde, coco","A",5,1],
 ["Sweet Dim Sum Tris","Empanadas de arroz glutinoso con relleno de café crujiente, pistacho y avellana","A-E",6,1],
 ["Maki Sensation","Mousse sabor almendra, coco y chocolate","E-F-G-H-I-N",6],["Nigiri Tropical","Mousse de arroz de leche recubierto de lima, jengibre y exótico","E-H",6],
 ["Temaki Fruit Party","Crepes rellenas de mousse de frambuesas, limón y pistacho","E-F-H",6],
 ["Black Forest Rolls","Bizcocho de chocolate con sirope de cereza y relleno de crema","A-E",6,1],
 ["Cheese Cake Fantasy","Tarta de cheese cake a gusto de té verde, cereza y fruta de la pasión","A-E",6,1]]);
D("Baby","Y para los más peques",false,[
 ["Twitty – Fior di Latte","","A-E-F-G-H",5],["Man in Black – Vanilla","","A-E-F-G-H",5],["Hip Hop – Fresa","","A-E-F-G-H",5],["Cip – Chocolate","","A-E-F-G-H",5]]);

D("Bebidas y cervezas","Bebidas",true,[
 ["Agua","","",2.8],["Agua con Gas","","",2.8],["Coca-Cola","","",3],["Coca-Cola Zero","","",3],["Fanta","","",3],["Sprite","","",3],
 ["Estathé Limón","","",3],["Estathé Melocotón","","",3],["Nestea Limón","","",3],["Aquarius","","",3],["Té Verde","","",2.6],["Infusión","","",2]]);
D("Bebidas y cervezas","Zumos de fruta",true,[["Zumo de Naranja","","",3],["Zumo de Melocotón","","",3],["Zumo de Piña","","",3]]);
D("Bebidas y cervezas","Cervezas",true,[
 ["Cerveza Botella","","",3.2],["Cerveza Botella 0,0","","",3.2],["Radler","","",3.2],
 ["Sapporo","La marca de cerveza más antigua de Japón. Muy baja fermentación, ligeramente amarga, con aroma a cereales y almendras.","",4],
 ["Asahi","Dorada y seca en boca gracias a su filtración en frío, con un toque a arroz. Combina a la perfección con sushi.","",4]]);
D("Bebidas y cervezas","Café, licores y sake",false,[
 ["Café Solo","","",1.5],["Cortado","","",1.7],["Café con Leche","","",1.8],["Café Americano","","",1.8],["Café Ginseng","","",1.8],
 ["Carajillo","","",2.8],["Trifásico","","",2.8],["Sake","","",3],["Sake Dulce","","",3],["Whisky","","",3],["Coñac","","",3],["Vodka","","",3],["Licores","","",3]]);

D("Los vinos","Vinos blancos",true,[
 ["Vino Blanco (copa)","","",3],["Vino Blanco de la Casa","","",10.95],["Castillo Monjardín Chardonnay","D.O. Navarra","",12.95],["Gilda Verdejo","D.O. Rueda","",13.95],
 ["Apertas Godello","D.O. Monterrei","",14.95],["Bicos Albariño","D.O. Rías Baixas","",15.95],["José Pariente Verdejo","D.O. Rueda","",17.95],
 ["Blanc Pescador","D.O. Agulla","",10.95],["Viña Sol","D.O. Cataluña","",14.95],["Perro Verde","D.O. Rueda","",17.95],["Viña Esmeralda","D.O. Penedés","",15.95],
 ["Sumarocca","D.O. Penedés","",15.95],["Abadía San Campio Albariño","D.O. Rías Baixas","",16.95],
 ["Terlano DOC “Nova Domus”","Terlan (Alto Adige). Mineral, casi salado, cremoso y con cuerpo, con un final muy largo.","",72.95]]);
D("Los vinos","Vinos tintos",true,[
 ["Vino Tinto (copa)","","",3],["Vino Tinto de la Casa","","",10.95],["Sangría Tinto 1 L","","",14.95],["Finca Resalso","D.O. Ribera del Duero","",14.95],
 ["Sierra Cantabria","D.O. Rioja","",15.95],["Coto Crianza","D.O. Rioja","",15.95],["Marqués de Cáceres","D.O. Rioja","",15.95],["Ramon Bilbao","D.O. Rioja","",14.95],
 ["Honoro Vera","D.O. Calatayud","",12.95],["Barba Azul Tabernet","D.O. Cádiz","",15.95],["Cune","D.O. Rioja","",15.95],
 ["Brunello di Montalcino DOCG – Banfi","Toscana. Elegante y potente, síntesis perfecta entre tradición y modernidad.","",60.95]]);
D("Los vinos","Vinos rosados",true,[
 ["Vino Rosado (copa)","","",3],["Vino Rosado de la Casa","","",10.95],["Cresta Rosa","D.O. Agulla","",10.95],["Mateus Rosé","Alentejo","",12.95],["Lambrusco","","",10.95]]);
D("Los vinos","Cavas y Franciacorta",true,[
 ["Cava (copa)","","",3],["Visiega Brut","","",10.95],["Sangría de Cava 1 L","","",15.95],["Cava de la Casa","","",16.95],["Anna de Codorníu","","",16.95],
 ["Agusti Torelló Selec. Sumille","","",16.95],["Franciacorta DOCG “Cuvée Prestige” – Cà del Bosco","","",50.95],
 ["Franciacorta Cuvée Prestige Rosé – Cà del Bosco","","",65.95],
 ["Trento DOC “Maximum” Blanc de Blancs – Ferrari","Método clásico de gran finura expresiva, para los amantes del Chardonnay.","",45.95]]);

export const PLATOS = L;
export const CATEGORIAS = [...new Set(L.map(p => p.category))];
