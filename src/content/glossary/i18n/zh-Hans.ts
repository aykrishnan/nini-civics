import type { GlossaryLocale } from "../terms";

// Simplified Chinese draft translation of the N-400 glossary, pending
// native-speaker review. English quotes from the Oath stay in English,
// because that is what the officer will say.
export const zhHans: GlossaryLocale = {
  status: "machine-draft",
  groups: {
    oath: "效忠宣誓",
    security: "政府与安全",
    conduct: "品行与犯罪",
    immigration: "移民经历",
    military: "兵役",
  },
  terms: {
    allegiance: {
      meaning: "对一个国家的忠诚。在效忠宣誓中，新公民承诺忠于美国及其宪法。",
      example: "\"I will bear true faith and allegiance to the same\" 的意思是“我将真诚地忠于美国的宪法和法律”。",
    },
    renounce: {
      meaning: "正式放弃某样东西。在宣誓中，你要放弃（renounce）对以前效忠的任何外国统治者或国家的忠诚。",
      example: "\"I absolutely and entirely renounce and abjure all allegiance... to any foreign prince, potentate, state, or sovereignty\" 的意思是你不再对原来国家的政府负有效忠义务。",
    },
    "title-of-nobility": {
      meaning: "在家族中世代相传的特殊头衔，例如公爵、伯爵、侯爵或男爵。美国没有贵族，所以新公民必须放弃这类头衔。",
      example: "如果某人在原籍国继承了“伯爵”头衔，成为美国公民时就要放弃它。大学学位或“医生（Doctor）”这样的职业称号不属于贵族头衔。",
    },
    "bear-arms": {
      meaning: "\"Bear arms\" 指携带武器并在美国军队中作战。\"Noncombatant service\"（非战斗服务）指在不参加战斗的情况下协助军队，例如担任医护兵。\"Work of national importance under civilian direction\" 指在文职机构领导下为国家从事重要的非军事工作。",
      example: "宣誓中问你是否会在“法律要求时”（when required by the law）做这些事。有些人因宗教或深刻的道德信念，可以进行修改后的宣誓。如果这可能适用于你，请咨询律师。",
    },
    overthrow: {
      meaning: "用武力而不是通过选举或法律手段使一个政府下台。\"Advocate\" 指公开支持或鼓动某事。",
      example: "策划或鼓动武装袭击以夺取政权，就是鼓吹推翻政府。通过投票让领导人下台，或和平地抗议某项政策，则不是。",
    },
    sabotage: {
      meaning: "为了削弱政府、军队或组织而故意损坏或摧毁财产、设备或系统。",
      example: "为了造成危害而偷偷破坏发电厂或切断军事通信线路，就是蓄意破坏（sabotage）。",
    },
    "terrorist-organization": {
      meaning: "对普通民众使用暴力或威胁，以制造恐惧或迫使政府做某事的团体。N-400 会问你是否曾经是这类团体的成员，或以任何方式帮助过它。",
      example: "为了向政府施压而炸毁市场就是恐怖主义。向这类团体提供金钱、物资或住处，即使你没有参与暴力，也可能算作“支持”（support）。",
    },
    "totalitarian-party": {
      meaning: "极权政党是控制一个国家生活的方方面面、不允许任何反对派存在的政党。共产党是其中一个例子。N-400 会问你是否曾经是这类政党的成员或与其有关联。",
      example: "在一些国家，从事某些工作或进入某些学校必须加入执政党。即便如此，你也必须如实回答；你的情况会如何处理，请咨询律师。",
    },
    genocide: {
      meaning: "意图全部或部分消灭某个民族、族裔、种族或宗教群体的行为，例如因为他们的身份而杀害其成员或对其造成严重伤害。",
      example: "纳粹德国杀害约六百万犹太人的大屠杀，以及 1994 年卢旺达对图西族人的屠杀，都被认定为种族灭绝。",
    },
    torture: {
      meaning: "故意使他人遭受严重的身体或精神痛苦，通常由代表政府或武装团体的人实施，目的是惩罚、恐吓或获取信息。",
      example: "殴打囚犯以逼取口供就是酷刑。",
    },
    persecution: {
      meaning: "因为种族、宗教、国籍、特定社会群体成员身份或政治观点而严重伤害或惩罚他人。N-400 会问你是否曾经参与迫害他人。",
      example: "因为人们信仰少数派宗教而逮捕并殴打他们，就是迫害。",
    },
    "armed-group": {
      meaning: "不属于国家正规军队的武装团体。民兵或治安维持会由武装平民组成；准军事组织按军队方式编组；游击队、叛军和起义者与政府作战。",
      example: "社区里的武装“自卫队”，或与政府作战的叛军，都算在内。N-400 会问你是否曾经参加或帮助过这样的团体，无论担任什么角色，即使只是做饭或站岗。",
    },
    "child-soldier": {
      meaning: "让 15 岁以下的儿童加入武装团体，或利用儿童参加战斗或协助战斗（例如当信使、看守或间谍）。",
      example: "一个武装团体从村子里带走 13 岁的孩子为战斗人员运送物资，就是在使用童兵。",
    },
    "arrested-cited-detained": {
      meaning: "Arrested（被逮捕）：被警察拘押。Cited（被传讯）：收到罚单或要求出庭的书面通知。Detained（被拘留）：被警察或官员扣留，即使时间很短，即使从未被起诉。",
      example: "无证驾驶被开罚单就属于 citation。即使记录已被封存、删除或撤销，即使事情发生在其他国家，N-400 也会问到。如果你不确定是否要填写某件事，请咨询律师。",
    },
    "habitual-drunkard": {
      meaning: "经常大量饮酒、经常喝醉，以致成为生活常态的人。",
      example: "晚饭时喝一杯葡萄酒不会让人成为惯性酗酒者。多年来几乎天天喝醉则可能是。",
    },
    prostitution: {
      meaning: "以性行为换取金钱或其他报酬。N-400 还会问到 \"procuring\"（招揽卖淫）：为卖淫寻找或安排人员，或从中获取钱财。",
      example: "经营为顾客安排有偿性服务的生意，就属于招揽卖淫。",
    },
    "controlled-substance": {
      meaning: "其制造、持有或销售受美国联邦法律管制的药物或化学品，例如可卡因、海洛因、甲基苯丙胺，以及许多没有处方而使用的处方药。根据联邦法律，大麻仍然是受管制物质，即使在大麻合法的州也是如此。",
      example: "在你所在的州合法地从商店购买大麻，仍可能影响移民申请，因为移民事务遵循联邦法律。如果这适用于你，请在面试前咨询律师。",
    },
    smuggling: {
      meaning: "违法地偷偷运送货物或人员越过边境。N-400 会问你是否曾经帮助任何人非法进入或试图进入美国。",
      example: "把人藏在车里开车越过边境，或付钱让偷渡者把亲戚带进来，都可能算在内。如果发生过类似的事，即使是很久以前，也请咨询律师。",
    },
    polygamy: {
      meaning: "同时与一个以上的人保持婚姻关系。",
      example: "一个男子同时合法地娶了两个妻子，即使在允许这样做的国家，也属于一夫多妻（polygamy）。",
    },
    "false-claim-citizenship": {
      meaning: "在不是美国公民的情况下，口头、书面或在表格上勾选声称自己是美国公民。N-400 还会问你是否曾经在美国登记投票或参加投票。",
      example: "在成为公民之前，在求职表或选民登记表上勾选“美国公民”就算在内。这可能很严重；如果发生过，请在申请前咨询律师。",
    },
    removal: {
      meaning: "Removal（遣返，也叫 deportation 驱逐出境）指美国政府正式将某人送出美国。\"Removal proceedings\"（遣返程序）指移民法庭审理某人能否留在美国的案件。",
      example: "如果你曾经收到移民法庭的出庭通知（Notice to Appear），你就经历过遣返程序，即使案件结果对你有利。",
    },
    "good-moral-character": {
      meaning: "入籍的一项法律要求：在申请前规定的期间内（通常是最近 5 年，如与美国公民结婚则为 3 年），直到宣誓仪式为止，你的行为必须符合法律对一个负责任的社区成员的期望。许多“你是否曾经”的问题就是用来核查这一点的。",
      example: "按时纳税、抚养子女和遵守法律，有助于证明你品行良好。对移民官说谎可能对你不利，这也是必须始终说实话的又一个原因。",
    },
    "selective-service": {
      meaning: "美国的一项制度，用来登记如果国会恢复征兵时可能被征召入伍的男子名单。大多数居住在美国的男子，包括绿卡持有者，必须在 18 至 25 岁之间登记。",
      example: "一名 20 岁时持绿卡移居美国的男子，一般必须登记。N-400 会问你是否登记过。如果你已超过 26 岁且从未登记，请咨询律师。",
    },
    desert: {
      meaning: "未经允许离开军队，并且不打算回去。",
      example: "一名士兵在战争期间离开基地后再也没有回去，就是逃兵（deserted）。（这个英文单词和表示沙漠的 \"desert\" 拼法相同，但意思是擅离职守。）",
    },
  },
};
