/* 由 build.mjs 自动生成，请勿直接编辑。源码在 js/ 下按模块拆分。 */
(function () {
'use strict';
const BUILD_TAG = "2026/12/2 21:25:40";

/* ===== data.js ===== */
// 旅行全流程平台数据层：城市、景点、美食、气候与穿搭知识

const CATEGORY_LABEL = {
  nature: '自然风光',
  culture: '人文古迹',
  food: '市井美食',
  shopping: '逛街购物',
  photo: '拍照出片',
  night: '夜景夜生活',
  history: '历史展览'
};

const CATEGORY_COLOR = {
  nature: '#5B8C6E',
  culture: '#A67C52',
  food: '#C4633B',
  shopping: '#7B7BA8',
  photo: '#B5657D',
  night: '#4A6C8C',
  history: '#8A7B5C'
};

// 兴趣标签：供同行者填写偏好
const INTERESTS = ['nature', 'culture', 'food', 'shopping', 'photo', 'night', 'history'];

const CITIES = {
  hangzhou: {
    name: '杭州', region: '华东',
    slogan: '山水与烟火并存',
    climate: { spring: '温和多雨 15-24℃', summer: '炎热潮湿 28-36℃', autumn: '清爽干燥 16-26℃', winter: '湿冷 2-10℃' },
    scenes: ['湖畔漫步', '山林徒步', '古街寻味', '文艺打卡'],
    spots: [
      { id: 'h1', name: '西湖', cat: 'nature', hours: 3, x: 42, y: 45, desc: '绕湖慢行，断桥与苏堤都值得走一走' },
      { id: 'h2', name: '灵隐寺', cat: 'culture', hours: 2, x: 24, y: 30, desc: '古刹与飞来峰石刻，清凉幽静' },
      { id: 'h3', name: '龙井村', cat: 'nature', hours: 2, x: 16, y: 56, desc: '茶园层叠，适合喝一杯明前龙井' },
      { id: 'h4', name: '河坊街', cat: 'food', hours: 2, x: 58, y: 62, desc: '老字号小吃与南宋御街遗风' },
      { id: 'h5', name: '西溪湿地', cat: 'nature', hours: 3, x: 20, y: 74, desc: '摇橹船穿行芦苇荡，野趣十足' },
      { id: 'h6', name: '宋城', cat: 'night', hours: 3, x: 34, y: 84, desc: '宋文化主题演出，夜场氛围最佳' },
      { id: 'h7', name: '雷峰塔', cat: 'culture', hours: 1.5, x: 50, y: 54, desc: '登塔俯瞰西湖全景，夕照尤美' },
      { id: 'h8', name: '中国茶叶博物馆', cat: 'history', hours: 2, x: 28, y: 42, desc: '系统了解茶史，建筑本身也出片' },
      { id: 'h9', name: '九溪烟树', cat: 'photo', hours: 2, x: 14, y: 68, desc: '溪流与茶园，人少景美的徒步线' },
      { id: 'h10', name: '湖滨银泰', cat: 'shopping', hours: 2, x: 60, y: 44, desc: '西湖边的商圈，购物吃饭都方便' },
      { id: 'h11', name: '京杭大运河', cat: 'culture', hours: 2, x: 62, y: 26, desc: '拱宸桥历史街区，夜游别有味道' },
      { id: 'h12', name: '良渚古城遗址', cat: 'history', hours: 3, x: 78, y: 78, desc: '五千年文明实证，适合安静逛半天' }
    ],
    foods: [
      { name: '西湖醋鱼', tags: ['酸甜', '清淡'], desc: '杭州代表菜，酸甜口', price: '¥60-100' },
      { name: '龙井虾仁', tags: ['清淡', '鲜'], desc: '茶香入菜，清爽不腻', price: '¥50-90' },
      { name: '片儿川', tags: ['咸鲜', '主食'], desc: '本地人爱的浇头面', price: '¥15-25' },
      { name: '知味小笼', tags: ['咸鲜', '小吃'], desc: '皮薄汤多，招牌点心', price: '¥20-35' },
      { name: '葱包桧', tags: ['小吃', '咸鲜'], desc: '街头经典，酥脆喷香', price: '¥5-10' },
      { name: '东坡肉', tags: ['浓油赤酱', '荤'], desc: '肥而不腻，酱香浓郁', price: '¥40-70' }
    ]
  },
  chengdu: {
    name: '成都', region: '西南',
    slogan: '慢生活与麻辣江湖',
    climate: { spring: '温暖湿润 14-24℃', summer: '闷热多雨 25-34℃', autumn: '凉爽湿润 16-25℃', winter: '阴冷少雪 3-11℃' },
    scenes: ['熊猫萌趣', '川西闲逛', '麻辣寻味', '茶馆摆龙门阵'],
    spots: [
      { id: 'c1', name: '大熊猫繁育基地', cat: 'nature', hours: 3, x: 36, y: 22, desc: '清晨去看熊猫最活跃' },
      { id: 'c2', name: '宽窄巷子', cat: 'culture', hours: 2, x: 48, y: 48, desc: '老成都院落改造，适合慢逛' },
      { id: 'c3', name: '武侯祠', cat: 'history', hours: 2, x: 42, y: 58, desc: '三国文化圣地，红墙竹影出片' },
      { id: 'c4', name: '锦里', cat: 'food', hours: 2, x: 45, y: 64, desc: '小吃一条街，夜色里更热闹' },
      { id: 'c5', name: '都江堰', cat: 'nature', hours: 3, x: 18, y: 38, desc: '两千年的水利工程，格局宏大' },
      { id: 'c6', name: '青城山', cat: 'nature', hours: 4, x: 12, y: 56, desc: '道家名山，林深幽静适合徒步' },
      { id: 'c7', name: '春熙路', cat: 'shopping', hours: 2, x: 62, y: 46, desc: '潮流商圈，打卡IFS爬墙熊猫' },
      { id: 'c8', name: '杜甫草堂', cat: 'culture', hours: 2, x: 32, y: 44, desc: '诗意园林，竹林清幽' },
      { id: 'c9', name: '金沙遗址', cat: 'history', hours: 2, x: 30, y: 72, desc: '太阳神鸟，古蜀文明之谜' },
      { id: 'c10', name: '东郊记忆', cat: 'photo', hours: 2, x: 72, y: 68, desc: '工业风艺术区，拍照很出片' },
      { id: 'c11', name: '人民公园', cat: 'culture', hours: 1.5, x: 44, y: 52, desc: '喝盖碗茶、掏耳朵，体验慢生活' },
      { id: 'c12', name: '太古里', cat: 'night', hours: 2, x: 64, y: 52, desc: '夜景与潮人聚集地' }
    ],
    foods: [
      { name: '火锅', tags: ['麻辣', '荤'], desc: '牛油锅底，成都的灵魂', price: '¥80-150' },
      { name: '担担面', tags: ['麻辣', '小吃'], desc: '小而精的麻辣鲜香', price: '¥12-20' },
      { name: '钟水饺', tags: ['甜辣', '小吃'], desc: '红油甜辣，皮薄馅嫩', price: '¥15-25' },
      { name: '夫妻肺片', tags: ['麻辣', '凉菜'], desc: '红油浓郁，麻辣鲜香', price: '¥30-50' },
      { name: '龙抄手', tags: ['鲜香', '小吃'], desc: '汤清味鲜，口感滑嫩', price: '¥15-25' },
      { name: '三大炮', tags: ['甜', '小吃'], desc: '糯米糍粑，甜香软糯', price: '¥10-15' }
    ]
  },
  xiamen: {
    name: '厦门', region: '华东',
    slogan: '海风、骑楼与慢岛',
    climate: { spring: '温暖湿润 16-24℃', summer: '炎热多台风 27-35℃', autumn: '舒适干爽 20-28℃', winter: '温和 10-18℃' },
    scenes: ['海岛骑行', '文艺街巷', '海滨日落', '闽南寻味'],
    spots: [
      { id: 'x1', name: '鼓浪屿', cat: 'culture', hours: 4, x: 30, y: 42, desc: '万国建筑与琴岛，需坐船' },
      { id: 'x2', name: '环岛路', cat: 'nature', hours: 2, x: 74, y: 36, desc: '沿海骑行，海风与沙滩' },
      { id: 'x3', name: '曾厝垵', cat: 'food', hours: 2, x: 70, y: 48, desc: '渔村改造的文创小吃街' },
      { id: 'x4', name: '南普陀寺', cat: 'culture', hours: 2, x: 44, y: 30, desc: '闽南古刹，素饼很有名' },
      { id: 'x5', name: '厦门大学', cat: 'photo', hours: 2, x: 48, y: 38, desc: '最美校园之一，芙蓉湖畔' },
      { id: 'x6', name: '沙坡尾', cat: 'night', hours: 2, x: 54, y: 52, desc: '老渔港改造的艺术街区，夜里酒吧与小摊最热闹' },
      { id: 'x7', name: '植物园', cat: 'nature', hours: 3, x: 40, y: 24, desc: '雨林喷雾与多肉区，热带感' },
      { id: 'x8', name: '集美学村', cat: 'culture', hours: 2, x: 22, y: 66, desc: '嘉庚建筑，中西合璧' },
      { id: 'x9', name: '中山路', cat: 'shopping', hours: 2, x: 46, y: 62, desc: '骑楼老街，伴手礼一条街' },
      { id: 'x10', name: '胡里山炮台', cat: 'history', hours: 1.5, x: 60, y: 42, desc: '海岸炮台，看海视野好' },
      { id: 'x11', name: '五缘湾', cat: 'nature', hours: 2, x: 82, y: 24, desc: '湿地与帆船，日落很美' },
      { id: 'x12', name: '八市', cat: 'food', hours: 1.5, x: 42, y: 68, desc: '本地菜市场，海鲜现买现做' }
    ],
    foods: [
      { name: '沙茶面', tags: ['咸鲜', '主食'], desc: '沙茶酱汤底，闽南味道', price: '¥15-25' },
      { name: '海蛎煎', tags: ['咸鲜', '小吃'], desc: '外酥里嫩，配甜辣酱', price: '¥15-25' },
      { name: '土笋冻', tags: ['清爽', '小吃'], desc: 'QQ 弹弹，蘸酱油醋', price: '¥10-20' },
      { name: '姜母鸭', tags: ['咸鲜', '荤'], desc: '姜香浓郁，秋冬尤宜', price: '¥50-90' },
      { name: '花生汤', tags: ['甜', '甜品'], desc: '甜而不腻，闽南甜品', price: '¥8-15' },
      { name: '烧肉粽', tags: ['咸鲜', '主食'], desc: '料足味浓，配花生酱', price: '¥12-20' }
    ]
  },
  beijing: {
    name: '北京', region: '华北', slogan: '皇城根下的古今交响',
    climate: { spring: '干燥多风 8-22℃', summer: '炎热多雨 24-35℃', autumn: '天高气爽 10-24℃', winter: '寒冷干燥 -8-3℃' },
    scenes: ['皇城中轴', '胡同漫游', '艺术打卡', '奥运夜景'],
    spots: [
      { id: 'bj1', name: '故宫博物院', cat: 'culture', hours: 4, x: 50, y: 45, desc: '中轴线核心，红墙金瓦看尽六百年' },
      { id: 'bj2', name: '天安门广场', cat: 'history', hours: 2, x: 52, y: 50, desc: '世界最大城市广场，清晨升旗很震撼' },
      { id: 'bj3', name: '颐和园', cat: 'nature', hours: 3, x: 22, y: 28, desc: '皇家园林，昆明湖畔适合慢走' },
      { id: 'bj4', name: '八达岭长城', cat: 'nature', hours: 4, x: 12, y: 18, desc: '不到长城非好汉，秋季层林尽染' },
      { id: 'bj5', name: '什刹海', cat: 'night', hours: 2, x: 46, y: 38, desc: '后海酒吧与胡同夜色，烟火气足' },
      { id: 'bj6', name: '南锣鼓巷', cat: 'food', hours: 2, x: 56, y: 40, desc: '胡同小吃与文创小店，越逛越有味' },
      { id: 'bj7', name: '798艺术区', cat: 'photo', hours: 3, x: 78, y: 30, desc: '包豪斯厂房改造，展览与拍照都好' },
      { id: 'bj8', name: '中国国家博物馆', cat: 'history', hours: 3, x: 54, y: 52, desc: '从远古到近代，免费但需预约' },
      { id: 'bj9', name: '王府井', cat: 'shopping', hours: 2, x: 64, y: 48, desc: '传统商业街，逛吃一站解决' },
      { id: 'bj10', name: '天坛公园', cat: 'culture', hours: 2, x: 58, y: 66, desc: '祈年殿的经典曲线，早晨很热闹' },
      { id: 'bj11', name: '景山公园', cat: 'photo', hours: 1.5, x: 50, y: 42, desc: '登万春亭俯瞰故宫全景' },
      { id: 'bj12', name: '三里屯', cat: 'night', hours: 2, x: 70, y: 44, desc: '潮流夜生活，酒吧与买手店集中' }
    ],
    foods: [
      { name: '北京烤鸭', tags: ['咸鲜', '荤'], desc: '果木烤制，薄饼卷着吃', price: '¥150-300' },
      { name: '老北京炸酱面', tags: ['咸鲜', '主食'], desc: '手擀面配六必居炸酱', price: '¥20-40' },
      { name: '豆汁焦圈', tags: ['小吃', '清淡'], desc: '本地人才懂的早点，味道很有个性', price: '¥8-15' },
      { name: '铜锅涮肉', tags: ['咸鲜', '荤'], desc: '清汤铜锅，羊肉鲜嫩', price: '¥100-180' },
      { name: '驴打滚', tags: ['甜', '小吃'], desc: '豆面卷糯米，软糯香甜', price: '¥10-20' },
      { name: '卤煮火烧', tags: ['咸鲜', '小吃'], desc: '老北京重口味代表，配蒜汁', price: '¥25-40' }
    ]
  },
  xian: {
    name: '西安', region: '西北', slogan: '一城居中有十三朝',
    climate: { spring: '温暖干燥 10-24℃', summer: '炎热 25-37℃', autumn: '凉爽干燥 12-24℃', winter: '寒冷少雪 -5-6℃' },
    scenes: ['古都寻迹', '城墙骑行', '夜市寻味', '博物馆深度游'],
    spots: [
      { id: 'xa1', name: '秦始皇帝陵博物院', cat: 'history', hours: 4, x: 18, y: 28, desc: '兵马俑军阵，一眼千年' },
      { id: 'xa2', name: '大雁塔', cat: 'culture', hours: 2, x: 56, y: 46, desc: '玄奘译经之地，大唐不夜城就在旁边' },
      { id: 'xa3', name: '西安城墙', cat: 'nature', hours: 2, x: 48, y: 50, desc: '骑行一圈，俯瞰老城街巷' },
      { id: 'xa4', name: '回民街', cat: 'food', hours: 2, x: 46, y: 44, desc: '小吃云集，烟火气最浓的一条街' },
      { id: 'xa5', name: '华清宫', cat: 'history', hours: 3, x: 16, y: 36, desc: '皇家温泉园林，长恨歌演出很出名' },
      { id: 'xa6', name: '大唐不夜城', cat: 'night', hours: 2, x: 58, y: 52, desc: '盛唐主题步行街，夜景与表演' },
      { id: 'xa7', name: '陕西历史博物馆', cat: 'history', hours: 3, x: 54, y: 40, desc: '周秦汉唐精华，建议提前预约' },
      { id: 'xa8', name: '钟楼', cat: 'photo', hours: 1.5, x: 44, y: 48, desc: '古城中心地标，夜景亮灯后最出片' },
      { id: 'xa9', name: '大明宫国家遗址公园', cat: 'nature', hours: 2, x: 38, y: 34, desc: '昔日皇宫，如今是开阔的城市绿地' },
      { id: 'xa10', name: '书院门', cat: 'shopping', hours: 2, x: 48, y: 42, desc: '古文化街，字画碑帖与文创' },
      { id: 'xa11', name: '永兴坊', cat: 'food', hours: 2, x: 52, y: 46, desc: '陕西各地小吃集合，比回民街清爽' },
      { id: 'xa12', name: '碑林博物馆', cat: 'culture', hours: 2, x: 50, y: 54, desc: '书法爱好者的圣地，碑刻林立' }
    ],
    foods: [
      { name: '肉夹馍', tags: ['咸鲜', '小吃'], desc: '腊汁肉配白吉馍，酥香掉渣', price: '¥10-20' },
      { name: '羊肉泡馍', tags: ['咸鲜', '主食'], desc: '自己掰馍，汤浓肉烂', price: '¥30-50' },
      { name: '凉皮', tags: ['酸辣', '小吃'], desc: '筋道爽滑，夏季必备', price: '¥10-18' },
      { name: 'biangbiang面', tags: ['咸鲜', '主食'], desc: '裤带宽面，油泼辣子香', price: '¥18-30' },
      { name: '甑糕', tags: ['甜', '小吃'], desc: '红枣糯米蒸制，软糯香甜', price: '¥10-15' },
      { name: '葫芦鸡', tags: ['咸鲜', '荤'], desc: '外酥里嫩，陕菜招牌', price: '¥60-100' }
    ]
  },
  nanjing: {
    name: '南京', region: '华东', slogan: '六朝金粉，一城烟火',
    climate: { spring: '温暖湿润 10-23℃', summer: '闷热 25-36℃', autumn: '清爽 14-26℃', winter: '湿冷 0-9℃' },
    scenes: ['民国建筑', '秦淮夜游', '博物院巡礼', '梧桐漫步'],
    spots: [
      { id: 'nj1', name: '中山陵', cat: 'nature', hours: 3, x: 40, y: 28, desc: '392级台阶，两旁山林与陵园建筑相间' },
      { id: 'nj2', name: '明孝陵', cat: 'history', hours: 2, x: 36, y: 32, desc: '石象路秋天最美，世界文化遗产' },
      { id: 'nj3', name: '夫子庙', cat: 'culture', hours: 2, x: 56, y: 60, desc: '秦淮河畔，科举与市井交融' },
      { id: 'nj4', name: '秦淮河', cat: 'night', hours: 2, x: 58, y: 64, desc: '画舫夜游，桨声灯影' },
      { id: 'nj5', name: '南京博物院', cat: 'history', hours: 3, x: 44, y: 42, desc: '民国馆一秒穿越，馆藏极丰富' },
      { id: 'nj6', name: '总统府', cat: 'history', hours: 2, x: 52, y: 48, desc: '从两江总督到民国政府，建筑好看' },
      { id: 'nj7', name: '玄武湖', cat: 'nature', hours: 2, x: 46, y: 36, desc: '城市内湖，环湖散步很舒服' },
      { id: 'nj8', name: '老门东', cat: 'food', hours: 2, x: 54, y: 62, desc: '老城南街巷，小吃与文创店' },
      { id: 'nj9', name: '新街口', cat: 'shopping', hours: 2, x: 50, y: 54, desc: '华东商圈，地下通道四通八达' },
      { id: 'nj10', name: '鸡鸣寺', cat: 'culture', hours: 1.5, x: 42, y: 40, desc: '春季樱花大道，千年古刹' },
      { id: 'nj11', name: '牛首山', cat: 'photo', hours: 3, x: 26, y: 68, desc: '地宫建筑震撼，佛顶宫很出片' },
      { id: 'nj12', name: '先锋书店', cat: 'photo', hours: 1.5, x: 48, y: 58, desc: '地下车库改造，文艺打卡地标' }
    ],
    foods: [
      { name: '鸭血粉丝汤', tags: ['咸鲜', '小吃'], desc: '汤头鲜美，鸭血嫩滑', price: '¥15-25' },
      { name: '盐水鸭', tags: ['清淡', '荤'], desc: '皮白肉嫩，桂花香味', price: '¥40-70' },
      { name: '小笼包', tags: ['咸鲜', '小吃'], desc: '汤汁饱满，蟹黄味更绝', price: '¥20-35' },
      { name: '牛肉锅贴', tags: ['咸鲜', '小吃'], desc: '底部焦脆，一口爆汁', price: '¥15-25' },
      { name: '皮肚面', tags: ['咸鲜', '主食'], desc: '南京特色，配料堆得满满', price: '¥20-35' },
      { name: '桂花糖芋苗', tags: ['甜', '甜品'], desc: '甜糯清香，秋天最对味', price: '¥10-18' }
    ]
  },
  suzhou: {
    name: '苏州', region: '华东', slogan: '园林里的江南慢生活',
    climate: { spring: '温暖湿润 12-23℃', summer: '闷热多雨 26-35℃', autumn: '凉爽 15-25℃', winter: '湿冷 1-9℃' },
    scenes: ['园林寻幽', '水巷慢行', '评曲听茶', '湖畔漫步'],
    spots: [
      { id: 'sz1', name: '拙政园', cat: 'culture', hours: 2, x: 44, y: 42, desc: '四大名园之首，移步换景' },
      { id: 'sz2', name: '留园', cat: 'culture', hours: 2, x: 38, y: 46, desc: '建筑与花窗的极致，人比拙政园少' },
      { id: 'sz3', name: '平江路', cat: 'food', hours: 2, x: 50, y: 40, desc: '沿河老街，评弹与小吃都有' },
      { id: 'sz4', name: '山塘街', cat: 'night', hours: 2, x: 46, y: 34, desc: '七里山塘，夜游画舫最有江南味' },
      { id: 'sz5', name: '虎丘', cat: 'nature', hours: 2, x: 30, y: 30, desc: '苏轼说到苏州不游虎丘乃憾事' },
      { id: 'sz6', name: '网师园', cat: 'culture', hours: 1.5, x: 42, y: 50, desc: '小巧精致，夜游园林别有味道' },
      { id: 'sz7', name: '金鸡湖', cat: 'photo', hours: 2, x: 72, y: 52, desc: '现代湖景，诚品书店就在湖边' },
      { id: 'sz8', name: '诚品书店', cat: 'shopping', hours: 2, x: 74, y: 50, desc: '大陆首家旗舰店，逛书也逛生活' },
      { id: 'sz9', name: '寒山寺', cat: 'culture', hours: 1.5, x: 34, y: 26, desc: '夜半钟声到客船，诗意盎然' },
      { id: 'sz10', name: '太湖', cat: 'nature', hours: 3, x: 18, y: 66, desc: '烟波浩渺，西山岛橘子很甜' },
      { id: 'sz11', name: '苏州博物馆', cat: 'history', hours: 2, x: 42, y: 44, desc: '贝聿铭设计，建筑本身就是展品' },
      { id: 'sz12', name: '观前街', cat: 'shopping', hours: 2, x: 54, y: 46, desc: '老牌商圈，采芝斋伴手礼' }
    ],
    foods: [
      { name: '松鼠桂鱼', tags: ['酸甜', '荤'], desc: '造型如松鼠，酸甜酥脆', price: '¥120-200' },
      { name: '苏式汤面', tags: ['咸鲜', '主食'], desc: '汤清面细，浇头讲究时令', price: '¥20-40' },
      { name: '蟹粉小笼', tags: ['鲜', '小吃'], desc: '秋蟹肥美，一口鲜到眉毛', price: '¥30-50' },
      { name: '响油鳝糊', tags: ['咸鲜', '荤'], desc: '上桌还在滋滋响，浓油赤酱', price: '¥60-100' },
      { name: '糖粥', tags: ['甜', '甜品'], desc: '桂花糖粥，老苏州的甜', price: '¥8-15' },
      { name: '三虾面', tags: ['鲜', '主食'], desc: '虾仁虾籽虾脑，一碗上千只虾', price: '¥80-150' }
    ]
  },
  shanghai: {
    name: '上海', region: '华东', slogan: '万国建筑与摩登天际线',
    climate: { spring: '温和湿润 10-22℃', summer: '炎热潮湿 26-36℃', autumn: '干爽舒适 15-26℃', winter: '湿冷 0-8℃' },
    scenes: ['外滩夜色', '梧桐漫游', '博物馆日', '都市购物'],
    spots: [
      { id: 'sh1', name: '外滩', cat: 'photo', hours: 2, x: 60, y: 44, desc: '万国建筑群对望陆家嘴，夜景无敌' },
      { id: 'sh2', name: '豫园', cat: 'food', hours: 2, x: 54, y: 56, desc: '江南古典园林与城隍庙小吃，南翔馒头店必排' },
      { id: 'sh3', name: '东方明珠', cat: 'night', hours: 2, x: 66, y: 42, desc: '登高看黄浦江两岸灯火' },
      { id: 'sh4', name: '武康路', cat: 'photo', hours: 2, x: 40, y: 48, desc: '梧桐树影里的老洋房，咖啡馆很多' },
      { id: 'sh5', name: '上海博物馆', cat: 'history', hours: 3, x: 52, y: 44, desc: '青铜陶瓷书画，人民广场免费参观' },
      { id: 'sh6', name: '田子坊', cat: 'shopping', hours: 2, x: 50, y: 56, desc: '石库门弄堂改造，小店密集' },
      { id: 'sh7', name: '南京路', cat: 'shopping', hours: 2, x: 58, y: 48, desc: '中华商业第一街，老字号扎堆' },
      { id: 'sh8', name: '朱家角', cat: 'nature', hours: 3, x: 18, y: 66, desc: '淀山湖畔古镇，摇橹船穿桥洞' },
      { id: 'sh9', name: '新天地', cat: 'night', hours: 2, x: 52, y: 50, desc: '石库门与酒吧，夜生活地标' },
      { id: 'sh10', name: '中华艺术宫', cat: 'culture', hours: 2, x: 64, y: 60, desc: '原世博中国馆，红色斗拱很醒目' },
      { id: 'sh11', name: '静安寺', cat: 'culture', hours: 1.5, x: 44, y: 40, desc: '闹市中的金色屋顶，香火旺' },
      { id: 'sh12', name: '上海迪士尼', cat: 'night', hours: 4, x: 82, y: 20, desc: '梦幻乐园，烟花秀压轴' }
    ],
    foods: [
      { name: '生煎包', tags: ['咸鲜', '小吃'], desc: '底部焦脆，一口汤汁', price: '¥12-22' },
      { name: '小笼包', tags: ['鲜', '小吃'], desc: '皮薄汤多，蟹粉最经典', price: '¥25-45' },
      { name: '葱油拌面', tags: ['咸鲜', '主食'], desc: '简单到极致，葱香浓郁', price: '¥10-18' },
      { name: '本帮红烧肉', tags: ['浓油赤酱', '荤'], desc: '甜咸适口，肥而不腻', price: '¥60-100' },
      { name: '排骨年糕', tags: ['咸鲜', '小吃'], desc: '炸排骨配软糯年糕', price: '¥20-35' },
      { name: '鲜肉月饼', tags: ['咸鲜', '小吃'], desc: '酥皮层层，肉汁丰盈', price: '¥8-15' }
    ]
  },
  chongqing: {
    name: '重庆', region: '西南', slogan: '立体山城与麻辣江湖',
    climate: { spring: '温暖多雾 12-24℃', summer: '酷热 27-40℃', autumn: '凉爽多雨 15-26℃', winter: '阴冷少雪 4-12℃' },
    scenes: ['山城步道', '夜景观景', '麻辣寻味', '轻轨穿楼'],
    spots: [
      { id: 'cq1', name: '洪崖洞', cat: 'night', hours: 2, x: 52, y: 46, desc: '吊脚楼夜景，现实版千与千寻' },
      { id: 'cq2', name: '解放碑', cat: 'food', hours: 2, x: 54, y: 44, desc: '抗战纪念碑旁的八一路好吃街，小吃云集' },
      { id: 'cq3', name: '磁器口古镇', cat: 'culture', hours: 2, x: 28, y: 34, desc: '老街茶馆，陈麻花很出名' },
      { id: 'cq4', name: '李子坝轻轨站', cat: 'photo', hours: 1.5, x: 46, y: 50, desc: '轻轨穿楼而过，观景台拍最佳角度' },
      { id: 'cq5', name: '长江索道', cat: 'photo', hours: 1.5, x: 56, y: 52, desc: '横跨长江，空中看两江交汇' },
      { id: 'cq6', name: '武隆天生三桥', cat: 'nature', hours: 4, x: 12, y: 70, desc: '喀斯特天桥群，变形金刚取景地' },
      { id: 'cq7', name: '大足石刻', cat: 'history', hours: 3, x: 24, y: 78, desc: '南宋石刻艺术巅峰，世界遗产' },
      { id: 'cq8', name: '鹅岭二厂', cat: 'photo', hours: 2, x: 42, y: 44, desc: '老印刷厂改造，天台看江景' },
      { id: 'cq9', name: '朝天门', cat: 'shopping', hours: 2, x: 60, y: 40, desc: '两江交汇处的来福士广场，购物与夜景兼得' },
      { id: 'cq10', name: '人民大礼堂', cat: 'culture', hours: 1.5, x: 50, y: 38, desc: '中式宫殿式建筑，对称极美' },
      { id: 'cq11', name: '南山一棵树', cat: 'night', hours: 2, x: 68, y: 56, desc: '俯瞰重庆夜景的最佳观景台' },
      { id: 'cq12', name: '白公馆', cat: 'history', hours: 2, x: 34, y: 42, desc: '歌乐山上的历史记忆，红岩故事' }
    ],
    foods: [
      { name: '重庆火锅', tags: ['麻辣', '荤'], desc: '九宫格牛油锅，越煮越香', price: '¥90-180' },
      { name: '重庆小面', tags: ['麻辣', '主食'], desc: '一碗红油，麻辣鲜香', price: '¥10-20' },
      { name: '酸辣粉', tags: ['酸辣', '小吃'], desc: '红薯粉爽滑，酸辣开胃', price: '¥12-22' },
      { name: '毛血旺', tags: ['麻辣', '荤'], desc: '红油翻滚，料足味重', price: '¥50-90' },
      { name: '烤鱼', tags: ['麻辣', '荤'], desc: '外焦里嫩，配菜丰富', price: '¥80-150' },
      { name: '冰粉', tags: ['甜', '甜品'], desc: '红糖冰粉，解辣神器', price: '¥8-15' }
    ]
  },
  guangzhou: {
    name: '广州', region: '华南', slogan: '早茶香气里的千年商都',
    climate: { spring: '温暖潮湿 16-25℃', summer: '炎热多雨 27-36℃', autumn: '干爽温暖 20-29℃', winter: '温和 10-19℃' },
    scenes: ['早茶慢食', '骑楼漫步', '珠江夜游', '广府文化'],
    spots: [
      { id: 'gz1', name: '沙面岛', cat: 'culture', hours: 2, x: 42, y: 50, desc: '欧陆建筑与老树，拍照极出片' },
      { id: 'gz2', name: '陈家祠', cat: 'culture', hours: 2, x: 36, y: 42, desc: '岭南建筑瑰宝，木雕砖雕精美' },
      { id: 'gz3', name: '广州塔', cat: 'night', hours: 2, x: 62, y: 48, desc: '小蛮腰，珠江夜景最佳视角' },
      { id: 'gz4', name: '上下九', cat: 'food', hours: 2, x: 40, y: 54, desc: '骑楼步行街，老字号小吃多' },
      { id: 'gz5', name: '越秀公园', cat: 'nature', hours: 2, x: 44, y: 38, desc: '五羊雕像所在地，城市绿肺' },
      { id: 'gz6', name: '广东省博物馆', cat: 'history', hours: 3, x: 48, y: 56, desc: '展厅设计惊艳，海洋恐龙标本多' },
      { id: 'gz7', name: '永庆坊', cat: 'photo', hours: 2, x: 38, y: 48, desc: '西关老街活化，恩宁路骑楼' },
      { id: 'gz8', name: '北京路', cat: 'shopping', hours: 2, x: 50, y: 46, desc: '千年古道遗址就在脚下' },
      { id: 'gz9', name: '白云山', cat: 'nature', hours: 3, x: 26, y: 26, desc: '羊城第一秀，登高看城市全景' },
      { id: 'gz10', name: '十三行', cat: 'shopping', hours: 2, x: 44, y: 58, desc: '服装批发圣地，手艺人也爱逛' },
      { id: 'gz11', name: '荔枝湾', cat: 'food', hours: 2, x: 34, y: 52, desc: '泮塘五约，艇仔粥与粤剧曲艺' },
      { id: 'gz12', name: '海心桥', cat: 'photo', hours: 1.5, x: 58, y: 50, desc: '步行跨江桥，连接塔与花城广场' }
    ],
    foods: [
      { name: '广式早茶', tags: ['咸鲜', '小吃'], desc: '虾饺烧卖凤爪，一盅两件', price: '¥50-120' },
      { name: '肠粉', tags: ['清淡', '主食'], desc: '米浆现蒸，酱油鲜甜', price: '¥12-25' },
      { name: '烧鹅', tags: ['咸鲜', '荤'], desc: '皮脆肉嫩，酸梅酱绝配', price: '¥50-90' },
      { name: '云吞面', tags: ['鲜', '主食'], desc: '竹升面配鲜虾云吞', price: '¥18-30' },
      { name: '艇仔粥', tags: ['清淡', '主食'], desc: '料多味鲜，绵滑暖胃', price: '¥15-25' },
      { name: '双皮奶', tags: ['甜', '甜品'], desc: '奶香浓郁，入口即化', price: '¥12-20' }
    ]
  },
  shunde: {
    name: '顺德', region: '华南', slogan: '食在广州，厨出凤城',
    climate: { spring: '温暖潮湿 17-26℃', summer: '炎热多雨 27-35℃', autumn: '干爽温暖 21-30℃', winter: '温和 11-20℃' },
    scenes: ['寻味顺德', '水乡摇橹', '园林慢走', '夜游江畔'],
    spots: [
      { id: 'sd1', name: '清晖园', cat: 'culture', hours: 2, x: 46, y: 44, desc: '岭南四大名园，砖雕与彩色玻璃窗' },
      { id: 'sd2', name: '逢简水乡', cat: 'nature', hours: 3, x: 30, y: 56, desc: '摇橹船穿村而过，古桥古祠连片' },
      { id: 'sd3', name: '顺峰山公园', cat: 'photo', hours: 2.5, x: 54, y: 32, desc: '亚洲最大牌坊，环湖骑行很舒服' },
      { id: 'sd4', name: '欢乐海岸PLUS', cat: 'night', hours: 3, x: 60, y: 38, desc: '摩天轮与灯光秀，夜场最热闹' },
      { id: 'sd5', name: '长鹿旅游休博园', cat: 'nature', hours: 4, x: 66, y: 62, desc: '动物乐园加温泉，适合带小孩' },
      { id: 'sd6', name: '顺德博物馆', cat: 'history', hours: 2, x: 48, y: 40, desc: '“顺德人 顺德事”常设展，两小时看懂这座城' },
      { id: 'sd7', name: '碧江金楼', cat: 'history', hours: 1.5, x: 36, y: 34, desc: '金漆木雕满屋，岭南宅第的极致' },
      { id: 'sd8', name: '和美术馆', cat: 'culture', hours: 2, x: 44, y: 24, desc: '安藤忠雄设计的双螺旋楼梯，光很好' },
      { id: 'sd9', name: '李小龙乐园', cat: 'photo', hours: 2, x: 24, y: 46, desc: '祖居与功夫雕塑，打卡照很好拍' },
      { id: 'sd10', name: '华盖路步行街', cat: 'shopping', hours: 2, x: 44, y: 48, desc: '骑楼老街，手信与小吃一条街' },
      { id: 'sd11', name: '容桂渔人码头', cat: 'night', hours: 2, x: 56, y: 66, desc: '江边日落与旧厂房改造的食街' },
      { id: 'sd12', name: '凤城食都', cat: 'food', hours: 3, x: 50, y: 52, desc: '本地人吃饭的地方，鱼生和蒸猪都有' }
    ],
    foods: [
      { name: '双皮奶', tags: ['甜', '甜品'], desc: '水牛奶做的，姜撞奶也值得一试', price: '¥12-25' },
      { name: '伦教糕', tags: ['甜', '小吃'], desc: '米浆发酵，微酸带酒香', price: '¥8-15' },
      { name: '陈村粉', tags: ['清淡', '主食'], desc: '薄得透光，拌牛腩汁最好吃', price: '¥15-30' },
      { name: '均安蒸猪', tags: ['咸鲜', '荤'], desc: '整猪隔水蒸，皮爽肉滑不腻', price: '¥60-120' },
      { name: '顺德鱼生', tags: ['鲜', '荤'], desc: '薄如蝉翼，配十几种小料', price: '¥80-160' },
      { name: '大良崩砂', tags: ['甜', '小吃'], desc: '南乳味蝴蝶酥，伴手礼首选', price: '¥10-20' }
    ]
  },
  guilin: {
    name: '桂林', region: '华南', slogan: '山水甲天下的喀斯特画卷',
    climate: { spring: '温暖多雨 12-24℃', summer: '炎热多雨 25-35℃', autumn: '天高云淡 16-28℃', winter: '湿冷 3-12℃' },
    scenes: ['漓江泛舟', '梯田徒步', '古镇夜色', '山水骑行'],
    spots: [
      { id: 'gl1', name: '漓江', cat: 'nature', hours: 4, x: 48, y: 34, desc: '桂林山水精华，九马画山就在沿途' },
      { id: 'gl2', name: '象鼻山', cat: 'nature', hours: 2, x: 52, y: 46, desc: '桂林城徽，象鼻吸水形态逼真' },
      { id: 'gl3', name: '阳朔西街', cat: 'shopping', hours: 2, x: 32, y: 62, desc: '洋人街，手信铺与酒吧林立，夜晚最热闹' },
      { id: 'gl4', name: '遇龙河', cat: 'nature', hours: 3, x: 30, y: 54, desc: '人工竹筏漂流，比漓江更安静' },
      { id: 'gl5', name: '龙脊梯田', cat: 'nature', hours: 3, x: 18, y: 28, desc: '层层叠叠，日出时最壮观' },
      { id: 'gl6', name: '靖江王府', cat: 'history', hours: 2, x: 54, y: 48, desc: '明代藩王府，独秀峰就在园内' },
      { id: 'gl7', name: '独秀峰', cat: 'culture', hours: 2, x: 52, y: 50, desc: '桂林山水甲天下石刻所在' },
      { id: 'gl8', name: '两江四湖', cat: 'night', hours: 2, x: 50, y: 44, desc: '夜游水系，日月双塔倒影很美' },
      { id: 'gl9', name: '十里画廊', cat: 'photo', hours: 3, x: 28, y: 58, desc: '阳朔骑行路线，一路喀斯特峰林' },
      { id: 'gl10', name: '东西巷', cat: 'food', hours: 2, x: 56, y: 52, desc: '桂林老城街巷，夜市小吃集中' },
      { id: 'gl11', name: '灵渠', cat: 'history', hours: 2, x: 22, y: 40, desc: '秦代运河，连接湘江与漓江' },
      { id: 'gl12', name: '猫儿山', cat: 'nature', hours: 4, x: 16, y: 18, desc: '华南第一峰，云海日出绝美' }
    ],
    foods: [
      { name: '桂林米粉', tags: ['咸鲜', '主食'], desc: '卤水是关键，二两起步', price: '¥12-20' },
      { name: '啤酒鱼', tags: ['咸鲜', '荤'], desc: '阳朔招牌，剑骨鱼骨酥肉嫩', price: '¥80-150' },
      { name: '荔浦芋扣肉', tags: ['咸鲜', '荤'], desc: '芋头吸油，肉不腻', price: '¥50-90' },
      { name: '马蹄糕', tags: ['甜', '小吃'], desc: '清甜爽口，桂北传统', price: '¥8-15' },
      { name: '恭城油茶', tags: ['清淡', '小吃'], desc: '打出来的茶，配炒米很香', price: '¥15-25' },
      { name: '田螺酿', tags: ['鲜', '小吃'], desc: '螺肉挑出拌馅再塞回，功夫菜', price: '¥30-50' }
    ]
  },
  sanya: {
    name: '三亚', region: '华南', slogan: '把整个冬天交给海风',
    climate: { spring: '温暖 20-29℃', summer: '炎热多台风 27-35℃', autumn: '温暖湿润 24-31℃', winter: '温暖宜人 18-27℃' },
    scenes: ['海岛度假', '海滨日落', '免税购物', '雨林探秘'],
    spots: [
      { id: 'sy1', name: '亚龙湾', cat: 'nature', hours: 3, x: 46, y: 46, desc: '东方夏威夷，沙细水清' },
      { id: 'sy2', name: '天涯海角', cat: 'nature', hours: 2, x: 22, y: 60, desc: '巨石题字，海边标志性打卡' },
      { id: 'sy3', name: '南山文化旅游区', cat: 'culture', hours: 3, x: 18, y: 54, desc: '108米海上观音，蔚为壮观' },
      { id: 'sy4', name: '蜈支洲岛', cat: 'nature', hours: 4, x: 74, y: 34, desc: '潜水胜地，海水能见度极高' },
      { id: 'sy5', name: '大东海', cat: 'night', hours: 2, x: 54, y: 52, desc: '离市区最近的海滩，夜生活丰富' },
      { id: 'sy6', name: '第一市场', cat: 'food', hours: 2, x: 50, y: 56, desc: '海鲜现买现加工，热闹非凡' },
      { id: 'sy7', name: '鹿回头', cat: 'photo', hours: 2, x: 58, y: 48, desc: '山顶俯瞰三亚湾，日落绝佳' },
      { id: 'sy8', name: '三亚千古情', cat: 'night', hours: 3, x: 40, y: 58, desc: '大型演艺，黎苗文化主题' },
      { id: 'sy9', name: '海棠湾', cat: 'shopping', hours: 2, x: 70, y: 40, desc: '免税城所在地，酒店群奢华' },
      { id: 'sy10', name: '落笔洞', cat: 'history', hours: 1.5, x: 36, y: 66, desc: '万年前人类遗址，摩崖石刻' },
      { id: 'sy11', name: '三亚湾', cat: 'nature', hours: 2, x: 40, y: 52, desc: '椰梦长廊，傍晚散步最美' },
      { id: 'sy12', name: '呀诺达雨林', cat: 'nature', hours: 3, x: 26, y: 36, desc: '热带雨林徒步，玻璃栈道刺激' }
    ],
    foods: [
      { name: '清补凉', tags: ['甜', '甜品'], desc: '椰奶冰沙配杂粮，解暑神器', price: '¥15-25' },
      { name: '文昌鸡', tags: ['清淡', '荤'], desc: '海南四大名菜之首，皮滑肉嫩', price: '¥60-100' },
      { name: '抱罗粉', tags: ['咸鲜', '主食'], desc: '汤浓粉滑，早餐首选', price: '¥15-25' },
      { name: '海鲜加工', tags: ['鲜', '荤'], desc: '市场买鲜活海鲜，交给店家加工', price: '¥100-300' },
      { name: '椰子饭', tags: ['甜', '主食'], desc: '糯米在椰壳里蒸，椰香浓郁', price: '¥25-40' },
      { name: '藤桥排骨', tags: ['咸鲜', '荤'], desc: '蜜汁腌制，外酥里嫩', price: '¥50-90' }
    ]
  },
  changsha: {
    name: '长沙', region: '华中', slogan: '不夜城里的烟火与热爱',
    climate: { spring: '温暖多雨 12-24℃', summer: '酷热 26-38℃', autumn: '干爽 15-27℃', winter: '湿冷 2-10℃' },
    scenes: ['夜市寻味', '山水徒步', '文博打卡', '湘江夜景'],
    spots: [
      { id: 'cs1', name: '橘子洲', cat: 'nature', hours: 2, x: 50, y: 42, desc: '湘江江心洲，青年毛泽东雕像' },
      { id: 'cs2', name: '岳麓山', cat: 'nature', hours: 3, x: 30, y: 38, desc: '爱晚亭与岳麓书院，秋天红叶满山' },
      { id: 'cs3', name: '岳麓书院', cat: 'history', hours: 2, x: 32, y: 42, desc: '千年学府，湖湘文化源头' },
      { id: 'cs4', name: '太平街', cat: 'food', hours: 2, x: 52, y: 50, desc: '老街小吃密集，臭豆腐香飘整条街' },
      { id: 'cs5', name: '湖南博物院', cat: 'history', hours: 3, x: 46, y: 56, desc: '马王堆汉墓与辛追夫人，震撼' },
      { id: 'cs6', name: 'IFS国金中心', cat: 'shopping', hours: 2, x: 56, y: 46, desc: '楼顶KAWS雕塑，潮流商圈' },
      { id: 'cs7', name: '超级文和友', cat: 'night', hours: 2, x: 54, y: 52, desc: '复刻八十年代老长沙，排队也要去' },
      { id: 'cs8', name: '谢子龙影像艺术馆', cat: 'photo', hours: 2, x: 38, y: 64, desc: '清水混凝土建筑，摄影展与拍照' },
      { id: 'cs9', name: '天心阁', cat: 'culture', hours: 1.5, x: 56, y: 58, desc: '古城墙上的楼阁，长沙地标' },
      { id: 'cs10', name: '梅溪湖', cat: 'photo', hours: 2, x: 24, y: 68, desc: '国际文化艺术中心，扎哈设计的流线' },
      { id: 'cs11', name: '烈士公园', cat: 'nature', hours: 2, x: 42, y: 34, desc: '城市公园，年嘉湖划船' },
      { id: 'cs12', name: '坡子街', cat: 'food', hours: 2, x: 50, y: 54, desc: '火宫殿所在地，小吃一条街' }
    ],
    foods: [
      { name: '臭豆腐', tags: ['咸鲜', '小吃'], desc: '外焦里嫩，灌汤辣酱是灵魂', price: '¥10-20' },
      { name: '糖油粑粑', tags: ['甜', '小吃'], desc: '金黄软糯，甜而不腻', price: '¥8-15' },
      { name: '口味虾', tags: ['麻辣', '荤'], desc: '夏夜标配，剥壳吃到停不下来', price: '¥100-180' },
      { name: '剁椒鱼头', tags: ['麻辣', '荤'], desc: '湘菜代表，鲜辣入味', price: '¥70-120' },
      { name: '湖南米粉', tags: ['咸鲜', '主食'], desc: '圆粉扁粉任选，码子丰富', price: '¥12-22' },
      { name: '茶颜悦色', tags: ['甜', '甜品'], desc: '幽兰拿铁，长沙限定奶茶', price: '¥16-25' }
    ]
  },
  lijiang: {
    name: '丽江', region: '西南', slogan: '雪山下的柔软时光',
    climate: { spring: '温暖干燥 8-24℃', summer: '凉爽多雨 15-26℃', autumn: '干爽 8-22℃', winter: '干冷 -2-14℃' },
    scenes: ['古城闲逛', '雪山探秘', '纳西寻味', '古镇摄影'],
    spots: [
      { id: 'lj1', name: '丽江古城', cat: 'culture', hours: 3, x: 46, y: 48, desc: '纳西古乐与小桥流水，迷路也是享受' },
      { id: 'lj2', name: '玉龙雪山', cat: 'nature', hours: 4, x: 24, y: 26, desc: '冰川公园索道，需防高反' },
      { id: 'lj3', name: '束河古镇', cat: 'shopping', hours: 2, x: 34, y: 42, desc: '比大研安静，手作、皮具与银饰小店集中' },
      { id: 'lj4', name: '蓝月谷', cat: 'nature', hours: 2, x: 26, y: 34, desc: '雪山融水，蓝绿色湖水像宝石' },
      { id: 'lj5', name: '木府', cat: 'history', hours: 2, x: 48, y: 50, desc: '纳西土司府，建筑融合汉白彝' },
      { id: 'lj6', name: '四方街', cat: 'night', hours: 2, x: 44, y: 46, desc: '古城中心，晚上篝火打跳很热闹' },
      { id: 'lj7', name: '黑龙潭公园', cat: 'nature', hours: 2, x: 40, y: 38, desc: '得月楼倒映雪山，经典机位' },
      { id: 'lj8', name: '白沙古镇', cat: 'photo', hours: 2, x: 30, y: 50, desc: '壁画与雪山同框，咖啡馆很文艺' },
      { id: 'lj9', name: '拉市海', cat: 'nature', hours: 3, x: 16, y: 58, desc: '高原湿地，骑马划船' },
      { id: 'lj10', name: '丽江千古情', cat: 'night', hours: 3, x: 56, y: 56, desc: '大型歌舞演出，纳西传说' },
      { id: 'lj11', name: '忠义市场', cat: 'food', hours: 2, x: 50, y: 54, desc: '本地人的菜市场，野生菌与牦牛肉' },
      { id: 'lj12', name: '观音峡', cat: 'photo', hours: 2, x: 62, y: 34, desc: '峡谷瀑布与茶马古道，人少景美' }
    ],
    foods: [
      { name: '腊排骨火锅', tags: ['咸鲜', '荤'], desc: '风干腊排骨，锅底越煮越香', price: '¥100-180' },
      { name: '纳西烤鱼', tags: ['麻辣', '荤'], desc: '香草腌制炭烤，外皮焦脆', price: '¥60-100' },
      { name: '鸡豆凉粉', tags: ['酸辣', '小吃'], desc: '丽江特色，煎着吃更香', price: '¥10-20' },
      { name: '丽江粑粑', tags: ['咸鲜', '小吃'], desc: '层层酥皮，甜咸两味', price: '¥10-18' },
      { name: '黑山羊火锅', tags: ['清淡', '荤'], desc: '汤鲜肉嫩，高原山羊', price: '¥100-180' },
      { name: '米灌肠', tags: ['咸鲜', '小吃'], desc: '糯米灌肠煎香，纳西风味', price: '¥15-25' }
    ]
  },
  dali: {
    name: '大理', region: '西南', slogan: '风花雪月，苍山洱海',
    climate: { spring: '温和多风 10-22℃', summer: '雨季 17-25℃', autumn: '晴朗干爽 10-22℃', winter: '干冷 2-16℃' },
    scenes: ['古城慢逛', '环海骑行', '白族村落', '苍山徒步'],
    spots: [
      { id: 'dl1', name: '大理古城', cat: 'culture', hours: 3, x: 46, y: 52, desc: '人民路与洋人街，夜里最有烟火气' },
      { id: 'dl2', name: '洱海生态廊道', cat: 'nature', hours: 3, x: 62, y: 44, desc: '沿湖骑行，水天一线不用滤镜' },
      { id: 'dl3', name: '喜洲古镇', cat: 'photo', hours: 2, x: 40, y: 22, desc: '白族三坊一照壁，稻田与老宅同框' },
      { id: 'dl4', name: '双廊古镇', cat: 'nature', hours: 2, x: 76, y: 26, desc: '临海客栈与观景台，看苍山十九峰' },
      { id: 'dl5', name: '崇圣寺三塔', cat: 'history', hours: 2, x: 40, y: 46, desc: '大理标志，塔影倒映在聚影池' },
      { id: 'dl6', name: '苍山感通索道', cat: 'nature', hours: 3, x: 36, y: 58, desc: '云杉与清碧溪，山上比城里低 6℃' },
      { id: 'dl7', name: '三月街集市', cat: 'food', hours: 2, x: 42, y: 40, desc: '本地集市，乳扇、雕梅与山货齐全' },
      { id: 'dl8', name: '龙龛码头', cat: 'photo', hours: 1.5, x: 60, y: 36, desc: '日出与红嘴鸥，清晨人最少' },
      { id: 'dl9', name: '沙溪古镇', cat: 'culture', hours: 4, x: 14, y: 14, desc: '茶马古道幸存的古集市，需半日车程' },
      { id: 'dl10', name: '床单厂艺术区', cat: 'shopping', hours: 1.5, x: 48, y: 56, desc: '旧厂房改造，独立书店与手作店' },
      { id: 'dl11', name: '才村码头', cat: 'night', hours: 2, x: 56, y: 50, desc: '湖边小酒馆，日落之后风很凉' },
      { id: 'dl12', name: '周城扎染坊', cat: 'history', hours: 2, x: 34, y: 16, desc: '白族扎染技艺，可以自己动手染一块布' }
    ],
    foods: [
      { name: '乳扇', tags: ['奶香', '小吃'], desc: '炭火烤到起泡，抹玫瑰酱', price: '¥8-15' },
      { name: '扒肉饵丝', tags: ['咸鲜', '主食'], desc: '早点首选，汤头浓白', price: '¥12-20' },
      { name: '喜洲粑粑', tags: ['咸鲜', '小吃'], desc: '炭火烤饼，甜咸两味都值得', price: '¥8-12' },
      { name: '酸辣鱼', tags: ['酸辣', '荤'], desc: '洱海鱼配木瓜酸，开胃下饭', price: '¥60-100' },
      { name: '凉鸡米线', tags: ['酸辣', '小吃'], desc: '夏天一碗，酸香解暑', price: '¥10-18' },
      { name: '雕梅', tags: ['甜', '小吃'], desc: '雕花蜜渍梅子，酸甜带酒香', price: '¥15-25' }
    ]
  },
  xishuangbanna: {
    name: '西双版纳', region: '西南', slogan: '雨林深处的傣家灯火',
    climate: { spring: '干热 16-32℃', summer: '雨季 24-32℃', autumn: '湿热 20-30℃', winter: '温暖 12-26℃' },
    scenes: ['雨林探秘', '夜市寻味', '傣寨人文', '江畔夜游'],
    spots: [
      { id: 'xs1', name: '中科院热带植物园', cat: 'nature', hours: 4, x: 66, y: 62, desc: '上万种热带植物，东区西区都值得走' },
      { id: 'xs2', name: '告庄星光夜市', cat: 'night', hours: 3, x: 52, y: 44, desc: '澜沧江边的夜市，灯光与烧烤同时开场' },
      { id: 'xs3', name: '曼听公园', cat: 'culture', hours: 2, x: 50, y: 50, desc: '傣王御花园，傍晚有歌舞表演' },
      { id: 'xs4', name: '总佛寺', cat: 'history', hours: 1.5, x: 48, y: 54, desc: '南传佛教寺院，金顶在阳光下很亮' },
      { id: 'xs5', name: '野象谷', cat: 'nature', hours: 3, x: 34, y: 22, desc: '热带雨林栈道，运气好能遇到象群' },
      { id: 'xs6', name: '基诺山寨', cat: 'culture', hours: 2, x: 44, y: 18, desc: '基诺族村寨，看最后一位族长的故事' },
      { id: 'xs7', name: '傣族园', cat: 'culture', hours: 3, x: 62, y: 72, desc: '五个傣族村寨连成一片，泼水广场最热闹' },
      { id: 'xs8', name: '望天树景区', cat: 'nature', hours: 4, x: 82, y: 42, desc: '树冠空中走廊，脚下就是雨林' },
      { id: 'xs9', name: '澜沧江夜游', cat: 'night', hours: 2, x: 54, y: 48, desc: '坐船看两岸灯火，江风很舒服' },
      { id: 'xs10', name: '曼远村', cat: 'photo', hours: 2, x: 58, y: 66, desc: '《向往的生活》取景地，傣楼与稻田' },
      { id: 'xs11', name: '南糯山古茶园', cat: 'history', hours: 2, x: 30, y: 34, desc: '八百年古茶树，喝一杯山头茶' },
      { id: 'xs12', name: '湄公河六国水上市场', cat: 'food', hours: 2, x: 56, y: 40, desc: '小吃摊集中，舂鸡脚与菠萝饭都在这里' }
    ],
    foods: [
      { name: '傣味手抓饭', tags: ['酸辣', '主食'], desc: '一大盘铺开，糯米饭配烤肉与野菜', price: '¥50-90' },
      { name: '香茅草烤鱼', tags: ['香辣', '荤'], desc: '香茅塞进鱼腹，炭火烤到焦香', price: '¥40-70' },
      { name: '菠萝饭', tags: ['甜', '主食'], desc: '糯米装进菠萝蒸，酸甜软糯', price: '¥20-35' },
      { name: '舂鸡脚', tags: ['酸辣', '小吃'], desc: '柠檬与小米辣舂出来，越吃越上头', price: '¥15-25' },
      { name: '包烧', tags: ['香辣', '荤'], desc: '芭蕉叶包着烧，野菜与肉类都入味', price: '¥25-45' },
      { name: '泡鲁达', tags: ['甜', '饮品'], desc: '椰奶泡面包干，夜市解辣神器', price: '¥12-20' }
    ]
  },
  qingdao: {
    name: '青岛', region: '华东', slogan: '红瓦绿树，碧海蓝天',
    climate: { spring: '凉湿多风 8-18℃', summer: '凉爽宜人 22-30℃', autumn: '干爽舒适 14-24℃', winter: '寒冷有风 -3-6℃' },
    scenes: ['海岸漫步', '老城建筑', '啤酒寻味', '山海徒步'],
    spots: [
      { id: 'qd1', name: '栈桥', cat: 'nature', hours: 2, x: 52, y: 48, desc: '伸入海中的百年长桥，海鸥盘旋' },
      { id: 'qd2', name: '八大关', cat: 'culture', hours: 2, x: 46, y: 42, desc: '各国建筑与花石小路，春秋最美' },
      { id: 'qd3', name: '崂山', cat: 'nature', hours: 4, x: 26, y: 24, desc: '海上第一名山，山海相连的徒步线' },
      { id: 'qd4', name: '五四广场', cat: 'night', hours: 2, x: 60, y: 44, desc: '五月的风雕塑，夜晚灯光秀' },
      { id: 'qd5', name: '青岛啤酒博物馆', cat: 'history', hours: 2, x: 48, y: 50, desc: '百年啤酒厂改造，可以喝到原浆' },
      { id: 'qd6', name: '小鱼山', cat: 'photo', hours: 1.5, x: 44, y: 46, desc: '俯瞰红瓦绿树与海岸线，经典机位' },
      { id: 'qd7', name: '台东步行街', cat: 'shopping', hours: 2, x: 54, y: 52, desc: '夜市小吃与商圈，烟火气浓' },
      { id: 'qd8', name: '劈柴院', cat: 'food', hours: 2, x: 50, y: 46, desc: '老青岛小吃院落，海鲜与锅贴' },
      { id: 'qd9', name: '金沙滩', cat: 'nature', hours: 3, x: 74, y: 58, desc: '沙细水清，夏天可下海' },
      { id: 'qd10', name: '德国总督楼旧址', cat: 'history', hours: 2, x: 42, y: 38, desc: '威廉式古堡建筑，先了解德占历史' },
      { id: 'qd11', name: '奥帆中心', cat: 'night', hours: 2, x: 64, y: 40, desc: '帆船码头，夜色里的情人坝' },
      { id: 'qd12', name: '大学路', cat: 'photo', hours: 2, x: 38, y: 44, desc: '红墙转角网红墙，咖啡馆密集' }
    ],
    foods: [
      { name: '青岛啤酒', tags: ['清爽', '小吃'], desc: '袋装原浆，只在本地喝得到', price: '¥10-30' },
      { name: '辣炒蛤蜊', tags: ['麻辣', '荤'], desc: '嘎啦配啤酒，夏天标配', price: '¥40-70' },
      { name: '鲅鱼水饺', tags: ['鲜', '主食'], desc: '皮薄馅大，一口鲜掉眉毛', price: '¥30-50' },
      { name: '排骨米饭', tags: ['咸鲜', '主食'], desc: '酱香排骨配米饭，本地人食堂', price: '¥20-35' },
      { name: '锅贴', tags: ['咸鲜', '小吃'], desc: '底部焦脆，配甜醋', price: '¥15-25' },
      { name: '海菜凉粉', tags: ['清爽', '小吃'], desc: '海冻菜熬制，蒜香酸辣', price: '¥10-18' }
    ]
  }
};

// 目的地分区：供下拉菜单按区域分组展示
const CITY_REGIONS = ['华东', '华北', '华南', '西南', '西北', '华中'];

// 拼音/首字母索引：搜索框里打 "sd" 也能找到顺德。
// 自定义城市没有登记拼音，只按中文名和行程场景搜。
const CITY_PINYIN = {
  hangzhou: 'hangzhou hz 杭州',
  chengdu: 'chengdu cd 成都',
  xiamen: 'xiamen xm 厦门',
  beijing: 'beijing bj 北京',
  xian: 'xian xa 西安',
  nanjing: 'nanjing nj 南京',
  suzhou: 'suzhou sz 苏州',
  shanghai: 'shanghai sh 上海',
  chongqing: 'chongqing cq 重庆',
  guangzhou: 'guangzhou gz 广州',
  shunde: 'shunde sd 顺德',
  guilin: 'guilin gl 桂林',
  sanya: 'sanya sy 三亚',
  changsha: 'changsha cs 长沙',
  lijiang: 'lijiang lj 丽江',
  dali: 'dali dl 大理',
  xishuangbanna: 'xishuangbanna xsbn 西双版纳',
  qingdao: 'qingdao qd 青岛'
};

// 自定义城市没填气候时的区域默认值：否则第二阶段会显示"待填写"，
// 穿搭推荐也失去温度锚点，看起来像没做完
const REGION_CLIMATE = {
  华东: { spring: '温和多雨 14-24℃', summer: '闷热潮湿 26-35℃', autumn: '清爽干燥 16-26℃', winter: '湿冷 2-11℃' },
  华北: { spring: '干燥多风 8-20℃', summer: '炎热少雨 24-33℃', autumn: '天高气爽 10-22℃', winter: '寒冷干燥 -8-4℃' },
  华南: { spring: '温暖湿润 18-26℃', summer: '炎热多雨 27-35℃', autumn: '干爽舒适 21-29℃', winter: '温和 12-20℃' },
  西南: { spring: '温和多雾 10-22℃', summer: '凉爽多雨 18-27℃', autumn: '晴朗干爽 10-22℃', winter: '阴冷 0-12℃' },
  西北: { spring: '干燥多风 5-18℃', summer: '干热昼夜温差大 16-30℃', autumn: '晴朗凉爽 4-18℃', winter: '严寒干燥 -15-0℃' },
  华中: { spring: '温暖多雨 12-22℃', summer: '闷热 27-35℃', autumn: '凉爽干燥 14-24℃', winter: '湿冷 1-9℃' },
  // 国外城市没法定国内区域：给一份温和的通用区间，穿搭推荐照样能算
  海外: { spring: '温和 10-19℃', summer: '温暖 20-28℃', autumn: '凉爽 9-18℃', winter: '偏冷 1-8℃' }
};

// 美食标签补全：按菜名关键词补充"面食/汤羹/烧烤/早点/饮品"等类型标签，
// 让口味偏好里的"想吃类型"维度真正有数据可匹配
const FOOD_TAG_RULES = [
  { re: /汤|羹|煲|砂锅/, tag: '汤羹' },
  { re: /面|粉|米线|馄饨|抄手|饺|饵丝/, tag: '面食' },
  { re: /烤|烧|串|铁板|炙/, tag: '烧烤' },
  { re: /包|饼|馒头|粥|油条|早点|煎/, tag: '早点' },
  { re: /茶|奶|汁|饮料|酒|咖啡|酸梅/, tag: '饮品' }
];

function enrichFood(food) {
  if (!food || !food.name) return food;
  food.tags = Array.isArray(food.tags) ? food.tags.slice() : [];
  FOOD_TAG_RULES.forEach(rule => {
    if (rule.re.test(food.name) && !food.tags.includes(rule.tag)) food.tags.push(rule.tag);
  });
  return food;
}

Object.values(CITIES).forEach(city => {
  (city.foods || []).forEach(f => enrichFood(f));
  city.foods = city.foods || [];
});

// 运行时注入自定义目的地：所有模块共享同一个 CITIES 对象引用，注册后立即可用
function registerCity(key, city) {
  if (!key || !city || !city.name) return false;
  (city.foods || []).forEach(f => enrichFood(f));
  city.foods = city.foods || [];
  CITIES[key] = city;
  if (city.region && !CITY_REGIONS.includes(city.region)) CITY_REGIONS.push(city.region);
  return true;
}

function unregisterCity(key) {
  delete CITIES[key];
}

// 空白目的地模板（新建时使用）
function blankCity(key, name) {
  return {
    key,
    name: name || '',
    region: '华东',
    // 一律留空：预填"待填写"这类文字会被用户原样存进库里，
    // 占位提示交给 placeholder，真正空着时保存会按区域套默认值
    slogan: '',
    custom: true,
    climate: { spring: '', summer: '', autumn: '', winter: '' },
    scenes: ['城市漫步', '寻味当地'],
    spots: [],
    foods: []
  };
}

function blankSpot(cityKey) {
  return {
    id: `u-${cityKey}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
    name: '', cat: 'culture', hours: 2, x: 50, y: 50, desc: ''
  };
}

function blankFood() {
  return { name: '', tags: ['小吃'], desc: '', price: '¥10-20' };
}


// 穿搭知识库：按温暖度、风格与适配场景分类的单品建议
// warmth 1 ≈ 适合 22℃ 以上单穿；5 ≈ 适合 5℃ 左右
// scene：hike 徒步爬山 / city 城市漫步 / photo 拍照打卡 / beach 海边 / night 夜游 / indoor 室内场馆
const OUTFIT_ITEMS = {
  top: [
    { name: '纯棉白 T', warmth: 1, style: ['休闲', '简约', '美式'], color: '白', scene: ['city', 'hike'] },
    { name: '亚麻衬衫', warmth: 1, style: ['文艺', '简约', '日系'], color: '米', scene: ['city', 'photo'] },
    { name: '条纹衫', warmth: 2, style: ['文艺', '海边', '日系'], color: '蓝白', scene: ['beach', 'city'] },
    { name: '针织薄衫', warmth: 2, style: ['温柔', '文艺'], color: '杏', scene: ['city', 'photo'] },
    { name: '卫衣', warmth: 3, style: ['休闲', '运动', '街头'], color: '灰', scene: ['hike', 'city'] },
    { name: '高领毛衣', warmth: 4, style: ['温柔', '简约', '通勤'], color: '米', scene: ['city', 'indoor'] },
    { name: '粗针毛衣', warmth: 4.5, style: ['温柔', '复古'], color: '棕', scene: ['city', 'photo'] },
    { name: '速干短袖', warmth: 0.5, style: ['运动', '机能'], color: '深灰', scene: ['hike'] },
    { name: '吊带背心', warmth: 0, style: ['度假', '甜美', '海边'], color: '白', scene: ['beach', 'photo'] },
    { name: '雪纺衬衫', warmth: 1, style: ['甜美', '通勤', '温柔'], color: '粉', scene: ['photo', 'city', 'indoor'] },
    { name: '新中式对襟衫', warmth: 2, style: ['新中式', '文艺'], color: '月白', scene: ['photo', 'indoor'] },
    { name: 'Polo 衫', warmth: 2, style: ['通勤', '复古', '美式'], color: '藏青', scene: ['city', 'indoor'] },
    { name: '露肩针织', warmth: 2, style: ['甜美', '温柔', '度假'], color: '浅粉', scene: ['photo', 'beach'] },
    { name: '机能软壳上衣', warmth: 3, style: ['机能', '运动', '街头'], color: '黑', scene: ['hike', 'night'] },
    { name: '西装马甲', warmth: 2, style: ['飒爽', '通勤', '简约'], color: '黑', scene: ['city', 'indoor'] }
  ],
  bottom: [
    { name: '直筒牛仔裤', warmth: 2, style: ['休闲', '简约', '美式'], color: '蓝', scene: ['city', 'night'] },
    { name: '棉麻阔腿裤', warmth: 1, style: ['文艺', '复古', '日系'], color: '米', scene: ['city', 'photo'] },
    { name: '工装裤', warmth: 2, style: ['运动', '机能', '街头'], color: '卡其', scene: ['hike', 'city'] },
    { name: '半身长裙', warmth: 1, style: ['文艺', '温柔', '甜美'], color: '碎花', scene: ['photo', 'city'] },
    { name: '速干登山裤', warmth: 2, style: ['运动', '机能'], color: '深灰', scene: ['hike'] },
    { name: '西装阔腿裤', warmth: 2, style: ['通勤', '简约', '飒爽'], color: '黑', scene: ['city', 'indoor'] },
    { name: '休闲短裤', warmth: 0, style: ['海边', '度假', '休闲'], color: '卡其', scene: ['beach', 'hike'] },
    { name: 'A 字短裙', warmth: 0.5, style: ['甜美', '日系'], color: '格纹', scene: ['photo', 'city'] },
    { name: '针织长裙', warmth: 2, style: ['温柔', '复古'], color: '驼', scene: ['city', 'photo'] },
    { name: '阔腿西装裤', warmth: 3, style: ['通勤', '飒爽', '简约'], color: '灰', scene: ['indoor', 'city'] },
    { name: '织锦长裙', warmth: 2, style: ['新中式', '文艺'], color: '黛青', scene: ['photo', 'indoor'] }
  ],
  outer: [
    { name: '薄防晒衣', warmth: 1, style: ['运动', '休闲', '机能'], color: '浅灰', scene: ['hike', 'beach'] },
    { name: '牛仔外套', warmth: 3, style: ['复古', '休闲', '美式'], color: '蓝', scene: ['city', 'night'] },
    { name: '风衣', warmth: 3, style: ['文艺', '简约', '通勤'], color: '卡其', scene: ['city', 'photo'] },
    { name: '轻薄羽绒', warmth: 5, style: ['休闲', '机能'], color: '黑', scene: ['city', 'hike'] },
    { name: '硬壳冲锋衣', warmth: 3, style: ['机能', '运动'], color: '亮橙', scene: ['hike'] },
    { name: '西装外套', warmth: 3, style: ['通勤', '飒爽', '简约'], color: '黑', scene: ['city', 'indoor'] },
    { name: '针织长外套', warmth: 4, style: ['温柔', '文艺', '日系'], color: '奶白', scene: ['city', 'photo'] },
    { name: '机车皮衣', warmth: 3, style: ['街头', '飒爽'], color: '黑', scene: ['night', 'city'] },
    { name: '开衫毛衫', warmth: 2.5, style: ['温柔', '日系', '甜美'], color: '淡黄', scene: ['photo', 'city'] },
    { name: '小香风短外套', warmth: 2.5, style: ['甜美', '通勤'], color: '米白', scene: ['city', 'photo'] },
    { name: '羊羔绒外套', warmth: 4.5, style: ['甜美', '日系', '温柔'], color: '奶白', scene: ['city', 'photo'] },
    { name: '防晒开衫', warmth: 1, style: ['度假', '海边', '甜美'], color: '浅杏', scene: ['beach', 'photo'] },
    { name: '中式立领马甲', warmth: 2.5, style: ['新中式', '文艺'], color: '墨绿', scene: ['photo', 'indoor'] }
  ],
  shoes: [
    { name: '小白鞋', warmth: 2, style: ['休闲', '简约', '通勤'], color: '白', scene: ['city', 'indoor'] },
    { name: '帆布鞋', warmth: 1, style: ['文艺', '街头', '日系'], color: '黑', scene: ['city', 'photo'] },
    { name: '缓震运动鞋', warmth: 2, style: ['运动', '休闲'], color: '灰', scene: ['hike', 'city'] },
    { name: '乐福鞋', warmth: 2, style: ['文艺', '复古', '通勤'], color: '棕', scene: ['city', 'indoor'] },
    { name: '平底凉鞋', warmth: 0, style: ['海边', '度假', '休闲'], color: '米', scene: ['beach'] },
    { name: '中帮徒步鞋', warmth: 3, style: ['运动', '机能'], color: '深棕', scene: ['hike'] },
    { name: '马丁靴', warmth: 3, style: ['街头', '飒爽', '美式'], color: '黑', scene: ['city', 'night'] },
    { name: '玛丽珍鞋', warmth: 1, style: ['甜美', '日系', '复古'], color: '黑', scene: ['photo', 'city'] },
    { name: '人字拖', warmth: 0, style: ['海边', '度假'], color: '蓝', scene: ['beach'] },
    { name: '老爹鞋', warmth: 2.5, style: ['街头', '美式', '运动'], color: '白', scene: ['city', 'night'] },
    { name: '绣花平底鞋', warmth: 1, style: ['新中式', '文艺'], color: '绛红', scene: ['photo', 'indoor'] },
    { name: '芭蕾平底鞋', warmth: 1, style: ['温柔', '日系'], color: '裸粉', scene: ['city', 'photo'] }
  ],
  accessory: [
    { name: '草编帽', warmth: 0, style: ['海边', '度假', '文艺'], color: '米', scene: ['beach', 'photo'] },
    { name: '帆布托特包', warmth: 0, style: ['文艺', '简约', '日系'], color: '米白', scene: ['city', 'photo'] },
    { name: '墨镜', warmth: 0, style: ['海边', '街头', '飒爽'], color: '黑', scene: ['beach', 'city'] },
    { name: '真丝丝巾', warmth: 1, style: ['文艺', '温柔', '复古'], color: '印花', scene: ['photo', 'city'] },
    { name: '登山帽', warmth: 0, style: ['运动', '机能'], color: '卡其', scene: ['hike'] },
    { name: '针织围巾', warmth: 2, style: ['温柔', '复古'], color: '奶白', scene: ['night', 'city'] },
    { name: '棒球帽', warmth: 0, style: ['街头', '美式', '运动'], color: '黑', scene: ['hike', 'city'] },
    { name: '发带', warmth: 0, style: ['甜美', '日系'], color: '浅粉', scene: ['photo', 'beach'] },
    { name: '斜挎小包', warmth: 0, style: ['通勤', '飒爽', '简约'], color: '焦糖', scene: ['city', 'night'] },
    { name: '折扇', warmth: 0, style: ['新中式', '文艺'], color: '竹青', scene: ['photo', 'indoor'] },
    { name: '渔夫帽', warmth: 0, style: ['休闲', '日系'], color: '卡其', scene: ['city', 'hike'] }
  ]
};

// 风格分四组，避免十几个标签平铺后不好选
const STYLE_GROUPS = [
  { label: '日常基础', tags: ['休闲', '简约', '运动', '通勤'] },
  { label: '文艺气质', tags: ['文艺', '温柔', '复古', '新中式'] },
  { label: '潮流个性', tags: ['街头', '飒爽', '机能', '美式'] },
  { label: '度假氛围', tags: ['海边', '度假', '甜美', '日系'] }
];

const STYLE_TAGS = STYLE_GROUPS.flatMap(g => g.tags);

// 场景类型 → 中文标签，用于说明穿搭适配
const SCENE_LABEL = {
  hike: '徒步爬山',
  city: '城市漫步',
  photo: '拍照打卡',
  beach: '海边度假',
  night: '夜间活动',
  indoor: '室内场馆'
};

const SEASONS = [
  { id: 'spring', label: '春季' },
  { id: 'summer', label: '夏季' },
  { id: 'autumn', label: '秋季' },
  { id: 'winter', label: '冬季' }
];

/* ===== extract.js ===== */
// 攻略文本智能提取：从粘贴的游记中识别景点与美食候选，生成自定义目的地草稿
// 纯前端规则引擎：中文命名模式 + 边界识别 + 停用词过滤 + 类别推断，无需后端与 API Key

const SUFFIXES = {
  nature: ['森林', '草原', '湿地', '瀑布', '温泉', '峡谷', '天池', '竹林', '茶园', '山峰', '海岸', '山', '湖', '海', '岛', '湾', '滩', '溪', '江', '河', '峰', '谷', '峡', '洞', '泉', '堤'],
  culture: ['博物馆', '美术馆', '纪念馆', '艺术馆', '书院', '故居', '古镇', '古城', '园林', '寺庙', '教堂', '老街', '村', '镇', '街', '巷', '寺', '庙', '塔', '楼', '阁', '亭', '园', '苑', '门', '城'],
  history: ['遗址', '宫殿', '王府', '城墙', '石窟', '陵墓', '古城墙', '碑林', '古桥'],
  food: ['夜市', '小吃街', '美食街', '菜市场', '大排档', '茶馆', '餐馆'],
  shopping: ['商圈', '步行街', '商场', '购物街', '免税店', '银泰', '广场'],
  photo: ['观景台', '艺术区', '轻轨站', '索道', '码头', '灯塔', '公园', '大桥', '天桥', '拍照地'],
  night: ['不夜城', '酒吧街', '灯光秀', '夜游', '剧院']
};

const FOOD_SUFFIXES = ['乳扇', '饵丝', '饵块', '糍粑', '凉糕', '米糕', '桃酥', '蛋挞', '蜜饯', '牛肉干', '火锅', '烤肉', '奶茶', '米线', '冰粉', '凉粉', '豆腐', '粽子', '馒头', '烧饼', '油条', '豆浆', '糖水', '双皮奶', '螺蛳粉', '臭豆腐', '小笼包', '生煎', '锅贴', '馄饨', '抄手', '水饺', '饺子', '虾仁', '包子', '面条', '拉面', '拌面', '炒饭', '盖饭', '排骨', '烤鱼', '串串', '烧烤', '香肠', '粉', '面', '饼', '糕', '包', '饺', '汤', '粥', '饭', '馍', '菜', '鸡', '鸭', '鱼', '虾', '蟹'];

// 向前扩展时遇到这些字就停止，避免把"傍晚逛河""绕湖"这类词误当成地名
const BOUNDARY = new Set('了着过往在去来和与及等也都还很太最超从向对把被给让这那其此该每各逛看爬吃坐喝玩拍打绕沿建参推建然后午晚早我你他她它们家个条道座处片场次天日时号点分下上'.split(''));

const SPLITTER = /[，。、；：！？\n\r,;:!?（）()「」《》【】\[\]"'“”]+/;

function allSuffixes(cat) {
  return SUFFIXES[cat].slice().sort((a, b) => b.length - a.length);
}

// 从后缀位置向前扩展专名，遇到虚词/动词即停
function wordBefore(segment, idx, suffixLen, maxLen) {
  let start = idx;
  while (start > 0 && idx - start < maxLen - suffixLen) {
    const prev = segment[start - 1];
    if (!/[\u4e00-\u9fa5]/.test(prev)) break;
    if (BOUNDARY.has(prev)) break;
    // 两字虚词整体判断
    if (start >= 2 && /^(推荐|建议|打卡|拍照|附近|到了|去了|然后|接着)$/.test(segment.slice(start - 2, start))) break;
    start--;
  }
  return segment.slice(start, idx + suffixLen);
}

function findWords(segment, suffixes, maxLen = 10) {
  const found = [];
  const sorted = suffixes.slice().sort((a, b) => b.length - a.length);
  for (const suffix of sorted) {
    let from = 0;
    while (from < segment.length) {
      const idx = segment.indexOf(suffix, from);
      if (idx < 0) break;
      const word = wordBefore(segment, idx, suffix.length, maxLen);
      if (word.length >= 2 && word.length <= maxLen) found.push({ word, suffix });
      from = idx + suffix.length;
    }
  }
  return found;
}

function guessCategory(word) {
  for (const cat of ['history', 'nature', 'culture', 'food', 'shopping', 'photo', 'night']) {
    if (allSuffixes(cat).some(s => word.endsWith(s))) return cat;
  }
  return 'culture';
}

const CAT_HOURS = { nature: 3, culture: 2, history: 2, food: 2, shopping: 2, photo: 1.5, night: 2 };

// 用名称字符散列推断示意图坐标，保证同一景点位置稳定
function guessPosition(word) {
  let h = 0;
  for (let i = 0; i < word.length; i++) h = (h * 31 + word.charCodeAt(i)) >>> 0;
  return { x: 12 + (h % 76), y: 16 + (Math.floor(h / 76) % 68) };
}

function guessFoodTags(name) {
  const tags = [];
  if (/辣|麻|香辣|红油/.test(name)) tags.push('麻辣');
  if (/甜|糖|蜜|奶|冰/.test(name)) tags.push('甜');
  if (/清淡|清汤|原味/.test(name)) tags.push('清淡');
  if (/鲜|生腌|刺身/.test(name)) tags.push('鲜');
  if (/面|粉|米线|馍|饼|饭|粽|馒头|粥/.test(name)) tags.push('主食');
  if (/肉|鸡|鸭|鱼|虾|蟹|羊|牛|排骨|烧烤|火锅/.test(name)) tags.push('荤');
  if (!tags.length) tags.push('小吃');
  return tags;
}

// 长词优先去重：若候选 A 包含候选 B，保留 A
function dedupe(map) {
  const words = [...map.keys()].sort((a, b) => b.length - a.length);
  const kept = [];
  for (const w of words) {
    if (kept.some(k => k.includes(w))) continue;
    kept.push(w);
  }
  return kept;
}

/**
 * 从游记文本中提取景点与美食候选
 * @param {string} text 粘贴的攻略/游记
 * @returns {{spots: Array, foods: Array, sentences: number}}
 */
function extractFromText(text) {
  if (!text || !text.trim()) return { spots: [], foods: [], sentences: 0 };

  const segments = text.split(SPLITTER).map(s => s.trim()).filter(s => s.length >= 2);
  const spotCounts = new Map();
  const foodCounts = new Map();

  for (const seg of segments) {
    for (const cat of Object.keys(SUFFIXES)) {
      for (const hit of findWords(seg, allSuffixes(cat))) {
        const catOfWord = guessCategory(hit.word);
        const prev = spotCounts.get(hit.word) || { name: hit.word, cat: catOfWord, count: 0 };
        prev.count++;
        spotCounts.set(hit.word, prev);
      }
    }
    for (const hit of findWords(seg, FOOD_SUFFIXES)) {
      const prev = foodCounts.get(hit.word) || { name: hit.word, count: 0 };
      prev.count++;
      foodCounts.set(hit.word, prev);
    }
  }

  const spots = dedupe(spotCounts)
    .map(name => spotCounts.get(name))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh'))
    .map(item => {
      const { x, y } = guessPosition(item.name);
      return {
        name: item.name,
        cat: item.cat,
        hours: CAT_HOURS[item.cat],
        x, y,
        desc: `从攻略文本识别，提及 ${item.count} 次 · 建议补充游玩亮点`,
        hits: item.count
      };
    });

  const foods = dedupe(foodCounts)
    .map(name => foodCounts.get(name))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh'))
    .map(item => ({
      name: item.name,
      tags: guessFoodTags(item.name),
      desc: `从攻略文本识别，提及 ${item.count} 次 · 建议补充口味描述`,
      price: '¥15-40',
      hits: item.count
    }));

  return { spots, foods, sentences: segments.length };
}

// 按区域给出合理的默认气候文案，供新建目的地一键填充
function guessClimate(region) {
  const templates = {
    '华东': { spring: '温暖湿润 12-23℃', summer: '炎热多雨 26-35℃', autumn: '干爽舒适 15-26℃', winter: '湿冷 1-9℃' },
    '华北': { spring: '干燥多风 8-22℃', summer: '炎热多雨 24-35℃', autumn: '天高气爽 10-24℃', winter: '寒冷干燥 -8-3℃' },
    '华南': { spring: '温暖潮湿 16-25℃', summer: '炎热多雨 27-36℃', autumn: '干爽温暖 20-29℃', winter: '温和 10-19℃' },
    '西南': { spring: '温暖湿润 12-24℃', summer: '闷热多雨 24-34℃', autumn: '凉爽湿润 15-25℃', winter: '阴冷少雪 3-11℃' },
    '西北': { spring: '干燥多风 8-22℃', summer: '炎热干燥 25-37℃', autumn: '凉爽干燥 10-24℃', winter: '寒冷少雪 -8-4℃' },
    '华中': { spring: '温暖多雨 12-24℃', summer: '酷热 26-38℃', autumn: '干爽 15-27℃', winter: '湿冷 2-10℃' }
  };
  return templates[region] || templates['华东'];
}

/* ===== planner.js ===== */
// 公平协商行程规划：多目标优化 + 最大最小公平准则
// 核心思想：不只追求总满意度最高，而是让同行者中"最不满意的人"尽可能满意


// 遗传算法参数
const POP_SIZE = 100;
const GENERATIONS = 60;
const MUTATION_RATE = 0.15;
const ELITES = 5;

function mulberry32(seed) {
  return function () {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// 单个同行者对某个景点的满意度 0-100
function personSpotScore(person, spot) {
  const interest = person.interests[spot.cat] || 0; // 0-10
  const mustBonus = person.musts.includes(spot.id) ? 25 : 0;
  return Math.min(100, interest * 7 + mustBonus);
}

// 评估一个行程方案对所有同行者的公平性与总满意度
function evaluatePlan(selected, people, city) {
  const satisfactions = people.map(person => {
    if (!selected.length) return 0;
    const scores = selected.map(spot => personSpotScore(person, spot));
    const base = scores.reduce((a, b) => a + b, 0) / scores.length;
    // 必去点被满足的比例，额外加权
    const mustHit = person.musts.filter(id => selected.some(s => s.id === id)).length;
    const mustRatio = person.musts.length ? mustHit / person.musts.length : 1;
    return Math.round(base * 0.7 + mustRatio * 30);
  });

  const totalHours = selected.reduce((s, spot) => s + spot.hours, 0);
  const minSat = Math.min(...satisfactions);
  const avgSat = satisfactions.reduce((a, b) => a + b, 0) / satisfactions.length;
  const spread = Math.max(...satisfactions) - minSat;

  return {
    satisfactions,
    minSat,
    avgSat: Math.round(avgSat),
    spread,
    totalHours: Math.round(totalHours * 10) / 10,
    // 适应度：最不满意者优先，其次是平均，惩罚差距过大
    fitness: Math.round(minSat * 0.6 + avgSat * 0.4 - spread * 0.15)
  };
}

// 按位置就近排序（最近邻法），让路线更顺
function orderByProximity(spots) {
  if (spots.length <= 1) return spots.slice();
  const remaining = spots.slice();
  const ordered = [remaining.shift()];
  while (remaining.length) {
    const last = ordered[ordered.length - 1];
    let bestIdx = 0;
    let bestDist = Infinity;
    remaining.forEach((spot, i) => {
      const dist = Math.hypot(spot.x - last.x, spot.y - last.y);
      if (dist < bestDist) { bestDist = dist; bestIdx = i; }
    });
    ordered.push(remaining.splice(bestIdx, 1)[0]);
  }
  return ordered;
}

// ---------- 多目的地（行程链） ----------
// 一段旅程可以串起多座城市：每座城市分到若干天，
// 规划时既要满足"每座城都排得进去"，也要让所有人对整趟行程满意。

// 跨城交通按"城市群"分档估算，而不是一律 3 小时：
// 广州到顺德坐城际不到 1 小时，一刀切扣 3 小时会白白吃掉半天。
const TRANSFER_SHORT = 1;        // 同城群：城际/地铁半小时级
const TRANSFER_SAME_REGION = 2.5; // 同区域：省内高铁 + 往返车站
const TRANSFER_CROSS_REGION = 3.5; // 跨区域：航班/长途高铁 + 往返机场车站

// 明确属于"同城群"的城市对（无向，键按字母序拼接）
const SHORT_LEG_PAIRS = new Set([
  ['guangzhou', 'shunde'], ['guangzhou', 'shenzhen'], ['guangzhou', 'foshan'],
  ['shanghai', 'suzhou'], ['suzhou', 'hangzhou'], ['shanghai', 'hangzhou'],
  ['nanjing', 'suzhou'], ['chengdu', 'chongqing'], ['xian', 'xianyang']
].map(pair => pair.slice().sort().join('|')));

// 两座城市之间要花多少小时在交通上（首城为 0）
function transferHoursBetween(fromKey, toKey) {
  if (!fromKey || !toKey || fromKey === toKey) return 0;
  if (SHORT_LEG_PAIRS.has([fromKey, toKey].sort().join('|'))) return TRANSFER_SHORT;
  const from = CITIES[fromKey], to = CITIES[toKey];
  if (!from || !to) return TRANSFER_SAME_REGION;
  return from.region === to.region ? TRANSFER_SAME_REGION : TRANSFER_CROSS_REGION;
}

// 整条行程链的交通总耗时
function totalTransferHours(stops) {
  const list = Array.isArray(stops) ? stops : [];
  return list.reduce((sum, stop, i) => (i === 0 ? 0 : sum + transferHoursBetween(list[i - 1].cityKey, stop.cityKey)), 0);
}

// 规整目的地链：过滤无效项，天数钳制在 1-7 天
// 一趟旅程最多连几座城。这个上限必须只有一处定义：
// 之前界面上限改到 8、这里却还硬编码 slice(0, 5)，第 6 座城一保存就被静默截掉，
// 界面还提示"已加入行程" —— 用户看到的就是"怎么加都加不进去"。
const MAX_STOPS = 8;

function normalizeStops(stops) {
  const list = (Array.isArray(stops) ? stops : [])
    .filter(s => s && CITIES[s.cityKey])
    .map(s => ({ cityKey: s.cityKey, days: Math.max(1, Math.min(7, Math.round(Number(s.days) || 1))) }));
  return list.length ? list.slice(0, MAX_STOPS) : [];
}

// 把景点按所属城市排好，城市之间不比较坐标（跨城直线距离没有意义）
function orderSpotsByCity(spots) {
  const groups = new Map();
  (spots || []).forEach(spot => {
    const key = spot.cityKey || '_';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(spot);
  });
  const out = [];
  groups.forEach(list => { out.push(...orderByProximity(list)); });
  return out;
}

// 把若干天分配到各城市：先按天数均分，再把余数补给靠前的城市
function splitDays(totalDays, count) {
  const n = Math.max(1, count);
  const total = Math.max(n, Math.round(Number(totalDays) || n));
  const base = Math.floor(total / n);
  const rest = total - base * n;
  return Array.from({ length: n }, (_, i) => base + (i < rest ? 1 : 0));
}

// 城市还没录入景点时的占位条目：只在本次规划里生效，不写进数据层。
// "先建城、后补景点"是正常用法（想加的是任意一座城市，未必查得到景点清单），
// 这里给它几条自由活动，保证行程、路线图和穿搭都能算出来，而不是直接报错。
function freePlaySpots(city, days) {
  const d = Math.max(1, Number(days) || 2);
  const base = [
    { name: '自由活动 · 老城街区', cat: 'culture', hours: 2.5 },
    { name: '自由活动 · 在地小馆', cat: 'food', hours: 2 },
    { name: '自由活动 · 街头随拍', cat: 'photo', hours: 1.5 },
    { name: '自由活动 · 近郊走走', cat: 'nature', hours: 3 }
  ];
  const take = Math.min(base.length, Math.max(2, Math.round(d) + 1));
  return base.slice(0, take).map((s, i) => ({
    id: `free-${city.key}-${i}`,
    name: s.name,
    cat: s.cat,
    hours: s.hours,
    x: 22 + i * 18,
    y: 34 + (i % 2) * 28,
    desc: `${city.name}还没有录入具体景点，先按自由活动安排；可以在「管理已建的目的地」里补上真实景点`,
    free: true
  }));
}

// 构建每座城市的"可用景点块"：天数决定时长上限与最少/最多景点数
function buildBlocks(stops, maxHoursPerDay) {
  return stops.map((stop, ci) => {
    const city = CITIES[stop.cityKey];
    const transfer = ci > 0 ? transferHoursBetween(stops[ci - 1].cityKey, stop.cityKey) : 0;
    const capHours = Math.max(3, stop.days * maxHoursPerDay - transfer);
    const rawSpots = city.spots.length ? city.spots : freePlaySpots(city, stop.days);
    const spots = rawSpots.map(s => ({
      ...s, cityKey: stop.cityKey, cityName: city.name, cityIndex: ci
    }));
    const n = spots.length;
    // 自定义城市的景点可能只有三四个，这时"下限"不能超过池子里能凑出的总时长
    const poolHours = spots.reduce((s, x) => s + (Number(x.hours) || 2), 0);
    const minCount = Math.min(n, Math.max(1, Math.min(3, Math.round(stop.days * 1.5))));
    const maxCount = Math.min(n, Math.max(minCount, Math.round(capHours / 1.6)));
    return {
      ci, cityKey: stop.cityKey, cityName: city.name, days: stop.days,
      transfer, capHours, spots, n, minCount, maxCount, poolHours
    };
  });
}

// 多数决的排序分：平均兴趣 + "有多少人也标了必去"的群众票
function majorityScore(spot, people) {
  const avg = people.reduce((s, p) => s + (p.interests[spot.cat] || 0), 0) / people.length;
  const votes = people.filter(p => Array.isArray(p.musts) && p.musts.includes(spot.id)).length;
  return avg + votes * 1.2;
}

function groupByDay(blocks, selectedByBlock) {
  const dayGroups = [];
  const dayMeta = [];
  blocks.forEach((block, bi) => {
    const startIdx = dayGroups.length;
    for (let d = 0; d < block.days; d++) {
      dayGroups.push([]);
      dayMeta.push({ cityKey: block.cityKey, cityName: block.cityName, cityIndex: block.ci, dayInCity: d + 1 });
    }
    const hoursArr = new Array(block.days).fill(0);
    (selectedByBlock[bi] || []).forEach(spot => {
      let target = 0;
      for (let d = 1; d < block.days; d++) if (hoursArr[d] < hoursArr[target]) target = d;
      dayGroups[startIdx + target].push(spot);
      hoursArr[target] += spot.hours;
    });
    // 每天内部再按就近顺序整理
    for (let d = 0; d < block.days; d++) {
      dayGroups[startIdx + d] = orderByProximity(dayGroups[startIdx + d]);
    }
  });
  return { dayGroups, dayMeta };
}

// 多城公平规划：遗传算法在"整趟行程"上搜索
function solveMultiCityPlan({ stops, people, maxHoursPerDay = 8 }) {
  const list = normalizeStops(stops);
  if (!list.length || !people.length) return null;
  const blocks = buildBlocks(list, maxHoursPerDay);
  const offsets = [];
  let totalN = 0;
  blocks.forEach(b => { offsets.push(totalN); totalN += b.n; });

  const totalBudget = list.reduce((s, stop) => s + stop.days * maxHoursPerDay, 0)
    - totalTransferHours(list);

  const rng = mulberry32(20261207 + list.length * 7 + people.length + totalN);
  const POP = 90, GEN = 55, ELITE = 5, MUT = 0.14;

  function blockSelection(genes, bi) {
    const b = blocks[bi];
    return b.spots.filter((_, i) => genes[offsets[bi] + i] === 1);
  }

  function randomGenes() {
    const genes = new Uint8Array(totalN);
    blocks.forEach((b, bi) => {
      const count = b.minCount + Math.floor(rng() * (b.maxCount - b.minCount + 1));
      const idx = [...Array(b.n).keys()].sort(() => rng() - 0.5).slice(0, count);
      idx.forEach(i => { genes[offsets[bi] + i] = 1; });
    });
    return genes;
  }

  // 用"多数决"的结果作为初始个体：公平方案至少不会比它差
  function greedyGenes() {
    const genes = new Uint8Array(totalN);
    blocks.forEach((b, bi) => {
      const ranked = [...Array(b.n).keys()].sort((x, y) => majorityScore(b.spots[y], people) - majorityScore(b.spots[x], people));
      let hours = 0, count = 0;
      for (const idx of ranked) {
        if (count >= b.maxCount) break;
        if (hours + b.spots[idx].hours > b.capHours) continue;
        genes[offsets[bi] + idx] = 1;
        hours += b.spots[idx].hours;
        count++;
      }
    });
    return genes;
  }

  function evaluateGenes(genes) {
    const all = [];
    for (let bi = 0; bi < blocks.length; bi++) {
      const b = blocks[bi];
      const sel = blockSelection(genes, bi);
      if (sel.length < b.minCount || sel.length > b.maxCount) return { fitness: -1000 };
      const hours = sel.reduce((s, x) => s + x.hours, 0);
      if (hours > b.capHours + 0.5) return { fitness: -1000 };
      // 每座城至少要玩够"每天 4.5 小时"，否则等于白跑一趟；
      // 但自定义城市可能一共只有三四个景点，下限不能高于池子里真实存在的总时长
      const minHours = Math.min(b.capHours, b.days * 4.5, b.poolHours);
      if (hours < minHours - 0.5) return { fitness: -1000 };
      all.push(...sel);
    }
    return evaluatePlan(all, people, null);
  }

  let population = Array.from({ length: POP }, randomGenes);
  population[0] = greedyGenes();
  let scored = population.map(genes => ({ genes, result: evaluateGenes(genes) }));
  const convergence = [];

  for (let gen = 0; gen < GEN; gen++) {
    scored.sort((a, b) => b.result.fitness - a.result.fitness);
    convergence.push({
      generation: gen + 1,
      best: Math.round(scored[0].result.fitness),
      avg: Math.round(scored.reduce((s, it) => s + Math.max(it.result.fitness, 0), 0) / POP)
    });

    const next = [];
    for (let i = 0; i < ELITE; i++) next.push(scored[i].genes.slice());
    while (next.length < POP) {
      const pick = () => {
        const tour = Array.from({ length: 3 }, () => scored[Math.floor(rng() * POP)]);
        tour.sort((a, b) => b.result.fitness - a.result.fitness);
        return tour[0].genes;
      };
      const a = pick(), b = pick();
      const child = new Uint8Array(totalN);
      for (let j = 0; j < totalN; j++) {
        child[j] = rng() < 0.5 ? a[j] : b[j];
        if (rng() < MUT) child[j] = child[j] ? 0 : 1;
      }
      next.push(child);
    }
    population = next;
    scored = population.map(genes => ({ genes, result: evaluateGenes(genes) }));
  }

  scored.sort((a, b) => b.result.fitness - a.result.fitness);

  // 收官：单点翻转的局部搜索，保证不会停在"再换一个点就更好"的状态
  let bestGenes = scored[0].genes.slice();
  let bestResult = scored[0].result;
  for (let round = 0; round < 30; round++) {
    let improved = false;
    for (let i = 0; i < totalN; i++) {
      const cand = bestGenes.slice();
      cand[i] = cand[i] ? 0 : 1;
      const res = evaluateGenes(cand);
      if (res.fitness > bestResult.fitness) {
        bestGenes = cand;
        bestResult = res;
        improved = true;
      }
    }
    if (!improved) break;
  }

  // 兜底：若所有个体都被硬约束判死（自定义城市景点太少、总时长凑不满下限等），
  // 早期版本会返回一个只有 fitness 的空壳对象，界面上就是"最低满意度 undefined"。
  // 这里退化为"每城按容量尽量塞"，保证结果永远带完整的评估数据。
  if (typeof bestResult.minSat !== 'number') {
    const genes = new Uint8Array(totalN);
    blocks.forEach(b => {
      const sorted = b.spots.slice().sort((x, y) => x.hours - y.hours);
      let hours = 0;
      sorted.forEach(s => {
        if (hours > 0 && hours + s.hours > b.capHours) return;
        genes[offsets[b.ci] + b.spots.indexOf(s)] = 1;
        hours += s.hours;
      });
    });
    bestGenes = genes;
    bestResult = evaluatePlan(
      blocks.flatMap(b => b.spots.filter((_, i) => genes[offsets[b.ci] + i] === 1)),
      people, null
    );
    bestResult.fallback = true;
  }

  const winner = { genes: bestGenes, result: bestResult };
  const selectedByBlock = blocks.map((_, bi) => orderByProximity(blockSelection(winner.genes, bi)));
  const { dayGroups, dayMeta } = groupByDay(blocks, selectedByBlock);

  const cityPlans = blocks.map((b, bi) => ({
    cityKey: b.cityKey,
    cityName: b.cityName,
    days: b.days,
    spots: selectedByBlock[bi],
    hours: Math.round(selectedByBlock[bi].reduce((s, x) => s + x.hours, 0) * 10) / 10,
    capHours: b.capHours,
    transfer: b.transfer
  }));

  return {
    selected: selectedByBlock.flat(),
    dayGroups,
    dayMeta,
    evaluation: winner.result,
    convergence,
    stops: list,
    cityPlans,
    multi: list.length > 1,
    transferHours: totalTransferHours(list),
    totalHours: Math.round(selectedByBlock.flat().reduce((s, x) => s + x.hours, 0) * 10) / 10,
    cityName: list.map(s => CITIES[s.cityKey].name).join(' · ')
  };
}

// 对照组：多城版本，仍按"平均兴趣"排序，不照顾少数人
function solveMultiCityMajority({ stops, people, maxHoursPerDay = 8 }) {
  const list = normalizeStops(stops);
  if (!list.length || !people.length) return null;
  const blocks = buildBlocks(list, maxHoursPerDay);

  const selectedByBlock = blocks.map(b => {
    const ranked = b.spots.slice().sort((x, y) => majorityScore(y, people) - majorityScore(x, people));
    const capCount = Math.min(b.maxCount, Math.max(b.minCount, Math.round(b.days * 2.2)));
    const chosen = [];
    let hours = 0;
    for (const spot of ranked) {
      if (chosen.length >= capCount) break;
      if (hours + spot.hours <= b.capHours) { chosen.push(spot); hours += spot.hours; }
    }
    if (!chosen.length && ranked.length) chosen.push(ranked[0]);
    return orderByProximity(chosen);
  });

  const all = selectedByBlock.flat();
  return {
    selected: all,
    evaluation: evaluatePlan(all, people, null),
    cityPlans: blocks.map((b, bi) => ({
      cityKey: b.cityKey,
      cityName: b.cityName,
      days: b.days,
      spots: selectedByBlock[bi],
      hours: Math.round(selectedByBlock[bi].reduce((s, x) => s + x.hours, 0) * 10) / 10
    }))
  };
}

// 遗传算法求解公平行程（单城入口，保留向后兼容）
function solveFairPlan({ cityKey, people, days, maxHoursPerDay, targetSpots }) {
  const city = CITIES[cityKey];
  const spots = city.spots;
  const n = spots.length;
  // 按"可用时长"反推应该排几个点，避免行程排得太空或太挤
  const hourBudget = days * maxHoursPerDay;
  const minSpots = Math.max(3, Math.min(n, Math.round((hourBudget * 0.6) / 2)));
  const maxSpots = Math.max(minSpots + 1, Math.min(n, Math.round(hourBudget / 1.7)));
  const rng = mulberry32(20261207 + days + people.length);

  function randomIndividual() {
    const genes = new Uint8Array(n);
    const count = minSpots + Math.floor(rng() * (maxSpots - minSpots + 1));
    const indices = [...Array(n).keys()].sort(() => rng() - 0.5).slice(0, count);
    indices.forEach(i => { genes[i] = 1; });
    return genes;
  }

  function decode(genes) {
    const selected = spots.filter((_, i) => genes[i] === 1);
    return orderByProximity(selected);
  }

  function evaluateGenes(genes) {
    const selected = decode(genes);
    if (selected.length < minSpots || selected.length > maxSpots) return { fitness: -1000 };
    const hoursPerDay = selected.reduce((s, spot) => s + spot.hours, 0) / days;
    if (hoursPerDay > maxHoursPerDay + 1) return { fitness: -1000 };
    return evaluatePlan(selected, people, city);
  }

  let population = Array.from({ length: POP_SIZE }, randomIndividual);
  let scored = population.map(genes => ({ genes, result: evaluateGenes(genes) }));
  const convergence = [];

  for (let gen = 0; gen < GENERATIONS; gen++) {
    scored.sort((a, b) => b.result.fitness - a.result.fitness);
    const best = scored[0].result.fitness;
    const avg = scored.reduce((s, item) => s + Math.max(item.result.fitness, 0), 0) / POP_SIZE;
    convergence.push({
      generation: gen + 1,
      best: Math.round(best),
      avg: Math.round(avg)
    });

    const next = [];
    for (let i = 0; i < ELITES; i++) next.push(scored[i].genes.slice());

    while (next.length < POP_SIZE) {
      const tournament = Array.from({ length: 3 }, () => scored[Math.floor(rng() * POP_SIZE)]);
      tournament.sort((a, b) => b.result.fitness - a.result.fitness);
      const a = tournament[0].genes;
      const b = tournament[1].genes;
      const child = new Uint8Array(n);
      for (let j = 0; j < n; j++) {
        child[j] = rng() < 0.5 ? a[j] : b[j];
        if (rng() < MUTATION_RATE) child[j] = child[j] ? 0 : 1;
      }
      next.push(child);
    }
    population = next;
    scored = population.map(genes => ({ genes, result: evaluateGenes(genes) }));
  }

  scored.sort((a, b) => b.result.fitness - a.result.fitness);
  const winner = scored[0];
  const selected = decode(winner.genes);

  // 按天分组：尽量均匀分配时间
  const dayGroups = Array.from({ length: days }, () => []);
  const dayHours = Array(days).fill(0);
  selected.forEach(spot => {
    let target = 0;
    for (let d = 1; d < days; d++) {
      if (dayHours[d] < dayHours[target]) target = d;
    }
    dayGroups[target].push(spot);
    dayHours[target] += spot.hours;
  });

  return {
    selected,
    dayGroups,
    evaluation: winner.result,
    convergence,
    cityName: city.name,
    targetSpots: targetSpots || []
  };
}

// 对照组：简单加权平均（多数决）方案，用于突出公平算法的差异
function solveMajorityPlan({ cityKey, people, days, maxHoursPerDay }) {
  const city = CITIES[cityKey];
  const avgInterests = {};
  city.spots.forEach(spot => {
    avgInterests[spot.id] = people.reduce((s, p) => s + (p.interests[spot.cat] || 0), 0) / people.length;
  });
  const ranked = city.spots.slice().sort((a, b) => avgInterests[b.id] - avgInterests[a.id]);
  const count = Math.min(ranked.length, Math.max(days * 2, Math.min(days * 4, 8)));
  const selected = orderByProximity(ranked.slice(0, count));
  return {
    selected,
    evaluation: evaluatePlan(selected, people, city)
  };
}

/* ===== recommend.js ===== */
// 智能推荐：穿搭（气候 + 场景 + 风格 + 配色）与美食（口味倾向 + 类型 + 忌口）


// 季节所需的温暖度基准
const SEASON_WARMTH = {
  spring: 2,
  summer: 0.5,
  autumn: 2.5,
  winter: 4.5
};

// 场景对风格标签的偏好
const SCENE_STYLE = {
  '湖畔漫步': ['文艺', '简约', '温柔'],
  '山林徒步': ['运动', '机能', '休闲'],
  '古街寻味': ['复古', '文艺', '休闲'],
  '文艺打卡': ['文艺', '街头', '温柔'],
  '熊猫萌趣': ['休闲', '运动', '简约'],
  '川西闲逛': ['休闲', '复古', '文艺'],
  '麻辣寻味': ['街头', '休闲'],
  '茶馆摆龙门阵': ['复古', '文艺', '简约'],
  '海岛骑行': ['运动', '海边', '休闲'],
  '文艺街巷': ['文艺', '海边', '简约'],
  '海滨日落': ['海边', '温柔', '文艺'],
  '闽南寻味': ['休闲', '街头', '简约'],
  // 扩展目的地场景
  '皇城中轴': ['复古', '简约', '文艺'],
  '胡同漫游': ['复古', '休闲', '文艺'],
  '艺术打卡': ['文艺', '街头', '简约'],
  '奥运夜景': ['运动', '休闲', '街头'],
  '古都寻迹': ['复古', '新中式', '简约'],
  '城墙骑行': ['运动', '休闲', '复古'],
  '夜市寻味': ['街头', '休闲', '简约'],
  '博物馆深度游': ['文艺', '简约', '通勤'],
  '民国建筑': ['复古', '文艺', '通勤'],
  '秦淮夜游': ['温柔', '文艺', '复古'],
  '博物院巡礼': ['文艺', '简约', '通勤'],
  '梧桐漫步': ['文艺', '温柔', '日系'],
  '园林寻幽': ['文艺', '新中式', '温柔'],
  '水巷慢行': ['文艺', '简约', '温柔'],
  '评曲听茶': ['新中式', '文艺', '简约'],
  '外滩夜色': ['文艺', '复古', '飒爽'],
  '梧桐漫游': ['文艺', '简约', '日系'],
  '博物馆日': ['文艺', '简约', '通勤'],
  '都市购物': ['街头', '简约', '美式'],
  '山城步道': ['运动', '休闲', '街头'],
  '夜景观景': ['街头', '飒爽', '文艺'],
  '轻轨穿楼': ['街头', '文艺', '休闲'],
  '早茶慢食': ['休闲', '简约', '通勤'],
  '骑楼漫步': ['复古', '文艺', '休闲'],
  '珠江夜游': ['温柔', '文艺', '飒爽'],
  '广府文化': ['复古', '文艺', '新中式'],
  '漓江泛舟': ['海边', '文艺', '温柔'],
  '梯田徒步': ['运动', '机能', '复古'],
  '古镇夜色': ['复古', '文艺', '街头'],
  '山水骑行': ['运动', '机能', '海边'],
  '海岛度假': ['海边', '度假', '温柔'],
  '免税购物': ['简约', '街头', '度假'],
  '雨林探秘': ['运动', '机能', '度假'],
  '山水徒步': ['运动', '机能', '文艺'],
  '文博打卡': ['文艺', '复古', '通勤'],
  '湘江夜景': ['街头', '飒爽', '温柔'],
  '古城闲逛': ['复古', '文艺', '休闲'],
  '雪山探秘': ['运动', '机能', '休闲'],
  '纳西寻味': ['街头', '复古', '休闲'],
  '古镇摄影': ['文艺', '复古', '温柔'],
  '海岸漫步': ['海边', '休闲', '温柔'],
  '老城建筑': ['复古', '文艺', '简约'],
  '啤酒寻味': ['街头', '休闲', '美式'],
  '山海徒步': ['运动', '机能', '海边']
};

// 城市气候修正：北方偏冷、华南与热带偏暖，用于微调穿搭的厚度需求
const CITY_WARMTH_ADJ = {
  hangzhou: 0, chengdu: 0.2, xiamen: -0.3,
  beijing: 0.5, xian: 0.3, nanjing: 0, suzhou: 0, shanghai: 0,
  chongqing: 0.2, guangzhou: -0.3, guilin: -0.1, sanya: -0.5,
  changsha: 0, lijiang: 0.3, qingdao: -0.1
};

// 场景名 → 场景类型（可与单品 scene 属性对应）
// 注意按优先级从上往下匹配，先命中"去哪"再命中"做什么"
const SCENE_RULES = [
  { type: 'hike', re: /徒步|爬山|登山|骑行|步道|探秘|探险|梯田|山城/ },
  { type: 'night', re: /夜|灯|星光|日落/ },
  { type: 'beach', re: /海|岛|沙滩|滩涂|海湾|度假/ },
  { type: 'indoor', re: /博物馆|博物院|文博|茶馆|寺|故居|纪念馆|艺术馆|礼堂/ },
  { type: 'photo', re: /拍照|摄影|打卡|建筑|古街|古城|古镇|古巷|城门|园林/ }
];

function sceneTypes(sceneName) {
  const hit = SCENE_RULES.filter(r => r.re.test(sceneName)).map(r => r.type);
  return hit.length ? hit : ['city'];
}

// 中性色与任何颜色都能搭，用于配色协调度计算
const NEUTRAL_COLORS = ['白', '米白', '米', '浅灰', '灰', '深灰', '黑', '卡其', '驼', '奶白', '藏青', '月白', '焦糖', '竹青', '碎花', '印花', '格纹'];

function colorHarmony(a, b) {
  if (!a || !b) return 6;
  if (NEUTRAL_COLORS.includes(a) || NEUTRAL_COLORS.includes(b)) return 9;
  if (a === b) return 8;
  return 5;
}

// 单品综合得分
// 上装/下装主要由风格决定（审美需求），外套/鞋履/配饰更多照顾气候与场景（功能需求）
const SLOT_WEIGHTS = {
  top: { warmth: 0.28, style: 0.58, scene: 0.14 },
  bottom: { warmth: 0.28, style: 0.58, scene: 0.14 },
  outer: { warmth: 0.30, style: 0.32, scene: 0.38 },
  shoes: { warmth: 0.30, style: 0.32, scene: 0.38 },
  accessory: { warmth: 0.25, style: 0.37, scene: 0.38 }
};

function scoreItem(item, ctx) {
  const { needWarmth, styleWeights, needScenes, pairColor, chosenStyles } = ctx;
  const slot = item.slot || ctx.slot;

  const warmthFit = Math.max(0, 10 - Math.abs(item.warmth - needWarmth) * 3.2);

  // 气候是硬约束：穿得太薄会冷、太厚会闷，先保证不难受再谈风格
  let climatePenalty = 0;
  if (item.warmth < needWarmth - 1.5) {
    climatePenalty = (needWarmth - 1.5 - item.warmth) * 6;
  } else if (item.warmth > needWarmth + 2) {
    climatePenalty = (item.warmth - needWarmth - 2) * 5;
  }

  const styles = item.style || item.styles || [];
  // 多标签叠加：同时命中主风格与场景风格的单品更贴合
  let styleHit = 0;
  styles.forEach(s => { styleHit += (styleWeights[s] || 0); });
  const styleFit = Math.min(10, styleHit * 7);

  const scenes = item.scene || [];
  const sceneHit = needScenes.filter(s => scenes.includes(s)).length;
  // 场景只分"能穿 / 合适 / 很合适"三档，避免场景一项压过风格
  const sceneFit = !scenes.length ? 6 : [5, 7.5, 9][Math.min(sceneHit, 2)];

  const w = SLOT_WEIGHTS[slot] || SLOT_WEIGHTS.top;
  let score = warmthFit * w.warmth + styleFit * w.style + sceneFit * w.scene - climatePenalty;

  // 与已选单品风格呼应：整套看起来像一个风格，而不是各买各的
  if (chosenStyles && chosenStyles.length) {
    const overlap = styles.filter(s => chosenStyles.includes(s)).length;
    score += Math.min(6, overlap * 3);
  }

  // 外套、鞋履、配饰额外看与上下装的颜色协调
  if (pairColor && ['outer', 'shoes', 'accessory'].includes(slot)) {
    score = score * 0.85 + colorHarmony(item.color, pairColor) * 1.5;
  }
  return score;
}

// 把用户勾选的风格转成权重：主风格 1.0，次风格依次递减
function buildStyleWeights(styles) {
  const list = styles.filter(Boolean);
  const weights = {};
  if (!list.length) return {};
  list.forEach((s, i) => {
    weights[s] = i === 0 ? 1 : Math.max(0.6, 0.85 - i * 0.12);
  });
  return weights;
}

// 生成穿搭推荐；若用户上传了衣橱单品则优先使用自有衣物
function recommendOutfit({ cityKey, season, scenes, styles, wardrobe }) {
  const city = CITIES[cityKey];
  const needWarmth = SEASON_WARMTH[season] + (CITY_WARMTH_ADJ[cityKey] || 0);

  const chosenStyles = (styles || []).filter(Boolean);
  const styleWeights = buildStyleWeights(chosenStyles);

  // 场景风格票：前两个场景各贡献一份权重，用户选择再叠加
  const targetStyles = [...new Set([
    ...(SCENE_STYLE[scenes[0]] || ['休闲']),
    ...(SCENE_STYLE[scenes[1]] || []),
    ...chosenStyles
  ])];
  // 场景风格只作为补充票，权重低于用户主动选择的风格
  targetStyles.forEach(s => {
    if (!styleWeights[s]) styleWeights[s] = 0.45;
  });

  const needScenes = [...new Set([...sceneTypes(scenes[0] || ''), ...sceneTypes(scenes[1] || '')])];

  const slots = ['top', 'bottom', 'outer', 'shoes', 'accessory'];
  const slotLabel = { top: '上装', bottom: '下装', outer: '外套', shoes: '鞋履', accessory: '配饰' };
  const picked = {};
  const result = [];
  const pickedStyles = [];

  // 先定上装与下装，再依它们的配色与风格挑外套鞋履配饰
  const order = ['top', 'bottom', 'outer', 'shoes', 'accessory'];

  order.forEach(slot => {
    const pool = (wardrobe || []).filter(item => item.slot === slot);
    const ctx = { needWarmth, styleWeights, needScenes, pairColor: null, chosenStyles: pickedStyles.slice() };
    if (pairColorNeeded(slot)) {
      ctx.pairColor = picked.bottom ? picked.bottom.color : (picked.top ? picked.top.color : null);
    }

    let best;
    let source;

    if (pool.length) {
      const ranked = pool
        .map(item => ({
          item,
          score: scoreItem({
            warmth: Number(item.warmth) || needWarmth,
            styles: item.styles && item.styles.length ? item.styles : targetStyles.slice(0, 2),
            scene: item.scene || needScenes,
            color: item.color,
            slot
          }, ctx)
        }))
        .sort((a, b) => b.score - a.score);
      best = {
        name: ranked[0].item.name,
        color: ranked[0].item.color,
        warmth: ranked[0].item.warmth,
        style: ranked[0].item.styles || [],
        scene: ranked[0].item.scene || [],
        image: ranked[0].item.image
      };
      source = '我的衣橱';
    } else {
      const ranked = OUTFIT_ITEMS[slot]
        .map(item => ({ item, score: scoreItem({ ...item, slot }, ctx) }))
        .sort((a, b) => b.score - a.score);
      best = { ...ranked[0].item, image: null };
      source = '建议添置';
    }

    picked[slot] = best;
    (best.style || []).forEach(s => { if (!pickedStyles.includes(s)) pickedStyles.push(s); });
    result.push({
      slot,
      slotLabel: slotLabel[slot],
      name: best.name,
      color: best.color,
      source,
      image: best.image || null,
      styles: best.style || []
    });
  });

  // 搭配说明：把打分依据翻译成人话
  const notes = buildOutfitNotes({ needWarmth, season, styleWeights, needScenes, picked, cityKey });
  const sceneText = needScenes.map(s => SCENE_LABEL[s] || s).join(' / ');

  return {
    items: result,
    climate: city.climate[season],
    targetStyles,
    needWarmth,
    sceneTypes: needScenes,
    sceneText,
    notes
  };
}

function pairColorNeeded(slot) {
  return ['outer', 'shoes', 'accessory'].includes(slot);
}

function buildOutfitNotes({ needWarmth, season, styleWeights, needScenes, picked, cityKey }) {
  const notes = [];

  const mainStyle = Object.entries(styleWeights).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (mainStyle) {
    notes.push(`整体按「${mainStyle}」为主调搭配，其余单品向这个风格靠拢。`);
  }

  if (needWarmth >= 4) {
    notes.push('目标气温偏低，已按"洋葱式"三层配置：内搭保暖 + 外套挡风，室内脱外套也不尬。');
  } else if (needWarmth <= 1) {
    notes.push('气温偏高，选了透气轻薄的面料，重点在防晒与通风，别穿深色吸热。');
  } else {
    notes.push('温度适中，单层加一件薄外套即可，早晚温差靠外套调节。');
  }

  if (needScenes.includes('hike')) {
    const shoesOk = (picked.shoes?.scene || []).includes('hike');
    if (shoesOk) {
      notes.push('行程含徒步或长时间步行，鞋履优先缓震与防滑，避免新鞋磨脚。');
    } else {
      notes.push(`你选的风格更偏向「${picked.shoes?.name || '平底鞋'}」，但行程有徒步段——建议另备一双运动鞋，到山路再换。`);
    }
  }
  if (needScenes.includes('photo')) {
    notes.push('有拍照场景，配色控制在三个主色以内，画面更干净；亮色配饰可以点睛。');
  }
  if (needScenes.includes('beach')) {
    notes.push('海边风大湿度高，浅色速干材质比棉质更合适，记得带防晒与遮阳。');
  }
  if (needScenes.includes('indoor')) {
    notes.push('会进博物馆、寺庙等室内场馆，外套最好可脱下并方便携带。');
  }

  if (picked.outer && picked.bottom && picked.bottom.color) {
    const h = colorHarmony(picked.outer.color, picked.bottom.color);
    if (h >= 9) {
      notes.push(`外套「${picked.outer.name}」与下装「${picked.bottom.name}」同属中性色系，容错率高、不容易出错。`);
    }
  }

  return notes;
}

// ---------------- 美食推荐 ----------------

// 口味倾向 → 数据标签映射
const TASTE_GROUPS = [
  {
    id: 'flavor',
    label: '口味倾向',
    hint: '可多选，选得越多推荐越分散',
    options: [
      { tag: '麻辣重口', targets: ['麻辣', '甜辣', '酸辣'], desc: '无辣不欢' },
      { tag: '咸鲜家常', targets: ['咸鲜', '鲜', '鲜香'], desc: '鲜味打底' },
      { tag: '清淡爽口', targets: ['清淡', '清爽', '凉菜'], desc: '少油少盐' },
      { tag: '酸甜开胃', targets: ['酸甜', '甜'], desc: '解腻开胃' },
      { tag: '浓油酱香', targets: ['浓油赤酱'], desc: '重酱下饭' },
      { tag: '甜口甜品', targets: ['甜', '甜品'], desc: '收尾来一口' }
    ]
  },
  {
    id: 'kind',
    label: '想吃类型',
    hint: '决定推荐里主食、小吃、硬菜的搭配比例',
    options: [
      { tag: '小吃', targets: ['小吃'], desc: '边走边吃' },
      { tag: '主食', targets: ['主食', '面食', '早点'], desc: '吃得饱' },
      { tag: '硬菜', targets: ['荤'], desc: '正经一顿' },
      { tag: '凉菜', targets: ['凉菜'], desc: '开胃小碟' },
      { tag: '甜品饮品', targets: ['甜品', '饮品'], desc: '甜口收尾' }
    ]
  }
];

// 忌口：命中即排除
const DIET_AVOID = [
  { tag: '不吃辣', excludes: ['麻辣', '甜辣', '酸辣'] },
  { tag: '不吃甜', excludes: ['甜', '甜品', '酸甜'] },
  { tag: '不吃荤', excludes: ['荤'] },
  { tag: '不吃生冷', excludes: ['凉菜'] }
];

// 把用户勾选的口味倾向展开成具体标签集合
function expandTastes(tasteTags) {
  const expanded = new Set();
  TASTE_GROUPS.forEach(group => {
    group.options.forEach(opt => {
      if (tasteTags.includes(opt.tag)) opt.targets.forEach(t => expanded.add(t));
    });
  });
  // 兼容直接传入原始标签的情况
  tasteTags.forEach(t => expanded.add(t));
  return expanded;
}

function expandAvoids(avoidTags) {
  const set = new Set();
  (avoidTags || []).forEach(tag => {
    const hit = DIET_AVOID.find(a => a.tag === tag);
    if (hit) hit.excludes.forEach(t => set.add(t));
  });
  return set;
}

// 美食推荐：口味匹配 + 类型多样性 + 忌口过滤
function recommendFood({ cityKey, tasteTags, avoidTags, scenes }) {
  const city = CITIES[cityKey];
  const wanted = expandTastes(tasteTags || []);
  const avoided = expandAvoids(avoidTags);

  const scored = city.foods
    .filter(food => !food.tags.some(t => avoided.has(t)))
    .map(food => {
      const hitTags = food.tags.filter(t => wanted.has(t));
      const tasteScore = wanted.size ? (hitTags.length / Math.min(food.tags.length, 3)) * 60 : 30;
      // 地方特色：本地主食小吃类给一点基础分
      const localBonus = food.tags.some(t => ['小吃', '主食', '荤'].includes(t)) ? 8 : 0;
      // 市井寻味场景加成
      const sceneBonus = (scenes || []).some(s => s.includes('寻味')) ? 6 : 0;
      return { ...food, score: Math.round(tasteScore + localBonus + sceneBonus), hitTags };
    })
    .sort((a, b) => b.score - a.score);

  // 多样性修正：同类标签最多占两道，避免四条全是主食
  const picked = [];
  const kindCount = {};
  for (const food of scored) {
    const primary = food.tags.find(t => ['主食', '小吃', '荤', '凉菜', '甜品', '面食', '早点', '汤羹', '饮品'].includes(t)) || food.tags[0];
    if ((kindCount[primary] || 0) >= 2 && picked.length < 4) continue;
    kindCount[primary] = (kindCount[primary] || 0) + 1;
    picked.push({ ...food, kind: primary });
    if (picked.length === 4) break;
  }
  // 同类太多导致不足 4 条时，按分数补齐
  if (picked.length < 4) {
    const taken = new Set(picked.map(p => p.name));
    scored.forEach(food => {
      if (picked.length < 4 && !taken.has(food.name)) picked.push({ ...food, kind: food.tags[0] });
    });
  }
  if (!picked.length) picked.push(...scored.slice(0, 4));

  return {
    items: picked.map(item => ({
      ...item,
      reason: buildFoodReason(item, wanted)
    })),
    cityName: city.name,
    tasteTags,
    avoided: [...avoided],
    // 忌口太多导致可选菜很少时，前端给个提示
    sparse: scored.length < 4,
    available: scored.length
  };
}

function buildFoodReason(food, wanted) {
  const hits = food.tags.filter(t => wanted.has(t));
  if (hits.length) return `命中你选的「${hits.join('、')}」`;
  if (food.tags.includes('小吃')) return '当地市井小吃，最有烟火气';
  if (food.tags.includes('荤')) return '本地招牌硬菜，值得正经点一次';
  if (food.tags.includes('主食')) return '本地人的日常主食，管饱';
  return '地方特色，来都来了尝尝';
}

// 计算景点在各人偏好下的"兼顾度"，用于手账中的说明
function explainSpotForPeople(spot, people) {
  return people.map(person => ({
    name: person.name,
    score: Math.min(100, (person.interests[spot.cat] || 0) * 7 + (person.musts.includes(spot.id) ? 25 : 0)),
    label: CATEGORY_LABEL[spot.cat]
  }));
}

/* ===== ontrip.js ===== */
// 旅途中：打卡记录、时间轴推算、剩余时间动态重排


// 打卡时的心情选项
const MOODS = ['一般', '不错', '惊喜'];

// 每天从几点开始玩、景点之间留多少交通时间
const DEFAULT_START_HOUR = 9;
const TRANSFER_HOURS = 0.5;

// 小时数 → "09:30"
function toClock(hour) {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${String(h % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// 生成某一天的行程时间轴：几点到、几点走
function buildTimeline(spots, { startHour = DEFAULT_START_HOUR } = {}) {
  let cursor = startHour;
  return spots.map((spot, i) => {
    if (i > 0) cursor += TRANSFER_HOURS;
    const arrive = cursor;
    const leave = cursor + spot.hours;
    cursor = leave;
    return {
      spot,
      arrive,
      leave,
      arriveText: toClock(arrive),
      leaveText: toClock(leave)
    };
  });
}

// 汇总整个行程的进行状态
function calcStats({ plan, dayGroups, records, days, hoursPerDay }) {
  const total = plan ? plan.selected.length : 0;
  const doneIds = Object.keys(records || {}).filter(id => (records[id] || {}).done !== false);
  const done = plan ? plan.selected.filter(s => doneIds.includes(s.id)).length : 0;

  const playedHours = plan
    ? plan.selected.filter(s => doneIds.includes(s.id)).reduce((sum, s) => sum + s.hours, 0)
    : 0;
  const plannedHours = plan ? plan.selected.reduce((sum, s) => sum + s.hours, 0) : 0;

  let cost = 0;
  Object.values(records || {}).forEach(r => {
    const n = Number(r && r.cost);
    if (Number.isFinite(n)) cost += n;
  });

  const budgetHours = (days || 1) * (hoursPerDay || 8);

  return {
    total,
    done,
    pct: total ? Math.round(done / total * 100) : 0,
    playedHours: Math.round(playedHours * 10) / 10,
    plannedHours: Math.round(plannedHours * 10) / 10,
    cost: Math.round(cost * 10) / 10,
    remainingHours: Math.max(0, Math.round((budgetHours - playedHours) * 10) / 10),
    budgetHours
  };
}

// 剩余行程重排：在给定时间内，挑出"最不满意的人也还能接受"的一组未打卡景点
// 规模小时穷举求精确解，规模大时退化为贪心
function replanRemaining({ remainingSpots, remainingHours, people, maxSpots = 6 }) {
  const list = (remainingSpots || []).filter(Boolean);
  if (!list.length) {
    return { selected: [], evaluation: null, dropped: [], exhausted: true, method: 'none' };
  }

  const limit = Math.max(0.5, Number(remainingHours) || 0);

  const fitnessOf = subset => {
    const hours = subset.reduce((s, x) => s + x.hours, 0);
    if (hours > limit + 1e-6) return null;
    const ev = evaluatePlan(subset, people, null);
    // 时间利用率：排得太空浪费假期，排得太满没留缓冲，分段计分
    const utilization = limit > 0 ? hours / limit : 1;
    const utilBonus = utilization >= 0.75 ? 6 : utilization >= 0.55 ? 2 : -8;
    return { ev, hours, utilization, score: ev.fitness + utilBonus };
  };

  let best = null;
  let method = 'enumeration';

  if (list.length <= 14) {
    const n = list.length;
    const totalCombos = (1 << n) - 1;
    for (let mask = 1; mask <= totalCombos; mask++) {
      const subset = [];
      for (let i = 0; i < n; i++) if (mask & (1 << i)) subset.push(list[i]);
      if (subset.length > maxSpots) continue;
      const scored = fitnessOf(subset);
      if (!scored) continue;
      if (!best || scored.score > best.score) {
        best = { ...scored, subset };
      }
    }
  } else {
    method = 'greedy';
    // 贪心：按"平均兴趣 + 必去加成"从高到低尝试塞入，塞不下就跳过
    const ranked = list.slice().sort((a, b) => {
      const avg = spot => people.reduce((s, p) => s + (p.interests[spot.cat] || 0) + (p.musts.includes(spot.id) ? 3 : 0), 0) / people.length;
      return avg(b) - avg(a);
    });
    const chosen = [];
    let hours = 0;
    for (const spot of ranked) {
      if (chosen.length >= maxSpots) break;
      if (hours + spot.hours <= limit) {
        chosen.push(spot);
        hours += spot.hours;
      }
    }
    if (chosen.length) {
      const ev = evaluatePlan(chosen, people, null);
      best = { ev, hours, score: ev.fitness, subset: chosen };
    }
  }

  if (!best) {
    return { selected: [], evaluation: null, dropped: list.slice(), exhausted: false, method };
  }

  const selected = orderByProximity(best.subset);
  const selectedIds = new Set(selected.map(s => s.id));
  const dropped = list.filter(s => !selectedIds.has(s.id));

  return {
    selected,
    evaluation: best.ev,
    hours: Math.round(best.hours * 10) / 10,
    dropped,
    exhausted: false,
    method
  };
}

// 把记录对象规范化：兼容早期只存 id 数组的版本
function normalizeRecords(trip) {
  const records = {};
  if (trip && trip.checkinRecords && typeof trip.checkinRecords === 'object') {
    Object.entries(trip.checkinRecords).forEach(([id, rec]) => {
      records[id] = { done: true, cost: '', mood: '', note: '', at: '', ...rec, done: true };
    });
    return records;
  }
  // 旧版：trip.checkins 是 id 数组
  (trip && Array.isArray(trip.checkins) ? trip.checkins : []).forEach(id => {
    records[id] = { done: true, cost: '', mood: '', note: '', at: '' };
  });
  return records;
}

/* ===== store.js ===== */
// 本地存储：旅行档案、记忆照片、衣橱单品、自定义目的地
//
// 为什么要有三层：
//   1. IndexedDB —— 首选，容量大，能存照片。
//   2. localStorage —— 某些环境（直接双击 index.html 打开file://、预览内嵌窗口）
//      会以 "access to the Indexed Database API is denied in this context" 直接拒绝
//      IndexedDB。这时自动降级到 localStorage，功能不变，数据照样留在本机。
//   3. 内存 —— 连 localStorage 都被禁（无痕模式 / 严格沙箱）时，至少让"保存"能成功，
//      只在本次会话有效，页面上会提示用户换一个正常窗口打开。
//
// 对外仍然只暴露 trips / memories / wardrobe / customCities 四组方法，调用方无需改动。

const DB_NAME = 'xingji-travel-db';
const DB_VERSION = 2;
const LS_PREFIX = 'xingji-store:';

const STORES = ['trips', 'memories', 'wardrobe', 'cities'];
const KEY_FIELD = { trips: 'id', memories: 'id', wardrobe: 'id', cities: 'key' };

let idbPromise = null;
let mode = null;                  // 'indexeddb' | 'local' | 'memory'
const memory = {};
STORES.forEach(name => { memory[name] = new Map(); });

// ---------- 一、IndexedDB ----------
function openDB() {
  if (idbPromise) return idbPromise;
  idbPromise = new Promise((resolve, reject) => {
    let request;
    try {
      if (typeof indexedDB === 'undefined' || !indexedDB) {
        throw new Error('这个环境没有 IndexedDB');
      }
      // 被沙箱/文件协议禁用的场景，open() 是"同步"抛错的，必须 try 住
      request = indexedDB.open(DB_NAME, DB_VERSION);
    } catch (err) {
      reject(err);
      return;
    }
    request.onupgradeneeded = event => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('trips')) {
        db.createObjectStore('trips', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('memories')) {
        const store = db.createObjectStore('memories', { keyPath: 'id' });
        store.createIndex('tripId', 'tripId', { unique: false });
        store.createIndex('date', 'date', { unique: false });
      }
      if (!db.objectStoreNames.contains('wardrobe')) {
        db.createObjectStore('wardrobe', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('cities')) {
        db.createObjectStore('cities', { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB 打开失败'));
    request.onblocked = () => reject(new Error('IndexedDB 被其他标签页占用'));
  });
  // 失败不要缓存，下次调用还能重试
  idbPromise.catch(() => { idbPromise = null; });
  return idbPromise;
}

function withTimeout(promise, ms, label) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(label || '操作超时')), ms);
    promise.then(
      value => { clearTimeout(timer); resolve(value); },
      err => { clearTimeout(timer); reject(err); }
    );
  });
}

function idbTx(storeName, txMode, handler) {
  return openDB().then(db => new Promise((resolve, reject) => {
    let transaction;
    try {
      transaction = db.transaction(storeName, txMode);
    } catch (err) {
      reject(err);
      return;
    }
    const store = transaction.objectStore(storeName);
    let request;
    try {
      request = handler(store);
    } catch (err) {
      reject(err);
      return;
    }
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('读写失败'));
  }));
}

// ---------- 二、localStorage ----------
function probeLocalStorage() {
  try {
    const key = `${LS_PREFIX}__probe__`;
    localStorage.setItem(key, '1');
    localStorage.removeItem(key);
    return true;
  } catch (err) {
    return false;
  }
}

function localKey(storeName, id) {
  return `${LS_PREFIX}${storeName}:${id}`;
}

function localAll(storeName) {
  const out = [];
  const prefix = `${LS_PREFIX}${storeName}:`;
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || key.indexOf(prefix) !== 0) continue;
      try {
        const value = JSON.parse(localStorage.getItem(key));
        if (value && typeof value === 'object') out.push(value);
      } catch (err) {
        console.warn('[存储] 跳过一条读不懂的本地记录', key);
      }
    }
  } catch (err) {
    console.warn('[存储] 读取 localStorage 失败', err);
  }
  return out;
}

// ---------- 三、选一层可用的后端 ----------
function resolveMode() {
  if (mode) return Promise.resolve(mode);
  return withTimeout(openDB(), 2000, 'IndexedDB 打开超时')
    .then(() => { mode = 'indexeddb'; })
    .catch(err => {
      console.warn('[存储] IndexedDB 不可用，改用 localStorage：', (err && err.message) || err);
      mode = probeLocalStorage() ? 'local' : 'memory';
      if (mode === 'memory') {
        console.warn('[存储] localStorage 也被禁用，本次数据只存在内存里');
      }
    })
    .then(() => mode);
}

// 之前用 localStorage 存过、后来换回正常环境时，把数据补进 IndexedDB（只在 IDB 该表为空时做，避免"删了又复活"）
async function migrateLocalToIdb() {
  if (!probeLocalStorage()) return;
  for (const name of STORES) {
    const items = localAll(name);
    if (!items.length) continue;
    let existing = [];
    try {
      existing = await idbTx(name, 'readonly', s => s.getAll());
    } catch (err) {
      continue;
    }
    if (existing && existing.length) continue;
    for (const item of items) {
      const key = item[KEY_FIELD[name]];
      if (!key) continue;
      try {
        await idbTx(name, 'readwrite', s => s.put(item));
      } catch (err) {
        console.warn('[存储] 迁移到 IndexedDB 失败', name, err);
      }
    }
  }
}

// ---------- 四、统一的读写门面 ----------
async function getAll(storeName) {
  const m = await resolveMode();
  if (m === 'indexeddb') return idbTx(storeName, 'readonly', s => s.getAll());
  if (m === 'local') return localAll(storeName);
  return Array.from(memory[storeName].values());
}

async function getOne(storeName, id) {
  const m = await resolveMode();
  if (m === 'indexeddb') return idbTx(storeName, 'readonly', s => s.get(id));
  if (m === 'local') {
    const raw = localStorage.getItem(localKey(storeName, id));
    return raw ? JSON.parse(raw) : undefined;
  }
  return memory[storeName].get(id);
}

async function putOne(storeName, value) {
  const m = await resolveMode();
  const key = value && value[KEY_FIELD[storeName]];
  if (!key) throw new Error(`保存失败：缺少 ${KEY_FIELD[storeName]} 字段`);
  if (m === 'indexeddb') return idbTx(storeName, 'readwrite', s => s.put(value));
  if (m === 'local') {
    try {
      localStorage.setItem(localKey(storeName, key), JSON.stringify(value));
      return key;
    } catch (err) {
      // 常见于照片太大撑爆 5MB 配额：这一条先放内存，保证当前页面能继续用
      memory[storeName].set(key, value);
      console.warn('[存储] localStorage 写入失败，本条改存内存', err);
      throw new Error('本地存储空间不足（照片可能太大），这条记录只在本次会话里有效');
    }
  }
  memory[storeName].set(key, value);
  return key;
}

async function removeOne(storeName, id) {
  const m = await resolveMode();
  if (m === 'indexeddb') return idbTx(storeName, 'readwrite', s => s.delete(id));
  if (m === 'local') {
    try { localStorage.removeItem(localKey(storeName, id)); } catch (err) { /* 忽略 */ }
    return undefined;
  }
  memory[storeName].delete(id);
  return undefined;
}

// ---------- 五、对外 API ----------
const trips = {
  all: () => getAll('trips'),
  get: id => getOne('trips', id),
  save: trip => putOne('trips', trip),
  remove: id => removeOne('trips', id)
};

const memories = {
  all: () => getAll('memories'),
  byTrip: async tripId => (await getAll('memories')).filter(m => m && m.tripId === tripId),
  save: memoryItem => putOne('memories', memoryItem),
  remove: id => removeOne('memories', id)
};

const wardrobe = {
  all: () => getAll('wardrobe'),
  save: item => putOne('wardrobe', item),
  remove: id => removeOne('wardrobe', id)
};

// 用户自定义目的地（与内置城市一起出现在下拉菜单）
const customCities = {
  all: () => getAll('cities'),
  get: key => getOne('cities', key),
  save: city => putOne('cities', city),
  remove: key => removeOne('cities', key)
};

// 存储状态，供页面提示用：indexeddb / local / memory
async function storageMode() {
  const m = await resolveMode();
  if (m === 'indexeddb') await migrateLocalToIdb();
  return m;
}

function uid(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/* ===== app.js ===== */
// 主应用：串联四个阶段、状态管理、渲染与交互







const $ = id => document.getElementById(id);

// 打卡花费/备注采用防抖保存，避免每敲一个字就写一次库
let ontripSaveTimer = null;

const state = {
  trips: [],
  currentTrip: null,
  // 行程链：一趟旅程可以连走多座城 [{ cityKey, days }]
  stops: [],
  people: [],
  plan: null,
  majority: null,
  // 打卡记录：{ [spotId]: { done, cost, mood, note, at } }
  checkinRecords: {},
  notes: [],
  ontripDay: 0,
  styles: ['文艺'],
  tastes: ['咸鲜家常', '小吃'],
  avoidTags: [],
  memories: [],
  wardrobe: [],
  editingCity: null,
  // 从下拉里点「新建目的地」时置为 true：保存后直接把新城加进行程，不用再找按钮
  pendingAddCity: false,
  // 用户手动改过区域之后，就别再按城市名自动覆盖了
  regionTouched: false,
  extracted: { spots: [], foods: [] }
};

// ---------- 工具 ----------
function readFileAsDataURL(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

// ---------- 旅行档案 ----------
// 目的地选择器：一个可搜索的下拉。
// 原来是一个原生 <select> + 一个「加入行程」按钮，自建城市还得滚到面板底部去找另一个按钮，
// 用户会直接认为"自定义没用"。现在搜索、点一下加入、现场新建都在同一个下拉里。
function citySearchText(key, city) {
  return [
    CITY_PINYIN[key] || '',
    city.name,
    city.region || '',
    city.slogan || '',
    (city.scenes || []).join(' ')
  ].join(' ').toLowerCase();
}

// 名称/拼音/区域算"准命中"，口号和行程场景算"沾边"，后者排后面
function matchCityKeys(query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return Object.keys(CITIES);
  const strict = [], loose = [];
  Object.keys(CITIES).forEach(key => {
    const city = CITIES[key];
    const head = [CITY_PINYIN[key] || '', city.name, city.region || ''].join(' ').toLowerCase();
    if (head.includes(q)) strict.push(key);
    else if (citySearchText(key, city).includes(q)) loose.push(key);
  });
  return [...strict, ...loose];
}

function cityOptionHTML(key, inChain) {
  const city = CITIES[key];
  return `<button type="button" class="combo-item${inChain ? ' is-in' : ''}" role="option" data-key="${escHtml(key)}">
    <span class="ci-name">${escHtml(city.name)}${city.custom ? '<em>自建</em>' : ''}</span>
    <span class="ci-meta">${escHtml(city.slogan || city.region || '')} · ${city.spots.length} 个景点${inChain ? ' · 已在行程里' : ''}</span>
  </button>`;
}

function renderCityOptions(query = '') {
  const box = $('cityOptions');
  if (!box) return;
  const typed = String(query || '').trim();
  const keys = matchCityKeys(typed);
  const inChain = key => state.stops.some(s => s.cityKey === key);
  let html = '';
  // 空结果时，把"新建"直接摆在结果区里 —— 别再让用户去底部找那个小入口
  let inlineCreate = false;

  if (!keys.length) {
    inlineCreate = !!typed;
    html += `<div class="combo-empty">
      <div class="ce-title">内置目的地里没有「${escHtml(typed)}」</div>
      ${inlineCreate ? `<button type="button" class="combo-item combo-create is-lg" data-create="1">＋ 现在就新建「${escHtml(typed)}」</button>
      <div class="ce-sub">只写一个城市名就能加进行程，景点可以之后再补</div>` : ''}
    </div>`;
  } else if (typed) {
    // 搜索时平铺，命中顺序就是相关度；不搜索时按区域分组，方便逛
    html += keys.map(key => cityOptionHTML(key, inChain(key))).join('');
  } else {
    [...new Set([...CITY_REGIONS, '海外', '其他'])].forEach(region => {
      const items = keys.filter(key => (CITIES[key].region || '其他') === region);
      if (!items.length) return;
      html += `<div class="combo-group">${escHtml(region)}${region === '其他' ? ' · 自己建的' : ''}</div>`;
      html += items.map(key => cityOptionHTML(key, inChain(key))).join('');
    });
  }

  const customCount = Object.keys(CITIES).filter(key => CITIES[key].custom).length;
  const exact = Object.values(CITIES).some(city => city.name === typed);
  const createLabel = typed && !exact ? `＋ 新建目的地「${typed}」` : '＋ 新建自定义目的地';
  // 输入的名字正好是已有城市：不给"新建"（会造出重复条目），改说清楚怎么加入
  const createSlot = inlineCreate
    ? ''
    : (exact && typed
      ? `<div class="combo-note">「${escHtml(typed)}」已经在上面了，点它就能加入行程</div>`
      : `<button type="button" class="combo-item combo-create" data-create="1">${escHtml(createLabel)}</button>`);
  html += `<div class="combo-foot">
      ${createSlot}
      <button type="button" class="combo-item combo-manage" data-manage="1">管理已建的目的地${customCount ? `（${customCount}）` : ''}</button>
    </div>`;

  box.innerHTML = html;
}

function openCityCombo(keepQuery) {
  renderCityOptions(keepQuery ? $('citySearch').value : '');
  const box = $('cityOptions');
  box.hidden = false;
  $('cityCombo').classList.add('is-open');
  $('citySearch').setAttribute('aria-expanded', 'true');
  // 下方空间不够就往上展开（手机上尤其明显，否则列表直接被视口切掉）
  const rect = $('citySearch').getBoundingClientRect();
  const below = window.innerHeight - rect.bottom;
  box.classList.toggle('is-up', below < 300 && rect.top > below);
}

function closeCityCombo() {
  const box = $('cityOptions');
  if (!box || box.hidden) return;
  box.hidden = true;
  $('cityCombo').classList.remove('is-open');
  $('citySearch').setAttribute('aria-expanded', 'false');
  box.querySelectorAll('.is-cursor').forEach(el => el.classList.remove('is-cursor'));
}

// 输入框里显示当前看中的城市，同时更新下方那行说明
function setCityPick(key) {
  const city = CITIES[key];
  if (!city) return;
  $('citySearch').value = city.name;
  if ($('cityHint')) {
    $('cityHint').textContent = `${city.name} · ${city.spots.length} 个景点 · ${city.slogan || ''}`;
  }
}

async function pickCityFromCombo(key) {
  if (!CITIES[key]) return;
  closeCityCombo();
  setCityPick(key);
  await addCityToChain(key);
}

function renderCitySelect() {
  if ($('cityHint')) {
    $('cityHint').textContent = `${Object.keys(CITIES).length} 个目的地 · 覆盖 ${CITY_REGIONS.length} 个区域 · 最多连走 ${MAX_STOPS} 城`;
  }
  if ($('cityOptions') && !$('cityOptions').hidden) renderCityOptions($('citySearch').value);
}

// ---------- 行程链：一趟旅程串起多座城市 ----------

function stopDays() {
  return state.stops.reduce((s, x) => s + x.days, 0);
}

function primaryCityKey() {
  return (state.stops[0] && state.stops[0].cityKey) || 'hangzhou';
}

function ensureStops() {
  const list = normalizeStops(Array.isArray(state.stops) ? state.stops : []);
  state.stops = list.length ? list : [{ cityKey: 'hangzhou', days: 2 }];
  return state.stops;
}

function renderCityChain() {
  ensureStops();
  const total = stopDays();
  $('daysInput').value = total;

  $('cityChain').innerHTML = state.stops.map((stop, i) => {
    const city = CITIES[stop.cityKey];
    if (!city) return '';
    return `<div class="city-stop" data-idx="${i}" data-key="${escHtml(stop.cityKey)}">
      ${i > 0
        ? `<button class="cs-index" type="button" data-up="${i}" title="点一下，把这座城市往前挪一位">${i + 1}</button>`
        : `<span class="cs-index">1</span>`}
      <div class="cs-main">
        <div class="cs-name">${escHtml(city.name)}<em>${escHtml(city.region || '')}</em></div>
        <div class="cs-meta">${city.spots.length} 个景点 · 分配 ${stop.days} 天</div>
      </div>
      <div class="cs-days">
        <button type="button" data-days="-1" title="减少一天">−</button>
        <b>${stop.days}</b>
        <button type="button" data-days="1" title="增加一天">+</button>
      </div>
      ${state.stops.length > 1 ? `<button class="cs-del" type="button" data-del="${i}" title="移出行程">×</button>` : ''}
    </div>`;
  }).join('') || '<div class="chain-empty">还没有目的地，从上面的下拉里选一座加入。</div>';

  const legs = Math.max(0, state.stops.length - 1);
  const transfer = totalTransferHours(state.stops);
  const playable = Math.max(0, total * (Number($('hoursInput').value) || 8) - transfer);
  // 相邻城市群（广州↔顺德）只算 1 小时，否则"约 3 小时"会显得很离谱
  const legText = state.stops.length === 2
    ? `${CITIES[state.stops[0].cityKey].name} → ${CITIES[state.stops[1].cityKey].name} 约 ${transfer} 小时`
    : `${legs} 段跨城交通约 ${transfer} 小时`;
  $('chainSummary').className = 'chain-summary';
  $('chainSummary').innerHTML = state.stops.length > 1
    ? `全程 <b>${total} 天</b> · ${legText} · 可游玩约 <b>${Math.round(playable)} 小时</b><br>
       点城市序号可把它往前挪，顺序就是路线顺序；规划时会先给每座城留足景点，再在剩余时间里按公平度取舍。`
    : `单城行程 <b>${total} 天</b>。点下面的 <b>＋ 添加城市</b>，可以像"广州 + 顺德"这样连着走。`;
}

// 把总天数均分给各城（余数补给靠前的城市）
function redistributeDays(total) {
  const days = splitDays(total, state.stops.length);
  state.stops.forEach((stop, i) => { stop.days = days[i]; });
}

// 行程链上的关键反馈（已加过 / 满了 / 加成功）：必须看得见，不能只是 10px 灰字
function setChainHint(msg, tone) {
  const el = $('cityHint');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('is-warn', 'is-ok');
  if (tone === 'warn' || tone === 'ok') el.classList.add(tone === 'warn' ? 'is-warn' : 'is-ok');
  clearTimeout(setChainHint._t);
  if (tone) setChainHint._t = setTimeout(() => {
    el.classList.remove('is-warn', 'is-ok');
    renderCitySelect();
  }, 4200);
}

async function addCityToChain(cityKey) {
  if (!CITIES[cityKey]) return false;
  if (state.stops.some(s => s.cityKey === cityKey)) {
    setChainHint(`「${CITIES[cityKey].name}」已经在行程里了，不用重复添加`, 'warn');
    return false;
  }
  if (state.stops.length >= MAX_STOPS) {
    setChainHint(`已经连了 ${MAX_STOPS} 座城（上限）：先点某座城的 × 移出一座，再加新的`, 'warn');
    return false;
  }
  state.stops.push({ cityKey, days: 2 });
  resetPlanForStops();
  renderCityChain();
  renderClimate();
  renderPeople();
  renderPrepCities();
  await saveTrip();
  return true;
}

// 调整顺序：点序号往前挪一位，路线顺序也跟着变
function moveStopUp(idx) {
  if (idx <= 0 || idx >= state.stops.length) return;
  const list = state.stops;
  [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
  resetPlanForStops();
  renderCityChain();
  renderClimate();
  renderPeople();
  renderPrepCities();
  saveTrip();
}

function removeStopAt(idx) {
  if (state.stops.length <= 1) return;
  state.stops.splice(idx, 1);
  resetPlanForStops();
  renderCityChain();
  renderClimate();
  renderPeople();
  renderPrepCities();
  saveTrip();
}

function stepStopDays(idx, delta) {
  const stop = state.stops[idx];
  if (!stop) return;
  const next = Math.max(1, Math.min(7, stop.days + delta));
  if (next === stop.days) return;
  stop.days = next;
  resetPlanForStops();
  renderCityChain();
  saveTrip();
}

// 目的地变了，旧行程里的景点 ID 可能已经不属于这趟旅程
function resetPlanForStops() {
  state.plan = null;
  state.majority = null;
  state.checkinRecords = {};
  state.ontripDay = 0;
  renderCurrentPlan();
  renderOntrip();
  updateMemorySpotOptions();
}


// ---------- 自定义目的地编辑器 ----------
function escHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}

async function loadCustomCities() {
  const list = await customCities.all();
  list.forEach(city => registerCity(city.key, city));
  return list;
}

function setEditorStatus(text, isError) {
  $('cityEditorStatus').textContent = text;
  $('cityEditorStatus').style.color = isError ? '#b4534a' : '';
}

function renderCustomCityList() {
  const list = $('customCityList');
  const keys = Object.keys(CITIES).filter(k => CITIES[k].custom);
  list.innerHTML = keys.length
    ? keys.map(key => `
        <div class="city-item ${key === state.editingCity ? 'is-active' : ''}" data-key="${escHtml(key)}">
          <span>${escHtml(CITIES[key].name)} <span class="count-badge">${CITIES[key].spots.length}</span></span>
          <span class="city-del" data-del="${escHtml(key)}" title="删除">×</span>
        </div>`).join('')
    : '<div class="empty-side">还没有自定义目的地。点「新建目的地」开始，或从内置城市复制一份模板。</div>';
  $('templateCitySelect').innerHTML = Object.entries(CITIES)
    .filter(([, c]) => !c.custom)
    .map(([key, c]) => `<option value="${key}">${escHtml(c.name)}</option>`)
    .join('');
}

function spotRowHTML(spot) {
  const cats = Object.entries(CATEGORY_LABEL)
    .map(([key, label]) => `<option value="${key}" ${key === spot.cat ? 'selected' : ''}>${label}</option>`).join('');
  // 坐标不再让人手填：普通用户根本不知道"路线图 X/Y"该写什么。
  // 存进 dataset，保存时按景点数量自动铺开，路线图照样不重叠。
  const hasXY = spot.x !== undefined && spot.y !== undefined;
  return `<div class="editor-row spot-row" data-id="${escHtml(spot.id || '')}"
      data-x="${hasXY ? Number(spot.x) : ''}" data-y="${hasXY ? Number(spot.y) : ''}">
    <div class="row-top">
      <input class="s-name" type="text" value="${escHtml(spot.name)}" placeholder="景点名称">
      <select class="s-cat"${spot.autoCat ? ' data-auto="1"' : ' data-manual="1"'}>${cats}</select>
      <input class="s-hours" type="number" min="0.5" max="8" step="0.5" value="${Number(spot.hours) || 2}" title="建议游玩小时">
      <button class="row-del" type="button" title="移除">×</button>
    </div>
    <div class="row-bottom"><input class="s-desc" type="text" value="${escHtml(spot.desc)}" placeholder="一句话描述（可不填）"></div>
  </div>`;
}

function foodRowHTML(food) {
  return `<div class="editor-row food-row">
    <div class="row-top">
      <input class="f-name" type="text" value="${escHtml(food.name)}" placeholder="美食名称">
      <input class="f-tags" type="text" value="${escHtml((food.tags || []).join(','))}" placeholder="标签，逗号分隔">
      <input class="f-price" type="text" value="${escHtml(food.price)}" placeholder="价格">
      <button class="row-del" type="button" title="移除">×</button>
    </div>
    <div class="row-bottom"><input class="f-desc" type="text" value="${escHtml(food.desc)}" placeholder="一句话描述"></div>
  </div>`;
}

function updateEditorCounts() {
  $('spotCount').textContent = $('spotEditorList').querySelectorAll('.editor-row').length;
  $('foodCount').textContent = $('foodEditorList').querySelectorAll('.editor-row').length;
}

// 空列表时给一句"下一步该做什么"，而不是留一片空白让用户以为坏了
function renderEditorEmptyStates() {
  const spotBox = $('spotEditorList'), foodBox = $('foodEditorList');
  if (!spotBox.querySelector('.editor-row')) {
    spotBox.innerHTML = `<div class="editor-empty">
      <b>景点可以先空着</b>
      <span>知道景点名就一行一个（或逗号隔开）粘到上面那个框里，直接点保存会自动认出来。</span>
      <span class="editor-empty-tip">不知道也没关系——<b>空着保存照样能把城市加进行程</b>，行程按"自由活动"排，之后随时回来补。</span>
    </div>`;
  }
  if (!foodBox.querySelector('.editor-row')) {
    foodBox.innerHTML = `<div class="editor-empty">
      <b>还没有美食</b>
      <span>美食只影响第二阶段的美食推荐，可以留空；想填就加一条，或从攻略里提取。</span>
    </div>`;
  }
}

function clearEditorEmpty(kind) {
  const box = kind === 'food' ? $('foodEditorList') : $('spotEditorList');
  const placeholder = box.querySelector('.editor-empty');
  if (placeholder) placeholder.remove();
}

function loadCityDataIntoEditor(city, key) {
  state.editingCity = key || null;
  $('ceName').value = city.name || '';
  $('ceRegion').value = city.region || '华东';
  $('ceSlogan').value = city.slogan || '';
  $('ceScenes').value = (city.scenes || []).join(',');
  const climate = city.climate || {};
  $('ceSpring').value = climate.spring || '';
  $('ceSummer').value = climate.summer || '';
  $('ceAutumn').value = climate.autumn || '';
  $('ceWinter').value = climate.winter || '';
  $('spotEditorList').innerHTML = (city.spots || []).map(spotRowHTML).join('');
  $('foodEditorList').innerHTML = (city.foods || []).map(foodRowHTML).join('');
  $('deleteCityBtn').hidden = !(key && city.custom);
  $('extractResult').innerHTML = '';
  $('extractInfo').textContent = '';
  $('addExtractedBtn').hidden = true;
  renderEditorEmptyStates();
  updateEditorCounts();
  renderCustomCityList();
}

function openCityEditor(key, presetName, opts = {}) {
  // 弹窗一开就把下拉收起来：否则列表还留在 DOM 里，遮罩和它的层级一交错，
  // 点击就可能落到列表上而不是弹窗按钮上——"点了没反应"的一个真实来源。
  closeCityCombo();
  hideEditorAlert();
  $('cityEditor').hidden = false;
  $('ceRegion').innerHTML = [...new Set([...CITY_REGIONS, '海外', '其他'])].map(r => `<option value="${escHtml(r)}">${escHtml(r)}</option>`).join('');
  state.pendingAddCity = !!opts.addToChain;
  state.regionTouched = false;
  // 短屏幕上弹窗内部会滚动，上次滚到哪儿就停在哪儿，城市名那一栏会跑到视口外
  const body = $('cityEditor').querySelector('.editor-body');
  if (body) body.scrollTop = 0;
  if (key && CITIES[key] && CITIES[key].custom) {
    loadCityDataIntoEditor(CITIES[key], key);
    setEditorStatus(`正在编辑「${CITIES[key].name}」`);
  } else {
    loadCityDataIntoEditor(blankCity('', ''), null);
    // 下拉里已经打过城市名了，就别让人再输一遍
    if (presetName) {
      $('ceName').value = presetName;
      const region = guessRegion(presetName);
      if (region) $('ceRegion').value = region;
      setEditorStatus(`新建「${presetName}」：写个城市名就能保存；景点有就粘进来，没有也能加`);
    } else {
      setEditorStatus('新建目的地：只有城市名是必填的，景点可以先空着');
    }
  }
  if ($('ceName').focus) $('ceName').focus();
  if ($('saveCityBtn')) {
    $('saveCityBtn').textContent = state.pendingAddCity ? '保存并加入行程' : '保存目的地';
  }
}

// 城市名 → 区域 的粗猜，只为把气候默认值落在合理区间；猜不到就用华东
// 国外城市单独归到「海外」：不然"巴黎"会被塞进华东，气候和穿搭都说不通
const OVERSEAS_HINTS = ['巴黎', '伦敦', '纽约', '东京', '京都', '大阪', '北海道', '冲绳', '首尔', '釜山', '济州', '曼谷', '清迈', '普吉', '芭提雅', '新加坡', '吉隆坡', '巴厘岛', '雅加达', '悉尼', '墨尔本', '奥克兰', '温哥华', '多伦多', '洛杉矶', '旧金山', '西雅图', '芝加哥', '波士顿', '拉斯维加斯', '夏威夷', '迪拜', '伊斯坦布尔', '罗马', '米兰', '威尼斯', '佛罗伦萨', '巴塞罗那', '马德里', '里斯本', '阿姆斯特丹', '柏林', '慕尼黑', '维也纳', '布拉格', '苏黎世', '日内瓦', '斯德哥尔摩', '哥本哈根', '赫尔辛基', '莫斯科', '圣彼得堡', '开罗', '开普敦', '里约', '圣保罗', '布宜诺斯艾利斯', '墨西哥城', '河内', '胡志明', '金边', '仰光', '加德满都', '马尔代夫', '关岛', '塞班'];

const REGION_CITY_HINTS = [
  ['华南', ['广东', '广州', '深圳', '珠海', '佛山', '东莞', '中山', '惠州', '汕头', '潮州', '揭阳', '江门', '湛江', '肇庆', '顺德', '清远', '韶关', '广西', '南宁', '桂林', '柳州', '北海', '海南', '海口', '三亚', '琼海', '万宁']],
  ['西南', ['四川', '成都', '绵阳', '乐山', '宜宾', '重庆', '云南', '昆明', '大理', '丽江', '西双版纳', '香格里拉', '腾冲', '贵州', '贵阳', '遵义', '西藏', '拉萨', '林芝', '日喀则']],
  ['西北', ['陕西', '西安', '咸阳', '宝鸡', '延安', '甘肃', '兰州', '敦煌', '张掖', '嘉峪关', '宁夏', '银川', '青海', '西宁', '新疆', '乌鲁木齐', '喀什', '吐鲁番', '伊犁']],
  ['华北', ['北京', '天津', '河北', '石家庄', '承德', '秦皇岛', '山西', '太原', '大同', '平遥', '内蒙古', '呼和浩特', '鄂尔多斯', '包头']],
  ['华中', ['河南', '郑州', '洛阳', '开封', '湖北', '武汉', '宜昌', '恩施', '湖南', '长沙', '张家界', '凤凰', '岳阳']],
  ['华东', ['上海', '江苏', '南京', '苏州', '无锡', '常州', '扬州', '镇江', '南通', '徐州', '浙江', '杭州', '宁波', '温州', '绍兴', '嘉兴', '湖州', '金华', '台州', '丽水', '舟山', '安徽', '合肥', '黄山', '芜湖', '福建', '福州', '厦门', '泉州', '漳州', '莆田', '宁德', '龙岩', '三明', '南平', '江西', '南昌', '九江', '景德镇', '上饶', '赣州', '山东', '济南', '青岛', '烟台', '威海', '潍坊', '淄博', '临沂', '济宁', '泰安', '日照']]
];

function guessRegion(name) {
  const n = String(name || '').trim();
  if (n.length < 2) return '';
  if (OVERSEAS_HINTS.some(w => n.includes(w) || w.includes(n))) return '海外';
  for (const [region, words] of REGION_CITY_HINTS) {
    if (words.some(w => n.includes(w) || w.includes(n))) return region;
  }
  // 纯外文名（Paris / Tokyo / New York）也归到海外
  if (/^[A-Za-z][A-Za-z\s.'’-]*$/.test(n)) return '海外';
  return '';
}

function closeCityEditor() {
  $('cityEditor').hidden = true;
}

// 保存结果必须"贴脸"：之前只写在页脚的一行小字上，
// 用户点了保存、页面没动、提示在视线外，感受就是"点了没反应"。
function showEditorAlert(msg, tone = 'error') {
  const el = $('editorAlert');
  if (!el) return;
  el.textContent = msg;
  el.className = 'editor-alert' + (tone === 'ok' ? ' is-ok' : tone === 'warn' ? ' is-warn' : ' is-error');
  el.hidden = false;
}

function hideEditorAlert() {
  const el = $('editorAlert');
  if (!el) return;
  el.hidden = true;
  el.textContent = '';
}

// 城市名为空（或输入法还没上屏）时，把人的视线拉回第一个输入框
function flagMissingName(msg) {
  const body = $('cityEditor').querySelector('.editor-body');
  if (body) body.scrollTop = 0;
  const input = $('ceName');
  input.classList.add('is-invalid');
  setTimeout(() => input.classList.remove('is-invalid'), 2400);
  if (input.focus) input.focus();
  showEditorAlert(msg || '还没有城市名：在第一栏写一个名字，比如「泉州」，就能保存', 'error');
  setEditorStatus('请填写城市名称', true);
}

// 新加入的城市在行程链上闪一下，用户能确认"真的加上了"
function flashStop(cityKey) {
  const list = $('cityChain');
  if (!list) return;
  const el = list.querySelector(`.city-stop[data-key="${cityKey}"]`);
  if (!el) return;
  el.classList.add('is-new');
  if (el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => el.classList.remove('is-new'), 2200);
}

// 景点类别太集中时给一句提醒：全是"人文古迹"的话，公平算法就没有取舍空间了
function categorySpreadHint() {
  const sels = [...$('spotEditorList').querySelectorAll('.s-cat')];
  if (sels.length < 4) return '';
  const tally = {};
  sels.forEach(sel => { tally[sel.value] = (tally[sel.value] || 0) + 1; });
  const [topCat, topN] = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
  if (topN / sels.length < 0.6) return '';
  return `。但 ${topN}/${sels.length} 个都归到「${CATEGORY_LABEL[topCat]}」，公平规划就没得取舍了，建议点下拉改两个类别`;
}

// 把景点均匀摆在一个椭圆上，作为示意图坐标（不是真实地理坐标）
function circleCoord(i, n) {
  if (n <= 1) return { x: 50, y: 46 };
  const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
  return {
    x: Math.round(50 + Math.cos(ang) * 30),
    y: Math.round(46 + Math.sin(ang) * 27)
  };
}

function collectEditorCity() {
  const name = $('ceName').value.trim();
  if (!name) { flagMissingName(); return null; }
  const slug = name.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '').toLowerCase();
  const key = state.editingCity || `u-${slug}-${Date.now().toString(36)}`;

  const rows = [...$('spotEditorList').querySelectorAll('.editor-row')]
    .filter(row => row.querySelector('.s-name').value.trim());
  // 导入的数据自带坐标就沿用；手写的没有坐标，按数量在圆周上铺开，路线图不会挤成一团
  const allHaveXY = rows.length > 0 &&
    rows.every(row => row.dataset.x !== '' && row.dataset.y !== '');

  const spots = rows.map((row, i) => {
    const auto = circleCoord(i, rows.length);
    return {
      id: row.dataset.id || blankSpot(key).id,
      name: row.querySelector('.s-name').value.trim(),
      cat: row.querySelector('.s-cat').value,
      hours: Number(row.querySelector('.s-hours').value) || 2,
      x: allHaveXY ? Number(row.dataset.x) : auto.x,
      y: allHaveXY ? Number(row.dataset.y) : auto.y,
      desc: row.querySelector('.s-desc').value.trim()
    };
  });

  const foods = [...$('foodEditorList').querySelectorAll('.editor-row')].map(row => ({
    name: row.querySelector('.f-name').value.trim(),
    tags: row.querySelector('.f-tags').value.split(/[,，]/).map(t => t.trim()).filter(Boolean),
    price: row.querySelector('.f-price').value.trim() || '¥15-40',
    desc: row.querySelector('.f-desc').value.trim()
  })).filter(f => f.name);

  const regionClimate = REGION_CLIMATE[$('ceRegion').value] || REGION_CLIMATE['华东'];

  return {
    key, name,
    region: $('ceRegion').value,
    slogan: $('ceSlogan').value.trim() || '一座值得慢慢走的城市',
    custom: true,
    // 气候可以整个不填：按所选区域套一份默认值，第二阶段的穿搭推荐照样能算
    climate: {
      spring: $('ceSpring').value.trim() || regionClimate.spring,
      summer: $('ceSummer').value.trim() || regionClimate.summer,
      autumn: $('ceAutumn').value.trim() || regionClimate.autumn,
      winter: $('ceWinter').value.trim() || regionClimate.winter
    },
    scenes: $('ceScenes').value.split(/[,，]/).map(s => s.trim()).filter(Boolean),
    spots, foods
  };
}

// 把"一次粘一批"的文本变成景点行，返回新增数量。
// 保存前也会调用它——粘了名字却没点「生成景点」的人不该被一句"还差 N 个景点"拦住。
function addSpotsFromBatch({ quiet = false } = {}) {
  const raw = $('spotBatch').value || '';
  const names = raw.split(/[\n\r,，、;；|]+/).map(t => t.trim()).filter(Boolean);
  if (!names.length) return 0;
  const exists = new Set([...$('spotEditorList').querySelectorAll('.s-name')]
    .map(i => i.value.trim()).filter(Boolean));
  let added = 0, skipped = 0;
  names.slice(0, 12).forEach(name => {
    if (exists.has(name)) { skipped++; return; }
    const cat = guessCategory(name);
    const spot = blankSpot(state.editingCity || 'u');
    spot.name = name;
    spot.cat = cat;
    spot.hours = CAT_HOURS[cat] || 2;
    spot.autoCat = true;
    spot.desc = '';
    delete spot.x; delete spot.y; // 交给保存时按数量自动铺开
    clearEditorEmpty('spot');
    $('spotEditorList').insertAdjacentHTML('beforeend', spotRowHTML(spot));
    exists.add(name);
    added++;
  });
  $('spotBatch').value = '';
  updateEditorCounts();
  if (!quiet || added || skipped) {
    setEditorStatus(added
      ? `已加入 ${added} 个景点${skipped ? `，跳过 ${skipped} 个重复` : ''}；类别和时长按名字猜的，可以再改${categorySpreadHint()}`
      : '这些景点都已经在列表里了');
  }
  return added;
}

async function saveEditorCity() {
  const btn = $('saveCityBtn');
  if (btn && btn.disabled) return; // 连点两下不要存两遍

  // 批量框里还有没"生成"的名字 —— 先自动认一遍，再谈够不够
  if (($('spotBatch').value || '').trim()) addSpotsFromBatch({ quiet: true });

  hideEditorAlert();
  const city = collectEditorCity();
  if (!city) return; // collectEditorCity 里已经把提示贴到眼前了
  // 景点不是必填项。用户要加的是"世界上的任何一座城市"，
  // 没去过、说不上来有哪些景点都很正常 —— 不该被这一步拦在门外。
  // 空景点时城市规划会按"自由活动"占位，之后随时可以回来补。
  if (!city.scenes.length) city.scenes = ['城市漫步', '寻味当地'];

  const wasPending = state.pendingAddCity;
  const inChain = state.stops.some(s => s.cityKey === city.key);
  const shouldAdd = wasPending && !inChain;

  // 新建却撞上同名城市（内置或以前自建过的）：别再存一份重复的
  const sameName = Object.keys(CITIES).find(k => k !== city.key && CITIES[k].name === city.name);
  if (!state.editingCity && sameName) {
    const dupName = CITIES[sameName].name;
    closeCityEditor();
    if (!state.stops.some(s => s.cityKey === sameName)) {
      await addCityToChain(sameName);
      setCityPick(sameName);
      flashStop(sameName);
      setChainHint(`「${dupName}」已经有了，直接加进行程，不用再建一份`, 'ok');
    } else {
      setChainHint(`「${dupName}」已经在行程里了`, 'warn');
    }
    return;
  }

  // 行程满了就别等"关窗之后"才说加不进去
  if (shouldAdd && state.stops.length >= MAX_STOPS) {
    showEditorAlert(`最多连走 ${MAX_STOPS} 座城：先在上面的行程里点某座城的 × 移出一座，再回来保存`, 'error');
    setEditorStatus(`行程已满（${MAX_STOPS} 座），先移出一座`, true);
    return;
  }

  const label = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '正在保存…'; }

  try {
    // 修改已有城市时，若景点变动则清空旧行程，避免引用已删除的景点 ID
    if (inChain) {
      state.plan = null;
      state.majority = null;
      state.checkinRecords = {};
      state.ontripDay = 0;
    }
    await customCities.save(city);
    registerCity(city.key, city);
    state.editingCity = city.key;
    renderCitySelect();
    renderCustomCityList();
    $('deleteCityBtn').hidden = false;

    state.pendingAddCity = false;
    if (state.currentTrip) {
      if (inChain) {
        renderCityChain();
        renderClimate();
        renderPeople();
        renderPrepCities();
      }
      await saveTrip();
      renderCurrentPlan();
      renderOntrip();
    }

    const emptySpots = city.spots.length === 0;
    if (shouldAdd) {
      // 加没加成，以 addCityToChain 的返回值为准 —— 之前这里不管成没成都说"已加进行程"，
      // 用户看到"加好了"、链里却没有，只会更懵。
      const added = await addCityToChain(city.key);
      if (!added) {
        showEditorAlert('没能加入行程：请看看行程链旁边的提示（可能已满或已存在）', 'error');
        setEditorStatus('没能加入行程', true);
        return;
      }
      closeCityEditor();
      setCityPick(city.key);
      flashStop(city.key);
      setChainHint(emptySpots
        ? `已把「${city.name}」加进行程：景点先空着，行程会按"自由活动"排；想补景点就再点它一次`
        : `已把「${city.name}」加进行程，接着加下一座，或直接生成行程`, 'ok');
      return;
    }

    setEditorStatus(inChain
      ? (emptySpots
        ? `已保存「${city.name}」：现在还没有景点，行程按"自由活动"排，随时可以回来补`
        : `已保存「${city.name}」，行程已按新景点重置，重新生成一次即可`)
      : `已保存「${city.name}」，在上面的搜索框里选它就能加进行程`);
    showEditorAlert(`已保存「${city.name}」${inChain ? '，行程已重置' : ''}`, 'ok');
  } catch (err) {
    // 之前这里没有任何兜底：一旦 IndexedDB 写入失败，promise 直接 reject，
    // 弹窗不关也不报错 —— 用户看到的就是"点了保存没反应"。
    console.error('保存目的地失败', err);
    const reason = (err && (err.message || err.name)) || '未知错误';
    showEditorAlert(`保存失败：${reason}。本页已自动尝试 IndexedDB → localStorage 两种存储；`
      + '如果都被浏览器禁用（无痕/严格隐私模式），换一个普通窗口打开就能正常保存', 'error');
    setEditorStatus('保存失败，请看上方提示', true);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = label || '保存目的地'; }
  }
}

async function deleteEditorCity() {
  const key = state.editingCity;
  if (!key || !CITIES[key] || !CITIES[key].custom) return;
  if (!confirm(`确定删除目的地「${CITIES[key].name}」吗？`)) return;
  await customCities.remove(key);
  unregisterCity(key);
  renderCitySelect();
  const idx = state.stops.findIndex(s => s.cityKey === key);
  if (idx >= 0) {
    if (state.stops.length > 1) state.stops.splice(idx, 1);
    else state.stops[0] = { cityKey: 'hangzhou', days: state.stops[0].days };
    resetPlanForStops();
  }
  setCityPick(primaryCityKey());
  renderCityChain();
  renderClimate();
  renderPeople();
  renderPrepCities();
  loadCityDataIntoEditor(blankCity('', ''), null);
  await saveTrip();
  setEditorStatus('目的地已删除');
}

function runExtract() {
  const text = $('extractText').value;
  const result = extractFromText(text);
  state.extracted = result;
  $('extractInfo').textContent = `识别到 ${result.spots.length} 个景点、${result.foods.length} 道美食`;
  const items = [
    ...result.spots.map((s, i) => `<label class="extract-item"><input type="checkbox" data-kind="spot" data-index="${i}" checked>${escHtml(s.name)}<span class="ex-kind">${CATEGORY_LABEL[s.cat]}</span></label>`),
    ...result.foods.map((f, i) => `<label class="extract-item"><input type="checkbox" data-kind="food" data-index="${i}" checked>${escHtml(f.name)}<span class="ex-kind">美食</span></label>`)
  ];
  $('extractResult').innerHTML = items.join('') || '<div class="empty-side">没有识别到候选，试试粘贴更具体的游记。</div>';
  $('addExtractedBtn').hidden = !items.length;
}

function addExtracted() {
  const checked = [...$('extractResult').querySelectorAll('input:checked')];
  let spotN = 0, foodN = 0;
  clearEditorEmpty('spot');
  clearEditorEmpty('food');
  checked.forEach(input => {
    if (input.dataset.kind === 'spot') {
      const s = state.extracted.spots[Number(input.dataset.index)];
      if (s) { $('spotEditorList').insertAdjacentHTML('beforeend', spotRowHTML({ ...s, id: blankSpot('u').id })); spotN++; }
    } else {
      const f = state.extracted.foods[Number(input.dataset.index)];
      if (f) { $('foodEditorList').insertAdjacentHTML('beforeend', foodRowHTML(f)); foodN++; }
    }
  });
  updateEditorCounts();
  $('extractResult').innerHTML = '';
  $('addExtractedBtn').hidden = true;
  setEditorStatus(`已加入 ${spotN} 个景点、${foodN} 道美食，记得保存`);
}

function exportCityJSON() {
  const city = collectEditorCity();
  if (!city) return;
  const blob = new Blob([JSON.stringify(city, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${city.name || 'destination'}.json`;
  a.click();
  URL.revokeObjectURL(url);
  setEditorStatus('已导出 JSON 文件');
}

async function importCityJSON(file) {
  try {
    const data = JSON.parse(await file.text());
    if (!data.name || !Array.isArray(data.spots) || !Array.isArray(data.foods)) {
      throw new Error('缺少 name / spots / foods 字段');
    }
    const normalized = {
      ...data,
      key: null,
      custom: true,
      spots: data.spots.map(s => ({ ...s, id: blankSpot('u').id }))
    };
    loadCityDataIntoEditor(normalized, null);
    setEditorStatus(`已导入「${data.name}」，检查后点保存`);
  } catch (err) {
    setEditorStatus(`导入失败：${err.message}`, true);
  }
}

async function loadTrips() {
  state.trips = await trips.all();
  if (!state.trips.length) {
    const trip = {
      id: uid('trip'),
      name: '我的第一次旅行',
      stops: [{ cityKey: 'hangzhou', days: 2 }],
      cityKey: 'hangzhou',
      days: 2,
      createdAt: new Date().toISOString()
    };
    await trips.save(trip);
    state.trips = [trip];
  }
  renderTripSelect();
  await selectTrip(state.trips[0].id);
}

function renderTripSelect() {
  $('tripSelect').innerHTML = state.trips
    .map(t => `<option value="${t.id}">${t.name}</option>`)
    .join('');
  if (state.currentTrip) $('tripSelect').value = state.currentTrip.id;
}

// 兼容旧数据：早期旅程只有 cityKey + days，这里补成单城行程链
function tripStops(trip) {
  const list = normalizeStops(trip && trip.stops);
  if (list.length) return list;
  return [{
    cityKey: (trip && trip.cityKey && CITIES[trip.cityKey]) ? trip.cityKey : 'hangzhou',
    days: Math.max(1, Math.min(7, Number(trip && trip.days) || 2))
  }];
}

async function selectTrip(id) {
  const trip = state.trips.find(t => t.id === id);
  if (!trip) return;
  state.currentTrip = trip;
  state.stops = tripStops(trip);
  $('tripSelect').value = id;
  setCityPick(primaryCityKey());
  $('hoursInput').value = Number(trip.hoursPerDay) || 8;

  state.people = (Array.isArray(trip.people) && trip.people.length) ? trip.people : defaultPeople(state.stops);
  state.plan = trip.plan || null;
  state.majority = trip.majority || null;
  state.checkinRecords = normalizeRecords(trip);
  state.notes = Array.isArray(trip.notes) ? trip.notes.slice() : [];
  state.ontripDay = Math.min(Number(trip.ontripDay) || 0, Math.max(0, (state.plan?.dayGroups?.length || 1) - 1));
  state.memories = await memories.byTrip(id);
  state.wardrobe = await wardrobe.all();

  renderCityChain();
  renderClimate();
  renderPeople();
  renderCurrentPlan();
  renderOntrip();
  renderWardrobeGrid();
  renderMemoryTimeline();
  updateMemorySpotOptions();
  renderPrepCities();
}

function defaultPeople(stops) {
  const pool = [];
  (stops || []).forEach(stop => {
    const city = CITIES[stop.cityKey];
    if (city) city.spots.forEach(spot => pool.push({ ...spot, cityKey: stop.cityKey }));
  });
  const pick = ids => ids.filter(id => id && pool.some(s => s.id === id));
  const at = i => (pool[i] || pool[0] || {}).id;
  return [
    { name: '小A', interests: { nature: 9, culture: 2, food: 5, shopping: 1, photo: 6, night: 1, history: 2 }, musts: pick([at(0), at(2)]) },
    { name: '小B', interests: { nature: 1, culture: 9, food: 6, shopping: 3, photo: 5, night: 2, history: 9 }, musts: pick([at(1), at(11)]) },
    { name: '小C', interests: { nature: 5, culture: 3, food: 9, shopping: 8, photo: 7, night: 8, history: 2 }, musts: pick([at(3), at(9)]) }
  ];
}

async function saveTrip() {
  if (!state.currentTrip) return;
  Object.assign(state.currentTrip, {
    cityKey: primaryCityKey(),
    stops: state.stops,
    days: stopDays(),
    hoursPerDay: Number($('hoursInput').value) || 8,
    people: state.people,
    plan: state.plan,
    majority: state.majority,
    checkinRecords: state.checkinRecords,
    notes: state.notes,
    ontripDay: state.ontripDay
  });
  await trips.save(state.currentTrip);
}


// ---------- 阶段一：规划 ----------
function renderClimate() {
  ensureStops();
  $('climateBox').innerHTML = state.stops.map(stop => {
    const city = CITIES[stop.cityKey];
    if (!city) return '';
    return `<div class="climate-city"><strong>${escHtml(city.name)}</strong> · 当地 ${stop.days} 天<br>` +
      SEASONS.map(s => `${s.label}：${city.climate[s.id]}`).join('<br>') + '</div>';
  }).join('');
  renderMustChips();
}

function renderPeople() {
  ensureStops();
  const groups = state.stops
    .map(stop => ({ key: stop.cityKey, city: CITIES[stop.cityKey] }))
    .filter(g => g.city && Array.isArray(g.city.spots));
  const multi = groups.length > 1;

  $('peopleCount').textContent = state.people.length;
  $('peopleList').innerHTML = state.people.map((person, pi) => `
    <div class="person-card" data-index="${pi}">
      <div class="person-head">
        <input type="text" class="person-name" value="${person.name}" data-index="${pi}" placeholder="同行者名字">
        <button class="btn-danger remove-person" data-index="${pi}" type="button">删除</button>
      </div>
      <div class="interest-grid">
        ${INTERESTS.map(cat => `
          <div class="interest-item">
            <span>${CATEGORY_LABEL[cat]}</span>
            <input type="number" min="0" max="10" value="${person.interests[cat] || 0}" class="interest-input" data-index="${pi}" data-cat="${cat}">
          </div>`).join('')}
      </div>
      <div class="must-row">
        ${groups.map(g => `${multi ? `<div class="must-city-label">${escHtml(g.city.name)}</div>` : ''}
          ${g.city.spots.map(s => `
            <button type="button" class="must-chip ${person.musts.includes(s.id) ? 'is-on' : ''}"
              data-index="${pi}" data-spot="${s.id}">${escHtml(s.name)}</button>`).join('')}`).join('')}
      </div>
    </div>`).join('');
}


function renderMustChips() {
  // 由 renderPeople 统一处理
}

function collectPeople() {
  const people = [];
  document.querySelectorAll('.person-card').forEach(card => {
    const pi = Number(card.dataset.index);
    const name = card.querySelector('.person-name').value.trim() || `同行者${pi + 1}`;
    const interests = {};
    card.querySelectorAll('.interest-input').forEach(input => {
      interests[input.dataset.cat] = Math.max(0, Math.min(10, Number(input.value) || 0));
    });
    const musts = [...card.querySelectorAll('.must-chip.is-on')].map(b => b.dataset.spot);
    people.push({ name, interests, musts });
  });
  return people;
}

function renderCurrentPlan() {
  if (!state.plan) {
    $('fairSummary').textContent = '等待生成';
    $('fairSummary').className = 'tag';
    $('fairCompare').innerHTML = '<div class="empty-state">设置同行者偏好后点击「生成公平行程」，查看两种方案的公平性对比。</div>';
    $('routeMap').innerHTML = '<div class="empty-state">路线图将在生成行程后显示。</div>';
    $('dayPlan').innerHTML = '';
    updateMemorySpotOptions();
    return;
  }

  const fair = state.plan.evaluation;
  const maj = state.majority ? state.majority.evaluation : null;

  $('fairSummary').textContent = `最低满意度 ${fair.minSat} 分`;
  $('fairSummary').className = 'tag tag-green';

  const cityLine = plan => (plan.cityPlans || [])
    .map(c => `${c.cityName} ${c.spots.length} 点/${c.hours}h`).join(' · ');

  const compareCard = (title, sub, evalResult, cssClass, extra) => `
    <div class="compare-card ${cssClass}">
      <h4>${title}</h4>
      <div class="sub">${sub}</div>
      ${evalResult.satisfactions.map((score, i) => `
        <div class="sat-row">
          <span class="sat-name">${state.people[i]?.name || `P${i + 1}`}</span>
          <span class="sat-bar"><i style="width:${score}%"></i></span>
          <span class="sat-val">${score}</span>
        </div>`).join('')}
      <div class="compare-foot">最低 <strong>${evalResult.minSat}</strong> · 平均 ${evalResult.avgSat} · 差距 ${evalResult.spread}</div>
      ${extra ? `<div class="compare-foot compare-city">${extra}</div>` : ''}
    </div>`;

  $('fairCompare').innerHTML =
    compareCard('公平协商方案', '优先照顾最不满意的人', fair, 'fair', cityLine(state.plan)) +
    (maj ? compareCard('多数决方案', '仅按平均偏好排序', maj, 'majority', state.majority.cityPlans ? cityLine(state.majority) : '') : '');

  $('routeMap').innerHTML = renderRoutePanels(state.plan, state.checkinRecords);
  $('dayPlan').innerHTML = state.plan.dayGroups.map((group, di) => {
    const meta = state.plan.dayMeta && state.plan.dayMeta[di];
    const cityTag = meta
      ? `<span class="day-city-tag">${escHtml(meta.cityName)} · 当地第 ${meta.dayInCity} 天</span>`
      : '';
    return `
    <div class="day-block">
      <h4>Day ${di + 1} ${cityTag} · ${group.reduce((s, spot) => s + spot.hours, 0)} 小时</h4>
      ${group.length ? group.map((spot, si) => {
        const explains = explainSpotForPeople(spot, state.people);
        const best = explains.length ? explains.sort((a, b) => b.score - a.score)[0] : null;
        return `<div class="spot-item">
          <span class="spot-dot">${si + 1}</span>
          <div><span class="spot-name">${escHtml(spot.name)}</span> <span class="spot-meta">${CATEGORY_LABEL[spot.cat]} · ${spot.hours}h${meta ? ` · ${spot.cityName}` : ''}</span>
          <div class="spot-why">${spot.desc}${best ? ` · 最契合${best.name}（${best.score}分）` : ''}</div></div>
        </div>`;
      }).join('') : '<div class="hint-text" style="margin:0">这天留白，可以自由活动或用来赶路。</div>'}
    </div>`;
  }).join('');

  updateMemorySpotOptions();
}

// 多城路线：先给一条行程链，再一城一张手绘图
function renderRoutePanels(plan, records) {
  const cityPlans = plan.cityPlans || [{
    cityKey: primaryCityKey(),
    cityName: CITIES[primaryCityKey()]?.name || '',
    days: stopDays(),
    spots: plan.selected || []
  }];
  const strip = cityPlans.map((c, i) =>
    `<span class="cs-city"><b>${i + 1}</b> ${escHtml(c.cityName)}<span class="dt">${c.days} 天</span></span>`
  ).join('<span class="cs-arrow">→</span>');
  const panels = cityPlans.map(c => renderRoutePanel(c, records)).join('');
  return `<div class="chain-strip">${strip}<span class="cs-total">${plan.selected.length} 个地点 · 计划 ${plan.totalHours || plan.selected.reduce((s, x) => s + x.hours, 0)} 小时</span></div>
    <div class="route-panels">${panels}</div>`;
}

function renderRoutePanel(cityPlan, records) {
  const spots = cityPlan.spots || [];
  const w = 320, h = 190, pad = 24;
  const done = id => !!(records && records[id] && records[id].done);
  const px = s => pad + s.x / 100 * (w - pad * 2);
  const py = s => pad + s.y / 100 * (h - pad * 2);
  const path = spots.map((s, i) => `${i === 0 ? 'M' : 'L'} ${px(s).toFixed(1)} ${py(s).toFixed(1)}`).join(' ');
  const head = `<div class="route-panel-head"><b>${escHtml(cityPlan.cityName)}</b><span>${spots.length} 个地点</span></div>`;

  if (!spots.length) {
    return `<div class="route-panel">${head}<div class="hint-text" style="padding:8px 6px;margin:0">这座城市没有被排进景点。</div></div>`;
  }

  // 图上的编号对应下方文字清单，避免小图里标签互相压住
  const legend = `<div class="route-legend">${spots.map((s, i) =>
    `<span class="${done(s.id) ? 'is-done' : ''}"><i>${i + 1}</i>${escHtml(s.name)}</span>`).join('')}</div>`;

  return `<div class="route-panel">${head}
    <svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escHtml(cityPlan.cityName)}手账风路线示意图">
      <rect x="0" y="0" width="${w}" height="${h}" fill="#fdfaf3" rx="8"/>
      <g stroke="#e9e0cd" stroke-width="1">
        ${[48, 96, 144].map(y => `<line x1="10" y1="${y}" x2="${w - 10}" y2="${y}"/>`).join('')}
        ${[80, 160, 240].map(x => `<line x1="${x}" y1="10" x2="${x}" y2="${h - 10}"/>`).join('')}
      </g>
      <path d="${path}" fill="none" stroke="#b5563f" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
      ${spots.map((s, i) => {
        const isDone = done(s.id);
        return `<g>
          <circle cx="${px(s)}" cy="${py(s)}" r="12" fill="${isDone ? '#5b8068' : '#fff'}" stroke="${isDone ? '#5b8068' : CATEGORY_COLOR[s.cat]}" stroke-width="2.2"/>
          <text x="${px(s)}" y="${py(s) + 3.8}" text-anchor="middle" font-size="10" font-weight="700" fill="${isDone ? '#fff' : CATEGORY_COLOR[s.cat]}">${isDone ? '✓' : i + 1}</text>
        </g>`;
      }).join('')}
    </svg>
    ${legend}
  </div>`;
}

// ---------- 阶段二：推荐 ----------
function renderStyleChips() {
  $('styleChips').innerHTML = STYLE_GROUPS.map(group => `
    <div class="chip-group">
      <div class="chip-group-label">${group.label}</div>
      <div class="chips">
        ${group.tags.map(tag => {
          const order = state.styles.indexOf(tag);
          const on = order >= 0;
          return `<button type="button" class="chip ${on ? 'is-on' : ''}" data-tag="${tag}" data-order="${order}">${tag}${on && order === 0 ? '<i class="chip-main">主</i>' : ''}</button>`;
        }).join('')}
      </div>
    </div>`).join('');
}

function renderTasteChips() {
  $('tasteChips').innerHTML = TASTE_GROUPS.map(group => `
    <div class="chip-group">
      <div class="chip-group-label">${group.label}<span class="group-hint">${group.hint || ''}</span></div>
      <div class="chips">
        ${group.options.map(opt => `
          <button type="button" class="chip ${state.tastes.includes(opt.tag) ? 'is-on' : ''}"
            data-tag="${opt.tag}" title="${opt.desc || ''}">${opt.tag}</button>`).join('')}
      </div>
    </div>`).join('');
}

function renderAvoidChips() {
  $('avoidChips').innerHTML = DIET_AVOID.map(item => `
    <button type="button" class="chip chip-warn ${state.avoidTags.includes(item.tag) ? 'is-on' : ''}"
      data-tag="${item.tag}">${item.tag}</button>`).join('');
}

function renderWardrobeGrid() {
  $('wardrobeGrid').innerHTML = state.wardrobe.map(item => `
    <div class="wardrobe-item">
      ${item.image ? `<img src="${item.image}" alt="${item.name}">` : '<div class="oc-placeholder">衣</div>'}
      <div class="wi-name">${item.name}</div>
      <div class="wi-meta">${SCENE_LABEL[item.scene] || '通用'}</div>
      <button class="btn-danger remove-wardrobe" data-id="${item.id}" type="button">×</button>
    </div>`).join('') || '<p class="hint-text">衣橱还是空的，上传几件常穿的衣服吧。</p>';
}

function renderPrepCities() {
  ensureStops();
  const current = $('prepCitySelect').value;
  $('prepCitySelect').innerHTML = state.stops.map(stop => {
    const city = CITIES[stop.cityKey];
    return city ? `<option value="${stop.cityKey}">${escHtml(city.name)}（${stop.days} 天）</option>` : '';
  }).join('');
  $('prepCitySelect').value = state.stops.some(s => s.cityKey === current) ? current : primaryCityKey();
}

function runRecommend() {
  ensureStops();
  const cityKey = $('prepCitySelect').value || primaryCityKey();
  const season = $('seasonSelect').value;
  const city = CITIES[cityKey];
  if (!city) return;
  const scenes = city.scenes;
  const styles = state.styles.length ? state.styles : ['休闲'];

  const outfit = recommendOutfit({ cityKey, season, scenes, styles, wardrobe: state.wardrobe });
  const food = recommendFood({ cityKey, tasteTags: state.tastes, avoidTags: state.avoidTags, scenes });

  $('outfitClimate').textContent = `${city.name} · ${outfit.climate} · 行程场景：${scenes.slice(0, 2).join('、')}`;
  $('outfitSceneTag').textContent = outfit.sceneText ? `场景：${outfit.sceneText}` : '按气候推荐';

  $('outfitResult').innerHTML = outfit.items.map(item => `
    <div class="outfit-card">
      ${item.image ? `<img src="${item.image}" alt="${item.name}">` : `<div class="oc-placeholder">${item.slotLabel}</div>`}
      <div class="oc-slot">${item.slotLabel}</div>
      <div class="oc-name">${item.name}</div>
      <div class="oc-tags">${(item.styles || []).slice(0, 2).map(s => `<span>${s}</span>`).join('')}</div>
      <div class="oc-source">${item.source === '我的衣橱' ? '来自我的衣橱' : '建议添置 · ' + item.color}</div>
    </div>`).join('');

  $('outfitNotes').innerHTML = `
    <div class="notes-title">搭配说明</div>
    <ul class="notes-list">${outfit.notes.map(n => `<li>${n}</li>`).join('')}</ul>`;

  $('foodHint').textContent = food.sparse
    ? `忌口下仅 ${food.available} 道可选`
    : (state.tastes.length ? `${state.tastes.length} 项口味偏好已应用` : '按地方特色推荐');
  $('foodResult').innerHTML = food.items.map(item => `
    <div class="food-item">
      <div class="food-main">
        <div class="food-name">${item.name}</div>
        <div class="food-desc">${item.desc}</div>
        <div class="food-meta">
          ${item.tags.map(t => `<span class="food-tag ${item.hitTags && item.hitTags.includes(t) ? 'is-hit' : ''}">${t}</span>`).join('')}
        </div>
        <div class="food-reason">${item.reason}</div>
      </div>
      <div class="food-price">${item.price}</div>
    </div>`).join('') || '<div class="empty-state">当前忌口条件下没有合适的菜品，试着放宽一项。</div>';

  renderPackingList(season, styles);
}

// 跨城打包清单：把每座城的推荐合并去重，标注"哪座城需要"
const SLOT_ORDER = ['上装', '下装', '外套', '鞋履', '配饰'];

function renderPackingList(season, styles) {
  const perCity = state.stops.map(stop => {
    const city = CITIES[stop.cityKey];
    if (!city) return null;
    const outfit = recommendOutfit({ cityKey: stop.cityKey, season, scenes: city.scenes, styles, wardrobe: state.wardrobe });
    return { name: city.name, climate: outfit.climate, items: outfit.items };
  }).filter(Boolean);

  const merged = new Map();
  perCity.forEach(cityPlan => {
    cityPlan.items.forEach(item => {
      const key = `${item.slotLabel}|${item.name}`;
      if (!merged.has(key)) {
        merged.set(key, { name: item.name, slotLabel: item.slotLabel, cities: [], source: item.source });
      }
      const rec = merged.get(key);
      if (!rec.cities.includes(cityPlan.name)) rec.cities.push(cityPlan.name);
    });
  });

  const total = merged.size;
  $('packingTag').textContent = perCity.length > 1 ? `${perCity.length} 城合并 · ${total} 件` : `${total} 件`;

  const groups = SLOT_ORDER.map(slot => {
    const items = [...merged.values()].filter(x => x.slotLabel === slot);
    if (!items.length) return '';
    return `<div class="packing-group">
      <h5>${slot}<span>${items.length} 件</span></h5>
      <div class="packing-items">
        ${items.map(item => {
          const tagText = perCity.length > 1
            ? (item.cities.length === perCity.length ? '全程' : item.cities.join('·'))
            : '';
          return `<span class="packing-item">${escHtml(item.name)}${tagText ? `<em>${escHtml(tagText)}</em>` : ''}</span>`;
        }).join('')}
      </div>
    </div>`;
  }).join('');

  const climates = [...new Set(perCity.map(c => c.climate))];
  const climateNote = perCity.length > 1
    ? `<div class="chain-summary">${perCity.map(c => `<b>${escHtml(c.name)}</b> ${escHtml(c.climate)}`).join(' ｜ ')}
        ${climates.length > 1 ? '<br>各城气候不同，优先带"能一层层加"的衣服：薄内搭 + 一件外套，比带两套厚衣服更省行李。' : '<br>几座城气候接近，同一套衣服可以穿完全程。'}</div>`
    : '';

  $('packingList').innerHTML = climateNote + (groups || '<div class="empty-state">还没有可打包的单品。</div>');
}


// ---------- 阶段三：旅途中 ----------
function currentDaySpots() {
  if (!state.plan || !Array.isArray(state.plan.dayGroups)) return [];
  return state.plan.dayGroups[state.ontripDay] || [];
}

function isChecked(id) {
  return !!(state.checkinRecords[id] && state.checkinRecords[id].done);
}

function renderOntrip() {
  const plan = state.plan;
  const hasPlan = !!(plan && Array.isArray(plan.selected) && plan.selected.length);

  $('ontripEmpty').hidden = hasPlan;
  if (!hasPlan) {
    $('dayTabs').innerHTML = '';
    $('nextStop').innerHTML = '';
    $('checkinList').innerHTML = '';
    $('ontripStats').innerHTML = '<div class="empty-state">生成行程后这里会显示打卡进度、花费与剩余时间。</div>';
    $('ontripTimeline').innerHTML = '<div class="empty-state">生成行程后显示。</div>';
    $('ontripRoute').innerHTML = '<div class="empty-state">生成行程后显示。</div>';
    $('replanResult').innerHTML = '';
    renderNotes();
    return;
  }

  renderOntripStats();
  renderDayTabs();
  renderNextStop();
  renderCheckins();
  renderTimeline();
  renderNotes();
  $('ontripRoute').innerHTML = renderRoutePanels(plan, state.checkinRecords);
}

function renderOntripStats() {
  const st = calcStats({
    plan: state.plan,
    dayGroups: state.plan.dayGroups,
    records: state.checkinRecords,
    days: Number($('daysInput').value) || 2,
    hoursPerDay: Number($('hoursInput').value) || 8
  });

  $('ontripStats').innerHTML = `
    <div class="stat-card">
      <div class="stat-label">打卡进度</div>
      <div class="stat-value">${st.done}<span class="stat-unit">/ ${st.total}</span></div>
      <div class="stat-bar"><i style="width:${st.pct}%"></i></div>
    </div>
    <div class="stat-card">
      <div class="stat-label">已游玩时长</div>
      <div class="stat-value">${st.playedHours}<span class="stat-unit">小时</span></div>
      <div class="stat-sub">计划共 ${st.plannedHours} 小时</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">已记录花费</div>
      <div class="stat-value">¥${st.cost}</div>
      <div class="stat-sub">打卡时填写即自动累计</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">剩余可用时间</div>
      <div class="stat-value">${st.remainingHours}<span class="stat-unit">小时</span></div>
      <div class="stat-sub">总预算 ${st.budgetHours} 小时</div>
    </div>`;
}

function renderDayTabs() {
  const groups = state.plan.dayGroups || [];
  const meta = state.plan.dayMeta || [];
  $('dayTabs').innerHTML = groups.map((group, i) => {
    const doneN = group.filter(s => isChecked(s.id)).length;
    const cityName = meta[i] ? meta[i].cityName : '';
    const multi = (state.plan.cityPlans || []).length > 1;
    return `<button class="day-tab ${i === state.ontripDay ? 'is-active' : ''}" data-day="${i}" type="button">
      ${multi && cityName ? `<span class="dt-city">${escHtml(cityName)}</span>` : ''}
      <b>第 ${i + 1} 天</b>
      <span>${doneN}/${group.length} 已打卡</span>
    </button>`;
  }).join('');
  const cur = groups[state.ontripDay] || [];
  const curMeta = meta[state.ontripDay];
  $('dayTag').textContent = curMeta
    ? `第 ${state.ontripDay + 1} 天 · ${curMeta.cityName}（当地第 ${curMeta.dayInCity} 天） · ${cur.length} 个地点`
    : `第 ${state.ontripDay + 1} 天 · ${cur.length} 个地点`;
}

function renderNextStop() {
  const spots = currentDaySpots();
  const idx = spots.findIndex(s => !isChecked(s.id));
  if (!spots.length) {
    $('nextStop').innerHTML = '<div class="next-stop is-done"><div class="ns-badge">空</div><div class="ns-body"><div class="ns-name">这一天没有安排</div><p class="ns-desc">换个日期看看，或者用右侧「重排剩余行程」补上几个点。</p></div></div>';
    return;
  }
  if (idx < 0) {
    $('nextStop').innerHTML = `<div class="next-stop is-done">
      <div class="ns-badge">✓</div>
      <div class="ns-body">
        <div class="ns-name">这一天的点全部打卡完成</div>
        <p class="ns-desc">去「旅行后」把照片和文字装进胶囊，这趟就算走完整了。</p>
      </div>
    </div>`;
    return;
  }

  const next = spots[idx];
  const timeline = buildTimeline(spots)[idx];
  $('nextStop').innerHTML = `
    <div class="next-stop">
      <div class="ns-badge">下一站</div>
      <div class="ns-body">
        <div class="ns-name">${next.name}</div>
        <div class="ns-meta">${CATEGORY_LABEL[next.cat]} · 建议停留 ${next.hours} 小时 · 预计 ${timeline.arriveText} 到</div>
        <p class="ns-desc">${next.desc || ''}</p>
      </div>
      <button class="btn btn-primary btn-sm ns-btn" data-checkin="${next.id}" type="button">到此一游</button>
    </div>`;
}

function renderCheckins() {
  const spots = currentDaySpots();
  if (!spots.length) {
    $('checkinList').innerHTML = '';
    return;
  }
  $('checkinList').innerHTML = spots.map((spot, i) => {
    const rec = state.checkinRecords[spot.id] || {};
    const done = !!rec.done;
    return `
      <div class="checkin-item ${done ? 'done' : ''}" data-id="${spot.id}">
        <button class="ci-check" type="button" data-checkin="${spot.id}" aria-label="打卡"></button>
        <div class="ci-body">
          <div class="ci-title">
            <span class="ci-index">${i + 1}</span>
            <span class="ci-name">${spot.name}</span>
            <span class="ci-cat">${CATEGORY_LABEL[spot.cat]}</span>
            <span class="ci-hours">${spot.hours}h</span>
          </div>
          <div class="ci-desc">${spot.desc || ''}</div>
          ${done ? `
            <div class="ci-record">
              <label class="ci-field">花费 ¥
                <input class="ci-cost" type="number" min="0" step="1" data-id="${spot.id}" placeholder="0" value="${rec.cost === '' || rec.cost == null ? '' : escHtml(String(rec.cost))}">
              </label>
              <div class="ci-moods">
                ${MOODS.map(m => `<button class="mood-chip ${rec.mood === m ? 'is-on' : ''}" data-mood="${m}" data-id="${spot.id}" type="button">${m}</button>`).join('')}
              </div>
              <input class="ci-note" type="text" data-id="${spot.id}" placeholder="一句话回忆，如：风很大，但很好看" value="${escHtml(rec.note || '')}">
            </div>` : ''}
        </div>
      </div>`;
  }).join('');
}

function renderTimeline() {
  const spots = currentDaySpots();
  if (!spots.length) {
    $('ontripTimeline').innerHTML = '<div class="empty-state">这一天没有安排。</div>';
    return;
  }
  const items = buildTimeline(spots);
  $('ontripTimeline').innerHTML = items.map(t => `
    <div class="tl-item ${isChecked(t.spot.id) ? 'done' : ''}">
      <div class="tl-time">${t.arriveText}<span>${t.leaveText}</span></div>
      <div class="tl-dot"></div>
      <div class="tl-body">
        <div class="tl-name">${t.spot.name}</div>
        <div class="tl-meta">${CATEGORY_LABEL[t.spot.cat]} · ${t.spot.hours}h</div>
      </div>
    </div>`).join('');
}

function renderNotes() {
  $('noteCount').textContent = state.notes.length;
  if (!state.notes.length) {
    $('noteList').innerHTML = '<p class="hint-text">还没有记录。路上想到什么就写一句。</p>';
    return;
  }
  $('noteList').innerHTML = state.notes.slice().reverse().map(n => `
    <div class="note-item">
      <div class="note-head">
        <span>${n.clock || ''}</span>
        <button class="note-del" data-id="${n.id}" type="button" title="删除">×</button>
      </div>
      <p>${escHtml(n.text)}</p>
    </div>`).join('');
}

async function runReplan() {
  const hours = Number($('remainHours').value) || 4;
  const curMeta = state.plan.dayMeta && state.plan.dayMeta[state.ontripDay];
  const unchecked = (state.plan.selected || []).filter(s => !isChecked(s.id));
  // 人不可能同时在两座城：优先只重排"当下这座城"的剩余景点
  const sameCity = curMeta ? unchecked.filter(s => s.cityKey === curMeta.cityKey) : [];
  const remain = sameCity.length ? sameCity : unchecked;
  if (!remain.length) {
    $('replanResult').innerHTML = '<div class="empty-state">所有地点都打卡了，没有可重排的行程。</div>';
    return;
  }

  // 已经玩过的必去点不该在"剩余半天"里再罚一次分，只保留还没去的必去项
  const peopleForRemain = state.people.map(p => ({
    ...p,
    musts: (p.musts || []).filter(id => remain.some(s => s.id === id))
  }));

  const r = replanRemaining({
    remainingSpots: remain,
    remainingHours: hours,
    people: peopleForRemain
  });

  if (!r.selected.length) {
    $('replanResult').innerHTML = `<div class="empty-state">${hours} 小时内排不下任何一个剩余地点，试着放宽时长。</div>`;
    return;
  }

  const beforeHours = remain.reduce((s, x) => s + x.hours, 0);
  const beforeEval = state.plan.evaluation;
  const ordered = orderSpotsByCity(r.selected);

  $('replanResult').innerHTML = `
    <div class="replan-card">
      <div class="rp-head">按 ${hours} 小时重排的结果${curMeta ? ` · 只在${escHtml(curMeta.cityName)}的剩余地点里挑` : ''}</div>
      <ol class="rp-list">
        ${ordered.map(s => `<li><span>${escHtml(s.name)}</span><em>${s.hours}h</em></li>`).join('')}
      </ol>
      <div class="rp-stat">
        <span>总时长 <b>${r.hours}h</b></span>
        <span>最低满意度 <b>${r.evaluation.minSat}</b></span>
        <span>成员差距 <b>${r.evaluation.spread}</b></span>
      </div>
      ${r.dropped.length ? `<div class="rp-drop">本次先放下：${r.dropped.map(s => s.name).join('、')}</div>` : '<div class="rp-drop">剩余地点都能排进去。</div>'}
      <div class="rp-note">原剩余 ${remain.length} 个地点共 ${Math.round(beforeHours * 10) / 10} 小时，全天方案最低满意度 ${beforeEval.minSat}。算法在时间上限内重新搜索，优先保证"最不满意的人也过得去"。</div>
    </div>`;
}

// ---------- 阶段四：记忆胶囊 ----------
function updateMemorySpotOptions() {
  const spots = state.plan ? state.plan.selected : [];
  if (!spots.length) {
    $('memorySpot').innerHTML = '<option value="">（暂无关联地点）</option>';
    return;
  }
  if ((state.plan.cityPlans || []).length <= 1) {
    $('memorySpot').innerHTML = spots.map(s => `<option value="${s.id}">${escHtml(s.name)}</option>`).join('');
    return;
  }
  $('memorySpot').innerHTML = (state.plan.cityPlans || []).map(c => `
    <optgroup label="${escHtml(c.cityName)}">
      ${c.spots.map(s => `<option value="${s.id}">${escHtml(s.name)}</option>`).join('')}
    </optgroup>`).join('');
}

function renderMemoryTimeline() {
  if (!state.memories.length) {
    $('memoryTimeline').innerHTML = '<div class="empty-state memory-empty">还没有记忆。上传一张照片，把这一刻装进胶囊。</div>';
    return;
  }
  const sorted = state.memories.slice().sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  $('memoryTimeline').innerHTML = sorted.map(m => `
    <div class="memory-card">
      ${m.image ? `<img src="${m.image}" alt="${m.caption}">` : ''}
      <div class="mc-body">
        <div class="mc-caption">${m.caption || '一段没有文字的记忆'}</div>
        <div class="mc-meta"><span>${m.date || ''}</span><span>${m.spotName || ''}</span></div>
      </div>
    </div>`).join('');
}

function renderJournal() {
  const trip = state.currentTrip;
  ensureStops();
  const cityNames = state.stops.map(s => CITIES[s.cityKey]?.name).filter(Boolean).join(' · ');
  const spotCount = state.plan ? state.plan.selected.length : 0;
  $('journalContent').innerHTML = `
    <div class="journal-header">
      <h3>${escHtml(trip.name)} · 旅行手账</h3>
      <p>${escHtml(cityNames)} · ${stopDays()} 天 · ${spotCount} 个地点 · ${new Date().toLocaleDateString('zh-CN')}</p>
    </div>
    <div class="journal-grid">
      ${state.memories.length
        ? state.memories.map(m => `
          <div class="journal-photo">
            ${m.image ? `<img src="${m.image}" alt="${escHtml(m.caption || '')}">` : ''}
            <p>${escHtml(m.caption || '')}<br><span style="color:#9b9386">${escHtml(m.date || '')} ${escHtml(m.spotName || '')}</span></p>
          </div>`).join('')
        : '<p style="grid-column:1/-1;text-align:center;color:#9b9386">还没有照片可以放进手账。</p>'}
    </div>`;
  $('journalPanel').style.display = 'block';
  if ($('journalPanel').scrollIntoView) {
    $('journalPanel').scrollIntoView({ behavior: 'smooth' });
  }
}

// ---------- 事件绑定 ----------
function bindEvents() {
  // ---- 自定义目的地编辑器 ----
  $('closeCityEditor').addEventListener('click', closeCityEditor);
  $('cityEditor').addEventListener('click', e => {
    if (e.target === $('cityEditor')) closeCityEditor();
  });
  $('newCityBtn').addEventListener('click', () => {
    state.pendingAddCity = true;
    state.regionTouched = false;
    loadCityDataIntoEditor(blankCity('', ''), null);
    $('saveCityBtn').textContent = '保存并加入行程';
    setEditorStatus('新建目的地：填好名字、粘几个景点名就够了');
    const body = $('cityEditor').querySelector('.editor-body');
    if (body) body.scrollTop = 0;
    if ($('ceName').focus) $('ceName').focus();
  });
  $('copyTemplateBtn').addEventListener('click', () => {
    const key = $('templateCitySelect').value;
    const src = CITIES[key];
    if (!src) return;
    const copy = JSON.parse(JSON.stringify(src));
    copy.name = src.name + '（副本）';
    loadCityDataIntoEditor(copy, null);
    setEditorStatus(`已复制「${src.name}」的景点与美食，可自由修改`);
  });
  $('ceRegion').addEventListener('change', () => {
    const fields = ['ceSpring', 'ceSummer', 'ceAutumn', 'ceWinter'];
    if (fields.every(id => !$(id).value.trim() || $(id).value.trim() === '待填写')) {
      const climate = guessClimate($('ceRegion').value);
      fields.forEach(id => { $(id).value = climate[id.replace('ce', '').toLowerCase()]; });
      setEditorStatus('已按区域填入参考气候，可手动修改');
    }
  });
  $('customCityList').addEventListener('click', e => {
    const del = e.target.dataset.del;
    if (del) {
      state.editingCity = del;
      deleteEditorCity();
      return;
    }
    const item = e.target.closest('.city-item');
    if (item && CITIES[item.dataset.key]) loadCityDataIntoEditor(CITIES[item.dataset.key], item.dataset.key);
  });
  $('addSpotBtn').addEventListener('click', () => {
    const spot = blankSpot(state.editingCity || 'u');
    spot.name = '';
    clearEditorEmpty('spot');
    $('spotEditorList').insertAdjacentHTML('beforeend', spotRowHTML(spot));
    updateEditorCounts();
    const rows = $('spotEditorList').querySelectorAll('.editor-row');
    const last = rows[rows.length - 1];
    if (last && last.querySelector('.s-name')) last.querySelector('.s-name').focus();
  });
  $('addFoodBtn').addEventListener('click', () => {
    clearEditorEmpty('food');
    $('foodEditorList').insertAdjacentHTML('beforeend', foodRowHTML(blankFood()));
    updateEditorCounts();
  });

  // 一次粘一批景点名：一行一个，或用逗号/顿号/分号分隔
  $('spotBatchBtn').addEventListener('click', () => {
    if (!addSpotsFromBatch()) {
      setEditorStatus('先把景点名粘到上面的框里，一行一个就行', true);
      $('spotBatch').focus();
    }
  });

  // 粘完不打字也会自动认出来：省掉"还要再点一下生成景点"这一步，
  // 之前用户就是粘了名字没点按钮，然后被页脚一句"还差 2 个景点"拦在门外。
  // 只在粘贴、失焦、保存这三处触发，不在打字过程中抢跑（否则输入法打到一半就被切成行）。
  // 这里不加"已经有行就跳过"的判断：往已有的列表里补景点同样要认，重名在函数里会去重。
  $('spotBatch').addEventListener('paste', () => {
    setTimeout(() => addSpotsFromBatch({ quiet: true }), 60);
  });
  $('spotBatch').addEventListener('blur', () => {
    addSpotsFromBatch({ quiet: true });
  });

  // 输入城市名时顺手猜区域（用户自己改过就不再覆盖）
  $('ceName').addEventListener('input', () => {
    if (state.regionTouched) return;
    const region = guessRegion($('ceName').value);
    if (region) $('ceRegion').value = region;
  });
  $('ceRegion').addEventListener('change', () => { state.regionTouched = true; });

  // 输入景点名时自动补类别与建议时长；用户自己改过就不再覆盖
  $('spotEditorList').addEventListener('input', e => {
    const nameInput = e.target.closest('.s-name');
    if (!nameInput) return;
    const row = nameInput.closest('.editor-row');
    const sel = row.querySelector('.s-cat');
    const hoursInput = row.querySelector('.s-hours');
    if (sel && sel.dataset.manual !== '1') sel.value = guessCategory(nameInput.value.trim());
    if (hoursInput && hoursInput.dataset.manual !== '1') {
      hoursInput.value = CAT_HOURS[sel ? sel.value : 'culture'] || 2;
    }
  });
  $('spotEditorList').addEventListener('change', e => {
    if (e.target.classList.contains('s-cat')) {
      e.target.dataset.manual = '1';
      const hoursInput = e.target.closest('.editor-row').querySelector('.s-hours');
      if (hoursInput && hoursInput.dataset.manual !== '1') {
        hoursInput.value = CAT_HOURS[e.target.value] || 2;
      }
    }
    if (e.target.classList.contains('s-hours')) e.target.dataset.manual = '1';
  });
  $('spotEditorList').addEventListener('click', e => {
    if (e.target.classList.contains('row-del')) {
      e.target.closest('.editor-row').remove();
      renderEditorEmptyStates();
      updateEditorCounts();
    }
  });
  $('foodEditorList').addEventListener('click', e => {
    if (e.target.classList.contains('row-del')) {
      e.target.closest('.editor-row').remove();
      renderEditorEmptyStates();
      updateEditorCounts();
    }
  });
  $('extractBtn').addEventListener('click', runExtract);
  $('addExtractedBtn').addEventListener('click', addExtracted);
  $('saveCityBtn').addEventListener('click', saveEditorCity);
  $('deleteCityBtn').addEventListener('click', deleteEditorCity);
  $('exportCityBtn').addEventListener('click', exportCityJSON);
  $('importCityBtn').addEventListener('click', () => $('importCityFile').click());
  $('importCityFile').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (file) await importCityJSON(file);
    e.target.value = '';
  });

  document.querySelectorAll('.stage-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.stage-tab').forEach(t => t.classList.toggle('is-active', t === tab));
      document.querySelectorAll('.stage').forEach(s => s.classList.toggle('is-active', s.id === `stage-${tab.dataset.stage}`));
    });
  });

  $('newTripBtn').addEventListener('click', async () => {
    const name = prompt('给这段旅程起个名字：', `我的第${state.trips.length + 1}次旅行`);
    if (!name) return;
    const trip = {
      id: uid('trip'),
      name,
      stops: [{ cityKey: 'hangzhou', days: 2 }],
      cityKey: 'hangzhou',
      days: 2,
      createdAt: new Date().toISOString()
    };
    await trips.save(trip);
    state.trips.push(trip);
    renderTripSelect();
    await selectTrip(trip.id);
  });

  $('tripSelect').addEventListener('change', e => selectTrip(e.target.value));

  // ---- 目的地组合框：搜索 / 点一下加入 / 现场新建 ----
  const citySearch = $('citySearch');
  // 点选项时别让输入框先失焦，否则下拉会先关掉、click 落空
  $('cityOptions').addEventListener('mousedown', e => e.preventDefault());
  // 框里如果还留着"上一座城的名字"（城市库里查得到），再次展开就清掉，
  // 免得出现"框里写着巴黎、下面列着全部城市"这种对不上的画面；
  // 用户自己敲了一半的搜索词则保留，展开后继续按它过滤。
  const clearIfPicked = () => {
    const v = citySearch.value.trim();
    if (v && Object.values(CITIES).some(c => c.name === v)) citySearch.value = '';
  };
  citySearch.addEventListener('focus', () => {
    clearIfPicked();
    openCityCombo(true);
  });
  // 选完一座城列表就收起来了，但焦点还在输入框里，再点一次不会再触发 focus——
  // 所以单独补一个 click：列表关着就重新展开，否则用户会以为"点不动了"
  citySearch.addEventListener('click', () => {
    if ($('cityOptions').hidden) {
      clearIfPicked();
      openCityCombo(true);
    }
  });
  citySearch.addEventListener('input', () => {
    openCityCombo(true);
  });
  citySearch.addEventListener('keydown', e => {
    const box = $('cityOptions');
    const items = [...box.querySelectorAll('.combo-item[data-key]')];
    const cursor = box.querySelector('.combo-item.is-cursor');
    if (e.key === 'Escape') { closeCityCombo(); citySearch.blur(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (box.hidden) { openCityCombo(false); return; }
      if (!items.length) return;
      let idx = cursor ? items.indexOf(cursor) : -1;
      idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach(el => el.classList.remove('is-cursor'));
      items[idx].classList.add('is-cursor');
      items[idx].scrollIntoView({ block: 'nearest' });
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const typed = citySearch.value.trim();
      if (cursor) { pickCityFromCombo(cursor.dataset.key); return; }
      const exact = Object.keys(CITIES).find(key => CITIES[key].name === typed);
      if (exact) { pickCityFromCombo(exact); return; }
      if (items.length) { pickCityFromCombo(items[0].dataset.key); return; }
      if (typed) openCityEditor(null, typed, { addToChain: true });
    }
  });
  $('citySearchToggle').addEventListener('click', () => {
    if ($('cityOptions').hidden) { citySearch.focus(); openCityCombo(false); }
    else closeCityCombo();
  });
  // 行程链下面的「＋ 添加城市」：给一个叫"添加"的按钮，别指望大家猜到要往搜索框里打字
  if ($('addStopBtn')) {
    $('addStopBtn').addEventListener('click', e => {
      // 不挡住冒泡的话，刚展开就被 document 上的"点外部收起"逻辑关掉
      e.stopPropagation();
      citySearch.value = '';
      citySearch.focus();
      openCityCombo(false);
      citySearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
  $('cityOptions').addEventListener('click', e => {
    const item = e.target.closest('.combo-item');
    if (!item) return;
    if (item.dataset.create) { openCityEditor(null, citySearch.value.trim(), { addToChain: true }); return; }
    if (item.dataset.manage) { openCityEditor(null); return; }
    if (item.dataset.key) pickCityFromCombo(item.dataset.key);
  });
  document.addEventListener('click', e => {
    if (!$('cityCombo').contains(e.target)) closeCityCombo();
  });

  $('cityChain').addEventListener('click', e => {
    const del = e.target.closest('[data-del]');
    if (del) { removeStopAt(Number(del.dataset.del)); return; }
    const up = e.target.closest('[data-up]');
    if (up) { moveStopUp(Number(up.dataset.up)); return; }
    const step = e.target.closest('[data-days]');
    if (step) {
      const row = step.closest('.city-stop');
      stepStopDays(Number(row.dataset.idx), Number(step.dataset.days));
    }
  });

  // 总天数：手动改总数时在各城间均分
  $('daysInput').addEventListener('change', async () => {
    ensureStops();
    const total = Math.max(1, Math.min(14, Number($('daysInput').value) || 1));
    const fixed = Math.max(state.stops.length, total);
    $('daysInput').value = fixed;
    redistributeDays(fixed);
    resetPlanForStops();
    renderCityChain();
    renderClimate();
    await saveTrip();
  });

  $('hoursInput').addEventListener('change', async () => {
    renderCityChain();
    renderOntripStats();
    await saveTrip();
  });

  $('prepCitySelect').addEventListener('change', () => {
    if ($('outfitResult').children.length) runRecommend();
  });

  $('addPersonBtn').addEventListener('click', () => {
    state.people.push({
      name: `同行者${state.people.length + 1}`,
      interests: Object.fromEntries(INTERESTS.map(c => [c, 5])),
      musts: []
    });
    renderPeople();
  });

  $('peopleList').addEventListener('click', e => {
    if (e.target.classList.contains('remove-person')) {
      const i = Number(e.target.dataset.index);
      state.people.splice(i, 1);
      renderPeople();
      return;
    }
    if (e.target.classList.contains('must-chip')) {
      const pi = Number(e.target.dataset.index);
      const spot = e.target.dataset.spot;
      const musts = state.people[pi].musts;
      const idx = musts.indexOf(spot);
      if (idx >= 0) musts.splice(idx, 1); else musts.push(spot);
      e.target.classList.toggle('is-on');
      state.people = collectPeople();
      saveTrip();
    }
  });

  $('planBtn').addEventListener('click', async () => {
    state.people = collectPeople();
    ensureStops();
    const stops = state.stops.map(s => ({ cityKey: s.cityKey, days: s.days }));
    const maxHoursPerDay = Math.max(4, Math.min(12, Number($('hoursInput').value) || 8));
    $('fairSummary').textContent = '算法计算中…';
    setTimeout(async () => {
      const plan = solveMultiCityPlan({ stops, people: state.people, maxHoursPerDay });
      if (!plan) {
        $('fairSummary').textContent = '无法生成';
        $('fairCompare').innerHTML = '<div class="empty-state">至少需要一座目的地和一位同行者。</div>';
        return;
      }
      state.plan = plan;
      state.majority = solveMultiCityMajority({ stops, people: state.people, maxHoursPerDay });
      state.checkinRecords = {};
      state.ontripDay = 0;
      await saveTrip();
      renderCurrentPlan();
      renderOntrip();
      updateMemorySpotOptions();
    }, 30);
  });

  $('styleChips').addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const tag = btn.dataset.tag;
    const i = state.styles.indexOf(tag);
    if (i >= 0) state.styles.splice(i, 1);
    else if (state.styles.length < 3) state.styles.push(tag);
    renderStyleChips();
  });

  $('tasteChips').addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const tag = btn.dataset.tag;
    const i = state.tastes.indexOf(tag);
    if (i >= 0) state.tastes.splice(i, 1); else state.tastes.push(tag);
    renderTasteChips();
  });

  $('avoidChips').addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const tag = btn.dataset.tag;
    const i = state.avoidTags.indexOf(tag);
    if (i >= 0) state.avoidTags.splice(i, 1); else state.avoidTags.push(tag);
    renderAvoidChips();
  });

  $('addWardrobeBtn').addEventListener('click', async () => {
    const name = $('wardrobeName').value.trim();
    if (!name) { alert('请填写单品名称'); return; }
    const file = $('wardrobeImage').files[0];
    const item = {
      id: uid('cloth'),
      name,
      slot: $('wardrobeSlot').value,
      warmth: Number($('wardrobeWarmth').value) || 2,
      scene: $('wardrobeScene').value,
      styles: state.styles.length ? state.styles.slice(0, 2) : ['休闲'],
      color: '自定义',
      image: file ? await readFileAsDataURL(file) : null
    };
    await wardrobe.save(item);
    state.wardrobe.push(item);
    $('wardrobeName').value = '';
    $('wardrobeImage').value = '';
    renderWardrobeGrid();
  });

  $('wardrobeGrid').addEventListener('click', async e => {
    if (!e.target.classList.contains('remove-wardrobe')) return;
    const id = e.target.dataset.id;
    await wardrobe.remove(id);
    state.wardrobe = state.wardrobe.filter(item => item.id !== id);
    renderWardrobeGrid();
  });

  $('recommendBtn').addEventListener('click', runRecommend);

  // 打卡：点圆圈或「到此一游」都能切换
  const toggleCheckin = async id => {
    if (!id) return;
    if (isChecked(id)) {
      delete state.checkinRecords[id];
    } else {
      state.checkinRecords[id] = { done: true, cost: '', mood: '', note: '', at: new Date().toISOString() };
    }
    await saveTrip();
    renderOntrip();
  };

  $('checkinList').addEventListener('click', async e => {
    const hit = e.target.closest('[data-checkin]');
    if (hit) {
      await toggleCheckin(hit.dataset.checkin);
      return;
    }
    const mood = e.target.closest('.mood-chip');
    if (mood) {
      const id = mood.dataset.id;
      const rec = state.checkinRecords[id] || { done: true };
      rec.mood = rec.mood === mood.dataset.mood ? '' : mood.dataset.mood;
      state.checkinRecords[id] = rec;
      await saveTrip();
      renderCheckins();
    }
  });

  // 花费与备注在输入时保存，不打断打字
  $('checkinList').addEventListener('input', async e => {
    const el = e.target;
    const id = el.dataset.id;
    if (!id) return;
    if (!el.classList.contains('ci-cost') && !el.classList.contains('ci-note')) return;
    const rec = state.checkinRecords[id] || { done: true };
    if (el.classList.contains('ci-cost')) rec.cost = el.value;
    else rec.note = el.value;
    state.checkinRecords[id] = rec;
    clearTimeout(ontripSaveTimer);
    ontripSaveTimer = setTimeout(() => saveTrip(), 400);
    renderOntripStats();
  });

  $('nextStop').addEventListener('click', async e => {
    const hit = e.target.closest('[data-checkin]');
    if (hit) await toggleCheckin(hit.dataset.checkin);
  });

  $('dayTabs').addEventListener('click', async e => {
    const tab = e.target.closest('.day-tab');
    if (!tab) return;
    state.ontripDay = Number(tab.dataset.day) || 0;
    await saveTrip();
    renderDayTabs();
    renderNextStop();
    renderCheckins();
    renderTimeline();
  });

  $('addNoteBtn').addEventListener('click', async () => {
    const text = $('noteInput').value.trim();
    if (!text) return;
    const now = new Date();
    state.notes.push({
      id: uid('note'),
      text,
      clock: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      at: now.toISOString()
    });
    $('noteInput').value = '';
    await saveTrip();
    renderNotes();
  });

  $('noteInput').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      $('addNoteBtn').click();
    }
  });

  $('noteList').addEventListener('click', async e => {
    const del = e.target.closest('.note-del');
    if (!del) return;
    state.notes = state.notes.filter(n => n.id !== del.dataset.id);
    await saveTrip();
    renderNotes();
  });

  $('remainHours').addEventListener('input', () => {
    $('remainHoursValue').textContent = `${$('remainHours').value} 小时`;
  });

  $('replanBtn').addEventListener('click', runReplan);

  $('closeGuideBtn').addEventListener('click', () => {
    $('guideStrip').hidden = true;
  });

  $('addMemoryBtn').addEventListener('click', async () => {
    const files = [...$('memoryImage').files];
    if (!files.length) { alert('请先选择照片'); return; }
    const spotId = $('memorySpot').value;
    const spot = state.plan?.selected.find(s => s.id === spotId);
    for (const file of files) {
      const memory = {
        id: uid('mem'),
        tripId: state.currentTrip.id,
        image: await readFileAsDataURL(file),
        caption: $('memoryCaption').value.trim(),
        spotId,
        spotName: spot ? spot.name : '',
        date: $('memoryDate').value || new Date().toISOString().slice(0, 10)
      };
      await memories.save(memory);
      state.memories.push(memory);
    }
    $('memoryImage').value = '';
    $('memoryCaption').value = '';
    renderMemoryTimeline();
  });

  $('exportJournalBtn').addEventListener('click', renderJournal);
  $('closeJournalBtn').addEventListener('click', () => {
    $('journalPanel').style.display = 'none';
  });
}

// ---------- 启动 ----------
async function init() {
  try { await loadCustomCities(); } catch (err) { console.warn('自定义目的地加载失败', err); }
  renderCitySelect();
  renderStyleChips();
  renderTasteChips();
  renderAvoidChips();
  bindEvents();
  $('memoryDate').value = new Date().toISOString().slice(0, 10);
  $('remainHoursValue').textContent = `${$('remainHours').value} 小时`;
  await loadTrips();
  noteStorageMode();
}

// ---------- 存储降级提示 ----------
// 有些窗口（沙箱预览、无痕模式）会直接禁掉 IndexedDB，报
// "access to the Indexed Database API is denied in this context"。
// store.js 里已经自动降级到 localStorage / 内存，这里只负责把状态说清楚，
// 别让用户以为"保存失败"是自己的操作问题。
const STORAGE_LABEL = { indexeddb: 'IndexedDB', local: 'localStorage', memory: '仅本次会话' };

async function noteStorageMode() {
  let mode = 'unknown';
  try { mode = await storageMode(); } catch (err) { mode = 'unknown'; }
  document.documentElement.dataset.storage = mode;
  const tag = $('storageTag');
  if (!tag) return;
  tag.textContent = `存储 ${STORAGE_LABEL[mode] || mode}`;
  tag.title = mode === 'indexeddb'
    ? '记录存在浏览器的 IndexedDB 里，关掉页面也不会丢'
    : (mode === 'local'
      ? '这个环境禁用了 IndexedDB，已自动改用 localStorage，数据同样留在本机'
      : '这个环境禁用了网页存储，记录只在当前页面有效，刷新会清空');
  tag.classList.toggle('is-warn', mode === 'memory');
  if (mode === 'memory') showStorageBanner();
}

function showStorageBanner() {
  if (document.getElementById('storageBanner')) return;
  const target = /^https?:$/.test(location.protocol)
    ? `${location.origin}${location.pathname}`
    : 'http://127.0.0.1:8123/index.html';
  const bar = document.createElement('div');
  bar.id = 'storageBanner';
  bar.className = 'stale-banner storage-banner';
  bar.innerHTML = '<b>这个窗口不允许网页保存数据</b>：功能都能点，但刷新后会清空。'
    + '换成普通浏览器窗口打开 <code></code> 就能长期保存。'
    + '<div class="storage-banner-actions">'
    + '<button type="button" id="storageBannerOpen">在新窗口打开</button>'
    + '<button type="button" id="storageBannerClose" class="ghost">知道了</button>'
    + '</div>';
  bar.querySelector('code').textContent = target;
  document.body.appendChild(bar);

  bar.querySelector('#storageBannerClose').addEventListener('click', () => bar.remove());
  bar.querySelector('#storageBannerOpen').addEventListener('click', () => {
    // 沙箱 iframe 里弹窗可能被拦（返回 null）：那就把网址复制到剪贴板，让用户自己粘
    let win = null;
    try { win = window.open(target, '_blank', 'noopener'); } catch (err) { win = null; }
    if (win) return;
    if (navigator.clipboard) navigator.clipboard.writeText(target).catch(() => {});
    const tip = document.createElement('span');
    tip.className = 'storage-banner-tip';
    tip.textContent = '弹窗被拦了，网址已经复制，粘贴到浏览器地址栏即可';
    if (!bar.querySelector('.storage-banner-tip')) bar.appendChild(tip);
  });
}

// ---------- 版本自证 ----------
// 页脚显示构建时间：如果用户看到的不是这一次的构建时间，说明浏览器还在用旧缓存，
// 那么"改了没反应"就不是功能问题，按一次 Ctrl+F5 就好。
function renderBuildTag() {
  const el = $('buildTag');
  if (el && typeof BUILD_TAG !== 'undefined') el.textContent = `构建 ${BUILD_TAG}`;
  if (!/^https?:$/.test(location.protocol)) return;
  // 沙箱 iframe 里文档的 origin 是 "null"（注意 location.origin 仍会显示网址的源），
  // 这时候去 fetch 只会被 CORS 挡下来，控制台刷一屏红字
  if (typeof window.origin === 'string' && window.origin === 'null') return;
  fetch(location.pathname || 'index.html', { cache: 'no-store' })
    .then(r => r.text())
    .then(txt => {
      const tag = document.querySelector('script[src*="app.bundle.js"]');
      const curV = ((tag && tag.getAttribute('src')) || '').match(/v=([\w-]+)/);
      const diskV = txt.match(/app\.bundle\.js\?v=([\w-]+)/);
      if (curV && diskV && curV[1] !== diskV[1]) showStaleBanner();
    })
    .catch(() => { /* file:// 下读不到就跳过 */ });
}

function showStaleBanner() {
  if (document.getElementById('staleBanner')) return;
  const bar = document.createElement('div');
  bar.id = 'staleBanner';
  bar.className = 'stale-banner';
  bar.innerHTML = '<b>这个标签页用的是旧文件</b>：我刚改了代码。'
    + '<button type="button" id="staleReload">刷新到最新版</button>';
  document.body.appendChild(bar);
  bar.querySelector('#staleReload').addEventListener('click', () => location.reload());
}

init().then(() => {
  document.documentElement.dataset.boot = 'ok';
  renderBuildTag();
}).catch(err => {
  console.error('初始化失败', err);
  document.documentElement.dataset.boot = 'fail';
  $('fairCompare').innerHTML = `<div class="empty-state">初始化失败：${err.message}</div>`;
});
})();
