# Petit Patisserie · Lista de carga de prueba

Precios en ARS según las cartas de octubre de 2026. Las fechas corresponden al cronograma de carga de 2026. Confirmar vigencia comercial antes de publicar.

**246 fichas con precio** distribuidas en 10 fechas.

## Instrucciones para Codex

- Cargar en el entorno de prueba. Revisar los modelos, controladores y los registros existentes del repositorio antes de construir el payload. Usar `title`, `ephitet` y `prize` con las grafías documentadas. Guardar en `prize` el precio de lista de la tabla como número entero en pesos.
- `category` es un arreglo de ObjectId. La documentación declara `tipo` y `subType` como arreglos de strings. Verificar si la implementación usa nombres o IDs serializados. Reutilizar la taxonomía actual cuando corresponda. La jerarquía propuesta es Pastelería → familia de cada bloque y Cafetería → familia de cada bloque. Categoría usa `name` y `types`, tipo usa `typeName` y `subTypes`, subtipo usa `subTypeName`.
- Usar títulos que incluyan la presentación cuando cambia el precio. Resolver duplicados por familia y título completo antes de insertar. Hacer una simulación y comprobar una muestra en catálogo y carrito.
- El precio en efectivo es referencia comercial. El modelo documenta un solo precio. Conservar el efectivo en esta guía hasta definir su aplicación en el checkout. El guion largo indica que Café publica un solo precio.
- Las fechas son de carga. No hay campo de publicación programada documentado. Usar `isPromotion` para las promos del café. Completar fotos, stock, cantidad y tiempos solo con datos o valores válidos del proyecto. No asumir stock a partir de la carta.
- Las opciones de personalización que no cambian el precio pueden describirse en `ephitet`. Si el carrito no admite capturarlas, verificar cómo las recibe el comercio antes de habilitar la compra. Esto aplica en particular a la letra o número y a los rellenos de torta.

## 27/11 · Tortas brownies

Brownies enteros de 26 cm, con dulce de leche. Rinden más de 16 porciones. Brownie Fresa figura como estacional.

### Tortas brownies

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| BROWNIE CLÁSICO | 39100 | 35200 |
| BROWNIE CAFÉ INTENSO | 46800 | 42100 |
| BROWNIE OREO | 47550 | 42800 |
| BROWNIE CHOCOTORTA | 39150 | 35200 |
| BROWNIE BANANA SPLIT | 39600 | 35600 |
| BROWNIE LIMÓN | 39750 | 35800 |
| BROWNIE CACAO AMARGO 70% | 45900 | 41300 |
| BROWNIE DOBLE OREO | 47100 | 42400 |
| BROWNIE CANDY | 55850 | 50300 |
| BROWNIE KIT KAT | 45500 | 41000 |
| BROWNIE NUTELLA FERRERO | 58200 | 52400 |
| BROWNIE CHEESECAKE | 44800 | 40300 |
| BROWNIE PATAGONIA | 45600 | 41000 |
| BROWNIE CUARTETO | 55250 | 49700 |
| BROWNIE FRANUI | 50600 | 45500 |
| BROWNIE FRAMBUESA | 52250 | 47000 |
| BROWNIE PATAGONIA OREO | 51150 | 46000 |
| BROWNIE KINDER | 68000 | 61200 |
| BROWNIE FRESA | 47050 | 42300 |

## 02/12 · Clásicas y postres fríos

Se interpretó «clásicas» como la sección Tartas y «postres fríos» como Frozen Mousse. Los potes individuales están en el lote del 07/12. Tartas de 24–28 cm y postres fríos de 24 cm según sus secciones, con rendimiento de más de 16 porciones.

### Clásicas

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| TARTA DE COCO | 31100 | 28000 |
| TARTA LEMON PIE | 32850 | 29600 |
| TARTA CABSHA | 34850 | 31400 |
| TARTA DE DURAZNO | 33050 | 29700 |
| RICOTA Y DULCE DE LECHE | 36150 | 32500 |
| RICOTA ¨SILVANA¨ (SIN DDL) | 33950 | 30600 |
| KEY LIME PIE | 44800 | 40300 |
| CRUMBLE DE MANZANA | 42750 | 38500 |
| ROGEL XXL | 45850 | 41300 |
| TORTA OREO | 57000 | 51300 |
| TARTA DE FRUTILLAS | 38200 | 34400 |

### Postres fríos

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| MOUSSE MARACUYÁ | 55350 | 49800 |
| LEMON WHITE | 50400 | 45400 |
| MOUSSE DE CHOCOLATE | 58500 | 52700 |
| MOUSSE PATAGONICA | 57000 | 51300 |
| MOUSSE DURAZNO | 56000 | 50400 |
| TIRAMISÚ | 54800 | 49300 |
| CAKE PAVLOVA | 51650 | 46500 |
| CHEESECAKE FRUTOS ROJOS | 56000 | 50400 |
| CHEESECAKE PISTACHO | 70750 | 63700 |
| MOUSSE NARANJA | 61550 | 55400 |
| CHOCOTORTA | 62650 | 56400 |
| CHOCOREO | 70750 | 63700 |
| CHEESECAKE FRESA | 57250 | 51500 |

## 04/12 · Tortas rellenas y especiales

Rellenas: bizcochuelo húmedo de vainilla o chocolate con dos rellenos a elección. Opciones: Oreo, frambuesa, chantilly, moca, chocolate, dulce de leche, maracuyá, limón, limón cocado, Nutella, dulce de leche con nuez, con chips o con merengue. 2,5 kg rinde unas 20 porciones y 3,5 kg unas 30. Especiales enteras: 24 cm de diámetro, 11 cm de alto, más de 16 porciones.

### Tortas rellenas

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| Torta rellena 2,5 kg · DECO COPITOS DE CREMA | 79000 | 71100 |
| Torta rellena 2,5 kg · DECO COPITOS DE CREMA Y DRIP | 86500 | 77900 |
| Torta rellena 2,5 kg · DECO KINDER BOOM | 127500 | 114750 |
| Torta rellena 2,5 kg · DECO CON DRIP Y FRANUI | 95250 | 85700 |
| Torta rellena 3,5 kg · DECO COPITOS DE CREMA | 110600 | 99500 |
| Torta rellena 3,5 kg · DECO COPITOS DE CREMA Y DRIP | 121100 | 109000 |
| Torta rellena 3,5 kg · DECO KINDER BOOM | 178500 | 160650 |
| Torta rellena 3,5 kg · DECO CON DRIP Y FRANUI | 133350 | 120000 |

### Tortas especiales

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| TORTA MATILDA | 76050 | 68400 |
| TORTA RED VELVET | 67650 | 60900 |
| TORTA CARROT CAKE | 67650 | 60900 |

## 07/12 · Shots y potes

Cada presentación tiene su propio precio. Los potes de postre individual son del doble del tamaño de un shot.

### Shots take away (plástico)

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| SHOT APOLO · plástico | 3000 | 2700 |
| SHOT CREMA MOCA · plástico | 3600 | 3200 |
| SHOT PATAGONIA · plástico | 3400 | 3100 |
| SHOT BROWNIE CLÁSICO · plástico | 3000 | 2700 |
| SHOT MOUSSE MARACUYÁ · plástico | 3300 | 3000 |
| SHOT SUSPIRO LIMEÑO · plástico | 3100 | 2800 |
| SHOT TIRAMISÚ · plástico | 3300 | 3000 |
| SHOT CHEESECAKE · plástico | 3600 | 3200 |
| SHOT CREMA NUTELLA · plástico | 4300 | 3900 |
| SHOT CHOCOTORTA · plástico | 3200 | 2900 |
| SHOT MOUSSE LIMÓN · plástico | 3600 | 3200 |
| SHOT CHOCOTODDY · plástico | 3300 | 3000 |
| SHOT OREO CAKE · plástico | 3900 | 3500 |
| SHOT BROWNIE FRANUI · plástico | 4000 | 3600 |
| SHOT PISTACHO · plástico | 4400 | 4000 |
| SHOT PLASTICO FRUTILLA CON CREMA | 3600 | 3200 |

### Shots eventos (acrílico)

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| SHOT APOLO · acrílico | 3500 | 3200 |
| SHOT CREMA MOCA · acrílico | 4000 | 3600 |
| SHOT PATAGONIA · acrílico | 3700 | 3300 |
| SHOT BROWNIE CLÁSICO · acrílico | 3300 | 3000 |
| SHOT MOUSSE MARACUYÁ · acrílico | 3600 | 3200 |
| SHOT SUSPIRO LIMEÑO · acrílico | 3600 | 3200 |
| SHOT TIRAMISÚ · acrílico | 3600 | 3200 |
| SHOT CHEESECAKE · acrílico | 4000 | 3600 |
| SHOT CREMA NUTELLA · acrílico | 4600 | 4100 |
| SHOT CHOCOTORTA · acrílico | 3600 | 3200 |
| SHOT MOUSSE LIMÓN · acrílico | 3900 | 3500 |
| SHOT CHOCOTODDY · acrílico | 3600 | 3200 |
| SHOT OREO CAKE · acrílico | 4200 | 3800 |
| SHOT BROWNIE FRANUI · acrílico | 4300 | 3900 |
| SHOT PISTACHO · acrílico | 4800 | 4300 |
| SHOT ACRILICO FRUTILLA CON CREMA | 3850 | 3500 |

### Potes de postre individual

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| POSTRE APOLO · pote | 5600 | 5000 |
| POSTRE CREMA MOCA · pote | 6600 | 5900 |
| POSTRE PATAGONIA · pote | 6700 | 6000 |
| POSTRE BROWNIE CLÁSICO · pote | 5450 | 4900 |
| POSTRE MOUSSE MARACUYÁ · pote | 6600 | 5900 |
| POSTRE SUSPIRO LIMEÑO · pote | 4600 | 4100 |
| POSTRE TIRAMISÚ · pote | 6850 | 6200 |
| POSTRE CHEESECAKE · pote | 6450 | 5800 |
| POSTRE CREMA NUTELLA · pote | 6600 | 5900 |
| POSTRE CHOCOTORTA · pote | 6000 | 5400 |
| POSTRE MOUSSE LIMÓN · pote | 6900 | 6200 |
| POSTRE CHOCOTODDY · pote | 6700 | 6000 |
| POSTRE OREO CAKE · pote | 7200 | 6500 |
| POSTRE BROWNIE FRANUI · pote | 5750 | 5200 |
| POSTRE PISTACHO · pote | 7500 | 6800 |
| POTE TAKE AWAY FRUTILLA CON CREMA | 5950 | 5400 |

## 10/12 · Petit four

La carta fija un mínimo de 5 unidades por variedad, en múltiplos de 5. La columna `prize` corresponde a un pack de cinco. El precio base unitario se conserva entre paréntesis en el nombre de referencia de la tabla. Para `title`, usar el nombre más «pack x5» y omitir el paréntesis. Las cantidades del carrito representan packs.

### Petit four para mesas dulces

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| POP CAKE · pack x5 (unidad: 2900 lista / 2600 efectivo) | 14500 | 13000 |
| COVERED OREO · pack x5 (unidad: 2750 lista / 2500 efectivo) | 13750 | 12500 |
| CAKE SICLE · pack x5 (unidad: 4650 lista / 4200 efectivo) | 23250 | 21000 |
| MUFFIN CON BUTTER · pack x5 (unidad: 2550 lista / 2300 efectivo) | 12750 | 11500 |
| MACARONS · pack x5 (unidad: 5600 lista / 5000 efectivo) | 28000 | 25000 |
| TRUFAS · pack x5 (unidad: 1200 lista / 1100 efectivo) | 6000 | 5500 |
| ALFAJORCITO MAICENA · pack x5 (unidad: 1100 lista / 1000 efectivo) | 5500 | 5000 |
| ALFAJORCITO MIEL · pack x5 (unidad: 1100 lista / 1000 efectivo) | 5500 | 5000 |
| ALFAJORCITO GLASÉ · pack x5 (unidad: 1100 lista / 1000 efectivo) | 5500 | 5000 |
| ALFAJORCITO BROWNIE · pack x5 (unidad: 1100 lista / 1000 efectivo) | 5500 | 5000 |
| ALFAJORCITO RON · pack x5 (unidad: 1100 lista / 1000 efectivo) | 5500 | 5000 |
| ALFAJORCITO PISTACHO · pack x5 (unidad: 2000 lista / 1800 efectivo) | 10000 | 9000 |
| ALFAJORCITO DE NUEZ · pack x5 (unidad: 2000 lista / 1800 efectivo) | 10000 | 9000 |
| NUECES RELLENAS · pack x5 (unidad: 1750 lista / 1600 efectivo) | 8750 | 8000 |
| CONITO BROWNIE · pack x5 (unidad: 2200 lista / 2000 efectivo) | 11000 | 10000 |
| PETIT FOUR LEMON PIE · pack x5 (unidad: 1350 lista / 1200 efectivo) | 6750 | 6000 |
| PETIT FOUR CRUMBLE DE MANZANA · pack x5 (unidad: 1850 lista / 1700 efectivo) | 9250 | 8500 |
| PETIT FOUR BROWNIE ALPINO · pack x5 (unidad: 1550 lista / 1400 efectivo) | 7750 | 7000 |
| PETIT FOUR ROGELITO · pack x5 (unidad: 1550 lista / 1400 efectivo) | 7750 | 7000 |
| PETIT FOUR KEY LIME PIE · pack x5 (unidad: 1650 lista / 1500 efectivo) | 8250 | 7500 |
| PETIT FOUR CABSHA · pack x5 (unidad: 1750 lista / 1600 efectivo) | 8750 | 8000 |
| PETIT FOUR CRUMBLE DE COCO · pack x5 (unidad: 1600 lista / 1400 efectivo) | 8000 | 7000 |
| PETIT FOUR MANJARATE · pack x5 (unidad: 2300 lista / 2100 efectivo) | 11500 | 10500 |
| PETIT FOUR MARACUYA · pack x5 (unidad: 2050 lista / 1800 efectivo) | 10250 | 9000 |
| PETIT FOUR CHEESECAKE · pack x5 (unidad: 2200 lista / 2000 efectivo) | 11000 | 10000 |
| PETIT FOUR BROWNIE FRANUI · pack x5 (unidad: 2950 lista / 2700 efectivo) | 14750 | 13500 |
| PETIT FOUR PISTACHO · pack x5 (unidad: 2650 lista / 2400 efectivo) | 13250 | 12000 |
| PETIT FOUR FRUTILLA CON CREMA · pack x5 (unidad: 2650 lista / 2400 efectivo) | 13250 | 12000 |

## 14/12 · Budines y alfajores

Presentaciones de la carta Café. La promo del café indica porción de budín. Confirmar si la clienta también quiere vender budines enteros y su precio.

### Budines

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| Budín de naranja con glasé y cascaritas | 4500 | — |
| Budín de vainilla con chips y ganache de chocolate | 4500 | — |
| Budín de limón con amapolas y glasé | 4500 | — |
| Budín de banana con chocolate negro y nueces | 4500 | — |
| Budín de coco con chocolate blanco y almendras | 4500 | — |

### Alfajores

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| Alfajor de maicena | 4100 | — |
| Alfajor semiamargo | 4300 | — |
| Alfajor de pistacho | 6400 | — |
| Alfajor de nuez | 6000 | — |

## 16/12 · Sin TACC y keto

Presentaciones según Café. Mantener la etiqueta «low carb y libre de gluten» del lingote de pistacho.

### Sin TACC

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| Tortita con jamón y queso sin TACC | 4500 | — |
| Alfajor de maicena sin TACC | 7500 | — |
| Alfajor de chocolate sin TACC | 7500 | — |
| Medialuna con jamón y queso sin TACC | 5900 | — |
| Tartín Cabsha sin TACC | 13500 | — |
| Lemon Pie sin TACC | 13500 | — |
| Marquise con merengue y dulce de leche sin TACC | 13500 | — |
| Mini cheesecake sin TACC | 14600 | — |
| Pebete de jamón y queso sin TACC | 15000 | — |

### Atípico

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| Carrot Cake libre de gluten y keto | 13500 | — |
| Lingote de pistacho low carb y libre de gluten | 12500 | — |
| Torta Matilda libre de gluten y keto | 12500 | — |

## 18/12 · Number cakes

Base a elección según producto, dulce de leche y crema chantilly. Una pieza de 22 cm rinde unas 10 porciones. Dos números de 22 cm o una pieza de 33 cm rinden unas 20. Fresa figura como decoración de temporada.

### Number cake Sableé

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| Number Cake Sableé · 22 cm · CHOCOLATINES | 36550 | 32900 |
| Number Cake Sableé · 22 cm · FRUTOS ROJOS | 35750 | 32200 |
| Number Cake Sableé · 22 cm · FRANUI | 42600 | 38300 |
| Number Cake Sableé · 22 cm · KINDER | 48000 | 43200 |
| Number Cake Sableé · 2 números de 22 cm · CHOCOLATINES | 64100 | 57700 |
| Number Cake Sableé · 2 números de 22 cm · FRUTOS ROJOS | 64100 | 57700 |
| Number Cake Sableé · 2 números de 22 cm · FRANUI | 73050 | 65700 |
| Number Cake Sableé · 2 números de 22 cm · KINDER | 85000 | 76500 |
| Number Cake Sableé · 33 cm · CHOCOLATINES | 50750 | 45700 |
| Number Cake Sableé · 33 cm · FRUTOS ROJOS | 50750 | 45700 |
| Number Cake Sableé · 33 cm · FRANUI | 65650 | 59100 |
| Number Cake Sableé · 33 cm · KINDER | 75000 | 67500 |
| NUMBER 22 CM SABLEE FRESA | 35850 | 32300 |
| 2 NUMBER 22 CM SABLEE FRESA | 65000 | 58500 |
| NUMBER 33 CM SABLEE FRESA | 51550 | 46400 |

### Number cake Brownie

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| Number Cake Brownie · 22 cm · CHOCOLATINES | 42450 | 38200 |
| Number Cake Brownie · 22 cm · FRUTOS ROJOS | 41800 | 37600 |
| Number Cake Brownie · 22 cm · FRANUI | 46300 | 41700 |
| Number Cake Brownie · 22 cm · KINDER | 52000 | 46800 |
| Number Cake Brownie · 2 números de 22 cm · CHOCOLATINES | 73950 | 66600 |
| Number Cake Brownie · 2 números de 22 cm · FRUTOS ROJOS | 68550 | 61700 |
| Number Cake Brownie · 2 números de 22 cm · FRANUI | 77550 | 69800 |
| Number Cake Brownie · 2 números de 22 cm · KINDER | 93000 | 83700 |
| Number Cake Brownie · 33 cm · CHOCOLATINES | 58950 | 53100 |
| Number Cake Brownie · 33 cm · FRUTOS ROJOS | 54450 | 49000 |
| Number Cake Brownie · 33 cm · FRANUI | 70000 | 63000 |
| Number Cake Brownie · 33 cm · KINDER | 80000 | 72000 |
| NUMBER 22 CM BROWNIE FRESA | 42600 | 38300 |
| 2 NUMBER 22 CM BROWNIE FRESA | 69450 | 62500 |
| NUMBER 33 CM BROWNIE FRESA | 54900 | 49400 |

## 21/12 · Mini cakes

La carta ofrece cheesecake de frutos rojos o maracuyá al mismo precio. Se listan por separado para identificar el sabor en el carrito.

### Mini cakes

| Producto o presentación | Lista / `prize` | Efectivo |
|---|---:|---:|
| Mini Coco | 9600 | — |
| Mini Rogel | 9600 | — |
| Mini Cabsha | 9600 | — |
| Mini Brownie clásico | 9600 | — |
| Mini Oreo Cake | 9600 | — |
| Mini Cake Kinder | 9600 | — |
| Mini Lemon Pie | 9600 | — |
| Mini Crumble de manzana | 9600 | — |
| Mini Key Lime Pie | 9600 | — |
| Mini Pavlova | 10100 | — |
| Mini Cheesecake de frutos rojos | 10100 | — |
| Mini Cheesecake de maracuyá | 10100 | — |
| Mini Brownie Franui | 10100 | — |
| Mini Brownie frutos rojos | 10100 | — |
| Mini Cake pistacho | 10100 | — |

## 23/12 · Promos de café y cafetería

La carta Café publica un precio por producto. Confirmar cuáles se venderán en línea y cuáles son exclusivos del salón. Tarde de Té queda pendiente de precio y reserva previa. Los extras dependen de la compra de bebida o promo, por lo que se deben tratar como adicionales cuando el flujo lo permita.

### Promos de café

| Producto | Lista / `prize` | Detalle para `ephitet` |
|---|---:|---|
| La Croisette | 8500 | Café o té con dos tortitas raspadas, dos croissants, una porción de budín o un alfajor. Vaso de jugo extra 1200. |
| Bonjour | 12300 | Café o té, jugo y dos tortitas raspadas con manteca o queso crema y dulce a elección. |
| Louvre | 11600 | Café o té, jugo y dos tostadas con queso crema o manteca y dulce casero. Opción pan de salvado. |
| Montmartre | 12500 | Café o té, jugo y plato de frutas con miel, frutos secos y coco o ensalada de frutas. |
| Croissant à la crème | 16300 | Café o té, jugo y flat croissant con dulce de leche, chantilly y frutos rojos. |
| Gâteau | 15000 | Café o té, jugo y mini cake a elección. |
| Oh Lala Paris | 15500 | Café o té, jugo y cuatro waffles con chantilly, frutos rojos y Nutella. |
| Versalles | 15400 | Café o té, jugo y yogur casero con frutas, granola, coco y miel. |
| La Madeleine | 15900 | Café o té, jugo y tostada francesa con banana flambeada, kiwi, frutos rojos y frutos secos. Miel opcional 600. |
| Mon Amour | 16300 | Café o té, jugo y cuatro pancakes con chantilly, peras, manzanas, nueces y ganache. |
| Saint Tropez | 18500 | Café o té, jugo y producto sin TACC a elección según carta. |
| Lyon | 18500 | Café o té, jugo y tostada vegana salada. |
| Notre Dame | 14000 | Café o té, jugo y dos medialunas con jamón y queso. |
| Croque Madame | 15700 | Café o té, jugo y sándwich con bechamel, jamón, queso y huevo frito. |
| Je t’aime | 16500 | Café o té, jugo y bagel con fontina, queso crema, huevo, palta y lomito natural. |
| La Concorde | 18000 | Café o té, jugo y tostada con queso, palta, huevo poché y semillas. |
| Croque Monsieur | 15500 | Café o té, jugo y tostado de jamón y queso en cuatro triángulos. |
| Philippe Le Bon | 16500 | Café o té, jugo y omelette con jamón, queso y tomates cherry. Opción con claras. |
| Eiffel | 18500 | Café o té, jugo y dos tostadas con queso crema, palta, huevos revueltos, jamón y queso. |
| Pont des Arts | 35900 | Para dos. Dos cafés o tés, dos jugos, tostadas con dips, huevos, jamón y queso, mini cake y medialuna de jamón y queso. |
| France | 25200 | Para dos. Tetera, dos jugos, dos mini alfajores, dos croissants y dos triángulos tostados de jamón y queso. |

### Café de especialidad

| Producto | Lista / `prize` | Detalle para `ephitet` |
|---|---:|---|
| RISTRETTO | 4800 | Espresso corto, de sabor intenso. |
| ESPRESSO | 4800 | Receta italiana, molienda calibrada, textura y sabor concentrado 30 ml. |
| DOPPIO | 5900 | Dos medidas de espresso 60 ml. |
| AMERICANO | 5300 | Base de agua y una medida de espresso. |
| LONG BLACK | 6200 | Base de agua y dos medidas de espresso. |
| CORTADO | 5900 | Dos medidas de espresso, pequeña cantidad de leche y espuma. |
| FLAT WHITE | 6400 | Dos medidas de espresso, leche y una capa fina de leche texturizada. |
| LATTE | 6400 | Una medida de espresso y leche texturizada . |
| LATTE MACHIATTO | 6800 | Una medida de ristretto y leche texturizada. |
| CHOCOLATADA | 6400 | Cacao en polvo y leche texturizada. |
| CAPPUCCINO | 6400 | Medida de espresso, leche, cacao y mucha espuma. Opcion canela. |
| MOCCACCINO | 6800 | Medida espresso, leche, chocolate semi y mucha espuma. |
| MOCCANUTELLA | 6800 | Medida espresso, leche, y abundante salseado de Nutella. |
| SUBMARINO | 6400 | Leche y chocolate semi amargo derretido. |
| CAFÉ BOMBON | 7300 | Leche condensada, una medida de espresso y leche texturizada. |

### Especiales

| Producto | Lista / `prize` | Detalle para `ephitet` |
|---|---:|---|
| ICED LATTE | 7500 | Dos medidas de espresso y leche texturizada fría. |
| FRAPPUCCINO | 8000 | Dos medidas de espresso, hielo, leche, crema chantilly y cacao. |
| MILKSHAKE FRUTILLA | 8400 | Frutilla, crema, leche y hielo. |
| MILKSHAKE OREO | 8400 | Oreo, leche, hielo y crema chantilly. |
| CARAMEL LATTE | 7500 | Medida de espresso, leche texturizado y salsa de caramelo. (Op. Frío) |
| VAINILLA LATTE | 7500 | Medida de espresso, leche texturizada y esencia de vainilla. (Op. Frío) |
| PISTACHO LATTE | 8000 | Una medida de espresso y leche texturizada con pasta de pistacho y pistacho. |

### Té

| Producto | Lista / `prize` | Detalle para `ephitet` |
|---|---:|---|
| Tetera individual | 4300 | Rinde dos tazas medianas. |
| Tetera para dos | 5100 | Rinde cuatro tazas medianas. |

Hebras a elección: té negro, Earl Grey, chai durazno, frutos rojos o rooibos mandarina.

### Jugos y licuados

| Producto | Lista / `prize` | Detalle para `ephitet` |
|---|---:|---|
| JUGO EXPRIMIDO | 6400 | Copa con jugo de naranja exprimido. |
| LIMONADA | 6200 | Licuado de limón, menta y jengibre, hielo y almibar. |
| FRUTOS ROJOS | 6200 | Licuado de frutos rojos, menta, hielo y almibar. |
| BANANA | 6200 | Licuado de leche de almendras o entera, banana, canela opcional, hielo y almibar. |
| JARRA DE LIMONADA | 12300 | 1,5 lt. de licuado de limón, menta y jengibre, hielo y almibar. |

## Confirmaciones antes de publicar

- Confirmar precios vigentes, disponibilidad de frutilla y alcance de «clásicas» y de la cafetería en línea. Para el 23/12 se incluyeron promos, café, especialidades, té y jugos de la carta Café. La carta también ofrece panadería, macarons, individuales, almuerzos y otras bebidas.
- Confirmar si los productos de la carta Café se ofrecen para retiro y qué elecciones puede guardar el pedido.
- Confirmar precio de Tarde de Té y de budines enteros si se incorporan.
