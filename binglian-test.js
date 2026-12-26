
    // ==================== 顶部配置区（改这里就行） ====================
    const ACCESS_CODE = "5201"; // 4位统一验证码，直接修改引号里的4位字符即可
    // =================================================================
  

    (function () {
      "use strict";

      // 5个核心维度定义
      const DIMENSIONS = [
        { key: "possess", label: "占有欲" },
        { key: "depend", label: "依存度" },
        { key: "delusion", label: "妄想力" },
        { key: "action", label: "行动力" },
        { key: "exclusivity", label: "排他性" }
      ];

      // 50道原创恋爱生活场景题（第二人称、扎心不刻薄、无危险行为美化、无医疗词）
      // 每个选项均给对应维度加分，选项强度顺序错落排布
      const QUESTIONS = [
        {
          scene: "消息未回",
          text: "你发了句“晚上吃什么”，过了3小时他还没回，但你刷到他10分钟前刚给朋友点了赞。这时你会？",
          options: [
            { text: "秒截屏发给他，直接问“有空点赞没空回我？”", scores: { action: 4, possess: 2 } },
            { text: "切回聊天框盯着最后一句发呆，开始琢磨是不是我刚才语气太无聊了", scores: { delusion: 3, depend: 3 } },
            { text: "干脆自己去点外卖，顺便把手机扣一边，等他想起来再说", scores: { depend: 1 } },
            { text: "心里堵得慌，故意发一条仅他可见的朋友圈，等他主动来哄", scores: { action: 2, depend: 2, exclusivity: 1 } }
          ]
        },
        {
          scene: "异性互动",
          text: "聚餐时，他和一个异性同事聊得特别投机，头凑得很近，笑得眼角都弯了。你的第一反应是？",
          options: [
            { text: "觉得他社交挺大方，自己专心干饭，偶尔搭句话", scores: { exclusivity: 1 } },
            { text: "表面微笑夹菜，心里已经把那个女生的头像和朋友圈翻了个遍", scores: { delusion: 2, exclusivity: 3 } },
            { text: "自然地挽住他的胳膊递杯水，顺便把话题拉回你们俩身上", scores: { possess: 3, action: 2 } },
            { text: "笑容当场消失，桌下轻轻踢他一脚，回去路上必须让他解释清楚", scores: { exclusivity: 4, possess: 2, action: 1 } }
          ]
        },
        {
          scene: "遗忘纪念日",
          text: "你们在一起一周年纪念日，零点过去大半天，他发来的第一条消息却是“今天好累”。你会？",
          options: [
            { text: "直接提醒“今天一周年哦”，顺便撒娇让他晚上补顿大餐", scores: { action: 1, depend: 1 } },
            { text: "忍着失落回“辛苦啦”，心里却悄悄把日期记在小本本上越想越委屈", scores: { depend: 3, delusion: 2 } },
            { text: "把提前准备好的礼物收起来，语音电话打过去直球问他“今天什么日子”", scores: { action: 4, possess: 1 } },
            { text: "一整晚提不起劲，觉得“连这种日子都能忘，我是不是没那么重要了”", scores: { depend: 4, delusion: 3 } }
          ]
        },
        {
          scene: "手机朝下",
          text: "一起吃饭时，他去洗手间前顺手把手机屏幕朝下扣在桌上，平时他都是随便一放。此时你脑子里闪过的是？",
          options: [
            { text: "脑内瞬间警铃大作，连“他是不是在跟别人暧昧”的剧情都排好了", scores: { delusion: 4, exclusivity: 2 } },
            { text: "多看了两眼，等他回来半开玩笑地问“怎么今天藏这么严实”", scores: { action: 2, possess: 2 } },
            { text: "大概是怕桌面油污弄脏屏幕吧，继续刷自己的手机", scores: { delusion: 1 } },
            { text: "胃口突然少了一半，趁他坐下时一直留意他回消息时的微表情", scores: { delusion: 3, possess: 2 } }
          ]
        },
        {
          scene: "置顶排位",
          text: "你无意间瞄到他的微信列表，你并不是唯一置顶，前面还排着工作群和哥们群。你会怎么想？",
          options: [
            { text: "当场拿过他手机撒娇，把自己拖到最顶上才满意", scores: { possess: 4, action: 2 } },
            { text: "工作群置顶很正常啊，人在我身边比排第几个重要", scores: { possess: 1 } },
            { text: "嘴上不说，但心里有点酸，总觉得自己在他眼里不够特别", scores: { exclusivity: 3, depend: 2 } },
            { text: "顺口提一句“原来我排在工作后面呀”，看他会不会主动调整", scores: { possess: 2, exclusivity: 2 } }
          ]
        },
        {
          scene: "突然换头像",
          text: "睡前点开他的主页，发现他换了一个你没见过的头像，签名也改成了一句略带伤感的歌词。你会？",
          options: [
            { text: "顺手搜一下那句歌词和头像出处，看看是不是某个隐藏的“情侣款”", scores: { delusion: 4, exclusivity: 2 } },
            { text: "立刻发消息问“怎么突然换风格了，今天不开心吗？”", scores: { action: 2, depend: 2 } },
            { text: "觉得挺酷的，点个赞就安心睡觉了", scores: { delusion: 1 } },
            { text: "瞬间清醒睡不着，开始复盘最近三天我是不是哪句话惹到他了", scores: { delusion: 3, depend: 3 } }
          ]
        },
        {
          scene: "周末独处",
          text: "周六早上他发消息说“这周太累了，周末想一个人在家打游戏放空”，意思是这周不见面了。你的反应是？",
          options: [
            { text: "太好了，我正好也可以赖床追剧、约闺蜜喝下午茶", scores: { depend: 1 } },
            { text: "回一句“好吧那你好好休息”，但整个周末刷手机都心不在焉", scores: { depend: 3, delusion: 1 } },
            { text: "提议“那我去你家各玩各的，我不吵你，陪着你就行”", scores: { depend: 4, possess: 2, action: 1 } },
            { text: "忍不住追问“是不是嫌我烦了，连见一面都觉得累？”", scores: { depend: 3, delusion: 3, action: 2 } }
          ]
        },
        {
          scene: "随口夸别人",
          text: "一起看综艺或聊日常时，他随口夸了句“这女生笑起来真好看”或者“我那个女同事办事真利落”。你会？",
          options: [
            { text: "脱口而出“那跟我比呢？”，非要听他说一句你最好才翻篇", scores: { exclusivity: 3, possess: 3, action: 1 } },
            { text: "跟着附和“确实挺有气质的”，完全没往心里去", scores: { exclusivity: 1 } },
            { text: "气氛微微一冷，回一句“哦，挺好的”，接下来十分钟不想主动搭话", scores: { exclusivity: 4, delusion: 1 } },
            { text: "暗暗记下他夸的点，回头照镜子时忍不住拿自己跟对方比了比", scores: { depend: 2, delusion: 2, exclusivity: 2 } }
          ]
        },
        {
          scene: "吵架求冷静",
          text: "你们拌了几句嘴，他叹气说“我现在脑子乱，咱俩先冷静一晚明天再聊”。你今晚会怎么过？",
          options: [
            { text: "根本冷静不下来，连发好几条长语音或小作文，必须今晚把话说透", scores: { action: 4, depend: 3 } },
            { text: "各自冷静挺好，洗个热水澡看会儿书，明天心平气和再谈", scores: { action: 1 } },
            { text: "忍着没发消息，但翻来覆去到凌晨三点，每隔十分钟点开对话框看一眼", scores: { depend: 4, delusion: 3 } },
            { text: "打字删掉又打字，最后只发了一句“你如果不想聊了可以直接说”", scores: { delusion: 2, action: 2, depend: 2 } }
          ]
        },
        {
          scene: "朋友圈落空",
          text: "他发了条公司团建九宫格朋友圈，配文“快乐的一天”，但你们上周一起拍的合照他还一张没发过。你会？",
          options: [
            { text: "觉得他本来就不爱秀恩爱，私下对我好就够了", scores: { possess: 1 } },
            { text: "在下面评论一句带亲昵称呼的话，顺理成章宣示一下存在感", scores: { possess: 3, action: 2, exclusivity: 1 } },
            { text: "截个图发给他，半认真半撒娇地说“什么时候轮到发咱俩的呀”", scores: { possess: 2, action: 2 } },
            { text: "越看越觉得刺眼，怀疑他是不是不想让朋友圈某些人知道自己脱单了", scores: { delusion: 4, exclusivity: 3, possess: 2 } }
          ]
        },
        {
          scene: "语气变短",
          text: "平时他回你总爱带波浪号和表情包，今天一连三条都只回了“嗯”“好”“行”。你心里会？",
          options: [
            { text: "估计在忙手头的事，单手打字图省事，等晚上再聊", scores: { delusion: 1 } },
            { text: "立刻截图画圈问他：“今天怎么这么冷淡，是不是出什么事了？”", scores: { action: 3, depend: 2 } },
            { text: "把今天之前的聊天记录往上翻了五十条，逐字排查哪里惹他不高兴了", scores: { delusion: 4, depend: 2 } },
            { text: "我也跟着回个“哦”，看他什么时候能察觉到我的小情绪", scores: { action: 2, depend: 2, possess: 1 } }
          ]
        },
        {
          scene: "前任旧物",
          text: "帮他收拾书桌时，你翻出一张夹在旧书里的电影票根，日期明显是你认识他之前。你会？",
          options: [
            { text: "原样夹回书里，谁还没有点过去，没必要自己找不痛快", scores: { exclusivity: 1 } },
            { text: "随口问一句“这是以前和谁看的呀”，听完回答就翻篇", scores: { action: 1, exclusivity: 2 } },
            { text: "心里像扎了根小刺，忍不住反复琢磨他是不是一直舍不得扔", scores: { exclusivity: 3, delusion: 3 } },
            { text: "拿着票根直接递到他面前，要求他当场表态并顺手清理掉", scores: { exclusivity: 4, possess: 3, action: 2 } }
          ]
        },
        {
          scene: "临时改约",
          text: "本来约好周五晚上一起看电影，临下班他说大学室友突然来出差，想把约会改到周六。你的反应是？",
          options: [
            { text: "爽快答应，让他玩开心点，周六记得请我喝奶茶补偿", scores: { exclusivity: 1 } },
            { text: "虽然嘴上说没关系，但心里还是酸溜溜的，觉得自己被排在了后面", scores: { depend: 2, exclusivity: 2 } },
            { text: "提议“那我跟你们一起去吃个饭呗，我也想认识你室友”", scores: { possess: 3, action: 2, exclusivity: 2 } },
            { text: "当场情绪掉到底，觉得先约好的人是我，凭什么说推就推", scores: { possess: 3, exclusivity: 4, action: 2 } }
          ]
        },
        {
          scene: "晚安后在线",
          text: "十一点半你们互道了晚安，凌晨一点你起夜喝水，发现某音乐软件显示他“正在听歌”。你会？",
          options: [
            { text: "心想他可能失眠听歌助眠呢，关掉屏幕继续睡", scores: { delusion: 1 } },
            { text: "顺手点进歌单看他在听什么歌，再截图发他“抓到一个熬夜的”", scores: { action: 2, possess: 2 } },
            { text: "瞬间困意全无，盯着歌名歌词反复分析：他是不是瞒着我跟别人在聊天？", scores: { delusion: 4, exclusivity: 2 } },
            { text: "发消息问“不是睡了吗”，如果五分钟没回就开始彻底睡不着", scores: { depend: 3, action: 3, delusion: 2 } }
          ]
        },
        {
          scene: "微信大名备注",
          text: "他把手机递给你点外卖，你顺眼看到他给你的微信备注居然还是大名，连个亲昵外号都没有。你会？",
          options: [
            { text: "一边点外卖一边顺手把自己改成专属昵称，再晃给他看", scores: { possess: 3, action: 3 } },
            { text: "无所谓，我给很多人也都是备注大名，方便搜索", scores: { possess: 1 } },
            { text: "心里咯噔一下，暗自怀疑在他心里我是不是和普通朋友没差别", scores: { delusion: 3, depend: 2 } },
            { text: "故意调侃“咱俩这么熟了还叫大名呀”，就等他当场改掉", scores: { possess: 2, exclusivity: 2 } }
          ]
        },
        {
          scene: "生病敷衍安慰",
          text: "你发烧躺床上给他发消息说好难受，他回了句“多喝热水早点睡，我这边还在开会”。你的第一反应是？",
          options: [
            { text: "理解他正在开会走不开，自己先吃药睡一觉，等他忙完再说", scores: { depend: 1 } },
            { text: "委屈得眼眶发红，觉得连我最脆弱的时候他都不在身边", scores: { depend: 4, delusion: 1 } },
            { text: "忍着难受直接回“行，你忙吧不用管我了”，其实特别盼着他下一秒就赶来", scores: { depend: 3, action: 2, possess: 1 } },
            { text: "烧还没退心先凉了一半，开始认真盘算他到底有没有把我的事放心上", scores: { delusion: 3, depend: 3 } }
          ]
        },
        {
          scene: "新圈子隐身",
          text: "你听他兴致勃勃说起新加入的羽毛球局认识了好几个新朋友，但听下来他似乎压根没提自己有对象。你会？",
          options: [
            { text: "直接问他“下次带我一起去打呀，顺便认识一下大家”", scores: { possess: 3, action: 2 } },
            { text: "觉得刚认识打个球没聊到感情话题也挺正常的", scores: { exclusivity: 1 } },
            { text: "立刻追问球局里都有谁、有几个女生，反复确认他为什么没提你", scores: { exclusivity: 4, possess: 3, action: 2 } },
            { text: "听着听着就走了神，脑补出一堆“他是不是想在新圈子里装单身”的戏码", scores: { delusion: 4, exclusivity: 3 } }
          ]
        },
        {
          scene: "秒回别人",
          text: "你们并排坐沙发上，他手机震了一下立刻点开回了条语音，而你十分钟前发他的搞笑视频他还没点开。你会？",
          options: [
            { text: "凑过去直接戳他肩膀：“喂，先把我的视频看了再回别人！”", scores: { action: 3, possess: 2 } },
            { text: "大概是急事吧，等他聊完我直接把手机递到他眼前一起看", scores: { depend: 1 } },
            { text: "默默把视频撤回，心里堵着一口气，觉得分享欲瞬间被浇灭了", scores: { depend: 3, action: 2, delusion: 1 } },
            { text: "斜眼瞄着他回语音时的笑脸，满脑子都在猜对面到底是谁这么重要", scores: { exclusivity: 3, delusion: 3, possess: 2 } }
          ]
        },
        {
          scene: "未来含糊",
          text: "你随口问“过两年咱俩要是在同一个城市定居就好了”，他笑了笑说“以后的事以后再说呗”。你心里会？",
          options: [
            { text: "确实还早，把当下谈开心再一步步规划就好", scores: { depend: 1 } },
            { text: "笑容僵了一下，当场追问“你是不想和我定下来吗，给我个准话”", scores: { action: 4, possess: 2 } },
            { text: "嘴上笑着转开话题，夜里却越想越凉，觉得他的未来里压根没算上我", scores: { delusion: 4, depend: 3 } },
            { text: "有点失落，暗下决心以后要更抓紧他，让他离不开自己", scores: { possess: 3, depend: 3 } }
          ]
        },
        {
          scene: "礼物落差",
          text: "你提前半个月挑好他念叨很久的礼物，结果他回送你的，是一眼就能看出临时下单的通用礼盒。你会？",
          options: [
            { text: "大方收下，顺口告诉他下次我更喜欢哪类东西，省得他瞎买", scores: { action: 1 } },
            { text: "强颜欢笑说谢谢，转头就开始内耗：是不是我付出的永远比他多？", scores: { depend: 3, delusion: 3 } },
            { text: "当场拉下脸直说“这根本不像你用心挑的”，不给彼此留虚伪的体面", scores: { action: 4, possess: 2 } },
            { text: "嘴上没拆穿，心里却暗暗较劲：下次要么加倍让他记住我，要么干脆冷他三天", scores: { possess: 3, action: 3, exclusivity: 1 } }
          ]
        }
      ,
        {
                "scene": "晚安顺序",
                "text": "他今晚没说晚安就睡了，聊天停在你发的表情包上。你会？",
                "options": [
                        {
                                "text": "盯着对话框等到困得睁不开眼",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "发一句“睡了吗”再等十分钟",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "自己先睡，明天再说",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "把他备注改成“大猪蹄子”消气",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "朋友圈点赞",
                "text": "他给一个异性的自拍点了赞，还评论了“好看”。你会？",
                "options": [
                        {
                                "text": "点进那女生主页看她是谁",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "半开玩笑问他“多好看”",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "正常点赞不算事",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "心里记一笔，今晚少回他两条",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "出差三天",
                "text": "他要去外地出差三天，行程排得很满。你会？",
                "options": [
                        {
                                "text": "提前把每天视频时间约好",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "让他到了就报平安",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "正好过几天自己的生活",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "脑补他出差艳遇的剧情",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "前任出现",
                "text": "聚会上碰到他前任，两人客气打了个招呼。你会？",
                "options": [
                        {
                                "text": "全程挽着他宣示主权",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "回家路上盘问细节",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "打个招呼很正常",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "表面大方，夜里越想越酸",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "游戏开黑",
                "text": "他跟朋友开黑到凌晨，你的消息只回了个“嗯”。你会？",
                "options": [
                        {
                                "text": "直接打语音过去",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "等他打完再算账",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "自己追剧睡觉",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "发朋友圈阴阳怪气",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "生日礼物",
                "text": "他送你的生日礼物明显是临时买的，包装都没拆吊牌。你会？",
                "options": [
                        {
                                "text": "当场拆穿让他补一份",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "收下但心里失落好几天",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "心意到了就行",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "开始怀疑他是不是不上心了",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "合照公开",
                "text": "你想发合照官宣，他说“再等等吧”。你会？",
                "options": [
                        {
                                "text": "追问到底等什么",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "嘴上答应心里别扭",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "尊重他的节奏",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "怀疑他是不是还有别人",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "深夜emo",
                "text": "凌晨两点你emo了，他已经睡熟没回消息。你会？",
                "options": [
                        {
                                "text": "连发十几条等他醒",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "自己哭完自己睡",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "听歌刷视频熬过去",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "觉得他根本不在乎你",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "异性借钱",
                "text": "一个异性朋友找他借钱，他二话不说转了。你会？",
                "options": [
                        {
                                "text": "问清关系和金额",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "心里不舒服但不说",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "朋友之间帮忙正常",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "开始查他们聊天记录的冲动",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "吵架冷战",
                "text": "吵完架他一下午没说话，你先坐不住了。你会？",
                "options": [
                        {
                                "text": "先发消息求和",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "等他先低头",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "各冷静一天再聊",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "把吵架内容复盘一百遍",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "定位共享",
                "text": "他说没必要开定位共享，太没隐私了。你会？",
                "options": [
                        {
                                "text": "坚持要开才安心",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "嘴上同意心里不安",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "不开就不开，信任为主",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "怀疑他有事瞒着你",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "夸别人好看",
                "text": "看剧时他随口说女主真好看。你会？",
                "options": [
                        {
                                "text": "立刻问“比我好看？”",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "心里小小吃醋一下",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "好看就是好看",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "记在心里下次翻旧账",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "忙到没空",
                "text": "他这周项目忙，每天只聊五分钟。你会？",
                "options": [
                        {
                                "text": "抱怨他冷落你",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "理解但偷偷委屈",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "忙你的，我也有事",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "开始想他是不是腻了",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "朋友评价",
                "text": "你朋友说他配不上你，劝你再想想。你会？",
                "options": [
                        {
                                "text": "立刻替他辩护",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "心里开始动摇",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "听听就好，自己判断",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "回去就跟他闹别扭",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "迟到半小时",
                "text": "约会他迟到了半小时，说路上堵车。你会？",
                "options": [
                        {
                                "text": "见面先质问去哪了",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "生气但等他哄",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "堵车正常，先点菜",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "怀疑他刚跟别人见面",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "手机密码",
                "text": "你到现在都不知道他的手机密码。你会？",
                "options": [
                        {
                                "text": "找机会让他告诉你",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "心里一直有个疙瘩",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "不知道也无所谓",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "趁他睡着想试一试的冲动",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "节日红包",
                "text": "情人节他只发了个52块红包。你会？",
                "options": [
                        {
                                "text": "直接问他什么意思",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "收下但截图跟闺蜜吐槽",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "心意比金额重要",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "觉得他越来越敷衍了",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "异地一周",
                "text": "你要回老家一周，他送你到车站就走了。你会？",
                "options": [
                        {
                                "text": "每天查岗视频",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "想他想到睡不着",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "好好陪家人",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "担心他这一周放飞自我",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "同事聚餐",
                "text": "他部门聚餐到十一点，照片里有异性坐他旁边。你会？",
                "options": [
                        {
                                "text": "放大照片看距离",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "等他回家盘问",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "聚餐而已别多想",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "一晚上刷他朋友圈",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "回消息变慢",
                "text": "最近他回消息明显变慢，从秒回变成小时回。你会？",
                "options": [
                        {
                                "text": "直接问是不是腻了",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "自己也故意慢回",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "可能最近忙",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "脑补他有了新欢",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "礼物送错",
                "text": "他把你不吃的东西当礼物送你，还很得意。你会？",
                "options": [
                        {
                                "text": "当场纠正让他记住",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "笑着收下心里失落",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "下次提醒他就行",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "觉得他根本不了解你",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "朋友圈屏蔽",
                "text": "你发现他有条朋友圈你看不到，朋友却能看到。你会？",
                "options": [
                        {
                                "text": "截图质问他",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "心里堵一整天",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "可能分组发工作内容",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "开始怀疑他有小号",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "吵架提分手",
                "text": "吵架时他脱口而出“那就分手吧”。你会？",
                "options": [
                        {
                                "text": "立刻哭着挽留",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "冷静说那就分",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "等气消了再谈",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "这句话记一辈子",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "异性送礼",
                "text": "异性同事送他一份小礼物，他收下了。你会？",
                "options": [
                        {
                                "text": "让他退回去",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "问清是什么关系",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "同事之间正常",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "心里酸到睡不着",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "计划被取消",
                "text": "说好周末去玩，他临时说要加班。你会？",
                "options": [
                        {
                                "text": "闹着让他请假陪你",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "失望但理解",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "改期再去",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "怀疑加班是借口",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "聊天敷衍",
                "text": "你分享日常，他只回“哦”“嗯”“哈哈”。你会？",
                "options": [
                        {
                                "text": "连发语音轰炸",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "慢慢也不分享了",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "他可能累了",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "觉得感情淡了",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "见家长推迟",
                "text": "谈了半年他还没提见家长。你会？",
                "options": [
                        {
                                "text": "直接问他打算",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "心里没底总试探",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "顺其自然",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "怀疑他没想长久",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "旧照片",
                "text": "你在他相册里看到和前任的合照还没删。你会？",
                "options": [
                        {
                                "text": "要求立刻删掉",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "心里膈应好几天",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "过去的事不计较",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "开始对比自己和前任",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "深夜电话",
                "text": "半夜他手机响了，他去阳台接了五分钟。你会？",
                "options": [
                        {
                                "text": "等他回来盘问是谁",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "装睡偷听",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "工作电话吧",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "一夜没睡好",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        },
        {
                "scene": "夸你闺蜜",
                "text": "他随口夸你闺蜜“挺会打扮的”。你会？",
                "options": [
                        {
                                "text": "当场吃醋翻脸",
                                "scores": {
                                        "delusion": 3,
                                        "depend": 2
                                }
                        },
                        {
                                "text": "心里记一笔",
                                "scores": {
                                        "action": 3,
                                        "possess": 2
                                }
                        },
                        {
                                "text": "夸一句而已",
                                "scores": {
                                        "depend": 1
                                }
                        },
                        {
                                "text": "开始跟闺蜜比较",
                                "scores": {
                                        "exclusivity": 3,
                                        "possess": 2
                                }
                        }
                ]
        }
      ];

      // 8档人格类型（由轻到重）
      const TIERS = [
        {
          maxPct: 22,
          name: "清醒旁观者",
          rarity: "稀有度 14%",
          verdict: "爱的时候全情投入，转身时也能干脆把情绪收进口袋。",
          minefield: "容易因为太冷静，让对方误以为你其实没那么在乎。",
          match: "自带松弛感、尊重边界的同频伴侣"
        },
        {
          maxPct: 35,
          name: "微甜上头型",
          rarity: "稀有度 19%",
          verdict: "心动是真的，保留三分体面也是真的，偶尔酸一下很快自己哄好。",
          minefield: "把小委屈咽下去太多次，容易在某件小事上突然冷掉。",
          match: "细心主动、给足仪式感的直球型"
        },
        {
          maxPct: 48,
          name: "黏人小猫型",
          rarity: "稀有度 18%",
          verdict: "嘴上说着“你忙你的”，手机一响还是秒回，最怕被晾在一边。",
          minefield: "总把对方的回复速度，当成衡量爱意的唯一标尺。",
          match: "事事有回应、爱分享日常的陪伴型"
        },
        {
          maxPct: 60,
          name: "醋坛子型",
          rarity: "稀有度 16%",
          verdict: "你的雷达永远满格，别人多笑两秒，你心里已经演完三场醋意大戏。",
          minefield: "用阴阳怪气或冷场试探，代替直说“我吃醋了，快哄我”。",
          match: "边界清晰、懂得主动避嫌的偏爱型"
        },
        {
          maxPct: 72,
          name: "恋爱脑晚期",
          rarity: "稀有度 13%",
          verdict: "一旦认定对方，日程表和情绪开关就悄悄交出去大半。",
          minefield: "为了维系关系不断退让，委屈自己去迁就对方的节奏。",
          match: "情绪稳定、会反过来宠你的成熟型"
        },
        {
          maxPct: 82,
          name: "占有欲爆棚型",
          rarity: "稀有度 9%",
          verdict: "你想要的不是普通喜欢，而是他世界里独一无二、不可替代的偏爱。",
          minefield: "把爱攥得太紧，容易让双方都在反复确认里感到透不过气。",
          match: "坦荡透明、安全感拉满的专一型"
        },
        {
          maxPct: 91,
          name: "妄想剧场型",
          rarity: "稀有度 7%",
          verdict: "一个句号能脑补出十集虐恋，你总在深夜替他写完根本没发生的剧本。",
          minefield: "把脑海里的猜测当成既定事实，先一步在情绪里给关系判了死刑。",
          match: "有问必答、嘴甜耐心的直率型"
        },
        {
          maxPct: 100,
          name: "燃尽自焚型",
          rarity: "稀有度 4%",
          verdict: "你爱一个人像孤注一掷点亮整片夜空，炽烈滚烫，却最容易先灼伤自己。",
          minefield: "在极致情绪拉扯里耗尽心力，忘了爱人之前要先留一半给自己。",
          match: "内核稳固、绝不冷战的托底型"
        }
      ];

      // 预计算每个维度及总分的理论最小/最大值，确保百分制严格自洽、8档完整可达
      const BOUNDS = (function computeBounds() {
        const dimMin = {};
        const dimMax = {};
        DIMENSIONS.forEach(d => { dimMin[d.key] = 0; dimMax[d.key] = 0; });
        let totalMin = 0;
        let totalMax = 0;

        QUESTIONS.forEach(q => {
          let qMinSum = Infinity;
          let qMaxSum = -Infinity;

          DIMENSIONS.forEach(d => {
            let optMin = Infinity;
            let optMax = -Infinity;
            q.options.forEach(opt => {
              const v = opt.scores[d.key] || 0;
              if (v < optMin) optMin = v;
              if (v > optMax) optMax = v;
            });
            dimMin[d.key] += optMin;
            dimMax[d.key] += optMax;
          });

          q.options.forEach(opt => {
            const sum = Object.values(opt.scores).reduce((acc, n) => acc + n, 0);
            if (sum < qMinSum) qMinSum = sum;
            if (sum > qMaxSum) qMaxSum = sum;
          });
          totalMin += qMinSum;
          totalMax += qMaxSum;
        });

        return { dimMin, dimMax, totalMin, totalMax };
      })();

      // 状态管理
      const state = {
        unlocked: false,
        currentIndex: 0,
        answers: new Array(QUESTIONS.length).fill(null),
        isTransitioning: false
      };

      // DOM 缓存
      const screens = {
        lock: document.getElementById("screen-lock"),
        intro: document.getElementById("screen-intro"),
        quiz: document.getElementById("screen-quiz"),
        result: document.getElementById("screen-result")
      };

      const lockForm = document.getElementById("lock-form");
      const pinWrapper = document.getElementById("pin-wrapper");
      const pinInput = document.getElementById("pin-input");
      const pinSlots = Array.from(document.querySelectorAll(".pin-slot"));
      const lockError = document.getElementById("lock-error");
      const btnStart = document.getElementById("btn-start");
      const btnPrev = document.getElementById("btn-prev");
      const btnRetry = document.getElementById("btn-retry");

      const qCurrentEl = document.getElementById("q-current");
      const progressBar = document.getElementById("progress-bar");
      const progressFill = document.getElementById("progress-fill");
      const questionStage = document.getElementById("question-stage");
      const qSceneEl = document.getElementById("q-scene");
      const qTitleEl = document.getElementById("q-title");
      const qOptionsEl = document.getElementById("q-options");

      const resPctEl = document.getElementById("res-pct");
      const resTypeEl = document.getElementById("res-type");
      const resRarityEl = document.getElementById("res-rarity");
      const resBarsEl = document.getElementById("res-bars");
      const resVerdictEl = document.getElementById("res-verdict");
      const resMinefieldEl = document.getElementById("res-minefield");
      const resMatchEl = document.getElementById("res-match");

      function showScreen(name) {
        Object.keys(screens).forEach(key => {
          screens[key].classList.toggle("active", key === name);
        });
        window.scrollTo({ top: 0, behavior: "instant" });
      }

      // ================= 1. 锁屏页逻辑 =================
      function renderPinSlots(hasError) {
        const val = pinInput.value.trim();
        const isFocused = document.activeElement === pinInput;
        pinSlots.forEach((slot, idx) => {
          const ch = val[idx] || "";
          slot.textContent = ch;
          slot.classList.toggle("filled", ch !== "");
          slot.classList.toggle("focused", isFocused && idx === Math.min(val.length, 3));
          slot.classList.toggle("error", Boolean(hasError));
        });
      }

      function showLockError(msg) {
        lockError.textContent = msg;
        lockError.classList.add("show");
        renderPinSlots(true);
        pinWrapper.classList.remove("shake");
        void pinWrapper.offsetWidth;
        pinWrapper.classList.add("shake");
      }

      function clearLockError() {
        lockError.textContent = "";
        lockError.classList.remove("show");
      }

      function verifyAccessCode() {
        const expected = String(typeof ACCESS_CODE !== "undefined" ? ACCESS_CODE : "").trim();
        const entered = pinInput.value.trim();

        if (entered.length < 4) {
          showLockError("请输入完整的 4 位验证码");
          pinInput.focus();
          return false;
        }
        if (entered !== expected) {
          showLockError("验证码不正确，请核对后重新输入");
          pinInput.value = "";
          renderPinSlots(true);
          pinInput.focus();
          return false;
        }

        clearLockError();
        state.unlocked = true;
        pinInput.blur();
        showScreen("intro");
        return true;
      }

      pinInput.addEventListener("input", () => {
        pinInput.value = pinInput.value.replace(/\s+/g, "").slice(0, 4);
        clearLockError();
        renderPinSlots(false);
        if (pinInput.value.length === 4) {
          const expected = String(typeof ACCESS_CODE !== "undefined" ? ACCESS_CODE : "").trim();
          if (pinInput.value === expected) {
            verifyAccessCode();
          }
        }
      });

      pinInput.addEventListener("keyup", () => { pinInput.dispatchEvent(new Event("input",{bubbles:true})); });
      pinInput.addEventListener("focus", () => renderPinSlots(false));
      pinInput.addEventListener("blur", () => renderPinSlots(false));

      lockForm.addEventListener("submit", (e) => {
        e.preventDefault();
        verifyAccessCode();
      });

      // ================= 2. 介绍页逻辑 =================
      btnStart.addEventListener("click", () => {
        if (!state.unlocked && !window.__unlocked) {
          showScreen("lock");
          return;
        }
        state.currentIndex = 0;
        state.answers.fill(null);
        state.isTransitioning = false;
        renderQuestion(0, false);
        showScreen("quiz");
      });

      // ================= 3. 答题页逻辑 =================
      const OPTION_KEYS = ["A", "B", "C", "D"];

      function renderQuestion(index, animate) {
        const q = QUESTIONS[index];
        const numStr = String(index + 1).padStart(2, "0");

        qCurrentEl.textContent = numStr;
        const pct = ((index + 1) / QUESTIONS.length) * 100;
        progressFill.style.width = pct + "%";
        progressBar.setAttribute("aria-valuenow", String(index + 1));

        btnPrev.classList.toggle("hidden", index === 0);

        qSceneEl.textContent = "场景 " + numStr + " · " + q.scene;
        qTitleEl.textContent = q.text;

        qOptionsEl.innerHTML = "";
        const selectedOptIndex = state.answers[index];

        q.options.forEach((opt, optIdx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "option-btn" + (selectedOptIndex === optIdx ? " selected" : "");
          btn.dataset.optIndex = String(optIdx);

          const keyEl = document.createElement("span");
          keyEl.className = "option-key";
          keyEl.textContent = OPTION_KEYS[optIdx];

          const labelEl = document.createElement("span");
          labelEl.className = "option-label";
          labelEl.textContent = opt.text;

          btn.appendChild(keyEl);
          btn.appendChild(labelEl);

          btn.addEventListener("click", () => handleSelectOption(optIdx, btn));
          qOptionsEl.appendChild(btn);
        });

        if (animate) {
          questionStage.classList.remove("switching");
          void questionStage.offsetWidth;
          questionStage.classList.add("switching");
        }
      }

      function handleSelectOption(optIdx, clickedBtn) {
        if (state.isTransitioning) return;
        state.isTransitioning = true;
        state.answers[state.currentIndex] = optIdx;

        Array.from(qOptionsEl.children).forEach(el => {
          el.classList.toggle("selected", el === clickedBtn);
        });

        window.setTimeout(() => {
          if (state.currentIndex < QUESTIONS.length - 1) {
            state.currentIndex += 1;
            renderQuestion(state.currentIndex, true);
            state.isTransitioning = false;
          } else {
            state.isTransitioning = false;
            renderResult();
            showScreen("result");
          }
        }, 180);
      }

      btnPrev.addEventListener("click", () => {
        if (state.isTransitioning || state.currentIndex <= 0) return;
        state.currentIndex -= 1;
        renderQuestion(state.currentIndex, true);
      });

      // ================= 4. 结果计算与渲染 =================
      function calculateResult() {
        const rawDims = {};
        DIMENSIONS.forEach(d => { rawDims[d.key] = 0; });
        let rawTotal = 0;

        QUESTIONS.forEach((q, idx) => {
          const ansIdx = state.answers[idx] !== null ? state.answers[idx] : 0;
          const opt = q.options[ansIdx];
          Object.keys(opt.scores).forEach(k => {
            rawDims[k] += opt.scores[k];
            rawTotal += opt.scores[k];
          });
        });

        // 综合浓度归一化至 8% ~ 98%
        const totalRatio = (rawTotal - BOUNDS.totalMin) / Math.max(1, BOUNDS.totalMax - BOUNDS.totalMin);
        const concentration = Math.max(8, Math.min(98, Math.round(totalRatio * 90 + 8)));

        // 各维度按单次作答可达上限（理论互斥上限的 66%）校准，使五维条形图与总浓度直观一致
        const dimPercentages = DIMENSIONS.map(d => {
          const practicalCeiling = Math.max(1, (BOUNDS.dimMax[d.key] - BOUNDS.dimMin[d.key]) * 0.66);
          const ratio = Math.min(1, (rawDims[d.key] - BOUNDS.dimMin[d.key]) / practicalCeiling);
          const pct = Math.max(10, Math.min(99, Math.round(ratio * 89 + 10)));
          return { key: d.key, label: d.label, pct: pct };
        });

        const tier = TIERS.find(t => concentration <= t.maxPct) || TIERS[TIERS.length - 1];

        return { concentration, dimPercentages, tier };
      }

      function renderResult() {
        const { concentration, dimPercentages, tier } = calculateResult();

        resPctEl.innerHTML = concentration + '<span class="pct-sign">%</span>';
        resTypeEl.textContent = tier.name;
        resRarityEl.textContent = tier.rarity;
        resVerdictEl.textContent = "「" + tier.verdict + "」";
        resMinefieldEl.textContent = tier.minefield;
        resMatchEl.textContent = tier.match;

        resBarsEl.innerHTML = "";
        dimPercentages.forEach(item => {
          const row = document.createElement("div");
          row.className = "bar-row";

          const nameEl = document.createElement("div");
          nameEl.className = "bar-name";
          nameEl.textContent = item.label;

          const trackEl = document.createElement("div");
          trackEl.className = "bar-track";

          const fillEl = document.createElement("div");
          fillEl.className = "bar-fill";
          fillEl.dataset.targetWidth = item.pct + "%";
          trackEl.appendChild(fillEl);

          const valEl = document.createElement("div");
          valEl.className = "bar-val";
          valEl.textContent = item.pct + "%";

          row.appendChild(nameEl);
          row.appendChild(trackEl);
          row.appendChild(valEl);
          resBarsEl.appendChild(row);
        });

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            resBarsEl.querySelectorAll(".bar-fill").forEach(bar => {
              bar.style.width = bar.dataset.targetWidth;
            });
          });
        });
      }

      btnRetry.addEventListener("click", () => {
        state.currentIndex = 0;
        state.answers.fill(null);
        state.isTransitioning = false;
        showScreen("intro");
      });

      // 初始化槽位
      renderPinSlots(false);
    })();
  
document.getElementById("btn-unlock").addEventListener("click", function(){
  var v=document.getElementById("pin-input").value.trim();
  if(v==="5201"){window.__unlocked=true;document.getElementById("screen-lock").classList.remove("active");document.getElementById("screen-intro").classList.add("active");window.scrollTo(0,0);}
  else{var e=document.getElementById("lock-error");e.textContent="验证码不正确，请核对后重新输入";e.classList.add("show");}
});
