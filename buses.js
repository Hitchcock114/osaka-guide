// 2026-12-30 · scheduled local times, checked against KATE UM and Shinki weekday timetable.
const umTable='https://www.kate.co.jp/scn/timetable/detail/UM';
const umStop='https://www.hankyu-kankobus.co.jp/limousine/busstop/12493/';
const kixStop='https://www.kate.co.jp/scn/kix_busstop/';
const um9='https://www.kate.co.jp/scn/busstop/detail/4400';
const sandaTable='https://www.premiumoutlets.co.jp/kobesanda/access/bus_schedule_root3.html';
const operator='https://www.shinkibus.co.jp/highway/category/route_guidance/sanda_express.html';
const weekdayPDF='https://www.shinkibus.co.jp/sys/whatsnew/download/2625#page=1';
const plaza='https://www.herbis.jp/access/distant/';
const hankyu='34.7055378,135.4987709', herbis='34.6998834,135.4943886';
const walk=(coord,back=false)=>{
const h='Hotel+Hankyu+RESPIRE+OSAKA';
return 'https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+(back?coord:h)+'&destination='+(back?h:coord)
};
const airportFare='成人单程 1,800 日元，14 天内往返 3,300 日元。弟弟未满 6 岁，随大人乘车不占座可免费，单独坐一个座位买 900 日元儿童票。建议给他单独买座。先到先上，满座等下一班。';
const kobeFare='成人单程 790 日元，儿童票 400 日元。弟弟的购票规则请上车前确认。无需预约，满座等下一班。用 ICOCA 等交通卡时上下车都刷卡，现金乘车时上车取整理券，下车付清，备好零钱。';
const airportLinks=[['中文时刻表',umTable],['0 号站台实景',umStop],['阪急三番街地图','https://www.kate.co.jp/scn/busstop/detail/4395'],['票价规则','https://www.kate.co.jp/guide/']];
const kobeLinks=[['奥莱平日时刻表',sandaTable],['神姬巴士时刻表 PDF',weekdayPDF],['神姬巴士乘车指南',operator],['HERBIS 车站实景',plaza]];
const busPlans={
arrive:{
from:'关西机场 T1',to:'酒店 UM9',head:'大阪站前线 UM · 往梅田',
board:'T1 一楼 5 号站台',off:'淀桥梅田塔一楼北侧 2 号位',
ask:'このバスはホテル阪急レスパイア大阪に停まりますか？',
meaning:'这班车停阪急大阪龙仕柏酒店吗？',
rows:[['13:30','14:30'],['13:40','14:40'],['13:50','14:50'],['14:00','15:00'],['14:10','15:10'],['14:20','15:20']],
tip:'12:10 落地，先入境、取行李。若从 T1 出来，去一楼外的 5 号站台，找「大阪駅前（梅田）」。买票时出示下方日文。确认停 UM9 后再上车，下车后到酒店 9 楼办入住。若改在 T2 到达，在 1 号站台按官网 T2 栏查车。',fare:airportFare,links:[['中文时刻表',umTable],['机场站台图',kixStop],['酒店下车点',um9],['票价规则','https://www.kate.co.jp/guide/']],photo:'kix1'
},
go:{
from:'HERBIS 大阪',to:'神户三田奥莱',head:'神姬巴士 · 三田～新大阪线',
board:'大阪梅田（ハービス大阪）',off:'神戸三田プレミアム・アウトレット',
ask:'このバスは神戸三田プレミアム・アウトレットに停まりますか？',
meaning:'这班车停神户三田奥特莱斯吗？',
rows:[['08:40','09:35'],['09:10','10:05'],['09:30','10:25'],['10:10','11:05'],['10:40','11:35']],
tip:'建议 08:30 离开酒店，往大阪站西南侧走。到 HERBIS PLAZA ENT 地下 1 楼巴士总站，争取 08:55 前排好队。具体站台号以现场屏幕为准。认准途经「神戸三田アウトレット」的车，经过「イオンモール神戸北」先别下，下一站才是奥莱。',
fare:kobeFare,links:[['酒店步行到车站',walk(herbis)],...kobeLinks],photo:'herbis'
},
back:{
from:'神户三田奥莱',to:'HERBIS 大阪',head:'神姬巴士 · 往大阪梅田、新大阪',
board:'奥莱巴士站 3 号站台',off:'大阪梅田（ハービス大阪）',
ask:'このバスは大阪梅田のハービス大阪に停まりますか？',meaning:'这班车停大阪梅田的 HERBIS 大阪吗？',
rows:[['14:35','15:29'],['15:05','15:59'],['16:05','17:09'],['16:35','17:39'],['17:05','18:09']],
tip:'建议 15:40 收好购物袋，15:50 到奥莱 3 号站台。找「ハービス大阪・新大阪駅」方向，在 HERBIS 大阪下车，步行回酒店。若提前走，15:05 后下一班是 16:05。晚间部分车只停大阪站樱桥口，需再看官网。',fare:kobeFare,links:[['下车后步行回酒店',walk(herbis,true)],...kobeLinks],photo:'out'
},
leave:{
from:'阪急三番街',to:'关西机场 T1',head:'机场利木津巴士 · 关西机场方向',
board:'阪急三番街 UM1 · 0 号站台',off:'关西机场 T1 四楼国际出发层',
ask:'関西空港行きのリムジンバスの０番のりばはどこですか？',meaning:'去关西机场的利木津巴士 0 号站台在哪里？',
rows:[['14:00','15:00'],['14:10','15:10'],['14:20','15:20'],['14:30','15:30'],['14:40','15:40']],
tip:'若机票确认从关西机场 T1 出发，13:50 带齐行李离开酒店，14:05 前到「阪急高速バス大阪梅田ターミナル（阪急三番街）」0 号站台。在售票机购票，排队上车。按计划抵达后距 19:00 起飞还有 3 小时 40 分。若从 T2 起飞，同班车 15:31 到，建议提早一班。',fare:airportFare,links:[['酒店步行到车站',walk(hankyu)],...airportLinks],photo:'air4'
}
};
busPlans.family={...busPlans.leave,to:'关西机场',off:'按机票核实 T1 或 T2',rows:[],
tip:'先确认三人从关西机场 KIX 起飞。退房后带齐行李，到「阪急高速バス大阪梅田ターミナル（阪急三番街）」0 号站台，在售票机买票。出门前再查一次班次和路况。'};
const toAirport='04:50/05:57/05:48 05:05/06:12/06:03 05:15/06:22/06:13 05:30/06:26/06:37 05:45/06:41/06:52 06:00/06:56/07:07 06:15/07:11/07:22 06:30/07:26/07:37 06:40/07:36/07:47 06:50/07:46/07:57 07:00/08:00/08:11 07:10/08:10/08:21 07:20/08:20/08:31 07:30/08:30/08:41 07:40/08:40/08:51 07:50/08:50/09:01 08:00/09:00/09:11 08:10/09:10/09:21 08:20/09:20/09:31 08:30/09:30/09:41 08:40/09:40/09:51 08:50/09:50/10:01 09:00/10:00/10:11 09:15/10:15/10:26 09:30/10:30/10:41 09:45/10:45/10:56 09:55/10:55/11:06 10:10/11:10/11:21 10:20/11:20/11:31 10:30/11:30/11:41 10:45/11:45/11:56 11:00/12:00/12:11 11:15/12:15/12:26 11:30/12:30/12:41 11:40/12:40/12:51 11:50/12:50/13:01 12:00/13:00/13:11 12:10/13:10/13:21 12:20/13:20/13:31 12:30/13:30/13:41 12:40/13:40/13:51 12:50/13:50/14:01 13:00/14:00/14:11 13:10/14:10/14:21 13:20/14:20/14:31 13:30/14:30/14:41 13:40/14:40/14:51 13:50/14:50/15:01 14:00/15:00/15:11 14:10/15:10/15:21 14:20/15:20/15:31 14:30/15:30/15:41 14:40/15:40/15:51 14:50/15:50/16:01 15:00/16:00/16:11 15:10/16:10/16:21 15:20/16:20/16:31 15:30/16:30/16:41 15:40/16:40/16:51 15:50/16:50/17:01 16:00/17:00/17:11 16:10/17:10/17:21 16:20/17:20/17:31 16:30/17:30/17:41 16:40/17:40/17:51 16:50/17:50/18:01 17:00/18:00/18:11 17:15/18:15/18:26 17:30/18:30/18:41 17:45/18:45/18:56 18:00/19:00/19:11 18:10/19:06/19:17 18:20/19:16/19:27 18:30/19:26/19:37 18:45/19:41/19:52 19:00/19:56/20:07 19:10/20:06/20:17 19:20/20:16/20:27 19:40/20:36/20:47 20:00/20:56/ 20:20/21:16/ 20:40/21:36/ 21:15/22:11/ 21:35/22:31/'.split(' ').map(x=>x.split('/'));
const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3,5));
const asTime=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function pickBus(time,terminal){
const latest=minutes(time)-210;
const trips=toAirport.filter(t=>t[terminal]&&minutes(t[terminal])<=latest);
const chosen=trips.at(-1);
if(!chosen)return '当天首班车来不及预留 3 小时 30 分。请提前安排其他交通或前一晚住机场附近。';
const prior=trips.at(-2);
return '建议 '+asTime(minutes(chosen[0])-35)+' 从酒店出门，乘 '+chosen[0]+' 的车，预计 '+chosen[terminal]+' 抵达 T'+terminal+'。'+(prior?'如担心堵车，可提前坐 '+prior[0]+' 这班。':'这是符合条件的首班车，请提前排队。')
}
function calculator(){
return '<div class="calculator"><h4>按航班选大巴</h4><p>按日本时间，预留至少 3 小时 30 分到机场，另留 35 分钟步行、购票和排队。</p><div><label>2 月 5 日起飞<input id="flyAt" type="time" required></label><label>航站楼<select id="terminal"><option value="">请选择</option><option value="1">KIX T1</option><option value="2">KIX T2</option></select></label></div><output id="choice" aria-live="polite">填入起飞时间并选择航站楼，即可查看建议班次。</output><p class="fine">仅供试算，不会修改机票或保存输入。</p></div>'
}
function calculate(){
const t=$('#flyAt').value,terminal=$('#terminal').value;
$('#choice').textContent=t&&terminal?pickBus(t,terminal):'填入起飞时间并选择航站楼，即可查看建议班次。'
}
document.addEventListener('input',e=>{if(['flyAt','terminal'].includes(e.target.id))calculate()});
function busDetails(key,start){
const p=busPlans[key], isKobe=key==='go'||key==='back';
const caution=isKobe?'2 月 3 日周三，请看「平日」栏。':'酒店 UM9 只下客。去机场请到阪急三番街 UM1，别在酒店门口等。';
const tbl=key==='family'?calculator():'<table><caption>建议及备选班次 · 日本时间</caption><thead><tr><th>'+p.from+' 发</th><th>'+p.to+' 到</th><th>选择</th></tr></thead><tbody>'+p.rows.map(([a,b])=>'<tr class="'+(a===start?'picked':'')+'"><td>'+a+'</td><td>'+b+'</td><td>'+(a===start?'建议':'备选')+'</td></tr>').join('')+'</tbody></table>';
const [alt,by,url,lic,label]=photos[p.photo];
return '<div class="more bus"><div class="notice">'+caution+'</div><div class="busgrid"><div><h4>'+p.head+'</h4><dl><div><dt>上车</dt><dd>'+p.board+'</dd></div><div><dt>下车</dt><dd>'+p.off+'</dd></div></dl><p>'+p.tip+'</p><div class="phrase"><strong>给工作人员看</strong><p lang="ja">'+p.ask+'</p><span>'+p.meaning+'</span></div><p>'+p.fare+'</p></div><div>'+tbl+'<div class="links">'+p.links.map(([n,u])=>link(u,n,n.includes('时刻表')&&!n.includes('PDF')?'map':'')).join('')+'</div><p class="fine">按 2026 年 12 月 30 日官网时刻整理。可能遇到满座、堵车或调班，出发前再核对。<br>'+link(url,alt+' · '+by)+(lic?' / '+link('https://creativecommons.org/licenses/'+lic+'/',label)+'（缩放）':'')+'。照片仅用于辨认环境。</p></div></div></div>'
}
