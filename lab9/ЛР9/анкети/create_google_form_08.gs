function createGymSurveyForm() {
  var form = FormApp.create('Анкета: вибір спортзалу (ЛР9, варіант 8)');
  form.setDescription(
    'Анонімне опитування для лабораторної роботи (займе 3–4 хвилини).\n' +
    'Немає правильних чи неправильних відповідей — цікавлять саме ваші вимоги до спортзалу.'
  );
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage('Дякую за відповіді!');

  // ================= БЛОК 1 =================
  form.addSectionHeaderItem()
    .setTitle('Блок 1. Оцінка критеріїв («Так» або «Ні»)')
    .setHelpText('Для кожного значення оберіть «Так», якщо воно відповідає вказаній характеристиці, або «Ні».');

  form.addGridItem()
    .setTitle('Абонемент: чи є ця вартість «доступною ціною»?')
    .setRows([
      '500 грн/міс [price=500]',
      '700 грн/міс [price=700]',
      '900 грн/міс [price=900]',
      '1200 грн/міс [price=1200]',
      '1500 грн/міс [price=1500]',
      '2000 грн/міс [price=2000]'
    ])
    .setColumns(['Так', 'Ні'])
    .setRequired(true);

  form.addGridItem()
    .setTitle('Дорога до спортзалу: чи це «близько»?')
    .setRows([
      '5 хв [commute=5]',
      '10 хв [commute=10]',
      '15 хв [commute=15]',
      '20 хв [commute=20]',
      '30 хв [commute=30]',
      '40 хв [commute=40]'
    ])
    .setColumns(['Так', 'Ні'])
    .setRequired(true);

  form.addGridItem()
    .setTitle('Години роботи: чи це «зручний графік»?')
    .setRows([
      '10 год на добу [hours=10]',
      '12 год на добу [hours=12]',
      '14 год на добу [hours=14]',
      '16 год на добу [hours=16]',
      '18 год на добу [hours=18]',
      '24 год на добу [hours=24]'
    ])
    .setColumns(['Так', 'Ні'])
    .setRequired(true);

  form.addGridItem()
    .setTitle('Тренажери: чи це «достатньо тренажерів»?')
    .setRows([
      '20 шт [machines=20]',
      '40 шт [machines=40]',
      '60 шт [machines=60]',
      '80 шт [machines=80]',
      '100 шт [machines=100]',
      '150 шт [machines=150]'
    ])
    .setColumns(['Так', 'Ні'])
    .setRequired(true);

  // ================= БЛОК 2 =================
  form.addPageBreakItem()
    .setTitle('Блок 2. Важливість критеріїв')
    .setHelpText('Оцініть важливість кожного критерію від 1 (зовсім неважливий) до 5 (дуже важливий).');

  var importanceItems = [
    'Абонемент (ціна) [важливість_price]',
    'Дорога (час до спортзалу) [важливість_commute]',
    'Години роботи [важливість_hours]',
    'Кількість тренажерів [важливість_machines]'
  ];
  importanceItems.forEach(function (title) {
    form.addScaleItem()
      .setTitle(title)
      .setBounds(1, 5)
      .setLabels('Зовсім неважливий', 'Дуже важливий')
      .setRequired(true);
  });

  // ================= БЛОК 3 =================
  form.addPageBreakItem()
    .setTitle('Блок 3. Привабливість спортзалу у 9 ситуаціях')
    .setHelpText('Оцініть кожну комбінацію ціни абонемента та часу дороги від 0 (точно ні) до 10 (ідеально).');

  var situations = [
    'Абонемент 500 грн/міс і дорога 5 хв [оцінка_0_0]',
    'Абонемент 500 грн/міс і дорога 17,5 хв [оцінка_0_1]',
    'Абонемент 500 грн/міс і дорога 40 хв [оцінка_0_2]',
    'Абонемент 1050 грн/міс і дорога 5 хв [оцінка_1_0]',
    'Абонемент 1050 грн/міс і дорога 17,5 хв [оцінка_1_1]',
    'Абонемент 1050 грн/міс і дорога 40 хв [оцінка_1_2]',
    'Абонемент 2000 грн/міс і дорога 5 хв [оцінка_2_0]',
    'Абонемент 2000 грн/міс і дорога 17,5 хв [оцінка_2_1]',
    'Абонемент 2000 грн/міс і дорога 40 хв [оцінка_2_2]'
  ];
  situations.forEach(function (title) {
    form.addScaleItem()
      .setTitle(title)
      .setBounds(0, 10)
      .setLabels('Точно ні', 'Ідеально')
      .setRequired(true);
  });

  Logger.log('Посилання для респондентів (надсилати друзям/одногрупникам):');
  Logger.log(form.getPublishedUrl());
  Logger.log('Посилання для редагування та перегляду відповідей:');
  Logger.log(form.getEditUrl());
}
