// 旅行全流程平台数据层：城市、景点、美食、气候与穿搭知识

export const CATEGORY_LABEL = {
  nature: '自然风光',
  culture: '人文古迹',
  food: '市井美食',
  shopping: '逛街购物',
  photo: '拍照出片',
  night: '夜景夜生活',
  history: '历史展览'
};

export const CATEGORY_COLOR = {
  nature: '#5B8C6E',
  culture: '#A67C52',
  food: '#C4633B',
  shopping: '#7B7BA8',
  photo: '#B5657D',
  night: '#4A6C8C',
  history: '#8A7B5C'
};

// 兴趣标签：供同行者填写偏好
export const INTERESTS = ['nature', 'culture', 'food', 'shopping', 'photo', 'night', 'history'];

export const CITIES = {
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
export const CITY_REGIONS = ['华东', '华北', '华南', '西南', '西北', '华中'];

// 拼音/首字母索引：搜索框里打 "sd" 也能找到顺德。
// 自定义城市没有登记拼音，只按中文名和行程场景搜。
export const CITY_PINYIN = {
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
export const REGION_CLIMATE = {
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

export function enrichFood(food) {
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
export function registerCity(key, city) {
  if (!key || !city || !city.name) return false;
  (city.foods || []).forEach(f => enrichFood(f));
  city.foods = city.foods || [];
  CITIES[key] = city;
  if (city.region && !CITY_REGIONS.includes(city.region)) CITY_REGIONS.push(city.region);
  return true;
}

export function unregisterCity(key) {
  delete CITIES[key];
}

// 空白目的地模板（新建时使用）
export function blankCity(key, name) {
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

export function blankSpot(cityKey) {
  return {
    id: `u-${cityKey}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
    name: '', cat: 'culture', hours: 2, x: 50, y: 50, desc: ''
  };
}

export function blankFood() {
  return { name: '', tags: ['小吃'], desc: '', price: '¥10-20' };
}


// 穿搭知识库：按温暖度、风格与适配场景分类的单品建议
// warmth 1 ≈ 适合 22℃ 以上单穿；5 ≈ 适合 5℃ 左右
// scene：hike 徒步爬山 / city 城市漫步 / photo 拍照打卡 / beach 海边 / night 夜游 / indoor 室内场馆
export const OUTFIT_ITEMS = {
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
export const STYLE_GROUPS = [
  { label: '日常基础', tags: ['休闲', '简约', '运动', '通勤'] },
  { label: '文艺气质', tags: ['文艺', '温柔', '复古', '新中式'] },
  { label: '潮流个性', tags: ['街头', '飒爽', '机能', '美式'] },
  { label: '度假氛围', tags: ['海边', '度假', '甜美', '日系'] }
];

export const STYLE_TAGS = STYLE_GROUPS.flatMap(g => g.tags);

// 场景类型 → 中文标签，用于说明穿搭适配
export const SCENE_LABEL = {
  hike: '徒步爬山',
  city: '城市漫步',
  photo: '拍照打卡',
  beach: '海边度假',
  night: '夜间活动',
  indoor: '室内场馆'
};

export const SEASONS = [
  { id: 'spring', label: '春季' },
  { id: 'summer', label: '夏季' },
  { id: 'autumn', label: '秋季' },
  { id: 'winter', label: '冬季' }
];
