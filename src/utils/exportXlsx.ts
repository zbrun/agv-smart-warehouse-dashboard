import ExcelJS from 'exceljs';
import { ExportAllListItem, ExportRailposListItem } from '../services/api';

const VOL_DIVISOR = 1e9;

// 与看板其他地方一致：体积统一 /1e9 转 m³，保留两位小数(原始体积值 ÷ 1,000,000,000 = 立方米)
const toVolM3 = (rawVol: number): number => Number((rawVol / VOL_DIVISOR).toFixed(2));

const THIN_BORDER: Partial<ExcelJS.Borders> = {
  top: { style: 'thin' },
  left: { style: 'thin' },
  bottom: { style: 'thin' },
  right: { style: 'thin' },
};

const applyBorder = (sheet: ExcelJS.Worksheet, rowCount: number, colCount: number) => {
  for (let r = 1; r <= rowCount; r++) {
    for (let c = 1; c <= colCount; c++) {
      sheet.getCell(r, c).border = THIN_BORDER;
    }
  }
};

// 按数字优先的方式对工位编号排序
const sortPositions = (names: Iterable<string>): string[] =>
  Array.from(new Set(names)).sort((a, b) => {
    const na = Number(a);
    const nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
    return a.localeCompare(b);
  });

// 生成仓位数据 Sheet1，每种材质占数量和体积两行
export const buildInventoryWorkbook = (allList: ExportAllListItem[]): ExcelJS.Workbook => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Sheet1');

  sheet.columns = [
    { width: 22 }, { width: 8 },
    { width: 12 }, { width: 12 }, { width: 12 }, { width: 12 }, { width: 14 }, { width: 12 },
  ];

  sheet.addRow(['', '', '日入库量', '月入库量', '当日消耗', '当月消耗', '整泡当前库存', '半泡剩余']);

  allList.forEach((item) => {
    const startRow = sheet.rowCount + 1;
    sheet.addRow([
      item.type, '数量',
      item.day_in_count, item.month_in_count,
      item.day_used_count, item.month_used_count,
      item.complete_now_count, item.half_now_count,
    ]);
    sheet.addRow([
      '', '体积',
      toVolM3(item.day_in_vol), toVolM3(item.month_in_vol),
      toVolM3(item.day_used_vol), toVolM3(item.month_used_vol),
      toVolM3(item.complete_now_vol), toVolM3(item.half_now_vol),
    ]);
    sheet.mergeCells(startRow, 1, startRow + 1, 1);
  });

  applyBorder(sheet, sheet.rowCount, 8);
  return workbook;
};

const formatDateTime = (d: Date): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

// 生成工位数据 Sheet2，工位列和材质行动态生成
export const buildRailposWorkbook = (
  railposList: ExportRailposListItem[],
  begin: Date,
  end: Date,
): ExcelJS.Workbook => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Sheet2');

  const positions = sortPositions(railposList.flatMap((item) => item.railpos.map((p) => p.name)));
  const colCount = 2 + positions.length;

  sheet.columns = [
    { width: 22 }, { width: 8 },
    ...positions.map(() => ({ width: 10 })),
  ];

  const title = `${formatDateTime(begin)}~${formatDateTime(end)}机台用量表`;
  sheet.addRow([title]);
  sheet.mergeCells(1, 1, 1, colCount);
  sheet.getCell(1, 1).alignment = { horizontal: 'center' };

  sheet.addRow(['机台', '', ...positions]);
  sheet.mergeCells(2, 1, 2, 2);

  railposList.forEach((item) => {
    const startRow = sheet.rowCount + 1;
    const byName = new Map(item.railpos.map((p) => [p.name, p]));
    sheet.addRow([
      item.type, '数量',
      ...positions.map((pos) => byName.get(pos)?.used_count ?? 0),
    ]);
    sheet.addRow([
      '', '体积',
      ...positions.map((pos) => toVolM3(byName.get(pos)?.used_vol ?? 0)),
    ]);
    sheet.mergeCells(startRow, 1, startRow + 1, 1);
  });

  applyBorder(sheet, sheet.rowCount, colCount);
  return workbook;
};

// 把工作簿转换成浏览器下载文件
export const downloadWorkbook = async (workbook: ExcelJS.Workbook, filename: string): Promise<void> => {
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
