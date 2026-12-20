window.__BG3_GUIDE_CHECKLIST__ = {
    "title":  "《博德之门3》荣誉模式 4 人零浪费全通关攻略 · 查漏补缺基准库",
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
                                             ],
                             "detectStatuses":  [
                                                    "HAG_HAIR_STR",
                                                    "HAG_HAIR_DEX",
                                                    "HAG_HAIR_CON",
                                                    "HAG_HAIR_INT",
                                                    "HAG_HAIR_WIS",
                                                    "HAG_HAIR_CHA",
                                                    "HAG_HAIR"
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
                             "detectQuest":  null,
                             "detectStats":  [
                                                 "DEN_VoloOperation_ErsatzEye"
                                             ],
                             "detectStatuses":  [
                                                    "CAMP_VOLO_ERSATZEYE",
                                                    "VOLO_ERSATZ_EYE",
                                                    "DEN_VOLO_ERSATZEYE"
                                                ]
                         },
                         {
                             "id":  "loviatar_love",
                             "act":  "Act 1",
                             "name":  "洛维塔之爱（30%血以下攻击+豁免+2）",
                             "target":  "圣武士 或 游侠",
                             "detail":  "地精营地碎石圣所右侧找阿布迪拉克接受苦行鞭笞（脱掉护甲/通过3次检定）。",
                             "warning":  "一旦直接屠杀地精营地会永久错过此永久Buff！务必先做完鞭笞再清营地。",
                             "detectQuest":  null,
                             "detectStats":  [

                                             ],
                             "detectStatuses":  [
                                                    "GOB_CALMNESS_IN_PAIN",
                                                    "GOB_CALMNESS_IN_PAIN_ACTIVE",
                                                    "LOVIATARS_LOVE"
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
                                                    "AWAKENED_BUFF",
                                                    "CRE_GITHINFIRMARY_AWAKENED"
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
                                             ],
                             "detectStatuses":  [
                                                    "FOR_THAY_TOME_BUFF",
                                                    "LOW_SORCEROUSSUNDRIES_THARCHIATEABILITY"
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
                                             ],
                             "detectStatuses":  [
                                                    "MOO_POTION_BLOODOPTION_ASTARION"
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
                           "id":  "ms_rolan_act1",
                           "act":  "Act 1",
                           "questId":  "HIDDEN_WLD_Boosters",
                           "ignoreGenericActive":  true,
                           "warn":  "如果选「他们离开得对」，罗兰一行半路遇害，第 2 幕旅店无人守门、第 3 幕洛若坎走线断档且彻底少一位高阶法系盟友！务必选劝说留下来帮忙！",
                           "name":  "翠绿林地：劝留巫师学徒罗兰三兄妹（贯穿全三幕！）",
                           "where":  "翠绿林地中部商店旁（遇见罗兰争执）",
                           "reward":  "第 2 幕终焉光芒保住卡尔/莉娅 → 第 3 幕罗兰接管巫术杂货铺成为最强法系盟友与商店",
                           "doneSteps":  [
                                             "DEN_Prodigy_Persuaded"
                                         ],
                           "okFlags":  [
                                           "DEN_Prodigy_State_Staying"
                                       ],
                           "extraQuests":  [
                                               {
                                                   "questId":  "HAV_FindRolan",
                                                   "doneSteps":  [
                                                                     "IntroFindRolan",
                                                                     "RolanFound",
                                                                     "RolanToHaven",
                                                                     "RolanAndCal",
                                                                     "RolanAndLia"
                                                                 ]
                                               }
                                           ]
                       },
                       {
                           "id":  "ms_grove_kagha_idol",
                           "act":  "Act 1",
                           "questId":  "DEN_IdolTheft",
                           "activeSteps":  [
                                               "TheftRequest",
                                               "TheftRequest_AlreadyHad",
                                               "NoAttackTheft",
                                               "RaidFinished"
                                           ],
                           "warn":  "绝对不能在德鲁伊仪式未停止前硬偷神像！必须先去左下角沼泽打树精拿暗影德鲁伊密信揭穿卡哈，停了仪式后建议先正面摸一次神像触发警告，之后再用隐身/云雾术正常窃取，且必须在庆功宴提夫林出发前交给摩尔！",
                           "name":  "林地连锁：先揭穿卡哈停仪式，再偷神像交摩尔",
                           "where":  "林地内室密信 → 沼泽西南树桩 → 林地摩尔",
                           "reward":  "《守护戒指》（+1 AC +1 全豁免，贯穿三幕神戒）+ 保住提夫林不被血洗",
                           "doneSteps":  [
                                             "GaveIdol"
                                         ]
                       },
                       {
                           "id":  "ms_alfira_bard",
                           "where":  "翠绿林地东侧高台 → 跨染疫村落小桥前长休",
                           "name":  "邪念专属防断线：非致命打晕阿尔菲拉保《威能长袍》",
                           "questId":  "ORI_Avatar_DarkUrge",
                           "act":  "Act 1",
                           "reward":  "邪念《死亡追踪者斗篷》+ 第 2 幕阿尔菲拉存活并送全游戏最强戏法衣《威能长袍》",
                           "warn":  "邪念一旦跨过染疫村落石桥/进地精营地就会锁定当晚吟游诗人夜袭！跨桥前切非致命打晕阿尔菲拉再去长休，让替补龙裔奎尔顶包！",
                           "doneSteps":  [
                                             "KilledBardBackup",
                                             "FailedKillBardBackup"
                                         ]
                       },
                       {
                           "id":  "ms_goblin_pre_aggro",
                           "name":  "地精营地翻脸前清单：扫空两商人 + 鞭笞 + 瓦罗 + 枭熊幼崽",
                           "reward":  "洛维塔之爱永久 Buff + 瓦罗(先买轻声承诺再手术拿魔眼) + 回旋长矛/箭术手套/警觉弓 + 枭熊幼崽入营",
                           "itemStats":  [
                                             "MAG_Throwable_Pike",
                                             "UNI_ARM_OfArchery_Gloves",
                                             "ARM_DrunkGoblinRing"
                                         ],
                           "act":  "Act 1",
                           "where":  "地精营地广场 \u0026 碎石圣所（杀大地精拉格兹林之前）",
                           "warn":  "只要对大地精拉格兹林开战就会全营永久敌对！必须在打他之前做完：买光葛拉/罗阿、做苦行鞭笞、放走瓦罗、跟广场小动物赛跑保下枭熊幼崽！"
                       },
                       {
                           "id":  "ms_zhent_shipment",
                           "act":  "Act 1",
                           "questId":  "PLA_ZhentShipment",
                           "warn":  "救出被豺狼人围攻的两人后千万别撬箱子拿走里面的铁烧瓶！原封不动交给扎瑞丝才能解锁隐藏商单，买完之后再考虑清窝或偷桶。",
                           "name":  "晋升之路：完整交还散塔林会货箱（解锁隐藏军火库）",
                           "where":  "晋升之路山洞 → 渥金的休眠地地下室",
                           "reward":  "《哈罗德》重弩 + 勃姆解锁《泰坦弦弓》《精巧手套》+ 第 3 幕散塔林会支线",
                           "doneSteps":  [
                                             "Rewarded_ZhentReturned",
                                             "Rewarded_OnlyCargo",
                                             "Rewarded_SentToBG"
                                         ]
                       },
                       {
                           "id":  "ms_windmill_barcus",
                           "act":  "Act 1",
                           "questId":  "UND_GnomeRescue",
                           "warn":  "① 风车必须拉「制动（Brake）」而不是「松开制动」，否则当场把巴克斯甩飞摔死！② 复仇之炉杀完尼讷千万别屠光或放走奴隶忘了对话邀请巴克斯来营地！",
                           "name":  "风车 \u0026 复仇之炉两连救：保住侏儒巴克斯（解锁第 2 幕机械手套）",
                           "where":  "染疫村落风车（拉【制动】杆）→ 复仇之炉解救奴隶",
                           "reward":  "第 2 幕终焉光芒巴克斯开店卖《机械手套》《闪光戒指》+ 第 3 幕铁手侏儒和解拿《符文火药炸弹》",
                           "doneSteps":  [
                                             "ThankedFreed_Barcus",
                                             "ThankedFreed_BarcusThulla"
                                         ],
                           "extraQuests":  [
                                               {
                                                   "questId":  "FOR_UnfortunateGnome",
                                                   "doneSteps":  [
                                                                     "GnomeToCamp"
                                                                 ]
                                               },
                                               {
                                                   "questId":  "MOO_GnomeRescue",
                                                   "doneSteps":  [
                                                                     "UND_HeardCaptivesAtMT_Barcus",
                                                                     "IntroHav",
                                                                     "HavFollowup"
                                                                 ]
                                               }
                                           ]
                       },
                       {
                           "id":  "ms_underdark_baelen",
                           "where":  "蕈人栖息地西北部 → 噼啪砰毒菇场",
                           "name":  "幽暗地域：零火把救出蘑菇猎人巴伦（保第 3 幕药店）",
                           "questId":  "UND_MushroomHunter",
                           "act":  "Act 1",
                           "reward":  "《不羁库席戈的手套》（投掷流毕业）+ 贵族梗茎（给影心解锁记忆或第 3 幕卖无限量珍稀草药）",
                           "warn":  "进毒菇区务必先关闭队伍火把与附伤武器！用「法师之手」或隐身把悬崖边的背包拖出来丢给巴伦，或者先迷踪步进岩壁拿贵族梗茎再脱出，千万别提前炸菇！",
                           "doneSteps":  [
                                             "ReportedToDerryth_BaelenIsAlive"
                                         ]
                       },
                       {
                           "id":  "ms_underdark_omellum_tower",
                           "name":  "蕈人王 \u0026 奥米伦：买完《生离死别》+ 奥法高塔双核道具",
                           "reward":  "《生离死别》+《山丘巨人力量短棒》(19力) + 《奥术祝福法杖》+《心灵庇护之戒》+ 夺心魔「生存本能」",
                           "itemStats":  [
                                             "UND_SwordInStone",
                                             "UND_StrengthChair_Leg"
                                         ],
                           "act":  "Act 1",
                           "where":  "蕈人营地奥米伦 + 西南奥法高塔 + 塞伦涅前哨下石剑",
                           "warn":  "把鬼婆地下室或奥法高塔地下室的蘑菇/风帽交给奥米伦可解锁商店；高塔顶层必须亲手打碎西北角「山丘巨人力量凳」才掉落 19 力短棒；地下室桌椅别忘了拿奥术祝福法杖！"
                       },
                       {
                           "id":  "ms_grymforge_mithral_nere",
                           "act":  "Act 1",
                           "questId":  "UND_AdamantineForge",
                           "warn":  "塌方后累计进出复仇之炉或长休超过 2 次，尼讷会直接窒息死亡且灰矮人散伙！全游戏仅 2 块秘银矿，务必打两件精金甲（或一甲一盾），救完巴克斯记得再回熔炉打铁匠格里姆！",
                           "name":  "复仇之炉：2 次长休死线救（或杀）尼讷 + 双秘银甲",
                           "completeOnCategory":  "CompletedQuests",
                           "where":  "复仇之炉塌方大厅 \u0026 古代熔炉",
                           "reward":  "《分崩离析的伏形夜影》+《精金板条甲》+《精金鳞甲》+《复仇侍卫头骨盔》",
                           "doneSteps":  [

                                         ]
                       },
                       {
                           "id":  "ms_gith_silversword",
                           "name":  "晋升之路高危偷鸡：Act 1 提前抢百夫长沃斯《星界银剑》",
                           "reward":  "传说双手大剑《星界银剑》（提前整整两幕毕业！）",
                           "itemStats":  [
                                             "MAG_GreaterSilver_Greatsword"
                                         ],
                           "act":  "Act 1",
                           "where":  "晋升之路西北关口桥上（1.5 幕入口前）",
                           "warn":  "不可大队靠近触发对话动画！先让主力留在远处高台，单派隐身牧师/熊掌靠近沃斯放「命令术：丢弃」（可配神导/命运骰/熊蜜提高成功率），捡剑立刻脱战长休。"
                       },
                       {
                           "id":  "ms_creche_order",
                           "name":  "山隘/养育间铁律：先清林地再过山隘，先买空再见审讯官",
                           "reward":  "《敏捷手套》《优雅布衣》《地脉迷城之王》《觉醒》永久 Buff +《奥术协同王冠》《洛山达之血》",
                           "itemStats":  [
                                             "MAG_BG_OfDexterity_Gloves",
                                             "MAG_Gish_ArcaneSynergy_Circlet",
                                             "CRE_BloodOfLathander"
                                         ],
                           "act":  "Act 1.5",
                           "where":  "山隘艾丝特 → 养育间军需官 → 治疗室 → 审讯室 → 洛山达密室",
                           "warn":  "① 踏入山隘前确保林地/地精已结清；② 进审讯室见完投影后整个养育间直接全图红名，务必提前扫空军需官商店 + 让主角坐治疗机拿「觉醒」；③ 先拿修道院顶层曙光纹章再拔锤子！"
                       },
                       {
                           "id":  "ms_act2_moonrise_vendors",
                           "name":  "第 2 幕暗影界水池死线：救囚犯 + 扫光旅店与月出之塔 7 大神物",
                           "reward":  "《风险戒指》《从未射失》《黑火短弓》《龙息长柄刀》《机械手套》+ 阿拉杰《+2 力量药水》+ 全提夫林与乌尔布伦获救",
                           "itemStats":  [
                                             "MAG_MagicMissile_HandCrossbow",
                                             "MAG_RiskyAttack_Ring"
                                         ],
                           "act":  "Act 2",
                           "where":  "终焉光芒旅店（戴摩/塔利/巴克斯）\u0026 月出之塔（罗阿/兰恩·塔夫/阿拉杰）",
                           "warn":  "踏入莎尔试炼场最深处【暗影界水池】前必须做完所有第 1/2 幕清单！进水池后月出全塔立刻开战，所有囚犯直接处决、所有第 1/2 幕传送与商人永久关闭！"
                       },
                       {
                           "id":  "ms_act2_curse_isobel",
                           "act":  "Act 2",
                           "questId":  "SCL_LiftingTheCurse",
                           "warn":  "想稳保「无人掉队」成就，进第 2 幕后可直接不去二楼触发伊索贝尔对话（拿蜘蛛人或月出提灯通行），彻底跳过马库斯袭击战！若正常打，先套庇护术并首回合秒杀马库斯，同时别惹马厩「奇异的牛」。",
                           "name":  "终焉光芒 \u0026 幽影诅咒：保伊索贝尔不死 + 湖畔守门召回哈尔辛",
                           "where":  "终焉光芒旅店二楼 + 马厩 + 旅店湖畔 + 治疗之家",
                           "reward":  "解除幽影诅咒 + 哈尔辛永久入队 + 全旅店 NPC（戴摩/阿尔菲拉/罗兰/巴克斯）零减员进 Act 3",
                           "doneSteps":  [
                                             "CurseLifted",
                                             "KillKetheric"
                                         ]
                       },
                       {
                           "id":  "ms_act2_colony_checklist",
                           "act":  "Act 2",
                           "questId":  "COL_FindZevlor",
                           "warn":  "下电梯打完米尔寇离开殖民地后永久无法返回！下电梯前务必把队里换成【带威尔】救米佐拉要剑、左区孵卵池放赛夫洛、西北大脑神经谜题拿「清醒头脑」永久 Buff，并顺便给盖尔看秘阵拿祝福！",
                           "name":  "夺心魔殖民地一次性探索：必带威尔 + 救塞夫洛 + 大脑谜题",
                           "where":  "月出之塔地底夺心魔殖民地（下电梯打米尔寇前）",
                           "reward":  "《地狱刺剑》（带威尔救米佐拉过游说）+ 永久免疫精神冲击「清醒头脑」+ 塞夫洛终局盟友 + 摩尔契约线索",
                           "doneSteps":  [
                                             "ZevlorSaved"
                                         ]
                       },
                       {
                           "id":  "ms_act3_rivington_ferg_tara",
                           "name":  "利文顿两处秒错过机关：弗格《地狱骑士弓》+ 塔拉 3 屋顶换神帽",
                           "reward":  "《地狱骑士长弓》（先攻+3神弓）+《飞索鞋》《闪烁之戒》《敏锐施法者之帽》（法系重击神帽！）",
                           "itemStats":  [
                                             "MAG_WYR_Hellrider_Longbow"
                                         ],
                           "act":  "Act 3",
                           "where":  "利文顿征用谷仓旁商人弗格 + 慈爱神殿/飞龙关/小费三处屋顶",
                           "warn":  "① 千万别带影心靠近商人弗格·德罗戈！影心靠近会直接触发对话吓跑他，导致《地狱骑士长弓》与《矮人板条甲》当场绝版（留影心在营地单买光）；② 在慈爱神殿屋顶抓盖尔的翼猫塔拉后记得不要私拆信，且顺道去飞龙关和下城区屋顶连换 3 次装备！"
                       },
                       {
                           "id":  "ms_act3_circus_jungle",
                           "name":  "末日马戏团丛林一次拿全：隐形《尼鲁纳》+ 悬崖《神秘无赖戒指》",
                           "reward":  "传奇投掷三叉戟《尼鲁纳》+ 剑舞弓/法拉丁全游戏 T0 控制神戒《神秘无赖头箍》",
                           "itemStats":  [
                                             "MAG_TheThorns_Trident",
                                             "MAG_ArcaneTrickster_Ring"
                                         ],
                           "act":  "Act 3",
                           "where":  "利文顿末日马戏团气巨灵阿卡比大转盘 → 奇异丛林",
                           "warn":  "先扒窃或买下气巨灵的作弊戒指再转盘！被传送进恐龙丛林后只有这一次机会：传送门旁上锁箱子拿《尼鲁纳》，一定要飞/跳到悬崖对侧尸骨旁的背包里摸出《神秘无赖头箍》再出去！"
                       },
                       {
                           "id":  "ms_act3_gortash_iron_foundry",
                           "act":  "Act 3",
                           "questId":  "WYR_GetGortashGem_SUB_SteelWatch",
                           "warn":  "顺序绝对不能反！① 进飞龙岩先去参加加冕礼且嘴上先答应结盟；② 回营地见米佐拉（哪怕撕毁契约也能靠自己全救！）先去下城区西南仓库坐潜水艇救高公爵与奥米伦；③ 最后再去炸钢铁铸造厂（先炸厂铁王座当场自动引爆，高公爵必死！）。",
                           "name":  "下城区绝对顺序：先参加加冕礼 → 铁王座救人 → 最后炸铸造厂",
                           "where":  "飞龙岩加冕大厅 → 下城区水下码头潜水艇 → 钢铁卫士铸造厂",
                           "reward":  "高公爵全员生还 + 奥米伦获救 +《锻神旋涡》传奇弓 + 全城钢铁卫士停机瘫痪",
                           "doneSteps":  [
                                             "DisabledSteelWatch"
                                         ]
                       },
                       {
                           "id":  "ms_act3_tribunal_free_bhaal_gear",
                           "name":  "谋杀裁判所善良线逃课：不杀小象白嫖阿巴兹加尔全套巴尔神装",
                           "reward":  "《巴尔信徒护甲》《剜肉手套》《恶毒短弓》第 2 把《多洛的凄凉》+ 小象瓦莱里娅存活",
                           "itemStats":  [
                                             "MAG_Bhaalist_Armor"
                                         ],
                           "act":  "Act 3",
                           "where":  "下城区糖果店地下谋杀裁判所（见萨雷沃克前）",
                           "warn":  "杀小象前真商人根本不刷！善良线必用手法：① 派普通非邪念队友单独进去对话到选「我准备好接受审判了」召出临时受害者幽灵后卡住对话；② 切外部盗贼隐身《雾云术》偷光幽灵身上全部巴尔货（部分 DC 29 备好半身人/扒窃套）；③ 偷完切回对话砍死萨雷沃克放小象！"
                       },
                       {
                           "id":  "ms_act3_house_of_hope",
                           "act":  "Act 3",
                           "questId":  "LOW_SaveHope",
                           "warn":  "① 闺房温泉水龙头可无限免费回满血和法术位，打拉斐尔前切记补满且勿对反伤柱硬甩至圣斩；② 拿取俄耳甫斯之锤（或撕契约）瞬间全屋警报；③ 抢完锤子进终局前先去下水道给沃斯看一眼白拿银剑，并把锤子背在主角身上别丢营地箱！",
                           "name":  "希望之邸宝库与契约铁律：水龙头回满蓝 + 偷锤后先找沃斯看剑",
                           "where":  "下城区「魔鬼的小费」二楼开阵 → 希望之邸 → 下水道南侧沃斯营地",
                           "reward":  "《23体护符》《23力拳套》《灵魂捕捉手套》《黯狱护甲》《俄耳甫斯之锤》+ 沃斯赠传奇《星界银剑》",
                           "doneSteps":  [
                                             "SaidGoodbye"
                                         ]
                       },
                       {
                           "id":  "ms_act3_mirror_voss_final",
                           "act":  "Act 3",
                           "questId":  "GLO_DealWithTheBrain",
                           "warn":  "① 镜子前先对话选【献祭偷看】凑【贵族回忆(+1魅力)】，再通过 DC25 宗教检定+献祭选属性拿 +2 主属性（注意：奥术/诅咒可由移除诅咒清除！）；② 乘船进变形池后彻底锁死不能回城：确认身上背着《俄耳甫斯之锤》《共鸣石》、带足《法术免疫球》卷轴、全员灵药与双伤害体系。",
                           "name":  "悲痛之邸失落之镜 \u0026 变形池终局最后检查清单",
                           "completeOnCategory":  "CompletedQuests",
                           "where":  "下城区悲痛之邸镜室 / 下水道变形池码头",
                           "reward":  "永久 +2 属性(+1额外魅力) + 无悔进终局打耐色脑（全成就与荣誉金骰子收官）",
                           "doneSteps":  [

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
                                                      "where":  "幽暗地域精金熔炉打造（消耗1块秘银矿 + 板条甲模具，模具在 X: -593, Y: 311）",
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
                                                      "where":  "谋杀裁判所成亵渎刺客购买；善良线非邪念队友停审判对话偷受害者幽灵",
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
                                                      "where":  "幽暗地域精金熔炉打造（消耗1块秘银矿 + 鳞甲模具，模具在 X: -618, Y: 264，不影响狂暴！）",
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
                                                      "where":  "谋杀裁判所购买/偷幽灵（旧译火热之欲手套）/ 九号熔炉戴摩（大师的遗产）"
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
                         "tactics":  "① **【进驾驶舱触发 CG 前必做】先用开局沿路捡到的 2 个箱子摆在门口通道完全堵死入口**再触发过场开战，外面增援的两只坎比翁飞魔会被彻底卡在门外进不来！② 开场主角与莱埃泽尔前压帮夺心魔扛伤，影心立刻放《命令术：丢弃》（1 级约 55% 成功率，交激励或两发稳掉）让扎尔克丢下《永燃之刃》并捡走；③ 如需抢尾刀拿「细节战恶魔」成就，把 3~4 个螺壳罐摆在半血扎尔克与夺心魔脚下，等他剩二三十血一发火球/火焰箭引爆连带夺心魔一锅端，15 回合内派敏捷最高角色冲去点应答器！",
                         "id":  "boss_zhalk",
                         "act":  "序章",
                         "boss":  "指挥官扎尔克（螺壳舰舰桥）",
                         "legendary":  "固定双持双手火剑《永燃之刃》，每回合优先与夺心魔互砍；若夺心魔先死，扎尔克会转火秒杀 1 级玩家，且 5~6 回合后会增援两只坎比翁飞魔！",
                         "tip":  "开局捡 2 个箱子，进 CG 前先堵死门口卡住两只增援飞魔！影心带《命令术：丢弃》缴械《永燃之刃》，留螺壳罐抢尾刀拿成就（注意 15 回合超时灭团）。",
                         "where":  "序章 · 螺壳舰主控台前（15 回合逃生战）",
                         "dangerLevel":  "技巧收益",
                         "weakness":  "1 级人类类目标，感知/意志豁免一般，最怕影心 1 环《命令术：丢弃武器》直接缴械；且入口通道极窄，2 个箱子即可物理封门隔离飞魔增援！",
                         "prep":  "开局在螺壳舰沿路顺手捡 **2 个箱子（软骨箱/木箱）** 带在身上用来堵门；切影心准备法术《命令术（Command）》和《祝福术》；拾取沿途紫色/蓝色爆炸罐（螺壳罐）留着炸补刀。"
                     },
                     {
                         "tactics":  "开打先偷袭破蛋 → 故意诱使蜘蛛女王踩上悬空蛛网桥 → 用普通火焰箭/燃烧瓶烧断桥面让她高空摔伤半血并倒伏 → 不要离小蜘蛛太近吃传奇反击茧，用远程火力与狂战投掷两回合集火收掉（掉落《蜘蛛步伐靴子》记得拿）。",
                         "id":  "boss_spider",
                         "act":  "Act 1",
                         "boss":  "相位蜘蛛女王（轻语深处）",
                         "legendary":  "【荣誉传奇动作 · 蛛丝茧伏】：每回合一次，当你攻击蜘蛛女王附近的幼蛛/卵或触发其反应时，她会把攻击者困进厚血茧并附带高额毒素伤害！此外她常跨上脆弱蛛网桥来回瞬移。",
                         "tip":  "战前潜行清三堆蛛卵，战斗中诱骗她站上蛛网桥并烧断让她吃巨额摔伤倒伏，切忌打碎幼蛛吃传奇缠茧。",
                         "where":  "染疫村落水井下 · 轻语深处（推荐 4~5 级打）",
                         "dangerLevel":  "高危翻车",
                         "weakness":  "极度害怕高空坠落伤害！她在高空蛛网桥上时用火焰箭/投掷物/雷鸣波打破脚下蛛网，直接摔落掉 40~60 血+倒伏（注：荣誉模式别把她直接踢进深渊，否则女王瞬移回地面或丢失《蜘蛛步伐靴子》/无法摸尸）！",
                         "prep":  "隐身盗贼或法师之手提前偷摸踩碎/烧掉场边三堆蜘蛛卵（省去 10 只小蜘蛛围殴）；全队喝【毒素抗性药水】或套解毒，留好火焰箭与高敏先手。"
                     },
                     {
                         "tactics":  "【最稳逃课】主力躲高台避免吃箭雨，选魅力/感知主角直接接近弗林德触发寄生虫对话，控制她先把所有小弟咬死 → 最后通过第二次检定命令她“把你自己吃掉”，全程零消耗无伤收割《破碎圣链》连枷（注意保留散塔林货物箱别开封）。",
                         "id":  "boss_flind",
                         "act":  "Act 1",
                         "boss":  "豺狼人督军弗林德",
                         "legendary":  "自带狂暴多段连咬（一回合三连撕咬可直接秒杀 3~4 级脆皮后排！），周围高坡配有多名连射弓箭手豺狼人集火，是前期新手团灭重灾区。",
                         "tip":  "别硬冲下坡吃连射！绕高台靠近触发夺心魔对话洗脑弗林德反咬小弟并最终自戕，零战损过关。",
                         "where":  "晋升之路东北坡洞穴外（散塔林会受困处）",
                         "dangerLevel":  "中度高危",
                         "weakness":  "大脑受寄生虫控制！只要主角贴近触发【至上真神夺心魔对话检定（仅需低难度感知/魅力）】，可以直接洗脑让弗林德反水屠光自己的豺狼人手下，甚至吞掉自己！",
                         "prep":  "绝对不要大摇大摆从下坡山道冲进包围圈！从山洞后方或北侧绕至高坡提前占据有利地形（或隐身刺客靠近诱发首轮对话）。"
                     },
                     {
                         "tactics":  "开打务必让召唤物/肉盾矮人吃第一轮双枭熊扑击，我方留好「命令术：趴伏 / 战栗 / 狂怒投掷倒地」控制母枭熊，**务必先集火打死召唤出来的公枭熊（配偶），最后再打死母枭熊**！若先把母枭熊打死再清公的，极易触发 Bug 导致两只大的死完了小枭熊依然永久敌对继续攻击（无法正常进动画）；同时**千万别误伤/杀死小枭熊**，留它活着回地精营地再收养进营地！",
                         "id":  "boss_owlbear",
                         "act":  "Act 1",
                         "boss":  "枭熊夫妻（枭熊洞穴）",
                         "legendary":  "【荣誉模式最大陷阱 · 配偶增援】：当枭熊妈妈血量下降或首回合，她会立刻使用传奇动作大吼**召唤第 2 只满血成年公枭熊（Mate）**从洞口扑入战场！两只高攻高跳跃 Boss 极易两轮拍死 3 级小队！",
                         "tip":  "荣誉模式枭熊妈妈会传奇召唤满血公枭熊配偶，两只扑击必灭低级队！务必 4 级以上+拉门口矮人当炮灰；**切记先杀召唤出的公枭熊再杀母枭熊**（防小枭熊永久敌对 Bug），留小枭熊活口。",
                         "where":  "染疫村落北侧枭熊洞穴（推荐 4 级以上）",
                         "dangerLevel":  "荣誉新坑",
                         "weakness":  "幼崽与地面无特殊法抗；开打前外面那两位真神信徒矮人兄妹（安德里克 \u0026 布瑞娜）可以被游说免费拉进洞里当肉盾炮灰。",
                         "prep":  "全队 4 级再进洞，提前和门口两名绝望的至上真神教徒对话说服他们进洞一起杀枭熊；把远程输出架到洞口高石台上。"
                     },
                     {
                         "tactics":  "① 5 级进坑先扔一瓶水在地上浇湿她显出真身标；② 用物理战士/武僧/散打猛锤、**绝不乱放普通法术触发传奇分身**（必须放法术时直接用法师高环《魔法飞弹》同时清分身）；③ 压到 20~30 血以下留手停火，等她主动回合求饶拿「+1属性头皮 + 救梅丽娜」双赢；④ **致命红线：最后掷骰威胁她交头皮时千万别点《神导术》或《诗人激励/法术buff》，荣誉模式谈判时放法术会当场触发传奇动作直接翻脸开战！**",
                         "id":  "boss_hag",
                         "act":  "Act 1",
                         "boss":  "鬼婆 · 埃塞尔婶婶（茶室地下室）",
                         "legendary":  "【荣誉传奇动作 · 怪异魔潮】：每当你或队友施放**任何法术（含辅助戏法！）**，鬼婆就会立刻生成 4~5 个满伤害幻象分身狂轰《人类定身术》+《毒射线》！血量低于 20% 轮到她回合才会求饶交出《鬼婆头皮》。",
                         "tip":  "极高危陷阱：谈判掷骰时千万别点《神导术》否则立刻重新开战！全程用物理/魔法飞弹清分身，水瓶辨真身，压至 20% 以下停手等投降拿头皮。",
                         "where":  "阳谷湿地茶室地下室（强烈建议 5 级再下坑！）",
                         "dangerLevel":  "极度高危",
                         "weakness":  "分身只有 1 血且一摸就破；怕《魔法飞弹》（一次打掉全部假身）和纯粹物理多段攻击，以及【沉默术/倒伏】（注：拿头皮谈判前一回合务必解除沉默，否则她无法开口投降！）。",
                         "prep":  "建议 5 级拥有二打与 3 环法术再打；带好一瓶《造水术/飞溅水瓶》（泼湿鬼婆本尊会有“潮湿”状态图标，一眼认出真身且隐身直接显形！）与多张《魔法飞弹》卷轴。"
                     },
                     {
                         "tactics":  "【最稳屋梁高台战术】全部远程与法师爬上大地精头顶的木头横梁并炸掉梯子（或用法师之手/盗贼提前在王座周围搬 3~4 桶烟粉桶），开场先打破附近全部战鼓防摇人，一发火箭炸掉半场+居高临下集火大地精并推入蜘蛛坑收割，零难度通关！",
                         "id":  "boss_goblin_leaders",
                         "act":  "Act 1",
                         "boss":  "大地精拉格兹林 \u0026 地精营地三头目",
                         "legendary":  "大地精拥有极高力量击飞锤与战吼加攻；且只要在营地敲响战鼓或主动击杀大地精拉格兹林，**整个地精营地内外所有 NPC（含商人葛拉与罗阿）瞬间全图永久敌对！**",
                         "tip":  "杀大地精必致全营敌对，务必放最后打！先买空商人+拿鞭笞Buff，打时全员爬房梁打爆战鼓+烟粉桶一波带走。",
                         "where":  "破碎圣所（一定要最后动大地精！）",
                         "dangerLevel":  "连锁翻车",
                         "weakness":  "地形落差极大！王座上方横梁可全部站满远程输出；房内/柱旁塞满高爆烟粉桶，且女祭司与明萨拉都可以“孤立单杀”完全不惊动外部。",
                         "prep":  "先完成地精营地所有非战斗事务：扫空两商人、找阿布狄拉克鞭笞拿《洛维塔之爱》、救瓦罗、收养枭熊；先在密室单杀女祭司、再桥边非致命敲晕明萨拉（留她 Act 2 月出收编）。"
                     },
                     {
                         "tactics":  "绝对不要走下楼梯站在雕像中间吃受惊轮！先从高处用一发隐身远程射击打掉受惊权，眼魔会自动解除卓尔石化并飞过来——此时切掉眼魔视野（在平台边缘放黑暗术或隐身偷打）集火先秒眼魔，或放任被解石化的卓尔互相仇恨乱斗，再居高临下收割。",
                         "id":  "boss_spectator",
                         "act":  "Act 1",
                         "boss":  "幽暗地域 · 轻语崖眼魔",
                         "legendary":  "【荣誉传奇动作 · 过载凝视】：受击时触发全范围恐慌/麻痹反击射线！开战必定先手受惊我方并每秒自动解封周围石化卓尔精英帮它围殴玩家。",
                         "tip":  "别走下平台触发全队受惊！高台先手开怪剥夺先手权，打残或用黑暗/击倒限制其传奇凝视反击。",
                         "where":  "塞伦涅信徒哨站西北侧石化卓尔雕像群",
                         "dangerLevel":  "极度高危",
                         "weakness":  "眼魔害怕【目盲/黑暗术】与【远程集火先手】；且若提前用高台远程打破石化卓尔或隐身先手偷袭，能剥夺它的“受惊”先手权！",
                         "prep":  "全队停在哨站上方窗户阳台或高崖上，只派 1 名带《警觉》或高隐身的弓手下去触发/直接从高台先手射醒它并立刻躲回视野盲区。"
                     },
                     {
                         "tactics":  "炸碎石后先和老长老一起把敌对阵营开打，高台安全输出；遇到尼讷亮反震灵能盾时，千万别用脆弱近战乱砍，用高血前排破盾或《命令术/定身》控住，先清掉会“心灵控制/推下岩浆”的灰矮人法师，再捡取《分崩离析的伏形夜影》。",
                         "id":  "boss_nere",
                         "act":  "Act 1",
                         "boss":  "复仇之炉 · 真魂者尼讷 \u0026 灰矮人混战",
                         "legendary":  "【荣誉传奇动作 · 灵能反冲外壳】：尼讷身披多层反震灵能护盾，每受到攻击就会向攻击者反震高额心灵伤害+击退进岩浆！且旁边 10 余名灰矮人会把玩家往岩浆里踢。",
                         "tip":  "战前暗杀探知之眼拉拢老长老倒戈能少打一半怪！全员占高台防被踢进岩浆，注意尼讷灵能反伤盾用高环飞弹或远程破除。",
                         "where":  "复仇之炉塌方通道大厅",
                         "dangerLevel":  "高危灭团",
                         "weakness":  "① 战前先找楼梯旁的**长老布里斯瓦**谈判（秘密干掉空中的探知之眼），开打时一半灰矮人会直接站玩家这边帮你群殴尼讷！② 尼讷护盾可用廉价《魔法飞弹》或投掷物快速剥层，或直接用《沉默术/倒伏》封口。",
                         "prep":  "先用雷鸣伤害/推下岩浆悄无声息干掉探知之眼，跟老长老结盟分兵；战斗前先用 2 个普通烟粉袋炸开碎石（省下菲尔罗敏的大桶符文火药），并把我方脆皮拉上西侧铁梯高台！"
                     },
                     {
                         "tactics":  "【100% 零战损高台逃课流】① 上层站好后，下层一人放矿石+开熔岩阀立刻跳/飞回高台；② 熔岩放出来格里姆踩热立刻失去无敌；③ 高台投掷蛮直接从 20 米高处向下扔轻锤/破铠，单靠“重力压碎 + 钝击双倍”一砸 60~100 伤直接把格里姆砸趴且根本摸不到高台！也可顺手完成不用中央大锤直接打死成就「重重击倒」。",
                         "id":  "boss_grym",
                         "act":  "Act 1",
                         "boss":  "精金魔像 · 格里姆（古代熔炉）",
                         "legendary":  "【机制铁律 + 荣誉传奇动作 · 精金反震震荡】：在未踩熔岩时**全伤害免疫（含钝击！）**；踩进岩浆挂上 2 回合【过热（Overheated）】才变成【钝击双倍易伤】！此外荣誉模式下它受击会瞬间向周围释放范围震波击退+自身移动速度翻倍；最后一下打中它的人会变成【首要目标（Prime Target）】吸引它追击！",
                         "tip":  "必须踩岩浆挂「过热」才会解除全免变为钝击双倍！主力站高台用投掷/枭熊跳压（或引到中央拉锤砸），全员零风险拿下双精金甲。",
                         "where":  "复仇之炉 · 古代熔炉圆盘平台",
                         "dangerLevel":  "高危机制",
                         "weakness":  "极度脆弱于【高空重力钝击物（高台丢轻锤/垃圾重物）】与【德鲁伊枭熊跳压】，以及熔炉中央大锤的 150 点秒杀重砸！",
                         "prep":  "全队不要都站圆盘下方！仅留 1 名高机动（带《迷踪步》或潜行）成员在圆盘操作熔岩阀与中央铁锤拉杆，另外 3 人全部站在最上方楼梯断裂平台居高临下！狂战/战士包里塞满轻锤与普通杂物。"
                     },
                     {
                         "tactics":  "【先控后秒 + 逃跑兜底】开打第一优先级：用投掷蛮【狂怒投掷】直接无豁免击倒审讯官（或者散打僧震慑击、诗人定身术控死），剥夺他召灵能剑的传奇反应！随后远程优先点死两侧弩手和吉斯战士，一回合灌死审讯官后再从侧面密道拿《洛山达之血》。",
                         "id":  "boss_inquisitor",
                         "act":  "Act 1.5",
                         "boss":  "养鸡人审讯官 · 乌瓦加兹",
                         "legendary":  "【荣誉传奇动作 · 灵能狂怒】：每回合你攻击他（或他受击反应）就会免费召唤一把高伤《心灵长剑》+ 给全队叠精神易伤，配合旁边 4 名带【格挡/迷踪步/恐怖打击】的吉斯精锐极其容易两回合灭团！",
                         "tip":  "先清完军需官再打！审讯官受击就召灵能剑砍人，开场必须用投掷击倒/震慑/定身剥夺其传奇反应再集火，避免被吉斯精锐连砍灭团。",
                         "where":  "伊莱克养育间深处 · 审讯室",
                         "dangerLevel":  "荣誉前中期天花板",
                         "weakness":  "身板没有免疫控制！一旦被【狂怒投掷击倒 / 恐惧 / 麻痹定身 / 震慑】陷入倒伏或失能状态，**他的反应栏与传奇动作会立刻被剥夺失效**！",
                         "prep":  "务必在进门触发对话**之前**先把外面军需官商店买光，并让主角先去治疗室拿完《觉醒》！出棱镜准备开打时可在门外预先补好祝福术/隐身与先攻药水。"
                     },
                     {
                         "tactics":  "开打首轮绝对不要管外面的翼魔！所有爆发（圣武士至圣斩、弓手多箭、散打拳击震慑）全部在第一回合内强杀马库斯，并持续让牧师用《庇护术》/治疗保住伊索贝尔血线，马库斯一死外部小怪压力暴降。",
                         "id":  "boss_marcus",
                         "act":  "Act 2",
                         "boss":  "炎拳马库斯 · 终焉光芒保卫战",
                         "legendary":  "马库斯自带高爆发重击与多只翼魔（Winged Horrors）冲进房间围攻低血量、低 AC 的 NPC 伊索贝尔！**只要伊索贝尔血量归零被抓走，旅店保护罩当场崩塌，全旅店提夫林（含戴摩/罗兰/阿尔菲拉/全任务线）瞬间全灭尸变！**",
                         "tip":  "保伊索贝尔即保全部第 2/3 幕提夫林！最稳做法是干脆不跟她对话（拿蜘蛛提灯过影）；正常开打必带先攻装+首回合给伊索贝尔套《庇护术》秒杀马库斯。",
                         "where":  "终焉光芒旅店二楼露台",
                         "dangerLevel":  "剧情秒崩线",
                         "weakness":  "① **终极避战逃课**：只要你进第 2 幕后**完全不去二楼找伊索贝尔对话**（直接走蜘蛛向导伏击或月出之塔正门拿精灵提灯抵御深影），这场危机根本不会触发，100% 保住全员！② 若正常开打，马库斯惧怕高先攻控制与封门。",
                         "prep":  "若决定正常打，进入二楼房间前提前给伊索贝尔加【庇护术（Sanctuary）】【法师护甲】或直接用【奥术锁】/箱子堵住外侧通道门防翼魔冲房，全队喝《警觉灵药》抢先手！"
                     },
                     {
                         "tactics":  "【荣誉零风险路线】① 收费站劝格灵哥斯交出黄金自尽（实在失手可用隐身直接推她下高台摔死或把周围悬浮骷髅全拆了降低 AC）；② 酒馆连续配合西索博尔德吹牛喝酒直到他撑爆自爆；③ 治疗之家直接让马鲁斯医生让护士互相练手、再说服他亲自给自己开刀完美免战全收《外科医生护符》！",
                         "id":  "boss_thorms_trio",
                         "act":  "Act 2",
                         "boss":  "雷斯文小镇 · 索姆一家三怪（税官/酒保/医生）",
                         "legendary":  "① **格灵哥斯（收费站）**：传奇金币反伤+按你包里金币越多伤害越高（上万金币一发直接秒坦克！）；② **西索博尔德（酒保）**：近乎全物理免疫（除非先破醉酒罐挂状态或元素打）；③ **马鲁斯医生**：手术台旁四只狂暴护士+高致盲外科手术刀。",
                         "tip":  "三圣物荣誉硬打极易翻车，全部推荐高魅力配《神导术+魅力优势》嘴炮直接劝死！打收费站格灵哥斯前切记把身上金币存回营地箱！",
                         "where":  "雷斯文小镇 收费站 / 残月酒厂 / 治疗之家",
                         "dangerLevel":  "高危嘴炮局",
                         "weakness":  "三位全是典型**“高魅力嘴炮直接秒杀”**机制 Boss！只要高魅主角（诗人/术士/帕拉丁）配合《神导术》《巧言术/增强属性：狐狸狡黠/鹰之威仪》通过 3 次对话检定，三人全部直接原地自爆！",
                         "prep":  "如一定要硬打格灵哥斯，打前先把队伍所有金币全部送去营地旅人箱！打嘴炮前切高魅力主角，牧师加《神导术》+《增强属性：魅力优势》+ 保留 2~3 个激励点。"
                     },
                     {
                         "tactics":  "【最优解：在房内提前清场】在暗影界前直接去他房间门口用《沉默术》罩住他（他靠死灵法术吃饭且会瞬发《死云术》！）或反制法术反他大招，一回合集火秒掉，随后踏入暗影界水池时干干净净零杂兵！若真在水池才开打，切忌站悬崖边，先偷走地上的尸骨再对话开战。",
                         "id":  "boss_balthazar",
                         "act":  "Act 2",
                         "boss":  "巴萨扎尔（莎尔试炼场 \u0026 暗影界）",
                         "legendary":  "在暗影界水池边开打，巴萨扎尔不仅先手招出 20+ 只重击骷髅海，还有多只大力魔鬼随时把你脆弱后排【推下无底深渊秒杀】！",
                         "tip":  "千万别把巴萨扎尔留到暗影界水池再打！先在试炼场他自己密室用《沉默术》+爆发抢杀（也可先借肉肉消耗掉），免去水池 20 只骷髅推崖灭团惨剧。",
                         "where":  "推荐在【莎尔试炼场书房密室】先杀！切忌拖到暗影界水池！",
                         "dangerLevel":  "极度高危",
                         "weakness":  "在莎尔试炼场密室内他**尚未招出骷髅大军**，只有他本人 + 1 只构装兄妹（肉傀儡“肉肉”），且房门极窄极易堵门！",
                         "prep":  "进水池前一定要先去试炼场左侧巴萨扎尔藏身房：先对话骗他把铃铛借给你，或者干脆提前在房内封门直接开打（建议全队喝反隐/毒抗药水，先偷掉肉肉的铃铛召唤在外面耗死他）。"
                     },
                     {
                         "tactics":  "开打**第 1 回合第一件事**：隐身队友（或位移爪/迷踪步）立刻放掉艾琳解除无敌 → **立刻在米尔寇本体脸上铺《黑暗术》或《哈达之饥饿》**废掉他大半威胁并遮蔽传奇凝视 → 用艾琳/辅助快速清掉高台夺心魔（防它精神控制艾琳反打我们！）→ 派召唤物或弓手清理两侧骷髅卵防吃回血 → 全队高台用造水+闪电或强力远程钝击输出，**近战切忌站在骨寒黑环里硬抗倒地救不起来**！",
                         "id":  "boss_myrkul",
                         "act":  "Act 2",
                         "boss":  "凯瑟里克·索姆 \u0026 米尔寇化身（终极门槛）",
                         "legendary":  "【荣誉传奇动作 · 灵魂凝视】：每回合首次受击必定反手释放恐怖凝视（极高伤害+强力恐慌！）；米尔寇身周自带**【骨寒（Bone Chill）不可治疗光环】**，且每回合吸掉爬上来献祭的死灵卵回血并释放全屏拉人+大镰刀横扫！",
                         "tip":  "名誉公认灭团第一坑！开战前先派隐身队友站好艾琳旁首回合解锁，立刻在米尔寇脸下铺《黑暗术/饥饿哈达尔》遮盲他并清高台夺心魔，远程站高台用闪电/钝击爆发带走。",
                         "where":  "月出之塔顶层 → 夺心魔殖民地最底层（不可中途长休退出）",
                         "dangerLevel":  "荣誉第一大关",
                         "weakness":  "① **必须先放掉被锁的艾琳（暗夜之歌）**否则 Boss 全程无敌！② 惧怕**《黑暗术 / 哈达之饥饿》遮盲**（致盲后米尔寇所有近战横扫劣势、传奇凝视与反击大概率哑火或无法跨盲区！）与**【缴械（热金属/命令术：丢弃武器）】**！③ 站在圆盘边缘吃不到骨寒环，可任意治疗。",
                         "prep":  "① 顶层嘴炮直接跳过索姆第 1 阶段太危险（会直接进巨型骨架阶段，反而少了个清理小怪的机会！正常打顶层反而更好清小怪），但进最终矿坑**必须先隐身让高机动队友直接站到艾琳笼子旁，再开战！** ② 法师准备《黑暗术/哈达之饥饿》《造水+闪电》《骨寒/法术免疫》；携带高阶钝击与大量小鬼炸弹包。"
                     },
                     {
                         "tactics":  "① 不触发过场直接从楼梯外先手对中心武器或卡扎多尔甩一发《昼明术》（白烧血破隐身雾化！）；② 堵在狭窄楼梯口铺《黑触手/冰面/刀刃墙》让狼人与食尸鬼自己冲过来送死；③ 用召唤元素分别踩住几个高威胁献祭符文圈降掉他的 AC 与吸血加成，爆发秒掉卡扎多尔进棺材后再拉阿斯代伦下来决定飞升与否！",
                         "id":  "boss_cazador",
                         "act":  "Act 3",
                         "boss":  "吸血鬼领主 · 卡扎多尔（仪式大厅）",
                         "legendary":  "【荣誉传奇动作 · 虫群狂潮】：当你走近或攻击时爆发高额穿刺+闪电伤害并击退；若带着阿斯代伦正面走上石阶触发剧情，**阿斯代伦会立刻被强行拖走挂上献祭台且 3 回合内被献祭永久退队/卡扎多尔飞升无敌**！",
                         "tip":  "开打前先把阿斯代伦放楼梯外免得开局被抓去献祭！先手远甩《昼明术》破雾化与再生，堵楼梯清杂+召唤物踩符文圈稳过拿神装《狂想曲》。",
                         "where":  "下城区卡扎多尔宫殿地下仪式厅（推荐拿完法强/昼明再打）",
                         "dangerLevel":  "极度高危",
                         "weakness":  "极其怕阳光法术 **《昼明术（Daylight）》**——直接取消吸血鬼所有再生、雾化闪避并每回合白烧 20 血！且把祭坛边上的 7 个发光仪式符文圈用任意角色/召唤物踩上去就能剥夺他的全部加强 Buff！",
                         "prep":  "牧师/法师必带《昼明术》；进大厅打之前**让阿斯代伦留在楼梯上方足够远的距离脱离编队/不进视野**（完全不影响最后放他下来走剧情！），并喝好免疫或闪电抗性药水。"
                     },
                     {
                         "tactics":  "【室外阶梯引诱战（完全避开房间满墙地雷陷阱！）】不要全队冲进屋里挨红线陷阱与满地手雷！只派一名高机动手从大门开怪或扔飞斧引他走出来，把戈塔什和少数护卫直接引到房间外的户外露天平台上群殴（或者第一回合直接开《法术免疫球》强杀他本体拿《耐色石》与《暴君手套》）。",
                         "id":  "boss_gortash",
                         "act":  "Act 3",
                         "boss":  "恩维尔·戈塔什大公（飞龙岩顶层）",
                         "legendary":  "【荣誉传奇动作 · 黑手班恩虚幻护盾】：开场及受击会召唤大量自动手雷发射陷阱（红线爆炸）+ 身上套巨型暗影反弹罩，近战猛砍易被黑手暴拳击退与反伤震死！若没先摧毁钢铁卫士铸造厂，大厅与要塞会有多台钢铁卫士一起围殴！",
                         "tip":  "先救铁王座+炸铸造厂瘫痪全城钢铁卫士再来打他！千万别冲进满是壁挂陷阱的大厅打，直接在门外露台引出来群殴或顶无敌球强杀。",
                         "where":  "飞龙关要塞顶层觐见大厅",
                         "dangerLevel":  "机制陷阱",
                         "weakness":  "失去钢铁卫士后他大厅仅有少数卫兵；房间地上喷出的定时炸弹可以被《心灵遥控》或【直接捡起扔回戈塔什脸上反炸他自己】！",
                         "prep":  "铁律：**必须先去救铁王座，再炸毁钢铁铸造厂**让全部钢铁卫士瘫痪后再上来打戈塔什！全员可进门前在走廊提前上满大步奔行与加速状态。"
                     },
                     {
                         "tactics":  "【常规 4 人队打法】开打前先通过游说保人质 → 第 1 回合抢先手后法师立刻放高环《魔法飞弹》（或《雷鸣波/箭雨》清悬崖吟唱信徒）一秒剥光 12 层不可阻挡 → 趁盾空瞬间用全队最高输出（巴尔甲穿刺/散打震慑/至圣斩）一回合直接灌死！**（注意：千万别直接把奥林推下无底深渊，否则可能拿不到《猩红诡计》与《第一滴血》！）**",
                         "id":  "boss_orin",
                         "act":  "Act 3",
                         "boss":  "巴尔神选 · 奥林（巴尔神殿祭坛）",
                         "legendary":  "① **常规主角线**：荣誉模式奥林每回合开局固定刷新 **12 层不可阻挡（每次攻击只掉 1 血！必须剥 12 次才会正常掉血！）**，且自带【血红杀戮反应】反击；② **邪念起源专属**：真正的 **1v1 公平决斗，完全没有 12 层盾，也没有邪教徒加 Buff**（注意千万别带队友偷打，否则直接全员混战刷盾！）。",
                         "tip":  "普通线奥林每回合刷 12 层不可阻挡，第 1 回合用高环《魔法飞弹》剥光护盾立刻秒杀（或推掉周围吟唱邪教徒），切忌把她推下悬崖导致武器丢失；邪念则是超简单的 1v1！",
                         "where":  "下水道巴尔神殿中心圆台",
                         "dangerLevel":  "极端分歧",
                         "weakness":  "常规线惧怕高环《魔法飞弹》/《战争艺术》一发剥光 12 层不可阻挡，或者用《雷鸣波/隐身强击》直接把周围保持专注吟唱【不可阻挡】的几名隐身邪教徒震下深渊（但邪念 1v1 只需要《魔法定身术》或双刀暴击直接秒杀！）。",
                         "prep":  "全队带足《魔法飞弹/灼热射线》卷轴剥盾；邪念主角单独备好暴击装与《定身怪物》卷轴（先加好营地 Buff 再走上台决斗）；如果不想被奥林抢死主力队友，进下水道前确保营地只留不常用队友或备好说服骰保人质。"
                     },
                     {
                         "tactics":  "【悲痛之邸】别冲进大厅中埋伏！派 1 人隐身或开对话引怪后立刻撤回上面窄楼梯，楼梯口同时叠《饥饿哈达尔 + 火墙/刀刃之墙 + 冰风暴》，来一个滑倒死一个；【钢铁泰坦】先用弓手/奥术射手快速清小卫士，全队罩进《法术免疫球》，在球里对淋湿的泰坦疯狂倾泻闪电链/闪电箭直接融化拿《锻神旋涡》！",
                         "id":  "boss_viconia_titan",
                         "act":  "Act 3",
                         "boss":  "维康妮亚·悲痛之邸 \u0026 钢铁铸造厂泰坦守卫",
                         "legendary":  "① **悲痛之邸（20+ 名莎尔信徒）**：全员狂甩大范围《黑暗术》+《反击诅咒盾》+ 维康妮亚高伤《狼心》重击；② **钢铁卫士泰坦**：荣誉传奇动作带地狱火能量过载屏障，进入防御姿态反击激光+召唤 3 台高爆发自爆卫士。",
                         "tip":  "悲痛之邸切忌冲进圆台中间被 20 个人《黑暗术》轮奸！引回大门长楼梯铺双地形 AoE；打铸造厂泰坦全队站《法术免疫球》里用水电双倍闪电输出稳拿传奇弓《锻神旋涡》。",
                         "where":  "下城区西南 · 悲痛之邸地下 / 钢铁铸造厂底层",
                         "dangerLevel":  "双高危团战",
                         "weakness":  "① 悲痛之邸全员挤在底层而门口有一道长长的**【黄金窄楼梯】**——完全可以卡楼梯放《剑刃风暴/冰风暴/黑触手/火墙》把 20 个人变成肉馅；② 泰坦免疫毒/灵能但怕**【闪电伤害（潮湿双倍！）】**，且可用《闪现/无敌球》无伤顶过过载！",
                         "prep":  "打悲痛之邸务必给近战配《永察之戒/魔鬼视界》（免疫目盲）+ 大量 AoE 法术卷轴；打泰坦前带足《造水术》/闪电系法术/《无敌球》卷轴以及贡德给的闪电手雷。"
                     },
                     {
                         "tactics":  "① 开打先分散站位避免吐息一口喷四个；② 一旦看到安苏飞起进入蓄力准备放《心之风暴》（或打到 1 血锁血准备临死反扑时），**务必在当回合放出《法术免疫球》让全部 4 人站在球内**，白嫖零伤硬吃核爆；③ 在它起飞蓄力空中状态直接一轮《战争艺术》+特制杀龙箭击落，还能顺手跳「紧急迫降」稀有成就！",
                         "id":  "boss_ansur",
                         "act":  "Act 3",
                         "boss":  "亡灵青铜巨龙 · 安苏（远古龙之路）",
                         "legendary":  "【全游戏最致命全屏大招 · 心之风暴】：安苏 **彻底免疫闪电与毒素伤害！** 且半血与残血（1 血触发被动锁血！）会起飞蓄力两回合释放全屏幕、无视距离且伤害高达 **100+ 闪电**的《心之风暴》——在荣誉模式下直接全队秒杀！（即使躲在圣殿水晶柱后有时也被判定穿模吃满！）",
                         "tip":  "安苏免疫闪电！千万别拿水电工甩闪电链！全队必带 2~3 张《法术免疫球》卷轴+《闪电抗性药水》，它一飞天蓄力全员进无敌球，免得被穿模全屏电死。",
                         "where":  "飞龙岩监狱西墙密道尽头 · 巨龙圣殿",
                         "dangerLevel":  "极度致命核爆",
                         "weakness":  "身板大但惧怕**【力场（战争艺术/魔法飞弹）/ 光耀（至圣斩）/ 穿刺 / 寒冰】**；最致命的蓄力大招在《法术免疫球（无敌球）》里直接变成 0 伤害！",
                         "prep":  "全队每人**必喝《闪电抗性灵药》**；法师或全员背包里**必须带至少 2~3 张《法术免疫球》卷轴**！水电法师严禁拿《闪电链/招雷术》打安苏（全部免疫 0 伤！），提前换好《战争艺术》《魔法飞弹》《解离术》或冰系法术。"
                     },
                     {
                         "tactics":  "① 开局在全场中心铺一个《法术免疫球》，**让“希望”留在无敌球里给全队放一次性的免费全团神圣干预（回满状态 / 切忌直接对小魔鬼放造成光耀伤害的神圣干预，否则希望自己当场被光耀反伤弹死！！）**；② 剑舞弓手射四箭叠满奥法敏锐，附赠顺发《怪物定身术》或法师直接对拉斐尔丢《奥图迷舞》废掉他所有行动与传奇反击；③ 用物理非光耀/冰力场爆发优先打爆四根魂柱断他大招，再围殴暴击收掉拉斐尔，切记圣武士别在没进无敌球时甩光耀至圣斩！",
                         "id":  "boss_raphael",
                         "act":  "Act 3",
                         "boss":  "大魔鬼 · 拉斐尔（希望之邸正殿）",
                         "legendary":  "① 四角魂柱每秒给拉斐尔海量回血与强化，变身恶魔形态后伤害爆炸；② **致命陷阱 · 光耀反伤**：拉斐尔自身自带一次性的【转瞬保护（Fleeting Protection）】（首次承受光耀伤害反弹双倍火焰伤害后即消失），而场上**坎比翁随从**则自带**持续性光耀反伤（光耀反击 / Radiant Retort）**——只要对其打出光耀伤害（含牧师灵体卫士/至圣斩/希望的攻击版神圣干预！）立刻反弹双倍力场伤害把自己活活反死！",
                         "tip":  "致命避坑：拉斐尔有一次性光耀反伤、坎比翁随从有持续性【光耀伤害反弹】，希望放神圣干预切勿放攻击光耀版（会反死自己），圣武士要开无敌球或先破层再砍！打前闺房温泉补满，奥图迷舞/高DC怪物定身控死！",
                         "where":  "下城区希望之邸正门大厅（全游戏最爽史诗战）",
                         "dangerLevel":  "高危反伤坑",
                         "weakness":  "① **无视豁免神控**：拉斐尔初始不免疫**《奥图迷舞（Otto\u0027s Irresistible Dance）》**（无初始豁免强控原地跳舞 1 回合+受击优势！）且很怕武僧【震慑击】/ 狂战投掷倒地 /《人类/怪物定身术》（先由高敏锐弓手叠满 10 层奥法敏锐 +22DC 放怪物定身术 100% 控死变人形靶子！）；② 四根魂柱怕**力场与钝击（符文火药桶直接一锅端！）**。",
                         "prep":  "开战冲进正门**之前**，全队务必先去拉斐尔闺房把温泉水龙头按满（白回全部血蓝和所有大招位，可反复白嫖直到触发警报后亦可！）；带着全游戏留下的 1~2 个**超级符文火药桶 + 烟粉桶**摆在四根柱子中间（开无敌球炸掉）；法师必抄《奥图迷舞》+ 携带至少 2 张《法术免疫球》。"
                     },
                     {
                         "tactics":  "【顶层稳过铁律】不要傻傻和红龙以及皇帝/反制复制体在广场中场缠斗消耗大招！第 1 回合全队喝加速药水+开召唤物吃吸引（或者用盟友号角把炮灰全召出来挡夺心魔！）+ 隐身/飞行冲向左侧或右侧高台直奔王冠 → **到了王冠旁立刻放出一个《法术免疫球》罩住持石者（君主/俄耳甫斯）引导《卡尔萨斯强迫》**（护罩内引导绝对不会被打断、吃不到红龙吐息和眩晕震波！）→ **开门进脑内之前**记得先全队站齐再钻门，进门后直接飞近核心用「穿刺+力场+闪电+钝击」多属性全火力一回合内直接融化主脑（若要拖第 2 回合，留意千万别再站亮紫光快碎裂的平台，罩一个无敌球连平台都能保住！）！",
                         "id":  "boss_netherbrain",
                         "act":  "终战",
                         "boss":  "终极主脑 · 耐色脑（高城顶层 \u0026 脑内空间）",
                         "legendary":  "① **高城广场 \u0026 顶层脑干**：满天螺壳舰炮击轰炸+红龙吐息+ 4 只疯狂甩《支配/昏迷》的夺心魔秘术师+ 限制回合内必须引导《卡尔萨斯强迫（需 1 回合引导并维持专注！）》开门进脑内！② **耐色脑内部**：平台每回合碎裂倒计时（踩上去直接坠落深渊灭团！），且**荣誉模式下耐色脑每回合会获得「免疫上一回合受过的所有伤害类型」护甲（Aegis of the Absolute），并释放高频反击心灵风暴！**",
                         "tip":  "切勿中场和红龙夺心魔死磕！利用盟友炮灰+加速飞行直奔王冠，在王冠旁放《法术免疫球》护住引导者开门；脑内荣誉模式每回合会免疫上回合吃过的伤害，留足 3~4 种伤害类型+无敌球护平台一回合融化通关！",
                         "where":  "博德之门高城广场 → 爬脑干 → 耐色脑内心灵领域",
                         "dangerLevel":  "全周目最终考验",
                         "weakness":  "① 爬脑干**之前**有神殿全能恢复点可无限回满状态（注：荣誉模式下该恢复点只能用 1 次，且全队提前在高城演讲大厅对话瓦罗/伊索贝尔/哈尔辛拿完盟友永久光环后直接跑图+全员加速进脑干）；② 进脑内只要站进《法术免疫球》连脚下平台都不会炸毁掉落，且一回合内用 2 种以上不同伤害爆发直接秒杀！",
                         "prep":  "乘船进变形池前最后检查：**至少带够 4 张《法术免疫球》卷轴、4 张《解离术》或《高环飞弹》/多靶屠戮箭、全体《加速术/速度药水》《大步奔行》以及带《俄耳甫斯之锤》在主角包里！** 确保全队拥有至少 **3~4 种不同属性输出**（穿刺/钝击/力场/光耀/闪电/火焰），防止第 2 回合被主脑免疫卡死！"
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
                                             "CTY_Main_A",
                                             "IRN_Main_A"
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
                                             "IRN_Main_A",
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
                      ],
    "fatalChoices":  [
                         {
                             "id":  "fatal_mindflayer_beach",
                             "consequence":  "夺心魔会立刻苏醒吸干主角大脑，直接弹出 Game Over（荣誉模式直接毁档）！",
                             "act":  "Act 1",
                             "danger":  "在它用灵能诱惑你时，选择「顺从这种感觉——像亲吻一样俯身靠近……」或检定连续失败。",
                             "where":  "序章坠机海岸（X: 258, Y: 315 附近）",
                             "safeWay":  "保持冷静直接一刀砍死它，或抵抗精神侵入保持距离，千万别选俯身亲吻。",
                             "who":  "摧毁的海滩 · 垂死夺心魔"
                         },
                         {
                             "id":  "fatal_laezel_knife",
                             "consequence":  "她会真的直接一刀抹脖子并自尽，直接触发全灭 Game Over。",
                             "act":  "Act 1",
                             "danger":  "当队伍里**仅有主角和莱埃泽尔两人（无其他同伴）**且未过劝说/选择把脖子交给她了结。",
                             "where":  "首次感染发作或症状加重时的长休营地",
                             "safeWay":  "收齐队友后再长休，并选择说服她冷静或控制局面（别选彻底放弃抵抗）。",
                             "who":  "早期荒野营地 · 莱埃泽尔拔刀夜"
                         },
                         {
                             "id":  "fatal_philomeen_barrel",
                             "consequence":  "她会立刻引爆身旁 10d8+40 力场伤的超级《符文火药大桶》（半径 18 米几乎全员秒杀），大概率直接全队灭团 Game Over！",
                             "act":  "Act 1",
                             "danger":  "挑衅她或对她的威胁选择「我不在乎，有本事把我们全炸了（Go on, blow us up）」，或举着火把冲上去。",
                             "where":  "幽暗地域复仇之炉西侧高台隐秘房间",
                             "safeWay":  "高魅力嘴炮安抚她只拿小瓶火药（同时可切 1 名队友隐身站在她背后把大桶偷走），且附近绝对不要带明火。",
                             "who":  "复仇之炉 · 逃跑的深侏儒菲尔罗敏"
                         },
                         {
                             "id":  "fatal_lathander_trap",
                             "consequence":  "第 4 回合结束太阳光炮毁灭整座修道院，未撤离的角色全部瞬间蒸发并判定灭团。",
                             "act":  "Act 1.5",
                             "danger":  "未先将「曙光大师纹章」插入底座凹槽，直接把神器从底座拔下来且没在 4 回合内打碎 4 个供能水晶或逃出修道院。",
                             "where":  "伊莱克养育间审讯室后方密室",
                             "safeWay":  "先去修道院顶层集齐 4 把仪式武器解谜拿到纹章再放进去安全拔锤；万一忘了拿纹章，立刻用《迷踪步/疾走》派 1 人在 4 回合内打爆水晶或逃出传送圈。",
                             "who":  "瑰晨修道院 · 硬拔《洛山达之血》"
                         },
                         {
                             "id":  "fatal_vlaakith_wish",
                             "consequence":  "女王当场暴怒施放九环法术 **《许愿术（Wish）》**：「你想见识神力？那我祝你们去死」——**无视任何血量与豁免，全队瞬间强制死亡、直接弹出 Game Over（荣誉模式立刻废档）！**",
                             "act":  "Act 1.5",
                             "danger":  "在对话中持续顶撞并质疑她的神性（例如选「如果你真是神为什么不自己进去杀？」或嘲讽要求证明神力 / 影心在场时侦测思想挑衅失败）。",
                             "where":  "养育间审讯室（交出星界棱镜剧情）",
                             "safeWay":  "哪怕心里打算走自由路线，当面千万别再三质疑她是不是真神！嘴上顺从或选「我会进去棱镜调查」（进去棱镜里再自己决定放过守护者）就绝对安全。",
                             "who":  "养鸡女王 · 维拉基斯神投影（最高频翻车名场面）"
                         },
                         {
                             "id":  "fatal_act2_backtrack",
                             "consequence":  "至上真神失去压制，守护者撤走保护，全队直接转化成夺心魔 Game Over。",
                             "act":  "Act 2",
                             "danger":  "守护者反复警告不能放弃探索回头，如果多次无视警告强行穿回第一幕地图（或在幽影诅咒无防护硬抗）。",
                             "where":  "进入第二幕幽影诅咒之地后 → 尝试传送回第 1 幕",
                             "safeWay":  "在第 2 幕看到红色/守护者强力警告后立刻停手；进「暗影界水池」前其实可以安全回头，真正卡死点是第 2 幕某些剧情锁定后或已强行触发夺心魔压制。",
                             "who":  "第 2 幕强行折返第 1 幕区域"
                         },
                         {
                             "id":  "fatal_gale_orb",
                             "consequence":  "①② 会当场引发全图大爆炸直接 Game Over；③ 第 2 幕提前炸爆虽然播片通关，但**仅算提前结局，系统不给《以坦帕斯之名（荣誉金骰子）》通关成就！**",
                             "act":  "Act 2",
                             "danger":  "① 盖尔阵亡后一直不复活他、**连续长休 2 次**；② 拿到《耐色瑞尔法球爆发》技能后在非终局主脑柱前点击释放；③ 在第 2 幕夺心魔殖民地选择让盖尔直接引爆炸死凯瑟里克/三神。",
                             "where":  "任意营地 / 夺心魔殖民地（对米尔寇）",
                             "safeWay":  "盖尔死了请尽快拉起来（用他的遗嘱机关可白嫖真复活卷轴）；荣誉模式想走盖尔自爆跳过终战，必须忍到**第 3 幕爬上主脑脑干**时再用对话说服他独自上去炸！",
                             "who":  "盖尔体内的「耐色瑞尔毁灭法球」两大致命陷阱"
                         },
                         {
                             "id":  "fatal_mizora_wyll_origin",
                             "consequence":  "恶魔契约反噬条款立即触发，威尔灵魂当场被拖入阿弗纳斯永世折磨，直接 Game Over！",
                             "act":  "Act 2",
                             "danger":  "如果你开局选用**威尔作为主角（Origin）**，走到营养舱控制面板前直接选「消灭/处决米佐拉」。",
                             "where":  "第 2 幕月出之塔地下夺心魔殖民地",
                             "safeWay":  "非威尔主角杀米佐拉只会让威尔永久离队解体；如果玩威尔起源想活命且拿《地狱刺剑》，只能选择「释放她」并顺便敲诈回报。",
                             "who":  "夺心魔殖民地 · 营养舱里的米佐拉（仅威尔起源主角）"
                         },
                         {
                             "id":  "fatal_intermezzo_emperor",
                             "consequence":  "主脑的精神护盾瞬间崩盘，全队一秒原地集体转化成夺心魔，直接弹出 Game Over！",
                             "act":  "Act 2",
                             "danger":  "① 吉斯武僧夜袭时**未在 3 回合内冲进星界传送门**；② 进棱镜见到真身后，**在对话结束前直接动手砍死/敌对攻击君主**；③ 棱镜保卫战放任君主被吉斯武僧打死。",
                             "where":  "打完凯瑟里克前往博德之门的夜晚高崖营地",
                             "safeWay":  "用《迷踪步/疾走》3 回合内全员或主角冲进星界门；进棱镜后听完君主坦白并帮他清掉吉斯武僧（如果想救俄耳甫斯，必须等到第 3 幕去希望之邸偷完《俄耳甫斯之锤》进变形池再翻脸！）。",
                             "who":  "第 2→3 幕过渡营地 · 3 回合星界门 \u0026 提前攻击君主"
                         },
                         {
                             "id":  "fatal_haarlep_soul",
                             "consequence":  "哈勒普会彻底吞干你的灵魂与意识，屏幕直接黑屏结算并弹出永久 **Game Over**（连复活卷轴都救不回）。",
                             "act":  "Act 3",
                             "danger":  "答应哈勒普的陪睡条件后，在他说出高风险选项时同时交出**「身体 + 心灵/灵魂（Mind \u0026 Soul）」**。",
                             "where":  "下城区希望之邸闺房床上",
                             "safeWay":  "如果只是为了白嫖体验或套密码情报，最多只允许「交出身体外观（Body）」但绝对保留灵魂！最干脆还是直接嘴炮开打灭掉它捡走《黯狱手套》（记得打之前/打完按旁边温泉回满状态）。",
                             "who":  "希望之邸 · 魅魔哈勒普（Haarlep）的致命“游戏”"
                         },
                         {
                             "id":  "fatal_netherbrain_checkmate",
                             "consequence":  "无人能砸开水晶也无人能驾驭耐色石，彻底死局——主脑当场控制全队变夺心魔并弹出 Game Over！",
                             "act":  "Act 3",
                             "danger":  "① 包里**没带着《俄耳甫斯之锤》**（或遗忘在营地旅人箱）且之前没跟拉斐尔签/撕毁契约，却选择激怒逼走君主；② 途中把任何一块耐色石扔丢/销毁；③ 在耐色脑内心空间超过倒计时回合未击杀主脑或全员掉进平台碎裂深渊。",
                             "where":  "乘船进变形池后 → 最后一次进星界棱镜抉择 \u0026 脑内平台",
                             "safeWay":  "登船进变形池之前，最后一次检查主角包里**务必带着《俄耳甫斯之锤》**和三块耐色石！进脑内平台站位优先罩好《法术免疫球》且一回合集火多属性收尾。",
                             "who":  "终局星界棱镜 · 没带《俄耳甫斯之锤》逼走君主 / 丢耐色石"
                         }
                     ],
    "specialItems":  [
                         {
                             "id":  "resonance_stone",
                             "act":  "Act 2",
                             "category":  "核心光环",
                             "name":  "共鸣石",
                             "where":  "第2幕 · 夺心魔殖民地「死灵实验室」（西南角大脑谜题台旁桌面，约 X:692, Y:-114）",
                             "effect":  "带在身上即对周围 9 米活物（不死族与构装体除外）施加「沉醉于喜悦」光环：物理属性检定优势、精神豁免劣势，且心灵伤害翻倍（易伤）。",
                             "tip":  "幽影之刃、吉斯洋基银剑与心灵控场流派的核心增伤外挂；光环对敌我双方同时生效，打高精神控场怪或长休前不想吃反伤可放回营地旅人箱。离开殖民地后永久绝版。",
                             "detectStats":  [
                                                 "OBJ_ResonanceStone",
                                                 "OBJ_ResonanceStoneLegless"
                                             ],
                             "detectTpl":  [
                                               "a7249edb-3444-4194-8f50-7189be6b46fc",
                                               "a7edf7ca-1999-4d2c-b1bf-035d6e2b9e6e"
                                           ],
                             "aliases":  [
                                             "共鸣石",
                                             "心灵易伤",
                                             "Resonance Stone"
                                         ]
                         },
                         {
                             "id":  "bitter_divorce",
                             "act":  "Act 1",
                             "category":  "无限召唤",
                             "name":  "离愁魔杖 / 续缘魔杖",
                             "where":  "第1幕 · 阳谷湿地鬼婆茶室地下室（工坊桌台）",
                             "effect":  "对着康纳棺材使用后会变为《续缘魔杖》；若不交还梅丽娜（自己保留），可无限次免费召唤僵尸「康纳」作战、踩陷阱与卡位。",
                             "tip":  "打完埃赛尔婶婶前记得顺手收走魔杖；古贤之誓圣武士使用可能破誓，建议让非圣武士队友携带。",
                             "detectStats":  [
                                                 "UNI_HAG_Wand_SummonHusband"
                                             ],
                             "detectTpl":  [
                                               "78e4a3ef-eb0f-4beb-b95f-895ab4d38362",
                                               "b1b872db-43f0-45f7-b34f-d814ef9cb64c"
                                           ],
                             "aliases":  [
                                             "离愁魔杖",
                                             "续缘魔杖",
                                             "康纳",
                                             "Bitter Divorce",
                                             "Second Marriage"
                                         ]
                         },
                         {
                             "id":  "summon_us",
                             "act":  "Act 2",
                             "category":  "永久召唤",
                             "name":  "召唤我们（噬脑怪）",
                             "where":  "序章螺壳舰先救出「我们」 → 第2幕夺心魔殖民地停尸间笼子放生",
                             "effect":  "放在背包内即可每次短休召唤「我们」出战（高机动、心灵远程输出的小噬脑怪独立单位，不占 4 人正式名额）。",
                             "tip":  "它是实体背包道具而非固定法术！切勿误卖、丢弃或放进卖掉的容器里，否则整局失去召唤能力。",
                             "detectStats":  [],
                             "detectTpl":  [
                                               "dbc5b484-26d6-41f3-bd50-dc74b8f9cc9b"
                                           ],
                             "aliases":  [
                                             "召唤我们",
                                             "噬脑怪",
                                             "Summon Us"
                                         ]
                         },
                         {
                             "id":  "lump_war_horn",
                             "act":  "Act 1",
                             "category":  "战术召唤",
                             "name":  "朗普的战争号角",
                             "where":  "第1幕 · 染疫村落破屋（说服「博学的朗普」）",
                             "effect":  "战斗中吹响可召唤 3 名食人魔强力助战（最多 3 次；战死后可顺便拾取 17 智力《智慧歪曲头冠》）。",
                             "tip":  "仅在第 1 幕（含幽暗地域与山隘等 Act 1 区域）有效，进入第 2 幕幽影诅咒之地后失效；若周围无敌对目标时吹响会直接翻脸敌对，战后若存活需过说服检定或付金币续约。",
                             "detectStats":  [
                                                 "FOR_SchoolOgres_Horn"
                                             ],
                             "detectTpl":  [
                                               "fffed42d-f849-47ad-9931-3f7fe72e364c",
                                               "1f4f4587-ed01-4a11-ad5c-f9e98e0e7492",
                                               "9d83c0b2-a14d-4f46-af49-67938cff4c8b"
                                           ],
                             "aliases":  [
                                             "朗普的战争号角",
                                             "战争号角",
                                             "食人魔号角",
                                             "Lump\u0027s War Horn"
                                         ]
                         },
                         {
                             "id":  "iron_flask",
                             "act":  "Act 1",
                             "category":  "战术核弹",
                             "name":  "铁烧瓶（装有眼魔）",
                             "where":  "第1幕 · 晋升之路散塔林会受困货箱（撬锁取出，勿交还箱子）",
                             "effect":  "投掷摔碎后会放出一只满血敌对眼魔（旁观者）无差别攻击周围目标，在劣势混战中强力搅局。",
                             "tip":  "完整交出货箱才能解锁散塔林隐藏商人（建议先买完《泰坦弦弓》再考虑杀掉或偷回烧瓶）；勿在友军 NPC 旁乱扔，眼魔六亲不认。",
                             "detectStats":  [
                                                 "GLO_CursedIronFlask"
                                             ],
                             "detectTpl":  [
                                               "d993f25c-4eea-4b9f-b2b9-b14282b8cf3d",
                                               "421ec29a-e8c4-4d51-b9b1-8f311b05115b"
                                           ],
                             "aliases":  [
                                             "铁烧瓶",
                                             "眼魔",
                                             "Iron Flask"
                                         ]
                         },
                         {
                             "id":  "runepowder_pack",
                             "act":  "Act 1",
                             "category":  "炸桶逃课",
                             "name":  "符文火药桶 / 火药瓶 / 炸弹",
                             "where":  "第1幕 · 复仇之炉菲尔罗敏藏身处（隐形偷大桶 + 对话拿小瓶）；第3幕铁手侏儒再拿炸弹",
                             "effect":  "全游戏爆炸半径最大、力场伤害极高的终极炸桶（可留到第 3 幕拉斐尔、安苏或主脑决战爆破逃课）。",
                             "tip":  "潜行隐身趁对话前先把菲尔罗敏身旁的符文火药桶偷走送回营地，对话仍可白拿小瓶；引爆半径 18 米极大，起爆前务必开无敌球或撤出范围。",
                             "detectStats":  [
                                                 "UND_OBJ_Runepowder_Barrel",
                                                 "UND_OBJ_Runepowder_Vial",
                                                 "OBJ_Runepowder_Timebomb"
                                             ],
                             "detectTpl":  [
                                               "79dfb371-cd87-48f3-b542-26db2d39cfe2",
                                               "9220d896-4ff3-430f-9523-00d2a4dfbc17",
                                               "9a711e91-04d0-4300-8ca8-b4cc07529a56"
                                           ],
                             "aliases":  [
                                             "符文火药桶",
                                             "符文火药瓶",
                                             "符文火药炸弹",
                                             "Runepowder"
                                         ]
                         },
                         {
                             "id":  "idol_of_silvanus",
                             "act":  "Act 1",
                             "category":  "常驻光环",
                             "name":  "西凡那斯神像",
                             "where":  "第1幕 · 翠绿林地内圈仪式祭坛（必须先揭穿卡哈停仪式后再偷）",
                             "effect":  "带在身上赋予周围队友「西凡那斯之赐」光环（提供自然与驯兽熟练项，随等级获得对应熟练加值）；交给摩尔可换前期神戒《守护戒指》后再偷回神像。",
                             "tip":  "德鲁伊仪式未停止前强偷神像会引发屠杀；推进林地主线（如完成拯救难民/仪式结算）后神像会永久失去灵光，日常长休前放进旅人箱或放地面再拾回可减少长休吞 Buff 的异常。",
                             "detectStats":  [
                                                 "OBJ_Idol_Wood"
                                             ],
                             "detectTpl":  [
                                               "27bbb253-93d0-400e-b6b5-c52f1c9d9692",
                                               "66f5c5a1-7100-417a-afdb-22ea73ad5ada",
                                               "bd8795e9-7daa-4d92-bac4-93f5dd8f66b2"
                                           ],
                             "aliases":  [
                                             "西凡那斯神像",
                                             "Idol of Silvanus"
                                         ]
                         },
                         {
                             "id":  "sussur_blossom",
                             "act":  "Act 1",
                             "category":  "禁魔控制",
                             "name":  "轻语树花",
                             "where":  "第1幕 · 幽暗地域轻语树干周边（约 4 朵）",
                             "effect":  "随身携带散发 3 米强力禁魔领域（沉默且无法施法），也可直接用来关闭奥法高塔炮塔与启动地下室动力核心。",
                             "tip":  "带出到地表阳光下会枯萎变成无用花瓣；主要在幽暗地域白嫖奥法高塔或封锁法师敌人（早期的木箱套袋防枯萎机制在后续补丁大多已失效）。",
                             "detectStats":  [
                                                 "UND_SussurTree_Flower"
                                             ],
                             "detectTpl":  [
                                               "44aaa3df-e08c-4554-8d4d-fb11e97622b4",
                                               "8706eab3-e05b-478d-833e-308379972dad",
                                               "bf2e05d1-5a39-4d92-afbe-afe63022a6c2"
                                           ],
                             "aliases":  [
                                             "轻语树花",
                                             "轻语花",
                                             "Sussur Blossom"
                                         ]
                         },
                         {
                             "id":  "scratch_ball",
                             "act":  "Act 1",
                             "category":  "常驻召唤",
                             "name":  "挠挠的球",
                             "where":  "第1幕 · 染疫村落外小路劝回小狗「挠挠」入营地后互动拾取",
                             "effect":  "把球带在角色背包里即可在营地外随时召唤小狗「挠挠」：不仅能自动嗅探隐藏埋藏宝箱，战斗中还自带「帮助」动作舔醒倒地/麻痹队友。",
                             "tip":  "不要把球扔进旅人箱或误卖！让远程/辅助位带在包里相当于多一个免费移动拉人救场单位。",
                             "detectStats":  [],
                             "detectTpl":  [
                                               "10df0443-eef7-4765-be17-ce2dbb8b3eb5"
                                           ],
                             "aliases":  [
                                             "挠挠的球",
                                             "Scratch\u0027s Ball"
                                         ]
                         },
                         {
                             "id":  "spider_egg_sac",
                             "act":  "Act 1",
                             "category":  "前期召唤",
                             "name":  "蜘蛛卵囊",
                             "where":  "第1幕 · 翠绿林地外围悬崖高台「岩石裂缝」（约 X:147, Y:363，需攀爬岩壁后检定取出）",
                             "effect":  "投掷摔碎可在战场上立刻召唤 5 只小蜘蛛助战，极早期白嫖 5 个低血量肉盾与施毒单位。",
                             "tip":  "林地外围悬崖高台非常容易错过的小岩石裂缝；适合前期打地精营地或染疫村落稳住开局行动数。",
                             "detectStats":  [
                                                 "OBJ_THR_SpiderEggSack",
                                                 "OBJ_THR_GiantSpiderEggSack"
                                             ],
                             "detectTpl":  [
                                               "93f8c64b-2d55-4784-aca5-077f75a7ee4d",
                                               "b266897b-065d-4a23-bfab-c6f82f6512a7"
                                           ],
                             "aliases":  [
                                             "蜘蛛卵囊",
                                             "Spider Egg Sac"
                                         ]
                         },
                         {
                             "id":  "noblestalk",
                             "act":  "Act 1",
                             "category":  "剧情记忆 / 全效",
                             "name":  "箴言菇",
                             "where":  "第1幕 · 幽暗地域北部毒爆蘑菇群深处（营救巴伦旁，严禁带火靠近）",
                             "effect":  "食用可全满回血并清除全部异常状态；喂给影心或邪念解锁失落记忆剧情；交给德里丝则在第 3 幕下城区「骨斗篷药店」每次长休可高价补货。",
                             "tip":  "全图仅此 1 朵且带火靠近会引爆周围全部蘑菇炸毁箴言菇！务必用法师之手远远丢出或先把火把收起。",
                             "detectStats":  [
                                                 "UND_Noblestalk"
                                             ],
                             "detectTpl":  [
                                               "1363e08c-f6d7-4f20-97eb-85f7d12c6003",
                                               "48c679c1-b713-4d2f-9bba-1c43ed654404"
                                           ],
                             "aliases":  [
                                             "箴言菇",
                                             "Noblestalk"
                                         ]
                         },
                         {
                             "id":  "feywild_bell",
                             "act":  "Act 2",
                             "category":  "免疫诅咒",
                             "name":  "金银丝妖精荒野铃铛（皮克精祝福）",
                             "where":  "第2幕 · 夺取月亮提灯后检视并释放小妖精多莉（Dolly Thrice）",
                             "effect":  "释放皮克精获得永久免疫第 2 幕全部深重幽影诅咒的被动，彻底解放主手/副手武器槽；若跨区域 Buff 意外消失摇铃铛即可重新领取。",
                             "tip":  "切勿一路举着月亮提灯战斗浪费一把武器或盾牌槽；选择释放多莉拿铃铛收益远高于把她锁在灯里（盖尔在巴萨扎尔密室另行合成的《暗影提灯》不影响）。",
                             "detectStats":  [],
                             "detectTpl":  [
                                               "10d32d82-4b92-407e-86c9-4e4ba0ed4ff2"
                                           ],
                             "aliases":  [
                                             "金银丝妖精荒野铃铛",
                                             "妖精铃铛",
                                             "皮克精",
                                             "Filigreed Feywild Bell"
                                         ]
                         },
                         {
                             "id":  "summon_golem_bell",
                             "act":  "Act 2",
                             "category":  "试炼场助战",
                             "name":  "召唤魔像铃铛",
                             "where":  "第2幕 · 莎尔试炼场左侧巴萨扎尔藏身密室（说服借用或击杀拾取）",
                             "effect":  "可在莎尔试炼场内召唤巴萨扎尔的巨型血肉魔像「肉肉」助战，既能用来刷尤格，也可先借怪削它血线再趁残血清理巴萨扎尔。",
                             "tip":  "仅限莎尔试炼场区域内吹响有效；是荣誉模式借刀杀人低战损打通试炼场的经典逃课玩具。",
                             "detectStats":  [
                                                 "SHA_SummonGolemBell"
                                             ],
                             "detectTpl":  [
                                               "274b6c3c-cf13-46b9-ba51-7b9e01f05676"
                                           ],
                             "aliases":  [
                                             "召唤魔像铃铛",
                                             "肉肉",
                                             "Summon Golem Bell"
                                         ]
                         },
                         {
                             "id":  "astral_tadpole",
                             "act":  "Act 3",
                             "category":  "核心强化",
                             "name":  "星蚀蝌蚪",
                             "where":  "第2幕末尾前往博德之门高崖营地过渡夜（君主递交）",
                             "effect":  "可开启外圈全部高阶灵吸怪威能（常驻《飞行术》、心灵震爆、黑洞、灵能反制等）；选择「打开心扉与它共鸣」时不会被消耗，可全队共享！",
                             "tip":  "对话千万别选直接「吞吃」掉，选「与意识共鸣」才能留住实体并在背包里传给所有愿意接受的队友，第 3 幕全队常驻飞行跑图极其舒服。",
                             "detectStats":  [],
                             "detectTpl":  [
                                               "4a82e6f2-839f-434e-addf-b07dd1578194"
                                           ],
                             "aliases":  [
                                             "星蚀蝌蚪",
                                             "Astral-Touched Tadpole"
                                         ]
                         }
                     ],
    "version":  "Patch 8 (v2.6.0)"
};
