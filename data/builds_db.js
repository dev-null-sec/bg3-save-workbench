window.__BG3_BUILDS_DB__ = {
    "version":  "2.3",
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
                       "role":  "Patch 8 近战天花板：5环召唤《暗影刃(4d8心灵)》+《轰雷剑》+《共鸣石(心灵易伤)》+ 至圣斩一刀300+；作战主手为召唤武器，副手拿增益武器",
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
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "ARM_StuddedLeather_Body_Drow",
                                                                  "UNI_RobeOfSummer"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_Mobility_MomentumOnDash_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingArcana"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "ARM_DrunkGoblinRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_Duergar_ShortswordOfFirstBlood",
                                                                     "MAG_Bonded_Baneful_Shortsword",
                                                                     "MAG_OfRupture_Rapier"
                                                                 ],
                                                    "offhand":  [
                                                                    "FOR_IncompleteMasterwork_SussurDagger",
                                                                    "MAG_TheHunters_Dagger",
                                                                    "UND_Duergar_ShortswordOfFirstBlood"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Harpers_ArmorOfShadows",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_OfArcanicAssault_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Gish_ArcaneAcuity_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Evasive_Shoes",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Shadow_ShadowBlade_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword",
                                                                     "MAG_Shadow_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Shadow_Shortsword",
                                                                    "MAG_Slicing_Shortsword",
                                                                    "MAG_Duergar_Sword_KingsKnife"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_EndGame_StuddedLeather_Armor",
                                                                  "MAG_OfArcanicAssault_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_Gish_ArcaneAcuity_Gloves",
                                                                   "MAG_Stalker_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Evasive_Shoes",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_ofGreaterHealth_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Shadow_ShadowBlade_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_ArcaneSynergy_Ring",
                                                                  "MAG_ArcaneTrickster_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_TheCrimson_Shortsword",
                                                                     "MAG_PHB_OfLifestealing_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_OfSpeed_Scimitar",
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_Duergar_Sword_KingsKnife"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_TheVictory_Longbow",
                                                                   "MAG_Gortash_HeavyCrossbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Gish_ArcaneSynergy_Circlet",
                                                                   "MAG_Shadow_SpellDCBonusWhileObscured_Circlet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_BarbMonk_Defensive_Cloth",
                                                                    "GOB_DrowCommander_Leather_Armor"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_BG_OfDexterity_Gloves",
                                                                     "MAG_Thunder_Reverberation_Gloves",
                                                                     "UNI_ARM_OfDefense_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                    "MAG_Gish_TempHPWhileConcentrating_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_ElementalGish_CantripBooster_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                    "MAG_ElementalGish_ElementalInfusion_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Gish_ArcaneSynergy_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Duergar_Sword_KingsKnife",
                                                                       "UND_Duergar_ShortswordOfFirstBlood",
                                                                       "MAG_Bonded_Baneful_Shortsword"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_TheHunters_Dagger",
                                                                      "FOR_IncompleteMasterwork_SussurDagger",
                                                                      "UND_Duergar_ShortswordOfFirstBlood"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "UNI_Bow_SpellslotRecharge"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "半木精灵/高精灵(+移速/戏法)或吉斯洋基人 · 贵族/学者",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "剑咏5级前只有1打且血少，推荐前期先玩咒剑士(3级即得2d8暗影刃)过渡。",
                                                                    "cls":  "1-5级先用咒剑/战师开荒",
                                                                    "lv":  "Lv1–5 (过渡)"
                                                                },
                                                                {
                                                                    "pick":  "6级找守墓人洗点：6剑咏法出二打与3环槽；7-8补2级复仇/破誓帕拿至圣斩(保留全部施法位)。",
                                                                    "cls":  "1-6剑咏法师 → 7-8圣武士",
                                                                    "lv":  "Lv6–8 (洗点成型)"
                                                                },
                                                                {
                                                                    "pick":  "凑齐总计10级全施法者+2级半施法者=完整6环法术位！每天用5环位招4d8《暗影刃》，配成双/瞬发《轰雷剑》。",
                                                                    "cls":  "9-12补4级术士(白龙/风暴)",
                                                                    "lv":  "Lv9–12 (满配质变)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "奥秘",
                                                         "察觉(高防偷袭)",
                                                         "巧手(补位开锁)",
                                                         "体操/运动"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "双武器战斗(2级帕选防卫+1AC；若副手拿贝尔姆则不缺副手伤害)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "暗影刃(5环4d8常驻)",
                                                                                "护盾术",
                                                                                "迷踪步",
                                                                                "加速术",
                                                                                "法术反制",
                                                                                "镜影术"
                                                                            ],
                                                             "illithid":  [
                                                                              "灵能过载",
                                                                              "弱者淘汰(Cull the Weak)",
                                                                              "运气不佳(必暴击配至圣斩)",
                                                                              "心灵震爆"
                                                                          ],
                                                             "buildPicks":  "超魔：成双法术(轰雷剑/加速)、瞬发法术(附赠打轰雷剑/定身)、远距法术",
                                                             "cantrips":  [
                                                                              "轰雷剑 (核心联动)",
                                                                              "火焰箭",
                                                                              "法师之手",
                                                                              "次级幻影"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "若要利用装备法强/卷轴，确保最后1个兼职新职业是你想用的主属性（如高智就先帕/术再转法，或仅把法术位拿来至圣斩不靠法术DC）。免疫心灵伤的构装/机械怪需换穿刺武器或转纯伤害。",
                                                              "downgradeRule":  "未拿《共鸣石》或打机械/构装免疫怪时：切《地脉迷城之王》+《偷生之剑》走双持暴击；Act 1-5 没洗点前别硬玩低环剑咏直接用咒剑。",
                                                              "virtualSlotNote":  "⚠️ 实战主手是法术召唤的《暗影刃》(4d8心灵伤)，上面主手栏位填的实体匕首仅作过渡或未召刃时备用；第三幕副手放《贝尔姆》可用附赠动作再白嫖一次主手暗影刃斩击！",
                                                              "coreEngine":  "长休后先5环施放《暗影刃》(无专注、持续到长休)，包里随身携带第二幕夺心魔殖民地拿的《共鸣石》赋予周围心灵易伤。每刀触发《轰雷剑》+《凶蛮打手》重骰全套4d8暗影刃与至圣斩。"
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
                                                    "head":  [
                                                                 "MAG_Bard_HealingBardicInspiration_Hat",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "FOR_OgresForHire_HeadbandOfIntellect"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Bard_TempHP_Armor",
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "ARM_StuddedLeather_Body_Drow"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_Wondrous_Gloves",
                                                                   "UNI_ARM_OfArchery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "ARM_BootsOfSpeed"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "PLA_SmugglerRing",
                                                                  "ARM_DrunkGoblinRing",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_Duergar_ShortswordOfFirstBlood",
                                                                     "MAG_TheHunters_Dagger"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "FOR_IncompleteMasterwork_SussurDagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_ofMarksmanship_Hat",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Druid_Late_Hide_Armor_2"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_Wondrous_Gloves",
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_SwordInStone"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_MagicMissile_HandCrossbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ],
                                                    "rangedOff":  [
                                                                      "MAG_Orthon_Hellfire_HandCrossbow",
                                                                      "MAG_Fire_IncreasePiercingDamageToBurning_HandCrossbow",
                                                                      "WPN_HandCrossbow_1"
                                                                  ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_GleamingSorcery_Hat"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_EndGameCaster_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGame_StuddedLeather_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ArcaneTrickster_Ring",
                                                                  "MAG_RiskyAttack_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "UNI_Cazador_RitualDagger",
                                                                     "MAG_Duergar_Sword_KingsKnife"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_TheBulwark_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_TheVictory_Longbow",
                                                                   "MAG_DeadShot_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Bard_HealingBardicInspiration_Hat",
                                                                   "MAG_Gish_ArcaneSynergy_Circlet"
                                                               ],
                                                      "cloak":  [
                                                                    "UNI_DarkUrge_Bhaal_Cloak"
                                                                ],
                                                      "chest":  [
                                                                    "MAG_Bard_TempHP_Armor",
                                                                    "GOB_DrowCommander_Leather_Armor",
                                                                    "MAG_BarbMonk_Defensive_Cloth"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_BG_Wondrous_Gloves",
                                                                     "UNI_ARM_OfArchery_Gloves",
                                                                     "MAG_BG_OfDexterity_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_PHB_ofPower_Pearl_Amulet",
                                                                     "GOB_DrowCommander_Amulet",
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Gish_ArcaneSynergy_Ring",
                                                                    "PLA_SmugglerRing",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Duergar_Sword_KingsKnife",
                                                                       "UND_Duergar_ShortswordOfFirstBlood"
                                                                   ],
                                                      "offhand":  [
                                                                      "UND_StrengthChair_Leg",
                                                                      "FOR_IncompleteMasterwork_SussurDagger"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_StrongString_Longbow",
                                                                     "MAG_BG_OfTheBanshee_Bow",
                                                                     "MAG_BG_Harold_HeavyCrossbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "木精灵/半高精灵(拿盾熟练+移速) · 街头流浪儿/演艺人员",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "3级选剑舞+双武器战斗风格；4级专长神射手；6级拿二打(1发挥砍华舞=射2箭=叠4层敏锐)。",
                                                                    "cls":  "1-6剑舞学院吟游诗人",
                                                                    "lv":  "Lv1–6 (剑舞开荒)"
                                                                },
                                                                {
                                                                    "pick":  "⚠️ 7级找守墓人洗点！1级必须用战士开局拿体质豁免熟练+箭术(+2命中)+全护甲盾牌；8级挂1法抄《加速术》《护盾术》《水元素》。",
                                                                    "cls":  "1级战士开卡 → 2-7剑舞 → 8法师",
                                                                    "lv":  "Lv7–8 (关键洗点)"
                                                                },
                                                                {
                                                                    "pick":  "10级吟游诗人解锁《魔法秘密》，必偷《命令术》(不吃专注群控)与《法术反制》/《放逐斩》。",
                                                                    "cls":  "9-12补满10级剑舞诗人",
                                                                    "lv":  "Lv9–12 (10/1/1完结)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "游说(专精·队长嘴炮)",
                                                         "巧手(专精·全队开锁)",
                                                         "察觉",
                                                         "隐匿"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "诗人3级选双武器；洗点1级战士必选「箭术 (+2命中)」",
                                                             "secrets":  [
                                                                             "命令术 (核心不消耗专注硬控)",
                                                                             "法术反制 (保护全队)"
                                                                         ],
                                                             "coreSpells":  [
                                                                                "护盾术(1法抄)",
                                                                                "大步奔行",
                                                                                "云雾术/妖火",
                                                                                "人类定身术",
                                                                                "怪物定身术",
                                                                                "迷踪步(卷/法)"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "黑洞(聚怪群控)",
                                                                              "灵能反冲"
                                                                          ],
                                                             "buildPicks":  "华舞必选：远程挥砍华舞(一箭射双目标)、防御华舞(+4AC)",
                                                             "cantrips":  [
                                                                              "魔能恶语",
                                                                              "法师之手",
                                                                              "次级幻影"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 最后1个新兼职决定卷轴/奥术协同属性！1战士→1法师→剑舞，最后新职业若为诗人则看魅力；若7级先8诗人后1法师，最后新职业变成法师会导致装备吃智力！务必「1战士 → 2法师 → 3-12诗人」。",
                                                              "downgradeRule":  "不刷力量药时副手焊死《山丘巨人力量短棒》；若已把《泰坦弦弓》让给弓战，本BD可改拿《地狱火手弩》+《从未射失》双持手弩，或第三幕换《致命一击》。",
                                                              "virtualSlotNote":  "开荒 1-6 级诗人无盾牌熟练度（人类/半精灵除外），因此 Act 1 副手推《力量短棒》+主手轻型短剑，7级洗点1战士开局后才换《哨兵盾牌》。",
                                                              "coreEngine":  "副手《山丘巨人力量短棒》(或喝力量药)把力量拉到19/27喂满《泰坦弦弓》力量加伤；主动作射两轮《挥砍华舞》叠出 8-10 层《奥术敏锐》后，靠《神秘无赖头箍》直接用附赠动作放 100% 必中的《人类定身术》或《命令术》。"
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
                                                                 "UND_ShadowOfMenzoberranzan"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "ARM_StuddedLeather_Body_Drow",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_Wondrous_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "ARM_BootsOfSpeed"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "DEN_HarpyMeal_NestRing",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "ARM_DrunkGoblinRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_Duergar_ShortswordOfFirstBlood",
                                                                     "UND_SwordInStone"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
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
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                   "UND_ShadowOfMenzoberranzan"
                                                               ],
                                                      "cloak":  [
                                                                    "UNI_DarkUrge_Bhaal_Cloak"
                                                                ],
                                                      "chest":  [
                                                                    "GOB_DrowCommander_Leather_Armor",
                                                                    "ARM_StuddedLeather_Body_Drow",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                                ],
                                                      "gloves":  [
                                                                     "UNI_ARM_OfArchery_Gloves",
                                                                     "MAG_BG_Wondrous_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Mobility_MomentumOnDash_Boots",
                                                                    "ARM_BootsOfSpeed"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "PLA_SmugglerRing",
                                                                    "DEN_HarpyMeal_NestRing",
                                                                    "UND_SocietyOfBrilliance_DarkvisionRing"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "ARM_DrunkGoblinRing"
                                                                ],
                                                      "mainhand":  [
                                                                       "UND_Duergar_ShortswordOfFirstBlood",
                                                                       "UND_SwordInStone"
                                                                   ],
                                                      "offhand":  [
                                                                      "UND_StrengthChair_Leg",
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_StrongString_Longbow",
                                                                     "MAG_BG_Harold_HeavyCrossbow",
                                                                     "MAG_BG_OfTheBanshee_Bow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "半兽人(残暴重击配巴尔甲)/木精灵 · 士兵/异乡人",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "1级选箭术(+2命中)；4级神射手、6级敏捷+2、8级警觉；战师必选精准/摔绊/缴械；11级解锁一动作三箭，射《多靶箭》直接毁灭屏幕。",
                                                                    "cls":  "1-11战斗大师/冠军战士",
                                                                    "lv":  "Lv1–11 (纯粹三打)"
                                                                },
                                                                {
                                                                    "pick":  "拿「战争神恩」：每次长休3充能，用附赠动作再白射1发特效箭，配动作如潮首回合保底 7-10 箭。",
                                                                    "cls":  "12级兼职1级战争牧师",
                                                                    "lv":  "Lv12 (神恩四打)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "运动",
                                                         "察觉",
                                                         "生存",
                                                         "威吓"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "箭术 (+2攻击掷骰)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "祝福术(1牧)",
                                                                                "庇护术",
                                                                                "造水术(1牧)"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "黑洞",
                                                                              "致命一击(全队穿刺)"
                                                                          ],
                                                             "buildPicks":  "战师战技：精准攻击(抵消神射手-5命中)、摔绊攻击(远程击倒)、恐吓攻击",
                                                             "cantrips":  [
                                                                              "神导术(1战争牧)",
                                                                              "奇术"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "战争牧师 1 级必须留在 12 级再兼，切忌 5 级前提前兼职拖慢 5 级二打和 11 级三打；若喝云巨人药就别拿《山丘短棒》，直接拿《狂想曲》+《地脉迷城之王》。",
                                                              "downgradeRule":  "懒得在商店刷《多靶箭》《屠戮箭》时，直接转去玩《12奥术射手》用自带魔法箭；没有《泰坦弦弓》时，第三幕改用《恶毒短弓》或《致命一击》。",
                                                              "virtualSlotNote":  "Act 3 如选《恶毒短弓》走双持多洛短剑（《多洛的凄凉》×2 + 巴尔甲）配《屠夫的甜心》可实现一箭稳定+42穿刺真伤。",
                                                              "coreEngine":  "前排穿《巴尔信徒护甲》贴脸（或自己穿《敏捷之铠》让近战队友带巴尔甲）提供 2 倍穿刺易伤，射《多靶箭》在敌阵弹射4次+《嗜血灵药》+《泰坦弦弓》力量加伤，暴击套配合《屠戮箭》单回合蒸发千血 Boss。"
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
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "ARM_DrunkGoblinRing"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_SwordInStone",
                                                                     "UND_Duergar_ShortswordOfFirstBlood",
                                                                     "MAG_MeleeDebuff_AttackDebuff12versatile_OnDamage_Longsword"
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
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Gortash_Boots",
                                                                  "MAG_OB_Paladin_DeathKnight_Boots"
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
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_Ketheric_Shield",
                                                                    "ARM_Shield_2"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_DeadShot_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                               ],
                                                      "cloak":  [
                                                                    "UNI_DarkUrge_Bhaal_Cloak"
                                                                ],
                                                      "chest":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                     "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "GOB_DrowCommander_Amulet",
                                                                     "MAG_PHB_ofPower_Pearl_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "ARM_DrunkGoblinRing"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "MAG_Shove_ACboost_Ring"
                                                                ],
                                                      "mainhand":  [
                                                                       "UND_SwordInStone",
                                                                       "UND_Duergar_ShortswordOfFirstBlood",
                                                                       "MAG_MeleeDebuff_AttackDebuff12versatile_OnDamage_Longsword"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                      "MAG_Safeguard_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_BG_Harold_HeavyCrossbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "吉斯洋基人(免费灵能跳跃+星界知识)/木精灵 · 贵族/士兵",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "1级选防卫(+1AC)或决斗(+2伤)；3级契约武器防缴械；4级凶蛮打手；6级魅力+2；7级拿2环《暗影刃》+《战争魔法》(戏法接附赠平A)。",
                                                                    "cls":  "1-7奥法骑士战士",
                                                                    "lv":  "Lv1–7 (奥法轰雷成型)"
                                                                },
                                                                {
                                                                    "pick":  "每天对主手绑定咒剑邪契，直接放弃力量、改用「纯魅力」计算命中与伤害，顺便解锁大法《护盾术》与《轰雷剑》。",
                                                                    "cls":  "8级兼1级咒剑邪术师",
                                                                    "lv":  "Lv8 (1咒剑纯魅化)"
                                                                },
                                                                {
                                                                    "pick":  "8级(即战士第3专长)补警觉；11级三打+战争魔法=每回合轰雷剑起手接4次攻击！配合共鸣石四刀全吃双倍心灵伤。",
                                                                    "cls":  "9-12补满11奥法骑士",
                                                                    "lv":  "Lv9–12 (四刀巅峰)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "运动",
                                                         "奥秘",
                                                         "察觉",
                                                         "游说/威吓"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "决斗 (+2单手近战伤，持盾也生效) 或 防卫 (+1AC)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "暗影刃(2环召唤2d8)",
                                                                                "护盾术",
                                                                                "大步奔行",
                                                                                "迷踪步",
                                                                                "模糊术"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "灵能过载",
                                                                              "心灵震爆"
                                                                          ],
                                                             "buildPicks":  "奥法核心：战争魔法(放《轰雷剑》后附赠再砍一刀)；3法/1咒配合多打",
                                                             "cantrips":  [
                                                                              "轰雷剑 (核心发动机)",
                                                                              "魔能爆(远程垫刀)",
                                                                              "法师之手"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 兼职顺序铁律：先 1–7 战士再兼 1 咒剑，最后 8–11 级继续升级战士不会改变「最后新兼职职业」——只要确保战士与咒剑都走好对应属性，通常 1战士→1咒剑→全战士即可稳吃魅力判定。",
                                                              "downgradeRule":  "未拿《暗影刃》前(1-6级)或面对机械免疫怪：切单手《生离死别》/《闪电压附魔》配盾牌打稳健奥法近战。",
                                                              "virtualSlotNote":  "走双手长矛穿刺路线（《莎尔的黄昏短矛》+《巴尔甲》+《巨武器大师》）时，需腾空副手不带盾牌；走《暗影刃》路线则稳稳单手举盾拿满生存。",
                                                              "coreEngine":  "长休先招2环《暗影刃》并做咒剑契约绑定，再带《共鸣石》进场；主动作三打里用《轰雷剑》起手触发奥法7级《战争魔法》再追一刀，配合《奥术协同王冠/戒指》把魅力二次叠到每刀面板上。"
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
                                                    "head":  [
                                                                 "MAG_ChargedLightning_TempHP_Helmet",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_ChargedLightning_Electrocute_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_ChargedLightning_AbilityCheckBoost_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_ChargedLightning_ElectricSurface_Boots",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ChargedLightning_LightningBlast_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_Tower_RingArcana",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff",
                                                                     "UNI_StaffOfRain"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_ChargedLightning_StaticDischarge_Shield",
                                                                    "MAG_Safeguard_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_ChargedLightning_Longbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Thunder_InflictDazeOnReverberatedCreature_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_OfArcanicAssault_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MOO_Ketheric_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Thunder_InflictDazeOnThunderDamage_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Radiant_RadiatingOrb_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "ORI_Wyll_Infernal_Rapier",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_BG_OfDevotion_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_ChargedLightning_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat",
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_GleamingSorcery_Hat"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_LC_Umberlee_Protection_Cape",
                                                                  "MAG_EndGameCaster_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_LC_Umberlee_Regeneration_Robe",
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_Infernal_Plate_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_OfTheDevout_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_OfFeywildSparks_Ring",
                                                                  "MAG_Thunder_InflictDazeOnThunderDamage_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_OfSpellPower_Quarterstaff",
                                                                     "MAG_ChargedLightning_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_OfSpellPower_Quarterstaff",
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_Gortash_HeavyCrossbow",
                                                                   "MAG_ChargedLightning_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                   "MAG_ChargedLightning_TempHP_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_ChargedLightning_BonusAC_Robe",
                                                                    "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_Thunder_Reverberation_Gloves",
                                                                     "MAG_BG_OfDexterity_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                    "MAG_ChargedLightning_ElectricSurface_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_ElementalGish_CantripBooster_Amulet",
                                                                     "MAG_ChargedLightning_LightningBlast_Amulet",
                                                                     "MAG_PHB_ofPower_Pearl_Amulet"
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
                                                                       "MAG_ChargedLightning_Quarterstaff",
                                                                       "MAG_BasicEnchanted_Quarterstaff"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                      "MAG_ChargedLightning_StaticDischarge_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_ChargedLightning_Longbow",
                                                                     "MAG_OfAwareness_Bow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "高精灵(拿火焰箭/次级幻影)/半精灵(盾熟练) · 贵族/侍僧",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "必须术士1级开卡拿「体质豁免熟练」，防止打雷放一半专注被打断。",
                                                                    "cls":  "1级风暴术士",
                                                                    "lv":  "Lv1 (保专注开卡)"
                                                                },
                                                                {
                                                                    "pick":  "拿重甲盾牌熟练、1环《造水术》、2级核心神技「引导神力：破坏狂怒」(闪电/雷鸣伤害直接取骰子最大值！)。",
                                                                    "cls":  "2-3级风暴领域牧师",
                                                                    "lv":  "Lv2–3 (牧师工具人)"
                                                                },
                                                                {
                                                                    "pick":  "8级后可选「2牧/1法/9风暴术(洗智17)」直接从卷轴抄《闪电链》《召唤水元素》；不洗智则纯魅10术配玛科赫什基自带闪电链+卷轴。",
                                                                    "cls":  "4-12全点风暴术士(或11级洗出1法抄闪电链)",
                                                                    "lv":  "Lv4–12 (全法术位核爆)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "游说",
                                                         "奥秘",
                                                         "察觉",
                                                         "宗教"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "重甲/盾牌前排抗线施法（无需双持前点防御）",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "造水术(核心翻倍)",
                                                                                "雷鸣波",
                                                                                "繁彩球/巫术箭(满伤暴击秒单体)",
                                                                                "闪电束",
                                                                                "冰风暴",
                                                                                "加速术",
                                                                                "法术反制"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳(5环满伤巫术箭必暴)",
                                                                              "黑洞(聚怪群水电)"
                                                                          ],
                                                             "buildPicks":  "超魔：成双法术(双目标繁彩球/巫术箭)、瞬发法术(附赠放造水/二次闪电)、远距法术",
                                                             "cantrips":  [
                                                                              "电爪(配潮湿双倍)",
                                                                              "次级幻影",
                                                                              "法师之手",
                                                                              "神导术(牧)"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 若兼 1 级法师抄《闪电链》，必须走「1术 → 2牧 → 1法(智最后)」主堆智力、洗掉魅力（牧师只带不吃感知的造水/庇护/祝福）！如果不会洗点控属性，老老实实 2牧10术纯魅力+买《闪电链》卷轴更强（卷轴吃自身最高属性魅力）。",
                                                              "downgradeRule":  "未集齐《玛科赫什基》前，第三幕可先用《法术火花》+《虔诚护符》(白嫖第2次引导神力满伤！) 照样单回合炸穿全场。",
                                                              "virtualSlotNote":  "1级风暴术/牧师拿重甲+盾，因此 Act 1~2 主手《法术火花》副手拿《精金/凯瑟里克盾牌》最稳，到第三幕拿齐双传奇法杖后再点《双持客》。",
                                                              "coreEngine":  "自己或队友用《造水术》给全场挂上「潮湿」(电/冷2倍易伤)，随后术士《成双》或《瞬发》打出《闪电束》/玛科赫什基自带《闪电链》，开引导神力强制取满骰，直接清屏秒 Boss。"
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
                                                    "head":  [
                                                                 "ARM_CircletOfBlasting",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "ORI_Wyll_Infernal_Robe",
                                                                  "UNI_RobeOfSummer",
                                                                  "MAG_ChargedLightning_BonusAC_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Fire_HeatOnInflictBurning_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingArcana"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "UNI_UND_RingOfMindShielding"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_Fire_FireDamage_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Fire_ArcaneAcuityOnFireDamage_Hat",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "ARM_CircletOfBlasting"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MAG_Heat_Fire_Robe"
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
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_FlamingFist_StaffOfFire",
                                                                     "ORI_Wyll_Infernal_Rapier"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_FlamingFist_StaffOfFire",
                                                                    "ORI_Wyll_Infernal_Rapier",
                                                                    "MAG_BasicEnchanted_Quarterstaff"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Fire_ArcaneAcuityOnFireDamage_Hat",
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_Fire_BonusActionOnFireSpell_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_OfArcanicDefense_Robe"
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
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_OfFeywildSparks_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_OfFeywildSparks_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_OfSpellPower_Quarterstaff",
                                                                     "MAG_FlamingFist_StaffOfFire"
                                                                 ],
                                                    "offhand":  [
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_OfSpellPower_Quarterstaff",
                                                                    "MAG_FlamingFist_StaffOfFire"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "ARM_CircletOfBlasting",
                                                                   "MAG_Shadow_SpellDCBonusWhileObscured_Circlet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "ORI_Wyll_Infernal_Robe",
                                                                    "UNI_RobeOfSummer",
                                                                    "MAG_ChargedLightning_BonusAC_Robe"
                                                                ],
                                                      "gloves":  [
                                                                     "UNI_ARM_OfDefense_Gloves",
                                                                     "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Fire_HeatOnInflictBurning_Boots",
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_PHB_ofPower_Pearl_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "UND_Tower_RingArcana"
                                                                ],
                                                      "ring2":  [
                                                                    "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                    "UNI_UND_RingOfMindShielding"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_ChargedLightning_Quarterstaff",
                                                                       "MAG_Fire_FireDamage_Quarterstaff",
                                                                       "MAG_BasicEnchanted_Quarterstaff"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_Safeguard_Shield",
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "UNI_Bow_SpellslotRecharge"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "木精灵/半高精灵(免费盾熟练) · 贵族/诈骗犯",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "1级天生体质豁免+13+敏护甲；4级魅力+2；6级解锁「元素亲和」每次火伤附加魅力调整值，打《灼热射线》每束都吃一遍！",
                                                                    "cls":  "1-6红/金/黄铜龙脉术士",
                                                                    "lv":  "Lv1–6 (火龙加伤成型)"
                                                                },
                                                                {
                                                                    "pick":  "⚠️ 唯一目的：偷取不看专注的硬控神技《命令术》(吃魅力！) 以及轻甲熟练度。",
                                                                    "cls":  "7级兼1级邪魔邪术师",
                                                                    "lv":  "Lv7 (点出关键1锁)"
                                                                },
                                                                {
                                                                    "pick":  "8/12级专长补双持客或警觉；11级解锁6环法术位可升环施放超大号《灼热射线》/《火球术》。",
                                                                    "cls":  "8-12补满11级火龙术士",
                                                                    "lv":  "Lv8–12 (双杖六环)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "游说(团队核心)",
                                                         "欺瞒",
                                                         "威吓",
                                                         "察觉"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "轻甲免伤 + 盾牌(早期) → 第三幕双持双法杖",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "灼热射线(核心多束叠敏锐)",
                                                                                "火球术",
                                                                                "火墙术",
                                                                                "加速术",
                                                                                "法术反制",
                                                                                "命令术(1邪魔锁)"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "黑洞(火球聚怪)",
                                                                              "灵能反冲"
                                                                          ],
                                                             "buildPicks":  "超魔：瞬发法术(放火球/灼热接控制)、孪生法术(孪生加速)、延长法术(延长命令术)",
                                                             "cantrips":  [
                                                                              "火焰箭",
                                                                              "法师之手",
                                                                              "交友术",
                                                                              "次级幻影"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "务必先点 1-6 龙术士再兼 1 邪魔锁（最后兼的是邪术师也吃魅力，不冲突）。Act 2 打月出之塔一定要救下铁匠戴摩并保证终焉光芒旅店存活，否则买不到《火焰敏锐之帽》的关键前置道具与火抗联动。",
                                                              "downgradeRule":  "遇到《火焰免疫》的恶魔/熔炉/拉斐尔 Boss 时：用《元素宗师(火)》专长穿透火抗，或直接切副法术打双倍《加速》+《命令术》当控场辅助位。",
                                                              "virtualSlotNote":  "⚠️ 注意《灼热趋同》(Heat) 与《灼热射线》机制：只有灼热射线第一束吃全额灼热层数，后面几束不吃，所以火龙术核心靠《威能长袍》+《法术火花》+《灼热射线》白嫖加伤，而非硬堆灼热。",
                                                              "coreEngine":  "第二幕拿到终极神装《火焰敏锐之帽》后彻底质变：先手一发升环《灼热射线》5-7束命中敌人，瞬间叠满 10 层《奥术敏锐》(+10 法术DC)，接着开启《瞬发超魔》用附赠动作对全图 Boss 放 100% 必中的群体《命令术·跪下/丢武器》。"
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
                                                    "head":  [
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "UND_ShadowOfMenzoberranzan"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_Monk_Magic_Armor",
                                                                  "MAG_Violence_LowHP_Violence_Clothes"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ChargedLightning_AbilityCheckBoost_Gloves",
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_Monk_Magic_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "MAG_Jumping_Shoes",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "UND_MonkAmulet_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "ARM_DrunkGoblinRing"
                                                              ],
                                                    "mainhand":  [

                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_Hunting_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Monk_Magic_Hat",
                                                                 "MAG_BarbMonk_Cloth_Hat_A_1_Late",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_BarbMonk_Offensive_Cloth",
                                                                  "MAG_Monk_Magic_Armor"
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
                                                    "amulet":  [
                                                                   "UND_MonkAmulet_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [

                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_Hunting_Shortbow",
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_Hat_Barbarian_Hide",
                                                                 "MAG_Monk_Magic_Hat"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Monk_SoulRejunevation_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Monk_Magic_Armor_1"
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
                                                    "amulet":  [
                                                                   "UND_MonkAmulet_Amulet",
                                                                   "SCE_KhalidsGift",
                                                                   "MAG_ofGreaterHealth_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [

                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_Hunting_Shortbow",
                                                                   "MAG_Gortash_HeavyCrossbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "CRE_MAG_Psychic_Githborn_Circlet",
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_Monk_Magic_Armor",
                                                                    "MAG_Violence_LowHP_Violence_Clothes"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_ChargedLightning_AbilityCheckBoost_Gloves",
                                                                     "UNI_ARM_OfDefense_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Mobility_MomentumOnDash_Boots",
                                                                    "MAG_Jumping_Shoes",
                                                                    "FOR_NightWalkers"
                                                                ],
                                                      "amulet":  [
                                                                     "UND_MonkAmulet_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Mobility_LowHP_Momentum_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Shove_ACboost_Ring",
                                                                    "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                    "ARM_DrunkGoblinRing"
                                                                ],
                                                      "mainhand":  [

                                                                   ],
                                                      "offhand":  [

                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_Hunting_Shortbow",
                                                                     "MAG_OfAwareness_Bow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "吉斯洋基人(全能技能+灵能跳跃)/木精灵(+1.5m移动) · 街头流浪儿/士兵",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "⚠️ 4级必点「酒馆殴斗者(体质+1)」开始喝山丘巨人药，伤害命中双倍爆炸；6级解锁「显化心灵/光耀/暗蚀」每拳附带 1d4+感知伤！",
                                                                    "cls":  "1-6散打宗武僧",
                                                                    "lv":  "Lv1–6 (散打封神)"
                                                                },
                                                                {
                                                                    "pick":  "3级盗贼解锁第二枚附赠动作——每回合主动作2拳+2次「疾风连击」(共6拳+双倒伏/震慑！)彻底甩开纯武僧。",
                                                                    "cls":  "7-9兼职盗贼游荡者",
                                                                    "lv":  "Lv7–9 (3盗贼双附赠)"
                                                                },
                                                                {
                                                                    "pick":  "要稳选 8僧4贼拿满「感知+2」与「警觉」；想炸AOE选 9僧3贼解锁 1d8 徒手骰与免费《谐振爆》。",
                                                                    "cls":  "8僧4贼(2专长) 或 9僧3贼(谐振爆)",
                                                                    "lv":  "Lv10–12 (双路线收官)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "体操/运动",
                                                         "察觉",
                                                         "隐匿",
                                                         "巧手"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "完全空手无兵器（注意背包别误装备近战武器，弓仅当先攻挂件！）",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "无蓝耗，短休回气！靠疾风连击：推撞 / 倒伏 / 震慑击打硬控"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "灵能过载",
                                                                              "飞翔(第三幕免跳省附赠)"
                                                                          ],
                                                             "buildPicks":  "散打切换被动：后期默认常驻「显化心灵」(配合共鸣石心灵伤翻倍) 或「显化光耀」打法球",
                                                             "cantrips":  [

                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "不刷药流玩家在 Act 1 幽暗地域拿到《山丘巨人力量短棒》后，可放进副手把主手空出来（先副手装短棒、主手拿任意轻武器再卸下主手武器，或直接洗高敏走传统敏僧），无需强刷巨人药。",
                                                              "downgradeRule":  "懒得刷巨人药时，力量药流自动切为「力8 敏17 感16」，4级不点酒馆、改点敏捷+2与机动性打流血拳；不过体验会比喝药酒馆流低两档。",
                                                              "virtualSlotNote":  "主手与副手必须全程【空手】！千万别误点任何剑杖；远程弓槽位只插《狩猎短弓》(优势)或《警觉短弓》(+1先攻)，绝不拿来射箭。",
                                                              "coreEngine":  "喝《山丘/云巨人力量药》(21/27力)配《酒馆殴斗者》白拿 +10~+16 命中与徒手伤害，再穿《不羁库席戈之靴》把「感知调整值」加到每一拳上，配上《灵魂捕捉手套》每拳回血兼加 1d10 力场，短休一次就能无限满血打穿全程。"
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
                                                    "head":  [
                                                                 "UND_ShadowOfMenzoberranzan",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_PHB_OfThievery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_Duergar_ShortswordOfFirstBlood"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_TheHunters_Dagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Shadow_CriticalBoostWhileObscured_Helmet",
                                                                 "MAG_ofMarksmanship_Hat",
                                                                 "MAG_BonusAttack_AgainstMarked_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Harpers_ArmorOfShadows"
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
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Gish_WeaknessBranding_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_Shadow_Shortsword"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_Orthon_Hellfire_HandCrossbow"
                                                               ],
                                                    "rangedOff":  [
                                                                      "MAG_MagicMissile_HandCrossbow",
                                                                      "MAG_Fire_IncreasePiercingDamageToBurning_HandCrossbow",
                                                                      "WPN_HandCrossbow_1"
                                                                  ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_Bhaalist_Hat"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_EndGame_StuddedLeather_Armor",
                                                                  "MAG_Bhaalist_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_ofGreaterHealth_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Vicious_Dagger",
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_TheCrimson_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_WYR_Orin_Bhaalist_Dagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_TheVictory_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "UND_ShadowOfMenzoberranzan",
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "GOB_DrowCommander_Leather_Armor",
                                                                    "MAG_Druid_Magic_Hide_Armor"
                                                                ],
                                                      "gloves":  [
                                                                     "UNI_ARM_OfArchery_Gloves",
                                                                     "MAG_PHB_OfThievery_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Mobility_MomentumOnDash_Boots",
                                                                    "MAG_ChargedLightning_Dash_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "PLA_SmugglerRing",
                                                                    "MAG_Shove_ACboost_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "PLA_SmugglerRing",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Mobility_LowHP_Momentum_Ring"
                                                                ],
                                                      "mainhand":  [
                                                                       "UND_Duergar_ShortswordOfFirstBlood"
                                                                   ],
                                                      "offhand":  [
                                                                      "UND_StrengthChair_Leg",
                                                                      "MAG_TheHunters_Dagger"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_StrongString_Longbow",
                                                                     "MAG_BG_OfTheBanshee_Bow",
                                                                     "MAG_BG_Harold_HeavyCrossbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "半兽人(残暴重击×多骰)/木精灵 · 街头流浪儿",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "2级选箭术；3级幽追首回合免费+1攻击、+3先攻与隐身；4级神射手；5级二打。",
                                                                    "cls":  "1-5幽域追踪者游侠",
                                                                    "lv":  "Lv1–5 (幽追先行)"
                                                                },
                                                                {
                                                                    "pick":  "3级刺客解锁「受惊目标100%暴击」+「战斗开始立刻回满全部动作与附赠动作」——战前潜行开怪=白白打两轮全暴击！",
                                                                    "cls":  "6-9刺客游荡者",
                                                                    "lv":  "Lv6–9 (刺客质变)"
                                                                },
                                                                {
                                                                    "pick":  "11级拿《动作如潮》，12级冠军减暴击门槛(配偷生/多洛双持暴击刀)，单人独狼就能清全场。",
                                                                    "cls":  "10-12冠军/战师战士",
                                                                    "lv":  "Lv10–12 (战士收尾)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "隐匿(专精)",
                                                         "巧手(专精·主力开锁)",
                                                         "察觉",
                                                         "体操"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "箭术 (+2命中) · 防卫 (+1AC)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "行动无踪(隐匿+10)",
                                                                                "猎人印记",
                                                                                "大步奔行",
                                                                                "棘刺丛生"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "黑洞",
                                                                              "处决(Executioner)"
                                                                          ],
                                                             "buildPicks":  "核心开怪循环：隐身接近 → 远距离平A触发受惊 → 刺客自动回满动作 → 幽追首回合多1箭+动作如潮",
                                                             "cantrips":  [

                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "与【11猎人游侠】定位完全不同！刺客千万别等到11级才洗点，1-5幽追本身就是第一幕最强的T0开荒杀手之一，单挑鬼婆/地精营地无伤点名。",
                                                              "downgradeRule":  "如果没有拿《泰坦弦弓》也不想喝力量药，第三幕用《恶毒短弓》比任何普通长弓都契合刺客（双多洛+恶毒弓每发必暴额外+21穿刺伤）。",
                                                              "virtualSlotNote":  "⚠️ 必须战前「潜行开战」触发受惊(Surprise)才能发挥刺客 100% 实力；对于免疫受惊的个别剧情强制对话 Boss（如拉斐尔/奥林单挑），记得开战前把《屠夫的甜心》戒指叠好保底必暴。",
                                                              "coreEngine":  "刺客核心不靠持续站桩，靠的是「隐身偷袭受惊 = 100% 必暴」。第三幕拿《恶毒短弓》+ 双持《多洛的凄凉》+《沙洛佛克角盔》，在必定暴击的受惊回合里每发特种箭暴击附带双倍多洛固定增伤与穿刺易伤。"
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
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "MAG_Paladin_LayOnHandsSupport_Gloves",
                                                                   "UNI_ARM_OfMissileSnaring_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_ChargedLightning_ElectricSurface_Boots",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "CHA_OutpostJewelry",
                                                                   "DEN_BearReward_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ChargedLightning_Resistance_Ring",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "UNI_UND_RingOfMindShielding"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_Tower_RingArcana",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "UND_MushroomHunger_RingOfExploration"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_LowHP_TemporaryHP_Shield"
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
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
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
                                                                  "MAG_LC_Umberlee_Protection_Cape",
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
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
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfRegeneration_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_OfSpellPower_Quarterstaff",
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_Ketheric_Shield",
                                                                    "ARM_Shield_2"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "UNI_Bow_SpellslotRecharge",
                                                                   "WPN_Shortbow_2"
                                                               ]
                                                },
                                      "Act 1.5":  {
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
                                                                     "UNI_ARM_OfDefense_Gloves",
                                                                     "MAG_Paladin_LayOnHandsSupport_Gloves",
                                                                     "UNI_ARM_OfMissileSnaring_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_ChargedLightning_ElectricSurface_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_PHB_ofPower_Pearl_Amulet",
                                                                     "GOB_DrowCommander_Amulet",
                                                                     "CHA_OutpostJewelry",
                                                                     "DEN_BearReward_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_ChargedLightning_Resistance_Ring",
                                                                    "MAG_Shove_ACboost_Ring",
                                                                    "UNI_UND_RingOfMindShielding"
                                                                ],
                                                      "ring2":  [
                                                                    "UND_Tower_RingArcana",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                    "UND_MushroomHunger_RingOfExploration"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                       "MAG_ChargedLightning_Quarterstaff"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                      "MAG_Safeguard_Shield",
                                                                      "MAG_LowHP_TemporaryHP_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "UNI_Bow_SpellslotRecharge"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "高精灵(自带护盾/轰雷)/半高精灵 · 智者/贵族",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "白龙脉免费送核心法术《艾嘉西斯之铠》(每环+5白盾+近战反伤寒冰)，并拿体质豁免熟练。",
                                                                    "cls":  "1级白龙脉术士",
                                                                    "lv":  "Lv1 (白龙术拿寒冰甲)"
                                                                },
                                                                {
                                                                    "pick":  "解锁《造水术》给敌人挂潮湿让寒冰反伤翻倍，以及重甲熟练(穿精金减伤甲，注意控制AC别太高！)。",
                                                                    "cls":  "2级风暴领域牧师",
                                                                    "lv":  "Lv2 (牧师水电联动)"
                                                                },
                                                                {
                                                                    "pick":  "主加智力！2级得奥术守御、6级「投影守御」远程替队友挡伤；每天放4/5环艾嘉西斯+防护法术叠出20层奥术守御免伤。",
                                                                    "cls":  "3-12全点防护学派法师",
                                                                    "lv":  "Lv3–12 (防护守御叠满)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "奥秘",
                                                         "历史",
                                                         "调查",
                                                         "察觉"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "故意保持中低 AC（15-17最佳），穿带固定减伤的护甲诱使敌方AI来砍你",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "艾嘉西斯之铠(最高环施放)",
                                                                                "防护法印(Glyph of Warding·叠加20层守御)",
                                                                                "造水术",
                                                                                "加速术",
                                                                                "护盾术(千万别点太高防打不到)",
                                                                                "法术反制"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "灵能反冲",
                                                                              "黑洞"
                                                                          ],
                                                             "buildPicks":  "核心策略：主动吃借机攻击！拿着《法术火花》+《奥术守御》贴脸走过一群怪，敌人一挥刀就自己撞死",
                                                             "cantrips":  [
                                                                              "冰霜射线",
                                                                              "电爪",
                                                                              "刀刃防护(或穿高减伤甲)",
                                                                              "法师之手"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 兼职顺序不可乱：1白龙术 → 2风暴牧 → 3-12防护法（最终新兼职停在法师，完美吃满高智力）。每日长休后对《艾嘉西斯之铠》升环施放即可顺带回满守御层数。",
                                                              "downgradeRule":  "多人开黑或队友脆时，6级起多用「投影守御」反应帮队友把伤害吃成0；《造水术》可交给队里水电工/光牧代放。",
                                                              "virtualSlotNote":  "⚠️ 极其反直觉的一点：不要把 AC 堆到 24+！AC 太高游戏 AI 会判定「命中率太低」转而绕开去打你脆皮队友。16-18 AC 配固定减伤才是最完美诱饵。",
                                                              "coreEngine":  "20层《奥术守御》减免前20点全额伤害 +《精金板条甲》/《护卫纽带》再减2点，配合5环《艾嘉西斯之铠》(25点寒冰反弹)与牧师《造水术》湿润翻倍，只要怪敢A你一下自己就反扣 50 点冰伤，盾纹丝不动。"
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
                                                    "head":  [
                                                                 "MAG_Healer_HealSelf_Helmet",
                                                                 "UNI_Druid_Helmet_Circlet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_Radiant_RadiatingOrb_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Healer_DisengageOnHeal_ChainShirt"
                                                              ],
                                                    "gloves":  [
                                                                   "DEN_HellridersPride",
                                                                   "UND_Myco_Alchemist_HealerGloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_Healer_TempHPOnHeal_Boots",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HPRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "UNI_MassHealRing",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_SocietyOfBrilliance_PullingRing"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_PullingRing",
                                                                  "UNI_UND_RingOfMindShielding",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingLight"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_SwordInStone",
                                                                     "MAG_Radiant_Radiating_Hammer"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_LowHP_TemporaryHP_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow",
                                                                   "UNI_Bow_SpellslotRecharge",
                                                                   "WPN_Shortbow_1"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Radiant_Radiating_Helmet",
                                                                 "MAG_Healer_HealSelf_Helmet",
                                                                 "MAG_Lesser_Infernal_Metal_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_Thunder_InflictDazeOnReverberatedCreature_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Radiant_RadiatingOrb_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_CKM_SerpenScale_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_Healer_HPRestoration_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "UNI_MassHealRing",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "UNI_MassHealRing",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Psychic_MentalOverload_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring",
                                                                  "MAG_Harpers_RingOfTwilight"
                                                              ],
                                                    "mainhand":  [
                                                                     "CRE_BloodOfLathander",
                                                                     "UND_SwordInStone",
                                                                     "MAG_Radiant_Radiating_Hammer"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge",
                                                                   "WPN_Shortbow_2"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Radiant_Radiating_Helmet",
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_Radiant_CrusaderMantle_Cloak",
                                                                  "MAG_Thunder_InflictDazeOnReverberatedCreature_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Radiant_RadiatingOrb_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Infernal_Plate_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_OfTheDevout_Amulet",
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HPRestoration_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "UNI_MassHealRing",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "UNI_MassHealRing",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Psychic_MentalOverload_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring",
                                                                  "MAG_Harpers_RingOfTwilight"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Cleric_Devotees_Mace",
                                                                     "CRE_BloodOfLathander",
                                                                     "MAG_RadiantLight_Morningstar"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Healer_HealSelf_Helmet",
                                                                   "UNI_Druid_Helmet_Circlet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_Radiant_RadiatingOrb_Armor",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                    "MAG_Healer_DisengageOnHeal_ChainShirt"
                                                                ],
                                                      "gloves":  [
                                                                     "DEN_HellridersPride",
                                                                     "UND_Myco_Alchemist_HealerGloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                    "MAG_Healer_TempHPOnHeal_Boots",
                                                                    "MAG_Paladin_MomentumOnConcentration_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HPRestoration_Amulet",
                                                                     "MAG_PHB_ofPower_Pearl_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "UNI_MassHealRing",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "UND_SocietyOfBrilliance_PullingRing"
                                                                ],
                                                      "ring2":  [
                                                                    "UND_SocietyOfBrilliance_PullingRing",
                                                                    "UNI_UND_RingOfMindShielding",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "UND_Tower_RingLight"
                                                                ],
                                                      "mainhand":  [
                                                                       "UND_SwordInStone",
                                                                       "MAG_Radiant_Radiating_Hammer"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                      "MAG_Safeguard_Shield",
                                                                      "MAG_LowHP_TemporaryHP_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_Hunting_Shortbow",
                                                                     "UNI_Bow_SpellslotRecharge",
                                                                     "WPN_Shortbow_1"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "木精灵/矮人(加移速或重武器)/半高精灵 · 侍僧/平民英雄",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "5级一到拿出《灵体卫士》配上 Act 1 幽暗地域捡的《发光护甲》，开战直接化身地图清道夫。",
                                                                    "cls":  "1-5光明领域牧师",
                                                                    "lv":  "Lv1–5 (灵体卫士成型)"
                                                                },
                                                                {
                                                                    "pick":  "⚠️ Patch 8 最大红利！开启「巨龙星辰形态」后，所有专注豁免掷骰小于10强制按10算（配体质熟练几乎永远不会断灵体卫士！），附赠动作还能喷2d6光耀吐息补法球。",
                                                                    "cls":  "6-7兼2级星辰结社德鲁伊",
                                                                    "lv":  "Lv6–7 (星辰德鲁伊保专注)"
                                                                },
                                                                {
                                                                    "pick":  "8级感知+2；10级拿到6环《神圣干预》与5环《焰击术》；整套不需要点《战地施法者》彻底解放专长位。",
                                                                    "cls":  "8-12补满10光明牧师",
                                                                    "lv":  "Lv8–12 (光明牧收官)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "察觉",
                                                         "医药",
                                                         "宗教",
                                                         "洞悉"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "中甲+盾牌贴脸光环游走（巨龙形态免疫断专注）",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "灵体卫士(光耀核心)",
                                                                                "炽焰法球",
                                                                                "火墙术",
                                                                                "祝福术",
                                                                                "治愈真言(配轻声承诺白嫖全队祝福)",
                                                                                "群疗术",
                                                                                "英雄盛宴"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "黑洞(聚怪让灵体卫士刮全图)",
                                                                              "灵能反冲"
                                                                          ],
                                                             "buildPicks":  "星辰形态：常驻「巨龙星座」(保底专注10 + 附赠眩目吐息光耀伤害)",
                                                             "cantrips":  [
                                                                              "圣火术",
                                                                              "神导术",
                                                                              "法师之手(高精灵)"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 巨龙形态虽保底10点专注，但别忘记「倒伏/震慑/麻痹」状态仍会强制打断专注！所以第三幕或第二幕强烈建议带一枚《自由动作戒指》防定身滑倒。",
                                                              "downgradeRule":  "如果不想兼2级星辰德鲁伊，也可以走「1风暴术+11光明牧」靠1级术士体质豁免+重甲稳专注，但会少一个附赠动作白嫖的光耀吐息。",
                                                              "virtualSlotNote":  "Act 1 幽暗地域(塞伦涅哨站旁隐藏墙)即可直接捡到毕业胸甲《发光护甲》，无需等后期！",
                                                              "coreEngine":  "《发光护甲》+《发光手套》+《光明戒指》+《喧嚣风暴之靴》+《圣枪头盔》构成光耀法球+残响双减速防线：开着《灵体卫士》用大步奔行跑遍战场一圈，全场小怪身上挂满 10 层光耀法球(-10命中)与 5 层残响(直接震倒伏)，全队躺赢。"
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
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Paladin_SmiteSpellsSupport_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "MAG_Paladin_LayOnHandsSupport_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "ARM_DrunkGoblinRing",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "PLA_WPN_SwordOfJustice",
                                                                     "MAG_Fire_AlwaysDippedInFire_Greatsword",
                                                                     "MAG_TheWoundSeeker_Greatsword"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "UNI_DarkJusticiar_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MOO_Ketheric_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "SHA_JusticiarArmor_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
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
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_PoR_OfVigilance_Halberd",
                                                                     "MAG_BG_DragonsBreath_Glaive",
                                                                     "MAG_Moonlight_Glaive"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_MagicMissile_HandCrossbow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_WYRM_OfBalduran_Helmet",
                                                                 "MAG_Gish_ArcaneSynergy_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGame_Plate_Armor",
                                                                  "MAG_Infernal_Plate_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_Stalker_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_ArcaneTrickster_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheThorns_Trident",
                                                                     "MAG_Giantslayer_Greatsword",
                                                                     "MAG_Force_Pike",
                                                                     "MAG_SHA_SharBlessing_Spear"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_Gortash_HeavyCrossbow",
                                                                   "MAG_TheVictory_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Gish_ArcaneSynergy_Circlet",
                                                                   "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                               ],
                                                      "cloak":  [
                                                                    "UNI_DarkUrge_Bhaal_Cloak"
                                                                ],
                                                      "chest":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                     "MAG_BG_OfDexterity_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Paladin_MomentumOnConcentration_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "MAG_PHB_PeriaptofWoundClosure_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Gish_ArcaneSynergy_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Invisible_Pike",
                                                                       "MAG_Githborn_Mindcrusher_Greatsword",
                                                                       "MAG_ZOC_ForceConduit_Halberd"
                                                                   ],
                                                      "offhand":  [

                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_Hunting_Shortbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "半兽人(双手巨武器暴击多骰)/札瑞尔提夫林(免费至圣斩) · 士兵/贵族",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "2级选防卫(+1AC)或巨武器战斗；4级点巨武器大师；5级二打；6级解锁全游戏最强神技「守护光环」(+5全队所有豁免)！",
                                                                    "cls":  "1-6复仇/破誓圣武士",
                                                                    "lv":  "Lv1–6 (圣武士双打+光环)"
                                                                },
                                                                {
                                                                    "pick":  "纯魅路线可在6级后挂1咒剑把武器攻击改吃魅力；不挂咒剑则穿力药走6帕6术士拿满4/5环大号至圣斩与《孪生加速》。",
                                                                    "cls":  "标准6帕/6白龙术 ｜ 纯魅1咒6帕5术",
                                                                    "lv":  "Lv7–12 (术帕或1咒剑混搭)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "游说(极佳队长)",
                                                         "威吓",
                                                         "运动",
                                                         "洞悉"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "防卫 (+1 AC) 或 巨武器战斗(重骰1/2点)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "命令术(帕)",
                                                                                "迷踪步(复仇帕)",
                                                                                "护盾术(术/咒)",
                                                                                "加速术(术)",
                                                                                "法术反制(术5级)"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳(手动触发大号暴击至圣斩)"
                                                                          ],
                                                             "buildPicks":  "帕拉丁反应设置：务必进反应面板把《至圣斩》设为「暴击时自动询问」，别平时平A浪费大环位！",
                                                             "cantrips":  [
                                                                              "轰雷剑(挂术/咒剑后)",
                                                                              "魔能爆",
                                                                              "交友术"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "复仇圣武士自带《仇敌誓言》对自己放可实现 bug 级全目标 10 回合攻击优势（完美抵消巨武器大师 -5 命中惩罚），开 Boss 前记得给自己来一口。",
                                                              "downgradeRule":  "如果不想喝力量药又想穿高敏轻甲/巴尔甲，7级挂1级咒剑邪术师绑定双手长矛直接全吃魅力！",
                                                              "virtualSlotNote":  "⚠️ 本流派核心专长是《巨武器大师》，请全程双手挥舞武器，【副手保持腾空】切勿强行拿盾牌，否则吃不到 +10 伤害加成！",
                                                              "coreEngine":  "吃满《巨武器大师》+10 固定伤配双手武器（如Act 2《警觉长戟》→ Act 3《反抗尖矛》/《巨人杀手》或配合巴尔甲拿《莎尔的黄昏短矛》双手握持），再把 3/4/5 环法术位全灌进反应《至圣斩》，单刀暴击瞬间破 200+。"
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
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "UND_Justiciar_Chainshirt_Magic",
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "ARM_DrunkGoblinRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_SwordInStone",
                                                                     "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Scimitar",
                                                                     "MAG_Bonded_Baneful_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_Safeguard_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_BG_OfTheBanshee_Bow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Gish_ArcaneSynergy_Circlet",
                                                                 "UNI_DarkJusticiar_Helmet",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_Harpers_ArmorOfShadows",
                                                                  "MAG_CKM_SerpenScale_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Lesser_Infernal_Metal_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_Gish_ArcaneAcuity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Shadow_ShadowBlade_Ring",
                                                                  "MAG_RiskyAttack_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                  "MAG_Gish_ArcaneSynergy_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_PHB_OfLifestealing_Shortsword",
                                                                     "MAG_Bonded_Shocking_Warhammer",
                                                                     "MAG_SHA_SharBlessing_Spear"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_MagicMissile_HandCrossbow"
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
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Gish_ArcaneSynergy_Circlet",
                                                                   "CRE_MAG_Psychic_Githborn_Circlet"
                                                               ],
                                                      "cloak":  [
                                                                    "UNI_DarkUrge_Bhaal_Cloak"
                                                                ],
                                                      "chest":  [
                                                                    "MAG_BarbMonk_Defensive_Cloth",
                                                                    "UND_Justiciar_Chainshirt_Magic"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_Thunder_Reverberation_Gloves",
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
                                                                    "MAG_ElementalGish_ElementalInfusion_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Finesse_Longsword",
                                                                       "MAG_Duergar_Sword_KingsKnife",
                                                                       "UND_SwordInStone"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                      "MAG_Safeguard_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_BG_OfTheBanshee_Bow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "半精灵/提夫林/卓尔(先天护甲/黑暗视野) · 诈骗犯/贵族",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "1级中甲盾牌+邪契武器用魅力砍；2级祈唤《魔鬼视界》看穿魔法黑暗；3级直拿2环《暗影刃》+《魔宠》；5级二打+《反制》。",
                                                                    "cls":  "1-5咒剑士邪术师",
                                                                    "lv":  "Lv1–5 (3级直接拿暗影刃起飞)"
                                                                },
                                                                {
                                                                    "pick":  "纯职12级拿《食命魔剑》每刀白加魅力真伤+6环大绝；混伤6咒3术3贼玩双附赠《瞬发轰雷剑》+《暗影刃》。",
                                                                    "cls":  "【12纯咒剑】或【6咒3幽影术3贼】",
                                                                    "lv":  "Lv6–12 (两套高强形态)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "欺瞒",
                                                         "游说",
                                                         "威吓",
                                                         "察觉"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "单手剑盾稳扎稳打 / 副手配暗影刃+狂想曲或贝尔姆",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "暗影刃(2/3/5环自动升环！)",
                                                                                "黑暗术(白嫖优势黑雾流)",
                                                                                "护盾术",
                                                                                "饥饿哈达",
                                                                                "法术反制"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "灵能过载"
                                                                          ],
                                                             "buildPicks":  "魔能祈唤：苦痛魔爆、魔鬼视界(站《黑暗术》里白嫖优势与免远程)、食命魔剑(12级)",
                                                             "cantrips":  [
                                                                              "轰雷剑(核心)",
                                                                              "魔能爆(远程)",
                                                                              "次级幻影"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 务必每天长休完第一步先对当前武器施展【绑定邪契武器】！忘记绑定会导致用8点力量空挥，命中率瞬间暴跌到20%。",
                                                              "downgradeRule":  "在第二幕拿到《共鸣石》后《暗影刃》伤害翻倍；打机械/免疫心灵怪时改绑定《威能战锤》或《决斗者的特权》(+2反应偷刺)。",
                                                              "virtualSlotNote":  "⚠️ 相比上面的【光环术帕】，本 BD 主打单手(或召唤暗影刃)+《哨兵盾牌》高先攻高生存，短休恢复法术位，最适合低长休队伍。",
                                                              "coreEngine":  "邪术师自带中甲盾牌熟练度且武器只看魅力，完全不吃力量药！3 级起每天长休用邪术师升环槽召出《暗影刃》(3/5环4d8)，配《魔鬼视界》站进《黑暗术》单向屠杀，12级《食命魔剑》再给每刀额外叠+5~+7暗蚀真伤。"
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
                                                    "head":  [
                                                                 "UND_ShadowOfMenzoberranzan",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_PHB_OfThievery_Gloves",
                                                                   "UNI_ARM_OfArchery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "MAG_Violence_ViolenceOnDash_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_Duergar_ShortswordOfFirstBlood",
                                                                     "MAG_Bonded_Baneful_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_Duergar_ShortswordOfFirstBlood",
                                                                    "MAG_TheHunters_Dagger",
                                                                    "FOR_IncompleteMasterwork_SussurDagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Shadow_CriticalBoostWhileObscured_Helmet",
                                                                 "UNI_DarkJusticiar_Helmet",
                                                                 "UND_ShadowOfMenzoberranzan"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Harpers_ArmorOfShadows"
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
                                                    "amulet":  [
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Gish_WeaknessBranding_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "SCL_MastiffPoachers_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword",
                                                                     "MAG_Blindside_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_OfLifestealing_Shortsword",
                                                                    "MAG_Shadow_Shortsword",
                                                                    "MAG_Slicing_Shortsword"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_Orthon_Hellfire_HandCrossbow",
                                                                   "MAG_MagicMissile_HandCrossbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_Bhaalist_Hat",
                                                                 "MAG_Monk_SoulPerception_Hat"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_EndGame_StuddedLeather_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "QUEST_LOW_Bhaal_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheCrimson_Shortsword",
                                                                     "MAG_WYR_Orin_Bhaalist_Dagger",
                                                                     "MAG_Vicious_Dagger"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Vicious_Dagger",
                                                                    "MAG_Duergar_Sword_KingsKnife",
                                                                    "MAG_WYR_Orin_Bhaalist_Dagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_Vicious_Shortbow",
                                                                   "MAG_WYR_Hellrider_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "UND_ShadowOfMenzoberranzan",
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                               ],
                                                      "cloak":  [
                                                                    "UNI_DarkUrge_Bhaal_Cloak"
                                                                ],
                                                      "chest":  [
                                                                    "GOB_DrowCommander_Leather_Armor",
                                                                    "MAG_Druid_Magic_Hide_Armor"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_PHB_OfThievery_Gloves",
                                                                     "UNI_ARM_OfArchery_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Mobility_MomentumOnDash_Boots",
                                                                    "MAG_Violence_ViolenceOnDash_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "PLA_SmugglerRing",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "ring2":  [
                                                                    "PLA_SmugglerRing",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Mobility_LowHP_Momentum_Ring"
                                                                ],
                                                      "mainhand":  [
                                                                       "UND_Duergar_ShortswordOfFirstBlood",
                                                                       "MAG_Bonded_Baneful_Shortsword"
                                                                   ],
                                                      "offhand":  [
                                                                      "UND_Duergar_ShortswordOfFirstBlood",
                                                                      "MAG_TheHunters_Dagger",
                                                                      "FOR_IncompleteMasterwork_SussurDagger"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_StrongString_Longbow",
                                                                     "MAG_BG_OfTheBanshee_Bow",
                                                                     "MAG_OfAwareness_Bow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "邪念(自带Act 1死亡追踪者斗篷!)/半兽人/杜尔加矮人(无限隐身) · 阴暗面/流浪儿",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "2级选双武器战斗(副手吃敏捷加伤)；3级首回合多1刀+先攻；4级凶蛮打手；5级二打。",
                                                                    "cls":  "1-5幽域追踪者游侠",
                                                                    "lv":  "Lv1–5 (幽域追踪先手)"
                                                                },
                                                                {
                                                                    "pick":  "潜行近战偷袭必定触发「受惊全暴击」，直接用双手匕首把偷袭+双武器全部暴击打满，杀完披风隐身。",
                                                                    "cls":  "6-9刺客游荡者",
                                                                    "lv":  "Lv6–9 (刺客潜行爆发)"
                                                                },
                                                                {
                                                                    "pick":  "11级战士动作如潮让首回合近战捅出 7-8 刀全暴击。",
                                                                    "cls":  "10-12战士(动作如潮)",
                                                                    "lv":  "Lv10–12 (2/3战士或冠军)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "隐匿(专精)",
                                                         "巧手(专精)",
                                                         "察觉",
                                                         "体操"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "双武器战斗(2级游侠必选) · 防卫(战士补1AC)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "行动无踪",
                                                                                "迷踪步",
                                                                                "大步奔行"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "处决",
                                                                              "飞翔"
                                                                          ],
                                                             "buildPicks":  "核心玩法：近战穿刺双持(红鬼计+第一滴血/多洛)配巴尔甲 2 倍穿刺易伤",
                                                             "cantrips":  [

                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 务必走「邪恶巴尔线（或第三幕偷扒守墓人前的瓦莱里娅/阿斯卡洛）」拿到《巴尔信徒护甲》才质变！善良线拒杀警长会导致第三幕完全买不到巴尔甲，少整整一半伤害。",
                                                              "downgradeRule":  "如果走善良线拿不到巴尔甲，建议第三幕穿《敏捷之铠》+《移位斗篷》，武器维持高附伤单挑暴击流或直接洗回《10/1/1诗弓》。",
                                                              "virtualSlotNote":  "邪念玩家在第一幕林地/营地剧情即可白拿神级隐身披风《死亡追踪者斗篷》，每次杀怪自动隐身换目标连斩。",
                                                              "coreEngine":  "第三幕穿上核心《巴尔信徒护甲》(2米内敌人穿刺2倍易伤)，主手《猩红诡计》+副手《多洛的凄凉》，先手隐身背刺触发受惊必暴，每一刀不仅基伤×2，连《凶蛮打手》重骰的多洛暴击真伤与《偷袭》骰子也统统翻倍！"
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
                                                    "head":  [
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor",
                                                                  "MAG_Violence_LowHP_Violence_Clothes"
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
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Mobility_LowHP_Momentum_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Throwable_Pike",
                                                                     "MAG_ChargedLightning_Trident"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_BarbMonk_Cloth_Hat_A_1_Late",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Offensive_Cloth",
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_Barbarian_Magic_Armor_1"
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
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Throwable_Pike",
                                                                     "MAG_Kuotoa_Lightning_Spear"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Hat_Barbarian_Hide",
                                                                 "MAG_Barbarian_BoneSpike_Helmet",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Barbarian_BoneSpike_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheThorns_Trident",
                                                                     "MAG_PHB_DwarvenThrower_Warhammer",
                                                                     "MAG_Throwable_Pike"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_Steadfast_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                   "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                    "MAG_Druid_Magic_Hide_Armor",
                                                                    "MAG_Violence_LowHP_Violence_Clothes"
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
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Harpers_RingOfProjection",
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Mobility_LowHP_Momentum_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "MAG_Shove_ACboost_Ring"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Throwable_Pike",
                                                                       "MAG_ChargedLightning_Trident"
                                                                   ],
                                                      "offhand":  [

                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_Hunting_Shortbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "杜尔加矮人/半兽人/高精灵 · 异乡人/士兵",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "⚠️ 全游戏前期战力第一梯队！4级点「酒馆殴斗者(力+1)」，5级二打；只要开狂暴「狂怒投掷」必倒伏且不吃豁免！",
                                                                    "cls":  "1-5狂战士野蛮人",
                                                                    "lv":  "Lv1–5 (4级即刻统治第1幕)"
                                                                },
                                                                {
                                                                    "pick":  "6-8级补3级盗贼拿第二枚附赠动作，第2回合起每回合稳定投掷 4 发！",
                                                                    "cls":  "6-8盗贼游荡者",
                                                                    "lv":  "Lv6–8 (3级盗贼质变)"
                                                                },
                                                                {
                                                                    "pick":  "2战拿动作如潮首回合狂扔6发；4级奥法还能绑定任意非归巢武器(如Act 2闪电混语)+《护盾术》。",
                                                                    "cls":  "9-12奥法/战师战士",
                                                                    "lv":  "Lv9–12 (4战补专长如潮)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "运动(核心高跳\u0026推撞)",
                                                         "察觉",
                                                         "威吓",
                                                         "生存"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "防卫 (+1 AC · 9级战士补)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "护盾术(4奥法)、大步奔行、魔宠"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "灵能过载",
                                                                              "黑洞"
                                                                          ],
                                                             "buildPicks":  "核心动作：「狂怒投掷」(附赠动作投掷，命中100%强制倒伏敌人打断专注且不消耗豁免)",
                                                             "cantrips":  [
                                                                              "轰雷剑/大步奔行(若补4奥法)"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 室内低天花板大坑！《回旋长矛》《尼鲁纳》在低矮室内高抛弧线常被顶棚挡住「路径受阻」，包里务必常备一两把普通标枪/轻锤应急，且《尼鲁纳》爆炸会误伤队友，贴脸近距离改丢《矮人投手》！",
                                                              "downgradeRule":  "全队《永恒活力药水》+2力量优先喂给原生力量流狂战；如果嫌长休补药麻烦可直接喝云巨人药把点数省下来加敏体。",
                                                              "virtualSlotNote":  "⚠️ Act 1–2 主手拿双手《回旋长矛》时【副手必须空着】，千万别强装备盾牌；若想举盾只能拿单手《闪电混语》(需奥法绑定)或第三幕换单手《尼鲁纳》/《矮人投手》。",
                                                              "coreEngine":  "《酒馆殴斗者》让投掷命中与伤害吃「双倍力量调整值」，配上 Act 1 哥布林营地买的《回旋长矛》+《不羁库席戈的手套》+《投掷之戒》，高地投掷不仅自带重力坠落追加伤，还享受附赠动作无限免费必中击倒。"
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
                                                    "head":  [
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor",
                                                                  "MAG_Violence_LowHP_Violence_Clothes"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Magic_Gloves",
                                                                   "MAG_Rage_TempHPOnExit_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_TerrainWalkers_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Mobility_LowHP_Momentum_Ring",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Throwable_Pike",
                                                                     "MAG_ChargedLightning_Trident",
                                                                     "MAG_Fire_AlwaysDippedInFire_Greatsword"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow",
                                                                   "MAG_ChargedLightning_Longbow",
                                                                   "WPN_Longbow_1"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_BarbMonk_Cloth_Hat_A_1_Late",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_BarbMonk_Offensive_Cloth",
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_Barbarian_Magic_Armor_1"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Monk_Magic_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes",
                                                                  "MAG_Mobility_MomentumOnDash_Boots",
                                                                  "MAG_Paladin_MomentumOnConcentration_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Kuotoa_Lightning_Spear",
                                                                     "MAG_SHA_SeluneBlessing_Spear",
                                                                     "MAG_Throwable_Pike"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow",
                                                                   "WPN_Longbow_2",
                                                                   "WPN_HeavyCrossbow_2"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Hat_Barbarian_Hide",
                                                                 "MAG_Barbarian_BoneSpike_Helmet",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Barbarian_BoneSpike_Armor",
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Harpers_RingOfProjection",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheThorns_Trident",
                                                                     "MAG_PHB_DwarvenThrower_Warhammer",
                                                                     "MAG_Throwable_Pike"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_TheBulwark_Shield",
                                                                    "ARM_Shield_2",
                                                                    "MAG_Safeguard_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "WPN_Longbow_2",
                                                                   "MAG_Githborn_TelekineticBolt_HeavyCrossbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                   "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                    "MAG_Druid_Magic_Hide_Armor",
                                                                    "MAG_Violence_LowHP_Violence_Clothes"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_Monk_Magic_Gloves",
                                                                     "MAG_Rage_TempHPOnExit_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                    "FOR_NightWalkers",
                                                                    "MAG_TerrainWalkers_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Harpers_RingOfProjection",
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Mobility_LowHP_Momentum_Ring",
                                                                    "MAG_Shove_ACboost_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Throwable_Pike",
                                                                       "MAG_ChargedLightning_Trident",
                                                                       "MAG_Fire_AlwaysDippedInFire_Greatsword"
                                                                   ],
                                                      "offhand":  [

                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_Hunting_Shortbow",
                                                                     "MAG_ChargedLightning_Longbow",
                                                                     "WPN_Longbow_1"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "杜尔加矮人/半兽人 · 异乡人/士兵",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "Patch 8 新子职！4级点《酒馆殴斗者》；5级二打配大脚踢踹；6级解锁「元素战刃」：给手里【任何武器】附魔1d6属性伤并自动获得「归巢+投掷属性」！",
                                                                    "cls":  "1-6巨人道途野蛮人",
                                                                    "lv":  "Lv1–6 (6级巨人元素质变)"
                                                                },
                                                                {
                                                                    "pick":  "9级拿双附赠、10级补专长(力量+2/警觉)，用附赠动作大脚踢+投掷。",
                                                                    "cls":  "7-10盗贼游荡者",
                                                                    "lv":  "Lv7–10 (4贼双附赠+专长)"
                                                                },
                                                                {
                                                                    "pick":  "补「动作如潮」+「防卫」战斗风格，单回合配合元素战刃掷出6发高爆伤害。",
                                                                    "cls":  "11-12战士",
                                                                    "lv":  "Lv11–12 (2战士如潮)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "运动",
                                                         "察觉",
                                                         "威吓",
                                                         "生存"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "防卫 (+1 AC · 战士11级补)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "狂暴期间靠巨人之躯与元素战刃投掷一切武器"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "灵能过载",
                                                                              "飞翔"
                                                                          ],
                                                             "buildPicks":  "巨人特色：怒吼体型变大(+载重投掷重物/人)、附赠大脚踹飞敌军、元素战刃自由切换雷/冰/电/火归巢",
                                                             "cantrips":  [

                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 巨人蛮狂暴后体型变大，某些极其狭窄的山洞/门框可能会卡位，或者大体型丢出去的武器更容易碰到天花板，包里备几把备用轻锤/匕首。",
                                                              "downgradeRule":  "4-5级阶段没有元素战刃前，先用《回旋长矛》照抄传统投掷蛮过渡即可。",
                                                              "virtualSlotNote":  "Act 1-2 拿《回旋长矛》时同样不要装盾牌；直到用上单手武器开《元素战刃》或第三幕拿《尼鲁纳》后副手再举盾。",
                                                              "coreEngine":  "比狂战晚2级成型但后期玩法极花：6级起不局限于《回旋长矛》与《尼鲁纳》，拿上高面板长戟/巨剑（如《闪电混语》《塞伦涅短矛》《冰晶武器》）开《元素战刃》同样自动飞回手里，配合队里《造水术》挂潮湿丢寒冰/闪电附魔伤害直接翻倍！"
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
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "ARM_CircletOfBlasting"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "GOB_DrowCommander_Leather_Armor",
                                                                  "ORI_Wyll_Infernal_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_ChargedLightning_Resistance_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Shadow_CriticalBoostWhileObscured_Helmet",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "UNI_DarkJusticiar_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MAG_OfArcanicAssault_Robe"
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
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "ORI_Wyll_Infernal_Rapier"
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
                                                                 "MAG_GleamingSorcery_Hat",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_EndGameCaster_Hood"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_OfArcanicDefense_Robe"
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
                                                    "amulet":  [
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_Duergar_Sword_KingsKnife"
                                                                 ],
                                                    "offhand":  [
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_WYR_Orin_Bhaalist_Dagger",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_WYR_Hellrider_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                   "ARM_CircletOfBlasting"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_ChargedLightning_BonusAC_Robe",
                                                                    "GOB_DrowCommander_Leather_Armor",
                                                                    "ORI_Wyll_Infernal_Robe"
                                                                ],
                                                      "gloves":  [
                                                                     "UNI_ARM_OfDefense_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                    "FOR_NightWalkers",
                                                                    "MAG_ChargedLightning_Dash_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_PHB_ofPower_Pearl_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_ChargedLightning_Resistance_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_ChargedLightning_Quarterstaff",
                                                                       "MAG_BasicEnchanted_Quarterstaff"
                                                                   ],
                                                      "offhand":  [

                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "UNI_Bow_SpellslotRecharge"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "人类/半精灵(免费拿盾牌与轻甲!) · 贵族/诈骗犯",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "2级选祈唤《苦痛魔爆》(+魅力伤)+《击退魔爆》(配合地形杀)；暴击全屏触发大范围「恐惧」定身。",
                                                                    "cls":  "1-2旧日支配者邪术师",
                                                                    "lv":  "Lv1–2 (魔爆核心)"
                                                                },
                                                                {
                                                                    "pick":  "4术选《法术狙击(暴击所需骰数-1)》；解锁成双/瞬发超魔，用附赠动作再射一发3连魔能爆！",
                                                                    "cls":  "3-8术士(任意龙脉/风暴)",
                                                                    "lv":  "Lv3–8 (术士超魔连发)"
                                                                },
                                                                {
                                                                    "pick":  "拿防卫AC+1、动作如潮(单回合3发魔爆×3束=9发！)以及3级冠军「再减1点暴击门槛」。",
                                                                    "cls":  "9-12冠军战士",
                                                                    "lv":  "Lv9–12 (4冠军减暴击+如潮)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "游说(专精口才)",
                                                         "威吓",
                                                         "欺瞒",
                                                         "奥秘"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "防卫 (+1 AC · 战士9级补)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "脆弱诅咒(1环多一段伤)",
                                                                                "护盾术",
                                                                                "黑暗术",
                                                                                "法术反制"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰(斩杀连爆)",
                                                                              "运气不佳",
                                                                              "黑洞"
                                                                          ],
                                                             "buildPicks":  "暴击阈值：冠军(-1)+法术狙击(-1)+致命一击(-1)+狂想曲/刺客刀(-1)+沙洛佛克头(-1) → 14-15点即暴击！",
                                                             "cantrips":  [
                                                                              "魔能爆(唯一核心输出)",
                                                                              "火焰箭",
                                                                              "次级幻影"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 若要救下月出之塔提夫林并从阿尔菲拉手里拿到最关键胸甲《威能长袍》，Act 1 千万别屠杀提夫林难民！邪念玩家记得第一幕长休阿尔菲拉来营地前用【非致命击晕】换NPC替死！",
                                                              "downgradeRule":  "如果邪念误杀了阿尔菲拉痛失《威能长袍》，魔能爆伤害直接少 40%，强烈建议改走其他法师 BD。",
                                                              "virtualSlotNote":  "⚠️ 远程弓槽在第三幕务必放《致命一击》(哪怕不用来射箭，它被动减全系攻击/法术暴击门槛 -1！)。",
                                                              "coreEngine":  "零法术位消耗的永动机炮台：把低环术士法术位全揉成《术法点》来放《瞬发魔能爆》。《威能长袍》+《苦痛魔爆》给每束光波附带两次魅力(+12~+14)保底固伤，叠满暴击门槛后每束魔爆都在触发《旧日恐吓》控场。"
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
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Paladin_SmiteSpellsSupport_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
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
                                                    "amulet":  [
                                                                   "GOB_DrowCommander_Amulet",
                                                                   "MAG_Healer_HPRestoration_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UNI_MassHealRing",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "UNI_MassHealRing",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "UNI_UND_RingOfMindShielding"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_SwordInStone",
                                                                     "MAG_Radiant_Radiating_Hammer"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_LowHP_TemporaryHP_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Radiant_Radiating_Helmet",
                                                                 "MAG_Lesser_Infernal_Metal_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_ZOC_ForceConduit_ChainMail",
                                                                  "MOO_Ketheric_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail"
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
                                                    "amulet":  [
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet",
                                                                   "MAG_Healer_HPRestoration_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "TWN_BondedByLove_HusbandsRing"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "CRE_BloodOfLathander",
                                                                     "MAG_BG_OfEasthaven_Defender_Flail",
                                                                     "MAG_Ketheric_Warhammer"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Ketheric_Shield",
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_WYRM_OfBalduran_Helmet",
                                                                 "MAG_Infernal_Metal_Helmet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Radiant_CrusaderMantle_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGame_Plate_Armor",
                                                                  "MAG_Infernal_Plate_Armor",
                                                                  "MAG_OB_Paladin_DeathKnight_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet",
                                                                   "MAG_LegendaryEvasion_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_OfRegeneration_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Critical_CriticalExecution_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Cleric_Devotees_Mace",
                                                                     "MAG_RadiantLight_Morningstar",
                                                                     "MAG_Tyrrant_Warhammer"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_Steadfast_Shield",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                   "MAG_Paladin_SmiteSpellsSupport_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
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
                                                      "amulet":  [
                                                                     "GOB_DrowCommander_Amulet",
                                                                     "MAG_Healer_HPRestoration_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "UNI_MassHealRing",
                                                                    "MAG_Shove_ACboost_Ring",
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "UNI_MassHealRing",
                                                                    "MAG_Shove_ACboost_Ring",
                                                                    "UNI_UND_RingOfMindShielding"
                                                                ],
                                                      "mainhand":  [
                                                                       "UND_SwordInStone",
                                                                       "MAG_Radiant_Radiating_Hammer"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield",
                                                                      "MAG_Safeguard_Shield",
                                                                      "MAG_LowHP_TemporaryHP_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_Hunting_Shortbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "金矮人(+HP)/木精灵/半高精灵 · 侍僧/贵族",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "6级解锁+魅力全豁免《守护光环》；7级解锁神技《守卫光环》——全队3米内【所有法术伤害直接减半】！",
                                                                    "cls":  "1-7古贤之誓圣武士",
                                                                    "lv":  "Lv1–7 (古贤双光环完全体)"
                                                                },
                                                                {
                                                                    "pick":  "补5级全施法者提供4环至圣斩槽与控场法术，如果主手想纯靠魅力砍也可改成「1咒剑7古贤4术」。",
                                                                    "cls":  "8-12剑舞诗人(防卫华舞+法位) 或 白龙术",
                                                                    "lv":  "Lv8–12 (5剑舞或5术士)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "游说",
                                                         "宗教",
                                                         "运动",
                                                         "医药"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "防卫 (+1 AC)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "祝福术",
                                                                                "庇护术",
                                                                                "人类定身术",
                                                                                "造水术(辅助)",
                                                                                "守护纽带"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "灵能反冲",
                                                                              "传输生命"
                                                                          ],
                                                             "buildPicks":  "守卫核心：站在队友 3m 内开《守护光环》+《守卫光环》+ 拿《维康妮亚的行走堡垒》给法术全豁免优势与抗性",
                                                             "cantrips":  [
                                                                              "恶毒嘲笑/神导术",
                                                                              "法师之手"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "古贤圣武士极易因为杀非敌对NPC(如未进入战斗状态直接偷袭暗杀)导致【破誓】！一旦破誓就会立刻失去7级《守卫光环》，需要找营地破誓骑士花1000金币赎罪。",
                                                              "downgradeRule":  "第二幕即可穿《精金板条甲》配《凯瑟里克盾牌》稳吃暴击免疫与摇晃减益。",
                                                              "virtualSlotNote":  "定位偏全队保命+前排扛压；如想要自己输出也爆炸，推荐转去玩上方的【复仇术帕】或【11奥法1咒剑】。",
                                                              "coreEngine":  "真正的铁桶救命神位：7级双光环让队友豁免+5且法术直伤减半，配《地狱骑士的骄傲/复苏之手》+《轻声承诺》用群体小治疗白嫖全队「剑伤/钝伤/穿刺物理全抗性 + 祝福术」！"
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
                                                    "head":  [
                                                                 "FOR_OgresForHire_HeadbandOfIntellect",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "MAG_ChargedLightning_Dash_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shove_ACboost_Ring",
                                                                  "PLA_SmugglerRing",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_Duergar_ShortswordOfFirstBlood"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Harold_HeavyCrossbow",
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_StrongString_Longbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_ofMarksmanship_Hat",
                                                                 "FOR_OgresForHire_HeadbandOfIntellect"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_BarbMonk_Defensive_Cloth",
                                                                  "MAG_Druid_Late_Hide_Armor_2"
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
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Psychic_MentalOverload_Ring",
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "MAG_PHB_OfLifestealing_Shortsword"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UND_StrengthChair_Leg"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_Critical_HidingCritical_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_EndGame_StuddedLeather_Armor",
                                                                  "MAG_Bhaalist_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "SCL_MastiffPoachers_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UNI_Cazador_RitualDagger"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UND_StrengthChair_Leg"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_TheVictory_Longbow",
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_StrongString_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "FOR_OgresForHire_HeadbandOfIntellect",
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                    "MAG_Druid_Magic_Hide_Armor"
                                                                ],
                                                      "gloves":  [
                                                                     "UNI_ARM_OfArchery_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                    "FOR_NightWalkers",
                                                                    "MAG_ChargedLightning_Dash_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "PLA_SmugglerRing",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Shove_ACboost_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Shove_ACboost_Ring",
                                                                    "PLA_SmugglerRing",
                                                                    "UND_SocietyOfBrilliance_DarkvisionRing"
                                                                ],
                                                      "mainhand":  [
                                                                       "UND_Duergar_ShortswordOfFirstBlood"
                                                                   ],
                                                      "offhand":  [
                                                                      "UND_StrengthChair_Leg",
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_BG_Harold_HeavyCrossbow",
                                                                     "MAG_BG_OfTheBanshee_Bow",
                                                                     "MAG_StrongString_Longbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "高精灵(加智力向或电爪)/吉斯洋基人 · 智者/士兵",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "3级选奥术射手拿核心《放逐箭》(直接放逐高威胁怪)+《爆裂箭》+《暗影箭》；4级神射手、6敏+2、7级「弧线折射」(射失时附赠再自动折射打旁边另一名敌人！)、8智+2、11级三打、12警觉。",
                                                                    "cls":  "1-12奥术射手战士(Patch 8 新子职)",
                                                                    "lv":  "Lv1–12 (纯职四专长三打)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "奥秘",
                                                         "察觉",
                                                         "运动",
                                                         "调查"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "箭术 (+2命中)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "魔法箭随短休回满充能，全程不需去商店刷特种箭！"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "黑洞"
                                                                          ],
                                                             "buildPicks":  "魔法箭矢必选：放逐箭(控场神技)、爆裂箭(AOE清杂)、暗影箭(致盲防反击)、穿刺箭",
                                                             "cantrips":  [
                                                                              "神导术(奥射赠送)",
                                                                              "次级幻影"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "上限不如吃满商店特种箭的【11/1巴尔甲弓战】和【10/1/1诗弓】，但前期开荒爽度、低长休续航和放逐控场完全对得起懒人玩家。",
                                                              "downgradeRule":  "若懒得拿副手《山丘力量棒》喂《泰坦弦弓》，Act 1 用《哈罗德》(挂灾祸降豁免帮放逐箭更稳)、Act 3 用《锻神旋涡》效果极佳。",
                                                              "virtualSlotNote":  "⚠️ 奥术射手的魔法箭 DC 吃【智力】！因此 Act 1 推荐先戴《弯曲的智力头带》(锁定17智)，到中后期再用自身 16 智或敏锐头叠满 DC。",
                                                              "coreEngine":  "极度舒适的懒人纯弓手：不用蹲商人刷《多靶箭》！靠 11 级三打配《奥术敏锐头盔》2箭叠高《奥术敏锐》直接把魔法箭的 DC 拉到敌人绝望（100%《放逐箭》直接清走大怪！）。"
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
                                                    "head":  [
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "GOB_DrowCommander_Leather_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_BG_Wondrous_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "ARM_DrunkGoblinRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "UND_Duergar_ShortswordOfFirstBlood",
                                                                     "UND_SwordInStone"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_StrengthChair_Leg",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_Harold_HeavyCrossbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_ofMarksmanship_Hat",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_BonusAttack_AgainstMarked_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Shadow_FogOfCloudDisengage_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_Druid_Late_Hide_Armor_2"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Fighter_ActionSurge_AttackBonus_Gloves",
                                                                   "UNI_ARM_OfArchery_Gloves",
                                                                   "MAG_Thunder_Reverberation_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Duergar_Sword_KingsKnife",
                                                                     "UND_SwordInStone"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UND_StrengthChair_Leg"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_OfTheBanshee_Bow",
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Monk_SoulPerception_Hat",
                                                                 "MAG_ElementalGish_ArcaneAcuity_Helmet",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGame_HalfPlate",
                                                                  "MAG_Bhaalist_Armor",
                                                                  "MAG_EndGame_Plate_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfTheMasters_Legacy_Gauntlet",
                                                                   "MAG_Fighter_ActionSurge_AttackBonus_Gloves",
                                                                   "MAG_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "MAG_Infernal_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "UNI_Cazador_RitualDagger",
                                                                     "MAG_Duergar_Sword_KingsKnife"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_PHB_Sentinel_Shield",
                                                                    "UND_StrengthChair_Leg"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_DeadShot_Longbow",
                                                                   "MAG_TheVictory_Longbow",
                                                                   "MAG_StrongString_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Gish_ArcaneSynergy_Circlet",
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_BarbMonk_Defensive_Cloth",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                                ],
                                                      "gloves":  [
                                                                     "UNI_ARM_OfArchery_Gloves",
                                                                     "MAG_Thunder_Reverberation_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                    "FOR_NightWalkers"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "MAG_Gish_WeaknessBranding_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Gish_ArcaneSynergy_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Duergar_Sword_KingsKnife",
                                                                       "UND_Duergar_ShortswordOfFirstBlood"
                                                                   ],
                                                      "offhand":  [
                                                                      "UND_StrengthChair_Leg",
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_BG_OfTheBanshee_Bow",
                                                                     "MAG_StrongString_Longbow",
                                                                     "MAG_Githborn_TelekineticBolt_HeavyCrossbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "木精灵(+1.5m移速)/半高精灵 · 异乡人/平民英雄",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "⚠️ 猎人游侠前 10 级非常平庸！建议前两幕先玩【幽域追踪者】，一到 11 级立刻去守墓人洗成「猎人」解锁神技《齐射》(无限无限用！一发AOE打爆半径3米内全员)。",
                                                                    "cls":  "1-10幽域追踪者 → 11级洗回猎人",
                                                                    "lv":  "Lv1–10 (强烈建议先玩幽追)"
                                                                },
                                                                {
                                                                    "pick":  "11级获得无限《齐射》(远程) / 《旋风斩》(近战)；12级挂战争牧师拿附赠第3发《齐射》+ 动作如潮(或黑洞聚怪)。",
                                                                    "cls":  "11猎人游侠 + 1战争牧师",
                                                                    "lv":  "Lv11–12 (1战争牧四齐射)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "察觉",
                                                         "隐匿",
                                                         "生存",
                                                         "运动"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "箭术 (+2命中) · 猎人3级选「巨人杀手」/「破阵者」",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "猎人印记",
                                                                                "大步奔行",
                                                                                "棘刺丛生",
                                                                                "祝福术(1牧)",
                                                                                "庇护术"
                                                                            ],
                                                             "illithid":  [
                                                                              "黑洞 (核心！！把全图怪吸进3米圈让一发《齐射》打中8个人！)",
                                                                              "弱者淘汰"
                                                                          ],
                                                             "buildPicks":  "核心神技：11级《齐射》(3米小圈内全部敌人同时各挨你一箭，而且无限白嫖不花任何特种箭！)",
                                                             "cantrips":  [
                                                                              "神导术(1牧)"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "与刺客玩法截然不同：刺客赌首回合受惊，11猎人赌「黑洞聚怪+无限齐射清屏」，千万别傻乎乎1级直接用猎人坐牢十级！",
                                                              "downgradeRule":  "如果队里已有《10/1/1诗弓》抢走了《泰坦弦弓》，猎人全程稳握《女妖之弓》打群体恐慌或第三幕拿《锻神旋涡》照样爽打。",
                                                              "virtualSlotNote":  "⚠️ 《齐射》完美触发武器自带全屏特效：如《女妖之弓》让被炸中的一群怪统统过恐慌豁免；配《巴尔甲》+《锻神旋涡》直接集体双倍穿刺蒸发。",
                                                              "coreEngine":  "队友或自己先手用《黑洞》聚怪，猎人主动作连放两发无消耗《齐射》——只要圈内站了5只怪，一轮就相当于免费打出 10~15 发普攻！配上《女妖之弓》(全团群体恐慌！)或《闪电/光耀戒指》直接把整场战斗变成割草。"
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
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                 "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                   "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_TerrainWalkers_Boots",
                                                                  "MAG_Violence_ViolenceOnDash_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Mobility_LowHP_Momentum_Ring",
                                                                  "MAG_Shove_ACboost_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Fire_AlwaysDippedInFire_Greatsword"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                 "UNI_DarkJusticiar_Helmet",
                                                                 "MAG_BarbMonk_Cloth_Hat_A_1_Late"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak",
                                                                  "UNI_DarkUrge_Bhaal_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MOO_Ketheric_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                  "MAG_ZOC_ForceConduit_ChainMail"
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
                                                    "amulet":  [
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet",
                                                                   "MAG_PHB_PeriaptofWoundClosure_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_PoR_OfVigilance_Halberd",
                                                                     "MAG_Githborn_Mindcrusher_Greatsword",
                                                                     "MAG_BG_DragonsBreath_Glaive"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_StrongString_Longbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_WYRM_OfBalduran_Helmet",
                                                                 "UNI_ARM_Sarevok_Horned_Helmet",
                                                                 "MAG_Infernal_Metal_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_Acid_AcidMeleeCounter_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGame_Plate_Armor",
                                                                  "MAG_Infernal_Plate_Armor",
                                                                  "MAG_Bhaalist_Armor"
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
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                   "MAG_TWN_Surgeon_ParalyzingCritical_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                  "MAG_RiskyAttack_Ring",
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Critical_CriticalExecution_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Giantslayer_Greatsword",
                                                                     "MAG_GreaterSilver_Greatsword",
                                                                     "MAG_BG_Sarevok_OfChaos_Greatsword"
                                                                 ],
                                                    "offhand":  [

                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_TheVictory_Longbow",
                                                                   "MAG_DeadShot_Longbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Helmet",
                                                                   "MAG_Mobility_MomentumOnCombatStart_Helmet",
                                                                   "MAG_Violence_ViolenceOnDamaged_Helmet"
                                                               ],
                                                      "cloak":  [
                                                                    "UNI_DarkUrge_Bhaal_Cloak"
                                                                ],
                                                      "chest":  [
                                                                    "MAG_MeleeDebuff_AttackDebuff2_OnDamage_SplintMail",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                    "MAG_Druid_Magic_Hide_Armor"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_ZOC_AdvantageOnMeleeAttackWhileSurounded_Gloves",
                                                                     "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_TerrainWalkers_Boots",
                                                                    "MAG_Violence_ViolenceOnDash_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_Healer_HealSelfPoisonWeapon_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Acid_AcidDamageOnWeaponAttack_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Mobility_LowHP_Momentum_Ring"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "MAG_Mobility_LowHP_Momentum_Ring",
                                                                    "MAG_Shove_ACboost_Ring"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Fire_AlwaysDippedInFire_Greatsword"
                                                                   ],
                                                      "offhand":  [

                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_StrongString_Longbow",
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_Hunting_Shortbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "吉斯洋基人(全套星界银剑专属1d6灵能增伤!)/半兽人 · 士兵",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "4级巨武器大师、6级凶蛮打手、8级力量+2、12级警觉；11级解锁一动作三刀，配动作如潮首回合保底砍6刀以上。或玩8战+4Patch8新子职「风流剑客」拿附赠甩腕！",
                                                                    "cls":  "1-12战斗大师(4专长+三打) 或 8战4风流剑客",
                                                                    "lv":  "Lv1–12 (12纯粹战师 / 或8战4风流)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "运动",
                                                         "察觉",
                                                         "威吓",
                                                         "洞悉"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "巨武器战斗 (重骰1/2点) 或 防卫 (+1 AC)",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "纯物理短休狂魔，靠《动作如潮》与《卓越骰》短休无限续航"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "运气不佳",
                                                                              "飞翔(第三幕免跳直飞贴脸)"
                                                                          ],
                                                             "buildPicks":  "必选战技：摔绊攻击(击倒拿近战优势)、缴械攻击(直接卸掉Boss武器)、精密攻击(补GWM命中)、恐吓攻击",
                                                             "cantrips":  [

                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "吃掉《永恒活力药水》+2力与第三幕《失落之镜》+2力的原生力量战士无需喝巨人药，药水槽可以直接喝《嗜血灵药》(杀敌多一动作=变相9刀！)。",
                                                              "downgradeRule":  "若走【8战师+4风流剑客】变体，需要换用灵巧武器（如《生死离别》长剑或《决斗者特权》/《舞蹈微风长刀》）才能触发偷袭与甩腕。",
                                                              "virtualSlotNote":  "⚠️ 第1.5幕山隘桥头对百夫长沃斯放《命令术·丢弃》(或熊蜜爪拍掉)可提前白嫖第三幕橙装《星界银剑》；不打算逃课走正常流程时，Act 1 老老实实用《正义神剑》或《碎魂者巨剑》。",
                                                              "coreEngine":  "最简单粗暴的物理天花板：拿全游戏最高白字大剑《博德安的巨人杀手》(+双倍力量伤！喝云巨人27力额外每刀+16)或《星界银剑》(吉斯人专属1d6)，先手《摔绊攻击》击倒再开《巨武器大师》+《凶蛮打手》砍完6刀。"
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
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_ChargedLightning_TempHP_Helmet",
                                                                 "ARM_CircletOfBlasting"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "UNI_RobeOfSummer",
                                                                  "FOR_SpiderQueen_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                  "FOR_NightWalkers",
                                                                  "UND_Tower_BootsFeatherFall"
                                                              ],
                                                    "amulet":  [
                                                                   "UND_SocietyOfBrilliance_MagicMissileNecklace",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingArcana"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "UNI_UND_RingOfMindShielding"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "UNI_Bow_SpellslotRecharge",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat",
                                                                 "MAG_CQCaster_SpellDCBonusWhileThreatened_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "MAG_OfArcanicAssault_Robe",
                                                                  "MAG_CQCaster_GainArcaneChargeOnDamaged_Robe"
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
                                                    "amulet":  [
                                                                   "UND_SocietyOfBrilliance_MagicMissileNecklace",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Thunder_ReverberationOnRangeSpellDamage_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "UND_SwordInStone",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "UND_SwordInStone",
                                                                    "ORI_Wyll_Infernal_Rapier",
                                                                    "MAG_BasicEnchanted_Quarterstaff"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_MagicMissile_HandCrossbow",
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_OfSharpCaster_Hat",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_OfArcanicDefense_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe"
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
                                                    "amulet":  [
                                                                   "UND_SocietyOfBrilliance_MagicMissileNecklace",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_RadiatingOrb_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_OfFeywildSparks_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_OfSpellPower_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "UNI_Cazador_RitualDagger",
                                                                    "MAG_ChargedLightning_Quarterstaff",
                                                                    "UND_SwordInStone"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_MagicMissile_HandCrossbow",
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                   "MAG_ChargedLightning_TempHP_Helmet",
                                                                   "ARM_CircletOfBlasting"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_ChargedLightning_BonusAC_Robe",
                                                                    "UNI_RobeOfSummer",
                                                                    "FOR_SpiderQueen_Robe"
                                                                ],
                                                      "gloves":  [
                                                                     "UNI_ARM_OfDefense_Gloves",
                                                                     "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots",
                                                                    "FOR_NightWalkers",
                                                                    "UND_Tower_BootsFeatherFall"
                                                                ],
                                                      "amulet":  [
                                                                     "UND_SocietyOfBrilliance_MagicMissileNecklace",
                                                                     "MAG_PHB_ofPower_Pearl_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "UND_Tower_RingArcana"
                                                                ],
                                                      "ring2":  [
                                                                    "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                    "UNI_UND_RingOfMindShielding"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_ChargedLightning_Quarterstaff",
                                                                       "MAG_BasicEnchanted_Quarterstaff"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_Safeguard_Shield",
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "UNI_Bow_SpellslotRecharge",
                                                                     "MAG_OfAwareness_Bow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "高精灵/半高精灵(免费拿盾牌与轻甲) · 智者/学者",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "⚠️ 10级前靠《心灵火花》+《法术火花》+《天崩》打基础必中伤害；10级解锁「强效塑能」——**每发魔法飞弹全部附加你的智力调整值(+5~+7)**，彻底质变！",
                                                                    "cls":  "1-12塑能学派法师",
                                                                    "lv":  "Lv1–12 (10级质变必中机枪)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "奥秘",
                                                         "历史",
                                                         "调查",
                                                         "宗教"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "1-3级持盾稳生存；4级/8级拿《双持客》同时握《玛科赫什基》+《狂想曲》",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "魔法飞弹(核心无视AC必中)",
                                                                                "护盾术",
                                                                                "迷踪步",
                                                                                "加速术",
                                                                                "法术反制",
                                                                                "奥图迷舞/冰风暴"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰(一发6段飞弹顺带收割半场残血！)",
                                                                              "飞翔"
                                                                          ],
                                                             "buildPicks":  "核心必带技能全围绕「单发多段触发」：魔法飞弹(1~6环必中)、炙热射线(补火伤)",
                                                             "cantrips":  [
                                                                              "火焰箭",
                                                                              "冻僵之触",
                                                                              "法师之手",
                                                                              "次级幻影"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 千万别被误导去点双持在 1-3 级！法师本身需要等 4/8 级点完《双持客》才能双拿双法杖（高精灵/半精灵可先持盾过渡）。",
                                                              "downgradeRule":  "也可混「1风暴牧+1术+10塑能法」或「2旧日+10塑能法」拿重甲、反制、或是高爆发；不混兼职则12塑能稳拿3个专长(双持客+智+2+警觉)。",
                                                              "virtualSlotNote":  "⚠️ 必须警惕会放《护盾术》免疫魔法飞弹的敌方施法者（如幽影之主/法师怪）——可以先让队友用反制或先打掉反应后再倾泻飞弹！",
                                                              "coreEngine":  "《魔法飞弹》天生 100% 必中、无视一切高 AC 与高闪避！靠《心灵火花》(多1发飞弹) + 《强效塑能》(每发+6) + 《法威手套/狂想曲》(+3伤) + 《无情光芒之戒》(+2光耀伤+叠光球) + 《生离死别·尖啸》(+1d4)，6环一发打出8颗导弹稳稳 200+ 零失误斩杀 Boss。"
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
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_ChargedLightning_TempHP_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_ChargedLightning_BonusAC_Robe",
                                                                  "UNI_RobeOfSummer",
                                                                  "FOR_SpiderQueen_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "GOB_DrowCommander_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingArcana"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "ARM_DrunkGoblinRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Safeguard_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "UNI_Bow_SpellslotRecharge"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_Frost_GenerateFrostOnStatusApply_Hat",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_Thunder_ArcaneAcuityOnThunderDamage_Hat"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak",
                                                                  "MAG_CQCaster_TempHPAfterCast_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_Frost_GenerateFrostOnDamage_Robe",
                                                                  "MAG_ChargedLightning_BonusAC_Robe"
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
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Frost_Frostbite_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Frost_GenerateSurfaceOnColdDamage_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_Radiant_RadiatingOrb_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                     "MAG_ChargedLightning_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_ChargedLightning_Quarterstaff",
                                                                    "MAG_BasicEnchanted_Quarterstaff"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_EndGameCaster_Hood",
                                                                 "MAG_Frost_GenerateFrostOnStatusApply_Hat",
                                                                 "MAG_GleamingSorcery_Hat"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CharismaCaster_Robe",
                                                                  "MAG_EndGameCaster_Robe",
                                                                  "MAG_Frost_GenerateFrostOnDamage_Robe"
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
                                                    "amulet":  [
                                                                   "MAG_ElementalGish_CantripBooster_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_LC_TheAmplifier_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_Frost_GenerateSurfaceOnColdDamage_Ring",
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_Radiant_DamageBonusOnIlluminatedTarget_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_OfFeywildSparks_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_Cold_IncreaseColdDamageOnCast_Staff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                    "MAG_Frost_Offhand_Dagger",
                                                                    "UNI_Cazador_RitualDagger"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_WYR_Hellrider_Longbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                   "MAG_ChargedLightning_TempHP_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_ChargedLightning_BonusAC_Robe",
                                                                    "UNI_RobeOfSummer",
                                                                    "FOR_SpiderQueen_Robe"
                                                                ],
                                                      "gloves":  [
                                                                     "UNI_ARM_OfDefense_Gloves",
                                                                     "DEN_RaidingParty_GoblinCaptain_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_PHB_ofPower_Pearl_Amulet",
                                                                     "GOB_DrowCommander_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "UND_Tower_RingArcana"
                                                                ],
                                                      "ring2":  [
                                                                    "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                    "ARM_DrunkGoblinRing"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_Cold_IncreaseColdDamageOnCast_Staff",
                                                                       "MAG_ChargedLightning_Quarterstaff",
                                                                       "MAG_BasicEnchanted_Quarterstaff"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_Safeguard_Shield",
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "UNI_Bow_SpellslotRecharge"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "人类/半精灵(盾牌护身) · 贵族/智者",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "1级自带《艾嘉西斯之铠》；4级双持客(悼霜+其他杖)或魅力+2；6级解锁冰系加魅力伤；8/12级补全双持与警觉。",
                                                                    "cls":  "1-12白龙脉术士",
                                                                    "lv":  "Lv1–12 (6级冰冻戏法质变)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "游说",
                                                         "奥秘",
                                                         "察觉",
                                                         "威吓"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "4级/8级拿《双持客》同时握《悼霜》+《玛科赫什基》；4级前单法杖或持盾",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "艾嘉西斯之铠",
                                                                                "冰刀术",
                                                                                "冰风暴(大范围滑冰摔倒)",
                                                                                "冰锥术",
                                                                                "加速术(成双双加速)",
                                                                                "法术反制"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰",
                                                                              "黑洞(把怪吸进同一滩冰水里一起冷冻易伤！)",
                                                                              "运气不佳"
                                                                          ],
                                                             "buildPicks":  "超魔：成双法术(只花1术法点一发《成双冷冻射线》冰两个！)、瞬发法术、精确法术",
                                                             "cantrips":  [
                                                                              "冷冻射线 (第一主力！成双0消耗清场)",
                                                                              "火焰箭",
                                                                              "次级幻影"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "与【水电工】是绝配双核，共享《造水术》提供的潮湿 2 倍易伤，但注意别带火系《灼热》装备以免把《覆霜》提前融化解除冻结！",
                                                              "downgradeRule":  "第二幕没拿到《威能长袍》时伤害会少约 35%，可暂时先用《冰噬长袍》+高环《冰风暴》过渡。",
                                                              "virtualSlotNote":  "⚠️ 全队记得穿好防滑倒鞋（《分崩离析的伏形夜影》或《白霜之靴》），防止自己家前排踩在冰面上尴尬滑倒打断专注！",
                                                              "coreEngine":  "造水挂「潮湿」(冰系 2 倍易伤) → 佩戴《威能长袍》+《元素强化项链》+ 6级白龙亲和 +《悼霜》，让 0 消耗的戏法《冷冻射线》一束射出 60~80 冰伤，靠《成双超魔》一回合炸两只，并用《雪花迸射》+《寒冬之握》铺满全图冰面把冲过来的近战怪全部滑倒强制跳过回合！"
                                                          }
                                      }
                   },
                   {
                       "id":  "moon_druid",
                       "tier":  "T1",
                       "category":  "变身坦克/物理",
                       "name":  "12 月亮德鲁伊 (枭熊/元素执政官)",
                       "classHints":  [
                                          "德鲁伊"
                                      ],
                       "subHints":  [
                                        "月亮结社"
                                    ],
                       "role":  "极致省心变身坦克：3条命容错 + 6级枭熊(酒馆双倍力量+飞扑倒伏) + 10级土/水元素执政官(附赠传送+三打)",
                       "progression":  "1-12级纯月亮德鲁伊：4级必点酒馆殴斗者(兽形态吃满力加值)；10级解锁元素执政官质变；12级补警觉/感知+2。",
                       "abilityStats":  "变身期物理三维由兽形态覆盖！起手 力8 敏14 体16 智8 感17 魅10（或无头皮 感16 体16）",
                       "feats":  "酒馆殴斗者(体+1) / 警觉 / 感知+2（或战地施法者）",
                       "elixir":  "嗜血灵药 / 警觉灵药（不喝力量药，枭熊/土执政官自带高力量）",
                       "coreSlots":  [
                                         "ring1",
                                         "head",
                                         "chest"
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
                                                    "head":  [
                                                                 "MAG_OfTheShapeshifter_Mask",
                                                                 "UNI_Druid_Helmet_Circlet",
                                                                 "MAG_Mobility_MomentumOnCombatStart_Helmet"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "MAG_Druid_Magic_Hide_Armor",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "UNI_RobeOfSummer"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "DEN_HellridersPride"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_TerrainWalkers_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "DEN_BearReward_Amulet",
                                                                   "MAG_PHB_ofPower_Pearl_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ShapeshiftersBurgeon_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "DEN_FaithwardenStaff",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_WoodWoad_Nature_Shield",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_OfAwareness_Bow",
                                                                   "MAG_Hunting_Shortbow"
                                                               ]
                                                },
                                      "Act 2":  {
                                                    "head":  [
                                                                 "MAG_OfTheShapeshifter_Mask",
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "UNI_Druid_Helmet_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Druid_Late_Hide_Armor_1",
                                                                  "MAG_Druid_Late_Hide_Armor_2",
                                                                  "MAG_CKM_SerpenScale_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Lesser_Infernal_Metal_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_TerrainWalkers_Boots",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ShapeshiftersBurgeon_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_Ring_Of_Protection"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_HAV_Sylvan_Scimitar",
                                                                     "MAG_BasicEnchanted_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_Druid_Ironvine_Shield",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_BG_Darkfire_Shortbow",
                                                                   "MAG_OfAwareness_Bow"
                                                               ]
                                                },
                                      "Act 3":  {
                                                    "head":  [
                                                                 "MAG_Druid_Wildshape_Hat",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak",
                                                                  "MAG_PHB_CloakOfProtection_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Druid_Moon_Magic_Leather_Armor",
                                                                  "MAG_Druid_Land_Magic_Leather_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Infernal_Metal_Gloves",
                                                                   "MAG_BG_OfDexterity_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "MAG_EndGame_Metal_Boots",
                                                                  "FOR_NightWalkers"
                                                              ],
                                                    "amulet":  [
                                                                   "SCE_KhalidsGift",
                                                                   "MAG_ofGreaterHealth_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_ShapeshiftersBurgeon_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_OfSpellPower_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_PHB_Sentinel_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_Gortash_HeavyCrossbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_OfTheShapeshifter_Mask",
                                                                   "UNI_Druid_Helmet_Circlet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_Druid_Magic_Hide_Armor",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_BG_OfDexterity_Gloves",
                                                                     "UNI_ARM_OfDefense_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "MAG_TerrainWalkers_Boots",
                                                                    "FOR_NightWalkers"
                                                                ],
                                                      "amulet":  [
                                                                     "DEN_BearReward_Amulet",
                                                                     "MAG_PHB_PeriaptofWoundClosure_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_ShapeshiftersBurgeon_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "mainhand":  [
                                                                       "DEN_FaithwardenStaff",
                                                                       "CRE_BloodOfLathander"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_WoodWoad_Nature_Shield",
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "MAG_Hunting_Shortbow"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "木精灵(+1.5m移动变身后依然生效!)/半高精灵 · 异乡人/侍僧",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "2级解锁附赠动作快速变身(野猪/蜘蛛/恐狼)；4级必点核心专长《酒馆殴斗者(体质+1)》；5级变身二打解锁！",
                                                                    "cls":  "1-5月亮结社德鲁伊",
                                                                    "lv":  "Lv1–5 (月德早期扛坝子)"
                                                                },
                                                                {
                                                                    "pick":  "6级解锁神级「枭熊形态」(超大体型高力量吃满酒馆双倍加值+飞扑群体击倒！)；8级警觉；10级解锁「土/水元素执政官」(自带三打与无消耗附赠传送)！",
                                                                    "cls":  "6-12纯月亮德鲁伊",
                                                                    "lv":  "Lv6–12 (枭熊飞扑与执政官三打)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "察觉",
                                                         "洞悉",
                                                         "自然",
                                                         "生存"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "变身期间全部武器/防具被动默认失效！只吃明确写了「在荒野形态下有效」的特化装备",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "荆棘丛生(变身前丢地面专注)",
                                                                                "召唤树精(每天白送免费队友)",
                                                                                "召唤元素(5/6环召大水/大土元素)",
                                                                                "英雄盛宴(6环全队免疫恐慌加血上限)"
                                                                            ],
                                                             "illithid":  [
                                                                              "弱者淘汰(变身攻击也触发！)",
                                                                              "灵能过载"
                                                                          ],
                                                             "buildPicks":  "核心机制：先人形态召唤树精/元素宠+开《荆棘丛生/召唤闪电》专注，再用附赠动作直接变身枭熊进场吃人",
                                                             "cantrips":  [
                                                                              "橡棍术(早期)",
                                                                              "神导术",
                                                                              "荆棘之鞭"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "千万不要给月亮德鲁伊戴《深渊召唤者》手套，你召的树精、元素和小怪全都不免疫癫狂，开战2回合全叛变反打自己人！",
                                                              "downgradeRule":  "如果不想 10 级只变成水/土元素执政官（注意元素执政官吃《酒馆殴斗者》的是【土执政官】徒手拳击，拿武器的水/气执政官不吃全部酒馆伤害，仅吃命中！）。",
                                                              "virtualSlotNote":  "⚠️ 避坑铁律：变身期间《奥术协同》《光耀法球》《精金甲》《大部分戒指手套》通通不生效！真正有用的仅《变形者的恩赐之戒》、《月照护甲》、《变形生物帽子》以及自带的《酒馆殴斗者》！",
                                                              "coreEngine":  "全游戏操作门槛最低、容错率最逆天的坦克：人形态先把《召唤树精》+《召唤次级/高阶元素》全部招出来当小弟，战斗第1回合先放《荆棘丛生》或《召雷术》拉住专注，立刻附赠变身《枭熊》吃满《酒馆殴斗者》+《月照护甲》+2AC 与每回合15临时血碾过去。被打空兽形态血条只变回满血人形，自带三条命！"
                                                          }
                                      }
                   },
                   {
                       "id":  "death_spore_druid",
                       "tier":  "T2",
                       "category":  "召唤法系",
                       "name":  "6 孢子德/6 死灵法 · 或 12 死亡牧 (亡灵大军)",
                       "classHints":  [
                                          "牧师",
                                          "德鲁伊",
                                          "法师"
                                      ],
                       "subHints":  [
                                        "死亡领域",
                                        "孢子结社",
                                        "死灵学派"
                                    ],
                       "role":  "Patch 8 死亡/死灵法师系玩法：免费《死灵珍爱》+ 孢子共生体双倍尸爆/真菌僵尸海，或 12 死亡牧无视死灵抗性双目标《敲钟》",
                       "progression":  "【6死灵法/6孢子德】1-6死灵法(强化操尸+秘法恢复) → 7-12孢子德(共生体护盾+真菌僵尸)；或【12死亡牧】1-12死亡牧(双目标死灵戏法+穿抗)",
                       "abilityStats":  "法系主智力/感知：力8 敏14 体16 智17(死灵法)/感17(死亡牧) 魅8",
                       "feats":  "双持客（法杖+盾/狂想曲） / 主施法属性+2 / 警觉",
                       "elixir":  "警觉灵药 / 嗜血灵药",
                       "coreSlots":  [
                                         "chest",
                                         "mainhand",
                                         "ring2"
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
                                                    "head":  [
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "UNI_Druid_Helmet_Circlet",
                                                                 "FOR_OgresForHire_HeadbandOfIntellect"
                                                             ],
                                                    "cloak":  [

                                                              ],
                                                    "chest":  [
                                                                  "FOR_SpiderQueen_Robe",
                                                                  "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail",
                                                                  "MAG_Druid_Magic_Hide_Armor"
                                                              ],
                                                    "gloves":  [
                                                                   "UNI_ARM_OfDefense_Gloves",
                                                                   "DEN_HellridersPride",
                                                                   "MAG_Zhentarim_Demonspirit_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_PHB_ofPower_Pearl_Amulet",
                                                                   "DEN_BearReward_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "UND_Tower_RingArcana"
                                                              ],
                                                    "ring2":  [
                                                                  "UND_SocietyOfBrilliance_DarkvisionRing",
                                                                  "ARM_DrunkGoblinRing"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_BasicEnchanted_Quarterstaff",
                                                                     "UND_Tower_StaffBlessMystra",
                                                                     "MAG_ChargedLightning_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_WoodWoad_Nature_Shield",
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
                                                                 "UNI_Druid_Helmet_Circlet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_PHB_CloakOfProtection_Cloak",
                                                                  "MAG_ElementalGish_AbsorbElements_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_CKM_SerpenScale_Armor",
                                                                  "MAG_Harpers_ArmorOfShadows",
                                                                  "MAG_OfArcanicAssault_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_BG_OfDexterity_Gloves",
                                                                   "MAG_Gish_ArcaneAcuity_Gloves",
                                                                   "MAG_Zhentarim_Demonspirit_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_Evasive_Shoes"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet",
                                                                   "MAG_Harpers_HarpersAmulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_OfFreeAction_Ring",
                                                                  "MAG_Shadow_BlindImmunity_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_BasicEnchanted_Quarterstaff",
                                                                     "ORI_Wyll_Infernal_Rapier"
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
                                                                 "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                 "MAG_WYRM_OfBalduran_Helmet"
                                                             ],
                                                    "cloak":  [
                                                                  "MAG_EndGameCaster_Cloak",
                                                                  "MAG_PHB_CloakOfDisplacement_Cloak"
                                                              ],
                                                    "chest":  [
                                                                  "MAG_Druid_Spore_Magic_Leather_Armor",
                                                                  "MAG_EndGameCaster_Robe"
                                                              ],
                                                    "gloves":  [
                                                                   "MAG_Arcanist_Gloves",
                                                                   "MAG_OfRevivify_Gloves",
                                                                   "MAG_Zhentarim_Demonspirit_Gloves"
                                                               ],
                                                    "boots":  [
                                                                  "FOR_NightWalkers",
                                                                  "MAG_EndGame_Metal_Boots"
                                                              ],
                                                    "amulet":  [
                                                                   "MAG_ofGreaterHealth_Amulet",
                                                                   "MAG_Restoration_SpellSlotRestoration_Amulet"
                                                               ],
                                                    "ring1":  [
                                                                  "MAG_OfUndeadServant_Ring",
                                                                  "MAG_PHB_OfFreeAction_Ring"
                                                              ],
                                                    "ring2":  [
                                                                  "MAG_PHB_Ring_Of_Protection",
                                                                  "MAG_PHB_OfRegeneration_Ring"
                                                              ],
                                                    "mainhand":  [
                                                                     "MAG_GreaterNecromancy_Staff",
                                                                     "MAG_TheChromatic_Staff",
                                                                     "MAG_OfSpellPower_Quarterstaff"
                                                                 ],
                                                    "offhand":  [
                                                                    "MAG_TheBulwark_Shield",
                                                                    "MAG_Ketheric_Shield"
                                                                ],
                                                    "ranged":  [
                                                                   "MAG_Gortash_HeavyCrossbow",
                                                                   "MAG_BG_Darkfire_Shortbow"
                                                               ]
                                                },
                                      "Act 1.5":  {
                                                      "head":  [
                                                                   "MAG_Shadow_SpellDCBonusWhileObscured_Circlet",
                                                                   "MAG_Radiant_Radiating_Helmet"
                                                               ],
                                                      "cloak":  [

                                                                ],
                                                      "chest":  [
                                                                    "MAG_Druid_Magic_Hide_Armor",
                                                                    "MAG_MeleeDebuff_AttackDebuff1_OnDamage_ScaleMail"
                                                                ],
                                                      "gloves":  [
                                                                     "MAG_BG_OfDexterity_Gloves",
                                                                     "MAG_Thunder_Reverberation_Gloves",
                                                                     "MAG_Zhentarim_Demonspirit_Gloves"
                                                                 ],
                                                      "boots":  [
                                                                    "FOR_NightWalkers",
                                                                    "MAG_Thunder_ReverberationOnStatusApply_Boots"
                                                                ],
                                                      "amulet":  [
                                                                     "MAG_PHB_ofPower_Pearl_Amulet",
                                                                     "MAG_ElementalGish_CantripBooster_Amulet"
                                                                 ],
                                                      "ring1":  [
                                                                    "MAG_Gish_PsychicDamageBonusWhileConcentrating_Ring",
                                                                    "MAG_PHB_Ring_Of_Protection"
                                                                ],
                                                      "ring2":  [
                                                                    "MAG_PHB_Ring_Of_Protection",
                                                                    "UND_Tower_RingArcana"
                                                                ],
                                                      "mainhand":  [
                                                                       "MAG_BasicEnchanted_Quarterstaff",
                                                                       "CRE_BloodOfLathander"
                                                                   ],
                                                      "offhand":  [
                                                                      "MAG_WoodWoad_Nature_Shield",
                                                                      "MAG_MeleeDebuff_AttackDebuff1_OnDamage_Shield"
                                                                  ],
                                                      "ranged":  [
                                                                     "MAG_OfAwareness_Bow",
                                                                     "UNI_Bow_SpellslotRecharge"
                                                                 ]
                                                  }
                                  },
                       "buildGuide":  {
                                          "raceBackground":  "木精灵/高精灵(补护盾/法师技能) · 智者/侍僧",
                                          "levelTimeline":  [
                                                                {
                                                                    "pick":  "【混搭召唤路线】6级死灵法解锁「强化亡灵」让每个骷髅/僵尸多+6HP与+3~4固定伤！或选【12死亡牧】1-12穿抗性双目标《敲钟》。",
                                                                    "cls":  "1-6死灵学派法师(或纯12死亡牧)",
                                                                    "lv":  "Lv1–6 (死灵法操尸/或死亡牧师)"
                                                                },
                                                                {
                                                                    "pick":  "2级拿「共生体」(最高+24/48临时护盾与孢子加伤)；6级拿「真菌侵染」反应将死去敌人复活成僵尸，与《亡灵之舞》食尸鬼凑出十几只大军。",
                                                                    "cls":  "7-12孢子结社德鲁伊",
                                                                    "lv":  "Lv7–12 (6孢子德海)"
                                                                }
                                                            ],
                                          "skills":  [
                                                         "奥秘",
                                                         "宗教",
                                                         "察觉",
                                                         "医药"
                                                     ],
                                          "keyChoices":  {
                                                             "fightingStyle":  "中甲+盾牌后排指挥；用《死灵珍爱》白嫖免蓝环位",
                                                             "secrets":  [

                                                                         ],
                                                             "coreSpells":  [
                                                                                "活化死尸(3/4/5环)",
                                                                                "枯萎术(死灵珍爱免费放!)",
                                                                                "死灵之舞(塞尔书)",
                                                                                "繁彩/毒云/死云术(亡灵免疫毒)",
                                                                                "英雄盛宴"
                                                                            ],
                                                             "illithid":  [
                                                                              "黑洞(聚怪让食尸鬼+僵尸围殴+加速孢子爆发)",
                                                                              "弱者淘汰"
                                                                          ],
                                                             "buildPicks":  "核心联动：先《死灵珍爱》吸收生命精华(下个死灵法术完全免费不花法术位！) + 孢子甲免费射《加速孢子》给全队",
                                                             "cantrips":  [
                                                                              "亡者丧钟(Patch 8 新神技·死亡牧可双目标!)",
                                                                              "骨寒",
                                                                              "神导术"
                                                                          ]
                                                         },
                                          "gearSynergy":  {
                                                              "respecPitfall":  "⚠️ 记住 6死灵法+6孢子德 是【完整12级施法者法术位】，只是单个职业只学到3环法术——所以《枯萎术/云杀》靠法师卷轴抄写学习高环法术位照样随便放！(注意卷轴施放吃后兼职职业属性，建议「1德/后法(主智)」或「1法/后德(主感)」严格统一)。",
                                                              "downgradeRule":  "如果嫌带几十只召唤物每回合操作太卡节奏，强烈推荐直接洗成【12纯死亡领域牧师】：Patch 8 新增穿死灵抗性+双目标《亡者丧钟》+ 双发《害人术》渠道神力，爽快干脆！",
                                                              "virtualSlotNote":  "⚠️ 手套栏替补里的《深渊召唤者》仅对「木乃伊/食尸鬼等免疫精神异常的亡灵」安全；一旦你同时召出了普通僵尸、元素或树精，戴《深渊召唤者》会导致它们陷入癫狂反咬自己！",
                                                              "coreEngine":  "第三幕拿到《孢子守护者护甲》+《死灵珍爱法杖》+《地穴领主戒指》后达到巅峰：用6环《死云术》(你召的骷髅僵尸全员毒免！)配合《孢子甲》附赠动作在战场上洒出一团让全队与召唤物全部加速的《加速孢子》，同时法杖杀敌回蓝无限白嫖高环《枯萎术》与《害人术》。"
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
                         "MAG_Force_Pike",
                         "MAG_Invisible_Pike",
                         "MAG_LowHP_IncreaseDamage_Greataxe"
                     ],
    "extraGear":  [
                      {
                          "id":  "WPN_ShadowBlade",
                          "zh":  "幽影之刃",
                          "en":  "Shadow Blade",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "spell",
                          "isTwoHanded":  false,
                          "effect":  "2d8 心灵伤害（3~4环升环 3d8 · 5~6环 4d8）；灵巧 · 轻型；攻击昏暗或黑暗中目标具优势（无需专注，持续至长休）。",
                          "source":  "法术召唤（2环法术「幽影之刃」/ 幽影之刃戒指，Lv3+ 即可使用，不占唯一装备冲突）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      18,
                                      17
                                  ]
                      },
                      {
                          "id":  "WPN_Scimitar_FlameBlade",
                          "zh":  "火焰刀",
                          "en":  "Flame Blade",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "spell",
                          "isTwoHanded":  false,
                          "effect":  "3d6 火焰伤害（4环升环 4d6 · 6环 5d6）；轻型；发出 3 米明亮光照（持续 10 回合，非专注）。",
                          "source":  "法术召唤（2环法术「火焰刀」：德鲁伊 / 墨菲斯托提夫林，Lv3+ 可用）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      19,
                                      17
                                  ]
                      },
                      {
                          "id":  "ARM_Leather_Body_1",
                          "zh":  "皮甲 +1",
                          "en":  "Leather Armour +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 12 (轻甲 · 全敏捷加值)；隐匿检定 +1。",
                          "source":  "通用商店/箱子随机刷出（第一幕中后期商人如林地艾隆、幽暗地域等）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      15,
                                      17
                                  ]
                      },
                      {
                          "id":  "ARM_Leather_Body_2",
                          "zh":  "皮甲 +2",
                          "en":  "Leather Armour +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 13 (轻甲 · 全敏捷加值)；隐匿 +1；敏捷豁免与属性检定 +1。",
                          "source":  "通用商店/箱子刷出（第二幕旅店/月出或第三幕铁匠铺）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      15,
                                      17
                                  ]
                      },
                      {
                          "id":  "ARM_StuddedLeather_Body_1",
                          "zh":  "镶嵌皮甲 +1",
                          "en":  "Studded Leather Armour +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 13 (轻甲 · 全敏捷加值)；受到的钝击伤害减少 1。",
                          "source":  "通用商店/箱子刷出（第一幕中后期商人/散塔林/幽暗地域）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      18,
                                      16
                                  ]
                      },
                      {
                          "id":  "ARM_StuddedLeather_Body_2",
                          "zh":  "镶嵌皮甲 +2",
                          "en":  "Studded Leather Armour +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 14 (轻甲 · 全敏捷加值)；受到的钝击伤害减少 1；先攻 +1。",
                          "source":  "通用商店/箱子刷出（第二幕中后期或第三幕各军火商）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      18,
                                      16
                                  ]
                      },
                      {
                          "id":  "ARM_Hide_Body_1",
                          "zh":  "兽皮甲 +1",
                          "en":  "Hide Armour +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 13 (中甲 · 敏捷加值上限+2)；敏捷豁免与属性检定 +1。",
                          "source":  "通用商店/箱子刷出（第一幕林地/地精营地/幽暗地域商人）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      3,
                                      1
                                  ]
                      },
                      {
                          "id":  "ARM_Hide_Body_2",
                          "zh":  "兽皮甲 +2",
                          "en":  "Hide Armour +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 14 (中甲 · 敏捷加值上限+2)；先攻 +1；敏捷豁免与属性检定 +1。",
                          "source":  "通用商店/箱子刷出（第二幕旅店/月出或第三幕各商人）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      3,
                                      1
                                  ]
                      },
                      {
                          "id":  "ARM_ScaleMail_Body_1",
                          "zh":  "鳞甲 +1",
                          "en":  "Scale Mail +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 15 (中甲 · 敏捷加值上限+2)；隐匿劣势；受到的挥砍伤害减少 1。",
                          "source":  "通用商店/箱子刷出（第一幕商人及复仇之炉/养育间）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      20,
                                      7
                                  ]
                      },
                      {
                          "id":  "ARM_ScaleMail_Body_2",
                          "zh":  "鳞甲 +2",
                          "en":  "Scale Mail +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 16 (中甲 · 敏捷加值上限+2)；隐匿劣势；先攻 +1；受到的挥砍伤害减少 1。",
                          "source":  "通用商店/箱子刷出（第二幕商人如戴摩、兰恩·塔夫或第三幕铁匠铺）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      20,
                                      7
                                  ]
                      },
                      {
                          "id":  "ARM_Breastplate_Body_1",
                          "zh":  "胸甲 +1",
                          "en":  "Breastplate +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 15 (中甲 · 敏捷加值上限+2 · 无隐匿劣势)；受到的穿刺伤害减少 1。",
                          "source":  "通用商店/箱子刷出（第一幕中后期商人及散塔林会）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      8,
                                      9
                                  ]
                      },
                      {
                          "id":  "ARM_Breastplate_Body_2",
                          "zh":  "胸甲 +2",
                          "en":  "Breastplate +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 16 (中甲 · 敏捷加值上限+2 · 无隐匿劣势)；受到的穿刺伤害减少 1；敏捷豁免与属性检定 +1。",
                          "source":  "通用商店/箱子刷出（第二幕商人或第三幕各军火商）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      8,
                                      9
                                  ]
                      },
                      {
                          "id":  "ARM_HalfPlate_Body_1",
                          "zh":  "半身板甲 +1",
                          "en":  "Half Plate +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 16 (中甲 · 敏捷加值上限+2)；隐匿劣势；受到的穿刺伤害减少 1。",
                          "source":  "通用商店/箱子刷出（第一幕中后期/养育间商人及随机战利品）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      12,
                                      13
                                  ]
                      },
                      {
                          "id":  "ARM_HalfPlate_Body_2",
                          "zh":  "半身板甲 +2",
                          "en":  "Half Plate +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 17 (中甲 · 敏捷加值上限+2)；隐匿劣势；受到的穿刺伤害减少 2。",
                          "source":  "通用商店/箱子刷出（第二幕高好感商人或第三幕各军火商）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      12,
                                      13
                                  ]
                      },
                      {
                          "id":  "ARM_ChainMail_Body_1",
                          "zh":  "链甲 +1",
                          "en":  "Chain Mail +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 17 (重甲)；隐匿劣势；受到的挥砍伤害减少 1。",
                          "source":  "通用商店/箱子刷出（第一幕中后期商人及幽暗地域）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      7,
                                      8
                                  ]
                      },
                      {
                          "id":  "ARM_ChainMail_Body_2",
                          "zh":  "链甲 +2",
                          "en":  "Chain Mail +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 18 (重甲)；隐匿劣势；受到的挥砍伤害减少 2。",
                          "source":  "通用商店/箱子刷出（第二幕及第三幕重甲商人）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      7,
                                      8
                                  ]
                      },
                      {
                          "id":  "ARM_Splint_Body_1",
                          "zh":  "板条甲 +1",
                          "en":  "Splint Armour +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 18 (重甲)；隐匿劣势；受到的穿刺伤害减少 1。",
                          "source":  "通用商店/箱子刷出（第二幕旅店/月出及第三幕商人）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      7,
                                      17
                                  ]
                      },
                      {
                          "id":  "ARM_Splint_Body_2",
                          "zh":  "板条甲 +2",
                          "en":  "Splint Armour +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 19 (重甲)；隐匿劣势；受到的穿刺伤害减少 1；力量豁免与属性检定 +1。",
                          "source":  "通用商店/箱子刷出（第二幕后期及第三幕铁匠铺）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      7,
                                      17
                                  ]
                      },
                      {
                          "id":  "ARM_Plate_Body_1",
                          "zh":  "板甲 +1",
                          "en":  "Plate Armour +1",
                          "slot":  "护甲/服装",
                          "rarity":  "Uncommon",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 19 (重甲)；隐匿劣势；受到的穿刺伤害减少 1。",
                          "source":  "通用商店/箱子刷出（第二幕旅店/月出或第三幕各大商店）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      12,
                                      15
                                  ]
                      },
                      {
                          "id":  "ARM_Plate_Body_2",
                          "zh":  "板甲 +2",
                          "en":  "Plate Armour +2",
                          "slot":  "护甲/服装",
                          "rarity":  "Rare",
                          "act":  "第三幕",
                          "region":  "第三幕 · 通用/法术配装",
                          "regionOrder":  59,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "基础 AC 20 (重甲)；隐匿劣势；受到的所有物理伤害(挥砍/穿刺/钝击)减少 2。",
                          "source":  "通用商店/箱子刷出（第三幕下城区戴摩/各大军火商）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      12,
                                      15
                                  ]
                      },
                      {
                          "id":  "ARM_Shield_1",
                          "zh":  "盾牌 +1",
                          "en":  "Shield +1",
                          "slot":  "盾牌",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "护甲等级(AC) +3 (基础+2 + 魔法加值+1)。",
                          "source":  "通用商店/箱子刷出（第二幕及第三幕各大商人）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      1,
                                      1
                                  ]
                      },
                      {
                          "id":  "ARM_Shield_2",
                          "zh":  "盾牌 +2",
                          "en":  "Shield +2",
                          "slot":  "盾牌",
                          "rarity":  "VeryRare",
                          "act":  "第三幕",
                          "region":  "第三幕 · 通用/法术配装",
                          "regionOrder":  59,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "护甲等级(AC) +4 (基础+2 + 魔法加值+2)。",
                          "source":  "通用商店/箱子刷出（第三幕高级军火商及宝箱）",
                          "tags":  [

                                   ],
                          "spr":  [
                                      1,
                                      1
                                  ]
                      },
                      {
                          "id":  "WPN_Dagger_1",
                          "zh":  "匕首 +1",
                          "en":  "Dagger +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d4 穿刺 (+1)；灵巧 · 轻型 · 投掷。",
                          "source":  "第一幕起各大商人/箱子通用过渡武器",
                          "tags":  [

                                   ],
                          "spr":  [
                                      8,
                                      3
                                  ]
                      },
                      {
                          "id":  "WPN_Dagger_2",
                          "zh":  "匕首 +2",
                          "en":  "Dagger +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d4 穿刺 (+2)；灵巧 · 轻型 · 投掷。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      8,
                                      3
                                  ]
                      },
                      {
                          "id":  "WPN_Shortsword_1",
                          "zh":  "短剑 +1",
                          "en":  "Shortsword +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 穿刺 (+1)；灵巧 · 轻型。",
                          "source":  "第一幕起各大商人/箱子通用过渡武器",
                          "tags":  [

                                   ],
                          "spr":  [
                                      18,
                                      1
                                  ]
                      },
                      {
                          "id":  "WPN_Shortsword_2",
                          "zh":  "短剑 +2",
                          "en":  "Shortsword +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 穿刺 (+2)；灵巧 · 轻型。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      18,
                                      1
                                  ]
                      },
                      {
                          "id":  "WPN_Scimitar_1",
                          "zh":  "弯刀 +1",
                          "en":  "Scimitar +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 挥砍 (+1)；灵巧 · 轻型。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      6,
                                      8
                                  ]
                      },
                      {
                          "id":  "WPN_Scimitar_2",
                          "zh":  "弯刀 +2",
                          "en":  "Scimitar +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 挥砍 (+2)；灵巧 · 轻型。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      6,
                                      8
                                  ]
                      },
                      {
                          "id":  "WPN_Rapier_1",
                          "zh":  "细剑 +1",
                          "en":  "Rapier +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d8 穿刺 (+1)；灵巧。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      12,
                                      2
                                  ]
                      },
                      {
                          "id":  "WPN_Rapier_2",
                          "zh":  "细剑 +2",
                          "en":  "Rapier +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d8 穿刺 (+2)；灵巧。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      12,
                                      2
                                  ]
                      },
                      {
                          "id":  "WPN_Longsword_1",
                          "zh":  "长剑 +1",
                          "en":  "Longsword +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d8 挥砍 (+1) / 双手 1d10；多用。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      5,
                                      4
                                  ]
                      },
                      {
                          "id":  "WPN_Longsword_2",
                          "zh":  "长剑 +2",
                          "en":  "Longsword +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d8 挥砍 (+2) / 双手 1d10；多用。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      5,
                                      4
                                  ]
                      },
                      {
                          "id":  "WPN_Quarterstaff_1",
                          "zh":  "长棍 +1",
                          "en":  "Quarterstaff +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 钝击 (+1) / 双手 1d8；多用。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      20,
                                      3
                                  ]
                      },
                      {
                          "id":  "WPN_Quarterstaff_2",
                          "zh":  "长棍 +2",
                          "en":  "Quarterstaff +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 钝击 (+2) / 双手 1d8；多用。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      20,
                                      3
                                  ]
                      },
                      {
                          "id":  "WPN_Warhammer_1",
                          "zh":  "战锤 +1",
                          "en":  "Warhammer +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d8 钝击 (+1) / 双手 1d10；多用。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      7,
                                      5
                                  ]
                      },
                      {
                          "id":  "WPN_Warhammer_2",
                          "zh":  "战锤 +2",
                          "en":  "Warhammer +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d8 钝击 (+2) / 双手 1d10；多用。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      7,
                                      5
                                  ]
                      },
                      {
                          "id":  "WPN_Greatsword_1",
                          "zh":  "巨剑 +1",
                          "en":  "Greatsword +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  true,
                          "effect":  "武器伤害 2d6 挥砍 (+1)；双手 · 重型。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      17,
                                      2
                                  ]
                      },
                      {
                          "id":  "WPN_Greatsword_2",
                          "zh":  "巨剑 +2",
                          "en":  "Greatsword +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  true,
                          "effect":  "武器伤害 2d6 挥砍 (+2)；双手 · 重型。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      17,
                                      2
                                  ]
                      },
                      {
                          "id":  "WPN_Greataxe_1",
                          "zh":  "巨斧 +1",
                          "en":  "Greataxe +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  true,
                          "effect":  "武器伤害 1d12 挥砍 (+1)；双手 · 重型。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      15,
                                      1
                                  ]
                      },
                      {
                          "id":  "WPN_Greataxe_2",
                          "zh":  "巨斧 +2",
                          "en":  "Greataxe +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  true,
                          "effect":  "武器伤害 1d12 挥砍 (+2)；双手 · 重型。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      15,
                                      1
                                  ]
                      },
                      {
                          "id":  "WPN_Maul_1",
                          "zh":  "巨锤 +1",
                          "en":  "Maul +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  true,
                          "effect":  "武器伤害 2d6 钝击 (+1)；双手 · 重型。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      21,
                                      15
                                  ]
                      },
                      {
                          "id":  "WPN_Maul_2",
                          "zh":  "巨锤 +2",
                          "en":  "Maul +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  true,
                          "effect":  "武器伤害 2d6 钝击 (+2)；双手 · 重型。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      21,
                                      15
                                  ]
                      },
                      {
                          "id":  "WPN_Halberd_1",
                          "zh":  "戟 +1",
                          "en":  "Halberd +1",
                          "slot":  "近战武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  true,
                          "effect":  "武器伤害 1d10 挥砍 (+1)；双手 · 长触及 · 重型。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      1,
                                      7
                                  ]
                      },
                      {
                          "id":  "WPN_Halberd_2",
                          "zh":  "戟 +2",
                          "en":  "Halberd +2",
                          "slot":  "近战武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  true,
                          "effect":  "武器伤害 1d10 挥砍 (+2)；双手 · 长触及 · 重型。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      1,
                                      7
                                  ]
                      },
                      {
                          "id":  "WPN_Longbow_1",
                          "zh":  "长弓 +1",
                          "en":  "Longbow +1",
                          "slot":  "远程武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d8 穿刺 (+1)；双手 · 重型。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      7,
                                      2
                                  ]
                      },
                      {
                          "id":  "WPN_Longbow_2",
                          "zh":  "长弓 +2",
                          "en":  "Longbow +2",
                          "slot":  "远程武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d8 穿刺 (+2)；双手 · 重型。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      7,
                                      2
                                  ]
                      },
                      {
                          "id":  "WPN_Shortbow_1",
                          "zh":  "短弓 +1",
                          "en":  "Shortbow +1",
                          "slot":  "远程武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 穿刺 (+1)；双手。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      2,
                                      1
                                  ]
                      },
                      {
                          "id":  "WPN_Shortbow_2",
                          "zh":  "短弓 +2",
                          "en":  "Shortbow +2",
                          "slot":  "远程武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 穿刺 (+2)；双手。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      2,
                                      1
                                  ]
                      },
                      {
                          "id":  "WPN_HeavyCrossbow_1",
                          "zh":  "重弩 +1",
                          "en":  "Heavy Crossbow +1",
                          "slot":  "远程武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d10 穿刺 (+1)；双手 · 重型。",
                          "source":  "第一幕起各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      6,
                                      2
                                  ]
                      },
                      {
                          "id":  "WPN_HeavyCrossbow_2",
                          "zh":  "重弩 +2",
                          "en":  "Heavy Crossbow +2",
                          "slot":  "远程武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d10 穿刺 (+2)；双手 · 重型。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      6,
                                      2
                                  ]
                      },
                      {
                          "id":  "WPN_HandCrossbow_1",
                          "zh":  "手弩 +1",
                          "en":  "Hand Crossbow +1",
                          "slot":  "远程武器",
                          "rarity":  "Uncommon",
                          "act":  "第一幕",
                          "region":  "第一幕 · 通用/法术配装",
                          "regionOrder":  29,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 穿刺 (+1)；轻型（支持双持手弩）。",
                          "source":  "第一幕起戴摩/各大商人刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      14,
                                      5
                                  ]
                      },
                      {
                          "id":  "WPN_HandCrossbow_2",
                          "zh":  "手弩 +2",
                          "en":  "Hand Crossbow +2",
                          "slot":  "远程武器",
                          "rarity":  "Rare",
                          "act":  "第二幕",
                          "region":  "第二幕 · 通用/法术配装",
                          "regionOrder":  39,
                          "tier":  "normal",
                          "isCore":  false,
                          "isNonUnique":  true,
                          "gearKind":  "generic",
                          "isTwoHanded":  false,
                          "effect":  "武器伤害 1d6 穿刺 (+2)；轻型（支持双持手弩）。",
                          "source":  "第二幕起各军火商刷出",
                          "tags":  [

                                   ],
                          "spr":  [
                                      14,
                                      5
                                  ]
                      }
                  ]
};
