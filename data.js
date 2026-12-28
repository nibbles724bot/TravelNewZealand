// 行程內容都在這裡。價格為 2026 年 12 月查到的參考價，真的要去時請重查。
const DAYS = [
  { title: '出發，飛向南半球', sky: '#cfc6f5', art: 'plane', drive: '', stay: '機上',
    plan: ['從台灣搭國際線出發'], tip: '二月的紐西蘭是夏天，短袖和外套都要帶。' },
  { title: '抵達基督城', sky: '#ffd3df', art: 'city', drive: '', stay: '基督城',
    photos: ['tram', 'cafe'],
    plan: ['搭車進市區，大約半小時', '吃飯、補眠'], tip: '剛飛完長途先不開車，隔天再取車。' },
  { title: '基督城散步日', sky: '#c9ebf2', art: 'garden', drive: '約 0.5 小時', stay: '基督城',
    photos: ['avon', 'garden', 'cardboard', 'riverside'],
    plan: ['早上到機場取車', '植物園', 'Avon River 河邊', '紙教堂', 'Riverside Market 找吃的'], tip: '市區景點走路就到，車子只有去周邊才用得上。' },
  { title: '城堡山的大石頭', sky: '#ffe8a8', art: 'rocks', drive: '約 3 小時', stay: 'Geraldine',
    photos: ['castle', 'castle2', 'geraldine'],
    plan: ['基督城開到城堡山，1 小時 15 分', '在石灰岩之間走走，停 1 到 1.5 小時', '開到 Geraldine 小鎮，1 小時 45 分'], tip: 'Geraldine 是中途休息站，隔天到蒂卡波只要 50 分鐘。' },
  { title: '蒂卡波看星星', sky: '#b9b0ee', art: 'church', drive: '約 50 分鐘', stay: '蒂卡波',
    photos: ['stars', 'church', 'tekapo'],
    plan: ['下午到好牧羊人教堂', '湖邊散步', '等天黑看星星'], tip: '挑月亮小的晚上最清楚。自己看免費，Dark Sky Project 觀星團要先訂，陰天可能取消。' },
  { title: '庫克山到皇后鎮', sky: '#c9ebf2', art: 'mountain', drive: '約 4.5 小時', stay: '皇后鎮',
    photos: ['cook', 'tasman', 'wanaka', 'crown', 'cardrona', 'skyline'],
    plan: ['Tasman Glacier View 步道，30 到 40 分鐘', 'Kea Point 步道，約 1 小時', '瓦納卡湖邊吃午餐', '走 Crown Range Road，停觀景台和 Cardrona Hotel', '傍晚搭 Skyline 纜車看日落'], tip: '整趟車程最長的一天，早點出門。二月日落大約 20:50。' },
  { title: '米爾福德峽灣', sky: '#bfe6dc', art: 'fjord', drive: '', stay: '皇后鎮',
    photos: ['milford', 'cruise', 'bowen'],
    plan: ['從皇后鎮搭玻璃頂巴士出發', '峽灣遊船 1 小時 45 分', '晚上回皇后鎮'], tip: '來回大約 12 小時 40 分。交給巴士開，自己可以在車上睡。' },
  { title: '噴射船和湖邊公路', sky: '#ffd3df', art: 'jet', drive: '約 1.8 小時', stay: '皇后鎮',
    photos: ['jet', 'jet2', 'road', 'shed'],
    plan: ['早上坐 Shotover Jet，25 分鐘', '沿湖開到 Glenorchy，單程 45 分鐘', '短步道、拍照，想騎馬也可以'], tip: 'Shotover Jet 要先訂，從鎮上開車 10 分鐘就到。' },
  { title: '飛去奧克蘭', sky: '#cfc6f5', art: 'plane', drive: '約 0.5 小時', stay: '奧克蘭',
    photos: ['lake'],
    plan: ['皇后鎮早午餐、湖邊散步', '中午到機場還車', '直飛奧克蘭，1 小時 50 分'], tip: '基督城取車、皇后鎮還車，記得問異地還車費。' },
  { title: '北島第一天', sky: '#c9ebf2', art: 'tower', drive: '', stay: '奧克蘭',
    photos: ['auckland', 'night'],
    plan: ['奧克蘭市區', 'Sky Tower'], tip: '這天還沒排滿，上面是候選。市區搭大眾運輸就好。' },
  { title: '北島第二天', sky: '#bfe6dc', art: 'ferry', drive: '', stay: '奧克蘭',
    photos: ['waiheke', 'bay', 'ferry'],
    plan: ['搭渡輪去 Waiheke 島', '晚上收行李'], tip: '也可以和前一天對調，看哪天天氣好。' },
  { title: '醒來，回台北', sky: '#ffe8a8', art: 'plane', drive: '', stay: '回家',
    plan: ['早上退房，到機場約半小時', '奧克蘭直飛台北'], tip: '選中午的班機，就不用摸黑起床。' },
];

const WISHES = [
  { id: 'stars', photo: 'stars', name: '在蒂卡波看星星', day: 5, cost: '自己看免費，觀星團 NZ$139 起' },
  { id: 'milford', photo: 'cruise', name: '坐船進米爾福德峽灣', day: 7, cost: '一日遊 NT$4,085–5,333' },
  { id: 'glacier', photo: 'cook', name: '走庫克山的短步道', day: 6, cost: '免費' },
  { id: 'jet', photo: 'jet2', name: '坐 Shotover Jet 尖叫', day: 8, cost: 'NZ$199' },
  { id: 'rocks', photo: 'castle', name: '在城堡山的石頭間迷路', day: 4, cost: '免費' },
  { id: 'skyline', photo: 'skyline', name: '搭 Skyline 纜車等日落', day: 6, cost: 'NZ$69' },
  { id: 'horse', photo: 'dart', name: '在 Glenorchy 騎馬', day: 8, cost: 'NZ$149–199' },
  { id: 'waiheke', photo: 'waiheke', name: '搭渡輪去 Waiheke 島', day: 11, cost: '來回 NZ$62' },
];

// dx、dy 是地名相對圖釘的位置，a 是文字對齊
const STOPS = [
  { name: '基督城', photo: 'tram', lon: 172.64, lat: -43.53, dx: 14, dy: 5, a: 'start', days: [2, 3], text: '旅程起點，住兩晚。植物園和紙教堂都能走路到。' },
  { name: '城堡山', photo: 'castle2', lon: 171.72, lat: -43.23, dx: 0, dy: -15, a: 'middle', days: [4], text: '草原上散落著巨大的石灰岩。' },
  { name: 'Geraldine', photo: 'geraldine', lon: 171.24, lat: -44.09, dx: 8, dy: 22, a: 'start', days: [4], text: '往蒂卡波路上的安靜小鎮，住一晚。' },
  { name: '蒂卡波', photo: 'tekapo', lon: 170.48, lat: -44.0, dx: -4, dy: 25, a: 'middle', days: [5], text: '湖邊的小教堂和滿天星星，住一晚。' },
  { name: '庫克山', photo: 'tasman', lon: 170.1, lat: -43.73, dx: -13, dy: -6, a: 'end', days: [6], text: '走兩條短步道看冰河，不過夜。' },
  { name: '瓦納卡', photo: 'wanaka', lon: 169.13, lat: -44.7, dx: 14, dy: 6, a: 'start', days: [6], text: '湖邊吃午餐，接著走 Crown Range Road。' },
  { name: '皇后鎮', photo: 'lake', lon: 168.66, lat: -45.03, dx: 6, dy: 25, a: 'middle', days: [6, 7, 8], text: '住三晚。纜車、噴射船和 Glenorchy 都從這裡出發。' },
  { name: '米爾福德峽灣', photo: 'milford', lon: 167.93, lat: -44.67, dx: 0, dy: -15, a: 'middle', days: [7], text: '從皇后鎮搭巴士當天來回。' },
  { name: '奧克蘭', photo: 'auckland', lon: 174.76, lat: -36.85, dx: 14, dy: 5, a: 'start', days: [9, 10, 11], text: '從皇后鎮飛過來，住三晚，再直飛回台北。' },
];

const TODO = [
  ['passport', '護照效期', '離開紐西蘭後還要有 3 個月以上'],
  ['nzeta', 'NZeTA 和 IVL', '最晚出發前 72 小時申請'],
  ['declare', '紐西蘭旅客申報', '食物和沾了泥土的登山鞋都要申報'],
  ['idp', '國際駕照', '監理站辦理，NT$250。當地靠左行駛'],
  ['insurance', '旅遊保險', '確認包含租車和戶外活動'],
  ['esim', 'eSIM 或漫遊', ''],
  ['offline', '下載離線地圖', '山區常常沒有訊號'],
];

// 預算：cur 是幣別，min、max 是一份的價錢，per 是一份給誰用
// person 每人一份，room 兩人一間，car 全部人共用一台
// pick 是可以勾選的活動，值是預設要不要算進去
const RATE = 17.8; // 1 紐幣換多少台幣，2026 年 12 月中的匯率
const BUDGET = [
  { id: 'fly-out', name: '台北飛基督城', cur: 'NT$', min: 12000, max: 24000, per: 'person', note: '單程估算，要轉機' },
  { id: 'fly-in', name: '皇后鎮飛奧克蘭', cur: 'NT$', min: 5933, max: 5933, per: 'person', note: '託運行李可能另計' },
  { id: 'fly-home', name: '奧克蘭飛台北', cur: 'NT$', min: 15328, max: 15328, per: 'person', note: '單程直飛' },
  { id: 'stay', name: '住宿 10 晚', cur: 'NZ$', min: 4054, max: 5447, per: 'room', note: '奧克蘭三晚是估算' },
  { id: 'car', name: '租車 7 天', cur: 'NZ$', min: 1085, max: 1742, per: 'car', note: '估算，高價含異地還車費 NZ$300' },
  { id: 'fuel', name: '油錢', cur: 'NZ$', min: 180, max: 250, per: 'car', note: '估算，約 870 公里' },
  { id: 'food', name: '吃飯 10 天', cur: 'NZ$', min: 500, max: 900, per: 'person', note: '估算，一天 NZ$50–90' },
  { id: 'visa', name: 'NZeTA 和 IVL', cur: 'NZ$', min: 117, max: 123, per: 'person', note: '用 App 申請比較便宜' },
  { id: 'milford', name: '米爾福德一日遊', cur: 'NT$', min: 4085, max: 5333, per: 'person', note: '含巴士和遊船', pick: true },
  { id: 'jet', name: 'Shotover Jet', cur: 'NZ$', min: 199, max: 199, per: 'person', pick: true },
  { id: 'skyline', name: 'Skyline 纜車', cur: 'NZ$', min: 69, max: 69, per: 'person', pick: true },
  { id: 'waiheke', name: 'Waiheke 島渡輪來回', cur: 'NZ$', min: 62, max: 62, per: 'person', pick: true },
  { id: 'tower', name: 'Sky Tower', cur: 'NZ$', min: 47, max: 47, per: 'person', pick: true },
  { id: 'stars', name: '觀星團', cur: 'NZ$', min: 139, max: 239, per: 'person', note: '不參加也能自己看', pick: false },
  { id: 'horse', name: 'Glenorchy 騎馬', cur: 'NZ$', min: 149, max: 199, per: 'person', pick: false },
];
