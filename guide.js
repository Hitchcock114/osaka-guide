const $=s=>document.querySelector(s);
const icons={
car:'M3 17h18v-6L18 5H6l-3 6v6Zm0-6h18M6 14h2m8 0h2M5 17v3m14-3v3',
bus:'M4 17V6q0-3 3-3h10q3 0 3 3v11q0 2-2 2H6q-2 0-2-2z M4 7h16M4 13h16M7 16h1m8 0h1M6 19v2m12-2v2M2 8v3m20-3v3',
ticket:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4V5z M15 6v2m0 3v2m0 3v2',
check:'M8 5H5a1 1 0 0 0-1 1v15h16V6a1 1 0 0 0-1-1h-3 M9 3h6v4H9z M8 14l3 3 5-6',
calendar:'M4 5h16a1 1 0 0 1 1 1v14H3V6q0-1 1-1z M8 3v5m8-5v5M3 11h18',
people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12.5 7a4 4 0 1 0-8 0 4 4 0 0 0 8 0 M16 3.5a4 4 0 0 1 0 7.5m1 3a5 5 0 0 1 5 5v2',
camera:'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0',
plane:'M21 3q-1-1-4 1l-4 4-9-2-2 2 8 4-4 5-3-.5-1.5 1.5L6 20l2 3 1.5-1.5L9 18l5-4 4 8 2-2-2-9 3-4q2-3 0-4Z',
train:'M5 16V5q0-3 7-3t7 3v11q0 2-2 2H7q-2 0-2-2z M5 6h14M5 12h14M8 15h.5m7 0h.5M8 18l-3 4m11-4 3 4M7 20h10',
hotel:'M2 20V5m0 12h20v3m0-3v-5a3 3 0 0 0-3-3h-7v8m-10-3h10M9 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
food:'M3 2v6q0 4 4 4t4-4V2M7 2v20M20 22V2Q14 5 15 14h5',
shop:'M4 8h16l1 13H3zM8 10V6a4 4 0 0 1 8 0v4',
park:'M12 2l2.9 6.2L22 9l-5.2 5 1.3 7L12 17.6 5.9 21l1.3-7L2 9l7.1-.8Z',
pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
down:'M6 9l6 6 6-6',close:'M6 6l12 12M6 18L18 6',
layers:'M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4',
home:'M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9',
temple:'M2 4q10 3 20 0M4 10h16M8 6L6 22m10-16 2 16M12 6v4',
wheel:'M21 11a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 2v9l5 11M7 22l5-11M3 11h18M6 5l6 6 6-6',
};
const icon=(k,w=21)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const hotel='https://www.hankyu-hotel.com/en/hotel/respire/osaka',out='https://www.premiumoutlets.co.jp/',us='https://www.usj.co.jp/web/',taxiGuide='https://www.kyoto.travel/en/getting-around/taxi/',kix='https://www.kansai-airport.or.jp/en/',jr='https://www.westjr.co.jp/travel-information/en/train-usage-guide/howto/guide/',ky='https://kyoto.travel/en/getting-to/',hours=us+'en/us/park-guide/schedule/park-hour/',height=us+'ja/jp/attractions/requirements/height-restriction',usinfo='https://www.japan.travel/en/spot/1111/',bus=out+'kobesanda/access/access_bus.html',shop=out+'chs/kobesanda/',airline='https://www.ceair.com/',ticket='https://us.trip.com/flights/status-mu225/';
const uns=(id,by,alt)=>[alt,'@'+by+' · Unsplash','https://unsplash.com/photos/'+id];
const commons='https://commons.wikimedia.org/wiki/File:';
const photos={
air0:['关西国际机场停机坪','mackwo7 · Wikimedia Commons · CC0',commons+'KIX_airport.jpg'],
air4:['关西国际机场一号航站楼内景，2014 年','Wpcpey · Wikimedia Commons',commons+'Kansai_International_Airport_Terminal_1_Interior1_2014.jpg','by/3.0','CC BY 3.0'],
kix1:['关西机场 T1 巴士乘车层','关西机场交通官网',kixStop],
herbis:['HERBIS 大阪巴士总站','HERBIS 官网',plaza],
h1:['阪急大阪龙仕柏酒店大堂','阪急阪神酒店官网',hotel],
meal:['餐厅早餐示例','阪急阪神酒店官网',hotel+'/restaurants/breakfast'],
dinner:['Grigliato CUÓCA 餐厅花园景观','阪急阪神酒店官网',hotel],
out:['神户三田奥特莱斯街景','Premium Outlets 官网',out+'kobesanda/'],
'uns2-2':uns('Nqjnm3iCEmM','joshdatsu','日本环球影城入口地球仪'),
'uns2-0':uns('9g11WIv0Ias','gronemo','超级任天堂世界实景'),
'osp-4':uns('4Vdth7MEJ7Y','domsson','JR 大阪站外观'),
'kysp-0':uns('kuCOhYR5ME0','jonasjacobsson','京都站内的钢结构穹顶'),
'kiyo-11':uns('yeH36Ubdhwk','realfish','清水寺三重塔与本堂'),
'san-7':uns('E7hWmzcVezk','dc_snapshots','三年坂石阶与沿街町屋'),
'kin-3':uns('985DmR-rX4A','jean_vella','金阁寺与镜湖池倒影')
};
const places={
airport:['关西国际机场 KIX','大阪府泉佐野市泉州空港北1番地','大阪湾上的国际机场。抵达时先入境、取行李，再去一楼外的巴士站。离境时先看航站楼和出发层指示，按航班号找值机柜台。','白天可乘大阪站前线大巴直达酒店 UM9。返程去阪急三番街 UM1 乘车。','航班和柜台各有时限，请查东航通知。','照片展示机场环境，航站楼、柜台和登机口以当天信息为准。','air0',[['机场大巴时刻表',umTable],['东航官网',airline],['MU225 航线参考',ticket]]],
osaka:['JR 大阪站','大阪府大阪市北区梅田3丁目1-1','梅田一带的铁路枢纽。回酒店认准大阪站 3 楼连络桥口（Bridge Exit）和 LINKS UMEDA。','从酒店到车站，官网标注步行约 3 分钟。带孩子和箱子建议多留 15 分钟。','按当天列车时刻乘车，建议前一晚查好站台。','大阪站与新大阪站是两站。回酒店选「大阪」。','osp-4',[['酒店交通',hotel+'/access'],['JR 西日本',jr]]],
hotel:['阪急大阪龙仕柏酒店','大阪府大阪市北区大深町1-1','Hotel Hankyu RESPIRE OSAKA，位于 LINKS UMEDA 楼上。到 9 楼大堂办理入住。','住在梅田，四晚不用搬酒店。弟弟累了，回房间休息也方便。','常规 15:00 入住、12:00 退房。若订单另有约定，以订单为准。','我单住一间，2 月 1–4 日共 3 晚。爸爸、妈妈和弟弟住另一间，2 月 1–5 日共 4 晚。核对儿童入住、床型和早餐。','h1',[['酒店信息',hotel+'/info'],['位置交通',hotel+'/access']]],
food:['Grigliato CUÓCA','大阪府大阪市北区大深町1-1 阪急大阪龙仕柏酒店9F','酒店里的意大利餐厅，餐厅面朝花园。第一晚可在这里吃饭，之后直接回房。','不用再赶车找餐厅，适合早起坐飞机的一天。','晚餐 17:00–22:00，最后点餐 20:30。','尚未安排订位。入座前先看当日菜单，确认有没有弟弟爱吃的菜。','dinner',[['餐厅与订位',hotel+'/restaurants/cuoca']]],
breakfast:['Grigliato CUÓCA','大阪府大阪市北区大深町1-1 阪急大阪龙仕柏酒店9F','酒店自助早餐，有日式和西式选择。可试试大阪章鱼烧，菜品每天可能变化。','全家在同一层吃饭，吃完再上楼收行李。','07:00–10:00，09:30 前入场，09:45 停止供餐。','先看房费是否含早餐，另付费前向餐厅核对儿童价格。若要早出发就跳过。','meal',[['早餐详情',hotel+'/restaurants/breakfast']]],
usj:['日本环球影城 USJ','大阪府大阪市此花区桜島2丁目1-33','从环球城站沿商业街步行到入口。在地球仪前拍一张全家照，再进园看当天演出表。','弟弟 5 岁半，可先看环球奇境的亲子项目。选两个最想玩的项目，午后留一段室内休息时间。','2 月 2 日具体开闭园时间待核对，出发前查看官方日历。','已确定去乐园，门票及快速通行券购买情况待确认。先量身高，按项目查看陪同乘坐要求。','uns2-2',[['开园日历',hours],['身高要求',height],['交通指南',usinfo]]],
nintendo:['超级任天堂世界','大阪府大阪市此花区桜島2丁目1-33 日本环球影城内','走进彩色的游戏场景，找一找问号砖块和绿色水管。','只拍照、找细节也很好玩。让弟弟选他喜欢的互动，家人可以轮流休息。','随乐园运营和分区安排，入场时段尚未确定。','入园后查看官方 App 和现场入场整理券要求。若没有合适时段，换看演出，不在入口久等。','uns2-0',[['园区资讯',us+'en/us/areas/super-nintendo-world'],['身高要求',height]]],
out:['神户三田 Premium Outlets','兵庫県神戸市北区上津台7丁目3','低层店铺沿户外步行街分布。抵达后先看导览图，选两三个想逛的品牌。','约好在餐饮区碰头，大人轮流购物，弟弟可以坐下吃点东西。','官网列出 2 月商店 10:00–19:00，餐厅至 20:00。个别店铺另有安排。','官网列出的休息日为 2027 年 2 月 25 日。出发前复查临时调整和直达大阪梅田的巴士时间。','out',[['中文官网',shop],['交通与巴士',bus]]],
kyoto:['JR 京都站','京都府京都市下京区東塩小路町 京都駅','抵达后从京都塔一侧的乌丸口出站。返程在站内找 JR 京都线往大阪方向的指示。','车站本身就值得逛。下雨或弟弟走累时，可以在这里等车、吃饭。','列车、商店和餐厅各自运营，具体时间待查。','赶飞机的人优先回大阪。时间宽裕可在进闸前买便当，带回酒店吃。','kysp-0',[['京都交通',ky],['车站指南','https://www.kyoto-station-building.co.jp/']]],
kiyo:['清水寺','京都市東山区清水1丁目294','走过朱红色的仁王门，从本堂的木造舞台望向山谷。沿参拜路线往前走，回头就能看见层层木柱托起的整座舞台。','早上就能入寺。先看三重塔和舞台，把时间留给一家人合照。','2 月常规 06:00–18:00。特殊参拜安排请再查寺院公告。','最后一段上坡要靠步行。早晨石板可能湿滑，牵好弟弟，音羽瀑布排队长就跳过。','kiyo-11',[['参拜时间','https://www.kiyomizudera.or.jp/news/open-hour.php'],['到达方式','https://www.kiyomizudera.or.jp/access/']]],
sannei:['三年坂（産寧坂）','京都市東山区清水 · 清水坂通往二年坂的石阶街道','从清水寺下坡，拐进两侧都是木屋的石阶小街。可以让弟弟找找门口的暖帘和小灯笼。','就在清水寺回程路上，能顺路逛老街、尝生八桥，省下一次坐车。','公共街道，各店独立营业。早上有些店还没开门。','下台阶牵好弟弟，不在路中间停留，留意私人区域和禁拍标识。推车不方便时就在清水坂散步。','san-7',[['京都市街道介绍','https://ja.kyoto.travel/komafuda/show.php?id=2239&lang=en'],['东山晨间散步','https://kyoto.travel/en/itineraries/higashiyama-at-dawn/']]],
kin:['金阁寺（鹿苑寺）','京都市北区金閣寺町1','走进庭园，先在镜湖池畔看金阁。风小的时候，金色楼阁和松树一起映在水里。','看完清水寺的木造大舞台，换个角度看临水的金阁。池边最适合拍一张全家照。','常规 09:00–17:00，特殊活动以寺院通知为准。','按现场路线游览，后段有坡和台阶。把走回乘车点的时间算进去，赶飞机的人 11:00 前离开。','kin-3',[['参拜时间与交通','https://www.shokoku-ji.jp/kinkakuji/access/']]]
};
const usRail='从 JR 大阪站到环球城站（ユニバーサルシティ），顺利时约 11 分钟。没有直达车就到西九条站换乘 JR 梦咲线。其余时间留给步行、换乘和找入口。';
const kyRail='JR 京都线新快速车程约 30 分钟，快速列车会慢一些。这里共留 1 小时含步行和候车，前晚查好实际车次和站台。';
const dayData=[
['抵达大阪','plane','初到大阪，入住梅田','全家一起出发。第一晚住在大阪站旁，把时间留给晚饭和休息。',[
['08:55','12:10','plane','上海飞往大阪',1,'中国东方航空 · MU225','2 小时 15 分','airport','四人同行。上海浦东出发按北京时间，大阪关西落地按日本时间。两地相差 1 小时。机场按 MU225 航线列出，请按电子客票复核航站楼。','air0'],
['13:50','14:50','bus','机场大巴直达酒店',2,'T1 一楼 5 号站台 · 大阪站前线 · UM9 下','60 分钟','hotel','arrive'],
['15:00','16:00','hotel','阪急大阪龙仕柏酒店',0,'梅田 · 两间房分别退房','预留 1 小时','hotel','先办理两间房的入住，确认各自的退房日期。房间安排按家人提供的信息记录，具体条款看订单。'],
['17:30','19:00','food','花园旁的意式晚餐',2,'Grigliato CUÓCA · 酒店 9 楼','约 1 小时 30 分','food','想吃当地口味，可以改去楼下 LINKS UMEDA 8 楼吃鶴橋風月的大阪烧或釜たけ的乌冬面。附近美食里有各家店铺和地图链接。']
]],
['环球影城','wheel','在环球影城玩一天','把最想玩的安排在上午。下午看弟弟的体力，想回去就回去。',[
['07:30','08:15','train','梅田出发去环球城',2,'步行 · JR 大阪环状线、梦咲线','约 45 分钟','usj',usRail+' 出门时间可灵活调整，前一晚按开园时间调整。'],
['08:15','12:00','park','日本环球影城',1,'抵达园门 · 亲子游玩','预留 3 小时 45 分','usj','08:15 是建议到门口的时间，实际入园看当日日历。先确认分区入场安排，再选亲子设施。11:30 左右可去纽约区的彩道吃日式午饭。甲賀流在园外，留到最后出园再吃。'],
['13:00','15:00','park','超级任天堂世界',2,'按实际入场时段调整','预留 2 小时','nintendo','午餐后先休息一会儿。这里没有锁定入场时间，拿到其他时段就交换上午和下午的安排。'],
['16:30','17:15','train','回梅田休息',2,'环球城站 · JR · 大阪站','约 45 分钟','osaka','从环球城站乘车，按站台指示直达大阪站或在西九条换车。若想继续玩，回程顺延。',null,[['乐园交通',usinfo]]]
]],
['神户奥莱','shop','神户三田，慢慢逛','周三坐直达大巴。08:30 从酒店步行去 HERBIS 大阪，下午 15:50 到奥莱 3 号站台等回程车。',[
['09:10','10:05','bus','梅田直达神户三田',2,'HERBIS 大阪 · 神姬巴士 · 途经奥莱','55 分钟','out','go'],
['10:05','12:00','shop','神户三田奥特莱斯',1,'Kobe-Sanda Premium Outlets','约 1 小时 55 分','out','先拍一张导览图，圈出集合点。若分头逛，约好 12 点回餐饮区。'],
['12:00','15:30','food','午餐、休息和自由购物',2,'奥莱餐饮区 · 户外步行街','约 3 小时 30 分','out','在 Food Gallery 集合，想吃牛排去三田屋本店，想吃面或亲子丼选釜たけ。先找好全家能坐在一起的位置。午后可分组补逛，15:30 开始集合，留出时间去车站。'],
['16:05','17:09','bus','奥莱直达大阪梅田',2,'奥莱 3 号站台 · 神姬巴士 · HERBIS 大阪下','1 小时 04 分','out','back']
]],
['京都漫游','temple','清水寺到金阁寺','清水寺 → 三年坂 → 金阁寺。全家走完要早起，建议前晚备好早餐。若 09:30 还没坐上去金阁寺的车，我就从东山直接回京都站，爸妈和弟弟可以继续玩。',[
['06:10','06:30','hotel','我先退房，家人续住',0,'只退我这间 · 行李留在酒店','预留 20 分钟','hotel','前晚先装好箱。请前台确认能否寄存并凭单独自取回，或放在爸妈房间并带好可用的房卡。爸妈和弟弟明天退房。'],
['06:30','07:30','train','从梅田出发去京都',2,'酒店步行至大阪站 · JR 京都线','约 1 小时','kyoto',kyRail],
['07:30','08:05','car','从京都站上清水坂',2,'出租车至五条坂一带 · 步行上坡','预留 35 分钟','kiyo','从京都站出租车乘车处出发，给司机看「清水寺」。按当天管制在允许的位置下车，预留约 10–15 分钟步行上坡。',null,[['京都打车指南',taxiGuide]]],
['08:05','08:55','temple','清水寺',1,'仁王门 · 三重塔 · 清水舞台','约 50 分钟','kiyo','先看舞台，走到对面再回望本堂。08:55 左右从寺院往清水坂方向走。参观时间为建议，含买票。'],
['08:55','09:20','pin','顺路逛三年坂',2,'沿清水坂下行 · 石阶老街','约 25 分钟','sannei','09:00 左右路过本家西尾，开门且不用排队就买份生八桥。走得快可以往二年坂方向看一眼，时间紧就直接去大路坐车。'],
['09:20','10:15','car','穿过京都去金阁寺',2,'走到东大路通 · 换乘出租车','预留 55 分钟','kin','朝清水道或东山安井一带的大路走，到允许停车的位置乘车，目的地给司机看「金閣寺」。55 分钟包含步行、候车和车程，拥堵时可能更久。09:30 仍未上车，赶飞机的人先回京都站。',null,[['京都打车指南',taxiGuide]]],
['10:15','11:00','temple','金阁寺',1,'镜湖池畔 · 看金阁倒影','约 45 分钟','kin','11:00 前回到乘车点。若抵达太晚或排队长，我先回京都站，爸妈和弟弟可以慢慢逛，午餐去権太呂。'],
['11:00','12:00','car','回京都站，顺手买便当',2,'出租车至 JR 京都站 · 不排长队','预留 1 小时','kyoto','11:00 动身回京都站，含等车和进站时间。若路上顺利，进闸前去旅弁当买份车站便当。时间紧就直接上车，回酒店再吃。',null,[['京都打车指南',taxiGuide]]],
['12:00','13:00','train','回梅田取行李',2,'JR 京都线 · 步行回酒店','约 1 小时','hotel',kyRail+' 争取 13:00 回到酒店，留 50 分钟取行李和吃便当。爸妈和弟弟可以晚点回。',null,[['京都交通',ky]]],
['14:20','15:20','bus','我坐大巴去关西机场',3,'13:50 离店 · 阪急三番街 0 号站台 · 暂按 T1','60 分钟','airport','leave'],
['19:00','20:25','plane','我先飞回上海',1,'中国东方航空 · 航班号和机场待核','2 小时 25 分','airport','仅我一人返程。19:00 按日本时间，20:25 暂按上海时间计算。返程城市按往返上海规划，具体机场与航班号仍需对照机票。爸妈和弟弟今晚仍住梅田。','air4']
]],
['家人返程','home','爸妈和弟弟回家','三个人一起返程。拿到机票时间后，再从起飞时刻往前推算退房和出门时间。',[
['07:00','08:00','food','看航班时间吃早餐',2,'Grigliato CUÓCA · 酒店 9 楼','约 1 小时','breakfast','仅适合航班时间宽裕的情况。若需要提前出门，直接退房。'],
['退房前','12:00 前','hotel','爸妈和弟弟退房',0,'2 月 1–5 日 · 一间房','预留 30 分钟','hotel','常规最晚中午退房，不必等到中午。爸爸检查护照和箱子，妈妈带弟弟检查床边、保险箱和充电插座。'],
['待定','待定','bus','从梅田坐大巴去机场',3,'阪急三番街 0 号站台 · 展开按航班选车','到 T1 约 1 小时','airport','family'],
['待定','待定','plane','爸妈和弟弟返程',3,'航班号、机场、起降时间待补','耗时待确认','airport','确认机票后再填写出发和抵达时间。仅在确认从 KIX 返程后使用下方机场资料。','air4']
]]
];
const tasks=[
'补齐 2 月 5 日三人的航班号、起降机场和当地时间，再倒推出门时间。',
'核对 2 月 4 日 19:00 返程的航班号、两端机场和航站楼。',
'核对去程 MU225 的电子客票、航站楼和行李额度，安排去浦东机场的车。',
'核对四人的护照、签证及入境材料，把机票和酒店订单离线保存。',
'核对两间房的退房日期、早餐、床型和儿童入住安排。',
'确认 2 月 2 日环球影城门票、开园时间及分区入场规则，提前量好弟弟的身高。',
'复查机场和奥莱的巴士班次与站台。存好阪急三番街 0 号站台和 HERBIS 大阪的地图。',
'准备手机网络、交通支付方式、日元零钱和充电设备。',
'给弟弟准备保暖外套、替换衣物、零食和写有家人电话的联系卡。',
'2 月 3 日晚上查好次日大阪往返京都的 JR 班次，准备早餐，确认分开行动时我能独自取行李。'
];
const status=['已预订','已确认','可选','待确认'];
const tag=i=>'<span class="badge s'+i+'">'+status[i]+'</span>';
const link=(url,name,cls='')=>'<a class="'+cls+'" href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
const mapNames={airport:'Kansai International Airport KIX',hotel:'Hotel Hankyu RESPIRE OSAKA',osaka:'大阪駅 JR',usj:'Universal Studios Japan',nintendo:'Super Nintendo World Osaka',kyoto:'JR 京都駅',kiyo:'音羽山 清水寺 京都',sannei:'産寧坂 京都市 東山区',kin:'金閣寺 鹿苑寺 京都',out:'神戸三田プレミアム・アウトレット',food:'Grigliato CUOCA Hotel Hankyu RESPIRE OSAKA',breakfast:'Grigliato CUOCA Hotel Hankyu RESPIRE OSAKA'};
const map=id=>link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapNames[id]),icon('pin',18)+'地图导航','map');
function card(a){
const [start,end,type,name,state,vehicle,duration,id,note,override,extra=[]]=a;
const [place,addr,about,why,open,caution,pic,refs]=places[id], image=type==='bus'?busPlans[note].photo:override||pic;
const credits=[...new Set([image,pic])].map(p=>{
const [title,by,url,lic,label]=photos[p];
return link(url,title+' · '+by)+(lic?' / '+link('https://creativecommons.org/licenses/'+lic+'/',label)+'（缩放）':'')
}).join('<br>');
const flight=type==='plane'&&start!=='待定';
const when=flight?(start==='08:55'?['北京时间','日本时间']:['日本时间','北京时间']):['出发','抵达'];
const route=flight?'<div class="route"><div>'+start+'<small>'+when[0]+'</small></div><div class="dash"><b>'+icon('plane',20)+'</b><small>'+duration+'</small></div><div>'+end+'<small>'+when[1]+'</small></div></div>':'<p class="duration">'+icon('clock',16)+(start==='待定'?'起止时间待定':start==='退房前'?'最晚 '+end.replace(' 前',''):start+' – '+end)+'<span></span>'+duration+'</p>';
return '<article class="'+(type==='car'?'transfer':'stop')+'"><div class="time"><strong>'+start+'</strong><span>'+ (flight?when[0]:start==='待定'?'待确认':start==='退房前'?'核对房间':type==='bus'?'建议班次':'建议时间')+'</span></div><div class="node">'+icon(type,20)+'</div><details><summary><div class="info"><div class="cardTitle"><h3>'+name+'</h3>'+tag(state)+'</div><p class="sub">'+vehicle+'</p>'+route+(type==='bus'?'<span class="busHint">'+(note==='family'?'试算班次':'查看站点和时刻表')+'</span>':'')+'</div><img class="thumb" src="photos/'+image+'.jpg" alt="'+photos[image][0]+'"><span class="chev">'+icon('down')+'</span></summary>'+
(type==='bus'?busDetails(note,start)+'</details></article>':'<div class="more"><p class="note">'+note+'</p><div class="detailgrid"><div><img loading="lazy" src="photos/'+pic+'.jpg" alt="'+photos[pic][0]+'"><p class="fine">摄影来源 · '+credits+'</p></div><div><h4>'+place+(['food','breakfast'].includes(id)?tableLink('dinner'):'')+'</h4><p>'+about+'</p><dl>'+[['推荐理由',why],['开放时间',open],['注意事项',caution],['地址',addr]].map(([title,t])=>'<div><dt>'+title+'</dt><dd>'+t+'</dd></div>').join('')+'</dl><div class="links">'+map(id)+[...refs,...extra].map(([n,u])=>link(u,n)).join('')+'</div></div></div></div></details></article>')
}
const dnames='一二三四五', tabs=$('.tabs');
tabs.innerHTML=dayData.map(([n,ic],i)=>'<a href="#day'+(i+1)+'" data-day="'+i+'"><span class="date">2月'+(i+1)+'日 <span>周'+dnames[i]+'</span></span><span class="destination">'+icon(ic,19)+n+'</span></a>').join('');
function syncAll(){
let all=[...document.querySelectorAll('article details')].every(x=>x.open);
$('#all').innerHTML=icon('layers',18)+(all?'全部收起':'全部展开');
}
let current=-1;
function render(i,scroll){
if(current!==i){
current=i;
tabs.querySelectorAll('a').forEach((e,k)=>k===i?e.setAttribute('aria-current','date'):e.removeAttribute('aria-current'));
let [,,title,intro,rows]=dayData[i];
$('#day').innerHTML='<div class="heading"><div><small>DAY 0'+(i+1)+'</small><h2>'+title+'</h2></div><button id="all"></button></div><p class="intro">'+intro+'</p>'+foodJump(i)+'<div class="line">'+rows.map(card).join('')+'</div><div class="notes">日本比上海快 1 小时。航班按两地当地时间标注，其余为日本时间。大巴时间按现行时刻表列出，未订座，步行及排队时间另计。其余交通时间为估算。<div>'+tag(0)+'酒店房间 '+tag(1)+'行程已定 '+tag(2)+'自由选择 '+tag(3)+'待补信息</div></div>'+foodGuide(i)+'<div class="next">'+(i?'<a href="#day'+i+'">前一天</a>':'')+(i<4?'<a href="#day'+(i+2)+'">下一天 · '+dayData[i+1][0]+'</a>':'<a href="#list">查看行前清单</a>')+'</div>';
const els=[...document.querySelectorAll('article details')];
els.forEach(e=>e.addEventListener('toggle',syncAll));
$('#all').onclick=()=>{let op=els.some(e=>!e.open);els.forEach(e=>e.open=op);syncAll()};
syncAll()
}
if(scroll)$('#day').scrollIntoView({block:'start'});
}
function route(initial){
let hash=location.hash.slice(1),match=hash.match(/^day([1-5])$/);
const menu=hash.match(/^food([1-5])$/);
if(menu){render(+menu[1]-1,false);$('#'+hash).scrollIntoView();return}
if(match)render(+match[1]-1,true);
else{
if(initial||!hash)render(0,false);
if(hash==='list')$('#list').scrollIntoView();
if(hash==='top'||!hash)window.scrollTo(0,0)
}}
window.addEventListener('hashchange',()=>route(false));
document.addEventListener('click',e=>{
const a=e.target.closest('a[href^="#"]');
if(a&&a.hash===location.hash){e.preventDefault();route(false)}
});
const key='osaka-2027-family-tasks-v1';let saved=[];
try{saved=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(saved))saved=[]}catch{}
$('.tasks').innerHTML=tasks.map((t,i)=>'<label><input type="checkbox" '+(saved.includes(i)?'checked':'')+'><span>'+t+'</span></label>').join('');
function count(persist){
const ids=[...document.querySelectorAll('.tasks input')].flatMap((c,i)=>c.checked?[i]:[]);
$('progress').max=tasks.length;$('progress').value=ids.length;
$('#count').textContent=ids.length+' / '+tasks.length+' 已完成';
if(persist)try{localStorage.setItem(key,JSON.stringify(ids))}catch{$('#local').textContent='当前浏览器无法保存勾选记录，关闭页面后会丢失。'}
}
$('.tasks').onchange=()=>count(true);count(false);
$('#book').innerHTML=[
['2 月 1 日 · 全家去大阪',1,'东航 MU225<br>上海浦东 08:55　大阪关西 12:10<br>飞行 2 小时 15 分 · 两地当地时间'],
['2 月 4 日 · 我先返程',1,'东航 19:00–20:25<br>暂按日本出发、上海抵达。航班号及机场待核对。'],
['2 月 5 日 · 爸妈和弟弟',3,'起降时间、航班号和机场待补。'],
['大巴站点速查',2,'机场到酒店：T1 一楼 5 号站台，酒店 UM9 下车。<br>酒店去机场：阪急三番街 UM1，0 号站台。<br>神户三田：HERBIS 大阪出发，回程在奥莱 3 号站台。<div class="links">'+link(umTable,'机场时刻表')+link(sandaTable,'奥莱时刻表')+'</div>'],
['阪急大阪龙仕柏酒店',0,'Hotel Hankyu RESPIRE OSAKA<br>我　2 月 1–4 日 · 1 间 3 晚<br>爸妈和弟弟　2 月 1–5 日 · 1 间 4 晚<br>常规 15:00 入住，12:00 退房<br>'+places.hotel[1]+'<div class="links">'+map('hotel')+link(hotel+'/info','酒店官网')+'</div>']
].map(([n,s,t])=>'<section><h3>'+n+' '+tag(s)+'</h3><p>'+t+'</p></section>').join('')+'<p class="fine">按家庭行程记录。请以电子客票和酒店订单为准。</p>';
const dialog=$('dialog');
$('#quick').onclick=()=>dialog.showModal();
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&(e.clientX<dialog.getBoundingClientRect().left||e.clientX>dialog.getBoundingClientRect().right||e.clientY<dialog.getBoundingClientRect().top||e.clientY>dialog.getBoundingClientRect().bottom))dialog.close()};
route(true);
