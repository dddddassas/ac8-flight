// Classic scripts also work when opened locally without an HTTP server.
window.flightMoves = {};
const languages = {'zh-CN':'简体中文','zh-Hant':'繁體中文',ja:'日本語',en:'English'};
const langKey='flight-lab.language.v1';
const dictionary = [
  ["语言","語言","言語","Language"],
  ["飞行动作图解","飛行動作圖解","飛行マニューバ図解","Flight manoeuvres"],
  ["空战奇兵8 希孚之翼","空戰奇兵8 希孚之翼","エースコンバット8 ウイングス・オブ・シーヴ","ACE COMBAT 8: WINGS OF THEVE"],
  ["24 秒演示","24 秒示範","24秒の動画","24s demo"],
  ["双机对照","雙機對照","2機を比較","Compare"],
  ["俯仰","俯仰","ピッチ","Pitch"],
  ["反向　↑ 抬头　↓ 低头","反向　↑ 抬頭　↓ 低頭","反転　↑ 機首上げ　↓ 機首下げ","Inverted　↑ Nose up　↓ Nose down"],
  ["标准　↓ 抬头　↑ 低头","標準　↓ 抬頭　↑ 低頭","標準　↓ 機首上げ　↑ 機首下げ","Standard　↓ Nose up　↑ Nose down"],
  ["手柄","手掣","コントローラー","Controller"],
  ["上一招","上一招","前の技","Previous move"],
  ["下一招","下一招","次の技","Next move"],
  ["选择动作","選擇動作","技を選ぶ","Choose a manoeuvre"],
  ["推荐","推薦","おすすめ","Default"],
  ["侧面","側面","側面","Side"],
  ["后方","後方","後方","Rear"],
  ["俯视","俯視","真上","Top"],
  ["放大跟机","放大跟機","拡大追尾","Follow"],
  ["放大并置中飞机，切换动作时保留","放大並置中飛機，切換動作時保留","機体を拡大し、画面の中央に固定します。技を切り替えても維持されます。","Zoom in and keep the plane centred across manoeuvres"],
  ["游戏用途","遊戲用途","ゲームでの使い道","In the game"],
  ["立体航迹动画，可拖动旋转视角","立體航跡動畫，可拖動旋轉視角","飛行経路の3Dアニメーション。ドラッグで視点を回転できます。","3D flight path. Drag to rotate the view."],
  ["机头指向","機頭指向","機首の向き","Nose"],
  ["移动方向","移動方向","進行方向","Motion"],
  ["完整航迹","完整航跡","全飛行経路","Full path"],
  ["拖动画面旋转视角","拖動畫面旋轉視角","ドラッグで視点を回転","Drag to rotate"],
  ["暂停","暫停","一時停止","Pause"],
  ["播放","播放","再生","Play"],
  ["重播","重播","最初から","Replay"],
  ["上一格","上一格","前のコマ","Previous frame"],
  ["下一格","下一格","次のコマ","Next frame"],
  ["播放进度","播放進度","再生位置","Playback position"],
  ["速度","速度","速度","Speed"],
  ["连播","連播","連続再生","Play all"],
  ["跳到指定步骤","跳到指定步驟","ステップを選ぶ","Jump to a step"],
  ["现实飞行","現實飛行","実際の飛行","Real flight"],
  ["空格键暂停　← → 逐格　↑ ↓ 换招","空白鍵暫停　← → 逐格　↑ ↓ 換招","スペースで一時停止　← → コマ送り　↑ ↓ 技の切り替え","Space to pause　← → frame by frame　↑ ↓ change move"],
  ["怎样看动画？哪些操作已获确认？","怎樣看動畫？哪些操作已獲確認？","アニメの見方と、ゲーム内で確認できた操作について","How to read the animation and what’s been verified"],
  ["向上推杆","向上推桿","上に倒す","push up"],
  ["向下拉杆","向下拉桿","下に引く","pull down"],
  ["正飞时，{up}抬头，{down}低头。","正飛時，{up}抬頭，{down}低頭。","水平飛行時は、機首を上げるには左スティックを{up}。下げるには{down}。","When upright, {up} to raise the nose and {down} to lower it."],
  ["01　姿态控制","01　姿態控制","01　姿勢制御","01　Attitude"],
  ["02　改变航迹","02　改變航跡","02　飛行経路の変更","02　Changing course"],
  ["03　过失速机动 PSM","03　過失速機動 PSM","03　失速後機動 PSM","03　Post-stall (PSM)"],
  ["04　延伸与辨认","04　延伸與辨認","04　応用と見分け方","04　Variations"],
  ["实际取舍","實際取捨","利点と制約","Trade-offs"],
  ["练习重点","練習重點","練習のコツ","Practice tip"],
  ["跳至步骤","跳至步驟","ステップへ移動","Go to step"],
  ["基本操控","基本操控","基本操作","Basic controls"],
  ["攻略示范","攻略示範","攻略例","Guide example"],
  ["未确认可重现","未確認可重現","再現未確認","Unconfirmed"],
  ["玩家变化","玩家變化","プレイヤーの応用例","Player variation"],
  ["用途","用途","用途","Purpose"],
  ["条件","條件","条件","Conditions"],
  ["操作","操作","操作","Controls"],
  ["步骤","步驟","ステップ","Step"],
  ["目的","目的","狙い","Why"],
  ["特技动作图例 · IAC","特技動作圖例 · IAC","曲技飛行図 · IAC","Aerobatic figures · IAC"],
  ["Expert 操控 · 官方","Expert 操控 · 官方","Expert 操作 · 公式","Expert controls · Official"],
  ["高迎角研究 · NASA","高迎角研究 · NASA","高迎角の研究 · NASA","High angle of attack · NASA"],
  ["PSM 操作 · PowerPyx","PSM 操作 · PowerPyx","PSM 操作 · PowerPyx","PSM controls · PowerPyx"],
  ["实机视频 · 眼镜蛇","遊戲實錄 · 眼鏡蛇","プレイ動画 · コブラ","Gameplay · Cobra"],
  ["实机视频 · 后空翻","遊戲實錄 · 後空翻","プレイ動画 · クルビット","Gameplay · Kulbit"],
  ["玩家示范 · PSM","玩家示範 · PSM","プレイヤーの実演 · PSM","Player demo · PSM"],
  ["玩家动作分类","玩家動作分類","技の分類 · プレイヤー資料","Community move list"],
  ["落叶飘 · AOPA","落葉飄 · AOPA","木の葉落とし · AOPA","Falling leaf · AOPA"],
  ["High-G 操作","High-G 操作","ハイGターンの操作","High-G controls"],
  ["刀锋飞行 · IAC","刀鋒飛行 · IAC","ナイフエッジ · IAC","Knife-edge · IAC"],
  ["键盘示范 · 2:02","鍵盤示範 · 2:02","キーボード操作 · 2:02","Keyboard demo · 2:02"],
  ["查看全部 13 招立体动画 ↗","查看全部 13 招立體動畫 ↗","全13種の3Dアニメを見る ↗","See all 13 moves in 3D ↗"],
  ["同样抬头，怎么就翻过去了？","同樣抬頭，怎麼就翻過去了？","同じように機首を上げたのに、なぜ片方だけ一回転？","Both noses go up. Why does only one plane flip?"],
  ["看橙色机头朝哪里，虚线是飞过的路径。","看橙色機頭朝哪裏，虛線是飛過的路徑。","オレンジ色の機首に注目。点線は飛んできた経路です。","Watch the orange nose. The dotted line shows where the plane has been."],
  ["‹ 一格","‹ 一格","‹ 戻る","‹ Frame"],
  ["一格 ›","一格 ›","進む ›","Frame ›"],
  ["动画进度","動畫進度","アニメの再生位置","Animation position"],
  ["播放速度","播放速度","再生速度","Playback speed"],
  ["亮色键代表按住，圆点代表左摇杆。按空格键暂停，方向键逐格看。","亮色鍵代表按住，圓點代表左搖桿。按空白鍵暫停，方向鍵逐格看。","点灯中のボタンは長押し、丸は左スティックです。スペースで一時停止、左右キーでコマ送り。","Hold the lit buttons. The dot is the left stick. Use Space to pause and the arrow keys to step through."],
  ["观看实机操作 ↗","觀看遊戲實錄 ↗","プレイ動画を見る ↗","Watch gameplay ↗"],
  ["选择支持这种机动的机体，例如 F-22A。","選擇支援這種機動的機體，例如 F-22A。","F-22A など、この機動に対応した機体を選びます。","Choose a plane that supports this move, such as the F-22A."],
  ["已放慢并夸张显示动作，实际操作不用照着动画掐秒。","已放慢並誇張顯示動作，實際操作不用照着動畫掐秒。","動きを強調してゆっくり再生しています。ゲームではこの秒数に合わせる必要はありません。","The motion is exaggerated and slowed down. Timing in the game will differ."],
  ["眼镜蛇","眼鏡蛇","コブラ","Cobra"],
  ["后空翻","後空翻","クルビット","Kulbit"],
  ["减速至 500 km/h 以下","減速至 500 km/h 以下","500 km/h 未満まで減速","Slow to below 500 km/h"],
  ["松开扳机，摇杆回中","放開扳機，搖桿回中","トリガーを離し、スティックを中央に戻す","Release the triggers and centre the stick"],
  ["同时按两个扳机，稍等一下","同時按兩個扳機，稍等一下","両トリガーを同時に押し、一拍待つ","Press both triggers together and wait a beat"],
  ["{up}到底，机头抬起","{up}到底，機頭抬起","左スティックをいっぱいまで{up}。機首が上がる","To raise the nose, {up} all the way"],
  ["松开双扳机，保持{up}","放開雙扳機，保持{up}","両トリガーを離す。引き続きスティックを{up}","Release both triggers and continue to {up}"],
  ["按加速，继续{up}，翻足一圈","按加速，繼續{up}，翻足一圈","加速しながら引き続き{up}。一回転する","Accelerate and continue to {up} for a full flip"],
  ["按加速，{down}，压回机头","按加速，{down}，壓回機頭","加速しながら{down}。機首を戻す","Accelerate and {down} to lower the nose"],
  ["摇杆回中，继续平飞","搖桿回中，繼續平飛","スティックを中央に戻して水平飛行","Centre the stick and fly level"],
  ["① 两架一起减速","① 兩架一起減速","① 2機とも減速","① Both slow down"],
  ["② 一起抬头","② 一起抬頭","② どちらも機首を上げる","② Both pitch up"],
  ["③ 眼镜蛇{down}，后空翻{up}","③ 眼鏡蛇{down}，後空翻{up}","③ コブラは{down}。クルビットは{up}。","③ For the Cobra, {down}. For the Kulbit, {up}."],
  ["④ 两架都回到水平","④ 兩架都回到水平","④ 2機とも水平に戻る","④ Both return to level flight"],
  ["← 飞行动作图解","← 飛行動作圖解","← 飛行マニューバ図解","← Flight manoeuvres"],
  ["机头朝上，飞机往哪飞？","機頭朝上，飛機往哪裏飛？","機首が上を向いたら、機体はどこへ進む？","Nose up. Which way is the plane going?"],
  ["四个飞行动作的无声字幕动画","四個飛行動作的無聲字幕動畫","4つの飛行マニューバの字幕付き動画（音声なし）","Silent animation of four manoeuvres with captions"],
  ["库尔比特","庫爾比特","クルビット","Kulbit"],
  ["向上掉头","向上掉頭","インメルマン","Immelmann"],
  ["向下掉头","向下掉頭","スプリットS","Split-S"],
  ["看全部 13 个动作 →","看全部 13 個動作 →","全13種を見る →","Explore all 13 moves →"],
  ["24 秒 · 无声字幕 · 动画示意","24 秒 · 無聲字幕 · 動畫示意","24秒 · 字幕付き · 音声なし","24 seconds · Captioned · Silent animation"],
  ["下载 MP4","下載 MP4","MP4 をダウンロード","Download MP4"],
  ["过失速机动","過失速機動","失速後機動","Post-stall manoeuvres"],
  ["上方的游戏场景是选招例子，单机动画示范自己的航迹，并不保证每次都能追上或闪开。点击播放列下的数字，可停在指定步骤。先看橙色机头和绿色箭头有没有分开，再看两条翼尖留下的烟线。机头转了，飞行路线未必立刻跟着转。纯滚转时两个方向近乎重叠，切换后方视角可以看清机翼。","上方的遊戲情境是選招例子。單機動畫只顯示自己的航跡，並不保證每次都能追上或閃開。點播放列下的數字，可停在指定步驟。先看橙色機頭與綠色箭頭有沒有分開，再看兩邊翼尖留下的煙線。機頭轉了，航跡未必立即跟着轉。純滾轉時兩個方向近乎重疊，切到後方就能看清機翼。","上のゲーム例は技を選ぶ目安です。アニメは自機の軌跡だけを示し、追いついたり回避できたりする保証はありません。再生バーの下の数字で各ステップに止められます。まずオレンジの機首と緑の矢印が離れるかを見て、次に両翼端の煙を追ってください。機首が向きを変えても進路はすぐには変わりません。ロールだけなら両者はほぼ重なるので、後方から翼を見てみましょう。","The scenarios above suggest when to try a move in the game. The animation shows only your own path. It can’t guarantee you’ll catch or dodge another plane. Select a number below the timeline to pause at that step. Watch the orange nose and green arrow separate, then follow the two wingtip trails. The nose can turn before the flight path does. In a pure roll the arrows overlap, so switch to the rear view to see the wings."],
  ["亮起的键代表按住，圆点是左摇杆。采用 Expert 操控。","亮起的鍵代表按住，圓點是左搖桿。採用 Expert 操控。","点灯中のボタンは長押し、丸は左スティックです。操作タイプは Expert です。","Hold the lit buttons. The dot shows the left stick. The examples use Expert controls."],
  ["图中只标主要输入，微调及动作时间依机型而变。连播会从当前一招开始循环全部 13 招。","圖中只標主要輸入，微調及動作時間依機型而變。連播會從當前一招開始循環全部 13 招。","主な入力だけを表示しています。微調整とタイミングは機体によって変わります。連続再生では今の技から全13種を繰り返します。","Only the main inputs are shown. Timing and fine adjustments vary by aircraft. Play all loops through the 13 moves starting with the current one."],
  ["PSM 是过失速机动的统称。500 km/h 以下是游戏攻略的触发提示，并非真机的失速速度。现实失速取决于迎角等因素。动画以原创机体及简化路径解释动作，箭头只表示方向，距离、速度及时间均不按比例。现实部分只解释用途和物理限制，不作飞行训练。","PSM 是過失速機動的統稱。500 km/h 以下是遊戲攻略的觸發提示，並非真機的失速速度。現實失速取決於迎角等因素。動畫以原創機體和簡化航跡解釋動作，箭頭只表示方向，距離、速度及時間均不按比例。現實部分只解釋用途和物理限制，不作飛行訓練。","PSM は失速後機動の総称です。500 km/h 未満というのはゲーム攻略での目安です。実機の失速は迎角などに左右されます。オリジナルの機体と簡略化した経路を使い、矢印は方向のみを示します。距離、速度、時間は実際の縮尺とは異なります。実機の解説は用途と物理的な制約に限り、飛行訓練には使えません。","PSM stands for post-stall manoeuvre. The 500 km/h figure comes from a game guide. Real stalls depend on factors such as angle of attack. The animation uses an original model and simplified paths. Arrows show direction only. Distance, speed and time are illustrative. The real-flight notes cover purpose and physical limits only. They are unsuitable for flight training."],
  ["「基本操控」按官方 Expert 操作原理组合，并非游戏另设的招式。「攻略示范」有第 8 代操作资料。「玩家变化」及「概念示意」会标明未确认的细节。来源可在每招下方开启。","「基本操控」按官方 Expert 操作原理組合，遊戲沒有另設招式。「攻略示範」有第 8 代操作資料。「玩家變化」和「概念示意」會標明未確認的細節。來源可在每招下方開啟。","「基本操作」は公式の Expert 操作を組み合わせたもので、専用コマンドはありません。「攻略例」には本作の操作資料があります。プレイヤーの応用例や概念図では未確認の点を明記しています。各技の下に出典があります。","Moves marked “Basic controls” combine official Expert inputs without a dedicated command. Guide examples have documentation for ACE COMBAT 8. Player variations and illustrations flag any unverified details. Sources are linked below each move."],
];
const phrases = new Map(dictionary.map(row=>[row[0],row]));
function initialLanguage(){
  const query = new URL(location.href).searchParams.get('lang');
  if(Object.hasOwn(languages,query))return query;
  try{
    const saved=localStorage.getItem(langKey);
    if(Object.hasOwn(languages,saved))return saved;
  }catch{}
  for(const locale of navigator.languages || [navigator.language]){
    if(/^zh/i.test(locale))return /Hant|TW|HK|MO/i.test(locale)?'zh-Hant':'zh-CN';
    if(/^ja/i.test(locale))return 'ja';
    if(/^en/i.test(locale))return 'en';
  }
  return 'zh-CN';
}
let lang=initialLanguage(),column;
function tr(key){return phrases.get(key)?.[column]??key}
const langMenu=document.createElement('select');
langMenu.id='language';
for(const [value,text] of Object.entries(languages))langMenu.add(new Option(text,value));
const isVideo=!!document.querySelector('video'),isPair=!!document.querySelector('#stage');
const bindings=[];
const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
  const node=walker.currentNode,source=node.data,key=source.trim();
  if(phrases.has(key))bindings.push(()=>node.data=source.replace(key,tr(key)));
}
for(const el of document.querySelectorAll('[aria-label],[title]')){
  for(const attr of ['aria-label','title']){
    const key=el.getAttribute(attr);
    if(key)bindings.push(()=>el.setAttribute(attr,tr(key)));
  }
}
if(isVideo)document.querySelector('nav').append(langMenu);
else if(isPair)document.querySelector('main>div').append(langMenu);
else document.querySelector('header .spacer').after(langMenu);

function applyLanguage(value){
  lang=value;
  column=Object.keys(languages).indexOf(lang);
  document.documentElement.lang=lang;
  langMenu.value=lang;
  langMenu.setAttribute('aria-label',tr('语言'));
  try{localStorage.setItem(langKey,lang)}catch{}
  bindings.forEach(update=>update());
  const game=tr('空战奇兵8 希孚之翼');
  document.querySelector('main small').textContent=game+'　/　'+(isPair?tr('过失速机动')+'　·　':'')+'宇间格物';
  const caption=isVideo?tr('机头朝上，飞机往哪飞？'):isPair?tr('眼镜蛇')+' & '+tr('后空翻'):tr('飞行动作图解');
  document.title=caption+' | '+game;
  document.querySelector('meta[name="description"]').content=game+' · '+(isVideo?tr('四个飞行动作的无声字幕动画'):isPair?tr('同样抬头，怎么就翻过去了？'):[
    '玩家自制飞行动作图解。13 个动作，能慢放、逐帧、换视角，支持正反向摇杆。动画仅作游戏示意。',
    '玩家自製飛行動作圖解。13 個動作，可慢放、逐格、切換視角，支援正反向搖桿。動畫僅作遊戲示意。',
    '全13種の飛行マニューバをスロー再生やコマ送りで見られるファン制作の図解です。視点の変更やピッチの反転に対応。',
    'Explore 13 manoeuvres in this fan-made guide. Slow them down, step through frames, rotate the view or invert pitch.'
  ][column]);
  for(const link of document.querySelectorAll('a[href*=".html"]')){
    const target=new URL(link.href);
    target.searchParams.set('lang',lang);
    link.href=target.href;
  }
}
applyLanguage(lang);
langMenu.onchange=()=>{
  applyLanguage(langMenu.value);
  const address=new URL(location.href);
  address.searchParams.set('lang',lang);
  try{history.replaceState(history.state,'',address)}catch{}
  window.dispatchEvent(new Event('flightlanguage'));
};
