import { Characters, type Character } from './enums/Characters';

export interface Dialogue {
  kr: string | React.ReactElement;
  eng: string | React.ReactElement;
  chapter: number;
  character: Character;
}

export const DIALOGUES: Dialogue[] = [
  {
    kr: '애초부터 안 믿었던 거였군요.',
    eng: 'You never believed me from the start, did you?',
    chapter: 353,
    character: Characters.KSE,
  },
  {
    kr: '무사히 돌아가십시오. 시민님.',
    eng: 'Please return safely, citizen-nim.',
    chapter: 371,
    character: Characters.Choi,
  },
  {
    kr: '편안히 돌아가세요. 내담자님.',
    eng: 'Please go home and rest, Client-nim.',
    chapter: 346,
    character: Characters.HYW,
  },
  {
    kr: '[중요한 건 언제까지나 마음에 작은 등불을 켜두는 거지. 아, 내가 길을 잘못 들었구나. 하면 돌이킬 수 있도록 때때로 땅바닥을 확인하는 거란다.]',
    eng: '[The important thing is to always keep a little light burning in your heart. If you ever realize, ‘Ah, I’ve lost my way,’ then sometimes you need to check your footing so you can turn back.]',
    chapter: 165,
    character: Characters.PHR,
  },
  {
    kr: '본래 청렴한 존재가 그런 삿된 약속에 속아 넘어가기 쉽지. 인간의 악의를 잘 모르기 때문이야.',
    eng: 'It\'s easy for someone who is inherently honest to be taken in by deceitful promises. It\'s because they don\'t fully understand human malice.',
    chapter: 223,
    character: Characters.Haegeum,
  },
  {
    kr: (
      <>
        [당신]
        <br />
        [쇼를 존중하지 않는군.]
      </>
    ),
    eng: (
      <>
        [You]
        <br />
        [You don't respect the show.]
      </>
    ),
    chapter: 13,
    character: Characters.Braun,
  },
  {
    kr: '…분홍색인데?',
    eng: '…But it’s pink?',
    chapter: 190,
    character: Characters.Choi,
  },
  {
    kr: '정말로, 단 한치도 벗어날 곳이 없다. 도망갈 곳이 없어! 인간의 존엄성을 지키려면 늦기 전에 자살하는 편이 나을 것 같…',
    eng: 'Honestly, there\'s nowhere to escape— not even an inch. There\'s nowhere to run! If I want to preserve my dignity as a human being, I suppose it would be better to kill myself before it\'s too late…',
    chapter: 21,
    character: Characters.KSE,
  },
  {
    kr: '내담자분께서, 혹은 그 보호자분께서 직접 문을 열어주시지 않으면, 상담은 시작될 수 없어요.',
    eng: 'The session cannot begin unless the client or their guardian opens the door themselves.',
    chapter: 361,
    character: Characters.HYW,
  },
  {
    kr: '저는··· 집에 돌아가고 싶습니다.',
    eng: 'I… just want to go home.',
    chapter: 29,
    character: Characters.KSE,
  },
  {
    kr: '여전히 눈치가 빠르시네요. 그 꼴이 되고도?',
    eng: 'You\'re still quick on the uptake. Even after ending up like that?',
    chapter: 230,
    character: Characters.HYW,
  },
  {
    kr: '이유 없이 저 착한 사람 을 죽였잖아여.',
    eng: 'You killed that kind person for no reason, didn\'t you?',
    chapter: 177,
    character: Characters.LSH,
  },
  {
    kr: '내가 아는 그 모든 진실에 의해. 또, 그 모든 진실에도 불구하고. 내가 스스로 사람이라고 생각할 수 있다면…… 나는 사람이었다.',
    eng: 'Because of all the truths I know. And despite all those truths. If I can think of myself as human...... I am a human.',
    chapter: 357,
    character: Characters.KSE,
  },
  {
    kr: '그래도 다음에는 너무 무모한 짓은 하지 마.',
    eng: 'But don’t do anything too reckless next time.',
    chapter: 200,
    character: Characters.Choi,
  },
  {
    kr: '여기서 이렇게 죽는 것도 나쁘지는 않겠지만…! 역시 보고 싶은 게 있으니까 참을 수가 없단 말이지…',
    eng: 'Dying here like this wouldn\'t be so bad…! But there\'s something I want to see, so I just can\'t stand it…',
    chapter: 217,
    character: Characters.KJK,
  },
  {
    kr: '워낙 상황이 미쳐 돌아가니까 목숨 부지도 어려울 거 아는데, 사실 이 어둠을 아예 폐기할 방법이 있어.',
    eng: 'I know things are so insanely messed up that staying alive is hard enough already, but there actually is a way to completely dispose of this Darkness.',
    chapter: 305,
    character: Characters.LKH,
  },
  {
    kr: '청동아. 고맙다…',
    eng: 'Bronze-ah. Thank you...',
    chapter: 242,
    character: Characters.Choi,
  },
  {
    kr: '오오오무섭다바다의신이진노하셨다악한자가저해일에빨려들어간다무섭···',
    eng: 'Ohhh, how scary! The god of the sea is furious. The wicked are being swept away by the waves. So scary...',
    chapter: 23,
    character: Characters.JH,
  },
  {
    kr: '죽이려던 건······ 아니고···. 그냥··· 겁만 주려고···',
    eng: 'I wasn\'t trying to kill him... I just... wanted to scare him...',
    chapter: 193,
    character: Characters.J3,
  },
  {
    kr: '그럼요…. 멋진, 이름입니다.',
    eng: 'Of course… It’s a wonderful name.',
    chapter: 350,
    character: Characters.HYW,
  },
  {
    kr: '재난관리국이 좋아하는 상황이네요.',
    eng: 'This is exactly the kind of situation the Supernatural Disaster Management Agency loves.',
    chapter: 242,
    character: Characters.HYW,
  },
  {
    kr: '당신이 왜 이곳에 부름을 받았는지, 왜 그 형태인지, 그 이유를 알아내려고 하는 거라면 전적으로 협력하겠습니다! 아니, 협력하게 해주셨으면 하고 간곡히 부탁드립니다!',
    eng: 'If you\'re trying to figure out why you were summoned here, why you took this form—if you\'re trying to find the reason—I\'ll cooperate fully! No, I earnestly beg you to let me cooperate!',
    chapter: 217,
    character: Characters.KJK,
  },
  {
    kr: '손목의 핏줄도 사람마다 모양이 각각 다르다?',
    eng: 'Do the veins on people\'s wrists look different from person to person?',
    chapter: 146,
    character: Characters.Choi,
  },
  {
    kr: '포기하지 말라고요! 아직 살아있고 움직이잖아! 아직 안 늦었···',
    eng: 'Don’t give up! You’re still alive, and you can still move! It’s not too late yet—',
    chapter: 404,
    character: Characters.BSH,
  },
  {
    kr: '어~ 뒤질 새끼 말 듣지 말라고.',
    eng: 'Oh~ then don’t listen to this dead meat.',
    chapter: 62,
    character: Characters.EHJ,
  },
  {
    kr: '비켜 X발!',
    eng: 'MOVE, YOU F*CKERS!',
    chapter: 162,
    character: Characters.BSH,
  },
  {
    kr: <em>[현무 1팀 파이팅]</em>,
    eng: <em>[Black Tortoise Team 1, fighting]</em>,
    chapter: 195,
    character: Characters.Choi,
  },
  {
    kr: '근데 그런 건 막내가 하는 거 아니다? 짬순이지.',
    eng: 'But that’s not for the youngest to do, yeah? There’s an order to things.',
    chapter: 240,
    character: Characters.Choi,
  },
  {
    kr: '예. 들으십쇼. 저희 집 고양이 이야기입니다.',
    eng: 'Yes. Go ahead and listen. We’re talking about my cat.',
    chapter: 269,
    character: Characters.EHJ,
  },
  {
    kr: '진짜 대단한 회사야, 아무튼… 이 사태를 수습하고 싶어?',
    eng: 'Seriously, what an unbelievable company. Anyway… you want to clean up this mess?',
    chapter: 305,
    character: Characters.LKH,
  },
  {
    kr: '한우맛 잡치기 힘든데, 그 힘든 걸 해내는구만. 역시 윗사람은 회식에 끼면 안 되는데.',
    eng: 'Hard to ruin the taste of premium Korean beef, but he pulled it off. Just proves upper management shouldn’t join team dinners, huh.',
    chapter: 250,
    character: Characters.Choi,
  },
  {
    kr: '인간은 모두 거짓말을 합니다. 중요한 건 행위의 목적과 결과입니다.',
    eng: 'Everyone tells lies. What matters is the purpose and the outcome of one\'s actions.',
    chapter: 49,
    character: Characters.LJH,
  },
  {
    kr: '아니, 와, 그래. 역시 사람은 고수익을 내려면 남들과 다른 발상을 해야 하는 법인데··· 내가 그간 리스크니 뭐니 너무 사렸던 거였나.',
    eng: 'No, wow, you\'re right. It\'s true that if you want to make big money, you have to think differently from everyone else... Maybe I\'ve been too cautious all this time, worrying about risk and all that.',
    chapter: 90,
    character: Characters.KJK,
  },
  {
    kr: '…고마우면 대신 죽어달라고?',
    eng: '…So you’re telling me, if I’m grateful, I should die instead?',
    chapter: 198,
    character: Characters.BSH,
  },
  {
    kr: '집에 가는 거.',
    eng: 'I just want to go home.',
    chapter: 194,
    character: Characters.KSE,
  },
  {
    kr: '당신 미쳤습니까?!',
    eng: 'Are you crazy',
    chapter: 141,
    character: Characters.RJK,
  },
  {
    kr: '그리고······ 누굴 살릴 수 있다면 살리는 게 맞기도 하고.',
    eng: 'And... if you can save someone, then it\'s the right thing to do.',
    chapter: 49,
    character: Characters.KSE,
  },
  {
    kr: '…내가, 이미 죽은 사람을 흉내 내고 있는 뭔가였네.',
    eng: '…I guess I was just something imitating someone who\'s already dead.',
    chapter: 404,
    character: Characters.JNS,
  },
  {
    kr: '죽으려고도 했는데, 그러면 안 된다고 해서요. 그래서 다른 사람들을 살리려 했습니다. 그렇게 하면···',
    eng: 'No, I shouldn’t say anything. I\'ll just… try to make friends with my colleagues here. I got this!',
    chapter: 131,
    character: Characters.KSE,
  },
  {
    kr: '죽으려고도 했는데, 그러면 안 된다고 해서요. 그래서 다른 사람들을 살리려 했습니다. 그렇게 하면···',
    eng: 'I even thought about killing myself, but I was told I shouldn\'t. So I tried to save other people. If I did that...',
    chapter: 176,
    character: Characters.JH,
  },
  {
    kr: '···제가. 정말 제가 잘했다고 생각하십니까?',
    eng: '…Do you— Do you really think I did well?',
    chapter: 165,
    character: Characters.KSE,
  },
  {
    kr: '[스스로 구박하지 마렴. 다른 사람도 너보다 잘할 수 없었을 게야. 네가 다시 돌아가도 그보다 잘할 수 없었을 테고.]',
    eng: '[Don’t be so hard on yourself. No one else could have done better than you. Even if you went back, you couldn’t have done it better than you did.]',
    chapter: 165,
    character: Characters.PHR,
  },
  {
    kr: '왜요. 되게 실망한 눈이네? 뭐, 내가 다른 사람 도와줘야 했다, 뭐 그런 말이라도 하려고요?',
    eng: 'What? You look pretty disappointed. Were you going to tell me I should’ve helped the others or something?',
    chapter: 392,
    character: Characters.BSH,
  },
  {
    kr: '어때. 특별시 에서 재밌는 걸 찾기라도 했나? 나에 대해서.',
    eng: 'So, how\'s it going? Did you find anything interesting in the Special City? About me.',
    chapter: 346,
    character: Characters.Cheong,
  },
  {
    kr: '그래도 어쩔 수 없죠? 두 명이 들어갔으니, 이 상자는 앞으로 수십 년은 안전할 거예요. 축하드려요!',
    eng: 'Well, there\'s nothing we can do about it, right? Since two people went inside, this box will be safe for decades to come. Congratulations!',
    chapter: 242,
    character: Characters.HYW,
  },
  {
    kr: '…J3? ……잠깐만, 이게 누구야?? B조 조장… 아차차, 이제 정예팀이 아니지?',
    eng: '…J3? ……Wait—who is this again?? Squad Leader of B-Squad, right? …Ah, oops, never mind! You’re no longer part of the elite team, correct? Haha, you’re not even part of the Field Exploration Team anymore, my bad!',
    chapter: 108,
    character: Characters.KJK,
  },
  {
    kr: '착한 사람은 잘 살아야져.',
    eng: 'Good people deserve to live well.',
    chapter: 369,
    character: Characters.LSH,
  },
  {
    kr: '최 씨한테 나쁜 버릇만 들어가지고! 아주 위험한 짓 하겠다고 소리를 치지 그래, 내가 대답해 줄 것 같나?',
    eng: 'You’ve picked up nothing but bad habits from Choi! Why not just shout that you’re about to do something wildly dangerous? Did you really think I’d answer that?',
    chapter: 325,
    character: Characters.Haegeum,
  },
  {
    kr: '저도 재난관리국에서 사람을 구조하고 싶습니다···. 요원님들처럼요.',
    eng: 'I want to rescue people at the Disaster Management Bureau, too... just like you agents do.',
    chapter: 361,
    character: Characters.RJK,
  },
  {
    kr: '집에 돌아가야지. ···솔음아.',
    eng: 'Time to go home. …Soleum-ah.',
    chapter: 368,
    character: Characters.Choi,
  },
  {
    kr: '그래? 난 거짓말을 한 적은 없는데.',
    eng: 'Really? I’ve never lied in my whole entire life.',
    chapter: 72,
    character: Characters.KSE,
  },
  {
    kr: '당신이 곧 현실에서 경험할 트라우마적 상황을 고려해 판단할 시, 이곳에 남는 것이 더 안전할 확률도 존재합니다.',
    eng: 'If you consider the traumatic situation you are about to experience in real life, there is a chance that staying here might actually be safer.',
    chapter: 335,
    character: Characters.LJH,
  },
  {
    kr: '약속대로 시간에 맞게 찾아왔습니다. …그리고 말했었지요. 구조할 방법을, 찾아오겠다고.',
    eng: 'I’ve come back on time, just as promised. …And I told you. I’ll come back with a way to save you.',
    chapter: 199,
    character: Characters.RJK,
  },
  {
    kr: '이야, 노루가 과장님이 너무 잘생겨서 놀랐나 본데요? 하하! 우리랑 같은 종족으로 안 보이긴 해!',
    eng: 'Wow, Roe looks like he’s shocked by how handsome the Section Chief is! Haha! Like he doesn’t even look like he’s the same species as us!',
    chapter: 14,
    character: Characters.PMS,
  },
  {
    kr: '당신을 감옥으로 이송한 당사자인 데다가, 첫날 심문관 지원 때 객관성 항목에서 점수 미달이 나와서 막힌 겁니다.',
    eng: 'Since he was the one who had you transferred here, and because he didn’t meet the objectivity requirement when he first applied to be your interrogator, he was blocked.',
    chapter: 203,
    character: Characters.RJK,
  },
  {
    kr: '금은 절대 추락하지 않습니다.',
    eng: 'Gold never crashes',
    chapter: 92,
    character: Characters.KJK,
  },
  {
    kr: '흠, 꼰대 양반. 머릿속에 ‘백일몽 주식회사 직원’ 하면 편견 어린 대표 이미지 키워드들이 막 떠오르지 않습니까? 바로 그겁니다. 그런 녀석입니다.',
    eng: 'Hm, you know, the old-fashioned type. When you hear ‘Daydream Inc. employee’, don’t the stereotypical, prejudice-filled keywords pop right into your head? That’s exactly it. That’s the kind of guy he is.',
    chapter: 259,
    character: Characters.EHJ,
  },
  {
    kr: '[내 가면이 성가실 줄이야….]',
    eng: '[Who would have thought my mask would become such a nuisance….]',
    chapter: 127,
    character: Characters.Braun,
  },
  {
    kr: '네? 이상한 말씀을 하시네요···. 원래 감정은 논리적이지 않은 거랍니다. 130666 님.',
    eng: 'Huh? That\'s a strange thing to say... Emotions aren\'t supposed to be logical in the first place. 130666-nim.',
    chapter: 250,
    character: Characters.HYW,
  },
  {
    kr: '만일의 경우에는 도움을 요청할 곳이 하나라도 있는 편이 낫겠지. 이 천방지축 자식들.',
    eng: 'If something happens, it’s better to have at least one person you can call for help. You reckless brats.',
    chapter: 291,
    character: Characters.Haegeum,
  },
  {
    kr: '저기요. 대체 그 일은 왜 계속하는 겁니까?',
    eng: 'Hey. Why on earth do you keep doing that job?',
    chapter: 351,
    character: Characters.BSH,
  },
  {
    kr: '오 안녕하세요 사원님ㅋㅋㅋ 돈 좀 많이 필요하세요?',
    eng: 'Oh hello, Mr. Employee lolol. Need some extra cash?',
    chapter: 30,
    character: Characters.Choi,
  },
  {
    kr: '고맙다. 힘든 상황에서 네가 친구라 많이 도움과 위로가 됐어. 그리고… 재밌는 순간도 많았고.',
    eng: 'I appreciate it. Really, thank you. In difficult times, having you as a friend really helped and reassured me. And… there were a lot of fun moments, too.',
    chapter: 127,
    character: Characters.Braun,
  },
  {
    kr: '사람은 다 똑같이 귀한 거다.',
    eng: 'All human lives are equally precious.',
    chapter: 363,
    character: Characters.Haegeum,
  },
  {
    kr: '둘 다 사는 방법이 정확히 어떤 건데.',
    eng: 'So what exactly is this way for both of us to live?',
    chapter: 198,
    character: Characters.BSH,
  },
  {
    kr: '그럼 착한 친구가 아니게 만들어볼까?',
    eng: 'Then should we make you no longer a Good Friend?',
    chapter: 362,
    character: Characters.Cheong,
  },
  {
    kr: '노루 하자. 사슴보다 세잖아.',
    eng: 'Nice antlers though. Yeah, let’s go with roe. Sounds tougher than a regular deer.',
    chapter: 7,
    character: Characters.EHJ,
  },
  {
    kr: '다 됐다. 돌아가자.',
    eng: 'Everything’s done. Let’s go back.',
    chapter: 200,
    character: Characters.Choi,
  },
  {
    kr: '암튼 진짜 짜증 나는 회사예여.',
    eng: 'Anyway, this company is really annoying.',
    chapter: 70,
    character: Characters.LSH,
  },
  {
    kr: '그냥··· 죽일까···?',
    eng: 'Should I just......kill him...?',
    chapter: 191,
    character: Characters.J3,
  },
  {
    kr: '호유원의 첫 번째 내담자님, 그리고··· 마지막 내담자님.',
    eng: 'Ho Yuwon\'s first client and... his last client.',
    chapter: 362,
    character: Characters.HYW,
  },
  {
    kr: '친구는 서로의 다름을 이해하려고 노력하고, 그게 잘 안돼도 서로를 위해 주는 거 아닐까. …대화하면서 말이야.',
    eng: 'Friends try to understand each other’s differences, and even when they can’t, they still care for one another… by talking things through.',
    chapter: 86,
    character: Characters.KSE,
  },
  {
    kr: '애사심이 투철하군. 다시 돌아오다니.',
    eng: 'You really are devoted to the company. To think you\'d come back.',
    chapter: 208,
    character: Characters.Cheong,
  },
  {
    kr: '저, 생각해 봤는데··· 우리끼리 있을 때라도 노루라고 부르면 안 될까?',
    eng: 'I, uh, I was thinking… would it be okay if we called you Roe Deer? At least when it’s just us?',
    chapter: 216,
    character: Characters.PMS,
  },
  {
    kr: '너는··· 오만했구나.',
    eng: 'You... were so arrogant.',
    chapter: 282,
    character: Characters.J3,
  },
  {
    kr: '-타인에게 도움을 요청하는 것이 정상입니다.',
    eng: '– It is natural to seek help from others.',
    chapter: 124,
    character: Characters.LJH,
  },
  {
    kr: '그러니까 관계자로서 건의합니다. 이런 방식으로 시민의 구조 자격을 판단하는 건 안 됩니다.',
    eng: 'Therefore, as a representative, I urge that we not determine citizens\' eligibility for rescue in this manner.',
    chapter: 314,
    character: Characters.RJK,
  },
  {
    kr: '나를 잃어버렸을 때, 한 치 앞이 보이지 않을 때, 혼몽과 번뇌로 세상이 흐려질 때. 그 소리를 듣고 따라오지. 깨닫게. 원래 내가 어떤 자였는지.',
    eng: 'When you’ve lost yourself, when you can’t see an inch ahead, when the world blurs with confusion and doubt… follow the sound. Realize. Who you truly were.',
    chapter: 223,
    character: Characters.Haegeum,
  },
  {
    kr: '이 망할 새끼가 설마···',
    eng: 'That damn bastard- surely he wouldn\'t...',
    chapter: 359,
    character: Characters.Choi,
  },
  {
    kr: '우주는 탐험하기에 이르고, 지구는 샅샅이 탐사된 과도기 아닙니까. 하마터면 재미없을 뻔한 이 시대에 어둠이 있어서 얼마나 좋습니까?',
    eng: 'Aren\'t we in a transitional period where the universe is just beginning to be explored, while Earth has already been thoroughly investigated? In an era that could easily have been boring, isn\'t it wonderful that there are still Darknesses?',
    chapter: 308,
    character: Characters.KJK,
  },
  {
    kr: '돈 낸 사람 쫓아내려고? 자본주의가 더럽지만 그래도 지킬 건 지킵시다. 꼰대 양반.',
    eng: 'Trying to kick out the people who paid? Capitalism may be dirty, but let\'s still stick to the basics. You old fogey.',
    chapter: 196,
    character: Characters.EHJ,
  },
  {
    kr: '저는 상담사였죠. 그것만은 아주 확실해요.',
    eng: 'I was a counselor. That much I know for sure.',
    chapter: 317,
    character: Characters.HYW,
  },
  {
    kr: '보라! 내가 백만가면의 소유자요, 혼돈의 군주요, 광기의 정점이요, 쾌락과 유희의 꿈이요, 전쟁의 선동자요, 과학의 어버이요, 낮은 네발짐승이요, 기는 자의 욕망이요, 별의 군주요, 환상의 심연이요, 지혜의 입이요, 충동의 포효요, 달의 뒷면이요··· 나는···',
    eng: 'Behold! I am the owner of a million masks, the lord of chaos, the pinnacle of madness, the dream of pleasure and amusement, the instigator of war, the father of science, a lowly four-legged beast, the desire of the crawling ones, the lord of the stars, the abyss of fantasy, the voice of wisdom, the roar of impulse, the dark side of the moon... I am...',
    chapter: 24,
    character: Characters.Braun,
  },
  {
    kr: '······더 고마워하셔도 괜찮을 것 같아요.',
    eng: '······I think it would be okay if you showed a little more gratitude.',
    chapter: 140,
    character: Characters.GYE,
  },
  {
    kr: '미안한데 나는 못 하거든. 행운을 빌어!',
    eng: 'Sorry, but I can’t do it myself. Good luck!',
    chapter: 305,
    character: Characters.LKH,
  },
  {
    kr: '근데 제가 소원권이 필요한 건 맞더라도, 그 소원권을 탈 때까지 사는 것도 제 인생이니까요.',
    eng: 'But even if I do want a Wish Ticket, I also want to stay alive long enough to use it.',
    chapter: 29,
    character: Characters.KSE,
  },
  {
    kr: '불꽃놀이 하자.',
    eng: 'Let\'s set off some fireworks.',
    chapter: 287,
    character: Characters.Haegeum,
  },
  {
    kr: '회사에 묶여 있기 싫으신 거겠지요? 도와드리겠습니다! 청달래 이사? 알게 뭡니까. 연구자는 연구자다워야지! 근원을! 진리를! 이해를 추구해야지!',
    eng: 'You don\'t want to be tied down by the company, do you? I\'ll help you! Director Cheong DalLAE? Who cares about her. A researcher must act like a researcher! We must pursue the source! The truth! Understanding!',
    chapter: 217,
    character: Characters.KJK,
  },
  {
    kr: '상담은 강제가 아니라 반드시 동의가 필요한 일이니까요.',
    eng: 'Counseling isn\'t mandatory; it requires your consent.',
    chapter: 361,
    character: Characters.HYW,
  },
  {
    kr: '그래도 끝까지 해봐야 후회가 안 남는 거거든.',
    eng: 'Still, you won\'t have any regrets if you give it your all until the very end.',
    chapter: 157,
    character: Characters.Choi,
  },
  {
    kr: '세상에 정당한 행동 같은 건 없답니다. 그냥 선택에 대한 책임이 따른다는 걸 알고, 감당해야 하는 것 같더라고요.',
    eng: 'There’s no such thing as a justified action in this world. You simply understand that choices carry consequences, and bear them.',
    chapter: 290,
    character: Characters.HYW,
  },
  {
    kr: '…내가, 이미 죽은 사람을 흉내 내고 있는 뭔가였네.',
    eng: '…I guess I was just something imitating someone who\'s already dead.',
    chapter: 404,
    character: Characters.JNS,
  },
  {
    kr: '유행하는 행동이라 생각했습니다.',
    eng: 'I thought it was a popular trend.',
    chapter: 69,
    character: Characters.LJH,
  },
  {
    kr: '그럼 살릴 수 있는 사람은 살려야죠!',
    eng: 'Well, then, we have to save whoever we can!',
    chapter: 47,
    character: Characters.GYE,
  },
  {
    kr: '조장에겐 구성원을 자신의 역량 안에서 책임질 의무가 있습니다.',
    eng: 'Team leaders have a duty to take responsibility for their team members within the limits of their capabilities.',
    chapter: 49,
    character: Characters.LJH,
  },
  {
    kr: '진짜 고생 많이 했어. 깜짝 놀랐지? 이제 푹 자고 있어. 곧 돌아갈 거야.',
    eng: 'You did so, so well. Bet you were scared, huh? You can sleep now. We’ll be heading back soon.',
    chapter: 162,
    character: Characters.Choi,
  },
  {
    kr: '감정에 휘둘려서 개인적 입장을 회사에 떠들고 다니는 짓은 호유원 같은 애송이나 하는 짓이란다.',
    eng: 'Letting your emotions get the better of you and talking about your personal views all over the company is something only a greenhorn like Ho Yu-won would do.',
    chapter: 222,
    character: Characters.Cheong,
  },
  {
    kr: '당신의 집은 어디입니까?',
    eng: 'Where is your home?',
    chapter: 202,
    character: Characters.RJK,
  },
  {
    kr: '그런데 심리적 압박감 속에서 망했다! 싶은 행동을 하면서도··· 그 틀린 선택도 착한 사람은 분명히 있으니까요.',
    eng: 'But even when you find yourself acting in a way that makes you think, "I\'ve messed up!" under psychological pressure… there are definitely good people who make those wrong choices, too.',
    chapter: 354,
    character: Characters.LSH,
  },
  {
    kr: '그런데 관계자 아니어도 할 수 있는 말 아닌가?',
    eng: 'But you don’t have to be a concerned party to say this, do you?',
    chapter: 314,
    character: Characters.EHJ,
  },
  {
    kr: '예. 일상에서 접하는 모든 물체가 순두부라고 생각하십시오.',
    eng: 'Yes. Think of every object you encounter in your daily life as soft tofu.',
    chapter: 295,
    character: Characters.LJH,
  },
  {
    kr: '고맙다. 덕분에 즐겁더라. 이게 도파민이라고 부르는 건가?',
    eng: 'Thanks for that. I had a great time. Is this what they call a dopamine rush?',
    chapter: 6,
    character: Characters.KSE,
  },
  {
    kr: '아뇨. 이해하기 쉬운 버전 말고 진실로 부탁드립니다.',
    eng: 'No. Not the easy-to-understand version. Tell us the truth.',
    chapter: 307,
    character: Characters.LYW,
  },
  {
    kr: '음, 지금 나한테는…… 친구라고 부를 만한 사람 자체가 없으니까…',
    eng: 'Uh, well…… I don’t really have anyone I’d call a friend, so…',
    chapter: 131,
    character: Characters.KSE,
  },
  {
    kr: '번쩍번쩍번쩍번쩍… 안녕하십니까이밤의즐거움매일만나는새로운얼굴그리고친근한당신의사회자!안녕하십니까여긴심야토크… 우헤에에엑',
    eng: 'Flash, flash, flash, flash… HelloThejoyofthisnightanewfaceeverydayandyourfamiliarhostGoodeveningthisisTheLateNightTalk— BLAAAAARGH',
    chapter: 121,
    character: Characters.BSH,
  },
  {
    kr: '집으로는 돌아갈 수 없어.',
    eng: 'You can\'t go home.',
    chapter: 353,
    character: Characters.Choi,
  },
  {
    kr: '[즐거웠습니까?]',
    eng: '[Did you have fun?]',
    chapter: 371,
    character: Characters.Braun,
  },
  {
    kr: '선생님 대단하시네요. 아, 제가 원래 사람 만나면 자꾸 선생님으로 불러서.',
    eng: 'You’re amazing, teacher. Oh, I tend to call people ‘teacher’ when I meet them.',
    chapter: 2,
    character: Characters.BSH,
  },
  {
    kr: '좀 쉬고 있어. …포도야.',
    eng: 'Take a break. …Grapes.',
    chapter: 201,
    character: Characters.Choi,
  },
  {
    kr: '아, 대충 알겠네. 신입신고식 같은 거구나? 옆사람 죽이기라··· 전형적인걸.',
    eng: 'Oh, I get it. It\'s like a hazing ritual for newbies, right? \'Kill the person next to you\'... That\'s so typical.',
    chapter: 20,
    character: Characters.JNS,
  },
  {
    kr: '믿습니다. 선배님들.',
    eng: 'I believe in you, sunbaes.',
    chapter: 162,
    character: Characters.KSE,
  },
  {
    kr: '음··· 그냥··· 삼킬까···? 부스러기도 안 남기고··· 먹으면 될 것 같은데···?',
    eng: 'Hmm... Should I just... swallow it...? Without leaving a single crumb... I guess I could just eat it...?',
    chapter: 272,
    character: Characters.J3,
  },
  {
    kr: '죽어서 가죽을 남기는 건 호랑이지요. 대체 무슨 말씀을 하시는 건지 모르겠네요.',
    eng: 'Leaving only your hide after death, huh. That’s what tigers do. I really don’t know what you’re talking about.',
    chapter: 201,
    character: Characters.HYW,
  },
  {
    kr: '[자, 식사를 마치면 기운이 날 겁니다….]',
    eng: '[Once you finish eating, you’ll feel revitalized…]',
    chapter: 123,
    character: Characters.Braun,
  },
  {
    kr: '-예? 교육 시범에 참가하라니 대체 무슨 말인지··· 난 교사를 인터뷰하는 직종이지 내가 애들을 가르치는 직종은 아니란 말입니다. 세상에!',
    eng: '-Huh? Participate in an educational demonstration? What on earth does that even mean... I\'m in the business of interviewing teachers, not teaching kids. For heaven\'s sake!',
    chapter: 61,
    character: Characters.Braun,
  },
  {
    kr: '어쨌든… 예. 지방 출장 가려고 열차를 탔더니 바다 위를 달리고 있었다고요.',
    eng: 'Anyway… Yeah. I got on a train to go on a business trip to the countryside, and it turned out I was riding over the ocean.',
    chapter: 121,
    character: Characters.JNS,
  },
  {
    kr: '맨날 맞았잖아요! 솔음 씨가 한 추리가 매번 맞았는데! 이제 와서 그런 말을 뭐 하러······',
    eng: 'You’re always right! Every time you’ve worked something out, Soleum-ssi, you’ve been right! What’s the point of saying that now……',
    chapter: 348,
    character: Characters.GYE,
  },
  {
    kr: '[꼭 버티면서 구조를 기다려주셔야 합니다. 혹시 시간이 길어지더라도 포기하지 마세요. 저희는 최선을 다할 겁니다.]',
    eng: '[You must hold out and wait for rescue. Even if it takes a long time, please don’t give up. We will do our best.]',
    chapter: 383,
    character: Characters.LG,
  },
  {
    kr: '요원들 대다수가 그런 성향이기 때문에 더 우선순위에 넣어야 하는 겁니다. 안 그러면 쉽게… 자기 목숨을 포기하니까요. 요원을 살려야 더 많은 사람이 사는 겁니다.',
    eng: 'That’s exactly why he should be prioritized. Most agents think like that. If you don’t prioritize them… they’ll give up their lives too easily. Saving the agent means saving more lives.',
    chapter: 161,
    character: Characters.RJK,
  },
  {
    kr: '우리 기관이··· 원래 그랬던가? 전엔 좀 달랐던 것 같은데···. 언제부턴지 그 원칙에 다들 목숨 걸더라.',
    eng: 'Our organization... Was it always like that? I seem to remember it being a little different before... At some point, everyone started taking that principle very seriously.',
    chapter: 161,
    character: Characters.Choi,
  },
  {
    kr: '조언을 주지. 조급하다는 걸 들키지 말게. 필사적이라고 소리치는 짓이니. 그리고 필사적인 건 약점이지.',
    eng: 'Here\'s some advice. Don\'t let anyone see that you\'re impatient. That just makes you look desperate. And desperation is a weakness.',
    chapter: 274,
    character: Characters.Cheong,
  },
  {
    kr: '악마보단 인류에게 도움 되잖아요.',
    eng: 'At least they [lambs] are more helpful to humanity than the devil.',
    chapter: 42,
    character: Characters.GYE,
  },
  {
    kr: '이 재난의 종결은 우리가 가장 잘하는 종목이 된 겁니다. 전통적 의미에서의 사악한 것. 그것의 퇴치.',
    eng: 'Ending this disaster has become what we do best. Eliminating evil things in the traditional sense.',
    chapter: 200,
    character: Characters.RJK,
  },
  {
    kr: (
      <>
        [핑크라니.]
        <br />
        [그 짓궂은 호칭은 썩 마음에 들지 않았지요.]
      </>
    ),
    eng: (
      <>
        [Pink, huh?]
        <br />
        [I didn't really like that teasing nickname.]
      </>
    ),
    chapter: 363,
    character: Characters.Braun,
  },
  {
    kr: '근데 착한 사람들을 착취하면 안 돼요.',
    eng: 'But you shouldn\'t take advantage of good people.',
    chapter: 114,
    character: Characters.LSH,
  },
  {
    kr: '백일몽에서 벗어나고 싶으시지 않나요?',
    eng: 'Don\'t you want to escape Daydream?',
    chapter: 234,
    character: Characters.HYW,
  },
  {
    kr: '그렇다면 내가 손해 보는 일은 하지 않는다는 걸 알았겠지. 자네에 대해서도 말이야.',
    eng: 'Then you must have realized that I don\'t do anything that puts me at a disadvantage. The same goes for you.',
    chapter: 346,
    character: Characters.Cheong,
  },
  {
    kr: '[그리구, 세상에 비밀이 없는 사람이 어디 있니? 허물이 없는 사람도 어디 있겠니?]',
    eng: '[And really, who in this world has no secrets? Who is without fault?]',
    chapter: 165,
    character: Characters.PHR,
  },
  {
    kr: '인명을 그토록 하찮게 여기는 회사에서, 정말로 당신들 소원을 들어줄 거라 생각하는 겁니까?',
    eng: 'Do you really think a company that treats human life so lightly will grant your wishes?',
    chapter: 77,
    character: Characters.RJK,
  },
  {
    kr: '요새 세상엔 선생님 같은 사람이 드물잖아요. 막, 단호하게 맞다 아니다 이야기 못 하고 \'제 생각에는 ~같아요 같은 화법을 쓰 게 되는데. 장담하신 만큼 꼭 좋은 결과로 돌아왔으 면 좋겠네요.',
    eng: 'There aren’t many people like you these days. You know, who can firmly say what’s right or wrong, instead of speaking in vague terms like ‘I think it might be…’ I hope the outcome matches your confidence.',
    chapter: 2,
    character: Characters.BSH,
  },
  {
    kr: '그래서 저도 선별해 보려고요, 노루 님.',
    eng: 'I\'m going to try to narrow it down too, Roe Deer-nim.',
    chapter: 240,
    character: Characters.HYW,
  },
  {
    kr: '포도야. 힘들었지? 이제 괜찮을 거야.',
    eng: 'Grapes. It\'s been hard, hasn\'t it? It’ll be alright now.',
    chapter: 200,
    character: Characters.Choi,
  },
  {
    kr: '애초에 성립하지 않는 질문이라고 말씀드렸어야 했나? 친구인 사람이 없어서 괜찮다고 말하긴 조금 창피한데….',
    eng: 'Should I have just pointed out that this question doesn’t even apply to me? Saying, ‘It’s fine because there aren’t any people I could call friends,’ sounds kind of embarrassing though….',
    chapter: 131,
    character: Characters.KSE,
  },
  {
    kr: '저 사람, 가면도 꼭 자기 같은 걸 뽑아가지고··· 염소가 서양권에서 악마의 상징인 거 아세요?',
    eng: 'That guy… he even managed to pick a mask that suits him. You know goats are a symbol of the devil in Western cultures, right?',
    chapter: 42,
    character: Characters.GYE,
  },
  {
    kr: '···소중한 가족들을 살리려 했습니다.',
    eng: '...I tried to save my beloved family.',
    chapter: 176,
    character: Characters.JH,
  },
  {
    kr: (
      <>
        [자….]
        <br />
        나를 보세요.
      </>
    ),
    eng: (
      <>
        [Now...]
        <br />
        Look at me.
      </>
    ),
    chapter: 119,
    character: Characters.Braun,
  },
  {
    kr: '하지만 저도 충분히 이해한답니다. 원래 원망이란 건 더 쉽고, 더 가까운 쪽을 향하잖아요. 그렇죠? 원망하셔도 괜찮지요. 제가 원하는 건 오직 하나뿐이랍니다···',
    eng: 'But I understand completely. After all, it\'s easier to direct resentment toward those who are closer to us, isn\'t it? It\'s okay if you resent me. There\'s only one thing I want...',
    chapter: 274,
    character: Characters.HYW,
  },
  {
    kr: '집은 새롭게 만들 수 있지 않습니까. 제가 했던 것처럼 말입니다.',
    eng: 'Can\'t you build a new home? Just as I did.',
    chapter: 203,
    character: Characters.RJK,
  },
  {
    kr: '난… 모르겠다. 사람 목숨에 등급 매기는 것도 아니고…. 그냥 동료라 살리고 싶은 게 낫지 않겠어?',
    eng: 'I… I don’t know. It’s not like we can assign rankings to human lives…. Wouldn’t it be better to save him just because he’s a comrade?',
    chapter: 161,
    character: Characters.Choi,
  },
  {
    kr: '이제 와서 뭘 평범한 공무원처럼… 거참. 댁들 그… 만화에 나오는? 그런 거 아닙니까.',
    eng: 'Now you’re acting like normal public servants… Seriously. Aren’t you guys, you know, like in the comics? That sort of thing?',
    chapter: 200,
    character: Characters.EHJ,
  },
  {
    kr: '숫자가 많고 적음을 보는 게 합리적이라는 건 안다. 하지만 너무 거기에 매몰되진 마라.',
    eng: 'I know it’s rational to weigh how many lives are at stake. But don’t get too caught up in the numbers.',
    chapter: 363,
    character: Characters.Haegeum,
  },
  {
    kr: '안전하다. 아이들은 평화롭다.',
    eng: 'It is safe. The children are peaceful.',
    chapter: 387,
    character: Characters.PHR,
  },
  {
    kr: '아직 규명되지 않은 미지의 세계. 아직 사람은 이해할 수 없으나 우리 주변에 분명히 존재한다! 그만큼 탐구심을 불러일으키는 연구 주제도 없을 겁니다.',
    eng: 'An unknown world that has yet to be explored. Though humans cannot yet understand it, it clearly exists all around us! There is probably no other research topic that sparks such curiosity.',
    chapter: 308,
    character: Characters.KJK,
  },
  {
    kr: '사살해야 합니다.',
    eng: 'We have to shoot her.',
    chapter: 263,
    character: Characters.RJK,
  },
  {
    kr: '…자기는 착한 사람 덕에 목숨 건졌으면 그런 이야기 하지 말죠?',
    eng: '…If you owe your life to someone kind, you should stop saying things like that, don’t you think?',
    chapter: 45,
    character: Characters.GYE,
  },
  {
    kr: '저기, 좀··· 부담스러우시죠. 사람들이 자꾸 의지하려고 하는 거요. 다들 무섭고 불안해서 그러는 거니까, 너무 염 치없다고 환멸 느끼진 않으셨으면···',
    eng: 'You must feel a bit pressured. People keep leaning on you. They’re scared and anxious, so I hope you don’t find it too exhausting or distasteful…',
    chapter: 4,
    character: Characters.GYE,
  },
  {
    kr: '그래, 듣는 사람들이 몽땅 연구자들이니까 말입디다. 이해하기 쉽게 씹어놓은 이유식은 3줄 요약 쇼츠나 원하는 연약한 현대인들한테 주시고!',
    eng: 'Exactly! Everyone listening here is a researcher, after all. Save the pre-chewed baby food for fragile modern people who only want three-line summaries and Shorts!',
    chapter: 307,
    character: Characters.KYH,
  },
  {
    kr: '당신들은 대체 왜 그런 말도 안 되는 역겨운 단체를 믿습니까!',
    eng: 'Why on earth do you believe in such a ridiculous and disgusting organization!',
    chapter: 77,
    character: Characters.RJK,
  },
  {
    kr: '하지만 저도 제 목숨이 소중했습니다. 가끔 죽고 싶다고 생각하는데도요.',
    eng: 'But my life is precious to me, too. Even though I sometimes think about wanting to die.',
    chapter: 198,
    character: Characters.KSE,
  },
  {
    kr: '직전에 제가 했던 발언 중 몇 가지는 충동적이고 부적절한 발언이겠지만… 한 번쯤 생각해 본 말이기도 합니다.',
    eng: 'Some of the things I just said were impulsive and inappropriate, but… they’re also things I’ve thought at least once.',
    chapter: 316,
    character: Characters.KSE,
  },
  {
    kr: '[참 이상한 질문이나 계속하는군요! 즐거웠냐고요? 당연합니다. 나는 모든 역할을 즐길 수 있는 엔터테이너….]',
    eng: '[What a strange line of questioning! Was I happy, you ask? Of course! I am an entertainer who enjoys every role….]',
    chapter: 127,
    character: Characters.Braun,
  },
  {
    kr: '대충 진 대리라고 불러. 무슨 낯간지럽게 통성명이래?',
    eng: 'Just call me Assistant Manager Jin. Why go through the awkward formalities of introducing ourselves?',
    chapter: 19,
    character: Characters.JNS,
  },
  {
    kr: '아이고, 삭신이야….',
    eng: 'Aigoo, my back…',
    chapter: 163,
    character: Characters.Choi,
  },
  {
    kr: '이딴 상황에 쓰라고 준 건 아니었어. 근데 뭐, 상관없긴 해.',
    eng: 'It wasn\'t meant to be used in a situation like this. But, whatever, it doesn\'t really matter.',
    chapter: 114,
    character: Characters.JNS,
  },
  {
    kr: '매일 생각했지. 언젠가 내가 당첨되면 어떻게 할까. 저 꼴은 되고 싶지 않다. 이 X 같은 집구석에서 잘 때마다, 누가 죽을 때마다, 누나가 죽을 때도!',
    eng: 'I thought about it every day. What would I do if I ever won the lottery? I don\'t want to end up like that. Every time I go to sleep in this shitty house, every time someone dies, even when my sister died!',
    chapter: 198,
    character: Characters.BSH,
  },
  {
    kr: '암튼 진짜 짜증 나는 회사예여.',
    eng: 'Anyway, this company is really annoying.',
    chapter: 70,
    character: Characters.LSH,
  },
  {
    kr: '도와줄게. 솔음아.',
    eng: 'I\'ll help you, Soleum-ah.',
    chapter: 193,
    character: Characters.Choi,
  },
  {
    kr: '안 됐네.',
    eng: 'Too bad.',
    chapter: 3,
    character: Characters.BSH,
  },
  {
    kr: '염려하지 마십시오. 이제 괜찮을 겁니다.',
    eng: 'Do not worry. It will be alright now.',
    chapter: 200,
    character: Characters.RJK,
  },
  {
    kr: '요원님, 저는 알았습니다. 재난관리국이 시민을 위해 힘쓰는 정의롭고 멋진 기관이면서 동시에 융통성을 발휘해 효율적 일처리를 하실 줄 아는 곳 이라는 걸···!',
    eng: 'Agent, I\'ve come to realize that the Supernatural Disaster Management Bureau is not only a righteous and admirable organization that works hard for the citizens, but also one that knows how to be flexible and handle matters efficiently...!',
    chapter: 224,
    character: Characters.KJK,
  },
  {
    kr: '확실한 방법을 생각해 내라고요. 그쪽 그거 잘하잖아. 뭐, 모두에게 좋은 방법이 있다는 둥, 그런 소리 해대고 이상한 방법 이야기했었잖아···!',
    eng: 'I told you to come up with a surefire solution. You\'re good at that, aren\'t you? I mean, you were going on and on about how there\'s a solution that works for everyone, and then you came up with some weird idea...!',
    chapter: 400,
    character: Characters.BSH,
  },
  {
    kr: '회사를 폭파시키겠다 이런 것만 아니면······ 아니, 그래도 상관없나······ 그럼 제가 들었다는 것도 비밀로 해주세요······',
    eng: 'As long as it\'s not something like "I\'m going to blow up the company"... Wait, maybe it doesn\'t matter after all... In that case, please keep it a secret that I heard this, too...',
    chapter: 66,
    character: Characters.J3,
  },
  {
    kr: '누군가는 은심장을 물려받고, 누군가는 카세트테이프를 물려받았다…라. 어울릴 사람을 잘 고르시는 편이 좋겠습니다.',
    eng: 'Some people inherit a silver heart, while others inherit a cassette tape... or so they say. You\'d better choose someone who\'s a good match.',
    chapter: 56,
    character: Characters.RJK,
  },
  {
    kr: '죽은 사람을 살릴 수도 있습니까.',
    eng: 'Can it bring the dead back to life?',
    chapter: 5,
    character: Characters.JH,
  },
  {
    kr: '네가 정말 요원인 데에 걸겠다. 양손으로 잡아서, 심신을 바로 하듯 들어라!',
    eng: 'You really are an agent. Grab it with both hands and lift it as if you\'re centering your mind and body!',
    chapter: 287,
    character: Characters.Haegeum,
  },
  {
    kr: '야, 니들 쓸데없이 기싸움할 시간에 밥이나 처먹고 체력이나 보존해. 결론 안 나오는 문제로 내 앞에서 짜증 나게 굴지 말고!',
    eng: 'Hey, instead of wasting time in a pointless power struggle, just eat something and save your energy. Don\'t get on my nerves with this never-ending issue!',
    chapter: 402,
    character: Characters.JNS,
  },
  {
    kr: '여기서 나가서 좋은 사람들을 만나고, 마음 가는 장소를 찾아서… 당신이 편안하게 쉬고 마음 놓고 잘 수 있는 곳을 만들면. 그곳이 당신의 집이 될 겁니다.',
    eng: 'Go out into the world, meet wonderful people, find a place that speaks to your heart… and create a space where you can relax and sleep soundly. That place will become your home.',
    chapter: 203,
    character: Characters.RJK,
  },
  {
    kr: '닥쳐. 설득해 봐요.',
    eng: 'Shut up. Try to convince me.',
    chapter: 397,
    character: Characters.BSH,
  },
  {
    kr: '진짜 스파이를 하려면 말이야. 이런 힌트는 중간에 어떻게든 빼돌렸어야지. …노루 씨.',
    eng: 'Y’know, a real spy… would’ve made this hint disappear somewhere along the way. …Mr. Roe Deer.',
    chapter: 192,
    character: Characters.Choi,
  },
  {
    kr: '참고로, 신입이 다 뒤져서 D조라는 별명이 있다.',
    eng: 'By the way, they call us the ‘Death Squad’ because all the newbies die.',
    chapter: 6,
    character: Characters.EHJ,
  },
  {
    kr: '이 미친 새끼가.',
    eng: 'You crazy bastard.',
    chapter: 287,
    character: Characters.Choi,
  },
  {
    kr: '엥? 고통은 순간인걸요. 이젠 안 아픈데 왜 힘들겠어여.',
    eng: 'Huh? Pain is just a momentary thing. It doesn\'t hurt anymore, so why would it be hard?',
    chapter: 249,
    character: Characters.LSH,
  },
  {
    kr: (
      <>
        -반갑습니다, <em>내 친구!</em>
      </>
    ),
    eng: (
      <>
        -Nice to meet you, <em>my friend!</em>
      </>
    ),
    chapter: 24,
    character: Characters.Braun,
  },
  {
    kr: '[참, 고생했어. 포도가 지금까지 최선을 다했구나. 길을 잘못 들지 않으려고, 옳은 길로 돌아오려고 말이야.]',
    eng: '[You truly worked hard. You did your best until now, Grapes. Trying not to lose your way, trying to return to the right path.]',
    chapter: 290,
    character: Characters.PHR,
  },
  {
    kr: '힘들겠지만, 지금은 우리 조 목숨 챙기기도 급하잖아. 여기서 계속 포인트를 모을 거라면··· 포기하는 법도 배워야 하는 거야.',
    eng: 'It\'ll be tough, but right now we need to focus on keeping our team alive. If we\'re going to keep collecting points here... we have to learn when to give up.',
    chapter: 44,
    character: Characters.PMS,
  },
  {
    kr: '예. 브라운이라는 명칭의 토크쇼 괴담 속 사회자를 당신의 정신 체계에서 제거하십시오.',
    eng: 'Yes. Remove the talk-show ghost called Braun from your mental system.',
    chapter: 257,
    character: Characters.LJH,
  },
  {
    kr: '웃기고 있네. 이제 와서 그런 짓 좀 하지 말라니까요.',
    eng: 'That\'s ridiculous. I\'m telling you, stop doing that now.',
    chapter: 401,
    character: Characters.BSH,
  },
  {
    kr: '[내 기쁨이지요. 자, 그럼 오늘의 방송은 여기까지입니다… 컷!]',
    eng: '[My pleasure. Well then, today’s broadcast ends here… Cut!]',
    chapter: 371,
    character: Characters.Braun,
  },
  {
    kr: '하지만··· 벌은 받으셔야죠?',
    eng: 'But... you\'ll have to face the consequences, won\'t you?',
    chapter: 194,
    character: Characters.HYW,
  },
  {
    kr: '하하···. 이 개자식이.',
    eng: 'Haha... you son of a bitch.',
    chapter: 193,
    character: Characters.Choi,
  },
  {
    kr: '김솔음 씨. 당신은 오염되었습니다.',
    eng: 'Kim Soleum-ssi. You are contaminated.',
    chapter: 84,
    character: Characters.LJH,
  },
  {
    kr: '[맙소사.]',
    eng: '[Good grief.]',
    chapter: 258,
    character: Characters.Braun,
  },
  {
    kr: '여러분은··· 정말로 착한 사람들이시네여. 제가 꼭 잊지 않고 갚아야겠어여.',
    eng: 'You all are... such kind people. I\'ll definitely make sure to repay you.',
    chapter: 269,
    character: Characters.LSH,
  },
  {
    kr: '그런데 그냥 나쁜 사람이 없어진 세상으로 가는 거면 좀 별로예요. 저는 지금 여기 있는 나쁜 사람이 죽었으면 좋겠거든요.',
    eng: 'But just going to a world where bad people are gone is kind of lame. I want the bad people who are here now to die.',
    chapter: 354,
    character: Characters.LSH,
  },
  {
    kr: '본인이 소유한 아이템에 대하여 200초 내로 설명하십시오.',
    eng: 'Explain your item within 200 seconds.',
    chapter: 44,
    character: Characters.LJH,
  },
  {
    kr: '우리 거지야ㅠㅠ 돈 많은 너희가 참아! ',
    eng: 'We’re completely broke ㅠㅠ You rich guys suck it up!',
    chapter: 160,
    character: Characters.Choi,
  },
  {
    kr: '허어어어, 으악, 이 망할 마트! 환각도 리얼해! 악! 아, 안 속아. 죽었어, 노루 씨 죽었…',
    eng: 'Whoa, ugh, this damn supermarket! Even the hallucinations feel so real! Ugh! Ah, I\'m not falling for it. He\'s dead—Mr. Roe Deer is dead…',
    chapter: 137,
    character: Characters.GYE,
  },
  {
    kr: '있잖아··· 내가 어둠엔 못 들어가긴 하지만······ 사람은 죽일 수 있거든.',
    eng: 'Just to let you know... I may not be able to enter Darknesses, but... I can still kill people.',
    chapter: 108,
    character: Characters.J3,
  },
  {
    kr: '돌아갈 수 있다고 현혹하면서 당신을 이용하려 드는 자들만 있을 뿐입니다. …그렇게 악용하도록 내버려 두지 마십시오. 당신은 그보다 강한 사람입니다.',
    eng: 'There are those who will try to take advantage of you by luring you with the promise that you can go back. …Don\'t let them exploit you like that. You\'re stronger than that.',
    chapter: 203,
    character: Characters.RJK,
  },
  {
    kr: '너는 참 버릇이 없구나.',
    eng: 'You really have no manners.',
    chapter: 150,
    character: Characters.J3,
  },
  {
    kr: '선배가 되어 가지고 애들만 데리고 일을 벌이고 자빠졌어. 이 자식.',
    eng: 'You’re their senior, yet you’re dragging these kids into this mess. Idiot.',
    chapter: 291,
    character: Characters.Haegeum,
  },
  {
    kr: '다이아도, 달러도, 세상 모든 화폐가 망해도 금은 지금까지 단 한 번도 우상향의 거시적 그래프에서 벗어난 적이 없는, 완벽한 자본이라니까요?',
    eng: 'Even if diamonds, the dollar, and every other currency in the world were to collapse, gold is the perfect asset—it has never once deviated from its long-term upward trend.',
    chapter: 92,
    character: Characters.KJK,
  },
  {
    kr: '난 지금 쓸모가 없어. 쓸모없는 새끼는 없는 게 도움이 돼.',
    eng: 'I\'m useless right now. It\'s better if a useless bastard isn\'t around.',
    chapter: 390,
    character: Characters.JNS,
  },
  {
    kr: '한 번만! 한 번만 더 해보자!',
    eng: 'Just once! Just try it one more time!',
    chapter: 143,
    character: Characters.Choi,
  },
  {
    kr: '어쨌든, 그래. 포도는 살려야지.',
    eng: 'Anyway, yeah. We gotta save Grapes.',
    chapter: 161,
    character: Characters.Choi,
  },
  {
    kr: '저는 세상에 착한 사람들만 남았으면 좋겠어요.',
    eng: 'I wish there were only good people left in the world.',
    chapter: 354,
    character: Characters.LSH,
  },
  {
    kr: '[전화기가 고장 난다고 저녁 약속이 취소될까요? 우편함을 부순다고 청구서가 사라질까요? 연서를 찢는다고 연인이 헤어질까요? 우린 이미 답을 알고 있습니다.]',
    eng: '[Will a dinner date be canceled just because the phone breaks? Will a bill disappear just because you smash the mailbox? Will a lover break up with you just because you tear up a love letter? We already know the answers.]',
    chapter: 119,
    character: Characters.Braun,
  },
  {
    kr: '아 뭐 그거야··· 인간이 죽는 게 친환경은 맞으니까 뭐 상관없는데요.',
    eng: 'Oh, well, that\'s just how it is... I guess it\'s true that people dying is eco-friendly, so I don\'t really care.',
    chapter: 70,
    character: Characters.LSH,
  },
  {
    kr: '-쇼 비즈니스 맙소사! 당신네들은 너무 지루합니다. 매너리즘에 빠져 있고, 융통성 없고, 대중이 좋아할 매력도 없고.',
    eng: '-Show business, for heaven\'s sake! You guys are so boring. You\'re stuck in a rut, inflexible, and lack any charm that the public would find appealing.',
    chapter: 61,
    character: Characters.Braun,
  },
  {
    kr: '꼭 착한 친구가 아니어도 돼. 그냥 친구면 됐지 뭐.',
    eng: 'You don\'t have to be a good friend. Just a friend is fine.',
    chapter: 127,
    character: Characters.Braun,
  },
  {
    kr: '저는 항상 약속을 지킨답니다. 지키질 못할 약속은 하지 않죠…. 절대로.',
    eng: 'I always keep my promises. I never make a promise I can’t keep…. Absolutely.',
    chapter: 206,
    character: Characters.HYW,
  },
  {
    kr: '[버립시다, 친구!]',
    eng: '[Let\'s throw it away, buddy!]',
    chapter: 325,
    character: Characters.Braun,
  },
  {
    kr: '이지가 있고, 소통할 수 있고, 측은지심이 있으면 뭐, 사람이나 다름없지.',
    eng: 'If you’ve got reason, can communicate, and feel compassion, then you’re basically no different from a person.',
    chapter: 291,
    character: Characters.Haegeum,
  },
  {
    kr: (
      <>
        [하지만 노루 씨, 오, 일방적으로 서비스를 받는 자가 언제까지{' '}
        <em>친구</em>라는 개념을 이용할 수 있을지는, 조금 아슬아슬해
        보이는군요···.]
      </>
    ),
    eng: (
      <>
        [But Mr. Noru, oh, it seems a bit precarious just how long someone who's
        only on the receiving end of favors can keep taking advantage of the
        concept of <em>friendship</em>···.]
      </>
    ),
    chapter: 225,
    character: Characters.Braun,
  },
  {
    kr: '일단. 고마워. 덕분에 살았잖아.',
    eng: 'First of all, thanks. You saved my life, after all.',
    chapter: 22,
    character: Characters.JNS,
  },
  {
    kr: '너희 외부 족속들은 정말이지 주제를 모르는군. 사내망에 상점 광고를 넣어두지 않나, 근로계약의 허점을 찾아내 지금처럼 편법으로 내 직원을 빼돌리려 하지 않나.',
    eng: 'You outsiders really don\'t know your place. You put store ads on men\'s forums, and you try to exploit loopholes in employment contracts to poach my employees through underhanded tactics like this.',
    chapter: 363,
    character: Characters.Cheong,
  },
  {
    kr: '? 예.',
    eng: '? Yes.',
    chapter: 259,
    character: Characters.LJH,
  },
  {
    kr: '베테랑 요원들이 알아서 해주지 않을까….',
    eng: 'The veteran agents will handle it, right….?',
    chapter: 162,
    character: Characters.KSE,
  },
  {
    kr: '코드네임을 비웃는 인성까지 그 회사답군.',
    eng: 'Even the attitude of mocking someone\'s codename is typical of that company.',
    chapter: 75,
    character: Characters.RJK,
  },
  {
    kr: '-노루 씨가 좋아하는 과일이 궁금합니다.',
    eng: '– Mr. Roe Deer, I’m curious. What’s your favorite fruit?',
    chapter: 64,
    character: Characters.Braun,
  },
  {
    kr: (
      <>
        [세상에, <em>친구</em>가 설마 나에게 테러리스트의 몸을 쓰라고 했을 리가
        없는데 말이지요!]
      </>
    ),
    eng: (
      <>
        [Good heavens, surely my <em>friend</em> didn't just ask that I possess
        the body of a terrorist!]
      </>
    ),
    chapter: 255,
    character: Characters.Braun,
  },
];
