# ブラック企業からの脱出 - ストーリーフローチャート

> このドキュメントは自動生成されています。
> 生成コマンド: `npm run story:build`

## ストーリー統計

- **総シーン数**: 83
- **到達可能シーン数**: 83
- **到達不可能シーン数**: 0
- **総エンディング数**: 48
  - グッドエンド: 3 (到達可能: 3)
  - バッドエンド: 45 (到達可能: 45)

## エンディング一覧

### グッドエンド

- ✅ **全員まとめて脱出** (`company_wide_union`)
- ✅ **転職成功で新たな人生へ** (`parting_and_cry_then_jobhunt`)
- ✅ **弁護士による和解成功** (`receive_settlement_money`)

### バッドエンド

- ✅ **窓の明かりの、内側** (`another_black_company`)
- ✅ **携帯を見せるだけで** (`apologized_on_knees`)
- ✅ **言ってやった、その日だけ** (`bragged_offer`)
- ✅ **怒る相手を間違えた** (`client_lawyer_conflict`)
- ✅ **消えた包み紙** (`deleted_mail`)
- ✅ **何もない机** (`empty_desk`)
- ✅ **切り札の使い方を間違える** (`evidence_backfire`)
- ✅ **証拠集めがバレて退職勧告** (`evidence_discovered`)
- ✅ **過労で体調崩して強制退職** (`health_breakdown`)
- ✅ **即日解決** (`incompetent_lawyer`)
- ✅ **名前を言えなかった組合** (`informal_group_failure`)
- ✅ **1時間の演説** (`interview_complaint`)
- ✅ **期限を過ぎていく夜** (`intimidation_success`)
- ✅ **もう、おかしいと思わない** (`job_search_burnout`)
- ✅ **勝訴、払う相手なし** (`judgment_too_late`)
- ✅ **話せば分かる、と言われて** (`lawyer_initial_consultation_bad`)
- ✅ **怒鳴ったのは、一度だけ** (`lawyer_negotiation_breakdown`)
- ✅ **大したことじゃないんですが** (`lawyer_refuses_case`)
- ✅ **白い日** (`lawyer_white_days`)
- ✅ **逃げ切った、ひとりで** (`left_junior_behind`)
- ✅ **報復で精神を病んで退職** (`mental_breakdown`)
- ✅ **忍耐力を買われて** (`patience_hired`)
- ✅ **拙速な拡大で管理職の反撃** (`premature_expansion`)
- ✅ **衝動的暴行で人生破綻** (`punch_boss`)
- ✅ **一晩、500円** (`quick_low_settlement`)
- ✅ **日付を書き直した退職届** (`resignation_dragged`)
- ✅ **急いだ署名** (`rushed_signature`)
- ✅ **三人だけの明細** (`small_union_success`)
- ✅ **割れた画面** (`snatched_phone`)
- ✅ **「そのうち慣れるよ」** (`told_junior_to_endure`)
- ✅ **この灰皿の下に** (`under_ashtray`)
- ✅ **11ページ目の一文** (`unfair_contract_terms`)
- ✅ **話し合いの席を失う** (`union_bargaining_breakdown`)
- ✅ **会社に先手を打たれて組合潰される** (`union_crushed_early`)
- ✅ **会社の圧力に屈して組合解散** (`union_dissolution`)
- ✅ **情報漏洩で組合が潰される** (`union_info_leak`)
- ✅ **内部対立で組合崩壊** (`union_internal_conflict`)
- ✅ **法的知識不足で組合活動失敗** (`union_legal_mistake`)
- ✅ **貼り紙だけの改革** (`union_poster_reform`)
- ✅ **六人のストライキ** (`union_six_strike`)
- ✅ **一人で抱え込み組合が成立せず空回り** (`union_solo_failure`)
- ✅ **組合分裂で孤立無援** (`union_split`)
- ✅ **口約束の分割払い** (`union_verbal_promise`)
- ✅ **暴力沙汰で解雇** (`violent_confrontation`)
- ✅ **不利な和解で組合の威信失墜** (`weak_union_settlement`)

## フローチャート

```mermaid
graph TD

  %% スタイル定義
  classDef goodEnding fill:#4ade80,stroke:#22c55e,stroke-width:3px,color:#000
  classDef badEnding fill:#f87171,stroke:#ef4444,stroke-width:3px,color:#000
  classDef unreachable fill:#9ca3af,stroke:#6b7280,stroke-width:2px,color:#fff,stroke-dasharray: 5 5
  classDef start fill:#60a5fa,stroke:#3b82f6,stroke-width:3px,color:#000

  start{"ここは片田舎のとある会社。8時出社で20"}
  eat_overtime_bread{"17時、総務の机に段ボールが置かれる。残"}
  punch_boss["衝動的暴行で人生破綻"]
  mental_breakdown["報復で精神を病んで退職"]
  job_hunt_start{"職務経歴書の画面を開いて、手が止まった。"}
  job_hunt_in_secret{"「成果」の欄を、そのまま送った。返事はほ"}
  first_interview{"午後だけ休みを取った。平日の昼間に、会社"}
  interview_honest{"「一、会社は家族！ 一、残業は愛！ 一、"}
  resignation_day{"翌日、書面が届いた。残業代は、1分から出"}
  resign_phone_threat{"「一身上の都合により！」  声は、社訓の"}
  walk_home_last_day{"番号を最後まで読み上げると、部長は携帯を"}
  patience_hired["忍耐力を買われて"]
  another_black_company["窓の明かりの、内側"]
  told_junior_to_endure["「そのうち慣れるよ」"]
  job_search_burnout["もう、おかしいと思わない"]
  interview_complaint["1時間の演説"]
  bragged_offer["言ってやった、その日だけ"]
  under_ashtray["この灰皿の下に"]
  resignation_dragged["日付を書き直した退職届"]
  apologized_on_knees["携帯を見せるだけで"]
  snatched_phone["割れた画面"]
  left_junior_behind["逃げ切った、ひとりで"]
  parting_and_cry_then_jobhunt["転職成功で新たな人生へ"]
  health_breakdown["過労で体調崩して強制退職"]
  consult_lawyer_first{"弁護士に頼む。言葉にすると、急に大ごとに"}
  lawyer_initial_consultation{"下手な字の看板の奥に、弁護士は一人で座っ"}
  evidence_collection_phase{"社訓に2番はないので、途中から作った。歌"}
  lawyer_strategy_meeting{"ピースの写真が、ふた月分たまった。どの写"}
  lawyer_individual_negotiation{"同期は「やっと数字の使い道ができた」と言"}
  company_initial_response{"封を切って請求額を読み上げ、手を叩いた。"}
  negotiation_pressure_tactics{"赤ペンの返事の次の週、俺の席は、部屋の一"}
  labor_tribunal{"「お先です」と叫んで帰る俺を、部長は毎日"}
  settlement_amount_negotiation{"「おう、今日中な。俺がそう言ったら、残る"}
  company_counteroffer{"部長は長いこと黙った。隣の人事部長が、た"}
  settlement_agreement_review{"1枚ずつ鶴にしていくと、11枚目で手が止"}
  receive_settlement_money["弁護士による和解成功"]
  incompetent_lawyer["即日解決"]
  lawyer_initial_consultation_bad["話せば分かる、と言われて"]
  lawyer_refuses_case["大したことじゃないんですが"]
  lawyer_white_days["白い日"]
  deleted_mail["消えた包み紙"]
  empty_desk["何もない机"]
  client_lawyer_conflict["怒る相手を間違えた"]
  intimidation_success["期限を過ぎていく夜"]
  lawyer_negotiation_breakdown["怒鳴ったのは、一度だけ"]
  quick_low_settlement["一晩、500円"]
  rushed_signature["急いだ署名"]
  unfair_contract_terms["11ページ目の一文"]
  judgment_too_late["勝訴、払う相手なし"]
  union_route{"「労働組合とか、ないのかなあ」  「うち"}
  research_union{"「家族会議って何だよ」と言いながら、同期"}
  form_union_three{"社訓を守る会。部長は「感心じゃないか」と"}
  company_union_busting{"申請書は、台車で運んだ。  次の日、後輩"}
  union_member_wavering{"弁当の匂いの中で、人事部長は5分で面談を"}
  gather_union_evidence{"三人の主任志望に、人事部長は「少し考えま"}
  union_day_before{"朝礼のたび、全員が110円の額を見上げる"}
  union_read_payslip{"「有給は甘え！」の声が廊下まで響き、会社"}
  cut_executive_pay{"「残業代……ひゃく、じゅうえん」  読ん"}
  negotiation_final_stage{"1日3時間の煙草休憩を3年分。同期の計算"}
  win_overtime_pay{"桁の違う明細が、三人に配られた。隠し事は"}
  union_step_in{"師匠の教えは一つだった。「帰ると決めてか"}
  company_reform_negotiation{"部長の仕事は、なくなった。20人の深夜の"}
  union_live_at_office{"専務は喜んで帰った。  一、会社は家族。"}
  union_recording_power{"ひと月で、電気代と割増が、会社の通帳を食"}
  company_wide_union["全員まとめて脱出"]
  union_info_leak["情報漏洩で組合が潰される"]
  union_solo_failure["一人で抱え込み組合が成立せず空回り"]
  union_crushed_early["会社に先手を打たれて組合潰される"]
  informal_group_failure["名前を言えなかった組合"]
  union_legal_mistake["法的知識不足で組合活動失敗"]
  union_dissolution["会社の圧力に屈して組合解散"]
  violent_confrontation["暴力沙汰で解雇"]
  union_split["組合分裂で孤立無援"]
  union_internal_conflict["内部対立で組合崩壊"]
  weak_union_settlement["不利な和解で組合の威信失墜"]
  union_verbal_promise["口約束の分割払い"]
  evidence_backfire["切り札の使い方を間違える"]
  premature_expansion["拙速な拡大で管理職の反撃"]
  union_six_strike["六人のストライキ"]
  small_union_success["三人だけの明細"]
  union_bargaining_breakdown["話し合いの席を失う"]
  union_poster_reform["貼り紙だけの改革"]
  evidence_discovered["証拠集めがバレて退職勧告"]

  %% エッジの定義
  start -->|"適当に笑って、束を引き受ける"| eat_overtime_bread
  start -->|"よし殴ろう"| punch_boss
  start -->|"「無理です」と、束を突き返す"| mental_breakdown
  eat_overtime_bread -->|"帰って、転職サイトに登録する"| job_hunt_start
  eat_overtime_bread -->|"帰りがけに、弁護士を探す"| consult_lawyer_first
  eat_overtime_bread -->|"隣の同期に、労働組合の話をする"| union_route
  job_hunt_start -->|"「忍耐力」を、3行かけて書く"| patience_hired
  job_hunt_start -->|"「一度も、定時で帰れていません..."| job_hunt_in_secret
  job_hunt_start -->|"担当者の言う、来週決まる会社に..."| another_black_company
  job_hunt_in_secret -->|"隣に座って、一緒に電車を1本見..."| first_interview
  job_hunt_in_secret -->|"「俺は、慣れたよ」と笑ってみせ..."| told_junior_to_endure
  job_hunt_in_secret -->|"眠る時間を削って、応募の数を増..."| job_search_burnout
  first_interview -->|"練習したとおり「挑戦したい」と..."| job_search_burnout
  first_interview -->|"今の会社の悪口を、1時間かけて..."| interview_complaint
  first_interview -->|"立ち上がって、今の会社の社訓を..."| interview_honest
  interview_honest -->|"「書面をもらうまで、お断りしま..."| resignation_day
  interview_honest -->|"「よろしくお願いします」と、そ..."| another_black_company
  interview_honest -->|"返事の前に、部長に内定を自慢す..."| bragged_offer
  resignation_day -->|"退職届を、部長の煙草の箱に詰め..."| under_ashtray
  resignation_day -->|"社訓の代わりに、退職届を大声で..."| resign_phone_threat
  resignation_day -->|"ひと月延ばして、後輩に仕事を全..."| resignation_dragged
  resign_phone_threat -->|"土下座しながら、社訓を唱える"| apologized_on_knees
  resign_phone_threat -->|"部長の携帯を、力ずくで奪う"| snatched_phone
  resign_phone_threat -->|"「どうぞ。番号、読み上げます」"| walk_home_last_day
  walk_home_last_day -->|"先輩らしくするのをやめて、声を..."| parting_and_cry_then_jobhunt
  walk_home_last_day -->|"「お互い頑張ろうな」と、笑って..."| left_junior_behind
  walk_home_last_day -->|"会社に戻って、後輩の分の仕事を..."| health_breakdown
  consult_lawyer_first -->|"字が下手な看板の事務所の戸をた..."| lawyer_initial_consultation
  consult_lawyer_first -->|"「即日解決」の事務所に、今日会..."| incompetent_lawyer
  consult_lawyer_first -->|"駅前の、いちばん立派な事務所に..."| lawyer_initial_consultation_bad
  lawyer_initial_consultation -->|"「大したことじゃないんですが」..."| lawyer_refuses_case
  lawyer_initial_consultation -->|"要点を、3分できれいにまとめる"| quick_low_settlement
  lawyer_initial_consultation -->|"立ち上がって、社訓を歌にして聞..."| evidence_collection_phase
  evidence_collection_phase -->|"残業パンの包み紙に、時刻を書い..."| deleted_mail
  evidence_collection_phase -->|"毎晩、時計の前でピースをして自..."| lawyer_strategy_meeting
  evidence_collection_phase -->|"記憶を頼りに、3年分の表を作る"| lawyer_white_days
  lawyer_strategy_meeting -->|"正の字の同期を、昼に誘う"| lawyer_individual_negotiation
  lawyer_strategy_meeting -->|"「部長を辞めさせたいんです」と..."| client_lawyer_conflict
  lawyer_strategy_meeting -->|"後輩に、証言を書いてもらう"| intimidation_success
  lawyer_individual_negotiation -->|"部長の目の前で、封筒を社訓の節..."| lawyer_negotiation_breakdown
  lawyer_individual_negotiation -->|"部長の手から封筒を抜き、朗読し..."| company_initial_response
  lawyer_individual_negotiation -->|"部長の口まねで、金額を吊り上げ..."| quick_low_settlement
  company_initial_response -->|"徹夜で、20枚の反論を書いて送..."| lawyer_negotiation_breakdown
  company_initial_response -.->|"赤ペンで大きく「0点」と書いて..."| lawyer_negotiation_breakdown
  company_initial_response -->|"もう疲れた。30万円で区切る"| quick_low_settlement
  company_initial_response -->|"書面を持って部長の席へ行き、大..."| lawyer_negotiation_breakdown
  company_initial_response -.->|"赤ペンで誤字を直して、送り返す"| negotiation_pressure_tactics
  negotiation_pressure_tactics -->|"弁当を広げ、17時に「お先です..."| labor_tribunal
  negotiation_pressure_tactics -->|"席で、17時まで社訓を小声で唱..."| empty_desk
  negotiation_pressure_tactics -->|"部長の条件をのんで、有給で海へ..."| intimidation_success
  labor_tribunal -->|"涙ながらに、3年間を訴える"| lawyer_negotiation_breakdown
  labor_tribunal -->|"部長の煙草の本数を読み上げる"| quick_low_settlement
  labor_tribunal -.->|"部長の口まねで「今日中な」と言..."| settlement_amount_negotiation
  labor_tribunal -->|"時刻と金額を、正確に読み上げる"| quick_low_settlement
  labor_tribunal -.->|"部長の口まねで、先に「おう」と..."| quick_low_settlement
  settlement_amount_negotiation -->|"「全額か、部長が社訓を唱えるか..."| company_counteroffer
  settlement_amount_negotiation -->|"「部長が謝るまで、案はのまない..."| client_lawyer_conflict
  settlement_amount_negotiation -->|"案を断って、判決まで争う"| judgment_too_late
  company_counteroffer -->|"金額だけ確かめて、署名する"| unfair_contract_terms
  company_counteroffer -->|"早く振り込むなら、と今日署名す..."| rushed_signature
  company_counteroffer -->|"返事の前に、12枚で鶴を折り始..."| settlement_agreement_review
  settlement_agreement_review -->|"額を下げられないように、このま..."| unfair_contract_terms
  settlement_agreement_review -.->|"署名の横に、火のついた煙草の絵..."| unfair_contract_terms
  settlement_agreement_review -->|"署名して、一文の横に「お互い様..."| unfair_contract_terms
  settlement_agreement_review -.->|"「では部長も2年、禁煙で」と書..."| receive_settlement_money
  settlement_agreement_review -->|"全部白紙に戻して、裁判でやり直..."| judgment_too_late
  union_route -->|"社内の五人に声をかけて、返事を..."| union_info_leak
  union_route -->|"給湯室に二人を呼んで「家族会議..."| research_union
  union_route -->|"まず一人で、人事部に聞きに行く"| union_solo_failure
  research_union -->|"規約を作り、「社訓を守る会」と..."| form_union_three
  research_union -->|"先に専務に相談してから決める"| union_crushed_early
  research_union -->|"規約はあとにして、要求だけ先に..."| informal_group_failure
  form_union_three -->|"人事部長が用意した紙に、名前を..."| union_legal_mistake
  form_union_three -->|"申請書を紙飛行機にして、部長に..."| union_dissolution
  form_union_three -->|"残業の申請書を、3年分まとめて..."| company_union_busting
  company_union_busting -->|"弁当を二つ持って、面談に同席す..."| union_member_wavering
  company_union_busting -->|"人事部長の胸ぐらをつかみに行く"| violent_confrontation
  company_union_busting -->|"「辞めたければ、辞めていいから..."| union_split
  union_member_wavering -->|"「受けるふりをして、探ってくれ..."| union_internal_conflict
  union_member_wavering -->|"「どっちでもいいよ」と、二人に..."| union_split
  union_member_wavering -->|"三人そろって「主任になります」..."| gather_union_evidence
  gather_union_evidence -->|"夜に一人で残って、勤怠表を写す"| evidence_discovered
  gather_union_evidence -->|"110円の明細を額に入れて、社..."| union_day_before
  gather_union_evidence -->|"録音を、今夜のうちに公開する"| evidence_backfire
  union_day_before -->|"返事の代わりに、三人で社訓を唱..."| union_read_payslip
  union_day_before -->|"署名欄に、社訓を書いて出す"| union_legal_mistake
  union_day_before -->|"揉めるよりはと、5万円で決める"| weak_union_settlement
  union_read_payslip -->|"「残業を認めるまで、次の話はし..."| union_bargaining_breakdown
  union_read_payslip -->|"明細を部長に渡して「読み上げて..."| cut_executive_pay
  union_read_payslip -->|"明細を、三人で部長に朗読して聞..."| violent_confrontation
  cut_executive_pay -->|"「分割でもいいので、お願いしま..."| union_verbal_promise
  cut_executive_pay -->|"疲れた後輩を帰して、出された額..."| weak_union_settlement
  cut_executive_pay -->|"「家族なので、部長の煙草の時間..."| negotiation_final_stage
  negotiation_final_stage -->|"「家族に隠し事はできません」と..."| win_overtime_pay
  negotiation_final_stage -->|"条件をのんで、お金を受け取る"| small_union_success
  negotiation_final_stage -->|"「払わないなら、全部公開します..."| evidence_backfire
  win_overtime_pay -->|"全社員に「会社を変えよう」とメ..."| premature_expansion
  win_overtime_pay -->|"定時で帰る人に、弟子入りする"| union_step_in
  win_overtime_pay -->|"仲間を六人集めて、仕事を止める"| union_six_strike
  union_step_in -->|"束を部長の机に返して、全員で定..."| small_union_success
  union_step_in -->|"抜けたがる人を、法律で正しく説..."| union_internal_conflict
  union_step_in -->|"「愛です！」と、部長の仕事を全..."| company_reform_negotiation
  company_reform_negotiation -->|"「何も。社訓を全部、本気で守っ..."| union_live_at_office
  company_reform_negotiation -->|"「残業も土曜も飲み会も、全部禁..."| union_poster_reform
  company_reform_negotiation -->|"「まず残業から、少しずつ」"| union_bargaining_breakdown
  union_live_at_office -->|"部長だけを、会社に住まわせる"| union_internal_conflict
  union_live_at_office -->|"やっぱり社訓は破って、家に帰る"| union_dissolution
  union_live_at_office -->|"全員で会社に住み、住民票まで移..."| union_recording_power
  union_recording_power -->|"録音だけ流して「もっと払え」と..."| evidence_backfire
  union_recording_power -->|"全部を一度に出して、全員で退職..."| company_wide_union
  union_recording_power -->|"反省した会社を、立て直すために..."| union_poster_reform

  %% スタイルクラスの適用
  class start start
  class parting_and_cry_then_jobhunt,receive_settlement_money,company_wide_union goodEnding
  class punch_boss,mental_breakdown,patience_hired,another_black_company,told_junior_to_endure,job_search_burnout,interview_complaint,bragged_offer,under_ashtray,resignation_dragged,apologized_on_knees,snatched_phone,left_junior_behind,health_breakdown,incompetent_lawyer,lawyer_initial_consultation_bad,lawyer_refuses_case,lawyer_white_days,deleted_mail,empty_desk,client_lawyer_conflict,intimidation_success,lawyer_negotiation_breakdown,quick_low_settlement,rushed_signature,unfair_contract_terms,judgment_too_late,union_info_leak,union_solo_failure,union_crushed_early,informal_group_failure,union_legal_mistake,union_dissolution,violent_confrontation,union_split,union_internal_conflict,weak_union_settlement,union_verbal_promise,evidence_backfire,premature_expansion,union_six_strike,small_union_success,union_bargaining_breakdown,union_poster_reform,evidence_discovered badEnding
```

## 凡例

- 🟦 **青色**: スタートシーン
- 🟢 **緑色**: グッドエンド
- 🔴 **赤色**: バッドエンド
- ⚪ **灰色（点線）**: 到達不可能なシーン
- ◇ **ひし形**: 分岐点（複数の選択肢）
- ▭ **長方形**: 通常シーン
- ┈ **点線の矢印**: 前に通った場面によって出る選択肢
