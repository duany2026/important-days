/*
 * 重要日子插件 (Important Days Plugin)
 * 版本：1.5.0
 * 作者：duany
 * 许可证：MIT
 */

var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

var main_exports = {};
__export(main_exports, {
  default: () => ImportantDaysPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian2 = require("obsidian");

var I18N = {
  "zh-CN": {
    "cmd.open": "打开重要日子",
    "plugin.name": "重要日子",
    "notice.invalidLine": "重要日子：数据文件中有个别行无法识别为有效条目，已忽略（详情见控制台）",
    "notice.readFail": "数据文件读取失败",
    "notice.openFail": "重要日子：无法打开视图，请重启 Obsidian 后重试",
    "notice.deleteFail": "删除失败",
    "notice.saveFail": "保存失败",
    "notice.nameRequired": "请填写名称",
    "notice.namePipe": "名称不能包含 | 字符（会破坏数据文件格式）",
    "notice.dupCycle": "已存在相同名称和周期的日子，请修改",
    "notice.dupDay": "已存在相同名称和日期的日子，请修改",
    "notice.badDate": "日期无效，请重新选择",
    "error.conflict": "数据文件已被外部修改，为避免覆盖手改内容未保存。请先刷新视图再重试",
    "error.notes": "这条记录后有备注或正文，请在原笔记中处理后再删除或更改类型。",
    "card.editHint": "双击、长按或按回车编辑",
    "modal.discard": "放弃未保存的修改？",
    "modal.discardAction": "放弃修改",
    "error.entryGone": "该记录已被外部改动，请刷新后重试",
    "view.initFail": "视图初始化失败",
    "view.renderFail": "视图渲染失败",
    "view.loading": "加载中...",
    "view.refresh": "刷新",
    "view.add": "添加",
    "empty.noFile": "数据文件不存在",
    "empty.path": "当前路径：{path}",
    "empty.fixTitle": "解决方法：",
    "empty.fixRescan": "在插件设置中点击「重新扫描」自动查找",
    "empty.fixCreate": "或创建包含「# 重要日子」标题的 Markdown 文件",
    "empty.noDays": "还没有记录任何日子",
    "empty.noDaysHint": "点击右上角「添加」开始记录，首次添加会自动创建数据文件",
    "card.renderErrorSuffix": " (渲染错误)",
    "card.renderError": "渲染错误",
    "card.invalidDate": "日期无效",
    "card.ageToday": "今日{n}岁",
    "card.ageSoon": "即将{n}岁",
    "card.lunarMain": "农历 {text}",
    "card.lunarSub": "农历{text}",
    "card.leapMonthTag": "（闰月）",
    "card.leapDayTag": "（闰年生日）",
    "card.zodiac": "属{z}",
    "card.bornDays": "已出生 {n} 天",
    "card.today": "今",
    "card.nextInvalid": "下一次日期无效",
    "card.next": "下一次：{date}",
    "card.leapDayNext": "（{date}）",
    "card.noLeapThisYear": "（今年无闰月）",
    "card.annivToday": "今日{n}周年",
    "card.annivSoon": "即将{n}周年",
    "card.together": "已相伴 {d} 天（{m}个月）",
    "card.cycleInvalid": "周期值无效，请编辑修正",
    "cycle.monthly": "每月",
    "cycle.quarterly": "每季度",
    "cycle.yearly": "每年",
    "cycle.weekly": "每周",
    "cycle.val.monthly": "每月{d}号",
    "cycle.val.quarterly": "每季度第{m}个月{d}号",
    "modal.addTitle": "添加日子",
    "modal.editTitle": "编辑日子",
    "modal.name": "名称",
    "modal.namePh": "例如：结婚纪念日",
    "modal.type": "类型",
    "modal.typeHint": "纪念日显示倒计时和周年数，生日显示年龄、属相和星座，周期事件支持每月/每季度/每年/每周",
    "modal.cycle": "周期",
    "modal.cycleHint": "如日期超出当月天数，自动调整为该月最后一天（如2月31号→2月28/29号）",
    "modal.date": "日期",
    "modal.lunarDate": "农历日期",
    "modal.leapMonth": "闰月（农历生日专用）",
    "modal.dateHint": "选择日期的年、月、日",
    "modal.lunarHint": "请填写农历年份，腊月出生时可能与公历年份不同。",
    "modal.cancel": "取消",
    "modal.save": "保存",
    "modal.delete": "删除",
    "modal.confirmDelete": "确定删除「{name}」吗？",
    "opt.year": "{y}年",
    "opt.month": "{m}月",
    "opt.day": "{d}日",
    "opt.dayOfMonth": "{d}号",
    "opt.monthOfQuarter": "第{m}个月",
    "type.anniversary": "纪念日",
    "type.birthday": "生日",
    "type.cycle": "周期事件",
    "settings.section": "数据文件",
    "settings.display.section": "卡片显示",
    "settings.show.zodiac": "属相",
    "settings.show.constellation": "星座",
    "settings.show.lunar": "公历生日下的农历日期",
    "settings.show.leapTag": "闰月与闰日标记",
    "settings.current": "当前：{path}",
    "settings.notFound": "未找到数据文件。点「重新扫描」自动查找；在视图里点「+」添加日子时也会自动创建",
    "settings.confirmStorage": "保存",
    "settings.pendingPath": "待应用",
    "settings.changeNative": "更改",
    "settings.storageTitle": "数据与存储",
    "settings.discard": "取消",
    "settings.path.name": "文件路径",
    "settings.path.desc": "扫描只列出候选。保存后切换，不移动原文件。",
    "settings.path.ph": "例如：笔记/重要日子.md",
    "settings.path.invalid": "路径需为以 .md 结尾且不含 .. 的库内路径（如：笔记/重要日子.md），已保留原值",
    "settings.scan.name": "自动扫描",
    "settings.scan.btn": "重新扫描",
    "settings.scan.busy": "扫描中…",
    "settings.scan.multi": "找到 {n} 个文件，未自动切换。请在文件路径中指定：{list}",
    "settings.scan.found": "已找到：{path}",
    "settings.scan.same": "当前文件已是最新",
    "settings.scan.none": "未找到数据文件",
    "list.sep": "、"
  },
  "zh-TW": {
    "cmd.open": "開啟重要日子",
    "plugin.name": "重要日子",
    "notice.invalidLine": "重要日子：資料檔中有個別行無法識別為有效條目，已忽略（詳情見主控台）",
    "notice.readFail": "資料檔讀取失敗",
    "notice.openFail": "重要日子：無法開啟視圖，請重新啟動 Obsidian 後再試",
    "notice.deleteFail": "刪除失敗",
    "notice.saveFail": "儲存失敗",
    "notice.nameRequired": "請填寫名稱",
    "notice.namePipe": "名稱不能包含 | 字元（會破壞資料檔格式）",
    "notice.dupCycle": "已存在相同名稱與週期的日子，請修改",
    "notice.dupDay": "已存在相同名稱與日期的日子，請修改",
    "notice.badDate": "日期無效，請重新選擇",
    "error.conflict": "資料檔已被外部修改，為避免覆蓋手動修改的內容而未儲存。請先重新整理視圖再試",
    "error.notes": "此記錄後有備註或正文，請先在原筆記中處理再刪除或變更類型。",
    "card.editHint": "按兩下、長按或按 Enter 編輯",
    "modal.discard": "放棄未儲存的變更？",
    "modal.discardAction": "放棄變更",
    "error.entryGone": "該記錄已被外部改動，請重新整理後再試",
    "view.initFail": "視圖初始化失敗",
    "view.renderFail": "視圖渲染失敗",
    "view.loading": "載入中...",
    "view.refresh": "重新整理",
    "view.add": "新增",
    "empty.noFile": "資料檔不存在",
    "empty.path": "目前路徑：{path}",
    "empty.fixTitle": "解決方法：",
    "empty.fixRescan": "在外掛設定中點擊「重新掃描」自動尋找",
    "empty.fixCreate": "或建立含「# 重要日子」標題的 Markdown 檔案",
    "empty.noDays": "還沒有記錄任何日子",
    "empty.noDaysHint": "點擊右上角「新增」開始記錄，首次新增會自動建立資料檔",
    "card.renderErrorSuffix": " (渲染錯誤)",
    "card.renderError": "渲染錯誤",
    "card.invalidDate": "日期無效",
    "card.ageToday": "今日{n}歲",
    "card.ageSoon": "即將{n}歲",
    "card.lunarMain": "農曆 {text}",
    "card.lunarSub": "農曆{text}",
    "card.leapMonthTag": "（閏月）",
    "card.leapDayTag": "（閏年生日）",
    "card.zodiac": "屬{z}",
    "card.bornDays": "已出生 {n} 天",
    "card.today": "今",
    "card.nextInvalid": "下一次日期無效",
    "card.next": "下一次：{date}",
    "card.leapDayNext": "（{date}）",
    "card.noLeapThisYear": "（今年無閏月）",
    "card.annivToday": "今日{n}週年",
    "card.annivSoon": "即將{n}週年",
    "card.together": "已相伴 {d} 天（{m}個月）",
    "card.cycleInvalid": "週期值無效，請編輯修正",
    "cycle.monthly": "每月",
    "cycle.quarterly": "每季",
    "cycle.yearly": "每年",
    "cycle.weekly": "每週",
    "cycle.val.monthly": "每月{d}號",
    "cycle.val.quarterly": "每季第{m}個月{d}號",
    "modal.addTitle": "新增日子",
    "modal.editTitle": "編輯日子",
    "modal.name": "名稱",
    "modal.namePh": "例如：結婚紀念日",
    "modal.type": "類型",
    "modal.typeHint": "紀念日顯示倒數與週年數，生日顯示年齡、生肖與星座，週期事件支援每月/每季/每年/每週",
    "modal.cycle": "週期",
    "modal.cycleHint": "如日期超出當月天數，自動調整為該月最後一天（如2月31號→2月28/29號）",
    "modal.date": "日期",
    "modal.lunarDate": "農曆日期",
    "modal.leapMonth": "閏月（農曆生日專用）",
    "modal.dateHint": "選擇日期的年、月、日",
    "modal.lunarHint": "請填寫農曆年份，臘月出生時可能與公曆年份不同。",
    "modal.cancel": "取消",
    "modal.save": "儲存",
    "modal.delete": "刪除",
    "modal.confirmDelete": "確定刪除「{name}」嗎？",
    "opt.year": "{y}年",
    "opt.month": "{m}月",
    "opt.day": "{d}日",
    "opt.dayOfMonth": "{d}號",
    "opt.monthOfQuarter": "第{m}個月",
    "type.anniversary": "紀念日",
    "type.birthday": "生日",
    "type.cycle": "週期事件",
    "settings.section": "資料檔",
    "settings.display.section": "卡片顯示",
    "settings.show.zodiac": "屬相",
    "settings.show.constellation": "星座",
    "settings.show.lunar": "國曆生日下的農曆日期",
    "settings.show.leapTag": "閏月與閏日標記",
    "settings.current": "目前：{path}",
    "settings.notFound": "未找到資料檔。點「重新掃描」自動尋找；在視圖裡點「+」新增日子時也會自動建立",
    "settings.confirmStorage": "儲存",
    "settings.pendingPath": "待套用",
    "settings.changeNative": "變更",
    "settings.storageTitle": "資料與儲存",
    "settings.discard": "取消",
    "settings.path.name": "檔案路徑",
    "settings.path.desc": "掃描只列出候選。儲存後切換，不移動原檔。",
    "settings.path.ph": "例如：筆記/重要日子.md",
    "settings.path.invalid": "路徑需為以 .md 結尾且不含 .. 的儲存庫內路徑（如：筆記/重要日子.md），已保留原值",
    "settings.scan.name": "自動掃描",
    "settings.scan.btn": "重新掃描",
    "settings.scan.busy": "掃描中…",
    "settings.scan.multi": "找到 {n} 個檔案，未自動切換。請在檔案路徑中指定：{list}",
    "settings.scan.found": "已找到：{path}",
    "settings.scan.same": "目前檔案已是最新",
    "settings.scan.none": "未找到資料檔",
    "list.sep": "、"
  },
  "en": {
    "cmd.open": "Open view",
    "plugin.name": "Important Days",
    "notice.invalidLine": "Important Days: some lines in the data file could not be recognized and were skipped (see the console for details).",
    "notice.readFail": "Could not read the data file",
    "notice.openFail": "Important Days: could not open the view. Restart Obsidian and try again.",
    "notice.deleteFail": "Delete failed",
    "notice.saveFail": "Save failed",
    "notice.nameRequired": "Please enter a name",
    "notice.namePipe": "The name cannot contain \"|\" (it would break the data file format)",
    "notice.dupCycle": "An entry with this name and recurrence already exists",
    "notice.dupDay": "An entry with this name and date already exists",
    "notice.badDate": "Invalid date, please pick again",
    "error.conflict": "The data file was changed outside the plugin, so nothing was saved to avoid overwriting your edits. Refresh the view and try again.",
    "error.notes": "This entry has notes or other text. Handle it in the note before deleting or changing type.",
    "card.editHint": "Double-click, hold or press Enter to edit",
    "modal.discard": "Discard unsaved changes?",
    "modal.discardAction": "Discard",
    "error.entryGone": "This entry was changed outside the plugin. Refresh and try again.",
    "view.initFail": "The view failed to load",
    "view.renderFail": "The view failed to render",
    "view.loading": "Loading...",
    "view.refresh": "Refresh",
    "view.add": "Add",
    "empty.noFile": "Data file not found",
    "empty.path": "Current path: {path}",
    "empty.fixTitle": "How to fix:",
    "empty.fixRescan": "Click \"Rescan\" in the plugin settings to find it automatically",
    "empty.fixCreate": "Or create a Markdown note with the heading \"# Important Days\"",
    "empty.noDays": "No days recorded yet",
    "empty.noDaysHint": "Click \"Add\" at the top right to start — the data file is created automatically.",
    "card.renderErrorSuffix": " (render error)",
    "card.renderError": "Render error",
    "card.invalidDate": "Invalid date",
    "card.ageToday": "Turns {n} today",
    "card.ageSoon": "Turning {n}",
    "card.lunarMain": "Lunar {text}",
    "card.lunarSub": "Lunar {text}",
    "card.leapMonthTag": " (leap month)",
    "card.leapDayTag": " (leap day)",
    "card.zodiac": "Year of the {z}",
    "card.bornDays": "{n} days old",
    "card.today": "Today",
    "card.nextInvalid": "Next date is invalid",
    "card.next": "Next: {date}",
    "card.leapDayNext": " ({date})",
    "card.noLeapThisYear": " (no leap month this year)",
    "card.annivToday": "{n} years today",
    "card.annivSoon": "{n} years to go",
    "card.together": "Together for {d} days ({m} months)",
    "card.cycleInvalid": "Invalid recurrence. Edit the entry to fix it.",
    "cycle.monthly": "Monthly",
    "cycle.quarterly": "Quarterly",
    "cycle.yearly": "Yearly",
    "cycle.weekly": "Weekly",
    "cycle.val.monthly": "Day {d} of every month",
    "cycle.val.quarterly": "Day {d} of month {m} of each quarter",
    "modal.addTitle": "Add day",
    "modal.editTitle": "Edit day",
    "modal.name": "Name",
    "modal.namePh": "e.g. Wedding anniversary",
    "modal.type": "Type",
    "modal.typeHint": "Anniversaries show a countdown and years; birthdays show age, zodiac and star sign; recurring events repeat monthly, quarterly, yearly or weekly.",
    "modal.cycle": "Repeats",
    "modal.cycleHint": "Dates past the end of a month use its last day (Feb 31 → Feb 28/29).",
    "modal.date": "Date",
    "modal.lunarDate": "Lunar date",
    "modal.leapMonth": "Leap month (lunar birthdays only)",
    "modal.dateHint": "Pick the year, month and day",
    "modal.lunarHint": "Use the lunar year. For births in the last lunar month, it may differ from the Gregorian year.",
    "modal.cancel": "Cancel",
    "modal.save": "Save",
    "modal.delete": "Delete",
    "modal.confirmDelete": "Delete \"{name}\"?",
    "opt.year": "{y}",
    "opt.month": "{m}",
    "opt.day": "{d}",
    "opt.dayOfMonth": "Day {d}",
    "opt.monthOfQuarter": "Month {m}",
    "type.anniversary": "Anniversary",
    "type.birthday": "Birthday",
    "type.cycle": "Recurring event",
    "settings.section": "Data file",
    "settings.display.section": "Card display",
    "settings.show.zodiac": "Zodiac",
    "settings.show.constellation": "Star sign",
    "settings.show.lunar": "Lunar date on solar birthdays",
    "settings.show.leapTag": "Leap month and leap day tags",
    "settings.current": "Current: {path}",
    "settings.notFound": "No data file found. Click \"Rescan\" to look for one; it is also created automatically when you add a day with \"+\" in the view.",
    "settings.confirmStorage": "Save",
    "settings.pendingPath": "Preview",
    "settings.changeNative": "Change",
    "settings.storageTitle": "Data and storage",
    "settings.discard": "Cancel",
    "settings.path.name": "File path",
    "settings.path.desc": "Scans list candidates only. Saving changes the path without moving files.",
    "settings.path.ph": "e.g. Notes/Important Days.md",
    "settings.path.invalid": "The path must be inside the vault, end with .md and contain no \"..\" (e.g. Notes/Important Days.md). The previous value was kept.",
    "settings.scan.name": "Auto scan",
    "settings.scan.btn": "Rescan",
    "settings.scan.busy": "Scanning…",
    "settings.scan.multi": "Found {n} files. No automatic switch. Set the file path manually: {list}",
    "settings.scan.found": "Found: {path}",
    "settings.scan.same": "The current file is up to date",
    "settings.scan.none": "No data file found",
    "list.sep": ", "
  }
};

var I18N_LANG = "zh-CN";

function tr(key, vars) {
  var dict = I18N[I18N_LANG] || I18N["zh-CN"];
  var s = dict[key];
  if (s === undefined) s = I18N["zh-CN"][key];
  if (s === undefined) return key;
  if (!vars) return s;
  if (I18N_LANG === "en") {
    s = s.replace(/\{(\w+)\} (day|month|year)s\b/g, (phrase, key, unit) =>
      vars[key] === 1 ? `{${key}} ${unit}` : phrase);
  }
  return s.replace(/\{(\w+)\}/g, function (m0, name) {
    return vars[name] === undefined || vars[name] === null ? m0 : String(vars[name]);
  });
}

function resolveLanguage(code) {
  if (!code || typeof code !== "string") return "en";
  const lower = code.toLowerCase();
  if (lower.indexOf("zh") !== 0) return "en";
  if (/hant|tw|hk|mo/.test(lower)) return "zh-TW";
  return "zh-CN";
}

function momentLocale() {
  const m = typeof window !== "undefined" ? window.moment : null;
  return m && typeof m.locale === "function" ? m.locale() : "en";
}
function applyLanguage() {
  let code;
  try {
    code = typeof import_obsidian2.getLanguage === "function" ? import_obsidian2.getLanguage() : momentLocale();
  } catch {
    code = momentLocale();
  }
  I18N_LANG = resolveLanguage(code);
  return I18N_LANG;
}

var MONTH_SHORT_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var WEEKDAY_NAMES_I18N = {
  "zh-TW": ["週日", "週一", "週二", "週三", "週四", "週五", "週六"],
  "en": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
};
var WEEKDAY_LONG_I18N = {
  "zh-CN": ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
  "zh-TW": ["週一", "週二", "週三", "週四", "週五", "週六", "週日"],
  "en": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
};
var LUNAR_MONTH_NAMES_TW = ["正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "冬", "臘"];
var ZODIAC_I18N = {
  "zh-TW": ["鼠", "牛", "虎", "兔", "龍", "蛇", "馬", "羊", "猴", "雞", "狗", "豬"],
  "en": ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"]
};
var CONSTELLATION_I18N = {
  "zh-TW": { "摩羯座": "摩羯座", "水瓶座": "水瓶座", "双鱼座": "雙魚座", "白羊座": "牡羊座", "金牛座": "金牛座", "双子座": "雙子座", "巨蟹座": "巨蟹座", "狮子座": "獅子座", "处女座": "處女座", "天秤座": "天秤座", "天蝎座": "天蠍座", "射手座": "射手座" },
  "en": { "摩羯座": "Capricorn", "水瓶座": "Aquarius", "双鱼座": "Pisces", "白羊座": "Aries", "金牛座": "Taurus", "双子座": "Gemini", "巨蟹座": "Cancer", "狮子座": "Leo", "处女座": "Virgo", "天秤座": "Libra", "天蝎座": "Scorpio", "射手座": "Sagittarius" }
};
function localizeConstellation(name) {
  const table = CONSTELLATION_I18N[I18N_LANG];
  return (table && table[name]) || name;
}

function fmtYMD(y, m, d) {
  if (I18N_LANG === "en") return `${MONTH_SHORT_EN[m - 1]} ${d}, ${y}`;
  return `${y}年${m}月${d}日`;
}
function monthOption(m) {
  return I18N_LANG === "en" ? MONTH_SHORT_EN[m - 1] : tr("opt.month", { m });
}

var DATA_FORMATS = {
  "zh-CN": {
    h1: "重要日子",
    sections: { anniversary: "纪念日", birthday: "生日", cycle: "周期事件" },
    lunar: "农历",
    lunarLeap: "农历闰",
    cycle: { monthly: "每月", quarterly: "每季度", yearly: "每年", weekly: "每周" },
    file: "重要日子.md"
  },
  "zh-TW": {
    h1: "重要日子",
    sections: { anniversary: "紀念日", birthday: "生日", cycle: "週期事件" },
    lunar: "農曆",
    lunarLeap: "農曆閏",
    cycle: { monthly: "每月", quarterly: "每季", yearly: "每年", weekly: "每週" },
    file: "重要日子.md"
  },
  "en": {
    h1: "Important Days",
    sections: { anniversary: "Anniversaries", birthday: "Birthdays", cycle: "Recurring Events" },
    lunar: "lunar",
    lunarLeap: "lunar leap",
    cycle: { monthly: "monthly", quarterly: "quarterly", yearly: "yearly", weekly: "weekly" },
    file: "Important Days.md"
  }
};
function dataFormat(lang) { return DATA_FORMATS[lang] || DATA_FORMATS["zh-CN"]; }

var CYCLE_WORD_TYPE = {
  "每月": "monthly", "每季度": "quarterly", "每季": "quarterly", "每年": "yearly", "每周": "weekly", "每週": "weekly",
  "monthly": "monthly", "quarterly": "quarterly", "yearly": "yearly", "weekly": "weekly"
};
var CYCLE_FIELD_RE = /^(每月|每季度|每季|每年|每周|每週|monthly|quarterly|yearly|weekly)\s+(.+)$/i;

function isDataH1Text(text) {
  const t = String(text || "").trim();
  return t === "重要日子" || t.toLowerCase() === "important days";
}
function contentHasDataH1(content) {
  const lines = String(content || "").replace(/^\uFEFF/, "").split("\n");
  const { mask: fenced } = scanDayMarkdown(lines);
  return lines.some((l, i) => !fenced[i] && isDataH1Line(l.trim()));
}
function isDataH1Line(trimmed) {
  const m = /^#(?!#)\s*(.*)$/.exec(trimmed);
  return !!m && isDataH1Text(m[1]);
}
function sectionTypeOf(name) {
  if (name.includes("生日") || /birthday/i.test(name)) return "birthday";
  if (name.includes("纪念日") || name.includes("紀念日") || /anniversar/i.test(name)) return "anniversary";
  if (name.includes("周期") || name.includes("週期") || /recurring/i.test(name)) return "cycle";
  return null;
}
function parseLunarMarker(field) {
  const f = String(field || "").trim();
  if (f === "农历" || f === "農曆") return { leap: false };
  if (f === "农历闰" || f === "農曆閏") return { leap: true };
  const en = f.toLowerCase().replace(/\s+/g, " ");
  if (en === "lunar") return { leap: false };
  if (en === "lunar leap") return { leap: true };
  return null;
}

function detectDaysFileLang(content) {
  const lines = String(content || "").replace(/^\uFEFF/, "").split("\n");
  const { mask: fenced } = scanDayMarkdown(lines);
  const score = { "zh-CN": 0, "zh-TW": 0, "en": 0 };
  let chinese = false;
  for (let i = 0; i < lines.length; i++) {
    if (fenced[i]) continue;
    const t = lines[i].trim();
    if (t.startsWith("# ") || /^#[^#\s]/.test(t)) {
      if (isDataH1Line(t)) {
        if (/[a-z]/i.test(t)) score.en++;
        else chinese = true;
      }
      continue;
    }
    if (t.startsWith("## ")) {
      const name = t.slice(3);
      if (name.includes("纪念日") || name.includes("周期")) score["zh-CN"]++;
      else if (name.includes("紀念日") || name.includes("週期")) score["zh-TW"]++;
      else if (name.includes("生日")) chinese = true;
      else if (sectionTypeOf(name)) score.en++;
      continue;
    }
    if (!lines[i].startsWith("- ")) continue;
    const parts = t.slice(2).split("|").map((p) => p.trim());
    if (parts.length < 2) continue;
    const marker = parts[2] || "";
    if (marker.startsWith("农历")) score["zh-CN"]++;
    else if (marker.startsWith("農曆")) score["zh-TW"]++;
    else if (/^lunar/i.test(marker)) score.en++;
    const cm = parts[1].match(CYCLE_FIELD_RE);
    if (cm) {
      const w = cm[1];
      if (w === "每周" || w === "每季度") score["zh-CN"]++;
      else if (w === "每週" || w === "每季") score["zh-TW"]++;
      else if (/^[a-z]/i.test(w)) score.en++;
      else chinese = true;
    }
  }
  const best = Math.max(score["zh-CN"], score["zh-TW"], score.en);
  if (best === 0) {
    if (chinese) return I18N_LANG === "zh-TW" ? "zh-TW" : "zh-CN";
    return I18N_LANG;
  }
  if (score[I18N_LANG] === best) return I18N_LANG;
  return ["zh-CN", "zh-TW", "en"].find((l) => score[l] === best);
}

var WEEKDAY_NAMES = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

function getDaysUntil(targetDate) {
  // 按本地日历日取 UTC 差，跨夏令时的一天可能只有 23 小时。
  const today = new Date();
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const target = new Date(targetDate);
  const targetUtc = Date.UTC(target.getFullYear(), target.getMonth(), target.getDate());
  const diffTime = targetUtc - todayUtc;
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

function getWeekDay(date) {
  return (WEEKDAY_NAMES_I18N[I18N_LANG] || WEEKDAY_NAMES)[date.getDay()];
}

function getAge(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  // 非闰年统一按 2 月 28 日计算生日和周年。
  const birthDayThisYear = (birth.getMonth() === 1 && birth.getDate() === 29 && !isLeapYear(today.getFullYear()))
    ? 28
    : birth.getDate();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDayThisYear)) {
    age--;
  }
  return Math.max(0, age);
}

function getDaysPassed(startDate) {
  const today = new Date();
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const start = new Date(startDate);
  const startUtc = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const diffTime = todayUtc - startUtc;
  return Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
}

function getMonthsPassed(startDate) {
  const today = new Date();
  const start = new Date(startDate);
  let months = (today.getFullYear() - start.getFullYear()) * 12;
  months += today.getMonth() - start.getMonth();
  const daysInTodayMonth = getDaysInMonth(today.getFullYear(), today.getMonth());
  const effectiveStartDay = Math.min(start.getDate(), daysInTodayMonth);
  if (today.getDate() < effectiveStartDay) {
    months--;
  }
  return Math.max(0, months);
}

function getAnniversaryYears(startDate) {
  const today = new Date();
  const start = new Date(startDate);
  const years = today.getFullYear() - start.getFullYear();
  const monthDiff = today.getMonth() - start.getMonth();
  const dayDiff = today.getDate() - start.getDate();

  if (monthDiff === 0 && dayDiff === 0) {
    return years;
  }
  if (start.getMonth() === 1 && start.getDate() === 29 &&
      today.getMonth() === 1 && today.getDate() === 28 &&
      !isLeapYear(today.getFullYear())) {
    return years;
  }
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    return years - 1;
  }
  return years;
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function isLeapDayBirthday(month, day) {
  return month === 2 && day === 29;
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function createValidDate(year, month, day) {
  const maxDay = getDaysInMonth(year, month);
  const validDay = Math.min(day, maxDay);
  return new Date(year, month, validDay);
}

function getNextCycleDate(cycleType, cycleValue) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const currentDayOfWeek = today.getDay();

  let nextDate;

  switch (cycleType) {
    case "monthly": {
      const day = parseInt(cycleValue);
      nextDate = createValidDate(currentYear, currentMonth, day);

      if (nextDate < today) {
        nextDate = createValidDate(currentYear, currentMonth + 1, day);
      }
      break;
    }

    case "quarterly": {
      const parts = cycleValue.split("-");
      const quarterMonth = parseInt(parts[0]);
      const day = parseInt(parts[1]);

      const currentQuarter = Math.floor(currentMonth / 3);
      const monthInQuarter = (quarterMonth - 1);
      const targetMonth = currentQuarter * 3 + monthInQuarter;

      nextDate = createValidDate(currentYear, targetMonth, day);

      if (nextDate < today) {
        const nextQuarter = currentQuarter + 1;
        const nextTargetMonth = nextQuarter * 3 + monthInQuarter;
        nextDate = createValidDate(currentYear, nextTargetMonth, day);
      }
      break;
    }

    case "yearly": {
      const parts = cycleValue.split("-");
      const month = parseInt(parts[0]) - 1;
      const day = parseInt(parts[1]);

      nextDate = createValidDate(currentYear, month, day);

      if (nextDate < today) {
        nextDate = createValidDate(currentYear + 1, month, day);
      }
      break;
    }

    case "weekly": {
      const targetDayOfWeek = parseInt(cycleValue);
      const jsDayOfWeek = targetDayOfWeek === 7 ? 0 : targetDayOfWeek;

      const daysUntilTarget = (jsDayOfWeek - currentDayOfWeek + 7) % 7;
      const daysToAdd = daysUntilTarget;

      nextDate = new Date(today);
      nextDate.setDate(today.getDate() + daysToAdd);
      break;
    }

    default: {
      console.warn("未知周期类型:", cycleType);
      nextDate = new Date(today);
      break;
    }
  }

  return nextDate;
}

function getCycleTypeText(cycleType) {
  const texts = {
    monthly: "每月",
    quarterly: "每季度",
    yearly: "每年",
    weekly: "每周"
  };
  return texts[cycleType] ? tr("cycle." + cycleType) : "";
}

function getCycleValueText(cycleType, cycleValue) {
  switch (cycleType) {
    case "monthly":
      return tr("cycle.val.monthly", { d: cycleValue });
    case "quarterly": {
      const parts = cycleValue.split("-");
      return tr("cycle.val.quarterly", { m: parts[0], d: parts[1] });
    }
    case "yearly": {
      const parts = cycleValue.split("-");
      if (I18N_LANG === "en") return `${MONTH_SHORT_EN[parseInt(parts[0]) - 1] || parts[0]} ${parseInt(parts[1])}`;
      return `${parts[0]}月${parts[1]}日`;
    }
    case "weekly": {
      const weekDays = WEEKDAY_LONG_I18N[I18N_LANG] || WEEKDAY_LONG_I18N["zh-CN"];
      return weekDays[parseInt(cycleValue) - 1] || "";
    }
    default:
      return cycleValue;
  }
}

var LUNAR_MONTH_NAMES = [
  "正", "二", "三", "四", "五", "六",
  "七", "八", "九", "十", "冬", "腊"
];

var LUNAR_DAY_NAMES = [
  "初一", "初二", "初三", "初四", "初五",
  "初六", "初七", "初八", "初九", "初十",
  "十一", "十二", "十三", "十四", "十五",
  "十六", "十七", "十八", "十九", "二十",
  "廿一", "廿二", "廿三", "廿四", "廿五",
  "廿六", "廿七", "廿八", "廿九", "三十"
];

var ZODIAC_ANIMALS = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];

var CONSTELLATIONS = [
  { name: "摩羯座", start: [1, 1], end: [1, 19] },
  { name: "水瓶座", start: [1, 20], end: [2, 18] },
  { name: "双鱼座", start: [2, 19], end: [3, 20] },
  { name: "白羊座", start: [3, 21], end: [4, 19] },
  { name: "金牛座", start: [4, 20], end: [5, 20] },
  { name: "双子座", start: [5, 21], end: [6, 21] },
  { name: "巨蟹座", start: [6, 22], end: [7, 22] },
  { name: "狮子座", start: [7, 23], end: [8, 22] },
  { name: "处女座", start: [8, 23], end: [9, 22] },
  { name: "天秤座", start: [9, 23], end: [10, 23] },
  { name: "天蝎座", start: [10, 24], end: [11, 22] },
  { name: "射手座", start: [11, 23], end: [12, 21] },
  { name: "摩羯座", start: [12, 22], end: [12, 31] }
];

// 1900–2100 年。低四位为闰月，位 4–15 依次标记正月至腊月的大小月，位 16 标记闰月大小。
var LUNAR_INFO = [
  48424,29984,59984,45733,25776,43440,109156,22176,46480,47778,29984,55894,45648,42160,107701,10960,
  22192,23378,55952,125223,59680,53840,53973,42336,11104,109908,27968,60048,62626,59680,27238,21168,
  42352,103781,46496,27968,95763,29840,110903,43312,21168,86454,43728,22176,121428,47680,46224,54450,
  43344,43735,21344,43728,109733,23328,55888,125475,54432,22872,43376,21856,22358,44368,27936,30036,
  59984,25760,25843,43440,44455,22176,46736,47909,46368,45648,45748,42160,43704,10960,22224,88726,
  55952,55584,59732,53840,58586,42336,11104,12118,27984,60048,62757,59680,53856,21219,42352,44392,
  13728,27984,46741,29840,26928,43444,21168,42416,43746,22176,56663,47680,46224,54581,43344,21200,
  21972,43856,47785,23840,55888,125094,54432,51536,43492,21856,43856,44450,27936,30294,29264,25776,
  25973,51888,21920,22243,46736,62763,46368,45648,118966,42160,19120,11189,23248,46752,55970,55584,
  59991,53840,42320,107733,19296,23376,93475,60560,63784,59680,53856,86374,42352,19808,79444,30032,
  29840,29875,26928,43703,21168,42416,43941,22176,46672,47780,46240,55640,43344,21200,22230,43856,
  23200,23892,55888,54432,58579,51552,52455,21856,43856,109861,27936,59984,29348,26800,27000,19120,
  21936,87398,46752,29984,47444,46160,43184,42226,19120
];

function getLunarYearDays(year) {
  let sum = 348;
  const info = LUNAR_INFO[year - 1900];
  for (let i = 32768; i > 8; i >>= 1) {
    sum += info & i ? 1 : 0;
  }
  return sum + getLeapDays(year);
}

function getLeapDays(year) {
  if (getLeapMonth(year)) {
    return LUNAR_INFO[year - 1900] & 65536 ? 30 : 29;
  }
  return 0;
}

function getLeapMonth(year) {
  return LUNAR_INFO[year - 1900] & 15;
}

function getLunarMonthDays(year, month) {
  return LUNAR_INFO[year - 1900] & (1 << (month + 3)) ? 30 : 29;
}

const lunarOffsets = [0];
for (let y = 1900; y <= 2100; y++) lunarOffsets.push(lunarOffsets[y - 1900] + getLunarYearDays(y));
function solarToLunar(date) {
  let year = date.getFullYear();

  if (year < 1900 || year > 2101) {
    return null;
  }

  const dateUtcMs = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const baseUtcMs = Date.UTC(1900, 0, 31);
  let offset = Math.floor((dateUtcMs - baseUtcMs) / 86400000);
  if (offset < 0) {
    return null;
  }
  if (offset >= lunarOffsets[lunarOffsets.length - 1]) return null;
  let lo = 0, hi = lunarOffsets.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (lunarOffsets[mid] <= offset) lo = mid;
    else hi = mid;
  }
  const lunarYear = 1900 + lo;
  offset -= lunarOffsets[lo];


  const leapMonth = getLeapMonth(lunarYear);
  let isLeap = false;
  let lunarMonth = 1;

  for (let i = 0; i < 13; i++) {
    let daysInMonth;
    if (isLeap) {
      daysInMonth = getLeapDays(lunarYear);
    } else {
      daysInMonth = getLunarMonthDays(lunarYear, lunarMonth);
    }

    if (offset < daysInMonth) {
      break;
    }

    offset -= daysInMonth;

    if (!isLeap && leapMonth === lunarMonth) {
      isLeap = true;
    } else {
      isLeap = false;
      lunarMonth++;
    }
  }

  const lunarDay = offset + 1;
  const zhiIndex = (lunarYear - 4) % 12;

  return {
    year: lunarYear,
    month: lunarMonth,
    day: lunarDay,
    isLeap,
    zodiac: ZODIAC_ANIMALS[zhiIndex]
  };
}

function lunarToSolar(year, month, day, isLeap = false) {
  if (year < 1900 || year > 2100) {
    return null;
  }
  if (!(month >= 1 && month <= 12) || !(day >= 1 && day <= 30)) {
    console.warn("农历月份/日期超出范围:", year, month, day);
    return null;
  }

  let offset = lunarOffsets[year - 1900];


  const leapMonth = getLeapMonth(year);
  for (let m = 1; m < month; m++) {
    offset += getLunarMonthDays(year, m);
    if (m === leapMonth) {
      offset += getLeapDays(year);
    }
  }

  if (isLeap && leapMonth === month) {
    offset += getLunarMonthDays(year, month);
  }

  const maxDay = isLeap && leapMonth === month ? getLeapDays(year) : getLunarMonthDays(year, month);
  if (day > maxDay) day = maxDay;

  offset += day - 1;

  const baseDate = new Date(1900, 0, 31);
  baseDate.setDate(baseDate.getDate() + offset);

  return baseDate;
}

function getLunarDateText(lunarDate) {
  if (!lunarDate) return "";
  if (I18N_LANG === "en") return `${lunarDate.isLeap ? "leap " : ""}${lunarDate.month}/${lunarDate.day}`;
  const tw = I18N_LANG === "zh-TW";
  const monthName = (tw ? LUNAR_MONTH_NAMES_TW : LUNAR_MONTH_NAMES)[lunarDate.month - 1];
  const monthText = lunarDate.isLeap ? `${tw ? "閏" : "闰"}${monthName}月` : `${monthName}月`;
  const dayText = LUNAR_DAY_NAMES[lunarDate.day - 1];
  return `${monthText}${dayText}`;
}

function getZodiac(year) {
  const index = (year - 4) % 12;
  return (ZODIAC_I18N[I18N_LANG] || ZODIAC_ANIMALS)[index >= 0 ? index : index + 12];
}

function getConstellation(month, day) {
  for (const c of CONSTELLATIONS) {
    const [startMonth, startDay] = c.start;
    const [endMonth, endDay] = c.end;

    if (startMonth === endMonth) {
      if (month === startMonth && day >= startDay && day <= endDay) return c.name;
    } else {
      if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay)) return c.name;
    }
  }
  return "摩羯座";
}

let invalidDayLineNoticeShown = false;
function warnInvalidDayLine(reason, line) {
  console.warn(`重要日子：跳过${reason}的行:`, line);
  if (!invalidDayLineNoticeShown) {
    invalidDayLineNoticeShown = true;
    new import_obsidian2.Notice(tr("notice.invalidLine"));
  }
}

function isValidCycleValue(cycleType, value) {
  const num = (s) => /^\d+$/.test(s) ? parseInt(s) : NaN;
  switch (cycleType) {
    case "monthly":
      return num(value) >= 1 && num(value) <= 31;
    case "quarterly": {
      const parts = value.split("-");
      return parts.length === 2 && num(parts[0]) >= 1 && num(parts[0]) <= 3 && num(parts[1]) >= 1 && num(parts[1]) <= 31;
    }
    case "yearly": {
      const parts = value.split("-");
      if (parts.length !== 2) return false;
      const m = num(parts[0]);
      const d = num(parts[1]);
      // 周期允许登记到 31 日，短月按月末计算。
      return m >= 1 && m <= 12 && d >= 1 && d <= 31;
    }
    case "weekly":
      return num(value) >= 1 && num(value) <= 7;
    default:
      return false;
  }
}

// 与 Obsidian 的判定一致：首行恰好是 --- 才算属性区开始，结束于下一行行首的 ---。
// Obsidian 不校验 YAML 内容是否合法（无效属性同样整块隐藏），... 也不是结束标记。
function frontmatterEnd(lines) {
  if (!/^\uFEFF?---[ \t]*\r?$/.test(lines[0] || "")) return -1;
  for (let i = 1; i < lines.length; i++) if (/^---[ \t]*\r?$/.test(lines[i])) return i;
  return lines.length;
}

function scanDayMarkdown(lines) {
  const start = frontmatterEnd(lines) + 1;
  const mask = new Array(lines.length).fill(false);
  mask.fill(true, 0, start);
  let fence = null;
  for (let i = start; i < lines.length; i++) {
    if (!fence && /^(?: {4}|\t)/.test(lines[i])) { mask[i] = true; continue; }
    const t = lines[i].trim();
    if (fence) {
      mask[i] = true;
      const close = new RegExp(`^${fence.char}{${fence.length},}$`);
      if (close.test(t)) fence = null;
    } else {
      const open = t.match(/^(`{3,}|~{3,})(.*)$/);
      if (open && !(open[1][0] === "`" && open[2].includes("`"))) {
        fence = { char: open[1][0], length: open[1].length, line: i };
        mask[i] = true;
      }
    }
  }
  const roots = [];
  for (let i = start; i < lines.length; i++) {
    if (!mask[i] && (/^#\s+/.test(lines[i].trim()) || isDataH1Line(lines[i].trim()))) roots.push(i);
  }
  const dataRoots = roots.filter(i => isDataH1Line(lines[i].trim()));
  const first = dataRoots[0] ?? start;
  const end = roots.find(i => i > first && dataRoots.length) ?? lines.length;
  if (dataRoots.length) {
    mask.fill(true, 0, first);
    mask.fill(true, end);
  } else if (roots.length) mask.fill(true);
  return { mask, first, end, roots, dataRoots, openLine: fence ? fence.line : -1 };
}

function parseDays(content) {
  const days = [];
  const lines = content.split("\n");
  let currentType = null;
  const { mask: fenced } = scanDayMarkdown(lines);

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    const trimmed = line.trim();

    if (fenced[lineIdx]) continue;

    if (trimmed.startsWith("# ")) {
      currentType = null;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      const sectionName = trimmed.slice(3).trim();
      currentType = sectionTypeOf(sectionName);
      continue;
    }

    if (!line.startsWith("- ")) continue;
    if (!currentType) continue;
    const item = trimmed.slice(2);
    const parts = item.split("|").map(p => p.trim());

    if (parts.length >= 2) {
      const name = parts[0];
      const dateStr = parts[1];
      const thirdField = parts[2] || "";
      // 未知标记和额外列属于用户正文，跳过以免改写。
      const lunarMarker = parseLunarMarker(thirdField);
      if (parts.length > 3 || (parts.length === 3 && !lunarMarker)) {
        continue;
      }
      const isLunar = !!lunarMarker;
      const isLeapMonth = !!(lunarMarker && lunarMarker.leap);

        if (currentType === "cycle") {
          const cycleMatch = dateStr.match(CYCLE_FIELD_RE);
          if (!cycleMatch) {
            warnInvalidDayLine("无法识别周期写法", line);
            continue;
          }
          if (cycleMatch) {
            const cycleTypeText = cycleMatch[1];
            const cycleValue = cycleMatch[2].trim();

            const cycleType = CYCLE_WORD_TYPE[cycleTypeText.toLowerCase()];

            if (!cycleType || !isValidCycleValue(cycleType, cycleValue)) {
              warnInvalidDayLine("非法/未知周期", line);
              continue;
            }

            days.push({
              id: `${name}-${cycleType}-${cycleValue}`,
              name,
              type: "cycle",
              cycleType,
              cycleValue,
              srcLine: lineIdx,
              srcText: trimmed,
              srcType: "cycle"
            });
          }
        } else {
          const dateMatch = dateStr.match(/(?:^|\D)(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)/);
          if (dateMatch) {
            const year = parseInt(dateMatch[1]);
            const month = parseInt(dateMatch[2]);
            const day = parseInt(dateMatch[3]);

            if (year < 1900 || year > 2100) {
              warnInvalidDayLine("年份超出支持范围（1900-2100）", line);
              continue;
            }
            if (month < 1 || month > 12 || day < 1 || day > 31) {
              warnInvalidDayLine("非法日期", line);
              continue;
            }
            const effectiveIsLunar = currentType === "birthday" && isLunar;
            const effectiveIsLeapMonth = effectiveIsLunar && isLeapMonth;
            // 农历按三十日上限登记，遇小月由 lunarToSolar 折算到月末。
            const maxDay = effectiveIsLunar ? 30 : getDaysInMonth(year, month - 1);
            if (day > maxDay) {
              warnInvalidDayLine("非法日期", line);
              continue;
            }

            const dayObj = {
              id: `${name}-${dateStr}`,
              name,
              year,
              month,
              day,
              type: currentType,
              isLunar: effectiveIsLunar,
              isLeapMonth: effectiveIsLeapMonth,
              srcLine: lineIdx,
              srcText: trimmed,
              srcType: currentType
            };
            const dateStart = dateMatch.index + (/^\D/.test(dateMatch[0]) ? 1 : 0);
            const datePrefix = dateStr.slice(0, dateStart);
            const dateSuffix = dateStr.slice(dateMatch.index + dateMatch[0].length);
            if (datePrefix) dayObj._datePrefix = datePrefix;
            if (dateSuffix) dayObj._dateSuffix = dateSuffix;
            days.push(dayObj);
          } else {
            warnInvalidDayLine("无法识别日期", line);
          }
        }
      }
  }

  const seen = /* @__PURE__ */ new Map();
  for (const d of days) {
    const key = `${d.id}|${d.type}`;
    const n = seen.get(key) || 0;
    seen.set(key, n + 1);
    if (n > 0) {
      d.id = `${d.id}#${n + 1}`;
    }
    d._key = JSON.stringify([d.srcLine, d.type, d.srcText]);
  }

  return days;
}

function generateDaysContent(days, lang = I18N_LANG) {
  const fmt = dataFormat(lang);
  const birthdays = days.filter(d => d.type === "birthday");
  const anniversaries = days.filter(d => d.type === "anniversary");
  const cycles = days.filter(d => d.type === "cycle");

  let content = `# ${fmt.h1}\n\n`;

  const sections = [
    ["anniversary", anniversaries],
    ["birthday", birthdays],
    ["cycle", cycles]
  ];
  for (const [type, list] of sections) {
    const lines = [];
    for (const day of list) {
      if (type === "cycle" && !fmt.cycle[day.cycleType]) {
        console.warn("跳过未知周期类型:", day);
        continue;
      }
      lines.push(formatDayLine(day, lang));
    }
    if (list.length === 0) continue;
    content += `## ${fmt.sections[type]}\n`;
    for (const line of lines) content += `${line}\n`;
    content += "\n";
  }

  return content;
}

function formatDayLine(day, lang = I18N_LANG) {
  const fmt = dataFormat(lang);
  if (day.type === "cycle") {
    const cycleText = fmt.cycle[day.cycleType] || "";
    const cycleName = [day.name, (day._datePrefix || "").trim(), (day._dateSuffix || "").trim()]
      .filter(Boolean).join(" ");
    return `- ${cycleName} | ${cycleText} ${day.cycleValue}`;
  }
  const dateStr = `${day.year}-${String(day.month).padStart(2, "0")}-${String(day.day).padStart(2, "0")}`;
  let line = `- ${day.name} | ${day._datePrefix || ""}${dateStr}${day._dateSuffix || ""}`;
  if (day.type === "birthday" && day.isLunar) {
    line += ` | ${day.type === "birthday" && day.isLeapMonth ? fmt.lunarLeap : fmt.lunar}`;
  }
  return line;
}

function conflict() { throw new Error(tr("error.conflict")); }
function recordKey(d) {
  const value = d.type === "cycle" ? [d.cycleType, ...String(d.cycleValue).split("-").map(Number)]
    : [d.year, d.month, d.day, !!d.isLunar, !!d.isLeapMonth];
  return JSON.stringify([d.type, d.name.trim(), ...value]);
}
function validPath(path) {
  return typeof path === "string" && /[^/]+\.md$/i.test(path) && !/[\\:*?"<>|\x00-\x1f]/.test(path)
    && path.split("/").every(p => p && p === p.trim() && !p.endsWith(".") && p !== ".md");
}
function applyDaysUpdate(original, days, base) {
  const eol = original.includes("\r\n") ? "\r\n" : "\n";
  const lines = original.split("\n");
  const { mask, first, end, roots, dataRoots, openLine } = scanDayMarkdown(lines);
  if (first >= lines.length || dataRoots.length > 1 || (roots.length && !dataRoots.length)) conflict();
  const lang = detectDaysFileLang(original), fmt = dataFormat(lang);
  const current = new Map(days.filter(d => d._key).map(d => [d._key, d]));
  const added = days.filter(d => !d._key);
  const counts = new Map();
  for (const d of days) counts.set(recordKey(d), (counts.get(recordKey(d)) || 0) + 1);
  const edits = new Map(), injections = new Map(), tails = new Map();
  const limit = openLine >= first ? Math.min(end, openLine) : end;
  for (const old of base) {
    const d = current.get(old._key), i = old.srcLine;
    if (d && recordKey(d) === recordKey(old)) continue;
    if (mask[i] || lines[i]?.trim() !== old.srcText || i >= limit) conflict();
    if (d && counts.get(recordKey(d)) > 1) throw new Error(tr("notice.dupDay"));
    if (d && d.type === old.type) {
      edits.set(i, formatDayLine(d, lang) + (lines[i].endsWith("\r") ? "\r" : ""));
      continue;
    }
    if (d?.type === "cycle" && (old._datePrefix || old._dateSuffix)) throw new Error(tr("error.notes"));
    let j = i + 1, last = i;
    for (; j < end; j++) {
      const row = lines[j];
      if (!row.trim()) continue;
      if (!mask[j] && /^(?:- |#{1,6}\s)/.test(row)) break;
      if (!d || !/^(?:[ \t]+|>)/.test(row) || /^\s*(```|~~~)/.test(row)) throw new Error(tr("error.notes"));
      last = j;
    }
    if (d) { added.push(d); tails.set(d, lines.slice(i + 1, last + 1)); }
    for (let k = i; k <= last; k++) edits.set(k, null);
  }
  const inject = (at, rows) => injections.set(at, [...(injections.get(at) || []), ...rows]);
  const created = new Set();
  for (const d of added) {
    if (counts.get(recordKey(d)) > 1) throw new Error(tr(d.type === "cycle" ? "notice.dupCycle" : "notice.dupDay"));
    let header = -1, at = limit;
    for (let i = first; i < limit; i++) {
      if (mask[i]) continue;
      const t = lines[i].trim();
      if (header !== -1 && /^#{1,6}\s/.test(t)) { at = i; break; }
      if (t.startsWith("## ") && sectionTypeOf(t.slice(3)) === d.type) header = i;
    }
    while (at > (header < 0 ? first : header + 1) && !lines[at-1].trim()) at--;
    if (header < 0 && !created.has(d.type)) {
      inject(at, ["", `## ${fmt.sections[d.type]}`]); created.add(d.type);
    }
    inject(at, [formatDayLine(d, lang), ...(tails.get(d) || [])]);
  }
  const out = [];
  for (let i = 0; i <= lines.length; i++) {
    if (injections.has(i)) out.push(...injections.get(i));
    if (i < lines.length && edits.get(i) !== null) out.push(edits.get(i) ?? lines[i]);
  }
  if (!dataRoots.length) {
    const bom = first === 0 && out[0]?.startsWith("\uFEFF");
    if (bom) out[0] = out[0].slice(1);
    out.splice(first, 0, (bom ? "\uFEFF" : "") + "# " + fmt.h1, "");
  }
  const result = out.map(r => r.replace(/\r$/, "")).join(eol);
  const fresh = parseDays(result);
  if (fresh.length !== days.length) conflict();
  for (const d of fresh) {
    const key = recordKey(d);
    if (!counts.get(key)) conflict();
    counts.set(key, counts.get(key) - 1);
  }
  return result;
}















var import_obsidian = require("obsidian");

var VIEW_TYPE_IMPORTANT_DAYS = "important-days-view";

var ImportantDaysView = class extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.days = [];
    this._baseDays = [];
    this._pressTimers = new Set();
    this._activeModal = null;
  }

  getViewType() {
    return VIEW_TYPE_IMPORTANT_DAYS;
  }

  getDisplayText() {
    return tr("plugin.name");
  }

  getIcon() {
    return "heart";
  }

  async onOpen() {
    try {
      await this._onOpenInner();
    } catch (e) {
      console.error("重要日子：视图初始化失败:", e);
      this.contentEl.empty();
      const err = this.contentEl.createDiv("id-empty");
      err.createEl("p").textContent = tr("view.initFail");
      const msg = err.createEl("p", { cls: "id-error-msg" });
      msg.textContent = String(e && e.message ? e.message : e);
    }
  }

  async _onOpenInner() {
    this._closed = false;
    this.contentEl.empty();
    this.rootEl = this.contentEl.createDiv("important-days-container");
    this.rootEl.createDiv("id-loading").textContent = tr("view.loading");
    try { await this.loadDays(); } catch { new import_obsidian.Notice(tr("notice.readFail")); }
    this.render();
  }

  acceptSnapshot(s) {
    if (this._closed || this.plugin.settings.dataFile !== s.path) return;
    this._snapshot = s;
    this.days = s.days.slice();
    this._baseDays = s.days;
  }

  async loadDays() {
    const s = await this.plugin.readSnapshot();
    if (s) this.acceptSnapshot(s);
  }

  async saveDays(snapshot, days) {
    const plugin = this.plugin;
    const run = () => this._saveDaysImpl(snapshot, days);
    const q = (plugin._writeQueue || Promise.resolve()).then(run, run);
    plugin._writeQueue = q.catch(() => {});
    return q;
  }

  async _saveDaysImpl(s, days) {
    const { vault } = this.app, plugin = this.plugin;
    const check = () => {
      if (!s || plugin._closed || !validPath(s.path) || plugin.settings.dataFile !== s.path ||
          plugin._switching || (vault.getAbstractFileByPath(s.path) || null) !== s.file) conflict();
    };
    check();
    const { file, path } = s;
    const transform = original => {
      check();
      if (original !== s.text) conflict();
      return applyDaysUpdate(original, days, s.days);
    };
    let content, target = file;
    if (file) {
      if (typeof vault.process === "function") content = await vault.process(file, transform);
      else {
        content = transform(await vault.read(file));
        if (await vault.read(file) !== s.text) conflict();
        check();
        await vault.modify(file, content);
      }
    } else {
      await this.ensureFolderExists(path.substring(0, path.lastIndexOf("/")));
      check();
      content = generateDaysContent(days);
      if (parseDays(content).length !== days.length) conflict();
      target = await vault.create(path, content);
    }
    if (plugin.settings.dataFile !== path || vault.getAbstractFileByPath(path) !== target || plugin._closed) return;
    plugin._epoch++;
    const next = { path, file: target, text: content, days: parseDays(content) };
    this.acceptSnapshot(next);
    plugin.broadcast(next, this);
    plugin.refreshView();
  }




  async ensureFolderExists(dirPath) {
    if (!dirPath) return;
    if (this.app.vault.getAbstractFileByPath(dirPath) instanceof import_obsidian.TFolder) return;
    const parent = dirPath.substring(0, dirPath.lastIndexOf("/"));
    if (parent) await this.ensureFolderExists(parent);
    if (!this.app.vault.getAbstractFileByPath(dirPath)) {
      await this.app.vault.createFolder(dirPath);
    }
  }

  render() {
    try {
      this._renderCards();
    } catch (e) {
      console.error("重要日子：视图渲染失败:", e);
      this.rootEl.empty();
      const err = this.rootEl.createDiv("id-empty");
      err.createEl("p").textContent = tr("view.renderFail");
      const msg = err.createEl("p", { cls: "id-error-msg" });
      msg.textContent = String(e && e.message ? e.message : e);
    }
  }

  _renderCards() {
    if (!this.plugin.settings.dataFile) {
      this._signature = null;
      this.rootEl.empty();
      const box = this.rootEl.createDiv("id-empty");
      const hits = this.plugin._candidates || [];
      box.createEl("p", { text: this.plugin._scanPending ? tr("settings.scan.busy") : hits.length ? tr("settings.scan.multi", { n: hits.length, list: hits.join(tr("list.sep")) }) : tr("settings.notFound") });
      return;
    }
    const old = this.rootEl.querySelector(".id-cards-container");
    const scroll = old?.scrollTop || 0;
    const active = this.rootEl.ownerDocument.activeElement;
    const context = JSON.stringify([formatDate(new Date()), this.plugin.settings.display, this.plugin.settings.dataFile, I18N_LANG]);
    const signature = JSON.stringify([context, this._snapshot?.text, !!this._snapshot?.file]);
    if (signature === this._signature && this.rootEl.querySelector(".id-header")) return;
    this._signature = signature;
    const reuse = context === this._context && old ? this._cards : null;
    this._context = context;
    this._cards = new Map();
    for (const timer of this._pressTimers) window.clearTimeout(timer);
    this._pressTimers.clear();
    this.rootEl.empty();

    const file = this.app.vault.getAbstractFileByPath(this.plugin.settings.dataFile);
    const fileExists = file instanceof import_obsidian.TFile;

    const header = this.rootEl.createDiv("id-header");
    const h2 = header.createEl("h2");
    h2.textContent = tr("plugin.name");

    const btnGroup = header.createDiv("id-header-btns");

    const refreshBtn = btnGroup.createEl("button", { cls: "id-refresh-btn" });
    refreshBtn.textContent = "↻";
    refreshBtn.title = tr("view.refresh");
    refreshBtn.setAttribute("aria-label", tr("view.refresh"));
    refreshBtn.addEventListener("click", async () => {
      if (refreshBtn.disabled) return;
      refreshBtn.disabled = true;
      this.plugin._preloadDays();
      try {
        await this.loadDays();
      } catch {
        new import_obsidian.Notice(tr("notice.readFail"));
      }
      refreshBtn.disabled = false;
      this.render();
    });

    const addBtn = btnGroup.createEl("button", { cls: "id-add-btn" });
    addBtn.title = tr("view.add");
    addBtn.setAttribute("aria-label", tr("view.add"));
    addBtn.addEventListener("click", () => this.showAddModal());

    if (!fileExists) {
      const empty = this.rootEl.createDiv("id-empty");
      const p1 = empty.createEl("p", { cls: "id-empty-strong" });
      p1.textContent = tr("empty.noFile");

      const p2 = empty.createEl("p", { cls: "id-empty-path" });
      p2.textContent = tr("empty.path", { path: this.plugin.settings.dataFile });

      empty.createEl("div", { cls: "id-empty-divider" });

      const p3 = empty.createEl("p", { cls: "id-empty-strong" });
      p3.textContent = tr("empty.fixTitle");

      const ul = empty.createEl("ul", { cls: "id-empty-list" });

      const li1 = ul.createEl("li");
      li1.textContent = tr("empty.fixRescan");

      const li2 = ul.createEl("li");
      li2.textContent = tr("empty.fixCreate");

      return;
    }

    const firstRender = !this._renderedOnce;
    this._renderedOnce = true;
    const cardsContainer = this.rootEl.createDiv("id-cards-container");
    if (firstRender) cardsContainer.addClass("id-animating");

    const sortedDays = this.getSortedDays();

    for (const day of sortedDays) {
      const key = JSON.stringify([day.type, day.id, day.srcText]);
      let card = reuse?.get(key);
      if (card) cardsContainer.appendChild(card);
      else card = this.renderCard(cardsContainer, day);
      if (card) {
        card._day = day;
        this._cards.set(key, card);
      }
    }
    cardsContainer.scrollTop = scroll;
    if (active && cardsContainer.contains(active)) active.focus({ preventScroll: true });


    if (this.days.length === 0) {
      const empty = this.rootEl.createDiv("id-empty");
      const p1 = empty.createEl("p");
      p1.textContent = tr("empty.noDays");
      const p2 = empty.createEl("p");
      p2.textContent = tr("empty.noDaysHint");
    }
  }

  getSortedDays() {
    this._dates = new WeakMap();
    return this.days.map(day => ({ day, delta: this.getDaysUntilNext(day) }))
      .sort((a, b) => a.delta - b.delta).map(item => item.day);
  }





  getDaysUntilNext(day) {
    if (day.type === "cycle") {
      const nextDate = getNextCycleDate(day.cycleType, day.cycleValue);
      this._dates?.set(day, nextDate);
      if (!nextDate || isNaN(nextDate.getTime())) return Infinity;
      return getDaysUntil(nextDate);
    } else if (day.type === "birthday") {
      const nextBirthday = this.getNextBirthday(day);
      this._dates?.set(day, nextBirthday);
      if (!nextBirthday || isNaN(nextBirthday.getTime())) return Infinity;
      return getDaysUntil(nextBirthday);
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const year = today.getFullYear();
      const startDate = createValidDate(day.year, day.month - 1, day.day);
      let next;
      if (startDate > today) {
        next = startDate;
      } else {
        next = createValidDate(year, day.month - 1, day.day);
        if (next < today) {
          next = createValidDate(year + 1, day.month - 1, day.day);
        }
      }
      this._dates?.set(day, next);
      return getDaysUntil(next);
    }
  }

  getNextBirthday(day) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startSolar = day.isLunar
      ? lunarToSolar(day.year, day.month, day.day, day.isLeapMonth && getLeapMonth(day.year) === day.month)
      : createValidDate(day.year, day.month - 1, day.day);
    if (startSolar && !isNaN(startSolar.getTime()) && startSolar > today) return startSolar;

    const isLeapBirthday = !day.isLunar && isLeapDayBirthday(day.month, day.day);

    const todayLunar = day.isLunar ? solarToLunar(today) : null;
    let nextYear = todayLunar ? todayLunar.year : today.getFullYear();
    let nextMonth = day.month - 1;
    let nextDay = day.day;

    let next;
    if (day.isLunar) {
      const leapMonth = getLeapMonth(nextYear);
      const isLeapMonthBirthday = day.isLeapMonth && leapMonth === day.month;

      next = isLeapMonthBirthday
        ? lunarToSolar(nextYear, day.month, day.day, true)
        : lunarToSolar(nextYear, day.month, day.day, false);
      if (!next) return null;
    } else {
      next = new Date(nextYear, nextMonth, nextDay);

      if (isLeapBirthday && !isLeapYear(nextYear)) {
        next = new Date(nextYear, 1, 28);
      }
    }

    if (next < today) {
      nextYear++;

      if (day.isLunar) {
        const leapMonth = getLeapMonth(nextYear);
        const isLeapMonthBirthday = day.isLeapMonth && leapMonth === day.month;

        if (isLeapMonthBirthday) {
          next = lunarToSolar(nextYear, day.month, day.day, true);
        } else {
          next = lunarToSolar(nextYear, day.month, day.day, false);
        }
      } else {
        next = new Date(nextYear, nextMonth, nextDay);

        if (isLeapBirthday && !isLeapYear(nextYear)) {
          next = new Date(nextYear, 1, 28);
        }
      }
    }

    return next;
  }

  getBirthdayAgeInfo(day, nextBirthday) {
    if (!nextBirthday || isNaN(nextBirthday.getTime())) return null;
    let anchorYear = nextBirthday.getFullYear();
    if (day.isLunar) {
      const nextLunar = solarToLunar(nextBirthday);
      if (nextLunar) anchorYear = nextLunar.year;
    }
    const nextAge = anchorYear - day.year;
    const isToday = getDaysUntil(nextBirthday) === 0;
    const completedAge = Math.max(0, isToday ? nextAge : nextAge - 1);
    return { isToday, completedAge };
  }

  renderCard(container, day) {
    try {
      const card = container.createDiv("id-card");
      card.addClass(
        day.type === "birthday" ? "id-card-birthday"
        : day.type === "cycle" ? "id-card-cycle"
        : "id-card-anniversary"
      );

      let pressTimer = null;
      const cancelPress = () => {
        if (pressTimer) {
          window.clearTimeout(pressTimer);
          this._pressTimers.delete(pressTimer);
          pressTimer = null;
        }
      };
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.title = tr("card.editHint");
      const edit = () => {
        if (card.isConnected && !this._closed && !this._activeModal) this.showEditModal(card._day || day);
      };
      card.addEventListener("keydown", e => {
        if (!e.repeat && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); edit(); }
      });
      let x, y;
      card.addEventListener("touchstart", e => {
        cancelPress();
        if (e.touches.length !== 1) return;
        x = e.touches[0].clientX; y = e.touches[0].clientY;
        pressTimer = window.setTimeout(() => {
          this._pressTimers.delete(pressTimer);
          pressTimer = null;
          edit();
        }, 500);
        this._pressTimers.add(pressTimer);
      });
      card.addEventListener("touchend", cancelPress);
      card.addEventListener("touchmove", e => {
        if (e.touches.length !== 1 || Math.hypot(e.touches[0].clientX - x, e.touches[0].clientY - y) > 10) cancelPress();
      }, { passive: true });
      card.addEventListener("touchcancel", cancelPress);

      card.addEventListener("dblclick", edit);

      card.addEventListener("contextmenu", (e) => e.preventDefault());

      const leftArea = card.createDiv("id-card-left");

      const header = leftArea.createDiv("id-card-header");
      const titleEl = header.createDiv("id-card-title");
      titleEl.textContent = day.name;

      const dateRow = leftArea.createDiv("id-card-date");

      const rightArea = card.createDiv("id-card-right");

      if (day.type === "cycle") {
        this.renderCycleCard(card, day, dateRow, rightArea);
      } else if (day.type === "birthday") {
        this.renderBirthdayCard(card, day, dateRow, rightArea);
      } else {
        this.renderAnniversaryCard(card, day, dateRow, rightArea);
      }
      return card;
    } catch (e) {
      console.error("渲染卡片失败:", e);
      const errorCard = container.createDiv("id-card");
      const errorTitle = errorCard.createDiv("id-card-title");
      errorTitle.textContent = day.name + tr("card.renderErrorSuffix");
    }
  }

  renderBirthdayCard(card, day, dateRow, rightArea) {
    try {
      let solarDate;
      if (day.isLunar) {
        solarDate = lunarToSolar(day.year, day.month, day.day, day.isLeapMonth);
      } else {
        solarDate = new Date(day.year, day.month - 1, day.day);
      }

      if (!solarDate || isNaN(solarDate.getTime())) {
        const mainEl = dateRow.createDiv("id-card-date-main");
        mainEl.textContent = tr("card.invalidDate");
        return;
      }

      const lunarDate = solarToLunar(solarDate);

      const nextBirthdayForAge = this._dates?.get(day) || this.getNextBirthday(day);
      const ageInfo = this.getBirthdayAgeInfo(day, nextBirthdayForAge);
      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);
      const notBornYet = solarDate > todayStart;
      let ageText;
      if (notBornYet) {
        ageText = "";
      } else if (ageInfo) {
        ageText = ageInfo.isToday ? tr("card.ageToday", { n: ageInfo.completedAge }) : tr("card.ageSoon", { n: ageInfo.completedAge + 1 });
      } else {
        ageText = tr("card.ageSoon", { n: getAge(solarDate) + 1 });
      }

      const daysPassed = getDaysPassed(solarDate);

      const weekDayOriginal = getWeekDay(solarDate);

      const lunarYear = lunarDate ? lunarDate.year : day.year;
      const zodiac = getZodiac(lunarYear);
      const constellation = localizeConstellation(getConstellation(solarDate.getMonth() + 1, solarDate.getDate()));

      const isLeapBirthday = !day.isLunar && isLeapDayBirthday(day.month, day.day);
      const isLeapMonthBirthday = day.isLunar && day.isLeapMonth;
      const hasRealLeapMonth = isLeapMonthBirthday && getLeapMonth(day.year) === day.month;

      if (day.isLunar) {
        const lunarText = getLunarDateText({ year: day.year, month: day.month, day: day.day, isLeap: day.isLeapMonth });
        const mainEl = dateRow.createDiv("id-card-date-main");
        const lunarFallback = I18N_LANG === "en" ? `${day.month}/${day.day}` : day.month + "月" + day.day + "日";
        let mainText = tr("card.lunarMain", { text: lunarText || lunarFallback });
        if (hasRealLeapMonth && this.plugin.settings.display.leapTag) {
          mainText += tr("card.leapMonthTag");
        }
        const mainParts = [mainText];
        if (this.plugin.settings.display.zodiac) mainParts.push(tr("card.zodiac", { z: zodiac }));
        if (this.plugin.settings.display.constellation) mainParts.push(constellation);
        mainEl.textContent = mainParts.join(" · ");
        const subEl = dateRow.createDiv("id-card-date-sub");
        subEl.textContent = [`${fmtYMD(solarDate.getFullYear(), solarDate.getMonth() + 1, solarDate.getDate())} ${weekDayOriginal}`, ageText]
          .filter(Boolean).join(" · ");
      } else {
        const mainEl = dateRow.createDiv("id-card-date-main");
        let mainText = fmtYMD(day.year, day.month, day.day);
        if (isLeapBirthday && this.plugin.settings.display.leapTag) {
          mainText += tr("card.leapDayTag");
        }
        mainEl.textContent = [`${mainText} ${weekDayOriginal}`, ageText].filter(Boolean).join(" · ");
        const subParts = [];
        if (lunarDate && this.plugin.settings.display.lunar) subParts.push(tr("card.lunarSub", { text: getLunarDateText(lunarDate) }));
        if (this.plugin.settings.display.zodiac) subParts.push(tr("card.zodiac", { z: zodiac }));
        if (this.plugin.settings.display.constellation) subParts.push(constellation);
        if (subParts.length) {
          const subEl = dateRow.createDiv("id-card-date-sub");
          subEl.textContent = subParts.join(" · ");
        }
      }

      if (!notBornYet) {
        const daysRow = dateRow.createDiv("id-card-days");
        daysRow.textContent = tr("card.bornDays", { n: daysPassed });
      }

      const nextBirthday = nextBirthdayForAge;
      if (!nextBirthday || isNaN(nextBirthday.getTime())) {
        const countdownMain = rightArea.createDiv("id-card-countdown-main");
        countdownMain.textContent = "--";
        const nextRow = dateRow.createDiv("id-card-next");
        nextRow.textContent = tr("card.nextInvalid");
        return;
      }
      const daysUntil = getDaysUntil(nextBirthday);
      const weekDayNext = getWeekDay(nextBirthday);
      const countdownMain = rightArea.createDiv("id-card-countdown-main");
      countdownMain.textContent = daysUntil === 0 ? tr("card.today") : Math.abs(daysUntil);
      if (daysUntil === 0 && tr("card.today").length > 1) countdownMain.addClass("id-card-countdown-word");

      if (daysUntil >= 0 && daysUntil <= 14) {
        countdownMain.addClass("id-card-countdown-soon");
        rightArea.createDiv("id-card-countdown-decoration");
      }

      const nextRow = dateRow.createDiv("id-card-next");
      let nextText = tr("card.next", { date: `${fmtYMD(nextBirthday.getFullYear(), nextBirthday.getMonth() + 1, nextBirthday.getDate())} ${weekDayNext}` });

      if (isLeapBirthday && !isLeapYear(nextBirthday.getFullYear())) {
        nextText += tr("card.leapDayNext", { date: fmtYMD(nextBirthday.getFullYear(), 2, 28) });
      }

      if (isLeapMonthBirthday) {
        const nextLunar = solarToLunar(nextBirthday);
        const nextYearLeapMonth = nextLunar ? getLeapMonth(nextLunar.year) : 0;
        if (nextYearLeapMonth !== day.month) {
          nextText += tr("card.noLeapThisYear");
        }
      }

      nextRow.textContent = nextText;
    } catch (e) {
      console.error("渲染生日卡片失败:", e);
      const mainEl = dateRow.createDiv("id-card-date-main");
      mainEl.textContent = tr("card.renderError");
    }
  }

  renderAnniversaryCard(card, day, dateRow, rightArea) {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const originalDate = new Date(day.year, day.month - 1, day.day);

      const daysPassed = getDaysPassed(originalDate);
      const monthsPassed = getMonthsPassed(originalDate);

      const weekDayOriginal = getWeekDay(originalDate);

      const mainEl = dateRow.createDiv("id-card-date-main");
      mainEl.textContent = `${fmtYMD(day.year, day.month, day.day)} ${weekDayOriginal}`;

      let next = this._dates?.get(day);
      if (!next) {
        next = originalDate > today ? originalDate : createValidDate(today.getFullYear(), day.month - 1, day.day);
        if (next < today) next = createValidDate(today.getFullYear() + 1, day.month - 1, day.day);
      }
      const completedYears = getAnniversaryYears(originalDate);
      const isAnniversaryToday = getDaysUntil(next) === 0;
      let yearsText = null;
      if (isAnniversaryToday && completedYears > 0) {
        yearsText = tr("card.annivToday", { n: completedYears });
      } else if (originalDate < today && completedYears >= 0) {
        yearsText = tr("card.annivSoon", { n: completedYears + 1 });
      }
      if (yearsText) {
        const infoRow = dateRow.createDiv("id-card-date-sub");
        infoRow.textContent = yearsText;
      }

      if (originalDate <= today) {
        const daysRow = dateRow.createDiv("id-card-days");
        daysRow.textContent = tr("card.together", { d: daysPassed, m: monthsPassed });
      }

      const weekDayNext = getWeekDay(next);
      const nextRow = dateRow.createDiv("id-card-next");
      nextRow.textContent = tr("card.next", { date: `${fmtYMD(next.getFullYear(), next.getMonth() + 1, next.getDate())} ${weekDayNext}` });

      const daysUntil = getDaysUntil(next);
      const countdownMain = rightArea.createDiv("id-card-countdown-main");
      countdownMain.textContent = daysUntil === 0 ? tr("card.today") : Math.abs(daysUntil);
      if (daysUntil === 0 && tr("card.today").length > 1) countdownMain.addClass("id-card-countdown-word");

      if (daysUntil >= 0 && daysUntil <= 14) {
        countdownMain.addClass("id-card-countdown-soon");
        rightArea.createDiv("id-card-countdown-decoration");
      }
    } catch (e) {
      console.error("渲染纪念日卡片失败:", e);
      const mainEl = dateRow.createDiv("id-card-date-main");
      mainEl.textContent = tr("card.renderError");
    }
  }

  renderCycleCard(card, day, dateRow, rightArea) {
    try {
      const nextDate = this._dates?.get(day) || getNextCycleDate(day.cycleType, day.cycleValue);
      if (!nextDate || isNaN(nextDate.getTime())) {
        const mainEl = dateRow.createDiv("id-card-date-main");
        mainEl.textContent = day.name;
        const subEl = dateRow.createDiv("id-card-date-sub");
        subEl.textContent = tr("card.cycleInvalid");
        return;
      }
      const daysUntil = getDaysUntil(nextDate);
      const weekDayNext = getWeekDay(nextDate);

      card.addClass("id-card-cycle");

      const mainEl = dateRow.createDiv("id-card-date-main");
      mainEl.textContent = getCycleValueText(day.cycleType, day.cycleValue);

      const subEl = dateRow.createDiv("id-card-date-sub");
      subEl.textContent = getCycleTypeText(day.cycleType);

      const nextRow = dateRow.createDiv("id-card-next");
      nextRow.textContent = tr("card.next", { date: `${fmtYMD(nextDate.getFullYear(), nextDate.getMonth() + 1, nextDate.getDate())} ${weekDayNext}` });

      const countdownMain = rightArea.createDiv("id-card-countdown-main");
      countdownMain.textContent = daysUntil === 0 ? tr("card.today") : Math.abs(daysUntil);
      if (daysUntil === 0 && tr("card.today").length > 1) countdownMain.addClass("id-card-countdown-word");

      if (daysUntil >= 0 && daysUntil <= 14) {
        countdownMain.addClass("id-card-countdown-soon");
        rightArea.createDiv("id-card-countdown-decoration");
      }
    } catch (e) {
      console.error("渲染周期事件卡片失败:", e);
      const mainEl = dateRow.createDiv("id-card-date-main");
      mainEl.textContent = tr("card.renderError");
    }
  }

  sweepModalChrome(m) {
    m.containerEl.querySelectorAll(".modal-header-button, .modal-close-button").forEach((el) => el.remove());
    const header = m.modalEl.querySelector(":scope > .modal-header");
    if (header) header.remove();
  }

  showAddModal() {
    this.showDayModal(null);
  }

  showEditModal(day) {
    this.showDayModal(day);
  }

  showDayModal(editDay) {
    const original = this._snapshot;
    if (!original || original.path !== this.plugin.settings.dataFile || this.plugin._switching || this.plugin._scanPending) {
      new import_obsidian.Notice(tr("notice.readFail"));
      this.plugin.refreshView();
      return;
    }
    const draft = original.days.slice();
    if (this._activeModal || this._saving) return;
    const modal = new import_obsidian.Modal(this.app);
    modal.modalEl.addClass("id-modal", "id-modal-day");
    modal.contentEl.addClass("id-modal-content");
    const modalNode = modal.contentEl;
    const doc = modalNode.ownerDocument;
    const win = doc.defaultView || window;
    let finished = false;
    const removeOverlay = () => { finished = true; modal.close(); };
    let confirmModalRef = null;
    const sweepChrome = () => this.sweepModalChrome(modal);
    sweepChrome();
    win.requestAnimationFrame(sweepChrome);
    win.setTimeout(sweepChrome, 100);

    const title = doc.createElement("h3");
    title.textContent = editDay ? tr("modal.editTitle") : tr("modal.addTitle");
    modalNode.appendChild(title);

    const nameGroup = doc.createElement("div");
    nameGroup.className = "id-modal-group";
    const nameLabel = doc.createElement("label");
    nameLabel.textContent = tr("modal.name");
    const nameInput = doc.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = tr("modal.namePh");
    if (editDay) nameInput.value = editDay.name;
    nameGroup.appendChild(nameLabel);
    nameGroup.appendChild(nameInput);
    modalNode.appendChild(nameGroup);

    const typeGroup = doc.createElement("div");
    typeGroup.className = "id-modal-group";
    const typeLabel = doc.createElement("label");
    typeLabel.textContent = tr("modal.type");
    const typeSelect = doc.createElement("select");
    const optAnniversary = doc.createElement("option");
    optAnniversary.value = "anniversary";
    optAnniversary.textContent = tr("type.anniversary");
    const optBirthday = doc.createElement("option");
    optBirthday.value = "birthday";
    optBirthday.textContent = tr("type.birthday");
    const optCycle = doc.createElement("option");
    optCycle.value = "cycle";
    optCycle.textContent = tr("type.cycle");
    typeSelect.appendChild(optAnniversary);
    typeSelect.appendChild(optBirthday);
    typeSelect.appendChild(optCycle);
    if (editDay) {
      typeSelect.value = editDay.type;
    } else {
      typeSelect.value = "anniversary";
    }
    typeGroup.appendChild(typeLabel);
    typeGroup.appendChild(typeSelect);
    nameInput.setAttribute("aria-label", nameLabel.textContent);
    typeSelect.setAttribute("aria-label", typeLabel.textContent);
    modalNode.appendChild(typeGroup);

    const cycleGroup = doc.createElement("div");
    cycleGroup.className = "id-modal-group";
    const cycleLabel = doc.createElement("label");
    cycleLabel.textContent = tr("modal.cycle");
    cycleGroup.appendChild(cycleLabel);

    const cyclePicker = doc.createElement("div");
    cyclePicker.className = "id-date-picker";

    const cycleTypeSelect = doc.createElement("select");
    const cycleTypes = [
      { value: "monthly", text: tr("cycle.monthly") },
      { value: "quarterly", text: tr("cycle.quarterly") },
      { value: "yearly", text: tr("cycle.yearly") },
      { value: "weekly", text: tr("cycle.weekly") }
    ];
    cycleTypes.forEach(ct => {
      const opt = doc.createElement("option");
      opt.value = ct.value;
      opt.textContent = ct.text;
      cycleTypeSelect.appendChild(opt);
    });

    const cycleValueContainer = doc.createElement("div");
    cycleValueContainer.className = "id-cycle-value";

    let cycleValueInput = null;
    let cycleMonthInput = null;
    let cycleDayInput = null;

    const cycleDrafts = new Map();
    let priorCycle;
    const updateCycleValueInput = () => {
      if (priorCycle) cycleDrafts.set(priorCycle, [cycleValueInput?.value, cycleMonthInput?.value, cycleDayInput?.value]);
      priorCycle = cycleTypeSelect.value;
      cycleValueContainer.innerHTML = "";
      cycleValueInput = null;
      cycleMonthInput = null;
      cycleDayInput = null;
      const cycleType = cycleTypeSelect.value;
      cycleHint.hidden = cycleType === "weekly";

      if (cycleType === "monthly") {
        const daySelect = doc.createElement("select");
        for (let d = 1; d <= 31; d++) {
          const opt = doc.createElement("option");
          opt.value = String(d);
          opt.textContent = tr("opt.dayOfMonth", { d });
          daySelect.appendChild(opt);
        }
        cycleValueInput = daySelect;
        cycleValueContainer.appendChild(daySelect);
      } else if (cycleType === "quarterly") {
        const monthSelect = doc.createElement("select");
        for (let m = 1; m <= 3; m++) {
          const opt = doc.createElement("option");
          opt.value = String(m);
          opt.textContent = tr("opt.monthOfQuarter", { m });
          monthSelect.appendChild(opt);
        }
        cycleMonthInput = monthSelect;

        const daySelect = doc.createElement("select");
        for (let d = 1; d <= 31; d++) {
          const opt = doc.createElement("option");
          opt.value = String(d);
          opt.textContent = tr("opt.dayOfMonth", { d });
          daySelect.appendChild(opt);
        }
        cycleDayInput = daySelect;

        cycleValueContainer.appendChild(monthSelect);
        cycleValueContainer.appendChild(daySelect);
      } else if (cycleType === "yearly") {
        const monthSelect = doc.createElement("select");
        for (let m = 1; m <= 12; m++) {
          const opt = doc.createElement("option");
          opt.value = String(m);
          opt.textContent = monthOption(m);
          monthSelect.appendChild(opt);
        }
        cycleMonthInput = monthSelect;

        const daySelect = doc.createElement("select");
        const rebuildDays = () => {
          // The stored day is the requested day; clamp only when calculating an occurrence.
          const maxDay = 31;
          const currentDay = daySelect.value ? parseInt(daySelect.value) : 1;
          daySelect.innerHTML = "";
          for (let d = 1; d <= maxDay; d++) {
            const opt = doc.createElement("option");
            opt.value = String(d);
            opt.textContent = tr("opt.day", { d });
            daySelect.appendChild(opt);
          }
          daySelect.value = String(Math.min(currentDay, maxDay));
        };
        rebuildDays();
        monthSelect.addEventListener("change", rebuildDays);

        cycleDayInput = daySelect;

        cycleValueContainer.appendChild(monthSelect);
        cycleValueContainer.appendChild(daySelect);
      } else if (cycleType === "weekly") {
        const weekSelect = doc.createElement("select");
        const weekDays = WEEKDAY_LONG_I18N[I18N_LANG] || WEEKDAY_LONG_I18N["zh-CN"];
        weekDays.forEach((wd, i) => {
          const opt = doc.createElement("option");
          opt.value = String(i + 1);
          opt.textContent = wd;
          weekSelect.appendChild(opt);
        });
        cycleValueInput = weekSelect;
        cycleValueContainer.appendChild(weekSelect);
      }
      const saved = cycleDrafts.get(cycleType);
      if (saved) {
        if (cycleValueInput) cycleValueInput.value = saved[0];
        if (cycleMonthInput) {
          cycleMonthInput.value = saved[1];
          cycleMonthInput.dispatchEvent(new win.Event("change"));
          cycleDayInput.value = saved[2];
        }
      }
    };

    cycleTypeSelect.addEventListener("change", updateCycleValueInput);
    cyclePicker.appendChild(cycleTypeSelect);
    cycleGroup.appendChild(cyclePicker);
    cycleGroup.appendChild(cycleValueContainer);

    const cycleHint = doc.createElement("div");
    cycleHint.className = "id-modal-hint";
    cycleHint.textContent = tr("modal.cycleHint");
    cycleGroup.appendChild(cycleHint);
    modalNode.appendChild(cycleGroup);

    const dateGroup = doc.createElement("div");
    dateGroup.className = "id-modal-group";
    const dateLabel = doc.createElement("label");
    dateLabel.textContent = tr("modal.date");
    dateGroup.appendChild(dateLabel);

    const datePicker = doc.createElement("div");
    datePicker.className = "id-date-picker";

    const yearSelect = doc.createElement("select");
    const currentYear = new Date().getFullYear();
    const yearLower = (editDay && editDay.year && editDay.year < 1900) ? editDay.year : 1900;
    const yearUpper = (editDay && editDay.year && editDay.year > currentYear + 50) ? editDay.year : currentYear + 50;
    for (let y = yearUpper; y >= yearLower; y--) {
      const opt = doc.createElement("option");
      opt.value = String(y);
      opt.textContent = tr("opt.year", { y });
      yearSelect.appendChild(opt);
    }
    yearSelect.value = String(editDay && editDay.year ? editDay.year : currentYear);

    const monthSelect = doc.createElement("select");
    for (let m = 1; m <= 12; m++) {
      const opt = doc.createElement("option");
      opt.value = String(m);
      opt.textContent = monthOption(m);
      monthSelect.appendChild(opt);
    }
    if (editDay) {
      monthSelect.value = String(editDay.month);
    } else {
      monthSelect.value = String(new Date().getMonth() + 1);
    }

    const daySelect = doc.createElement("select");
    const updateDays = (isLunarMode) => {
      const currentDay = daySelect.value ? parseInt(daySelect.value) : 1;
      if (isLunarMode) {
        daySelect.innerHTML = "";
        for (let d = 1; d <= 30; d++) {
          const opt = doc.createElement("option");
          opt.value = String(d);
          opt.textContent = I18N_LANG === "en" ? String(d) : (LUNAR_DAY_NAMES[d - 1] || `${d}日`);
          daySelect.appendChild(opt);
        }
        daySelect.value = String(Math.min(currentDay, 30));
      } else {
        const year = parseInt(yearSelect.value);
        const month = parseInt(monthSelect.value);
        const daysInMonth = new Date(year, month, 0).getDate();
        daySelect.innerHTML = "";
        for (let d = 1; d <= daysInMonth; d++) {
          const opt = doc.createElement("option");
          opt.value = String(d);
          opt.textContent = tr("opt.day", { d });
          daySelect.appendChild(opt);
        }
        if (currentDay >= 1 && currentDay <= daysInMonth) {
          daySelect.value = String(currentDay);
        } else if (currentDay > daysInMonth) {
          daySelect.value = String(daysInMonth);
        }
      }
    };

    const updateMonths = (isLunarMode) => {
      const keepMonth = monthSelect.value;
      monthSelect.innerHTML = "";
      for (let m = 1; m <= 12; m++) {
        const opt = doc.createElement("option");
        opt.value = String(m);
        opt.textContent = isLunarMode && I18N_LANG !== "en" ? (I18N_LANG === "zh-TW" ? LUNAR_MONTH_NAMES_TW : LUNAR_MONTH_NAMES)[m - 1] + "月" : monthOption(m);
        monthSelect.appendChild(opt);
      }
      if (keepMonth) monthSelect.value = keepMonth;
    };

    yearSelect.addEventListener("change", () => updateDays(lunarCheck.checked));
    monthSelect.addEventListener("change", () => updateDays(lunarCheck.checked));

    const lunarGroup = doc.createElement("div");
    lunarGroup.className = "id-modal-checkbox";
    const lunarCheck = doc.createElement("input");
    lunarCheck.type = "checkbox";
    lunarCheck.id = "lunar-check";
    const lunarLabel = doc.createElement("span");
    lunarLabel.textContent = tr("modal.lunarDate");
    if (editDay && editDay.isLunar) lunarCheck.checked = true;
    lunarGroup.appendChild(lunarCheck);
    lunarGroup.appendChild(lunarLabel);

    const leapMonthGroup = doc.createElement("div");
    leapMonthGroup.className = "id-modal-checkbox id-leap-month";
    const leapMonthCheck = doc.createElement("input");
    leapMonthCheck.type = "checkbox";
    leapMonthCheck.id = "leap-month-check";
    const leapMonthLabel = doc.createElement("span");
    leapMonthLabel.textContent = tr("modal.leapMonth");
    if (editDay && editDay.isLeapMonth) leapMonthCheck.checked = true;
    leapMonthGroup.appendChild(leapMonthCheck);
    leapMonthGroup.appendChild(leapMonthLabel);

    lunarCheck.addEventListener("change", () => {
      const isLunar = lunarCheck.checked;
      lunarHint.hidden = !isLunar || typeSelect.value !== "birthday";
      if (!isLunar) leapMonthCheck.checked = false;
      updateMonths(isLunar);
      updateDays(isLunar);
      dateLabel.textContent = isLunar ? tr("modal.lunarDate") : tr("modal.date");
      leapMonthGroup.classList.toggle("is-visible", isLunar && typeSelect.value === "birthday");
    });

    lunarGroup.addEventListener("click", (e) => {
      if (e.target !== lunarCheck) {
        lunarCheck.checked = !lunarCheck.checked;
        lunarCheck.dispatchEvent(new win.Event("change"));
      }
    });

    leapMonthGroup.addEventListener("click", (e) => {
      if (e.target !== leapMonthCheck) {
        leapMonthCheck.checked = !leapMonthCheck.checked;
      }
    });

    if (editDay && editDay.type !== "cycle") {
      monthSelect.value = String(editDay.month);
      updateDays(editDay.isLunar);
      daySelect.value = String(editDay.day);
      if (editDay.isLunar) {
        updateMonths(true);
        dateLabel.textContent = tr("modal.lunarDate");
        leapMonthGroup.classList.add("is-visible");
      } else {
        leapMonthGroup.classList.remove("is-visible");
      }
    } else {
      const today = new Date();
      monthSelect.value = String(today.getMonth() + 1);
      updateDays(false);
      daySelect.value = String(today.getDate());
      leapMonthGroup.classList.remove("is-visible");
    }

    datePicker.appendChild(yearSelect);
    datePicker.appendChild(monthSelect);
    datePicker.appendChild(daySelect);
    dateGroup.appendChild(datePicker);
    const dateNames = I18N_LANG === "en" ? ["Year", "Month", "Day"] : ["年", "月", "日"];
    [yearSelect, monthSelect, daySelect].forEach((field, i) => field.setAttribute("aria-label", dateNames[i]));
    cycleTypeSelect.setAttribute("aria-label", cycleLabel.textContent);
    lunarCheck.setAttribute("aria-label", lunarLabel.textContent);
    leapMonthCheck.setAttribute("aria-label", leapMonthLabel.textContent);
    datePicker.classList.add("id-ymd");
    modalNode.appendChild(dateGroup);
    modalNode.appendChild(lunarGroup);
    modalNode.appendChild(leapMonthGroup);
    const lunarHint = doc.createElement("div");
    lunarHint.className = "id-modal-hint";
    lunarHint.textContent = tr("modal.lunarHint");
    modalNode.appendChild(lunarHint);

    let savedLunar = null;
    const toggleInputMode = () => {
      const isCycle = typeSelect.value === "cycle";
      const isBirthday = typeSelect.value === "birthday";

      cycleGroup.style.display = isCycle ? "block" : "none";
      dateGroup.style.display = isCycle ? "none" : "block";
      lunarGroup.style.display = isCycle || !isBirthday ? "none" : "block";
      leapMonthGroup.classList.toggle("is-visible", !isCycle && isBirthday && lunarCheck.checked);
      lunarHint.hidden = !isBirthday || !lunarCheck.checked;

      if (!isBirthday && lunarCheck.checked) {
        savedLunar = { leap: leapMonthCheck.checked, day: daySelect.value, month: monthSelect.value, year: yearSelect.value };
        lunarCheck.checked = false;
        leapMonthCheck.checked = false;
        lunarCheck.dispatchEvent(new win.Event("change"));
        savedLunar.clamped = daySelect.value;
      } else if (isBirthday && savedLunar) {
        if (yearSelect.value === savedLunar.year && monthSelect.value === savedLunar.month && daySelect.value === savedLunar.clamped) {
          lunarCheck.checked = true;
          leapMonthCheck.checked = savedLunar.leap;
          lunarCheck.dispatchEvent(new win.Event("change"));
          daySelect.value = savedLunar.day;
        }
        savedLunar = null;
      }
    };

    typeSelect.addEventListener("change", toggleInputMode);

    if (editDay && editDay.type === "cycle") {
      cycleTypeSelect.value = editDay.cycleType;
      updateCycleValueInput();

      if (editDay.cycleType === "monthly") {
        if (cycleValueInput) cycleValueInput.value = String(parseInt(editDay.cycleValue));
      } else if (editDay.cycleType === "quarterly" || editDay.cycleType === "yearly") {
        const parts = editDay.cycleValue.split("-");
        if (cycleMonthInput && parts[0]) cycleMonthInput.value = String(parseInt(parts[0]));
        if (cycleDayInput && parts[1]) cycleDayInput.value = String(parseInt(parts[1]));
        if (editDay.cycleType === "yearly" && cycleMonthInput) {
          cycleMonthInput.dispatchEvent(new win.Event("change"));
        }
      } else if (editDay.cycleType === "weekly") {
        if (cycleValueInput) cycleValueInput.value = String(Number(editDay.cycleValue));
      }
    } else {
      updateCycleValueInput();
    }

    toggleInputMode();

    const btnGroup = doc.createElement("div");
    btnGroup.className = "id-modal-btns";
    const cancelBtn = doc.createElement("button");
    cancelBtn.textContent = tr("modal.cancel");
    const saveBtn = doc.createElement("button");
    saveBtn.textContent = tr("modal.save");
    saveBtn.className = "id-modal-save";
    btnGroup.appendChild(cancelBtn);
    btnGroup.appendChild(saveBtn);
    modalNode.appendChild(btnGroup);

    let deleteBtn = null;
    if (editDay) {
      deleteBtn = doc.createElement("button");
      deleteBtn.className = "id-modal-delete";
      deleteBtn.textContent = tr("modal.delete");
      modalNode.appendChild(deleteBtn);

      deleteBtn.addEventListener("click", () => {
        const doDelete = async () => {
          deleteBtn.disabled = true;
          saveBtn.disabled = true;
          if (this._saving) return;
          this._saving = true;
          try {
            const next = draft.filter(d => !(d._key === editDay._key && d.type === editDay.type));
            if (next.length === draft.length) {
              removeOverlay();
              throw new Error(tr("error.entryGone"));
            }
            await this.saveDays(original, next);
            this.render();
            removeOverlay();
          } catch (e) {
            this.plugin.refreshView();
            deleteBtn.disabled = false;
            saveBtn.disabled = false;
            console.error("删除失败:", e);
            new import_obsidian.Notice(e && e.message ? e.message : tr("notice.deleteFail"));
          } finally { this._saving = false; }
        };

        const confirmModal = new import_obsidian.Modal(this.app);
        confirmModal.modalEl.addClass("id-modal", "id-modal-confirm");
        confirmModal.contentEl.addClass("id-modal-content");
        const confirmDoc = confirmModal.contentEl.ownerDocument;
        const confirmWin = confirmDoc.defaultView || window;
        const sweepConfirm = () => this.sweepModalChrome(confirmModal);
        sweepConfirm();
        confirmWin.requestAnimationFrame(sweepConfirm);
        confirmWin.setTimeout(sweepConfirm, 100);
        const confirmMsg = confirmDoc.createElement("p");
        confirmMsg.className = "id-confirm-msg";
        confirmMsg.textContent = tr("modal.confirmDelete", { name: editDay.name });
        confirmModal.contentEl.appendChild(confirmMsg);
        const confirmBtns = confirmDoc.createElement("div");
        confirmBtns.className = "id-modal-btns";
        const confirmNo = confirmDoc.createElement("button");
        confirmNo.textContent = tr("modal.cancel");
        const confirmYes = confirmDoc.createElement("button");
        confirmYes.textContent = tr("modal.delete");
        confirmYes.className = "id-modal-danger";
        confirmBtns.appendChild(confirmNo);
        confirmBtns.appendChild(confirmYes);
        confirmModal.contentEl.appendChild(confirmBtns);
        confirmNo.addEventListener("click", () => confirmModal.close());
        confirmYes.addEventListener("click", () => {
          confirmModal.close();
          doDelete();
        });
        confirmModalRef = confirmModal;
        confirmModal.onClose = () => {
          if (confirmModalRef === confirmModal) confirmModalRef = null;
        };
        confirmModal.open();
        confirmNo.focus();
      });
    }

    cancelBtn.addEventListener("click", () => {
      modal.close();
    });

    saveBtn.addEventListener("click", async () => {
      if (saveBtn.disabled) return;
      saveBtn.disabled = true;

      const name = nameInput.value.trim();
      const type = typeSelect.value;

      if (!name) {
        new import_obsidian.Notice(tr("notice.nameRequired"));
        saveBtn.disabled = false;
        return;
      }

      if (name.includes("|")) {
        new import_obsidian.Notice(tr("notice.namePipe"));
        saveBtn.disabled = false;
        return;
      }

      if (this._saving) { saveBtn.disabled = false; return; }
      this._saving = true;
      if (deleteBtn) deleteBtn.disabled = true;
      try {
        if (type === "cycle") {
          const cycleType = cycleTypeSelect.value;
          let cycleValue = "";

          if (cycleType === "monthly") {
            cycleValue = cycleValueInput ? cycleValueInput.value : "1";
          } else if (cycleType === "quarterly" || cycleType === "yearly") {
            const month = cycleMonthInput ? cycleMonthInput.value : "1";
            const day = cycleDayInput ? cycleDayInput.value : "1";
            cycleValue = `${month}-${day}`;
          } else if (cycleType === "weekly") {
            cycleValue = cycleValueInput ? cycleValueInput.value : "1";
          }

          if (!isValidCycleValue(cycleType, cycleValue)) throw new Error(tr("notice.badDate"));
          const cycleId = `${name}-${cycleType}-${cycleValue}`;

          const dupCycle = draft.find(d =>
            !(editDay && d.type === editDay.type && d._key === editDay._key) &&
            d.type === "cycle" &&
            recordKey(d) === recordKey({ name, type, cycleType, cycleValue })
          );
          if (dupCycle) {
            new import_obsidian.Notice(tr("notice.dupCycle"));
            saveBtn.disabled = false;
            return;
          }

          if (editDay) {
            const index = draft.findIndex(d => d._key === editDay._key && d.type === editDay.type);
            if (index < 0) {
              removeOverlay();
              throw new Error(tr("error.entryGone"));
            }
            draft[index] = {
              ...draft[index],
              name,
              type,
              cycleType,
              cycleValue,
              id: cycleId
            };
          } else {
            draft.push({
              id: cycleId,
              name,
              type,
              cycleType,
              cycleValue
            });
          }
        } else {
          const year = parseInt(yearSelect.value);
          const month = parseInt(monthSelect.value);
          const day = parseInt(daySelect.value);
          const isLunar = type === "birthday" && lunarCheck.checked;
          const isLeapMonth = isLunar && leapMonthCheck.checked;

          if (isNaN(year) || isNaN(month) || isNaN(day)) {
            new import_obsidian.Notice(tr("notice.badDate"));
            saveBtn.disabled = false;
            return;
          }

          const dateValue = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const newId = `${name}-${dateValue}`;

          const dupDay = draft.find(d =>
            !(editDay && d.type === editDay.type && d._key === editDay._key) &&
            d.type === type &&
            recordKey(d) === recordKey({ name, type, year, month, day, isLunar, isLeapMonth })
          );
          if (dupDay) {
            new import_obsidian.Notice(tr("notice.dupDay"));
            saveBtn.disabled = false;
            return;
          }

          if (editDay) {
            const index = draft.findIndex(d => d._key === editDay._key && d.type === editDay.type);
            if (index < 0) {
              removeOverlay();
              throw new Error(tr("error.entryGone"));
            }
            draft[index] = { ...draft[index], name, type, year, month, day, isLunar, isLeapMonth, id: newId };
          } else {
            draft.push({
              id: newId,
              name,
              type,
              year,
              month,
              day,
              isLunar,
              isLeapMonth
            });
          }
        }

        await this.saveDays(original, draft);
        this.render();
        removeOverlay();
      } catch (e) {
        this.plugin.refreshView();
        saveBtn.disabled = false;
        console.error("保存失败:", e);
        new import_obsidian.Notice(e && e.message ? e.message : tr("notice.saveFail"));
      } finally {
        this._saving = false;
        if (deleteBtn) deleteBtn.disabled = false;
        draft.splice(0, draft.length, ...original.days);
      }
    });

    nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) {
        saveBtn.click();
      }
    });

    const fields = () => JSON.stringify([...modalNode.querySelectorAll("input,select")].map(el => el.type === "checkbox" ? el.checked : el.value));
    const initial = fields();
    const close = modal.close.bind(modal);
    modal.close = () => {
      if (!finished && !this._closed) {
        if (this._saving || confirmModalRef) return;
        if (fields() !== initial) {
          const ask = new import_obsidian.Modal(this.app);
          confirmModalRef = ask;
          ask.modalEl.addClass("id-modal", "id-modal-confirm");
          ask.contentEl.addClass("id-modal-content");
          ask.contentEl.createEl("p", { cls: "id-confirm-msg", text: tr("modal.discard") });
          const row = ask.contentEl.createDiv("id-modal-btns");
          const stay = row.createEl("button", { text: tr("modal.cancel") });
          stay.onclick = () => ask.close();
          row.createEl("button", { cls: "id-modal-danger", text: tr("modal.discardAction") }).onclick = () => { ask.close(); removeOverlay(); };
          ask.onClose = () => { confirmModalRef = null; };
          ask.open(); stay.focus();
          return;
        }
      }
      close();
    };
    const viewport = win.visualViewport;
    const fit = () => {
      modal.modalEl.style.setProperty("--id-visible", `${Math.min(win.innerHeight, viewport?.height || win.innerHeight)}px`);
      const active = doc.activeElement;
      if (modalNode.contains(active)) active.scrollIntoView({ block: "nearest" });
    };
    viewport?.addEventListener("resize", fit);
    win.addEventListener("resize", fit);
    this._activeModal = modal;
    modal.open();
    modal.onClose = () => {
      viewport?.removeEventListener("resize", fit);
      win.removeEventListener("resize", fit);
      if (confirmModalRef) confirmModalRef.close();
      if (this._activeModal === modal) this._activeModal = null;
    };
    fit();
    if (!import_obsidian.Platform?.isMobile) nameInput.focus();
  }

  async onClose() {
    this._closed = true;
    for (const t of this._pressTimers) {
      window.clearTimeout(t);
    }
    this._pressTimers.clear();
    if (this._activeModal) {
      this._activeModal.close();
      this._activeModal = null;
    }
    this._cards?.clear();
    this._signature = null;
  }
};

var ImportantDaysSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  // Share the row definitions with Obsidian versions before 1.13.
  display() {
    this.containerEl.empty();
    for (const def of this.getSettingDefinitions()) {
      const row = new import_obsidian2.Setting(this.containerEl).setName(def.name);
      if (def.desc) row.setDesc(def.desc);
      def.render(row);
    }
  }
  openDialog(title, build) {
    const modal = new (class extends import_obsidian2.Modal {
      close() { if (!this.contentEl.inert) super.close(); }
      onClose() { this.contentEl.empty(); }
    })(this.app);
    modal.titleEl.setText(title);
    modal.modalEl.addClass("id-storage-dialog");
    modal.contentEl.addClass("id-config");
    modal.onOpen = () => build(modal.contentEl, () => {
      modal.contentEl.inert = false;
      modal.close();
    });
    modal.open();
  }
  getSettingDefinitions() {
    const plugin = this.plugin;
    const rows = [];
    const displayKeys = ["zodiac", "constellation", "lunar", "leapTag"];
    for (const key of displayKeys) {
      rows.push({name:tr("settings.show." + key), render: row => {
        row.addToggle((toggle) => {
          toggle.setValue(plugin.settings.display[key]);
          toggle.onChange(async (value) => {
            const old = plugin.settings.display[key];
            plugin.settings.display[key] = value;
            toggle.setDisabled(true);
            try { await plugin.saveSettings(); }
            catch {
              plugin.settings.display[key] = old;
              toggle.setValue(old);
              new import_obsidian2.Notice(tr("notice.saveFail"));
            } finally { toggle.setDisabled(false); }
            plugin.refreshView();
          });
        });
      }});
    }

    rows.push({name:tr("settings.storageTitle"), render: row => {
      row.settingEl.addClass("id-destination");
      const refresh = () => row.setDesc(this.destination());
      refresh();
      row.addButton(btn => btn.setButtonText(tr("settings.changeNative")).onClick(() => {
        this.openDialog(tr("settings.storageTitle"), (el,close) => this.storage(el,close,() => {
          close();
          refresh();
        }));
      }));
    }});
    return rows;
  }
  destination() {
    const path = this.plugin.settings.dataFile;
    return path ? (this.app.vault.getAbstractFileByPath(path) instanceof import_obsidian2.TFile ? path : tr("settings.scan.none") + ": " + path) : tr("settings.scan.none");
  }
  storage(fold, close, done) {
    const plugin = this.plugin;
    const committed = plugin.settings.dataFile;
    const exists = this.app.vault.getAbstractFileByPath(committed) instanceof import_obsidian2.TFile;
    if (committed && !exists) fold.createDiv({cls:"pref-path", text:tr("settings.notFound")});
    let draft = committed || dataFormat(I18N_LANG).file, input, selected, busy = false;
    const row = new import_obsidian2.Setting(fold).setName(tr("settings.path.name")).setDesc(tr("settings.path.desc"));
    row.addText(t => {
      input = t;
      t.setPlaceholder(tr("settings.path.ph")).setValue(draft).onChange(value => {
        selected = null;
        draft = value.trim().replace(/\\/g,"/");
        preview();
      });
    });
    const choices = fold.createDiv("id-path-choices");
    const pending = fold.createDiv("pref-path");
    const preview = () => pending.setText(tr("settings.pendingPath") + ": " + draft);
    preview();
    const show = paths => {
      choices.empty();
      for (const path of paths || []) {
        const file = this.app.vault.getAbstractFileByPath(path);
        choices.createEl("button", {text:path}).onclick = () => {
          if (busy) return;
          if (!(file instanceof import_obsidian2.TFile) || this.app.vault.getAbstractFileByPath(path) !== file) return new import_obsidian2.Notice(tr("notice.readFail"));
          selected = file;
          input.setValue(draft = path);
          preview();
        };
      }
    };
    show(plugin._candidates);
    const actions = new import_obsidian2.Setting(fold);
    row.addButton(b => b.setButtonText(tr("settings.scan.btn")).onClick(async () => {
      b.setDisabled(true);
      try {
        const hits = await scanForDataFiles(this.app);
        if (!fold.isConnected || plugin._closed || committed !== plugin.settings.dataFile) return;
        show(hits);
        if (!hits.length) choices.setText(tr("settings.scan.none"));
      } catch { new import_obsidian2.Notice(tr("notice.readFail")); }
      finally { b.setDisabled(false); }
    }));
    actions.settingEl.addClass("id-storage-actions");
    actions.addButton(b => b.setButtonText(tr("settings.discard")).onClick(() => { if (!busy) close(); }));
    actions.addButton(b => b.setCta().setButtonText(tr("settings.confirmStorage")).onClick(async () => {
      if (busy) return;
      const node = this.app.vault.getAbstractFileByPath(draft);
      if (!validPath(draft) || (node && !(node instanceof import_obsidian2.TFile)) || (selected && selected !== node) || committed !== plugin.settings.dataFile) {
        new import_obsidian2.Notice(tr("settings.path.invalid")); return;
      }
      busy = true;
      fold.inert = true;
      try {
        if (node) await this.app.vault.read(node);
        if (!fold.isConnected || node !== this.app.vault.getAbstractFileByPath(draft) || committed !== plugin.settings.dataFile) throw Error();
        if (await plugin.switchPath(draft) && fold.isConnected) done();
      } catch { new import_obsidian2.Notice(tr("notice.readFail")); }
      finally { busy = false; fold.inert = false; }
    }));

  }

};

var DEFAULT_SETTINGS = {
  dataFile: "",
  display: { zodiac: true, constellation: true, lunar: true, leapTag: true }
};

async function scanForDataFiles(app) {
  const hits = [];
  const files = app.vault.getMarkdownFiles();
  for (const file of files) {
    try {
      const cache = app.metadataCache.getFileCache(file);
      const headings = cache ? cache.headings : null;
      if (headings) {
        if (headings.some((h) => h.level === 1 && isDataH1Text(h.heading))) {
          hits.push(file.path);
        }
        continue;
      }
      if (contentHasDataH1(await app.vault.cachedRead(file))) {
        hits.push(file.path);
      }
    } catch {
    }
  }
  return hits;
}

var ImportantDaysPlugin = class extends import_obsidian2.Plugin {
  async onload() {
    this._closed = false;
    applyLanguage();
    await this.loadSettings();

    if (!this.settings.dataFile) {
      let existingDefault = null;
      for (const p of ["重要日子.md", "Important Days.md"]) {
        const f = this.app.vault.getAbstractFileByPath(p);
        if (!(f instanceof import_obsidian2.TFile)) continue;
        try {
          const c = await this.app.vault.cachedRead(f);
          if (contentHasDataH1(c) || parseDays(c).length > 0) { existingDefault = p; break; }
        } catch {
        }
      }
      const fallback = existingDefault || dataFormat(I18N_LANG).file;
      this._scanPending = true;
      this.app.workspace.onLayoutReady(() => {
        if (this._closed) return;
        this._scanTimer = window.setTimeout(async () => {
          try {
            const hits = await scanForDataFiles(this.app);
            if (this._closed || !this._scanPending || this.settings.dataFile || this._switching) return;
            if (existingDefault && !hits.includes(existingDefault)) hits.push(existingDefault);
            if (hits.length > 0) {
              this._candidates = hits;
              new import_obsidian2.Notice(tr("settings.scan.multi", { n: hits.length, list: hits.join(tr("list.sep")) }), 10000);
            } else {
              await this.switchPath(fallback);
            }
          } catch (e) {
            console.error("自动扫描数据文件失败:", e);
          } finally {
            this._scanPending = false;
            if (!this.settings.dataFile && !this._closed) {
              for (const {view} of this.app.workspace.getLeavesOfType(VIEW_TYPE_IMPORTANT_DAYS)) {
                if (view instanceof ImportantDaysView) view.render();
              }
            }
          }
        }, 0);
      });
    }

    this._epoch = 0;

    this.registerView(
      VIEW_TYPE_IMPORTANT_DAYS,
      (leaf) => new ImportantDaysView(leaf, this)
    );

    this.addRibbonIcon("heart", tr("plugin.name"), () => {
      this.activateView();
    });

    this.addCommand({
      id: "open-view",
      name: tr("cmd.open"),
      callback: () => this.activateView()
    });

    this.addSettingTab(new ImportantDaysSettingTab(this.app, this));

    this._lastRenderDate = formatDate(new Date());
    this.registerInterval(window.setInterval(() => {
      const today = formatDate(new Date());
      if (today !== this._lastRenderDate) {
        this._lastRenderDate = today;
        this.refreshView();
      }
    }, 60 * 1000));

    this.registerEvent(
      this.app.vault.on("modify", (file) => {
        if (file instanceof import_obsidian2.TFile && file.path === this.settings.dataFile) {
          this.refreshView();
        }
      })
    );

    this.registerEvent(
      this.app.vault.on("create", (file) => {
        if (file instanceof import_obsidian2.TFile && file.path === this.settings.dataFile) {
          this.refreshView();
        }
      })
    );

    this.registerEvent(
      this.app.vault.on("delete", (file) => {
        if (file instanceof import_obsidian2.TFile && file.path === this.settings.dataFile) {
          this.refreshView();
        }
      })
    );

    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => {
        if (oldPath === this.settings.dataFile) {
          if (file instanceof import_obsidian2.TFile && validPath(file.path)) void this.switchPath(file.path);
          else this.refreshView();
        } else if (file instanceof import_obsidian2.TFile && file.path === this.settings.dataFile) {
          this.refreshView();
        }
      })
    );
  }

  async loadSettings() {
    const raw = await this.loadData();
    const rawDisplay = raw && typeof raw.display === "object" && raw.display !== null ? raw.display : {};
    const display = {};
    for (const k of Object.keys(DEFAULT_SETTINGS.display)) {
      display[k] = typeof rawDisplay[k] === "boolean" ? rawDisplay[k] : DEFAULT_SETTINGS.display[k];
    }
    this.settings = {
      dataFile: raw && typeof raw.dataFile === "string" ? raw.dataFile : DEFAULT_SETTINGS.dataFile,
      display
    };
  }

  async saveSettings() {
    const save = () => this.saveData({ ...this.settings, display: { ...this.settings.display } });
    const task = (this._settingsQueue || Promise.resolve()).then(save, save);
    this._settingsQueue = task.catch(() => {});
    return task;
  }

  _preloadDays() {
    this._epoch++;
    this._reading = null;
  }

  async readSnapshot() {
    const path = this.settings.dataFile, epoch = this._epoch;
    if (!validPath(path) || this._switching || this._closed) return null;
    if (this._reading?.path === path && this._reading.epoch === epoch) return this._reading.job;
    const vault = this.app.vault, file = vault.getAbstractFileByPath(path) || null;
    if (file && !(file instanceof import_obsidian2.TFile)) conflict();
    const job = (async () => {
      const text = file ? await vault.read(file) : "";
      if (epoch !== this._epoch || path !== this.settings.dataFile || this._closed || (vault.getAbstractFileByPath(path) || null) !== file) return null;
      return { path, file, text, days: parseDays(text) };
    })();
    this._reading = { path, epoch, job };
    try { return await job; } finally { if (this._reading?.job === job) this._reading = null; }
  }

  broadcast(s, skip) {
    for (const {view} of this.app.workspace.getLeavesOfType(VIEW_TYPE_IMPORTANT_DAYS)) {
      if (view !== skip && view instanceof ImportantDaysView && !view._closed) {
        view.acceptSnapshot(s);
        view.render();
      }
    }
  }

  async switchPath(path) {
    if (!validPath(path) || this._switching || this._closed) return false;
    this._scanPending = false;
    const before = this.settings.dataFile;
    this._switching = true;
    try {
      const apply = async () => {
        await this.saveData({...this.settings, dataFile: path, display: {...this.settings.display}});
        this.settings.dataFile = path;
      };
      const job = (this._settingsQueue || Promise.resolve()).then(apply, apply);
      this._settingsQueue = job.catch(() => {});
      await job;
      this._candidates = null;
      for (const {view} of this.app.workspace.getLeavesOfType(VIEW_TYPE_IMPORTANT_DAYS)) {
        if (view instanceof ImportantDaysView && view.rootEl && !view._closed) {
          view._snapshot = null;
          view.days = [];
          view._signature = null;
          view.rootEl.empty();
          view.rootEl.createDiv("id-loading").textContent = tr("view.loading");
        }
      }
      return true;
    } catch {
      this.settings.dataFile = before;
      new import_obsidian2.Notice(tr("notice.saveFail"));
      return false;
    } finally {
      this._switching = false;
      this.refreshView();
    }
  }

  async activateView() {
    const { workspace } = this.app;
    const existingLeaf = workspace.getLeavesOfType(VIEW_TYPE_IMPORTANT_DAYS)[0];

    if (existingLeaf) {
      workspace.revealLeaf(existingLeaf);
      return;
    }

    let leaf = workspace.getRightLeaf(false);
    if (!leaf) {
      leaf = workspace.getLeaf(true);
    }
    if (leaf) {
      await leaf.setViewState({ type: VIEW_TYPE_IMPORTANT_DAYS });
      workspace.revealLeaf(leaf);
    } else {
      new import_obsidian2.Notice(tr("notice.openFail"), 3000);
    }
  }

  refreshView() {
    if (this._closed) return;
    this._preloadDays();
    window.clearTimeout(this._refreshTimer);
    this._refreshTimer = window.setTimeout(async () => {
      if (!this.app.workspace.getLeavesOfType(VIEW_TYPE_IMPORTANT_DAYS).length) return;
      try {
        const s = await this.readSnapshot();
        if (s) this.broadcast(s);
      } catch {
        new import_obsidian2.Notice(tr("notice.readFail"));
        for (const { view } of this.app.workspace.getLeavesOfType(VIEW_TYPE_IMPORTANT_DAYS)) {
          if (view instanceof ImportantDaysView && !view._snapshot && view.rootEl) view.render();
        }
      }
    }, 150);
  }


  onunload() {
    this._closed = true;
    if (this._scanTimer) {
      window.clearTimeout(this._scanTimer);
      this._scanTimer = null;
    }
    if (this._refreshTimer) {
      window.clearTimeout(this._refreshTimer);
      this._refreshTimer = null;
    }
  }
};

module.exports = ImportantDaysPlugin;
