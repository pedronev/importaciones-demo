// Datos de ejemplo del cascarón. En la versión real vendrán de Zoho CRM y de los portales.
(function () {
  const U = 'https://storage.googleapis.com/uxpilot-auth.appspot.com/';
  const IMG = {
    s911: U + 'gen_6c59d3431f_56ce3fb8ca215460.png',
    gts: U + 'gen_a4b6830315_1d6515fbe87afec8.png',
    s911side: U + 'gen_bf430c29f2_2278515a469bbc17.png',
    c4s: U + 'gen_351085848e_0f1ef0b8e9d53fa5.png',
    s911black: U + 'gen_d93fb5b233_c77f8f286a9576d0.png',
    m4: U + 'gen_82f77015c2_a92ea87496f62da9.png',
    rear911: U + 'gen_ee96968dab_63e808df24c90d3b.png',
    int911: U + 'gen_bf69a34ad7_760d8ae6cc24d96b.png',
    wheel911: U + 'gen_89d69723f1_4bbb3cef95562855.png',
    intM4: U + 'gen_bd00c175cc_87c9bb4f7542d2fe.png',
    rearM4: U + 'gen_3425563f1e_0703b98f0801eb02.png',
    cover: U + 'gen_89e2103917_e869dcf6e9b697f7.png',
    login: U + 'gen_ee9d2142c1_f422a66a6aa658a0.png',
  };

  const TRANSPORT = {
    sur: { label: 'Zona Sur de Alemania', value: 1150 },
    centro: { label: 'Zona Centro de Alemania', value: 1050 },
    norte: { label: 'Zona Norte de Alemania', value: 1250 },
  };

  const FIXED = { itv: 110, coc: 180, dgt: 120, gestoria: 250, ivtm: 160, honorarios: 3500 };

  const CARS = [
    {
      id: '911s', name: 'Porsche 911 Carrera S (992)', short: 'Porsche 911 Carrera S', gen: 'Generación 992',
      year: 2021, reg: '03/2021', km: 28400, cv: 450, kw: 331, gearbox: 'PDK 8 velocidades', gear: 'PDK',
      fuel: 'Gasolina', co2: 239, color: 'Gris Ágata met.', colorShort: 'Gris Ágata', colorHex: '#5E6266', colorKey: 'gris',
      seller: 'Porsche Zentrum München', sellerType: 'Concesionario', city: 'Múnich', zone: 'sur', portal: 'Mobile.de',
      match: 94, priceDE: 112900, iedmt: 9110, final: 127480, iva: true, photos: 32,
      img: IMG.s911, gallery: [IMG.s911, IMG.rear911, IMG.s911side, IMG.int911, IMG.wheel911], extra: [IMG.int911, IMG.rear911],
      equipment: ['Paquete Sport Chrono', 'Techo solar eléctrico', 'Escape deportivo', 'Asientos deportivos Plus, 14 vías', 'Faros LED Matrix con PDLS+', 'Eje trasero direccional', 'Sistema de sonido BOSE®', 'Elevación del eje delantero'],
    },
    {
      id: 'gts', name: 'Porsche 911 Carrera GTS (992)', short: 'Porsche 911 Carrera GTS', gen: 'Generación 992',
      year: 2021, reg: '06/2021', km: 31200, cv: 480, kw: 353, gearbox: 'PDK 8 velocidades', gear: 'PDK',
      fuel: 'Gasolina', co2: 247, color: 'Negro Jet met.', colorShort: 'Negro Jet', colorHex: '#141516', colorKey: 'negro',
      seller: 'Porsche Zentrum Stuttgart', sellerType: 'Concesionario', city: 'Stuttgart', zone: 'sur', portal: 'AutoScout24',
      match: 91, priceDE: 114800, iedmt: 9370, final: 129640, iva: true, photos: 28,
      img: IMG.gts, gallery: [IMG.gts, IMG.s911black, IMG.int911, IMG.wheel911], extra: [IMG.int911, IMG.s911black],
      equipment: ['Paquete Sport Chrono', 'Techo solar eléctrico', 'Escape deportivo GTS', 'Asientos deportivos Plus en Race-Tex', 'Faros LED Matrix con PDLS+', 'Eje trasero direccional', 'Sistema de sonido BOSE®', 'Llantas Center Lock 20/21"'],
    },
    {
      id: '911s-ffm', name: 'Porsche 911 Carrera S (992)', short: 'Porsche 911 Carrera S', gen: 'Generación 992',
      year: 2020, reg: '09/2020', km: 36800, cv: 450, kw: 331, gearbox: 'PDK 8 velocidades', gear: 'PDK',
      fuel: 'Gasolina', co2: 240, color: 'Gris Tiza', colorShort: 'Gris Tiza', colorHex: '#A9A9A3', colorKey: 'gris',
      seller: 'Particular · Frankfurt', sellerType: 'Particular', city: 'Frankfurt', zone: 'centro', portal: 'Mobile.de',
      match: 88, priceDE: 104500, iedmt: 8450, final: 118320, iva: false, photos: 19,
      img: IMG.s911side, gallery: [IMG.s911side, IMG.rear911, IMG.int911, IMG.wheel911], extra: [IMG.int911, IMG.rear911],
      equipment: ['Paquete Sport Chrono', 'Escape deportivo', 'Asientos deportivos Plus, 14 vías', 'Faros LED Matrix', 'Sistema de sonido BOSE®', 'Cámara de marcha atrás', 'Navegación PCM', 'Llantas Carrera S 20/21"'],
    },
    {
      id: '4s', name: 'Porsche 911 Carrera 4S (992)', short: 'Porsche 911 Carrera 4S', gen: 'Generación 992',
      year: 2021, reg: '02/2021', km: 24100, cv: 450, kw: 331, gearbox: 'PDK 8 velocidades', gear: 'PDK',
      fuel: 'Gasolina', co2: 248, color: 'Plata GT met.', colorShort: 'Plata GT', colorHex: '#C9CBCC', colorKey: 'plata',
      seller: 'Porsche Zentrum Hamburg Nord-West', sellerType: 'Concesionario', city: 'Hamburgo', zone: 'norte', portal: 'AutoScout24',
      match: 82, priceDE: 118900, iedmt: 9740, final: 134210, iva: true, photos: 41,
      img: IMG.c4s, gallery: [IMG.c4s, IMG.int911, IMG.wheel911], extra: [IMG.int911, IMG.wheel911],
      equipment: ['Paquete Sport Chrono', 'Techo solar eléctrico', 'Tracción integral', 'Faros LED Matrix con PDLS+', 'Sistema de sonido BOSE®', 'Asientos ventilados', 'Llantas RS Spyder 21"', 'Eje trasero direccional'],
    },
    {
      id: '911s-cgn', name: 'Porsche 911 Carrera S (992)', short: 'Porsche 911 Carrera S', gen: 'Generación 992',
      year: 2020, reg: '11/2020', km: 39200, cv: 450, kw: 331, gearbox: 'PDK 8 velocidades', gear: 'PDK',
      fuel: 'Gasolina', co2: 241, color: 'Negro Intenso', colorShort: 'Negro', colorHex: '#141516', colorKey: 'negro',
      seller: 'Porsche Zentrum Köln', sellerType: 'Concesionario', city: 'Colonia', zone: 'centro', portal: 'Mobile.de',
      match: 86, priceDE: 101900, iedmt: 8190, final: 115460, iva: true, photos: 24,
      img: IMG.s911black, gallery: [IMG.s911black, IMG.int911, IMG.wheel911], extra: [IMG.int911, IMG.wheel911],
      equipment: ['Paquete Sport Chrono', 'Escape deportivo', 'Faros LED Matrix', 'Asientos deportivos Plus, 14 vías', 'Sistema de sonido BOSE®', 'Navegación PCM', 'Llantas Carrera S 20/21"', 'Cámara de marcha atrás'],
    },
    {
      id: 'm4', name: 'BMW M4 Competition (G82)', short: 'BMW M4 Competition', gen: 'Generación G82',
      year: 2022, reg: '04/2022', km: 15600, cv: 510, kw: 375, gearbox: 'Steptronic 8 velocidades', gear: 'Steptronic',
      fuel: 'Gasolina', co2: 234, color: 'Gris Brooklyn met.', colorShort: 'Gris Brooklyn', colorHex: '#6E7276', colorKey: 'gris',
      seller: 'BMW Niederlassung Düsseldorf', sellerType: 'Concesionario', city: 'Düsseldorf', zone: 'centro', portal: 'AutoScout24',
      match: 71, alt: true, priceDE: 82900, iedmt: 6080, final: 94350, iva: true, photos: 36,
      img: IMG.m4, gallery: [IMG.m4, IMG.rearM4, IMG.intM4], extra: [IMG.intM4, IMG.rearM4],
      equipment: ['Asientos M Carbon', "Paquete M Driver's", 'Techo de fibra de carbono', 'Harman Kardon', 'Faros Laser BMW', 'Head-Up Display', 'Cámara 360°', 'Llantas forjadas M 19/20"'],
    },
  ];

  const CLIENT = { name: 'Javier Martínez', city: 'Valencia', budget: 130000, desired: ['Paquete Sport Chrono', 'Techo solar eléctrico'] };

  window.DEMO = { IMG, CARS, CLIENT, TRANSPORT, FIXED, DEFAULT_SELECTION: ['911s', 'gts', 'm4'] };
})();
