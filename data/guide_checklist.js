window.__BG3_GUIDE_CHECKLIST__ = {
    "title":  "《博德之门3》荣誉模式 4 人零浪费全通关攻略 · 查漏补缺基准库",
    "version":  "Patch 8",
    "permaBonuses":  [
                         {
                             "id":  "hag_hair",
                             "act":  "Act 1",
                             "name":  "鬼婆的头皮 (+1 任意属性)",
                             "target":  "游侠 (+1 敏捷)",
                             "detail":  "17基础 + 1(头皮) = 18 -\u003e 专长+2 = 20 -\u003e 失落之镜+2 = 22（全偶数0浪费）。切勿给投掷蛮或圣武士，避免24上限溢出！",
                             "warning":  "埃赛尔婶婶血量降至20%以下等她回合投降触发交易，打死则无头皮；必须检定同时保留梅丽娜。",
                             "detectQuest":  {
                                                 "questId":  "HIDDEN_HAG_Reward",
                                                 "steps":  [
                                                               "HagReward"
                                                           ]
                                             },
                             "detectStats":  [
                                                 "Hag_MysteriousGift"
                                             ]
                         },
                         {
                             "id":  "durge_cloak",
                             "act":  "Act 1",
                             "name":  "死亡追踪者斗篷（邪念剧情）",
                             "target":  "游侠 / 邪念主角",
                             "detail":  "击杀目标后隐身2回合，荣誉模式刺客开战与脱离神器。",
                             "warning":  "如需保阿尔菲拉拿第2幕威能长袍，务必先在林地/村落触发并击晕阿尔菲拉（非致命），当晚长休由替补女诗人奎尔顶替。",
                             "detectQuest":  {
                                                 "questId":  "ORI_Avatar_DarkUrge",
                                                 "steps":  [
                                                               "AlfiraKilled_Reward",
                                                               "KilledAlfira",
                                                               "KilledBardBackup"
                                                           ]
                                             },
                             "detectStats":  [
                                                 "UNI_DarkUrge_Bhaal_Cloak"
                                             ]
                         },
                         {
                             "id":  "volo_eye",
                             "act":  "Act 1",
                             "name":  "瓦罗的魔眼（永久识破隐形）",
                             "target":  "圣武士",
                             "detail":  "地精营地解救瓦罗至营地后进行手术，获得永久9米识破隐形，站前排最容易照出隐身刺客。",
                             "warning":  "手术完成后瓦罗会离开营地，先清空/买光瓦罗身上《轻声承诺》等好东西再做手术！",
                             "detectQuest":  {
                                                 "questId":  "DEN_VoloAdventure",
                                                 "steps":  [
                                                               "VoloFree",
                                                               "VoloCamp"
                                                           ]
                                             },
                             "detectStats":  [
                                                 "DEN_VoloOperation_ErsatzEye"
                                             ]
                         },
                         {
                             "id":  "loviatar_love",
                             "act":  "Act 1",
                             "name":  "洛维塔之爱（半血以下攻击+豁免+2）",
                             "target":  "圣武士 或 游侠",
                             "detail":  "地精营地碎石圣所右侧找阿布迪拉克接受苦行鞭笞（脱掉护甲/通过3次检定）。",
                             "warning":  "一旦直接屠杀地精营地会永久错过此永久Buff！务必先做完鞭笞再清营地。",
                             "detectQuest":  {
                                                 "questId":  "HIDDEN_WLD_Boosters",
                                                 "steps":  [
                                                               "GOB_PainPriest_Penanced"
                                                           ]
                                             },
                             "detectStats":  [

                                             ]
                         },
                         {
                             "id":  "boooal_benediction",
                             "act":  "Act 1",
                             "name":  "布阿尔的祝福（鱼人祭坛 · 对流血目标攻击优势）",
                             "target":  "当前在场出战全队（极强！）",
                             "detail":  "**前置地点：**幽暗地域「溃烂海湾」可偷鸡不献祭队友全队拿永久 Buff：\n**① 隐身拆队：**提前拆队让高巧手盗贼隐身藏在旁边；\n**② 偷走镰刀：**主力触发对话选【调查】后停在对话界面，切隐身盗贼偷走狂热者普尔德里普身上的《布阿尔的镰刀》并走远；\n**③ DC20 游说：**切回对话选「既然你要血，我还有别的提议」并过 DC20 游说，游戏会直接给当时在场 4 名队友发放永久【布阿尔的祝福】（攻击流血目标优势）。",
                             "warning":  "仅当时在场的出战 4 人能吃到 Buff，营地队友拿不到。\n**① 禁全灭：**拿到后别把溃烂海湾的鱼人全杀光（全灭会导致该祝福立刻消失）。\n**② 击晕拿经验注意点：**可开【非致命攻击（击晕）】用纯近战打倒鱼人并确保至少留 1 只鱼人活着；注意 BOOOAL 本人无法击晕会必死，且长休后非暂时敌对的击晕怪可能被系统按死亡清理，最稳还是拿完直接走或明确留活口。",
                             "detectQuest":  null,
                             "detectStats":  [

                                             ],
                             "detectStatuses":  [
                                                    "BOOOAL_BENEDICTION"
                                                ]
                         },
                         {
                             "id":  "awakened_creche",
                             "act":  "Act 1.5",
                             "name":  "觉醒（灵吸怪威能改用附赠动作）",
                             "target":  "主角 / 吃蝌蚪的主控（极强！）",
                             "detail":  "养育间医务室坐上吉斯洋基净化器，连续通过 3 次高难度豁免检定（可叠神导+激励+守护戒指+祝福）后，该角色所有夺心魔蝌蚪技能（如《灵能打击》《黑洞》《幻影》等）永久转为【附赠动作】施放！",
                             "warning":  "第1次对话千万别跳过，务必坚持坐完3轮检定；若中途放弃或让莱埃泽尔坐走失败线就错过了。",
                             "detectQuest":  null,
                             "detectStats":  [

                                             ],
                             "detectStatuses":  [
                                                    "AWAKENED_BUFF"
                                                ]
                         },
                         {
                             "id":  "thay_book",
                             "act":  "Act 1 + Act 3",
                             "name":  "《塞尔死灵法术典籍》+ 塞尔词典",
                             "target":  "法师",
                             "detail":  "**Act 1（禁忌知识 +1感知豁免/检定）：**染疫村落药剂师地下室拿典籍 + 低语深地捡紫水晶解锁，过 3 次检定习得「死者交谈」与永久被动「禁忌知识」。\n**Act 3（+20临时生命 \u0026 4食尸鬼）：**巫术杂货铺读《萨奇亚特法典》，用《移除诅咒》驱散「萨奇亚特枯萎术(-5体)」即得永久「萨奇亚特振奋术(每日长休+20临时血)」，且原读者重看死灵书可学「死亡之舞」召 4 食尸鬼。",
                             "warning":  "**① 法典不绑定原读者：**《萨奇亚特法典》(+20临时生命) 可让另一名高血量/前排队友去读并移除诅咒白嫖，完全不影响第1幕看死灵书的队友后续解锁 4 食尸鬼！\n**② 失落之镜联动：**死灵书提供的「禁忌知识」可在第3幕失落之镜第二轮当必中献祭材料。",
                             "detectQuest":  {
                                                 "questId":  "FOR_DangerousBook_SUB_UseTome",
                                                 "steps":  [

                                                           ]
                                             },
                             "detectStats":  [
                                                 "FOR_DangerousBook"
                                             ]
                         },
                         {
                             "id":  "araj_potion",
                             "act":  "Act 2",
                             "name":  "永恒活力药水 (+2 力量)",
                             "target":  "投掷蛮",
                             "detail":  "月出之塔一楼炼金师阿拉杰处，带阿斯代伦去咬她一口即可兑换 +2 力量永久药水（17+1酒馆+2药水+2专长+2镜子 = 刚好24力上限）。",
                             "warning":  "必须带阿斯代伦同行且劝他咬阿拉杰；进入支配阴影/月出敌对前务必先兑换！",
                             "detectQuest":  null,
                             "detectStats":  [
                                                 "OBJ_BloodPotion_Astarion"
                                             ]
                         },
                         {
                             "id":  "githzerai_mind_barrier",
                             "act":  "Act 2",
                             "name":  "吉斯泽莱人的精神屏障（永久智力豁免优势）",
                             "target":  "主控 / 前排任意 1 人",
                             "detail":  "第2幕终战区域夺心魔殖民地，将恢复站附近的绿色罐子「苏醒意志」放入大脑档案室接口并吸收/净化其知识，获得永久被动：所有智力豁免检定享有优势。",
                             "warning":  "离开夺心魔殖民地进入第3幕后无法回头，击杀索姆前后务必顺路交互大脑档案室！",
                             "detectQuest":  null,
                             "detectStats":  [

                                             ],
                             "detectStatuses":  [
                                                    "COL_GITHZERAI_MIND_TECHNIQUE"
                                                ]
                         },
                         {
                             "id":  "mirror_of_loss",
                             "act":  "Act 3",
                             "name":  "失落之镜 (+2 自选主属性 / 可另刷 +1 贵族魅力)",
                             "target":  "全队每人 1 次（白毛影心除外；法官影心免检定）",
                             "detail":  "**【前置准备】**建议轮流佩戴《弯曲的智力头带》+《变形者的恩赐之戒(+1d4)》+《法师之友》+ 神导术 + 诗人激励 + 增强属性过检定。\n**【Step 1 解锁镜子】**任意 1 人选祈祷外选项过宗教 DC20 / 奥秘 DC25（或读旁边夜兰花洞「草草写就的笔记」跳过）。\n**【Step 2 第一轮：刷 +1 贵族魅力 · 可选，须先于 Step 3】**先献出记忆：看到「**...饥渴得到了满足**」即获永久 +1 贵族魅力（上限24）；「...不感兴趣」则未出（⚠️ 每人仅 6 段记忆 + 死灵书 = 最多 7 次，**务必留至少 1 段给 Step 3**；单存档不 SL 建议直接跳过 Step 2）。\n**【Step 3 第二轮：祈祷拿 +2 自选属性】**选「**祈祷**」过 DC25 宗教后献 1 段记忆（选死灵书「禁忌知识」必中且不丢被动），看到「**...对你着迷**」后 6 选 1 记忆按 **力 / 敏 / 体 / 智 / 感 / 魅** 顺序选永久 +2（上限24），最后用《移除诅咒》或长休清除 -2 减益。",
                             "warning":  "**① 影心专属差异：**白毛影心（叛莎尔线）无法获取镜子奖励；法官影心（黑化线）无需过任何检定直拿 +2，但无法刷 +1 贵族魅力。\n**② 锁定规则：**若先过祈祷拿了 +2 主属性，该角色的镜子会立刻永久锁定，无法再回头刷 +1 贵族魅力！\n**③ 次数铁律：**《移除诅咒》只清除 -2 属性减益，不会重置献祭次数。",
                             "detectQuest":  null,
                             "detectStats":  [

                                             ]
                         },
                         {
                             "id":  "sweet_stone_features",
                             "act":  "Act 3",
                             "name":  "雕塑常驻祝福术（+1d4 命中与全豁免）",
                             "target":  "带风险戒指的 1号位 / 核心输出",
                             "detail":  "利文顿「末日马戏团」找斯托尼与博尼花费 5000 金币为指定角色定制雕塑，雕塑所属角色在长休后获得永久被动【常驻祝福术】（攻击掷骰与全豁免 +1d4）。",
                             "warning":  "全周目只能做 1 座雕塑；若战斗中被覆盖了回合制祝福术，需长休后自动恢复。极度适合兜住《风险戒指》的豁免劣势！",
                             "detectQuest":  null,
                             "detectStats":  [

                                             ],
                             "detectStatuses":  [
                                                    "WYR_CIRCUS_STATUEBLESS"
                                                ]
                         },
                         {
                             "id":  "anointed_splendour",
                             "act":  "Act 3",
                             "name":  "荣誉受膏（全豁免检定永久 +2）",
                             "target":  "主控 / 全队主输出（可偷回祭品零元白嫖！）",
                             "detail":  "**获取方式：**下城区「风暴海岸圣所」向任意神明（巴尔除外）捐赠累计 5000 金币或等值物品，立刻获得【荣誉受膏】（全豁免检定 +2）。\n**续期方式：**每次长休后只需传送回圣所点击一下雕像即可免费续 Buff。",
                             "warning":  "**零元白嫖技巧：**捐完拿 Buff 后潜行进圣所地下室，打开祭品箱把刚刚捐出的金币/装备全部「丢到地上再捡起」，不会触发诅咒且神明 Buff 依然生效，相当于 0 成本永久全豁免 +2！",
                             "detectQuest":  null,
                             "detectStats":  [

                                             ],
                             "detectStatuses":  [
                                                    "LOW_STORMSHORETABERNACLE_GODBLESSED"
                                                ]
                         }
                     ],
    "milestones":  [
                       {
                           "id":  "ms_grove_idol",
                           "act":  "Act 1",
                           "name":  "林地：偷神像给摩尔（守护戒指）",
                           "where":  "翠绿林地 -\u003e 摩尔的秘密藏身处",
                           "reward":  "守护戒指 (+1 AC +1 全豁免)",
                           "warn":  "必须在揭示卡哈停止仪式后（或潜行/雾云偷走不被发现），在提夫林出发前交给摩尔。",
                           "questId":  "DEN_IdolTheft",
                           "doneSteps":  [
                                             "GaveIdol"
                                         ],
                           "activeSteps":  [
                                               "TheftRequest",
                                               "TheftRequest_AlreadyHad",
                                               "NoAttackTheft",
                                               "RaidFinished"
                                           ]
                       },
                       {
                           "id":  "ms_zhent_shipment",
                           "act":  "Act 1",
                           "name":  "晋升之路：散塔林会丢失货物",
                           "where":  "晋升之路山洞 -\u003e 散塔林会窝点",
                           "reward":  "哈罗德重弩 + 解锁勃姆商店《泰坦弦弓》",
                           "warn":  "切勿打开或拿走箱子里的铁烧瓶交空盒，完整交箱子给扎瑞丝才能解锁泰坦弦弓与哈罗德。",
                           "questId":  "PLA_ZhentShipment",
                           "doneSteps":  [

                                         ],
                           "completeOnCategory":  "CompletedQuests"
                       },
                       {
                           "id":  "ms_alfira_bard",
                           "act":  "Act 1",
                           "name":  "邪念线：保阿尔菲拉（打晕保奎尔顶替）",
                           "where":  "翠绿林地高台 -\u003e 长休营地",
                           "reward":  "死亡追踪者斗篷 + 第2幕保留阿尔菲拉送《威能长袍》",
                           "warn":  "跨过染疫村落小桥或进地精营地/山洞前长休就会触发女吟游诗人来营地！提前用非致命击晕阿尔菲拉。",
                           "questId":  "ORI_Avatar_DarkUrge",
                           "doneSteps":  [
                                             "AlfiraKilled_Reward",
                                             "KilledBardBackup",
                                             "KilledAlfira"
                                         ]
                       },
                       {
                           "id":  "ms_gith_silversword",
                           "act":  "Act 1",
                           "name":  "晋升之路关口：沃斯掉落《星界银剑》",
                           "where":  "晋升之路西北关口桥上（隐身命令术·丢弃）",
                           "reward":  "星界银剑（传说双手大剑，Act 1 提前毕业！）",
                           "warn":  "不可靠近触发过场动画，用阴影/隐身角色贴身放「命令术：丢弃武器」，捡剑后立即逃离或长休。",
                           "itemStats":  [
                                             "MAG_GreaterSilver_Greatsword"
                                         ]
                       },
                       {
                           "id":  "ms_windmill_barcus",
                           "act":  "Act 1",
                           "name":  "染疫村落风车：解救侏儒巴克斯",
                           "where":  "染疫村落风车",
                           "reward":  "第1幕复仇之炉再救一次 -\u003e 第2幕终焉光芒买《机械手套》",
                           "warn":  "切勿按错拉杆（按“刹车制动”而不是“释放制动”把巴克斯甩飞）！",
                           "questId":  "FOR_UnfortunateGnome",
                           "doneSteps":  [

                                         ],
                           "completeOnCategory":  "CompletedQuests"
                       },
                       {
                           "id":  "ms_goblin_merchants",
                           "act":  "Act 1",
                           "name":  "地精营地：买完葛拉/罗阿 + 拿粉碎机之戒 + 痛打鞭笞",
                           "where":  "地精营地外墙 \u0026 碎石圣所",
                           "reward":  "回旋长矛、箭术手套、警觉弓、粉碎机之戒、洛维塔之爱、迷踪步护符",
                           "warn":  "屠杀地精营地或救哈尔辛翻脸后，葛拉与罗阿会敌对/撤离，务必先购物+拿戒指+鞭笞！",
                           "itemStats":  [
                                             "MAG_Throwable_Pike",
                                             "UNI_ARM_OfArchery_Gloves",
                                             "ARM_DrunkGoblinRing"
                                         ]
                       },
                       {
                           "id":  "ms_underdark_baelen",
                           "act":  "Act 1",
                           "name":  "幽暗地域：救蘑菇猎人巴伦（不能炸死）",
                           "where":  "蕈人栖息地 -\u003e 噼啪砰毒菇场",
                           "reward":  "《不羁库席戈的手套》（投掷+1d4伤，投掷蛮毕业）+ 贵族梗茎",
                           "warn":  "火把/明火会引爆毒菇炸死巴伦！用法师之手丢背包或迷踪步靠近捡背包。",
                           "questId":  "UND_MushroomHunter",
                           "doneSteps":  [
                                             "ReportedToDerryth_BaelenIsAlive"
                                         ]
                       },
                       {
                           "id":  "ms_underdark_tower",
                           "act":  "Act 1",
                           "name":  "幽暗地域：奥法高塔拿《山丘巨人力量短棒》",
                           "where":  "幽暗地域西南奥法高塔顶层",
                           "reward":  "山丘巨人力量短棒（锁定19力，游侠副手配泰坦弦弓核心）",
                           "warn":  "坐上去后再打碎高塔顶层角落的「山丘巨人力量凳」，直接拾取凳腿。",
                           "itemStats":  [
                                             "UND_StrengthChair_Leg"
                                         ]
                       },
                       {
                           "id":  "ms_grymforge_forge",
                           "act":  "Act 1",
                           "name":  "复仇之炉：两块秘银矿打造双精金甲 + 格里姆头盔",
                           "where":  "幽暗地域复仇之炉 -\u003e 古代熔炉",
                           "reward":  "精金板条甲（圣武）+ 精金鳞甲（投掷蛮）+ 复仇侍卫头骨盔（防暴击）+ 守护火花壁垒",
                           "warn":  "全游戏仅2块秘银矿！全做盔甲不要做盾牌/武器。注意救真魂者纳雷拿《分崩离析的伏形夜影》及救巴克斯等侏儒。",
                           "questId":  "UND_AdamantineForge",
                           "doneSteps":  [

                                         ],
                           "completeOnCategory":  "CompletedQuests"
                       },
                       {
                           "id":  "ms_creche_loot",
                           "act":  "Act 1.5",
                           "name":  "山隘/养育间：买《敏捷手套》《优雅布衣》+ 拿协同王冠 + 洛山达之血",
                           "where":  "罗斯晨修道院山路（艾丝特）-\u003e 伊莱克养育间（军需官/审讯官）",
                           "reward":  "敏捷手套(法师)、优雅布衣(游侠)、愈合护符(蛮)、地脉迷城之王匕首(游侠)、奥术协同王冠(圣武)、奇异通道之戒、洛山达之血",
                           "warn":  "注意进修道院山隘会强制结束林地未清任务！先清完林地+地精营地再过山隘；买完军需官物品再去见审讯官翻脸。",
                           "itemStats":  [
                                             "MAG_BG_OfDexterity_Gloves",
                                             "MAG_Gish_ArcaneSynergy_Circlet",
                                             "CRE_BloodOfLathander"
                                         ]
                       },
                       {
                           "id":  "ms_act2_moonrise_vendors",
                           "act":  "Act 2",
                           "name":  "第二幕：进大陵寝/暗夜之歌前扫光旅店与月出之塔商店",
                           "where":  "终焉光芒旅店（戴摩/塔利/马蒂斯/巴克斯）\u0026 月出之塔（罗阿/兰恩·塔夫/阿拉杰）",
                           "reward":  "黑火短弓、守护披风、蛇人鳞甲、机械手套、从未射失、风险戒指、永恒活力药水",
                           "warn":  "一旦进入莎尔试炼场最深处水池，第1/2幕旅店与月出商店和囚犯任务全部关闭！先买光并救完提夫林/侏儒。",
                           "itemStats":  [
                                             "MAG_MagicMissile_HandCrossbow",
                                             "MAG_RiskyAttack_Ring",
                                             "OBJ_BloodPotion_Astarion"
                                         ]
                       },
                       {
                           "id":  "ms_act3_rivington_city",
                           "act":  "Act 3",
                           "name":  "第三幕：利文顿\u0026下城区毕业神装大扫货",
                           "where":  "马戏团灯神转盘 / 菲尔格雷夫地下室 / 巫术杂货铺 / 悲痛之邸 / 谋杀审判所 / 希望之邸",
                           "reward":  "尼鲁纳、神秘无赖头箍、巴尔信徒护甲、织法兜帽/魔网套、玛科赫什基、战争艺术、猩红诡计、狂想曲、高等生命护符",
                           "warn":  "带影心去利文顿见弗格·德罗戈前先买《地狱骑士长弓》；巫术杂货铺必拿《策略全书：战争艺术》；悲痛之邸镜子铁律：先贵族记忆(+1魅)再+2属性！",
                           "itemStats":  [
                                             "MAG_TheThorns_Trident",
                                             "MAG_TheChromatic_Staff",
                                             "MAG_Bhaalist_Armor",
                                             "MAG_ofGreaterHealth_Amulet"
                                         ]
                       }
                   ],
    "builds":  [
                   {
                       "id":  "paladin",
                       "name":  "圣武士 · 咒剑圣术",
                       "role":  "前排穿刺易伤核心 / 全队豁免+6光环 / 嘴炮主角",
                       "progression":  "Lv1圣武士(重甲) -\u003e Lv2咒剑邪术师(绑定武器吃魅力+轰鸣剑) -\u003e Lv3~7圣武士2~6(复仇誓+守护灵光) -\u003e Lv8~12白龙术士1~5(瞬发/成双/加速)",
                       "statsPre":  "力8 / 敏14(或16) / 体16(或14) / 智8 / 感12 / 魅16（Lv5专长+2魅-\u003e18，Lv11凶蛮打手）",
                       "statsPost":  "力8 / 敏16 / 体8(护符23) / 智10 / 感14 / 魅17（+镜子+3魅+专长+2魅=22，戴天赋神权24）",
                       "tips":  [
                                    "1级必须开圣武士拿重甲与军用武器熟练；2级转1咒剑后绑定主手武器，攻击伤害全吃魅力。",
                                    "用《决斗者的特权》时副手必须空手才能生效；用《猩红诡计》则副手配《维康妮亚的行走堡垒》。"
                                ],
                       "acts":  {
                                    "Act 1":  [
                                                  {
                                                      "slot":  "头部",
                                                      "name":  "迅捷头盔 (加速头盔)",
                                                      "stats":  [
                                                                    "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                                ],
                                                      "where":  "染疫村落传送点旁木箱",
                                                      "next":  "1.5幕养育间换《奥术协同王冠》"
                                                  },
                                                  {
                                                      "slot":  "头部(1.5幕)",
                                                      "name":  "奥术协同王冠",
                                                      "stats":  [
                                                                    "MAG_Gish_ArcaneSynergy_Circlet"
                                                                ],
                                                      "where":  "伊莱克养育间审讯官房间吉斯洋基巡逻者掉落",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "精金板条甲",
                                                      "stats":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail"
                                                                ],
                                                      "where":  "幽暗地域精金熔炉打造（消耗1块秘银矿 + 板条甲模具）",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "手套",
                                                      "name":  "咆哮恶犬手套",
                                                      "stats":  [
                                                                    "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves"
                                                                ],
                                                      "where":  "地精营地碎石圣所大地精王座后方上锁宝库"
                                                  },
                                                  {
                                                      "slot":  "鞋子",
                                                      "name":  "跨步之靴",
                                                      "stats":  [
                                                                    "MAG_Paladin_MomentumOnConcentration_Boots"
                                                                ],
                                                      "where":  "地精营地击杀/击倒明萨拉拾取"
                                                  },
                                                  {
                                                      "slot":  "项链",
                                                      "name":  "巢穴之母的复仇 / 迷踪步护符",
                                                      "stats":  [
                                                                    "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                    "GOB_DrowCommander_Amulet"
                                                                ],
                                                      "where":  "林地卡哈 / 地精营地女祭司房间箱子"
                                                  },
                                                  {
                                                      "slot":  "戒指1",
                                                      "name":  "粉碎机之戒",
                                                      "stats":  [
                                                                    "ARM_DrunkGoblinRing"
                                                                ],
                                                      "where":  "地精营地外墙对粉碎机偷窃/击杀"
                                                  },
                                                  {
                                                      "slot":  "戒指2",
                                                      "name":  "守护戒指 (保护戒指)",
                                                      "stats":  [
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "where":  "林地完成摩尔偷神像任务奖励",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "主手",
                                                      "name":  "正义神剑 -\u003e 生离死别 / 星界银剑",
                                                      "stats":  [
                                                                    "UND_SwordInStone",
                                                                    "MAG_GreaterSilver_Greatsword",
                                                                    "PLA_WPN_SwordOfJustice"
                                                                ],
                                                      "where":  "晋升之路安德斯 / 幽暗地域石中剑 / 沃斯",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "副手",
                                                      "name":  "守护之盾 / 发光盾牌",
                                                      "stats":  [
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_LowHP_TemporaryHP_Shield"
                                                                ],
                                                      "where":  "林地戴摩 / 地精营地（秘银矿不浪费做盾）"
                                                  },
                                                  {
                                                      "slot":  "远程",
                                                      "name":  "狩猎短弓",
                                                      "stats":  [
                                                                    "MAG_Hunting_Shortbow"
                                                                ],
                                                      "where":  "翠绿林地铁匠戴摩购买"
                                                  }
                                              ],
                                    "Act 2":  [
                                                  {
                                                      "slot":  "披风",
                                                      "name":  "守护披风",
                                                      "stats":  [
                                                                    "MAG_PHB_CloakOfProtection_Cloak"
                                                                ],
                                                      "where":  "终焉光芒旅店军需官塔利购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "矮人板条甲 (或继续精金板条甲)",
                                                      "stats":  [
                                                                    "ARM_Splint_Body_Dwarven"
                                                                ],
                                                      "where":  "月出之塔一楼兰恩·塔夫（泽瑞尔说服后购买）"
                                                  },
                                                  {
                                                      "slot":  "手套",
                                                      "name":  "暗夜法官手套",
                                                      "stats":  [
                                                                    "SHA_JusticiarArmor_Gloves"
                                                                ],
                                                      "where":  "莎尔试炼场尤格下方营火旁木箱"
                                                  },
                                                  {
                                                      "slot":  "鞋子",
                                                      "name":  "闪避之鞋 (或继续跨步之靴)",
                                                      "stats":  [
                                                                    "MAG_Evasive_Shoes"
                                                                ],
                                                      "where":  "终焉光芒旅店马蒂斯购买"
                                                  },
                                                  {
                                                      "slot":  "戒指1",
                                                      "name":  "奇异通道之戒 (奇异导管)",
                                                      "stats":  [
                                                                    "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                                ],
                                                      "where":  "养育间审讯官房间优雅宝箱",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "副手",
                                                      "name":  "凯瑟里克之盾 / 哨兵盾牌",
                                                      "stats":  [
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                      "where":  "月出之塔终战凯瑟里克 / 兰恩·塔夫"
                                                  },
                                                  {
                                                      "slot":  "远程",
                                                      "name":  "黑火短弓",
                                                      "stats":  [
                                                                    "MAG_BG_Darkfire_Shortbow"
                                                                ],
                                                      "where":  "终焉光芒旅店戴摩购买（自带加速+双抗）",
                                                      "core":  true
                                                  }
                                              ],
                                    "Act 3":  [
                                                  {
                                                      "slot":  "头部(备包)",
                                                      "name":  "天赋神权 (出生权)",
                                                      "stats":  [
                                                                    "MAG_GleamingSorcery_Hat"
                                                                ],
                                                      "where":  "巫术杂货铺罗兰/投影购买（脱战嘴炮换装）"
                                                  },
                                                  {
                                                      "slot":  "披风",
                                                      "name":  "移位斗篷",
                                                      "stats":  [
                                                                    "MAG_PHB_CloakOfDisplacement_Cloak"
                                                                ],
                                                      "where":  "飞龙关丹瑟隆的舞斧商店购买"
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "巴尔信徒护甲 (核心穿刺易伤)",
                                                      "stats":  [
                                                                    "MAG_Bhaalist_Armor"
                                                                ],
                                                      "where":  "谋杀裁判所成亵渎刺客购买；善良线不杀小象白嫖：非邪念队友对话召出受害者幽灵后停住，切盗贼云雾术扒窃幽灵（杀小象前商人未刷出）",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "手套",
                                                      "name":  "黯狱手套 (地狱幽魂手套)",
                                                      "stats":  [
                                                                    "MAG_Infernal_Metal_Gloves"
                                                                ],
                                                      "where":  "希望之邸闺房击杀哈勒普掉落"
                                                  },
                                                  {
                                                      "slot":  "鞋子",
                                                      "name":  "黯狱之靴 / 坚毅之靴",
                                                      "stats":  [
                                                                    "MAG_Infernal_Metal_Boots",
                                                                    "MAG_EndGame_Metal_Boots"
                                                                ],
                                                      "where":  "飞龙岩戈塔什卧室 / 下城区九号熔炉戴摩"
                                                  },
                                                  {
                                                      "slot":  "项链",
                                                      "name":  "高等生命护符 (健美护符 23体)",
                                                      "stats":  [
                                                                    "MAG_ofGreaterHealth_Amulet"
                                                                ],
                                                      "where":  "希望之邸档案室盗取（拿完洗点压体质到8）",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指1",
                                                      "name":  "神秘无赖头箍 (神秘恶棍之戒)",
                                                      "stats":  [
                                                                    "MAG_ArcaneTrickster_Ring"
                                                                ],
                                                      "where":  "利文顿马戏团灯神转盘进恐龙丛林背包拾取",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指2",
                                                      "name":  "再生戒指 (或继续守护戒指)",
                                                      "stats":  [
                                                                    "MAG_PHB_OfRegeneration_Ring"
                                                                ],
                                                      "where":  "巫术杂货铺罗兰/投影购买"
                                                  },
                                                  {
                                                      "slot":  "主手",
                                                      "name":  "猩红诡计 / 决斗者的特权",
                                                      "stats":  [
                                                                    "MAG_TheCrimson_Shortsword",
                                                                    "MAG_TheDueller_Rapier"
                                                                ],
                                                      "where":  "巴尔神殿奥林 / 下城区拯救万娜洛拉奖励",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "副手",
                                                      "name":  "维康妮亚的行走堡垒",
                                                      "stats":  [
                                                                    "MAG_TheBulwark_Shield"
                                                                ],
                                                      "where":  "悲痛之邸击败维康尼亚掉落",
                                                      "core":  true
                                                  }
                                              ]
                                }
                   },
                   {
                       "id":  "barbarian",
                       "name":  "野蛮人 · 狂战投掷流",
                       "role":  "无豁免强制倒地（破Boss传奇动作）/ 持续重炮",
                       "progression":  "Lv1~5狂战士野蛮人(Lv4酒馆+1力) -\u003e Lv6~9盗贼游荡者(双附赠动作+专长+2力) -\u003e Lv10~12战士(动作如潮+奥法骑士/冠军)",
                       "statsPre":  "力17 / 敏16 / 体14 / 智8 / 感10 / 魅8（Lv4酒馆18 -\u003e Act2活力药水20 -\u003e Lv9专长22 -\u003e Act3镜子24！）",
                       "statsPost":  "力24(天然上限！药水栏喝嗜血药水) / 敏16 / 体14 / 智8 / 感10 / 魅8",
                       "tips":  [
                                    "切勿吃鬼婆头皮！否则 17+1(头皮)+1(酒馆)+2(药水)+2(专长)+2(镜子)=25 会溢出 24 硬上限浪费 1 点。",
                                    "用《回旋长矛》开战前别用潜行暗算偷袭，容易卡回旋不回手；用《尼鲁纳》时注意圣武士贴脸3米内防AOE误伤。"
                                ],
                       "acts":  {
                                    "Act 1":  [
                                                  {
                                                      "slot":  "头部",
                                                      "name":  "精金头盔 (或迅捷头盔)",
                                                      "stats":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                                ],
                                                      "where":  "古代熔炉击败Boss格里姆掉落"
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "精金鳞甲",
                                                      "stats":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                                ],
                                                      "where":  "幽暗地域精金熔炉打造（消耗1块秘银矿 + 鳞甲模具，不影响狂暴！）",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "手套",
                                                      "name":  "不羁库席戈的手套",
                                                      "stats":  [
                                                                    "MAG_Monk_Magic_Gloves"
                                                                ],
                                                      "where":  "幽暗地域蕈人栖息地救巴伦完成德里丝任务奖励",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "鞋子",
                                                      "name":  "破阵战靴 / 友好步伐之靴",
                                                      "stats":  [
                                                                    "MAG_Violence_ViolenceOnDash_Boots",
                                                                    "MAG_TerrainWalkers_Boots"
                                                                ],
                                                      "where":  "地精营地兽王祖尔克 / 蕈人栖息地布尔格"
                                                  },
                                                  {
                                                      "slot":  "项链",
                                                      "name":  "伤口闭合护符 (愈合护符)",
                                                      "stats":  [
                                                                    "MAG_PHB_PeriaptofWoundClosure_Amulet"
                                                                ],
                                                      "where":  "1.5幕山隘路艾丝特购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指1",
                                                      "name":  "投掷之戒 (抛掷之戒)",
                                                      "stats":  [
                                                                    "MAG_Harpers_RingOfProjection"
                                                                ],
                                                      "where":  "翠绿林地商人艾隆购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指2",
                                                      "name":  "腐蚀指环",
                                                      "stats":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                                ],
                                                      "where":  "幽暗地域蕈人栖息地德里丝购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "主手",
                                                      "name":  "回旋长矛",
                                                      "stats":  [
                                                                    "MAG_Throwable_Pike"
                                                                ],
                                                      "where":  "地精营地商人葛拉购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "远程",
                                                      "name":  "警觉短弓",
                                                      "stats":  [
                                                                    "MAG_OfAwareness_Bow"
                                                                ],
                                                      "where":  "地精营地碎石圣所罗阿·月光购买"
                                                  }
                                              ],
                                    "Act 2":  [
                                                  {
                                                      "slot":  "头部",
                                                      "name":  "暗夜法官头盔",
                                                      "stats":  [
                                                                    "UNI_DarkJusticiar_Helmet",
                                                                    "UND_Justiciar_Helmet_Magic"
                                                                ],
                                                      "where":  "莎尔试炼场寂静图书馆密室"
                                                  },
                                                  {
                                                      "slot":  "披风",
                                                      "name":  "诡诈之雾披风 / 血肉消熔披风",
                                                      "stats":  [
                                                                    "MAG_Shadow_FogOfCloudDisengage_Cloak",
                                                                    "MAG_Acid_AcidMeleeCounter_Cloak"
                                                                ],
                                                      "where":  "终焉光芒马蒂斯 / 治愈之屋太平间箱子"
                                                  },
                                                  {
                                                      "slot":  "护甲(过渡)",
                                                      "name":  "力量布衣 (蛮力布甲)",
                                                      "stats":  [
                                                                    "MAG_BarbMonk_Offensive_Cloth",
                                                                    "MAG_BarbMonk_Cloth_A_1_Late"
                                                                ],
                                                      "where":  "终焉光芒塔利购买（喝完卓尔药水换回精金鳞甲）"
                                                  },
                                                  {
                                                      "slot":  "鞋子",
                                                      "name":  "生命通道之靴",
                                                      "stats":  [
                                                                    "MAG_Gish_TempHPWhileConcentrating_Boots"
                                                                ],
                                                      "where":  "1.5幕养育间商人购买"
                                                  }
                                              ],
                                    "Act 3":  [
                                                  {
                                                      "slot":  "头部",
                                                      "name":  "博德安之盔",
                                                      "stats":  [
                                                                    "MAG_WYRM_OfBalduran_Helmet"
                                                                ],
                                                      "where":  "下水道龙脉试炼安苏房间祭坛",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "骨刺装束 (或精金鳞甲)",
                                                      "stats":  [
                                                                    "MAG_Barbarian_BoneSpike_Armor"
                                                                ],
                                                      "where":  "利文顿铁匠铺艾克斯维基亚普购买"
                                                  },
                                                  {
                                                      "slot":  "鞋子",
                                                      "name":  "骨刺靴 / 坚毅之靴",
                                                      "stats":  [
                                                                    "MAG_Barbarian_BoneSpike_Shoes",
                                                                    "MAG_EndGame_Metal_Boots"
                                                                ],
                                                      "where":  "利文顿最西侧海滩洞穴上锁木箱 / 九号熔炉戴摩"
                                                  },
                                                  {
                                                      "slot":  "主手",
                                                      "name":  "尼鲁纳 + 矮人投手",
                                                      "stats":  [
                                                                    "MAG_TheThorns_Trident",
                                                                    "MAG_PHB_DwarvenThrower_Warhammer"
                                                                ],
                                                      "where":  "马戏团灯神恐龙丛林 / 利文顿菲尔杰",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "副手",
                                                      "name":  "斯怀尔斯的滑板 (单手投手时)",
                                                      "stats":  [
                                                                    "MAG_Steadfast_Shield"
                                                                ],
                                                      "where":  "利文顿铁匠铺艾克斯维基亚普购买"
                                                  },
                                                  {
                                                      "slot":  "远程",
                                                      "name":  "地狱骑士长弓 (+3先攻)",
                                                      "stats":  [
                                                                    "MAG_WYR_Hellrider_Longbow"
                                                                ],
                                                      "where":  "利文顿入口弗格·德罗戈购买（带影心敌对前买！）",
                                                      "core":  true
                                                  }
                                              ]
                                }
                   },
                   {
                       "id":  "ranger",
                       "name":  "游侠 · 幽追刺客",
                       "role":  "开局隐身受惊 / 穿刺必暴收割机 / 队内撬锁工具人",
                       "progression":  "Lv1~5幽域追踪者(箭术+2命中/Lv4神射手) -\u003e Lv6~9刺客游荡者(受惊必暴/Lv9专长+2敏) -\u003e Lv10~12战斗大师(动作如潮+战技)",
                       "statsPre":  "力8(力量棒19) / 敏17(+1头皮=18) / 体16 / 智8 / 感14 / 魅10",
                       "statsPost":  "力8(副手力量棒19) / 敏22(18+2专长+2镜子) / 体16 / 智8 / 感14 / 魅10",
                       "tips":  [
                                    "【鬼婆头皮 +1 敏捷】唯一指定受益人！17+1=18，穿《优雅布衣》变20，Lv9点+2敏裸敏20后换《蛇人鳞甲/敏捷之铠》0溢出。",
                                    "开战前游侠隐身一箭先手触发全体【受惊】，进战斗刺客立即回满动作与附赠动作，首回合 6~7 发必暴多目标箭！"
                                ],
                       "acts":  {
                                    "Act 1":  [
                                                  {
                                                      "slot":  "披风",
                                                      "name":  "死亡追踪者斗篷 (邪念)",
                                                      "stats":  [
                                                                    "UNI_DarkUrge_Bhaal_Cloak"
                                                                ],
                                                      "where":  "邪念起源剧情触发（杀女吟游诗人后赠予）",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "护甲(1.5幕)",
                                                      "name":  "优雅布衣 (+2敏捷)",
                                                      "stats":  [
                                                                    "MAG_BarbMonk_Defensive_Cloth",
                                                                    "MAG_BarbMonk_Cloth_A_1"
                                                                ],
                                                      "where":  "通往修道院山路商人艾丝特购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "手套",
                                                      "name":  "箭术手套 (+2弓弩伤)",
                                                      "stats":  [
                                                                    "UNI_ARM_OfArchery_Gloves"
                                                                ],
                                                      "where":  "地精营地商人葛拉购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "鞋子",
                                                      "name":  "速度之靴 -\u003e 分崩离析的伏形夜影",
                                                      "stats":  [
                                                                    "FOR_NightWalkers",
                                                                    "ARM_BootsOfSpeed"
                                                                ],
                                                      "where":  "蕈人栖息地治好图拉 / 复仇之炉真魂者纳雷掉落",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指1",
                                                      "name":  "走私犯之戒 (+2巧手/隐匿)",
                                                      "stats":  [
                                                                    "PLA_SmugglerRing"
                                                                ],
                                                      "where":  "晋升之路断桥下枯骨拾取",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指2",
                                                      "name":  "卡勒杜兰·滑手的物像",
                                                      "stats":  [
                                                                    "UND_DeadInWater_CallarduranTrinket"
                                                                ],
                                                      "where":  "复仇之炉灰矮人拾取"
                                                  },
                                                  {
                                                      "slot":  "主手",
                                                      "name":  "地脉迷城之王的匕首 (1.5幕)",
                                                      "stats":  [
                                                                    "MAG_Duergar_Sword_KingsKnife"
                                                                ],
                                                      "where":  "伊莱克养育间商人购买（降暴击门槛，远程有效）",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "副手",
                                                      "name":  "山丘巨人力量短棒 (锁定19力)",
                                                      "stats":  [
                                                                    "UND_StrengthChair_Leg"
                                                                ],
                                                      "where":  "幽暗地域奥法高塔顶层打碎凳子拾取",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "远程",
                                                      "name":  "泰坦弦弓 (吃力量调整值)",
                                                      "stats":  [
                                                                    "MAG_StrongString_Longbow"
                                                                ],
                                                      "where":  "散塔林会窝点勃姆购买（需完整交货物）",
                                                      "core":  true
                                                  }
                                              ],
                                    "Act 2":  [
                                                  {
                                                      "slot":  "头部",
                                                      "name":  "射手帽 / 隐蔽兜帽",
                                                      "stats":  [
                                                                    "MAG_ofMarksmanship_Hat",
                                                                    "MAG_Shadow_CriticalBoostWhileObscured_Helmet"
                                                                ],
                                                      "where":  "月出之塔罗阿 / 雷斯文石匠公会"
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "蛇人鳞甲 (Lv9裸敏20后换)",
                                                      "stats":  [
                                                                    "MAG_CKM_SerpenScale_Armor"
                                                                ],
                                                      "where":  "终焉光芒旅店军需官塔利购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "手套",
                                                      "name":  "机器人手套 (机械手套)",
                                                      "stats":  [
                                                                    "MAG_OfAutomaton_Gloves"
                                                                ],
                                                      "where":  "终焉光芒旅店巴克斯·鲁特购买（需风车+复仇之炉救他）"
                                                  },
                                                  {
                                                      "slot":  "项链",
                                                      "name":  "外科医生镇压护符",
                                                      "stats":  [
                                                                    "MAG_TWN_Surgeon_ParalyzingCritical_Amulet"
                                                                ],
                                                      "where":  "治愈之屋马鲁斯·索姆掉落"
                                                  },
                                                  {
                                                      "slot":  "戒指1",
                                                      "name":  "风险戒指 (永久攻击优势)",
                                                      "stats":  [
                                                                    "MAG_RiskyAttack_Ring"
                                                                ],
                                                      "where":  "月出之塔阿拉杰购买（靠圣武士光环保豁免）",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指2",
                                                      "name":  "屠夫的甜心 / 蔽影戒指",
                                                      "stats":  [
                                                                    "MAG_Critical_CriticalExecution_Ring",
                                                                    "SCL_MastiffPoachers_Ring"
                                                                ],
                                                      "where":  "莎尔试炼场同我试炼 / 雷斯文小镇"
                                                  }
                                              ],
                                    "Act 3":  [
                                                  {
                                                      "slot":  "头部",
                                                      "name":  "沙洛佛克的角盔",
                                                      "stats":  [
                                                                    "UNI_ARM_Sarevok_Horned_Helmet"
                                                                ],
                                                      "where":  "谋杀审判所击败沙洛佛克掉落",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "披风",
                                                      "name":  "黯影杀手披风",
                                                      "stats":  [
                                                                    "MAG_Critical_HidingCritical_Cloak"
                                                                ],
                                                      "where":  "下水道公会大厅黏糊糊的东多购买"
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "敏捷之铠",
                                                      "stats":  [
                                                                    "MAG_EndGame_HalfPlate"
                                                                ],
                                                      "where":  "下城区风暴海岸军械库购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "手套",
                                                      "name":  "剜肉手套 (陨石皮) / 大师的遗产",
                                                      "stats":  [
                                                                    "MAG_Critical_Force_Gloves",
                                                                    "MAG_BG_OfTheMasters_Legacy_Gauntlet"
                                                                ],
                                                      "where":  "谋杀裁判所回响购买/善良线停审判对话偷幽灵（旧译火热之欲手套）/ 九号熔炉戴摩（大师的遗产）"
                                                  },
                                                  {
                                                      "slot":  "副手(云巨人流)",
                                                      "name":  "多洛的凄凉 (痛苦阿马鲁斯)",
                                                      "stats":  [
                                                                    "MAG_Vicious_Dagger"
                                                                ],
                                                      "where":  "谋杀审判所阿巴兹加尔回声购买（喝27力药水时换）"
                                                  },
                                                  {
                                                      "slot":  "远程(高ACBoss)",
                                                      "name":  "致命一击 (死神射)",
                                                      "stats":  [
                                                                    "MAG_DeadShot_Longbow"
                                                                ],
                                                      "where":  "下城区烟花店菲茨购买",
                                                      "core":  true
                                                  }
                                              ]
                                }
                   },
                   {
                       "id":  "wizard",
                       "name":  "法师 · 法术激光枪",
                       "role":  "21发必中力场飞弹连射 / 光耀法球+回响控场",
                       "progression":  "【兼职顺序铁律】Lv1~2先点2战士(体质熟练+重甲+动作如潮) -\u003e Lv3~12再点10塑能法师(确保物品施法吃智力!)",
                       "statsPre":  "拿敏捷手套前：力8 / 敏16 / 体14 / 智16 / 感12 / 魅8",
                       "statsPost":  "洗点后：力10 / 敏8(手套18) / 体16 / 智16(专长+2,镜子+2 -\u003e 20) / 感14 / 魅10（Lv10双持客）",
                       "tips":  [
                                    "千万别给飞弹流戴《法威手套》！必中魔法飞弹不进行攻击检定，法威手套无效，手套位锁定《敏捷手套》省出10属性点。",
                                    "最后1个新兼职的职业决定物品/卷轴施法属性！洗点时务必先点满2级战士，再点塑能法师。",
                                    "每天早上对主手武器施放《光亮术》，触发无情光芒之戒每发+2光耀伤与闪光戒指光耀法球。"
                                ],
                       "acts":  {
                                    "Act 1":  [
                                                  {
                                                      "slot":  "头部",
                                                      "name":  "弯曲的智力头带 -\u003e 赋命者",
                                                      "stats":  [
                                                                    "MAG_ChargedLightning_TempHP_Helmet",
                                                                    "FOR_OgresForHire_HeadbandOfIntellect"
                                                                ],
                                                      "where":  "蕈人栖息地布尔格购买 / 染疫村落食人魔"
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "守护火花壁垒 (保护火花的闪电长袍)",
                                                      "stats":  [
                                                                    "MAG_ChargedLightning_BonusAC_Robe"
                                                                ],
                                                      "where":  "复仇之炉陷阱桥石崖上锁宝箱（不抢秘银矿！）",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "手套",
                                                      "name":  "地狱骑士的骄傲 -\u003e 敏捷手套(1.5幕)",
                                                      "stats":  [
                                                                    "MAG_BG_OfDexterity_Gloves",
                                                                    "DEN_HellridersPride"
                                                                ],
                                                      "where":  "林地赛夫洛 -\u003e 伊莱克养育间商人购买(拿完洗点!)",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "鞋子",
                                                      "name":  "喧嚣风暴之靴 (暴风喧嚣之靴)",
                                                      "stats":  [
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                                ],
                                                      "where":  "蕈人栖息地完成奥米伦调查寄生虫任务购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "项链",
                                                      "name":  "心灵火花 (飞弹+1发)",
                                                      "stats":  [
                                                                    "UND_SocietyOfBrilliance_MagicMissileNecklace"
                                                                ],
                                                      "where":  "蕈人栖息地布尔格购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指1",
                                                      "name":  "轻声承诺 (低语承诺)",
                                                      "stats":  [
                                                                    "UNI_MassHealRing"
                                                                ],
                                                      "where":  "林地瓦罗 / 地精营地葛拉购买"
                                                  },
                                                  {
                                                      "slot":  "主手",
                                                      "name":  "法术火花 (闪电火花)",
                                                      "stats":  [
                                                                    "MAG_ChargedLightning_Quarterstaff"
                                                                ],
                                                      "where":  "渥金的休眠地救顾问弗洛瑞克三选一奖励",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "副手",
                                                      "name":  "盾牌+1 / 铁木盾",
                                                      "stats":  [
                                                                    "ARM_Shield_1"
                                                                ],
                                                      "where":  "前期配合1级战士重甲盾牌熟练撑AC"
                                                  }
                                              ],
                                    "Act 2":  [
                                                  {
                                                      "slot":  "披风",
                                                      "name":  "活力披风",
                                                      "stats":  [
                                                                    "MAG_CQCaster_TempHPAfterCast_Cloak"
                                                                ],
                                                      "where":  "第2幕大陵寝/终焉光芒附近箱子"
                                                  },
                                                  {
                                                      "slot":  "项链(背包切)",
                                                      "name":  "法术症结护符 (回1个5环法术位)",
                                                      "stats":  [
                                                                    "MAG_Restoration_SpellSlotRestoration_Amulet"
                                                                ],
                                                      "where":  "月出之塔监狱典狱长掉落"
                                                  },
                                                  {
                                                      "slot":  "戒指1",
                                                      "name":  "闪光戒指 (叠光耀法球)",
                                                      "stats":  [
                                                                    "MAG_Radiant_RadiatingOrb_Ring"
                                                                ],
                                                      "where":  "终焉光芒旅店地下室宝箱",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "戒指2",
                                                      "name":  "无情光芒之戒 (冷酷光环戒指)",
                                                      "stats":  [
                                                                    "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                                ],
                                                      "where":  "莎尔试炼场巴萨扎尔房间金库内",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "远程",
                                                      "name":  "从未射失 (短休免费3环飞弹)",
                                                      "stats":  [
                                                                    "MAG_MagicMissile_HandCrossbow"
                                                                ],
                                                      "where":  "月出之塔罗阿·月光购买",
                                                      "core":  true
                                                  }
                                              ],
                                    "Act 3":  [
                                                  {
                                                      "slot":  "头部",
                                                      "name":  "魔网兜帽 (织法兜帽)",
                                                      "stats":  [
                                                                    "MAG_EndGameCaster_Hood"
                                                                ],
                                                      "where":  "下城区菲尔格雷夫宅邸地下室神秘腐肉购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "披风",
                                                      "name":  "魔网斗篷",
                                                      "stats":  [
                                                                    "MAG_EndGameCaster_Cloak"
                                                                ],
                                                      "where":  "下城区魔鬼的小费赫尔希克隐藏商品购买",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "护甲",
                                                      "name":  "魔网长袍",
                                                      "stats":  [
                                                                    "MAG_EndGameCaster_Robe"
                                                                ],
                                                      "where":  "巫术杂货铺拉玛吉斯塔下层传送解谜",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "主手",
                                                      "name":  "玛科赫什基 (选闪电赐福)",
                                                      "stats":  [
                                                                    "MAG_TheChromatic_Staff"
                                                                ],
                                                      "where":  "巫术杂货铺拉玛吉斯塔下层按钮解谜",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "副手(双持客)",
                                                      "name":  "狂想曲 (满3层每发+3伤)",
                                                      "stats":  [
                                                                    "UNI_Cazador_RitualDagger"
                                                                ],
                                                      "where":  "卡扎多尔宫殿击败卡扎多尔掉落",
                                                      "core":  true
                                                  },
                                                  {
                                                      "slot":  "必学秘籍",
                                                      "name":  "策略全书：战争艺术",
                                                      "stats":  [
                                                                    "UNI_LOW_CurriculumOfStrategyScroll"
                                                                ],
                                                      "where":  "巫术杂货铺卡萨斯/战略秘库获取并抄录",
                                                      "core":  true
                                                  }
                                              ]
                                }
                   }
               ],
    "bossTips":  [
                     {
                         "act":  "Act 1.5",
                         "boss":  "养鸡人审讯官",
                         "tip":  "传奇动作每回合召灵能剑并反击；游侠高台隐身先秒小怪，或投掷蛮狂怒投掷直接砸趴剥夺反应。"
                     },
                     {
                         "act":  "Act 1",
                         "boss":  "复仇之炉铁匠格里姆",
                         "tip":  "需熔岩过热易伤；投掷蛮站在高台上用轻武器/锤子砸下触发高重力钝击，安全无伤过。"
                     },
                     {
                         "act":  "Act 2",
                         "boss":  "米尔寇使徒",
                         "tip":  "近战别轻易下坑踩骨寒禁疗；隐身先救暗夜之歌，游侠+投掷蛮站高台倾泻火力。"
                     },
                     {
                         "act":  "Act 3",
                         "boss":  "龙骨安苏",
                         "tip":  "安苏免疫闪电！法师严禁放闪电链，改用《战争艺术》+高环魔法飞弹，全队提前喝闪电抗性药水，配合《无敌法球》卷轴站在冰柱后输出。"
                     },
                     {
                         "act":  "Act 3",
                         "boss":  "希望之邸拉斐尔",
                         "tip":  "法师必学《奥图迷舞》（无初始豁免强控1回合）或投掷蛮砸趴；拉斐尔会光耀反伤（每回合1次极痛），先罩《无敌法球》再放至圣斩。"
                     },
                     {
                         "act":  "终战",
                         "boss":  "耐色脑（主脑）",
                         "tip":  "全队罩《无敌法球》，本队同时具备穿刺(游侠/圣武)+钝击(投掷蛮)+力场(飞弹)+光耀(至圣斩)+雷电(法师) 5种伤害类型，完美破解荣誉模式每回合属性免疫！"
                     }
                 ],
    "missableGates":  [
                          {
                              "id":  "gate_act1_goblin_grove",
                              "act":  "Act 1",
                              "stageOrder":  1,
                              "levels":  [
                                             "WLD_Main_A"
                                         ],
                              "title":  "第1幕绝版关口 · 庆功宴 / 清剿地精营地 / 跨入山隘之前",
                              "severity":  "critical",
                              "warning":  "**触发警告：**开启林地庆功宴、救出哈尔辛与地精翻脸或跨入山隘后，地精营地葛拉/罗阿将永久离场或敌对！\n**务必先清：**① 洛维塔鞭笞；② 瓦罗买完《轻声承诺》再做手术取眼；③ 揭露卡哈后偷神像交摩尔拿《守护戒指》；④ 散塔林会勃姆买《泰坦弦弓》。",
                              "checkItems":  [
                                                 "MAG_Throwable_Pike",
                                                 "UNI_ARM_OfArchery_Gloves",
                                                 "MAG_OfAwareness_Bow",
                                                 "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                 "MAG_Paladin_MomentumOnConcentration_Boots",
                                                 "DEN_HellridersPride",
                                                 "MAG_PHB_Ring_Of_Protection",
                                                 "UNI_MassHealRing",
                                                 "MAG_Harpers_RingOfProjection",
                                                 "MAG_StrongString_Longbow",
                                                 "MAG_BG_Harold_HeavyCrossbow",
                                                 "MAG_GreaterSilver_Greatsword"
                                             ],
                              "checkPerma":  [
                                                 "loviatar_love",
                                                 "volo_eye",
                                                 "durge_cloak"
                                             ]
                          },
                          {
                              "id":  "gate_act1_underdark_creche",
                              "act":  "Act 1 / 1.5",
                              "stageOrder":  2,
                              "levels":  [
                                             "WLD_Main_A",
                                             "CRE_Main_A"
                                         ],
                              "title":  "第1.5幕关口 · 前往第二幕幽影诅咒之地之前",
                              "severity":  "warning",
                              "warning":  "**跨幕提醒：**离开第 1 幕前往第 2 幕幽影之地前，请核对是否收齐以下关键项：\n**① 永久增益：**鬼婆头皮(+1) / 溃烂海湾偷镰刀拿鱼人《布阿尔祝福》 / 养育间医务室「觉醒」；\n**② 核心装备：**奥法高塔 19力短棒 / 救巴伦拿《不羁库席戈手套》 / 古代熔炉 2 件精金甲 / 山隘与养育间军需官装备。",
                              "checkItems":  [
                                                 "ARM_BootsOfSpeed",
                                                 "UND_SwordInStone",
                                                 "MAG_Monk_Magic_Gloves",
                                                 "UND_StrengthChair_Leg",
                                                 "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                 "MAG_ChargedLightning_BonusAC_Robe",
                                                 "FOR_NightWalkers",
                                                 "MAG_BG_OfDexterity_Gloves",
                                                 "MAG_BarbMonk_Defensive_Cloth",
                                                 "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                 "MAG_Duergar_Sword_KingsKnife",
                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                 "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                 "CRE_BloodOfLathander"
                                             ],
                              "checkPerma":  [
                                                 "hag_hair",
                                                 "boooal_benediction",
                                                 "thay_book"
                                             ]
                          },
                          {
                              "id":  "gate_act2_shadowfell",
                              "act":  "Act 2",
                              "stageOrder":  3,
                              "levels":  [
                                             "SCL_Main_A"
                                         ],
                              "title":  "第2幕生死关口 · 踏入莎尔试炼场最深处暗影界水池前",
                              "severity":  "critical",
                              "warning":  "**【全游戏最大绝版点】**踏入暗影界水池后第 1 幕所有传送点永久锁死，终焉光芒(塔利/戴摩/巴克斯/马蒂斯)与月出之塔(罗阿/兰恩·塔夫/阿拉吉)全体商人立刻关闭！\n**务必提前完成：**买齐月出/终焉装备，并让阿斯代伦咬阿拉吉兑换《永恒活力药水(+2力)》！",
                              "checkItems":  [
                                                 "MAG_PHB_CloakOfProtection_Cloak",
                                                 "MAG_CKM_SerpenScale_Armor",
                                                 "MAG_OfAutomaton_Gloves",
                                                 "MAG_Evasive_Shoes",
                                                 "MAG_BG_Darkfire_Shortbow",
                                                 "MAG_MagicMissile_HandCrossbow",
                                                 "MAG_RiskyAttack_Ring",
                                                 "MAG_PHB_Sentinel_Shield",
                                                 "MAG_Radiant_RadiatingOrb_Ring",
                                                 "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                 "OBJ_BloodPotion_Astarion",
                                                 "ARM_Splint_Body_Dwarven"
                                             ],
                              "checkPerma":  [
                                                 "araj_potion"
                                             ]
                          },
                          {
                              "id":  "gate_act3_city_cutoffs",
                              "act":  "Act 3",
                              "stageOrder":  4,
                              "levels":  [
                                             "BGO_Main_A",
                                             "CTY_Main_A"
                                         ],
                              "title":  "第3幕局部绝版关口 · 弗格对话 / 钢铁铸造厂 / 谋杀裁判所",
                              "severity":  "critical",
                              "warning":  "**第 3 幕三大局部绝版线：**\n**① 利文顿弗格：**先不带白毛影心找弗格买《地狱骑士长弓》，再带影心推进对话；\n**② 飞龙关与铸造厂：**先扫空丹瑟隆商店、救铁王座，最后再炸钢铁铸造厂；\n**③ 谋杀裁判所：**先在萨雷沃克对话外（或召唤斯特梅灵魂时）用云雾潜行偷/买回响商人阿巴济戈的《巴尔信徒护甲》《多洛的凄凉》，再触发全员敌对！",
                              "checkItems":  [
                                                 "MAG_WYR_Hellrider_Longbow",
                                                 "MAG_PHB_CloakOfDisplacement_Cloak",
                                                 "MAG_Bhaalist_Armor",
                                                 "MAG_Vicious_Dagger",
                                                 "MAG_Critical_Force_Gloves",
                                                 "MAG_EndGame_Plate_Armor",
                                                 "MAG_EndGame_HalfPlate"
                                             ],
                              "checkPerma":  [
                                                 "mirror_of_loss"
                                             ]
                          },
                          {
                              "id":  "gate_act3_morphic_pool",
                              "act":  "Act 3 终局",
                              "stageOrder":  5,
                              "levels":  [
                                             "BGO_Main_A",
                                             "CTY_Main_A",
                                             "END_Main"
                                         ],
                              "title":  "终局最后关口 · 乘船驶向变形池 (不可逆终战前)",
                              "severity":  "warning",
                              "warning":  "**终局单向门：**登船驶向变形池后将直接进入耐色脑最终决战，无法返回下城区！\n**行前核对：**希望之邸、拉玛吉斯塔、马戏团（尼鲁纳/神秘无赖/雕塑祝福）、圣所荣誉受膏、卡扎多尔《狂想曲》、悲痛之邸失落之镜与盾牌均已收齐。",
                              "checkItems":  [
                                                 "LOW_OrphicHammer",
                                                 "MAG_ofGreaterHealth_Amulet",
                                                 "MAG_Infernal_Metal_Gloves",
                                                 "MAG_TheThorns_Trident",
                                                 "MAG_ArcaneTrickster_Ring",
                                                 "MAG_TheChromatic_Staff",
                                                 "MAG_EndGameCaster_Robe",
                                                 "MAG_EndGameCaster_Hood",
                                                 "MAG_EndGameCaster_Cloak",
                                                 "UNI_Cazador_RitualDagger",
                                                 "UNI_LOW_CurriculumOfStrategyScroll",
                                                 "MAG_DeadShot_Longbow",
                                                 "MAG_WYRM_OfBalduran_Helmet",
                                                 "MAG_TheBulwark_Shield",
                                                 "MAG_TheCrimson_Shortsword",
                                                 "MAG_TheDueller_Rapier"
                                             ],
                              "checkPerma":  [
                                                 "mirror_of_loss",
                                                 "sweet_stone_features",
                                                 "anointed_splendour"
                                             ]
                          }
                      ]
};
