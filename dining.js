// 店名、位置、推荐、常规营业时间、提示、地址、Tabelog 路径、官网、照片出处（如非店铺页）
const diningData={
fu:['鶴橋風月','酒店楼下 · LINKS UMEDA 8F','点一份大阪烧配炒面，全家分着尝。想让弟弟坐得舒服些，可以问店员要儿童椅和小餐具。','官网 11:00–23:00，最后点餐 22:00。','Tabelog 标注到 22:00，建议晚餐早点去。桌面铁板很烫，给弟弟夹到小盘里晾凉。','大阪市北区大深町1-1 LINKS UMEDA 8F','osaka/A2701/A270101/27004175','https://fugetsu.jp/?shop=162'],
ud:['釜たけうどん','酒店楼下 · LINKS 梅田店 8F','招牌「ちく玉天ぶっかけ」把竹轮天妇罗、鸡蛋和有嚼劲的粗乌冬配在一起。长面可以剪短分给弟弟。','11:00–23:00，最后点餐 22:30。','现煮粗面要等一会儿。想吃热的先确认面和汤汁的冷热。','大阪市北区大深町1-1 LINKS UMEDA 8F','osaka/A2701/A270101/27153551','https://links-umeda.jp/restaurant/%E9%9B%A3%E6%B3%A2%E5%8D%83%E6%97%A5%E5%89%8D%E3%80%80%E9%87%9C%E3%81%9F%E3%81%91%E3%81%86%E3%81%A9%E3%82%93/'],
sushi:['函太郎 大阪店','大阪站北侧 · GRAND FRONT 南馆 7F','想吃海鲜就去这家北海道回转寿司。大人按盘慢慢点，给弟弟找玉子或熟虾。','11:00–23:00，最后点餐 22:30。','在相邻的商场。建议避开晚餐高峰，看到长队就回 LINKS 吃面。','大阪市北区大深町4-20 グランフロント大阪 南館7F','osaka/A2701/A270101/27072610'],
dinner:['Grigliato CUÓCA','酒店内 · 大堂同层 9F','看着花园吃意式晚餐，吃完坐电梯回房。早饭则有日式和西式自助可选。','早餐 07:00–10:00，09:30 前入场。午餐 11:30–15:00，晚餐 17:00–22:00，晚餐最后点餐 20:30。','先确认订单是否含早餐。2 月 4 日去京都出门早，建议前晚买好早餐。','大阪市北区大深町1-1 ホテル阪急レスパイア大阪 9F','osaka/A2701/A270101/27113050','https://www.hankyu-hotel.com/en/hotel/respire/osaka/restaurants/cuoca','https://www.hankyu-hotel.com/en/hotel/respire/osaka'],
saido:['彩道 SAIDO','园内 · 纽约区','午饭想坐下来歇一歇，可以选日式套餐，弟弟有儿童餐可选。建议上午玩完第一轮就看等位时间。','2 月 2 日具体供餐时间待确认，请查乐园官网或当天 App。','在检票口内，需入园。先核对分区入场和演出时间，再决定何时吃午饭。','大阪市此花区桜島2-1-33 日本环球影城 纽约区','osaka/A2701/A270403/27012366','https://www.usj.co.jp/web/zh/cn/restaurants/saido'],
tk:['甲賀流','园外 · 环球城市大道 4F TAKOPA','回环球城站的路上买一盒经典酱汁美乃滋章鱼烧。全家分着吃，给晚餐留点胃口。','通常 11:00–22:00，随季节调整。','安排在最后一次出园后。章鱼烧里面很烫，切开晾凉，章鱼块切小再给弟弟。','大阪市此花区島屋6-2-61 ユニバーサル・シティウォーク大阪 4F','osaka/A2701/A270403/27012903','https://ucw.jp/restaurant/detail/22/'],
steak:['三田屋本店','神户三田奥莱 · Food Gallery','逛累了来份铁板牛排配米饭。喜欢吃肉的家人来这边点单，想吃面的去同一美食广场的釜たけ。','Tabelog 常规 10:00–20:00，2 月 3 日单店时间待核对。','先找座位再分头买。小朋友坐在远离铁板的一侧，牛肉切小后再分给他。','兵庫県神戸市北区上津台7-3 神戸三田プレミアム・アウトレット','hyogo/A2801/A280112/28006066','https://www.premiumoutlets.co.jp/chs/kobesanda/'],
od:['釜たけうどん 三田親子丼','神户三田奥莱 · Food Gallery','亲子丼是鸡肉滑蛋盖饭。弟弟想换个口味，可以点乌冬，另配一份天妇罗。','Tabelog 常规 10:00–20:00，2 月 3 日单店时间待核对。','鸡蛋可能偏嫩，点餐时可以问能否做全熟。下午 15:30 开始集合去车站。','兵庫県神戸市北区上津台7-3 神戸三田プレミアム・アウトレット','hyogo/A2801/A280112/28058193','https://www.premiumoutlets.co.jp/chs/kobesanda/'],
y7:['本家西尾八ッ橋','清水坂店 1F · 09:00 顺路','逛完清水寺正好下坡。买一小盒生八桥尝尝软糯的外皮和豆馅，或分一份八桥可丽饼。','通常 09:00–17:30，随季节调整。','早上先看店铺是否已开门、甜点是否开卖。有队就跳过，别等二楼餐厅开门。','京都市東山区清水2丁目240-2 1F','kyoto/A2601/A260301/26017115','https://www.8284.co.jp/shop/kiyomizuzaka.html','https://www.8284.co.jp/shop/kiyomizuzaka.html'],
coffee:['星巴克 京都二寧坂ヤサカ茶屋店','二年坂 · 08:00 起','木造町屋里喝杯热饮，顺便看看老房子的内部。走到二年坂且还有时间，再和八桥二选一。','08:00–20:00，不定休。','热门店，早上也可能排队。赶 09:20 出发的话，别特意绕路或等座。','京都市東山区高台寺南門通下河原東入桝屋町349','kyoto/A2601/A260301/26029189','https://store.starbucks.co.jp/detail-1476/'],
tame:['ぎをん為治郎','清水坂店 2F · 留在东山才选','本家西尾楼上的面馆，想吃热食可以试鸡汤面，饭后再尝八桥。','通常 10:00–16:00，随季节调整。','按计划经过时尚未营业。只有决定留在清水寺一带慢逛时再考虑。','京都市東山区清水2丁目240-2 2F','kyoto/A2601/A260301/26013652','https://www.8284.co.jp/shop/kiyomizuzaka.html'],
man:['満月 金閣寺店','金阁寺附近 · 10:00 起','阿闍梨餅外皮有弹性，里面包着红豆馅。可以按个买，带回大阪当下午点心。','10:00–17:00，周三休。','当天是周四，仍请留意临时休业和售罄。赶飞机的人无需绕路。','京都市北区衣笠御所ノ内町31-1','kyoto/A2601/A260501/26028239'],
gonta:['権太呂 金閣寺店','金阁寺附近 · 爸妈午餐备选','暖一暖胃，点一碗热汤乌冬或荞麦面。菜单上见到「湯葉」，就是京都常见的豆皮。','平日 11:00–20:30，最后点餐 20:00，周三休。','11:00 才开门。爸妈和弟弟若留下慢慢玩可以来，赶飞机的人这时直接回京都站。','京都市北区平野宮敷町26','kyoto/A2601/A260501/26002741','https://gontaro.co.jp/kyoto/kinkakuji.php'],
bento:['旅弁当 駅弁にぎわい 京都','京都站 · JR 闸口外','想快速解决午饭，进闸前挑一盒车站便当。可以找找「京都牛膳」，带回梅田吃。','07:00–21:30。','在站内南北自由通路，便当品种和余量以当日为准。赶车时不排队。','JR 京都駅 橋上南北自由通路 改札外','kyoto/A2601/A260101/26032887'],
bread:['志津屋 京都駅店','京都站 · 八条口一侧','招牌「カルネ」是夹着火腿和洋葱的小圆面包，适合带走，给不想吃米饭的家人换换口味。','07:00–21:00。','靠近新干线闸口，顺路经过再买。从乌丸口进站赶 JR，优先选自由通路的便当。','京都市下京区東塩小路高倉町8-3 アスティ京都 1F','kyoto/A2601/A260101/26003008']
};
const diningGroups=[
['梅田 · 酒店周边',['fu','ud','sushi','dinner']],
['环球影城与城市大道',['saido','tk']],
['神户三田奥莱',['steak','od']],
['清水寺与三年坂',['y7','coffee','tame']],
['金阁寺附近',['man','gonta']],
['京都站带走',['bento','bread']]
];
const diningDays=[[0],[1],[2],[3,4,5],[0]];
const diningTips=[
'第一晚推荐 8 楼的大阪烧。想清淡一些可以选乌冬，累了就在酒店 9 楼吃。',
'中午留在园里吃，章鱼烧安排在最后出园、走回车站的路上。',
'两家都在 Food Gallery，点不同的餐也能坐在一起吃。',
'前晚备好早餐。清水坂的小吃选一家就好，赶飞机的人午饭首选京都站便当。',
'先看航班。酒店早餐 7 点开始，楼下几家店要到 11 点才开，只有晚走才考虑。'
];
const tableURL=id=>'https://tabelog.com/'+diningData[id][6]+'/';
const tableLink=id=>link(tableURL(id),'Tabelog ↗','tablelog');
function foodJump(i){
const count=diningDays[i].reduce((n,v)=>n+diningGroups[v][1].length,0);
return '<a class="foodJump" href="#food'+(i+1)+'">'+icon('food',18)+'附近美食 · '+count+' 家'+icon('down',16)+'</a>'
}
function eatery(id){
const [name,area,tip,hours,notes,addr,,official,credit]=diningData[id];
const nav=link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+' '+addr),icon('pin',18)+'地图导航','map');
return '<div class="eatery"><div class="foodHead"><h4>'+name+'</h4>'+tableLink(id)+'</div><p class="areaHint">'+area+'</p><div class="taste"><img loading="lazy" src="photos/'+id+'.jpg" alt="'+name+' 店铺实景或餐点"><p>'+tip+'</p></div><details><summary>营业时间与导航<span class="chev">'+icon('down',18)+'</span></summary><dl><div><dt>营业时间</dt><dd>'+hours+'</dd></div><div><dt>小提醒</dt><dd>'+notes+'</dd></div><div><dt>地址</dt><dd>'+addr+'</dd></div></dl><div class="links">'+nav+(official?link(official,'查看官网'):'')+'</div><p class="fine">'+link(credit||tableURL(id),'照片来源 · '+(credit?(id==='y7'?'本家西尾官网':'阪急阪神酒店官网'):'Tabelog 店铺页'))+'</p></details></div>'
}
function foodGuide(i){
return '<section class="dining" id="food'+(i+1)+'"><div class="heading"><div><small>FOOD 0'+(i+1)+'</small><h2>附近美食</h2></div><a href="#day'+(i+1)+'">回到行程 ↑</a></div><p class="advice">'+diningTips[i]+'</p><p class="pending">均为可选，未安排订位。常规时间参考店铺官网及 Tabelog，出发前再确认当日营业情况。</p>'+
diningDays[i].map(g=>{let [title,ids]=diningGroups[g];if(i===4)ids=['dinner','ud','fu','sushi'];return '<h3>'+icon('pin',19)+title+'</h3><div class="eateries">'+ids.map(eatery).join('')+'</div>'}).join('')+
(i>0&&i<4?'<a class="moreFood" href="#food1">回梅田吃晚饭？查看酒店周边 4 家店 →</a>':'')+'</section>'
}
