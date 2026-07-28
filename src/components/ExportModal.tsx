import React, { useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Clock3, X } from 'lucide-react';
import { fetchExportCsvData } from '../services/api';
import { buildInventoryWorkbook, buildRailposWorkbook, downloadWorkbook } from '../utils/exportXlsx';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
}

type ExportType = 'inventory' | 'railpos';

interface DateTimePickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

// 给数字补零，统一日期时间格式
const pad = (value: number): string => String(value).padStart(2, '0');

// 把时间转成 JS Date 对象，用于显示和计算
const parseDateTimeValue = (value: string): Date | null => {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
  if (!match) return null;

  const [, year, month, day, hours, minutes] = match;
  return new Date(Number(year), Number(month) - 1, Number(day), Number(hours), Number(minutes));
};

// 把日期和时间合成表单使用的时间字符串
const toDateTimeValue = (date: Date, time: string): string => {
  const [hours, minutes] = time.split(':').map(Number);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(hours)}:${pad(minutes)}`;
};

// 把时间字符串格式化成输入框显示文本
const toDisplayValue = (value: string): string => {
  const date = parseDateTimeValue(value);
  if (!date) return '请选择日期和时间';

  return `${pad(date.getMonth() + 1)}/${pad(date.getDate())}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

// 自定义日期时间选择面板
const DateTimePicker: React.FC<DateTimePickerProps> = ({ label, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [draftDate, setDraftDate] = useState<Date>(new Date());
  const [draftTime, setDraftTime] = useState('00:00');
  const [viewDate, setViewDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));

  // 打开面板，并加载当前已保存的时间
  const openPicker = () => {
    const current = parseDateTimeValue(value) ?? new Date();
    setDraftDate(current);
    setDraftTime(`${pad(current.getHours())}:${pad(current.getMinutes())}`);
    setViewDate(new Date(current.getFullYear(), current.getMonth(), 1));
    setOpen(true);
  };

  // 取消本次未确认的选择
  const cancelPicker = () => setOpen(false);

  // 确认选择并把时间回传给外层表单
  const confirmPicker = () => {
    onChange(toDateTimeValue(draftDate, draftTime));
    setOpen(false);
  };

  // 生成当前月份的 6 行日期网格
  const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
  const gridStart = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1 - firstDay.getDay());
  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    const day = new Date(gridStart);
    day.setDate(gridStart.getDate() + index);
    return day;
  });

  // 判断两个日期是否是同一天
  const isSameDay = (left: Date, right: Date) => (
    left.getFullYear() === right.getFullYear()
    && left.getMonth() === right.getMonth()
    && left.getDate() === right.getDate()
  );

  return (
    <div className="relative flex flex-col gap-2">
      <label className="text-sm text-slate-400">{label}</label>
      <button
        type="button"
        onClick={openPicker}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded border border-slate-700 bg-slate-800 px-3 py-2 text-left text-sm text-slate-200 transition-colors hover:border-slate-500 focus:outline-none focus:border-cyan-500"
      >
        <span className={value ? 'text-slate-200' : 'text-slate-400'}>{toDisplayValue(value)}</span>
        <CalendarDays size={16} className="text-white" />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full min-w-[340px] rounded border border-slate-600 bg-slate-100 text-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between border-b border-slate-300 px-3 py-2">
            <button
              type="button"
              onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
              className="rounded p-1 text-slate-600 hover:bg-slate-200"
              aria-label="上个月"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm font-semibold">
              {`${viewDate.getFullYear()}年${viewDate.getMonth() + 1}月`}
            </span>
            <button
              type="button"
              onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
              className="rounded p-1 text-slate-600 hover:bg-slate-200"
              aria-label="下个月"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 px-3 pt-2 text-center text-[11px] font-semibold text-slate-500">
            {['日', '一', '二', '三', '四', '五', '六'].map((weekday) => <span key={weekday}>{weekday}</span>)}
          </div>
          <div className="grid grid-cols-7 gap-1 px-3 py-2">
            {calendarDays.map((day) => {
              const inCurrentMonth = day.getMonth() === viewDate.getMonth();
              const selected = isSameDay(day, draftDate);
              return (
                <button
                  type="button"
                  key={day.toISOString()}
                  onClick={() => {
                    setDraftDate(day);
                    setViewDate(new Date(day.getFullYear(), day.getMonth(), 1));
                  }}
                  className={`h-7 rounded text-xs transition-colors ${
                    selected
                      ? 'bg-cyan-500 font-bold text-white'
                      : inCurrentMonth
                        ? 'text-slate-800 hover:bg-slate-200'
                        : 'text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 border-t border-slate-300 px-3 py-3">
            <Clock3 size={16} className="text-slate-600" />
            <input
              type="time"
              step="60"
              value={draftTime}
              onChange={(event) => setDraftTime(event.target.value)}
              className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-800 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-300 px-3 py-2">
            <button
              type="button"
              onClick={cancelPicker}
              className="rounded border border-slate-300 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-200"
            >
              取消
            </button>
            <button
              type="button"
              onClick={confirmPicker}
              className="rounded bg-cyan-500 px-3 py-1.5 text-xs font-medium text-slate-950 hover:bg-cyan-400"
            >
              确定
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// 生成文件名中的时间片段
const formatForFilename = (d: Date): string => {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(d.getMinutes())}`;
};

export const ExportModal: React.FC<ExportModalProps> = ({ open, onClose }) => {
  const [beginTime, setBeginTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [selectedType, setSelectedType] = useState<ExportType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const reset = () => {
    setBeginTime('');
    setEndTime('');
    setSelectedType(null);
    setError(null);
    setLoading(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  // 校验时间并按选择的类型生成 Excel 文件
  const handleConfirm = async () => {
    if (!beginTime || !endTime) {
      setError('请选择开始和结束时间');
      return;
    }
    const begin = new Date(beginTime);
    const end = new Date(endTime);
    if (begin >= end) {
      setError('开始时间必须早于结束时间');
      return;
    }
    if (!selectedType) {
      setError('请选择导出内容');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const beginTs = Math.floor(begin.getTime() / 1000);
      const endTs = Math.floor(end.getTime() / 1000);
      const data = await fetchExportCsvData(beginTs, endTs);

      if (selectedType === 'inventory') {
        const workbook = buildInventoryWorkbook(data.all_list);
        await downloadWorkbook(workbook, `仓位数据_${formatForFilename(begin)}-${formatForFilename(end)}.xlsx`);
      } else {
        const workbook = buildRailposWorkbook(data.railpos_list, begin, end);
        await downloadWorkbook(workbook, `工位数据_${formatForFilename(begin)}-${formatForFilename(end)}.xlsx`);
      }

      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '导出失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative w-[420px] bg-slate-900 border border-slate-700 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/50">
          <h2 className="text-cyan-400 font-bold text-lg tracking-wider">数据导出</h2>
          <button onClick={handleClose} className="text-slate-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 flex flex-col gap-4">
          <DateTimePicker label="开始时间" value={beginTime} onChange={setBeginTime} />
          <DateTimePicker label="结束时间" value={endTime} onChange={setEndTime} />

          <div className="flex gap-3 mt-2">
            {([
              { key: 'inventory', label: '仓位数据' },
              { key: 'railpos', label: '工位数据' },
            ] as { key: ExportType; label: string }[]).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSelectedType(key)}
                className={`flex-1 py-2 rounded border text-sm font-medium transition-colors ${
                  selectedType === key
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {error && <div className="text-red-400 text-xs">{error}</div>}
        </div>

        <div className="flex justify-end gap-3 px-5 py-4 border-t border-slate-700/50">
          <button
            onClick={handleClose}
            className="px-4 py-2 rounded text-sm text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500"
          >
            取消
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="px-4 py-2 rounded text-sm font-medium bg-cyan-500 text-slate-900 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '导出中...' : '确定'}
          </button>
        </div>
      </div>
    </div>
  );
};
