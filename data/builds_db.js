window.__BG3_BUILDS_DB__ = {
    "version":  "2.2",
    "permaMeta":  [
                      {
                          "id":  "hag_hair",
                          "act":  "第一幕",
                          "name":  "鬼婆头皮 (+1任意属性)",
                          "desc":  "沼泽茶室将埃赛尔婶婶打至低血量留手谈判获得（荣誉模式注意别在对话中放法术触发传奇动作）。只有分配到头皮的角色才用 17 奇数起手，其余队友务必 16 偶数起手！"
                      },
                      {
                          "id":  "boooal_benediction",
                          "act":  "第一幕",
                          "name":  "布阿尔的祝福 (对流血目标优势)",
                          "desc":  "溃烂海湾对话期间切隐身盗贼偷走普尔德里普的《布阿尔的镰刀》再过 DC20 游说，在场 4 名出战队友全吃永久对流血优势；拿完后若打经验可开非致命击晕但务必留至少 1 只鱼人活口。"
                      },
                      {
                          "id":  "astarion_str",
                          "act":  "第二幕",
                          "name":  "永恒活力药水 (+2永久力量)",
                          "desc":  "月出之塔一楼让阿斯代伦咬卓尔炼金师阿拉吉获得。仅原生力量近战/投掷且不喝巨人药的角色值得拿；喝巨人药的武僧/泰坦弓无需抢此药！"
                      },
                      {
                          "id":  "mirror_of_loss",
                          "act":  "第三幕",
                          "name":  "失落之镜 (+2主属性 / 魅力额外+1贵族)",
                          "desc":  "哀伤之邸：1人过宗教20/奥秘25解锁(或读夜兰花洞笔记) → 想额外拿+1贵族魅力需先献记忆出「饥渴满足」(务必留1段记忆给下一步) → 点祈祷过DC25宗教再献祭(死灵书禁忌知识必中)6选1拿+2。白毛影心无法领奖，法官影心免检定直拿+2。"
                      },
                      {
                          "id":  "necromancy_thay",
                          "act":  "第一幕→第三幕",
                          "name":  "塞尔死灵法术书 (+4食尸鬼/感知豁免优势)",
                          "desc":  "染疫村落拿书+蜘蛛洞紫水晶解锁，第三幕巫术杂货铺读塞尔词典得「亡灵之舞」召 4 食尸鬼（全队仅 1 人可得）。"
                      }
                  ],
    "teamPresets":  [
                        {
                            "id":  "honour_t0_answer",
                            "name":  "🌟 Patch 8 T0 版本答案队",
                            "desc":  "四大T0同台零撞车：剑咏法拉丁(暗影刃4d8+共鸣石) + 10/1/1诗弓(敏锐控场) + 水电工(造水闪电链) + 散打盗僧(短休点杀)",
                            "members":  [
                                            "bladesinger_wiz",
                                            "swords_bard_archer",
                                            "storm_sorc_cleric",
                                            "tb_oh_monk"
                                        ]
                        },
                        {
                            "id":  "honour_pierce",
                            "name":  "🏹 荣誉穿刺/共鸣双易伤速通队",
                            "desc":  "10/1/1诗弓定身控场 + 11/1巴尔甲弓战(多靶/屠戮箭8-10射) + 11奥法1咒剑轰雷暗影战 + 星辰光辉法球牧护航",
                            "members":  [
                                            "swords_bard_archer",
                                            "archer_fighter",
                                            "ek_hex_melee",
                                            "radorb_cleric"
                                        ]
                        },
                        {
                            "id":  "control_caster",
                            "name":  "🔥 法系控场核爆铁桶队",
                            "desc":  "诗弓+火龙术锁双敏锐100%硬控，配水电工潮湿清屏与碰瓷白龙防护法零伤反杀Boss",
                            "members":  [
                                            "swords_bard_archer",
                                            "fire_sorlock",
                                            "storm_sorc_cleric",
                                            "abjuration_tank"
                                        ]
                        },
                        {
                            "id":  "lazy_wheelchair",
                            "name":  "🛡️ 低长休懒人轮椅队",
                            "desc":  "不刷药不搬箭极简爽玩：散打僧(配山丘力棒) + 魔能爆机枪(零耗蓝) + 星辰光辉牧(巨龙灵体) + 12纯奥术射手",
                            "members":  [
                                            "tb_oh_monk",
                                            "eb_sorlock",
                                            "radorb_cleric",
                                            "arcane_archer"
                                        ]
                        },
                        {
                            "id":  "patch8_allstar",
                            "name":  "✨ Patch 8 新子职全明星",
                            "desc":  "一站式体验 8 号补丁强力新子职：剑咏法拉丁 + 11奥法1咒剑轰雷战 + 星辰德光明牧 + 巨人投掷蛮",
                            "members":  [
                                            "bladesinger_wiz",
                                            "ek_hex_melee",
                                            "radorb_cleric",
                                            "giant_throw_barb"
                                        ]
                        }
                    ],
    "builds":  [
                   {
                       "id":  "bladesinger_wiz",
                       "tier":  "T0",
                       "category":  "前排爆发",
                       "name":  "剑咏法拉丁 / 诗帕 (暗影刃轰雷流)",
                       "classHints":  [
                                          "法师",
                                          "圣武士",
                                          "术士",
                                          "吟游诗人"
                                      ],
                       "subHints":  [
                                        "剑咏学派",
                                        "剑舞学院",
                                        "复仇之誓",
                                        "破誓者"
                                    ],
                       "role":  "Patch 8 近战版本答案：5环《暗影刃(4d8)》+《轰雷剑》+《共鸣石(心灵易伤)》+ 至圣斩单刀300+；也可 10剑舞/2帕走巴尔甲穿刺控制流",
                       "progression":  "【推荐 6剑咏法/4术/2帕】1-6级剑咏法师（6级二打+3环法术位）→ 7-8级圣武士（解锁至圣斩）→ 9-12级术士（成双/瞬发超魔+完整6环法术位可5环招4d8暗影刃）；前5级偏弱建议用咒剑/战师过渡，6-8级洗点！",
                       "abilityStats":  "主敏捷路线：力8 敏17 体14 智16 感8 魅10（无头皮改16敏+10感）；若走10剑舞/2帕则改17敏+16魅",
                       "feats":  "凶蛮打手 / 敏捷+2（或警觉）",
                       "elixir":  "嗜血灵药 / 警觉灵药",
                       "coreSlots":  [
                                         "head",
                                         "ring1",
                                         "mainhand",
                                         "chest"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  3,
                                              "stat":  "敏捷+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "敏捷+2 (达20/22)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T0",
                                         "act1Tier":  "T2（前5级法术位缺，建议1-5级先玩纯咒剑/狂战，6级后洗点成型）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "中等（需长休招暗影刃+背包带共鸣石）",
                                         "tacticianNote":  "6剑咏/4术/2帕依靠法师5环位免专注招 4d8 暗影刃；若走 10剑舞/2帕 则无法直接学暗影刃，改拿尼鲁纳/莎尔矛穿巴尔甲配神秘无赖顺发定身"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "敏捷",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏17 体14 智16 感8 魅10",
                                                          "capTarget":  "敏20（17起手 + 1鬼婆头皮 + 2失落之镜；2个专长全给【凶蛮打手】+【警觉】！）",
                                                          "feats":  "4级凶蛮打手（重骰暗影刃+至圣斩全部骰子！）→ 12级警觉（或敏+2冲22敏）",
                                                          "route":  "有鬼婆头皮时 17 敏起手，2个专长位完全不点属性全吃【凶蛮打手+警觉】，第3幕镜子+2直接 20 敏毕业，爆发与先攻兼顾！"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体14 智16 感10 魅8",
                                                             "capTarget":  "敏18（16起手 + 2专长），完整偶数不浪费点",
                                                             "feats":  "4级凶蛮打手 → 12级敏捷+2",
                                                             "route":  "无任何永久增益时切忌点 17 敏！改 16 敏起手把多出的点给 10 感知防控制，12级专长补到 18 敏。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏16 体14 智16 感10 魅8",
                                                           "capTarget":  "敏20（16起手 + 2专长 + 2镜子；也可16+2镜=18腾专长拿警觉）",
                                                           "feats":  "4级凶蛮打手 → 12级警觉（靠镜子凑18敏）或 敏捷+2 冲20敏",
                                                           "route":  "没拿第1幕鬼婆头皮但第3幕拿失落之镜：16敏起手，第3幕镜子+2即成偶数毕业，零属性浪费。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "UNI_Bow_SpellslotRecharge",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_Duergar_ShortswordOfFirstBlood",
                                                                     "MAG_Bonded_Baneful_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "MAG_ElementalGish_ElementalInfusion_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_Duergar_ShortswordOfFirstBlood",
                                                                    "MAG_TheHunters_Dagger",
                                                                    "FOR_IncompleteMasterwork_SussurDagger"
                                                                ],
                                                    "chest":  [
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_ChargedLightning_BonusAC_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_ElementalGish_ElementalInfusion_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingArcana"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_Mobility_MomentumOnDash_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_PHB_OfLifestealing_Shortsword",
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_Shadow_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Shadow_ShadowBlade_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Gish_ArcaneSynergy_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_Shadow_Shortsword",
                                                                    "MAG_Slicing_Shortsword",
                                                                    "MAG_Duergar_Sword_KingsKnife"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Harpers_ArmorOfShadows",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_OfArcanicAssault_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Gish_ArcaneAcuity_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheCrimson_Shortsword",
                                                                     "MAG_WYR_Orin_Bhaalist_Dagger",
                                                                     "MAG_PHB_OfSpeed_Scimitar"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ArcaneTrickster_Ring",
                                                                  "MAG_Shadow_ShadowBlade_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_OfSpeed_Scimitar",
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_Duergar_Sword_KingsKnife"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGame_StuddedLeather_Armor",
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGameCaster_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Shadow_ShadowBlade_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_Gish_ArcaneAcuity_Gloves",
                                                                   "MAG_Critical_Force_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_ElementalGish_CantripBooster_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_EndGameCaster_Hood"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "swords_bard_archer",
                       "tier":  "T0",
                       "category":  "物理远程",
                       "name":  "10/1/1 剑舞控场射手",
                       "classHints":  [
                                          "吟游诗人",
                                          "战士",
                                          "法师"
                                      ],
                       "subHints":  [
                                        "剑舞学院"
                                    ],
                       "role":  "综合功能最强主控：挥砍华舞一次四箭叠满10层奥法敏锐(+10DC) → 神秘无赖附赠顺发100%《怪物定身术》《命令术》+ 巴尔甲穿刺输出",
                       "progression":  "1-6级剑舞诗人（6级额外攻击）→ 7级战士（箭术+2命中/中重甲盾牌/体质豁免）→ 8级法师（抄加速/护盾/召唤水元素卷轴）→ 9-12级补到10级剑舞诗人（魔法秘密必拿《命令术》《法术反制》）",
                       "abilityStats":  "力8（用泰坦弓需喝力量药/副手带山丘棒）敏17 体14 智8 感10 魅16（无头皮改16敏16体）",
                       "feats":  "神射手 / 敏捷+2",
                       "elixir":  "巨人力量灵药（配泰坦弦弓）/ 嗜血灵药",
                       "coreSlots":  [
                                         "head",
                                         "ring1",
                                         "ranged",
                                         "chest"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  3,
                                              "stat":  "敏捷+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "敏捷+2 (达20/22)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T0",
                                         "act1Tier":  "T1~T2（6级拿额外攻击前略缺爆发，3-5级双持手弩过渡强）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "中等（吃短休回吟游激励，泰坦弓可选山丘棒省喝药）",
                                         "tacticianNote":  "也可选 10剑舞/2战 放弃法师卷轴位，换取动作如潮首回合8箭极速叠敏锐+秒杀"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "敏捷",
                                        "dumpStrElixir":  true,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏17 体14 智8 感10 魅16",
                                                          "capTarget":  "敏22（17 + 1鬼婆头皮 + 2专长 + 2失落之镜）",
                                                          "feats":  "4级神射手 → 10级诗人专长敏捷+2",
                                                          "route":  "鬼婆头皮首选给诗弓！17+1=18敏配合神射手第1幕即起飞，10级专长到20敏，第3幕镜子到22敏。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体16 智8 感10 魅16",
                                                             "capTarget":  "敏18（16起手 + 2专长）",
                                                             "feats":  "4级神射手 → 10级敏捷+2",
                                                             "route":  "若头皮已分给队友或未拿：改 16 敏起手并把省下的购点加给 16 体提高专注稳定性（若带风险戒指建议营地牧师补《英雄盛宴》兜豁免）。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏16 体16 智8 感10 魅16",
                                                           "capTarget":  "敏20（16起手 + 2专长 + 2失落之镜）",
                                                           "feats":  "4级神射手 → 10级敏捷+2",
                                                           "route":  "无头皮但第3幕拿镜子：16敏起手，10级专长到18，第3幕镜子拉满 20 敏，且天生比头皮模板多 2 点体质护专注。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_Duergar_ShortswordOfFirstBlood"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_ArcaneSynergy_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Bard_TempHP_Armor",
                                                                  "GOB_DrowCommander_Leather_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "PLA_SmugglerRing"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_Wondrous_Gloves",
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_Bard_HealingBardicInspiration_Hat",
                                                                 "FOR_OgresForHire_HeadbandOfIntellect"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_MagicMissile_HandCrossbow",
                                                                   "MAG_Orthon_Hellfire_HandCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_SwordInStone"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Psychic_MentalOverload_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Druid_Late_Hide_Armor_2"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_Wondrous_Gloves",
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Bard_RefreshBardicInspirationSlot_Shoes",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_ofMarksmanship_Hat"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_TheVictory_Longbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "UNI_Cazador_RitualDagger",
                                                                     "MAG_Duergar_Sword_KingsKnife"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ArcaneTrickster_Ring",
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_TheBulwark_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGame_StuddedLeather_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_BG_Wondrous_Gloves",
                                                                   "MAG_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Infernal_Metal_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_GleamingSorcery_Hat"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "archer_fighter",
                       "tier":  "T0",
                       "category":  "物理远程",
                       "name":  "11/1 巴尔甲特种箭弓战 (战师/冠军)",
                       "classHints":  [
                                          "战士",
                                          "牧师"
                                      ],
                       "subHints":  [
                                        "战斗大师",
                                        "冠军勇士",
                                        "战争领域"
                                    ],
                       "role":  "理论物理极限天花板：巴尔甲(穿刺易伤) + 11级三打 + 动作如潮 + 战争牧附赠补射，靠多靶箭/屠戮箭一回合倾泻8~10发双倍伤箭矢秒Boss",
                       "progression":  "1-11级战士（战斗大师/冠军/奥法均可，4/6/8三专长，11级三打质变）→ 12级兼职1级战争牧师（解锁战争神恩附赠动作再射1箭，长休3充能）",
                       "abilityStats":  "力8（喝巨人药用泰坦弦弓，或走恶毒短弓）敏17 体16 智8 感12 魅8",
                       "feats":  "神射手 / 敏捷+2 / 警觉",
                       "elixir":  "云巨人力量灵药（配泰坦弦）/ 恶毒灵药 / 嗜血灵药",
                       "coreSlots":  [
                                         "ranged",
                                         "chest",
                                         "gloves",
                                         "ring1"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  2,
                                              "stat":  "敏捷+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "敏捷+2 (达20/22)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T0",
                                         "act1Tier":  "T1（5级二打前用泰坦弓+力量药稳健；5级起战师精准攻击伤害极高）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "较肝（极强但高度依赖商店刷多靶箭/屠戮箭+巨人药）",
                                         "tacticianNote":  "特殊箭矢（多靶箭/各类屠戮箭）在配合造水冰电箭或巴尔甲穿刺易伤时，享受全部附伤与易伤翻倍"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "敏捷",
                                        "dumpStrElixir":  true,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏17 体16 智8 感12 魅8",
                                                          "capTarget":  "敏22（17 + 1头皮 + 2专长 + 2镜子），第3专长全拿【警觉】抢先手",
                                                          "feats":  "4级神射手 → 6级敏捷+2 → 8级警觉",
                                                          "route":  "战士自带 3 个专长极度宽裕！有头皮+镜子轻松 22 敏+神射手+警觉全满。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体16 智8 感14 魅8",
                                                             "capTarget":  "敏20（16 + 2 + 2，因战士8级可多补1次属性）",
                                                             "feats":  "4级神射手 → 6级敏捷+2 → 8级敏捷+2",
                                                             "route":  "不拿头皮和镜子也能靠战士多出的 1 个专长轻松点到 20 敏，零损失，省下头皮给队友！"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏16 体16 智8 感14 魅8",
                                                           "capTarget":  "敏20（16 + 2专长 + 2镜子），8级直接腾出专长拿【警觉】",
                                                           "feats":  "4级神射手 → 6级敏捷+2 → 8级警觉",
                                                           "route":  "无头皮只拿镜子最香路线：16敏起手省点给14感知防被控，6级18敏，8级警觉，第3幕镜子直接20敏毕业。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "head":  [
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "GOB_DrowCommander_Leather_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "PLA_SmugglerRing"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_SwordInStone"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_Harold_HeavyCrossbow",
                                                                   "MAG_BG_OfTheBanshee_Bow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_ofMarksmanship_Hat",
                                                                 "MAG_Shadow_CriticalBoostWhileObscured_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_Fighter_ActionSurge_AttackBonus_Gloves",
                                                                   "MAG_OfTheBalancedHands_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_Critical_HidingCritical_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_EndGame_StuddedLeather_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Critical_Force_Gloves",
                                                                   "MAG_Stalker_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "UNI_Cazador_RitualDagger",
                                                                     "MAG_TheCrimson_Shortsword",
                                                                     "MAG_Duergar_Sword_KingsKnife"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_WYR_Orin_Bhaalist_Dagger",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_Vicious_Shortbow",
                                                                   "MAG_DeadShot_Longbow"
                                                               ]
                                                }
                                  }
                   },
                   {
                       "id":  "ek_hex_melee",
                       "tier":  "T0",
                       "category":  "前排爆发",
                       "name":  "11奥法骑/1咒剑 (轰雷暗影刃战)",
                       "classHints":  [
                                          "战士",
                                          "邪术师"
                                      ],
                       "subHints":  [
                                        "奥法骑士",
                                        "咒剑"
                                    ],
                       "role":  "Patch 8 新晋 T0 近战：轰雷剑触发7级战争魔法附赠攻击，11级三打实现平地4打(动潮7-8打)！1级咒剑转纯魅力绑定暗影刃/尼鲁纳+威能长袍伤害爆表",
                       "progression":  "1-7级奥法骑士（7级解锁《战争魔法》+2环《暗影刃》+《轰雷剑》）→ 8级挂1级咒剑邪术师（绑定主手变纯魅力攻击+自带护盾术）→ 9-12级补满11奥法骑士三打",
                       "abilityStats":  "挂1咒剑走纯魅力：力8 敏14 体16 智8 感10 魅17（无头皮改16魅+12感）",
                       "feats":  "凶蛮打手 / 魅力+2 / 警觉（拿双手穿刺矛可选巨武器大师）",
                       "elixir":  "嗜血灵药 / 恶毒灵药 / 警觉灵药",
                       "coreSlots":  [
                                         "chest",
                                         "head",
                                         "ring1",
                                         "gloves"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  3,
                                              "stat":  "魅力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "魅力+3 (+2奉献+1贵族，达23)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T0",
                                         "act1Tier":  "T1（3级奥法即能用轰雷剑+重甲盾牌，5级二打+7级战争魔法起飞）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "较高（几乎全靠平砍+戏法轰雷，只靠短休回动作如潮）",
                                         "tacticianNote":  "配合第2幕《共鸣石》(心灵易伤) + 2环暗影刃(2d8) + 威能长袍(+魅力伤到轰雷剑) + 奥术协同，每一刀都吃双重魅力加成"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "魅力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏14 体16 智8 感10 魅17",
                                                          "capTarget":  "魅22~23（17 + 1头皮 + 2专长 + 2镜子，出+1贵族则23）",
                                                          "feats":  "4级凶蛮打手（或巨武器大师）→ 6级魅力+2 → 8级警觉",
                                                          "route":  "有头皮时 17 魅起手，头皮+1 立刻 18 魅，6级专长到 20 魅，第3幕镜子保底 22 魅，配合威能长袍与奥术协同+12单发附伤！"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                             "capTarget":  "魅20（16 + 2专长 + 2专长，利用战士三专长补满）",
                                                             "feats":  "4级凶蛮打手 → 6级魅力+2 → 8级魅力+2",
                                                             "route":  "无任何永久增益时 16 魅起手，借助战士 6/8 级双专长位照样稳稳把魅力拉满到 20 毕业。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                           "capTarget":  "魅20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级凶蛮打手 → 6级魅力+2 → 8级警觉",
                                                           "route":  "无头皮但拿第3幕镜子：16魅起手，6级18魅，8级省下属性格点【警觉】，第3幕镜子+2刚好到20魅。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_ChargedLightning_BonusAC_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_SwordInStone",
                                                                     "MAG_Fire_AlwaysDippedInFire_Greatsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_Safeguard_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MOO_Ketheric_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_ElementalGish_CantripBooster_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Gish_ArcaneSynergy_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_SHA_SharBlessing_Spear",
                                                                     "MAG_Bonded_Shocking_Warhammer"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_Infernal_Plate_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_Critical_Force_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_ElementalGish_CantripBooster_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "MAG_ArcaneTrickster_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheDueller_Rapier",
                                                                     "MAG_TheThorns_Trident",
                                                                     "MAG_TheCrimson_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UNI_Cazador_RitualDagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_DeadShot_Longbow"
                                                               ]
                                                }
                                  }
                   },
                   {
                       "id":  "storm_sorc_cleric",
                       "tier":  "T0",
                       "category":  "法系核爆",
                       "name":  "水电工核弹 (2风暴牧/10术)",
                       "classHints":  [
                                          "术士",
                                          "牧师",
                                          "法师"
                                      ],
                       "subHints":  [
                                        "风暴术士",
                                        "风暴领域"
                                    ],
                       "role":  "全游戏最无脑 AOE 核弹与清场保底人：造水(潮湿双倍) + 超魔成双/瞬发 + 风暴牧引导神力满骰，一发《闪电链/闪电箭》蒸发全屏",
                       "progression":  "1级风暴术士（体质豁免熟练）→ 2-3级风暴牧师（重甲盾牌+引导神力满伤+造水术）→ 4-12级补术士（或混1-2级法师直接抄《闪电链》卷轴）",
                       "abilityStats":  "纯术牧魅主：力8 敏14 体16 智8 感10 魅17（混1-2法抄闪电链则洗成主智力 智17 魅10）",
                       "feats":  "双持客（玛科赫什基+狂想曲/法威）/ 主施法属性+2 / 警觉",
                       "elixir":  "警觉灵药 / 嗜血灵药",
                       "coreSlots":  [
                                         "mainhand",
                                         "amulet",
                                         "head"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  2,
                                              "stat":  "魅力/智力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "魅力/智力+2"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T0",
                                         "act1Tier":  "T2（3-5级蓝耗快，第1幕建议用双持/造水唤雷过渡，6-7级成型）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "极爽（需长休，战中造水→满伤闪电链清场）",
                                         "tacticianNote":  "若混 1-2 级法师抄 6 环闪电链卷轴，施法DC按最后兼职或卷轴智力算，记得主点智力+戴虔诚护符！"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "魅力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏14 体16 智8 感10 魅17（混法师抄卷轴改 智17 魅10）",
                                                          "capTarget":  "主施法属性 22（17 + 1头皮 + 2专长 + 2镜子）",
                                                          "feats":  "6级双持客 → 10级主属性+2",
                                                          "route":  "走 2牧/10术(靠马科法杖白嫖闪电链)就 17魅+1头皮+2专长+2镜=22魅；走 2牧/8术/2法 抄闪电链则主点 17 智。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                             "capTarget":  "主施法属性 18（引导神力满骰不吃随机骰，配造水双倍伤害依然溢出）",
                                                             "feats":  "6级双持客 → 10级主属性+2",
                                                             "route":  "无鬼婆头皮与镜子直接 16 偶数起手，水电满伤机制本身几乎不依赖极限属性上限！"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                           "capTarget":  "主施法属性 20（16 + 2专长 + 2镜子）",
                                                           "feats":  "6级双持客 → 10级主属性+2",
                                                           "route":  "不抢第1幕头皮也能第3幕靠镜子稳上 20 主属性，把头皮让给诗弓/火术。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_ChargedLightning_Longbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff",
                                                                     "UNI_StaffOfRain"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "UND_Tower_RingArcana"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_ChargedLightning_StaticDischarge_Shield",
                                                                    "MAG_Safeguard_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_ChargedLightning_Electrocute_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_Tower_RingArcana",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_ChargedLightning_ElectricSurface_Boots",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ChargedLightning_LightningBlast_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "MAG_ElementalGish_CantripBooster_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_ChargedLightning_TempHP_Helmet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "ORI_Wyll_Infernal_Rapier",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_BG_OfDevotion_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_OfArcanicAssault_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MOO_Ketheric_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Thunder_InflictDazeOnThunderDamage_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Radiant_RadiatingOrb_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_CQCaster_CloseRangedSpellMastery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_ChargedLightning_ElectricSurface_Boots",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Thunder_InflictDazeOnReverberatedCreature_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_OfSpellPower_Quarterstaff",
                                                                     "MAG_ChargedLightning_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_OfSpellPower_Quarterstaff",
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_LC_Umberlee_Regeneration_Robe",
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_Infernal_Plate_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_OfFeywildSparks_Ring",
                                                                  "MAG_Thunder_InflictDazeOnThunderDamage_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_Warlock_Quickened_Gloves",
                                                                   "MAG_Warlock_Twinned_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_LC_Umberlee_Protection_Cape",
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_OfTheDevout_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat",
                                                                 "MAG_GleamingSorcery_Hat"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "fire_sorlock",
                       "tier":  "T0",
                       "category":  "法系核爆",
                       "name":  "11火龙术/1邪魔锁 (火焰敏锐)",
                       "classHints":  [
                                          "术士",
                                          "邪术师"
                                      ],
                       "subHints":  [
                                        "龙族血脉",
                                        "邪魔"
                                    ],
                       "role":  "高环《灼热射线》配火焰敏锐帽1回合叠满+10法术DC → 超魔瞬发100%《命令术》控死全场；单体配燃烧油伤害媲美水电且不吃造水",
                       "progression":  "1-6级红/金/黄铜龙术士（6级火焰加魅力伤）→ 7级邪魔邪术师（拿《命令术》！）→ 8-12级补到11级术士拿6环法术位",
                       "abilityStats":  "力8 敏16 体14 智8 感10 魅17（无头皮改16魅16体）",
                       "feats":  "双持客（法术杖+狂想曲）/ 魅力+2",
                       "elixir":  "嗜血灵药 / 警觉灵药 / 奥术培育灵药",
                       "coreSlots":  [
                                         "head",
                                         "mainhand",
                                         "chest",
                                         "amulet"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  3,
                                              "stat":  "魅力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "魅力+3 (+2奉献+1贵族，达23)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T0",
                                         "act1Tier":  "T2（第1幕缺火焰敏锐帽+法术位少，拿到第2幕终焉光芒奇异牛帽后起飞）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "偏耗长休（极强但需频繁长休回高环位）",
                                         "tacticianNote":  "第3幕《法威手套(-5命中)》先关着射第1发灼热射线叠满10层敏锐(+10命中)，瞬发第2发再开法威手套！"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "魅力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏16 体14 智8 感10 魅17",
                                                          "capTarget":  "魅22~23（17 + 1头皮 + 2专长 + 2~3镜子）",
                                                          "feats":  "4级双持客 → 9级魅力+2（8术时）",
                                                          "route":  "吃头皮 17→18 魅，8术拿魅力+2 到 20，第3幕失落之镜+2(出贵族+1则23)，每一束灼热射线全吃红龙+6魅力伤。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                             "capTarget":  "魅18（16 + 2专长，省点给16体保成双加速专注不断！）",
                                                             "feats":  "4级双持客 → 9级魅力+2",
                                                             "route":  "无头皮和镜子请务必 16 魅+16 体开局，避免 17 魅奇数，且更高体质有助于稳住第2幕成双加速专注。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                           "capTarget":  "魅20~21（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级双持客 → 9级魅力+2",
                                                           "route":  "不抢第1幕头皮也能第3幕靠镜子稳上 20 魅毕业，把省出的购点全投体质护双加速。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_Fire_FireDamage_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "UND_Tower_RingArcana"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_BasicEnchanted_Quarterstaff",
                                                                    "MAG_Fire_FireDamage_Quarterstaff"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "ORI_Wyll_Infernal_Robe",
                                                                  "UNI_RobeOfSummer"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "UNI_UND_RingOfMindShielding",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_CQCaster_CloseRangedSpellMastery_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Fire_HeatOnInflictBurning_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "UND_SocietyOfBrilliance_MagicMissileNecklace",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "MAG_ElementalGish_CantripBooster_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "ARM_CircletOfBlasting",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_FlamingFist_StaffOfFire",
                                                                     "ORI_Wyll_Infernal_Rapier"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_FlamingFist_StaffOfFire",
                                                                    "ORI_Wyll_Infernal_Rapier",
                                                                    "MAG_BasicEnchanted_Quarterstaff"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MAG_Heat_Fire_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_FlamingFist_BattleWizardGloves",
                                                                   "MAG_Fire_HeatOnFireDamage_Gloves",
                                                                   "MAG_CQCaster_CloseRangedSpellMastery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Fire_ArcaneAcuityOnFireDamage_Hat",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "ARM_CircletOfBlasting"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_OfSpellPower_Quarterstaff",
                                                                     "MAG_FlamingFist_StaffOfFire"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_OfFeywildSparks_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_OfSpellPower_Quarterstaff",
                                                                    "MAG_FlamingFist_StaffOfFire"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_OfArcanicDefense_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_OfFeywildSparks_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Arcanist_Gloves",
                                                                   "MAG_Warlock_Quickened_Gloves",
                                                                   "MAG_FlamingFist_BattleWizardGloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Fire_ArcaneAcuityOnFireDamage_Hat",
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_Fire_BonusActionOnFireSpell_Circlet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "tb_oh_monk",
                       "tier":  "T0",
                       "category":  "前排爆发",
                       "name":  "散打盗僧 (8/9散打 + 3/4贼)",
                       "classHints":  [
                                          "武僧",
                                          "游荡者"
                                      ],
                       "subHints":  [
                                        "散打宗",
                                        "盗贼"
                                    ],
                       "role":  "不吃大装备、不耗法术位的极简战神：酒馆殴斗+力量药+心灵显化+共鸣石，一回合6-8拳附带倒地/震慑强控，短休无限续航",
                       "progression":  "1-6级散打宗武僧（4级酒馆体+1，6级显化心灵/光耀）→ 7-9级盗贼（拿双附赠动作=2次疾风连击）→ 10-12级补8僧4贼双专长（或9僧3贼拿谐振爆）",
                       "abilityStats":  "喝药流：力8（天天喝巨人药）敏16 体15 智8 感17 魅8（无头皮改16感）",
                       "feats":  "酒馆殴斗者(体+1) / 感知+2 / 警觉",
                       "elixir":  "山丘巨人药(Act 1-2) → 云巨人药(Act 3)；不刷药带山丘力量棒+点敏",
                       "coreSlots":  [
                                         "gloves",
                                         "boots",
                                         "chest",
                                         "head"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  2,
                                              "stat":  "感知+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "感知+2 (达20/22)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T0",
                                         "act1Tier":  "T0（4级酒馆+林地艾塞尔婶婶买山丘药即刻无敌！）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "T0（不抢法师/射手装备，短休回气；懒得喝药可副手握山丘巨人力棒）",
                                         "tacticianNote":  "注意【酒馆殴斗者】只加力量或体质，不能加感知！所以没鬼婆头皮时感知务必点 16 偶数（别点17）"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "感知",
                                        "dumpStrElixir":  true,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏16 体15 智8 感17 魅8（喝巨人药！）",
                                                          "capTarget":  "感22（17 + 1头皮 + 2专长 + 2失落之镜），体15 + 1酒馆 = 16体（第3幕可用卡莉德礼物再+1感！）",
                                                          "feats":  "4级酒馆殴斗者(体+1) → 12级(8僧4贼)感知+2",
                                                          "route":  "有鬼婆头皮+1感时，感知 17→18，配合库席戈之靴(加感知伤)+心灵显化每拳伤害飙升！去沼泽前在林地囤满 25+ 瓶山丘药。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体15 智8 感16 魅10",
                                                             "capTarget":  "感18（16起手 + 2专长）；不喝药流可副手握山丘力棒",
                                                             "feats":  "4级酒馆殴斗者(体+1) → 12级(8僧4贼)感知+2（或警觉）",
                                                             "route":  "注意：酒馆殴斗者不能加感知！没有头皮和镜子时，感知必须点 16 偶数，别点成 17 浪费属性点！"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏16 体15 智8 感16 魅10",
                                                           "capTarget":  "感20（16起手 + 2专长 + 2镜子，也可留8僧选警觉+镜子到18感）",
                                                           "feats":  "4级酒馆殴斗者(体+1) → 12级(8僧4贼)感知+2",
                                                           "route":  "不抢第1幕头皮最常用模板：16感+15体(+1酒馆=16)+16敏开局，靠8僧4贼第2个专长和第3幕镜子直接达成 20 感知！"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ],
                                                    "mainhand":  [

                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Monk_Magic_Armor",
                                                                  "MAG_Violence_LowHP_Violence_Clothes"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "MAG_PHB_OfJumping_Ring",
                                                                  "UNI_UND_RingOfMindShielding"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ChargedLightning_AbilityCheckBoost_Gloves",
                                                                   "MAG_Monk_Fire_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "MAG_Jumping_Shoes"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "UND_MonkAmulet_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "CRE_MAG_Psychic_Githborn_Circlet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [

                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_BarbMonk_Offensive_Cloth",
                                                                  "MAG_Monk_Magic_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Fire_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "MAG_BG_OfCrushing_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Monk_Magic_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "UND_MonkAmulet_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Monk_Magic_Hat",
                                                                 "MAG_BarbMonk_Cloth_Hat_A_1_Late",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [

                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_Monk_SoulRejunevation_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Monk_Magic_Armor_1"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_PHB_OfSoulCatching_Gloves",
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_OpenHand_Radiant_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Monk_Magic_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "UND_MonkAmulet_Amulet",
                                                                   "SCE_KhalidsGift"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_Hat_Barbarian_Hide",
                                                                 "MAG_Monk_Magic_Hat"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "gloom_assassin",
                       "tier":  "T1",
                       "category":  "物理远程",
                       "name":  "幽影刺客 (5幽追/4刺客/3战)",
                       "classHints":  [
                                          "游侠",
                                          "游荡者",
                                          "战士"
                                      ],
                       "subHints":  [
                                        "幽域追踪者",
                                        "刺客"
                                    ],
                       "role":  "先手突袭机制之神：开战首轮必暴击清空半场，配合隐身/逃跑脱战几乎无伤解决所有非强制对话战（独狼单通T0）",
                       "progression":  "1-5级幽域追踪者（5级二打+首回合多1箭+迷踪步）→ 6-9级刺客（受惊必暴+回满动作）→ 10-12级冠军/战师战士（动作如潮+减暴击）",
                       "abilityStats":  "力8（副手带山丘棒或喝药）敏17 体14 智8 感16 魅10（无头皮改16敏）",
                       "feats":  "神射手 / 敏捷+2",
                       "elixir":  "恶毒灵药 / 嗜血灵药 / 巨人力量药",
                       "coreSlots":  [
                                         "ranged",
                                         "ring1",
                                         "gloves",
                                         "mainhand"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  2,
                                              "stat":  "敏捷+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "敏捷+2 (达20/22)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T0（第1~2幕偷袭机制无敌）",
                                         "soloTier":  "T0（独狼单通绝对真神）",
                                         "lazyTier":  "中等（吃受惊拉战与拉扯脱战）",
                                         "tacticianNote":  "第3幕部分强制对话Boss战无法触发受惊，12级正面对拼上限略逊于11/1巴尔弓战"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "敏捷",
                                        "dumpStrElixir":  true,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏17 体14 智8 感16 魅10",
                                                          "capTarget":  "敏22（17 + 1头皮 + 2专长 + 2镜子）",
                                                          "feats":  "4级神射手 → 9级(4刺客)敏捷+2",
                                                          "route":  "有头皮时 17→18 敏配合神射手，9级补到 20 敏，第3幕镜子到 22 敏。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体14 智8 感16 魅12",
                                                             "capTarget":  "敏18（16 + 2专长）",
                                                             "feats":  "4级神射手 → 9级(4刺客)敏捷+2",
                                                             "route":  "无永久增益直接 16 敏起手，零属性点浪费。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏16 体14 智8 感16 魅12",
                                                           "capTarget":  "敏20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级神射手 → 9级(4刺客)敏捷+2",
                                                           "route":  "不拿头皮靠镜子照样第3幕满 20 敏。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_Duergar_ShortswordOfFirstBlood"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_TheHunters_Dagger"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_PHB_OfThievery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Gish_WeaknessBranding_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "UND_ShadowOfMenzoberranzan",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_Orthon_Hellfire_HandCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_Shadow_Shortsword"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Harpers_ArmorOfShadows"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "SHA_JusticiarArmor_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "MAG_Acrobat_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Gish_WeaknessBranding_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_CriticalBoostWhileObscured_Helmet",
                                                                 "MAG_ofMarksmanship_Hat",
                                                                 "MAG_BonusAttack_AgainstMarked_Circlet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_TheVictory_Longbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Vicious_Dagger",
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_TheCrimson_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_WYR_Orin_Bhaalist_Dagger"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_EndGame_StuddedLeather_Armor",
                                                                  "MAG_Bhaalist_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Critical_Force_Gloves",
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Stalker_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "MAG_EndGame_Metal_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_ofGreaterHealth_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_Bhaalist_Hat"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "abjuration_tank",
                       "tier":  "T1",
                       "category":  "法系核爆",
                       "name":  "碰瓷白龙防护法 (1术/1牧/10防护)",
                       "classHints":  [
                                          "法师",
                                          "术士",
                                          "牧师"
                                      ],
                       "subHints":  [
                                        "防护学派",
                                        "风暴领域",
                                        "龙族血脉"
                                    ],
                       "role":  "机制铁桶 / 单通真神：满层奥术守御+高环《艾嘉西斯之铠》+《火焰护盾(寒)》+造水双倍，主动吃借机攻击弹死Boss且自身0掉血",
                       "progression":  "1级白龙脉术士（拿《艾嘉西斯之铠》+体质豁免）→ 2级风暴牧师（重甲盾牌+造水术+引导神力）→ 3-12级防护学派法师（叠20层奥术守御+6级投影守御）",
                       "abilityStats":  "力8 敏14 体16 智17 感10 魅8（无头皮16智12感；注意别穿太高AC护甲防止AI不敢砍你！）",
                       "feats":  "双持客 / 智力+2 / 警觉",
                       "elixir":  "嗜血灵药 / 奥术培育灵药",
                       "coreSlots":  [
                                         "chest",
                                         "mainhand",
                                         "amulet"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  1,
                                              "stat":  "智力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "智力+2 (达20)"
                                          },
                                          {
                                              "id":  "necromancy_thay",
                                              "priority":  2,
                                              "stat":  "食尸鬼召唤 + 豁免优势"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T2（6级后守御层数+3环冰甲成型）",
                                         "soloTier":  "T0（单通站撸全游戏Boss唯一真神）",
                                         "lazyTier":  "极稳（战前造水+高环冰甲，跑过去吃借机就赢了）",
                                         "tacticianNote":  "保持低中AC+不穿位移披风，让敌人主动打你触发造水双倍冰反伤！"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "智力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏14 体16 智17 感10 魅8",
                                                          "capTarget":  "智22（17 + 1头皮 + 2专长 + 2镜子）",
                                                          "feats":  "6级双持客或警觉 → 10级智力+2",
                                                          "route":  "只有头皮富余才给防护法，优先给主C。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智16 感12 魅8",
                                                             "capTarget":  "智18~20（16 + 2专长）",
                                                             "feats":  "6级智力+2 → 10级警觉/智力+2",
                                                             "route":  "最不吃永久增益的 T1 机制怪！即使 0 永久增益靠奥术守御+6环冰甲+造水依然完美运作。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智16 感12 魅8",
                                                           "capTarget":  "智20（16 + 2专长 + 2镜子）",
                                                           "feats":  "6级智力+2 → 10级双持客/警觉",
                                                           "route":  "无头皮只拿第3幕镜子稳上 20 智。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_ChargedLightning_TempHP_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "UNI_RobeOfSummer"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_ChargedLightning_ElectricSurface_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_Tower_RingArcana",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Healer_HealSelf_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Frost_GenerateFrostOnDamage_Robe",
                                                                  "MAG_OfArcanicAssault_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Frost_GenerateFrostOnDamage_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Frost_IceSurfaceProneImmunity_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Frost_Frostbite_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Frost_GenerateSurfaceOnColdDamage_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_Frost_GenerateFrostOnStatusApply_Hat"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_LC_Umberlee_Protection_Cape"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Frost_GenerateFrostOnDamage_Robe",
                                                                  "MAG_LC_Umberlee_Regeneration_Robe",
                                                                  "MAG_EndGameCaster_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Frost_GenerateFrostOnDamage_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Warlock_Twinned_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Frost_IceSurfaceProneImmunity_Boots",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Frost_GenerateSurfaceOnColdDamage_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_OfFeywildSparks_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_OfSpellPower_Quarterstaff",
                                                                    "UNI_Cazador_RitualDagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                }
                                  }
                   },
                   {
                       "id":  "radorb_cleric",
                       "tier":  "T1",
                       "category":  "辅助功能",
                       "name":  "星辰光辉法球牧 (2星辰德/10光明牧)",
                       "classHints":  [
                                          "牧师",
                                          "德鲁伊"
                                      ],
                       "subHints":  [
                                        "光明领域",
                                        "星辰结社",
                                        "生命领域"
                                    ],
                       "role":  "Patch 8 辅助天花板：星辰德「巨龙形态」保底专注骰10点(《灵体卫士》永不断！) + 附赠动作炫目吐息全屏挂光耀法球与残响，让Boss全员打空倒地",
                       "progression":  "1-5级光明牧师（5级出《灵体卫士》+发光甲/靴即成神）→ 6-7级星辰结社德鲁伊（拿巨龙星辰形态保底专注10+炫目吐息）→ 8-12级补到10光明牧（或1术9牧2德）",
                       "abilityStats":  "力8 敏14 体16 智8 感17 魅10（无头皮改16感）",
                       "feats":  "警觉 / 感知+2（靠巨龙星辰形态已保底专注10，彻底解放战地施法者！）",
                       "elixir":  "警觉灵药 / 嗜血灵药",
                       "coreSlots":  [
                                         "chest",
                                         "gloves",
                                         "boots",
                                         "ring1",
                                         "ring2"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  1,
                                              "stat":  "感知+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "感知+2 (达20)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T1（轻声承诺+地狱骑士手套+1层光耀甲前中期奶妈减伤极其扎实）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "T0（开灵体卫士+龙形态走上去喷一口，敌人全盲倒地）",
                                         "tacticianNote":  "有星辰德【巨龙形态】后专注豁免骰保底视作 10，且不抢任何主C的核心装备"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "感知",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏14 体16 智8 感17 魅10",
                                                          "capTarget":  "感22（17 + 1头皮 + 2专长 + 2镜子）",
                                                          "feats":  "4级警觉 → 10级感知+2",
                                                          "route":  "牧师不刚需 22 感，头皮优先给物理/法核C位。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感16 魅10",
                                                             "capTarget":  "感18（16 + 2专长）",
                                                             "feats":  "4级警觉 → 10级感知+2",
                                                             "route":  "不抢任何头皮与永久增益的顶级辅助：16感+16体+14敏完美偶属性开局，4级警觉直接起飞。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感16 魅10",
                                                           "capTarget":  "感20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级警觉 → 10级感知+2",
                                                           "route":  "全队第3幕人人皆可免费领失落之镜+2，牧师顺带到 20 感即可。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "CRE_BloodOfLathander",
                                                                     "UND_SwordInStone",
                                                                     "MAG_Radiant_Radiating_Hammer"
                                                                 ],
                                                    "ring1":  [
                                                                  "UNI_MassHealRing",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_SocietyOfBrilliance_PullingRing"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_LowHP_TemporaryHP_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Radiant_RadiatingOrb_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Healer_DisengageOnHeal_ChainShirt"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_PullingRing",
                                                                  "UNI_UND_RingOfMindShielding",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingLight"
                                                              ],
                                                    "gloves":  [
                                                                   "DEN_HellridersPride",
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "UND_Myco_Alchemist_HealerGloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_Healer_TempHPOnHeal_Boots",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HPRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Radiant_Radiating_Helmet",
                                                                 "MAG_Healer_HealSelf_Helmet",
                                                                 "UNI_Druid_Helmet_Circlet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "CRE_BloodOfLathander",
                                                                     "UND_SwordInStone",
                                                                     "MAG_Radiant_Radiating_Hammer"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "UNI_MassHealRing",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Radiant_RadiatingOrb_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_CKM_SerpenScale_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "UNI_MassHealRing",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Radiant_RadiatingOrb_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "DEN_HellridersPride"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_Thunder_InflictDazeOnReverberatedCreature_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HPRestoration_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Radiant_Radiating_Helmet",
                                                                 "MAG_Healer_HealSelf_Helmet",
                                                                 "MAG_Lesser_Infernal_Metal_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Cleric_Devotees_Mace",
                                                                     "CRE_BloodOfLathander",
                                                                     "MAG_RadiantLight_Morningstar"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "UNI_MassHealRing",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Radiant_RadiatingOrb_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Infernal_Plate_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "UNI_MassHealRing",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_OfRevivify_Gloves",
                                                                   "MAG_Radiant_RadiatingOrb_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_Radiant_CrusaderMantle_Cloak",
                                                                  "MAG_Thunder_InflictDazeOnReverberatedCreature_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_OfTheDevout_Amulet",
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HPRestoration_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Radiant_Radiating_Helmet",
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "hex_paladin",
                       "tier":  "T1",
                       "category":  "前排爆发",
                       "name":  "传统光环术帕 / 咒剑术帕 (6复仇帕/6术)",
                       "classHints":  [
                                          "圣武士",
                                          "术士",
                                          "邪术师"
                                      ],
                       "subHints":  [
                                        "复仇之誓",
                                        "破誓者",
                                        "王冠之誓",
                                        "咒剑"
                                    ],
                       "role":  "全能前排兼团队保命器：6级全队+5豁免光环(完美兜住1号位《风险戒指》劣势！) + 成双加速/高环至圣斩；挂1咒剑可转纯魅力",
                       "progression":  "【标准 6复仇帕/6白龙术】1-6级复仇圣武士（+5全队豁免光环+额外攻击）→ 7-12级白龙/幽影术士（成双加速+4/5环至圣斩）；或 1咒剑6帕5术 纯魅力砍",
                       "abilityStats":  "纯魅咒剑术帕：力8 敏14 体16 智8 感10 魅17（无头皮改16魅；不挂咒剑则穿巨人药/活力药）",
                       "feats":  "巨武器大师 / 凶蛮打手 / 魅力+2",
                       "elixir":  "嗜血灵药 / 巨人力量药（不挂1级咒剑时）",
                       "coreSlots":  [
                                         "chest",
                                         "mainhand",
                                         "head",
                                         "ring1"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  2,
                                              "stat":  "魅力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "魅力+3 (+2奉献+1贵族，达22~23)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T1（1级挂咒剑拿魅力剑+重甲+至圣斩第1幕强度极稳）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "中等",
                                         "tacticianNote":  "荣誉模式为 6/6 或 1咒6帕5术；若在硬核及以下难度，6咒剑/6帕 可叠加成真·三打！"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "魅力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏14 体16 智8 感10 魅17",
                                                          "capTarget":  "魅22~23（17 + 1头皮 + 2专长 + 2~3镜子，全队豁免光环 +6！）",
                                                          "feats":  "4级凶蛮打手/巨武器大师 → 10级魅力+2",
                                                          "route":  "带1级咒剑走单属性魅力：有头皮 17→18 魅、全队光环直接 +4/+5/+6，大幅保底队友免控。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感10 魅16",
                                                             "capTarget":  "魅18（16 + 2专长）",
                                                             "feats":  "4级巨武器大师/凶蛮打手 → 10级魅力+2",
                                                             "route":  "无头皮和镜子直接 16 魅起手，全队豁免光环至少 +4 起步；第1幕可安心把头皮让给诗弓/法拉丁。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感10 魅16",
                                                           "capTarget":  "魅20（16 + 2专长 + 2镜子；别提前赌+1贵族以免卡19奇数！）",
                                                           "feats":  "4级凶蛮打手/巨武器大师 → 10级魅力+2",
                                                           "route":  "无头皮但第3幕拿镜子最稳解法：16魅起手，镜子+2直达 20 魅满光环（若赌出+1贵族作彩蛋）。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Invisible_Pike",
                                                                     "MAG_Fire_AlwaysDippedInFire_Greatsword",
                                                                     "PLA_WPN_SwordOfJustice"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_ArcaneSynergy_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Paladin_LayOnHandsSupport_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots",
                                                                  "MAG_TerrainWalkers_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Paladin_SmiteSpellsSupport_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_MagicMissile_HandCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_SHA_SharBlessing_Spear",
                                                                     "MAG_Bonded_Shocking_Warhammer",
                                                                     "MAG_PoR_OfVigilance_Halberd"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MOO_Ketheric_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "SHA_JusticiarArmor_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "UNI_DarkJusticiar_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_SHA_SharBlessing_Spear",
                                                                     "MAG_Force_Pike",
                                                                     "MAG_Giantslayer_Greatsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ArcaneTrickster_Ring",
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_Steadfast_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGame_Plate_Armor",
                                                                  "MAG_Infernal_Plate_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_Critical_Force_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Critical_HidingCritical_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_WYRM_OfBalduran_Helmet",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "hexblade_pure",
                       "tier":  "T1",
                       "category":  "前排爆发",
                       "name":  "纯职/混伤咒剑士 (12咒剑 / 6咒3术3贼)",
                       "classHints":  [
                                          "邪术师"
                                      ],
                       "subHints":  [
                                        "咒剑",
                                        "幽影魔法"
                                    ],
                       "role":  "1级咒剑是神级外挂插件；6咒剑杀人招幽魂自带额外附伤且走「魔鬼视界」黑暗优势体系，全程不抢队友重装且自带零元购",
                       "progression":  "【12纯咒剑】1-12级纯咒剑邪术师（3级暗影刃、5级二打、6级受诅幽魂、12级食命魔剑+魅力真伤）；【6咒3幽影术3贼】双附赠+瞬发超魔",
                       "abilityStats":  "力8 敏14 体16 智8 感10 魅17（无头皮改16魅12感）",
                       "feats":  "凶蛮打手 / 魅力+2 / 警觉",
                       "elixir":  "嗜血灵药 / 恶毒灵药",
                       "coreSlots":  [
                                         "chest",
                                         "mainhand",
                                         "head"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  2,
                                              "stat":  "魅力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "魅力+3 (12级食命魔剑二次吃满魅力加成！)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T0（第1幕霸主之一！3级拿 2d8 暗影刃+魔能爆+中甲盾牌，单挑全第1幕）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "T1（短休回高环位，暗影刃+魔能爆通吃远近）",
                                         "tacticianNote":  "硬核及以下难度推荐转 6咒剑/6圣武士 解锁三打"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "魅力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏14 体16 智8 感10 魅17",
                                                          "capTarget":  "魅22~24（12级食命魔剑每刀额外加1次魅力，17+1+2+2~3+诞辰帽可达24！）",
                                                          "feats":  "4级魅力+2 → 8级凶蛮打手 → 12级警觉",
                                                          "route":  "食命魔剑与奥术协同让魅力双重加成每一刀暗影刃，头皮与镜子收益极高。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                             "capTarget":  "魅18~20（16 + 2专长 + 诞辰帽20）",
                                                             "feats":  "4级魅力+2 → 8级凶蛮打手 → 12级警觉/魅力+2",
                                                             "route":  "即使零永久增益，12纯咒靠 3 个专长+诞辰帽(+2魅)也能达 20~22 魅。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                           "capTarget":  "魅20~22（16 + 2专长 + 2镜子，诞辰帽22）",
                                                           "feats":  "4级魅力+2 → 8级凶蛮打手 → 12级警觉",
                                                           "route":  "不吃头皮第3幕靠镜子稳上20+魅。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Invisible_Pike",
                                                                     "MAG_Fire_AlwaysDippedInFire_Greatsword",
                                                                     "PLA_WPN_SwordOfJustice"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_ArcaneSynergy_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Paladin_LayOnHandsSupport_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots",
                                                                  "MAG_TerrainWalkers_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Paladin_SmiteSpellsSupport_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_MagicMissile_HandCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_SHA_SharBlessing_Spear",
                                                                     "MAG_Bonded_Shocking_Warhammer",
                                                                     "MAG_PoR_OfVigilance_Halberd"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MOO_Ketheric_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "SHA_JusticiarArmor_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "UNI_DarkJusticiar_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Infernal_Metal_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_ElementalGish_CantripBooster_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Shadow_ShadowBlade_Ring",
                                                                  "MAG_RiskyAttack_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_ArcaneTrickster_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheDueller_Rapier",
                                                                     "MAG_Duergar_Sword_KingsKnife"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UNI_Cazador_RitualDagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_WYR_Hellrider_Longbow"
                                                               ]
                                                }
                                  }
                   },
                   {
                       "id":  "bhaal_assassin",
                       "tier":  "T1",
                       "category":  "前排爆发",
                       "name":  "邪念·巴尔双持刺客 (穿刺近战变体)",
                       "classHints":  [
                                          "游荡者",
                                          "游侠",
                                          "战士"
                                      ],
                       "subHints":  [
                                        "刺客",
                                        "幽域追踪者"
                                    ],
                       "role":  "邪念《死亡追踪者斗篷》隐身 + 《猩红诡计》/多洛凄凉巴尔甲穿刺暴击，刺杀收割位（第3幕成型快）",
                       "progression":  "1-5级幽域追踪者 → 6-9级刺客游荡者 → 10-12级冠军/战师战士",
                       "abilityStats":  "力8 敏17 体14 智8 感16 魅10（无头皮改16敏）",
                       "feats":  "凶蛮打手 / 敏捷+2",
                       "elixir":  "恶毒灵药 / 嗜血灵药",
                       "coreSlots":  [
                                         "mainhand",
                                         "offhand",
                                         "chest",
                                         "cloak",
                                         "gloves"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  2,
                                              "stat":  "敏捷+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "敏捷+2 (达20/22)"
                                          },
                                          {
                                              "id":  "boooal_benediction",
                                              "priority":  3,
                                              "stat":  "对流血优势（配合猩红诡计/巴尔刺杀绝配）"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T0（第1幕邪念斗篷+受惊刺杀无伤清图）",
                                         "soloTier":  "T0",
                                         "lazyTier":  "中等",
                                         "tacticianNote":  "配合第1幕《布阿尔的祝福》对流血目标优势，可省下风险戒指或稳定触发偷袭"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "敏捷",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏17 体14 智8 感16 魅10",
                                                          "capTarget":  "敏22（17 + 1头皮 + 2专长 + 2镜子）",
                                                          "feats":  "4级凶蛮打手 → 9级敏捷+2",
                                                          "route":  "有头皮时 17→18 敏，9级刺客拉 20 敏，第3幕镜子到 22 敏。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体16 智8 感14 魅10",
                                                             "capTarget":  "敏18（16 + 2专长）",
                                                             "feats":  "4级凶蛮打手 → 9级敏捷+2",
                                                             "route":  "无永久增益用 16 敏+16 体开局，零浪费。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏16 体16 智8 感14 魅10",
                                                           "capTarget":  "敏20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级凶蛮打手 → 9级敏捷+2",
                                                           "route":  "不抢第1幕头皮也能第3幕靠镜子满 20 敏。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_Duergar_ShortswordOfFirstBlood",
                                                                     "MAG_Bonded_Baneful_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_Duergar_ShortswordOfFirstBlood",
                                                                    "MAG_TheHunters_Dagger",
                                                                    "FOR_IncompleteMasterwork_SussurDagger"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_PHB_OfThievery_Gloves",
                                                                   "UNI_ARM_OfArchery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "MAG_Violence_ViolenceOnDash_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Gish_WeaknessBranding_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "UND_ShadowOfMenzoberranzan",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_Orthon_Hellfire_HandCrossbow",
                                                                   "MAG_MagicMissile_HandCrossbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword",
                                                                     "MAG_Blindside_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_OfLifestealing_Shortsword",
                                                                    "MAG_Shadow_Shortsword",
                                                                    "MAG_Slicing_Shortsword"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Harpers_ArmorOfShadows"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "SHA_JusticiarArmor_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "MAG_OfTheBalancedHands_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "UNI_SHA_DarkJusticiar_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Gish_WeaknessBranding_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_CriticalBoostWhileObscured_Helmet",
                                                                 "UNI_DarkJusticiar_Helmet",
                                                                 "UND_ShadowOfMenzoberranzan"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_Vicious_Shortbow",
                                                                   "MAG_WYR_Hellrider_Longbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheCrimson_Shortsword",
                                                                     "MAG_WYR_Orin_Bhaalist_Dagger",
                                                                     "MAG_Vicious_Dagger"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_Vicious_Dagger",
                                                                    "MAG_Duergar_Sword_KingsKnife",
                                                                    "MAG_WYR_Orin_Bhaalist_Dagger"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_EndGame_StuddedLeather_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Critical_Force_Gloves",
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Stalker_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "MAG_EndGame_Metal_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "QUEST_LOW_Bhaal_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_Bhaalist_Hat",
                                                                 "MAG_Monk_SoulPerception_Hat"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "berserker_throw",
                       "tier":  "T1",
                       "category":  "物理远程",
                       "name":  "狂战投掷蛮 (5狂战/3贼/4战)",
                       "classHints":  [
                                          "野蛮人",
                                          "游荡者",
                                          "战士"
                                      ],
                       "subHints":  [
                                        "狂战士",
                                        "盗贼"
                                    ],
                       "role":  "1~4级第1幕断层 T0 霸主（酒馆+投掷戒+回旋长矛95%命中一发30+伤）！无豁免狂怒投掷击倒直接废掉Boss传奇动作；后期受室内天花板挡弹道居T1",
                       "progression":  "1-5级狂战士野蛮人（4级酒馆殴斗者即刻封神）→ 6-8级盗贼（双附赠每回合4投）→ 9-12级奥法/战师战士（4级补专长+动作如潮）",
                       "abilityStats":  "原生力量流：力17 体16 敏14 智8 感10 魅8（必吃酒馆力+1=18）；若无活力药可改喝药流力8敏16体17",
                       "feats":  "酒馆殴斗者(力+1) / 警觉 / 力量+2",
                       "elixir":  "嗜血灵药 / 云巨人力量药（没拿+2活力药时）",
                       "coreSlots":  [
                                         "mainhand",
                                         "ring1",
                                         "gloves",
                                         "chest"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "astarion_str",
                                              "priority":  3,
                                              "stat":  "永恒活力药水 力量+2 (18→20)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "力量+2 (达22/24)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T0++（第1幕最强开荒重炮，4级酒馆成型救全队）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "较高（不挑装备，林地+地精营地全拿齐，仅注意室内天花板路径）",
                                         "tacticianNote":  "在硬核及以下难度，雷鸣/闪电等附伤会二次乘算酒馆加值伤害翻倍"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "力量",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  false,
                                                      "astarionStr":  true,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力17 敏14 体16 智8 感10 魅8",
                                                          "capTarget":  "力24（17 + 1酒馆 + 2第2幕活力药 + 2专长 + 2镜子 = 24满力量！）",
                                                          "feats":  "4级酒馆殴斗者(力+1) → 12级(4战)力量+2",
                                                          "route":  "拿【永恒活力药水(+2力)】最完美剧本：17+1+2+2+2=24力，解放药水改喝嗜血灵药！"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力17 敏14 体16 智8 感10 魅8（或力8喝巨人药+16敏17体）",
                                                             "capTarget":  "力20（17+1+2）或 21/27（直接喝巨人药）",
                                                             "feats":  "4级酒馆殴斗者(力+1) → 12级力量+2（喝药流点体+1与警觉）",
                                                             "route":  "没拿+2活力药也不影响强度：要么 17+1+2=20力，要么直接力8喝云巨人药27力+警觉！"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力17 敏14 体16 智8 感10 魅8",
                                                           "capTarget":  "力22（17 + 1酒馆 + 2专长 + 2镜子）",
                                                           "feats":  "4级酒馆殴斗者(力+1) → 12级力量+2",
                                                           "route":  "没拿活力药但拿失落之镜+2：17+1+2+2=22力且可喝嗜血灵药！"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Throwable_Pike",
                                                                     "MAG_ChargedLightning_Trident"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor",
                                                                  "MAG_Violence_LowHP_Violence_Clothes"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Mobility_LowHP_Momentum_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Magic_Gloves",
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "MAG_Rage_TempHPOnExit_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_TerrainWalkers_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Throwable_Pike",
                                                                     "MAG_Kuotoa_Lightning_Spear"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Offensive_Cloth",
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_Barbarian_Magic_Armor_1"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Magic_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_TerrainWalkers_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_BarbMonk_Cloth_Hat_A_1_Late",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheThorns_Trident",
                                                                     "MAG_PHB_DwarvenThrower_Warhammer",
                                                                     "MAG_Throwable_Pike"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_Steadfast_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Barbarian_BoneSpike_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Magic_Gloves",
                                                                   "MAG_Barbarian_BoneSpike_Gloves",
                                                                   "MAG_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Barbarian_BoneSpike_Shoes",
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Hat_Barbarian_Hide",
                                                                 "MAG_Barbarian_BoneSpike_Helmet",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "giant_throw_barb",
                       "tier":  "T1",
                       "category":  "物理远程",
                       "name":  "巨人投掷蛮 (6巨人蛮/2战/4贼)",
                       "classHints":  [
                                          "野蛮人"
                                      ],
                       "subHints":  [
                                        "巨人道途"
                                    ],
                       "role":  "Patch 8 巨人道途：6级《元素战刃》让任意巨剑变回旋武器+附水电易伤，10级强力踢飞/投掷敌人，中后期上限可观同受地形天花板限制",
                       "progression":  "1-6级巨人道途野蛮人（4级酒馆殴斗者，6级解锁元素战刃）→ 7-10级盗贼（双附赠）→ 11-12级战士（动作如潮）",
                       "abilityStats":  "力17 敏14 体16 智8 感10 魅8（同狂战投掷）",
                       "feats":  "酒馆殴斗者(力+1) / 力量+2（或警觉）",
                       "elixir":  "嗜血灵药 / 云巨人力量药",
                       "coreSlots":  [
                                         "mainhand",
                                         "ring1",
                                         "gloves",
                                         "boots"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "astarion_str",
                                              "priority":  2,
                                              "stat":  "力量+2 (18→20)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "力量+2"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T1（4级酒馆起飞，6级解锁元素战刃前用回旋长矛过渡）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "较高",
                                         "tacticianNote":  "与水电工搭档时，元素战刃切闪电/寒冷伤害直接享受潮湿双倍易伤"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "力量",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  false,
                                                      "astarionStr":  true,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力17 敏14 体16 智8 感10 魅8",
                                                          "capTarget":  "力24（17 + 1酒馆 + 2活力药 + 2专长 + 2镜子）",
                                                          "feats":  "4级酒馆殴斗者(力+1) → 10级(4贼)力量+2",
                                                          "route":  "拿活力药+2与镜子+2可达24力同时喝嗜血灵药。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体17 智8 感12 魅8",
                                                             "capTarget":  "力21/27（喝巨人药，否则17力+1+2=20）",
                                                             "feats":  "4级酒馆殴斗者(体+1) → 10级警觉",
                                                             "route":  "无活力药水时直接力8喝巨人药把体质点到17+1酒馆=18体+警觉！"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力17 敏14 体16 智8 感10 魅8",
                                                           "capTarget":  "力22（17 + 1酒馆 + 2专长 + 2镜子）",
                                                           "feats":  "4级酒馆殴斗者(力+1) → 10级力量+2",
                                                           "route":  "无活力药只靠镜子也可达成 22 力，省巨人药。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Throwable_Pike",
                                                                     "MAG_ChargedLightning_Trident",
                                                                     "MAG_Fire_AlwaysDippedInFire_Greatsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor",
                                                                  "MAG_Violence_LowHP_Violence_Clothes"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Mobility_LowHP_Momentum_Ring",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Magic_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_Rage_TempHPOnExit_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_TerrainWalkers_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Kuotoa_Lightning_Spear",
                                                                     "MAG_SHA_SeluneBlessing_Spear",
                                                                     "MAG_Throwable_Pike"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Offensive_Cloth",
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_Barbarian_Magic_Armor_1"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Magic_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_BarbMonk_Cloth_Hat_A_1_Late",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheThorns_Trident",
                                                                     "MAG_PHB_DwarvenThrower_Warhammer",
                                                                     "MAG_Throwable_Pike"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_TheBulwark_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Barbarian_BoneSpike_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Magic_Gloves",
                                                                   "MAG_Barbarian_BoneSpike_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Barbarian_BoneSpike_Shoes",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_EndGame_Metal_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Hat_Barbarian_Hide",
                                                                 "MAG_Barbarian_BoneSpike_Helmet",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "eb_sorlock",
                       "tier":  "T1",
                       "category":  "法系核爆",
                       "name":  "魔能爆机枪 (2旧日锁/6术/4冠军)",
                       "classHints":  [
                                          "邪术师",
                                          "术士",
                                          "战士"
                                      ],
                       "subHints":  [
                                        "旧日支配者",
                                        "冠军勇士"
                                    ],
                       "role":  "零法术位消耗的纯力场远程炮台：威能长袍+苦痛魔爆+暴击散件+瞬发/动作如潮，极简无脑爽玩首选",
                       "progression":  "1-2级旧日支配者（苦痛+击退魔爆+暴击恐惧）→ 3-8级术士（成双/瞬发超魔）→ 9-12级冠军战士（动作如潮+暴击-1+盾牌）",
                       "abilityStats":  "力8 敏16 体14 智8 感10 魅17（无头皮改16魅16体）",
                       "feats":  "法术狙击(暴击-1) / 魅力+2",
                       "elixir":  "恶毒灵药 / 嗜血灵药",
                       "coreSlots":  [
                                         "chest",
                                         "head",
                                         "gloves",
                                         "mainhand"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  3,
                                              "stat":  "魅力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  3,
                                              "stat":  "魅力+3 (诞辰帽后轻松22~24)"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T1（2级起苦痛魔爆射程+击退地形杀极稳）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "T0（永远只按魔能爆，距离远不耗资源）",
                                         "tacticianNote":  "在硬核及以下难度，魔能爆可反复触发闪电充能与多种附伤导致总伤翻倍"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "魅力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏16 体14 智8 感10 魅17",
                                                          "capTarget":  "魅22~23（17 + 1头皮 + 2专长 + 2~3镜子；带《诞辰之帽》可24）",
                                                          "feats":  "6级法术狙击 → 12级魅力+2",
                                                          "route":  "威能长袍与苦痛魔爆让每一束魔爆吃两次魅力加成，头皮与镜子收益翻倍。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                             "capTarget":  "魅18~20（16 + 2专长 + 诞辰帽20）",
                                                             "feats":  "6级魅力+2 → 12级法术狙击",
                                                             "route":  "无头皮和镜子直接 16 魅起手，靠《诞辰之帽》(+2魅)照样轻松上 20 魅！"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                           "capTarget":  "魅20~22（16 + 2专长 + 2镜子 + 诞辰帽）",
                                                           "feats":  "6级魅力+2 → 12级法术狙击",
                                                           "route":  "不抢头皮第3幕照样 20~22 魅毕业。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_ChargedLightning_Resistance_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "ORI_Wyll_Infernal_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_CQCaster_CloseRangedSpellMastery_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_ElementalGish_CantripBooster_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "ARM_CircletOfBlasting"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "ORI_Wyll_Infernal_Rapier"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MAG_OfArcanicAssault_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_CQCaster_CloseRangedSpellMastery_Gloves",
                                                                   "MAG_FlamingFist_BattleWizardGloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_CriticalBoostWhileObscured_Helmet",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "UNI_DarkJusticiar_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_WYR_Hellrider_Longbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_Duergar_Sword_KingsKnife"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_WYR_Orin_Bhaalist_Dagger",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_OfArcanicDefense_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Critical_Force_Gloves",
                                                                   "MAG_Arcanist_Gloves",
                                                                   "MAG_Warlock_Quickened_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_GleamingSorcery_Hat",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_EndGameCaster_Hood"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "tank_paladin",
                       "tier":  "T1",
                       "category":  "辅助功能",
                       "name":  "古贤守护圣卫帕 (7古贤/5剑舞)",
                       "classHints":  [
                                          "圣武士"
                                      ],
                       "subHints":  [
                                        "古贤之誓"
                                    ],
                       "role":  "7级古贤法术伤害减半光环 + 6级全队+5豁免光环，搭配高AC重甲盾牌专治名誉高难法系Boss团灭点",
                       "progression":  "1-7级古贤圣武士（守护+法术减半双光环）→ 8-12级补5级剑舞诗人或5级术士拿加速与高环至圣斩",
                       "abilityStats":  "力16（或1咒剑纯魅）敏10 体16 智8 感8 魅16",
                       "feats":  "凶蛮打手 / 魅力+2",
                       "elixir":  "警觉灵药 / 巨人力量药",
                       "coreSlots":  [
                                         "chest",
                                         "offhand",
                                         "head",
                                         "boots"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "astarion_str",
                                              "priority":  2,
                                              "stat":  "力量+2"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "魅力+2"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T1",
                                         "act1Tier":  "T1",
                                         "soloTier":  "T2",
                                         "lazyTier":  "T1",
                                         "tacticianNote":  "最不吃核心争抢装的保底前排"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "魅力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  false,
                                                      "astarionStr":  true,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力16 敏10 体16 智8 感8 魅16",
                                                          "capTarget":  "力18(活力药+2) + 魅20(16+2+2)",
                                                          "feats":  "4级凶蛮打手 → 11级魅力+2",
                                                          "route":  "双16偶数起手不抢头皮，吃活力药与镜子双属性成型。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力16 敏10 体16 智8 感8 魅16",
                                                             "capTarget":  "力16(或喝巨人药21/27) + 魅18",
                                                             "feats":  "4级魅力+2 → 11级警觉/凶蛮",
                                                             "route":  "天生双16偶属性起点，完全不依赖任何永久增益。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力16 敏10 体16 智8 感8 魅16",
                                                           "capTarget":  "魅20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级凶蛮打手 → 11级魅力+2",
                                                           "route":  "16魅靠专长+镜子稳20，光环直接+5！"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "CRE_BloodOfLathander",
                                                                     "UND_SwordInStone",
                                                                     "MAG_Radiant_Radiating_Hammer"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UNI_MassHealRing",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_LowHP_TemporaryHP_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                              ],
                                                    "ring2":  [
                                                                  "UNI_MassHealRing",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "UNI_UND_RingOfMindShielding"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Paladin_LayOnHandsSupport_Gloves",
                                                                   "DEN_HellridersPride",
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_TerrainWalkers_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_Healer_HPRestoration_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Paladin_SmiteSpellsSupport_Helmet",
                                                                 "MAG_Radiant_Radiating_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "CRE_BloodOfLathander",
                                                                     "MAG_BG_OfEasthaven_Defender_Flail",
                                                                     "MAG_Ketheric_Warhammer"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "TWN_BondedByLove_HusbandsRing"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_ZOC_ForceConduit_ChainMail",
                                                                  "MOO_Ketheric_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "MAG_OfSwordmaster_Gloves",
                                                                   "DEN_HellridersPride"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet",
                                                                   "MAG_Healer_HPRestoration_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Radiant_Radiating_Helmet",
                                                                 "MAG_Lesser_Infernal_Metal_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Cleric_Devotees_Mace",
                                                                     "MAG_RadiantLight_Morningstar",
                                                                     "MAG_Tyrrant_Warhammer"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_PHB_OfRegeneration_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_Steadfast_Shield",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGame_Plate_Armor",
                                                                  "MAG_Infernal_Plate_Armor",
                                                                  "MAG_OB_Paladin_DeathKnight_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_OfRevivify_Gloves",
                                                                   "MAG_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "MAG_Infernal_Metal_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Radiant_CrusaderMantle_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_LegendaryEvasion_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_WYRM_OfBalduran_Helmet",
                                                                 "MAG_Infernal_Metal_Helmet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "arcane_archer",
                       "tier":  "T2",
                       "category":  "物理远程",
                       "name":  "纯职奥术射手 (12奥术射手)",
                       "classHints":  [
                                          "战士"
                                      ],
                       "subHints":  [
                                        "奥术射手"
                                    ],
                       "role":  "Patch 8 新子职：1-8级极强，秘法射击无需消耗品即可放逐/贯穿控场；12级上限被带「多靶/屠戮箭」的常规弓战超越",
                       "progression":  "1-12级奥术射手战士（3级放逐箭+爆裂箭+暗影箭，7级弧线折射，11级三打）",
                       "abilityStats":  "力8 敏17 体14 智16 感10 魅8（无头皮改16敏16智）",
                       "feats":  "神射手 / 敏捷+2 / 警觉 / 智力+2",
                       "elixir":  "嗜血灵药 / 巨人力量药",
                       "coreSlots":  [
                                         "ranged",
                                         "head",
                                         "gloves"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  1,
                                              "stat":  "敏捷+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "敏捷+2"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T2",
                                         "act1Tier":  "T0~T1（3级解锁放逐箭+贯穿箭，前中期极强）",
                                         "soloTier":  "T1",
                                         "lazyTier":  "T0（不用商店刷特殊箭，技能箭矢短休全满）",
                                         "tacticianNote":  "嫌买多靶/屠戮箭太烦的玩家可直接用奥术射手替代11/1弓战"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "敏捷",
                                        "dumpStrElixir":  true,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏17 体14 智16 感10 魅8",
                                                          "capTarget":  "敏22（17 + 1头皮 + 2专长 + 2镜子），第4专长点智力+2",
                                                          "feats":  "4级神射手 → 6级敏捷+2 → 8级警觉 → 12级智力+2",
                                                          "route":  "纯战4专长，拿头皮可达22敏+18智双高属性。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体14 智16 感10 魅8",
                                                             "capTarget":  "敏20（16 + 2专长 + 2专长），靠奥术敏锐帽补DC",
                                                             "feats":  "4级神射手 → 6级敏捷+2 → 8级敏捷+2 → 12级警觉",
                                                             "route":  "不抢头皮也能靠4专长拉满 20 敏，DC靠奥术敏锐头盔+10补足。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏16 体14 智16 感10 魅8",
                                                           "capTarget":  "敏20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级神射手 → 6级敏捷+2 → 8级警觉 → 12级智力+2",
                                                           "route":  "无头皮只拿第3幕镜子即可达成 20 敏+18 智+警觉。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Harold_HeavyCrossbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_StrongString_Longbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_Duergar_ShortswordOfFirstBlood"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "MAG_Gish_ArcaneSynergy_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Gish_WeaknessBranding_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "FOR_OgresForHire_HeadbandOfIntellect",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Psychic_MentalOverload_Ring",
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UND_StrengthChair_Leg"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Druid_Late_Hide_Armor_2"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_Fighter_ActionSurge_AttackBonus_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_ofMarksmanship_Hat",
                                                                 "FOR_OgresForHire_HeadbandOfIntellect"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_TheVictory_Longbow",
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_StrongString_Longbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UNI_Cazador_RitualDagger"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UND_StrengthChair_Leg"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_EndGame_StuddedLeather_Armor",
                                                                  "MAG_Bhaalist_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Critical_Force_Gloves",
                                                                   "MAG_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Infernal_Metal_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "hunter_ranger",
                       "tier":  "T2",
                       "category":  "物理远程",
                       "name":  "11级猎人游侠 (11猎人/1战争牧)",
                       "classHints":  [
                                          "游侠",
                                          "牧师"
                                      ],
                       "subHints":  [
                                        "猎人"
                                    ],
                       "role":  "大器晚成清杂之王：11级解锁AOE武器战技《齐射》《旋风斩》配合黑洞聚怪+巴尔甲，清杂速度T0，前10级坐牢",
                       "progression":  "1-10级建议先玩幽追刺客，11级在守墓人洗回猎人拿《齐射》《旋风斩》→ 12级战争牧师",
                       "abilityStats":  "力8 敏17 体14 智8 感16 魅10（无头皮改16敏16体）",
                       "feats":  "神射手 / 敏捷+2",
                       "elixir":  "嗜血灵药 / 巨人力量药",
                       "coreSlots":  [
                                         "ranged",
                                         "chest",
                                         "gloves"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  1,
                                              "stat":  "敏捷+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "敏捷+2"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T2",
                                         "act1Tier":  "T3（前10级坐牢，11级前请用幽追过渡！）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "较高（齐射自带无限AOE箭头）",
                                         "tacticianNote":  "搭配「觉醒」附赠黑洞聚怪，齐射一轮清空堆叠杂兵"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "敏捷",
                                        "dumpStrElixir":  true,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏17 体14 智8 感16 魅10",
                                                          "capTarget":  "敏22（17 + 1头皮 + 2专长 + 2镜子）",
                                                          "feats":  "4级神射手 → 8级敏捷+2",
                                                          "route":  "头皮通常让给诗弓，给猎人可达22敏。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏16 体16 智8 感14 魅10",
                                                             "capTarget":  "敏18（16 + 2专长）",
                                                             "feats":  "4级神射手 → 8级敏捷+2",
                                                             "route":  "无头皮用16敏起手，多余点数补16体质。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏16 体16 智8 感14 魅10",
                                                           "capTarget":  "敏20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级神射手 → 8级敏捷+2",
                                                           "route":  "无头皮仅靠镜子16→18→20敏毕业。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_Duergar_ShortswordOfFirstBlood"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_TheHunters_Dagger"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_PHB_OfThievery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Gish_WeaknessBranding_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "UND_ShadowOfMenzoberranzan",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_Orthon_Hellfire_HandCrossbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_Shadow_Shortsword"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Harpers_ArmorOfShadows"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "SHA_JusticiarArmor_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "MAG_Acrobat_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Gish_WeaknessBranding_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_CriticalBoostWhileObscured_Helmet",
                                                                 "MAG_ofMarksmanship_Hat",
                                                                 "MAG_BonusAttack_AgainstMarked_Circlet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_TheVictory_Longbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Vicious_Dagger",
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_TheCrimson_Shortsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_WYR_Orin_Bhaalist_Dagger"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_EndGame_StuddedLeather_Armor",
                                                                  "MAG_Bhaalist_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Critical_Force_Gloves",
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Stalker_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "MAG_EndGame_Metal_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_ofGreaterHealth_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_Bhaalist_Hat"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "bm_fighter",
                       "tier":  "T2",
                       "category":  "前排爆发",
                       "name":  "纯战师 / 风流剑客 (12战师 或 8战4风流)",
                       "classHints":  [
                                          "战士",
                                          "游荡者"
                                      ],
                       "subHints":  [
                                        "战斗大师",
                                        "浪客"
                                    ],
                       "role":  "传统重甲大剑猛男（8战4风流剑客提供无条件偷袭+缴械嘲讽）；简单稳健不挑吃喝，上限被轰雷咒法战与剑咏帕超越",
                       "progression":  "1-12级战斗大师战士（3/6/8/12四专长，11级三打）；或8战师+4风流剑客（偷袭+附赠甩腕假二打）",
                       "abilityStats":  "力17 敏14 体16 智8 感10 魅8（无活力药改16力或喝巨人药）",
                       "feats":  "巨武器大师 / 凶蛮打手 / 警觉 / 力量+2",
                       "elixir":  "嗜血灵药 / 云巨人力量药",
                       "coreSlots":  [
                                         "mainhand",
                                         "chest",
                                         "gloves",
                                         "head"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "astarion_str",
                                              "priority":  2,
                                              "stat":  "力量+2 (永久)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "力量+2"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T2",
                                         "act1Tier":  "T1（1-4级风流剑客附赠甩腕+偷袭极强，5级战师二打稳健）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "T0（不耗法术位重甲厚血，短休回动作如潮）",
                                         "tacticianNote":  "适合不想刷药水或研究复杂触发的新手稳通荣誉"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "力量",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  false,
                                                      "astarionStr":  true,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力17 敏14 体16 智8 感10 魅8",
                                                          "capTarget":  "力24（17 + 1重甲大师 + 2活力药 + 2专长 + 2镜子）",
                                                          "feats":  "4级巨武器大师 → 6级重甲大师(力+1) → 8级力量+2 → 12级警觉",
                                                          "route":  "拿了活力药+2配合重甲大师与专长直达24满力！"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力16 敏14 体16 智8 感12 魅8",
                                                             "capTarget":  "力20（16 + 2专长 + 2专长，战士4专长补满）",
                                                             "feats":  "4级巨武器大师 → 6级力量+2 → 8级力量+2 → 12级警觉",
                                                             "route":  "无活力药与镜子也能靠战士独有的 4 个专长稳稳堆到 20 力+巨武器+警觉！"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力16 敏14 体16 智8 感12 魅8",
                                                           "capTarget":  "力22（16 + 2 + 2 + 2镜子）",
                                                           "feats":  "4级巨武器大师 → 6级力量+2 → 8级凶蛮打手 → 12级警觉",
                                                           "route":  "无活力药有镜子时直接 16+2+2=20 力，省1个专长兼顾凶蛮打手与警觉。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_GreaterSilver_Greatsword",
                                                                     "MAG_Githborn_Mindcrusher_Greatsword",
                                                                     "MAG_Fire_AlwaysDippedInFire_Greatsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "MAG_Gish_ArcaneSynergy_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_TerrainWalkers_Boots",
                                                                  "MAG_Violence_ViolenceOnDash_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_PoR_OfVigilance_Halberd",
                                                                     "MAG_Githborn_Mindcrusher_Greatsword",
                                                                     "MAG_BG_DragonsBreath_Glaive"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MOO_Ketheric_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_ZOC_ForceConduit_ChainMail"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Fighter_ActionSurge_AttackBonus_Gloves",
                                                                   "MAG_OfAutomaton_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "MAG_TerrainWalkers_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "UNI_DarkJusticiar_Helmet",
                                                                 "MAG_BarbMonk_Cloth_Hat_A_1_Late"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_TheVictory_Longbow",
                                                                   "MAG_DeadShot_Longbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Giantslayer_Greatsword",
                                                                     "MAG_GreaterSilver_Greatsword",
                                                                     "MAG_BG_Sarevok_OfChaos_Greatsword"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "offhand":  [

                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGame_Plate_Armor",
                                                                  "MAG_Infernal_Plate_Armor",
                                                                  "MAG_Bhaalist_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "UNI_ARM_OfGiantHillStrength_Gloves",
                                                                   "MAG_OfWarMaster_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "MAG_Githborn_PsionicMovement_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_WYRM_OfBalduran_Helmet",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_Infernal_Metal_Helmet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "missile_wizard",
                       "tier":  "T2",
                       "category":  "法系核爆",
                       "name":  "飞弹塑能法 (12塑能/10法)",
                       "classHints":  [
                                          "法师"
                                      ],
                       "subHints":  [
                                        "塑能学派",
                                        "预言学派"
                                    ],
                       "role":  "10级强效塑能每发飞弹+智力伤且100%必中点杀，但前9级输出偏弱、后期缺风暴牧满伤乘区，定位为稳健 T2 补伤手",
                       "progression":  "1-12级塑能学派法师（10级强效塑能质变，11-12级拿6环位+第3专长）",
                       "abilityStats":  "力8 敏16 体14 智17 感10 魅8（无头皮改16智16体）",
                       "feats":  "双持客（法术火花+玛科赫什基/狂想曲）/ 智力+2 / 警觉",
                       "elixir":  "嗜血灵药 / 警觉灵药",
                       "coreSlots":  [
                                         "amulet",
                                         "mainhand",
                                         "ring1",
                                         "boots"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  1,
                                              "stat":  "智力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "智力+2 (达20)"
                                          },
                                          {
                                              "id":  "necromancy_thay",
                                              "priority":  3,
                                              "stat":  "食尸鬼召唤 + 豁免优势"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T2",
                                         "act1Tier":  "T3（前5级飞弹刮痧，建议1-5级先用控制/造水冰刃或转水电/剑咏）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "T1（必中零失手）",
                                         "tacticianNote":  "与《法术火花》《心灵火花》深度绑定，总爆发明显不如水电工/火龙术锁"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "智力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏16 体14 智17 感10 魅8",
                                                          "capTarget":  "智22（17 + 1头皮 + 2专长 + 2镜子）",
                                                          "feats":  "4级双持客 → 8级智力+2 → 12级警觉",
                                                          "route":  "头皮优先级低于剑咏法拉丁与诗弓，队伍有富余才给法师。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智16 感10 魅8",
                                                             "capTarget":  "智20（16 + 2专长 + 2专长）",
                                                             "feats":  "4级双持客 → 8级智力+2 → 12级智力+2",
                                                             "route":  "无头皮和镜子改 16 智起手，靠 12 级纯法 3 专长依然凑齐双持客 + 20 智。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智16 感10 魅8",
                                                           "capTarget":  "智20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级双持客 → 8级智力+2 → 12级警觉",
                                                           "route":  "不抢头皮靠8级智力+2与第3幕镜子稳定20智+12级警觉。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "UNI_Bow_SpellslotRecharge",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff",
                                                                     "UND_SwordInStone"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingArcana",
                                                                  "UND_Tower_RingLight"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_SwordInStone",
                                                                    "MAG_BasicEnchanted_Quarterstaff"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "UNI_RobeOfSummer",
                                                                  "FOR_SpiderQueen_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_Tower_RingArcana",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "UNI_UND_RingOfMindShielding",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_CQCaster_CloseRangedSpellMastery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "UND_Tower_BootsFeatherFall"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "UND_SocietyOfBrilliance_MagicMissileNecklace",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_ChargedLightning_TempHP_Helmet",
                                                                 "ARM_CircletOfBlasting"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_MagicMissile_HandCrossbow",
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "UND_SwordInStone",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "UND_SwordInStone",
                                                                    "ORI_Wyll_Infernal_Rapier",
                                                                    "MAG_BasicEnchanted_Quarterstaff"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MAG_OfArcanicAssault_Robe",
                                                                  "MAG_CQCaster_GainArcaneChargeOnDamaged_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_Radiant_RadiatingOrb_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_CQCaster_ArcaneChargeAfterDash_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "UND_SocietyOfBrilliance_MagicMissileNecklace",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat",
                                                                 "MAG_CQCaster_SpellDCBonusWhileThreatened_Circlet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_MagicMissile_HandCrossbow",
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_OfSpellPower_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_ChargedLightning_Quarterstaff",
                                                                    "UND_SwordInStone"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_OfArcanicDefense_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_OfFeywildSparks_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_Warlock_Twinned_Gloves",
                                                                   "MAG_Warlock_Quickened_Gloves",
                                                                   "MAG_Radiant_RadiatingOrb_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "UND_SocietyOfBrilliance_MagicMissileNecklace",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_OfSharpCaster_Hat",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "frost_sorc",
                       "tier":  "T2",
                       "category":  "法系核爆",
                       "name":  "冰冻易伤白龙术 (12白龙术)",
                       "classHints":  [
                                          "术士"
                                      ],
                       "subHints":  [
                                        "龙族血脉"
                                    ],
                       "role":  "悼霜+潮湿+白龙戏法冻结全场滑倒控场，但因缺风暴牧满伤乘区上限低于水电工（建议中后期挂2风暴牧转水电工升T0）",
                       "progression":  "1-12级白龙脉术士（孪生冷冻射线+雪花迸射冰面滑倒）",
                       "abilityStats":  "力8 敏16 体14 智8 感10 魅17（无头皮改16魅）",
                       "feats":  "双持客（悼霜+玛科赫什基）/ 魅力+2 / 警觉",
                       "elixir":  "嗜血灵药 / 警觉灵药",
                       "coreSlots":  [
                                         "mainhand",
                                         "ring1",
                                         "gloves",
                                         "amulet"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  1,
                                              "stat":  "魅力+1 (17→18)"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  2,
                                              "stat":  "魅力+2"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T2",
                                         "act1Tier":  "T2",
                                         "soloTier":  "T2",
                                         "lazyTier":  "T1（孪生冷冻射线省蓝又能制造大片冰面）",
                                         "tacticianNote":  "挂 2 级风暴牧转水电工即可享受满伤乘区升级 T0"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "魅力",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏16 体14 智8 感10 魅17",
                                                          "capTarget":  "魅22（17 + 1头皮 + 2专长 + 2镜子）",
                                                          "feats":  "4级双持客 → 8级魅力+2 → 12级警觉",
                                                          "route":  "标准 17+1+2+2=22 魅（诞辰帽24）。"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                             "capTarget":  "魅20（16 + 2专长 + 2专长）",
                                                             "feats":  "4级双持客 → 8级魅力+2 → 12级魅力+2",
                                                             "route":  "无头皮靠 12 级 3 专长+诞辰帽也能达 22 魅。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感12 魅16",
                                                           "capTarget":  "魅20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级双持客 → 8级魅力+2 → 12级警觉",
                                                           "route":  "不抢头皮第3幕靠镜子满20魅。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_ChargedLightning_Resistance_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_BasicEnchanted_Quarterstaff",
                                                                    "MAG_ChargedLightning_Quarterstaff"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "UNI_RobeOfSummer",
                                                                  "FOR_SpiderQueen_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Frost_GenerateFrostOnDamage_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_CQCaster_CloseRangedSpellMastery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Frost_IceSurfaceProneImmunity_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "ARM_CircletOfBlasting",
                                                                 "MAG_ChargedLightning_TempHP_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Frost_GenerateSurfaceOnColdDamage_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_ChargedLightning_Quarterstaff",
                                                                    "MAG_BasicEnchanted_Quarterstaff"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_Frost_GenerateFrostOnDamage_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Radiant_RadiatingOrb_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Frost_GenerateFrostOnDamage_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_CQCaster_CloseRangedSpellMastery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Frost_IceSurfaceProneImmunity_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Frost_Frostbite_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Frost_GenerateFrostOnStatusApply_Hat",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_Frost_GenerateSurfaceOnColdDamage_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                    "MAG_Frost_Offhand_Dagger",
                                                                    "UNI_Cazador_RitualDagger"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_Frost_GenerateFrostOnDamage_Robe"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_OfFeywildSparks_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Frost_GenerateFrostOnDamage_Gloves",
                                                                   "MAG_Warlock_Twinned_Gloves",
                                                                   "MAG_Warlock_Quickened_Gloves",
                                                                   "MAG_Arcanist_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Frost_IceSurfaceProneImmunity_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_Frost_GenerateFrostOnStatusApply_Hat",
                                                                 "MAG_GleamingSorcery_Hat"
                                                             ]
                                                }
                                  }
                   },
                   {
                       "id":  "moon_spore_druid",
                       "tier":  "T2",
                       "category":  "辅助功能",
                       "name":  "12月亮德鲁伊 / 死亡牧亡灵海",
                       "classHints":  [
                                          "德鲁伊",
                                          "牧师"
                                      ],
                       "subHints":  [
                                        "月亮结社",
                                        "孢子结社",
                                        "死亡领域"
                                    ],
                       "role":  "全队完全不抢热门装备的保底万金油：三条血容错+元素执政官配酒馆殴斗；荣誉模式酒馆附伤修复后，输出上限低于T0/T1菜刀",
                       "progression":  "1-12级月亮德鲁伊（10级元素执政官质变）；或 12死亡牧/6死灵法6孢子德 玩圣水易伤亡灵海",
                       "abilityStats":  "月德变身期间覆盖物理属性！起手 力8 敏14 体16 智8 感17 魅10（只重感知与精神属性）",
                       "feats":  "酒馆殴斗者 / 警觉 / 感知+2",
                       "elixir":  "警觉灵药 / 嗜血灵药",
                       "coreSlots":  [
                                         "chest",
                                         "head",
                                         "ring1"
                                     ],
                       "permaNeeds":  [
                                          {
                                              "id":  "hag_hair",
                                              "priority":  1,
                                              "stat":  "感知+1"
                                          },
                                          {
                                              "id":  "mirror_of_loss",
                                              "priority":  1,
                                              "stat":  "感知+2"
                                          }
                                      ],
                       "scenarios":  {
                                         "endgameTier":  "T2",
                                         "act1Tier":  "T1（2级月德熊形态前3级坦度极高）",
                                         "soloTier":  "T2",
                                         "lazyTier":  "T0（变身枭熊直接碾过去，不抢任何装备）",
                                         "tacticianNote":  "硬核模式下月德土元素形态+酒馆殴斗享受额外附伤加成更强"
                                     },
                       "permCalc":  {
                                        "primaryStat":  "感知",
                                        "dumpStrElixir":  false,
                                        "wants":  {
                                                      "hagHair":  true,
                                                      "astarionStr":  false,
                                                      "mirror":  true
                                                  },
                                        "withPerma":  {
                                                          "startStats":  "力8 敏14 体16 智8 感17 魅10",
                                                          "capTarget":  "感22（感知主要服务变身外法术）",
                                                          "feats":  "4级酒馆殴斗者(体+1) → 8级警觉 → 12级感知+2",
                                                          "route":  "别把稀缺鬼婆头皮给月德，让给主C！"
                                                      },
                                        "withoutPerma":  {
                                                             "startStats":  "力8 敏14 体16 智8 感16 魅10",
                                                             "capTarget":  "感18（16 + 2专长），酒馆+枭熊零吃属性",
                                                             "feats":  "4级酒馆殴斗者(体+1) → 8级警觉 → 12级感知+2",
                                                             "route":  "全队最不需要永久增益的职业！直接16感起手，3条血量变身即无敌。"
                                                         },
                                        "mirrorOnly":  {
                                                           "startStats":  "力8 敏14 体16 智8 感16 魅10",
                                                           "capTarget":  "感20（16 + 2专长 + 2镜子）",
                                                           "feats":  "4级酒馆殴斗者(体+1) → 8级警觉 → 12级感知+2",
                                                           "route":  "不抢头皮，第3幕顺手拿镜子+2补到20感即可。"
                                                       }
                                    },
                       "stages":  {
                                      "Act 1":  {
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "DEN_FaithwardenStaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff",
                                                                     "UND_Tower_StaffBlessMystra"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ShapeshiftersBurgeon_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_WoodWoad_Nature_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_Safeguard_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Druid_Magic_Hide_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "UNI_RobeOfSummer"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Zhentarim_Demonspirit_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_TerrainWalkers_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "cloak":  [

                                                              ],
                                                    "amulet":  [
                                                                   "DEN_BearReward_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "MAG_Healer_HPRestoration_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_OfTheShapeshifter_Mask",
                                                                 "UNI_Druid_Helmet_Circlet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ]
                                                },
                                      "Act 2":  {
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_HAV_Sylvan_Scimitar",
                                                                     "MAG_BasicEnchanted_Quarterstaff",
                                                                     "ORI_Wyll_Infernal_Rapier"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ShapeshiftersBurgeon_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_Druid_Ironvine_Shield",
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Druid_Late_Hide_Armor_1",
                                                                  "MAG_Druid_Late_Hide_Armor_2",
                                                                  "MAG_CKM_SerpenScale_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Zhentarim_Demonspirit_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_TerrainWalkers_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "UNI_Druid_Helmet_Circlet",
                                                                 "MAG_Radiant_Radiating_Helmet"
                                                             ]
                                                },
                                      "Act 3":  {
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "mainhand":  [
                                                                     "MAG_GreaterNecromancy_Staff",
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_OfSpellPower_Quarterstaff"
                                                                 ],
                                                    "ring1":  [
                                                                  "MAG_ShapeshiftersBurgeon_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "offhand":  [
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "chest":  [
                                                                  "MAG_Druid_Moon_Magic_Leather_Armor",
                                                                  "MAG_Druid_Spore_Magic_Leather_Armor",
                                                                  "MAG_Druid_Land_Magic_Leather_Armor"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_OfUndeadServant_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Zhentarim_Demonspirit_Gloves",
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Infernal_Metal_Boots"
                                                              ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "amulet":  [
                                                                   "SCE_KhalidsGift",
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet"
                                                               ],
                                                    "head":  [
                                                                 "MAG_Druid_Wildshape_Hat",
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ]
                                                }
                                  }
                   }
               ],
    "twoHandedIds":  [
                         "MAG_Fire_AlwaysDippedInFire_Greatsword",
                         "DEN_HalsinBlade",
                         "MAG_Hunting_Shortbow",
                         "UNI_SuperheavyWeapon",
                         "FOR_IncompleteMasterwork_SussurGreatsword",
                         "MAG_BG_Harold_HeavyCrossbow",
                         "PLA_WPN_SwordOfJustice",
                         "MAG_Mobility_ExplosionOnJump_Maul",
                         "MAG_ChargedLightning_Longbow",
                         "MAG_TheWoundSeeker_Greatsword",
                         "MAG_Throwable_Pike",
                         "UNI_DoomHammer",
                         "MAG_MonsterSlayer_Glaive",
                         "UNI_Bow_SpellslotRecharge",
                         "MAG_Gandrel_UndeadSlayer_HeavyCrossbow",
                         "HAG_SwampedHero_OldFancyGreatsword",
                         "MAG_BG_OfTheBanshee_Bow",
                         "MAG_Colossal_Greatsword",
                         "WPN_Tower_AutomatonHalberd",
                         "MAG_MeleeDebuff_AttackDebuff2_OnDamage_HeavyCrossbow",
                         "MAG_Githborn_TelekineticBolt_HeavyCrossbow",
                         "MAG_ZOC_ForceConduit_Halberd",
                         "MAG_Githborn_Mindcrusher_Greatsword",
                         "MAG_BG_Harmonium_Halberd",
                         "MAG_PHB_Defender_Greataxe",
                         "TWN_RatCatcher",
                         "MAG_TWN_Brewery_Greatclub",
                         "MAG_Shadow_Blinding_Bow",
                         "MAG_Moonlight_Glaive",
                         "MAG_PoR_OfVigilance_Halberd",
                         "MAG_BG_DragonsBreath_Glaive",
                         "MAG_Poison_Greatclub",
                         "MAG_Giantslayer_Greatsword",
                         "MAG_WYRM_UndeadBane_GreatAxe",
                         "MAG_Finesse_Glaive",
                         "MAG_SpiritualStand_Greataxe",
                         "MAG_TheVictory_Longbow",
                         "MAG_GreaterSilver_Greatsword",
                         "MAG_LC_UndeadSlayer_Crossbow",
                         "MAG_WATCHER_Human_Greataxe",
                         "MAG_Infernal_Hellbeard_Halberd",
                         "MAG_Vicious_Shortbow",
                         "MAG_BG_Sarevok_OfChaos_Greatsword",
                         "MAG_TheDestroyer_Maul",
                         "MAG_Gortash_HeavyCrossbow",
                         "MAG_Force_Pike"
                     ]
};
