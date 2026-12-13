export interface MenuItem {
  title: string;
  id?: string;
  children?: MenuItem[];
}

// Сохранена структура меню из предоставленного app.js.
export const menu: MenuItem[] = [
  { title: 'Главная', id: 'home' },
  { title: 'Аномалии', id: 'anomalies' },
  { title: 'Вход', id: 'login' },
  {
    title: 'Таблицы',
    children: [
      {
        title: 'ОДС',
        id: 'table/Energo',
        children: [
          { title: 'НПР', id: 'table/NPR' },
          {
            title: 'ТЭЦ-1',
            id: 'table/TEC_1',
            children: [{ title: 'Котлы ТЭЦ-1', id: 'table/TEC_1_Boilers' }],
          },
          { title: 'ТЭЦ-2', id: 'table/TEC_2' },
          { title: 'ТЭЦ-3', id: 'table/TEC_3' },
          { title: 'РП-2', id: 'table/RP_2' },
          { title: 'РПП-220', id: 'table/RPP_220' },
          { title: 'ОПП-220', id: 'table/OPP_220' },
          { title: 'РРП-110', id: 'table/RRP_110' },
          { title: 'УХГЭС', id: 'table/UHGES' },
          { title: 'КГЭС', id: 'table/KGES' },
          { title: 'ТЭЦ-тепло', id: 'table/TEC_param' },
          { title: 'УН', id: 'table/Urovn_U' },
          { title: 'САОН', id: 'table/SAON' },
        ],
      },
      {
        title: 'УТВС',
        children: [
          {
            title: 'Норильск (общ.)',
            id: 'table/Tvgs',
            children: [
              { title: 'Норильск', id: 'table/Tvgs_Nor' },
              { title: 'НПС-16бис', id: 'table/MNS16bis' },
            ],
          },
          {
            title: 'Талнах (общ.)',
            id: 'table/Tvgs_T2',
            children: [{ title: 'Талнах', id: 'table/Tvgs_Tal' }],
          },
          {
            title: 'Кайеркан',
            children: [{ title: 'НПС-13бис', id: 'table/NPS13bis' }],
          },
          { title: '1-й водозабор', id: 'table/Tvgs_1VZ' },
          { title: '2-й водозабор', id: 'table/Tvgs_2VZ' },
          { title: 'Уровни р. Норильская', id: 'table/Urov_VZ' },
        ],
      },
      { title: 'УВВС', children: [{ title: 'Талнах', id: 'table/Vvs_Tal' }] },
    ],
  },
  {
    title: 'Мнемосхемы',
    children: [
      {
        title: 'ОДС',
        id: 'mnemo/Energo',
        children: [
          { title: 'ТЭЦ-1', id: 'mnemo/TEC_1' },
          { title: 'ТЭЦ-2', id: 'mnemo/TEC_2' },
          { title: 'ТЭЦ-3', id: 'mnemo/TEC_3' },
          { title: 'РП-2', id: 'mnemo/RP_2' },
          { title: 'РПП-220', id: 'mnemo/RPP_220' },
          { title: 'ОПП-220', id: 'mnemo/OPP_220' },
          { title: 'РРП-110', id: 'mnemo/RRP_110' },
          { title: 'Сети 220кВ', id: 'mnemo/SETY_220' },
        ],
      },
    ],
  },
  {
    title: 'Графики',
    children: [{ title: 'Общая нагрузка', id: 'graphics/graphic' }],
  },
];

export function findMenuPath(id: string, items: MenuItem[] = menu, path: string[] = []): string[] {
  for (const item of items) {
    const nextPath = [...path, item.title];
    if (item.id === id) return nextPath;
    if (item.children) {
      const found = findMenuPath(id, item.children, nextPath);
      if (found.length) return found;
    }
  }
  return [];
}

export function findMenuItem(id: string, items: MenuItem[] = menu): MenuItem | null {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findMenuItem(id, item.children);
      if (found) return found;
    }
  }
  return null;
}
