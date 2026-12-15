// 長文（Part 6 と Part 7 を交互に出す）。正解は必ず c の先頭に書く。並び順は build.mjs が入れ替える。追加は末尾だけ
// Part 6 は本文の [1]〜[4] が空所。Part 7 は本文を読んで答える
export default [
{ part: 6, kind: 'お知らせ', text: `To: All employees
From: Building Services
Subject: Elevator maintenance

Please be aware that the east elevator will be out of service on Thursday, March 4, for its annual inspection. The work is [1] to take about six hours. During this time, employees [2] use the west elevator or the stairs. [3]. If you need help moving heavy items, please contact us [4] Wednesday afternoon so that we can arrange assistance.`,
 qs: [
 { q: '[1] に入るもの', c: ['expected', 'expecting', 'expectation', 'expects'], tag: '動詞の形', why: 'be expected to doで「～する見込みだ」という受け身。', jp: '作業は約6時間かかる見込みだ。' },
 { q: '[2] に入るもの', c: ['should', 'used to', 'had', 'would have'], tag: '動詞の形', why: '利用者への案内なので「～してください」にあたるshould。used toは過去の習慣を表す。hadとwould haveは後ろに原形のuseを続けられない。', jp: 'その間、従業員は西側のエレベーターか階段を使ってください。' },
 { q: '[3] に入る文', c: ['We apologize for any inconvenience this may cause', 'The elevator was installed by a different company', 'Your inspection report is attached to this e-mail', 'The stairs will be closed on the same day'], tag: '文の挿入', why: '使えない時間の案内の後なので、不便をおわびする文が自然。階段は「使ってください」と案内しているので、閉鎖するという文は矛盾する。', jp: 'ご不便をおかけすることをおわびします。' },
 { q: '[4] に入るもの', c: ['by', 'until', 'since', 'among'], tag: '前置詞', why: '「水曜の午後までに連絡する」という期限なのでby。', jp: '手配できるよう、水曜の午後までにご連絡ください。' }] },

{ part: 7, kind: '社内メール', text: `To: All staff
From: Rina Cole, Facilities
Subject: Parking area B

Parking area B will be closed from Monday, January 11, through Wednesday, January 13, while the surface is repaired. Staff who normally park there should use the lot on Grant Street, which is a five-minute walk from our main entrance. Show your employee badge at the gate to enter free of charge.

Area B will reopen on Thursday morning. Please note that the spaces near the loading dock are being converted to visitor parking, so they will no longer be available to staff. If you have a medical condition that makes walking difficult, contact me by Friday, and I will reserve a space for you in area A.`,
 qs: [
 { q: 'Why will parking area B be closed?', c: ['Its surface will be repaired.', 'A special event will be held there.', 'New gates will be installed.', 'It will be used for deliveries.'], tag: '詳細を問う問題', why: 'while the surface is repairedとある。', jp: '駐車場Bはなぜ閉鎖されるのか。→ 路面が補修されるため。' },
 { q: 'What should staff do to use the Grant Street lot for free?', c: ['Present identification', 'Register online', 'Arrive before 9:00 A.M.', 'Contact Ms. Cole'], tag: '言い換え', why: 'Show your employee badgeを、present identification「身分を示すものを見せる」と言い換えている。', jp: 'グラント通りの駐車場を無料で使うには何をすべきか。→ 身分証を見せる。' },
 { q: 'What will change in area B after January 13?', c: ['Some spaces will be for visitors only.', 'Staff will have to pay a fee.', 'The loading dock will be removed.', 'It will close earlier in the evening.'], tag: '詳細を問う問題', why: 'the spaces near the loading dock are being converted to visitor parkingとあり、職員は使えなくなる。', jp: '1月13日より後、Bはどう変わるか。→ 一部が来客専用になる。' }] },

{ part: 6, kind: '手紙', text: `Dear Mr. Fraser,

Thank you for your interest in the position of store manager at Dalton Books. We were pleased [1] your application, and we would like to invite you to an interview on Tuesday, May 18, at 2:00 P.M. The interview will take place at our main office, [2] is located at 40 Harbor Road. [3]. If this time is not convenient, please call Ms. Lin at 555-0142 to arrange [4] one.

Sincerely,
Paul Dalton`,
 qs: [
 { q: '[1] に入るもの', c: ['to receive', 'receiving', 'received', 'receives'], tag: '動詞の形', why: 'be pleased to doで「～してうれしい」。', jp: '応募書類を受け取り、うれしく思います。' },
 { q: '[2] に入るもの', c: ['which', 'where', 'that', 'what'], tag: '関係詞', why: '場所でも、後ろの動詞isの主語になるのでwhich。コンマの後なのでthatは使えない。', jp: '本社は、ハーバー通り40番地にあります。' },
 { q: '[3] に入る文', c: ['Please bring the names of two references with you', 'We have already filled the position', 'The book will be published in the fall', 'Your order should arrive within a week'], tag: '文の挿入', why: '面接の案内の途中なので、持ち物の指示が自然。採用が決まったという文は、面接に招く内容と矛盾する。', jp: '推薦者2名の名前をお持ちください。' },
 { q: '[4] に入るもの', c: ['another', 'other', 'each other', 'others'], tag: '代名詞・限定詞', why: '後ろが単数を表すoneなのでanother one「別の時間」。', jp: 'ご都合が悪ければ、別の時間を決めるためリンさんにお電話ください。' }] },

{ part: 7, kind: '広告', text: `GREENLEAF OFFICE CLEANING

Has your company grown too large for one part-time cleaner? Greenleaf has been serving businesses in the Milton area for more than fifteen years. Our trained teams come after your staff have gone home, so your workday is never interrupted.

- Daily, weekly, or monthly service
- Only plant-based cleaning products
- Window washing available for an additional fee

Sign a one-year contract before September 30 and receive your first month free. To get a price estimate, fill out the form on our Web site. A member of our team will visit your office to see the space and will send you an estimate within two business days.`,
 qs: [
 { q: 'What is indicated about Greenleaf?', c: ['It cleans offices after working hours.', 'It recently opened for business.', 'It sells its own cleaning products.', 'It serves both homes and businesses.'], tag: '正しい記述を選ぶ問題', why: 'come after your staff have gone homeを言い換えている。15年以上営業しているので「最近開業した」は誤り。', jp: 'グリーンリーフについて何が示されているか。→ 勤務時間の後に掃除をする。' },
 { q: 'What service costs extra?', c: ['Cleaning windows', 'Visiting an office for an estimate', 'Using plant-based products', 'Cleaning every day'], tag: '詳細を問う問題', why: 'Window washing available for an additional feeとある。', jp: '追加料金がかかるのはどのサービスか。→ 窓の掃除。' },
 { q: 'How can a customer receive a free month of service?', c: ['By signing a yearly contract by a certain date', 'By completing an online survey', 'By recommending Greenleaf to another company', 'By paying for six months in advance'], tag: '言い換え', why: 'Sign a one-year contract before September 30を言い換えている。', jp: '1か月無料にするにはどうすればよいか。→ 期日までに1年契約を結ぶ。' }] },

{ part: 6, kind: '記事', text: `MILTON (June 3)—The Milton Farmers' Market will move to a larger site this summer. Beginning on July 1, the market will be held in Riverside Park [1] of in the town square. Organizers say the change is necessary because the number of vendors has [2] doubled over the past three years. "[3]," said market director Olivia Barnes. "The park gives us room to grow." Shoppers will also find it [4] to park, as the new site has more than 200 parking spaces.`,
 qs: [
 { q: '[1] に入るもの', c: ['instead', 'because', 'ahead', 'regardless'], tag: '接続詞と前置詞', why: 'instead ofで「～ではなく、～の代わりに」。町の広場から公園に移るという内容に合う。', jp: '市場は町の広場ではなく、リバーサイド公園で開かれる。' },
 { q: '[2] に入るもの', c: ['nearly', 'near', 'nearby', 'nearest'], tag: '語彙（副詞）', why: '動詞doubledを修飾する副詞で「ほぼ」。', jp: '出店者の数が、この3年でほぼ2倍になった。' },
 { q: '[3] に入る文', c: ['We simply ran out of space in the square', 'We are sorry that the market has closed', 'The town square has plenty of empty stalls', 'Fewer farmers are interested in joining us'], tag: '文の挿入', why: '出店者が増えたことが移転の理由で、次の文も「公園なら成長する余地がある」なので、広場が手狭になったという文が合う。', jp: '広場ではとにかく場所が足りなくなりました。' },
 { q: '[4] に入るもの', c: ['easier', 'easily', 'ease', 'easiness'], tag: '品詞', why: 'find it＋形容詞＋to doで「～するのが…だと分かる」。', jp: '新しい場所には200台を超える駐車場があるので、買い物客は車を止めやすくなる。' }] },

{ part: 7, kind: 'メッセージのやりとり', text: `Dana Wells (10:12 A.M.)
Hi, Marco. I'm at the Brighton Hotel setting up for tomorrow's seminar. The box of name tags isn't here.

Marco Ruiz (10:14 A.M.)
Really? I put it in the van last night with the projector.

Dana Wells (10:15 A.M.)
The projector is here, but I've checked everything twice.

Marco Ruiz (10:17 A.M.)
Hold on. I see it. It's on the shelf by the back door. I must have left it there when I went to get the van keys.

Dana Wells (10:18 A.M.)
That explains it. Could someone bring it over? The hotel is letting us use the room until noon today.

Marco Ruiz (10:20 A.M.)
I have a client call at 10:30, but Yuki is free. She can be there by 11:00.

Dana Wells (10:21 A.M.)
Perfect. Please ask her to bring some extra pens, too.`,
 qs: [
 { q: 'Why did Ms. Wells contact Mr. Ruiz?', c: ['An item is missing.', 'A projector is broken.', 'A room is unavailable.', 'A seminar was canceled.'], tag: '目的を問う問題', why: 'The box of name tags isn\'t here.と、名札の箱がないことを伝えている。', jp: 'ウェルズさんはなぜルイスさんに連絡したのか。→ ある物が見当たらないから。' },
 { q: 'At 10:18 A.M., what does Ms. Wells most likely mean when she writes, "That explains it"?', c: ['She understands why the box is not at the hotel.', 'She knows how to set up the equipment.', 'She has received the instructions she needed.', 'She agrees that the van is too small.'], tag: '意図を問う問題', why: '直前でルイスさんが「棚に置いたままにしたに違いない」と理由を説明している。', jp: '「That explains it」は何を意味するか。→ 箱がホテルにない理由が分かった。' },
 { q: 'What will Yuki most likely do next?', c: ['Go to the Brighton Hotel', 'Call a client', 'Look for the van keys', 'Order new name tags'], tag: '推測する問題', why: 'She can be there by 11:00.とあり、箱をホテルへ届けることになる。', jp: 'ユキさんは次に何をすると考えられるか。→ ブライトンホテルへ行く。' }] },

{ part: 6, kind: 'メール', text: `To: Hannah Price
From: Orders, Clearview Furniture
Subject: Order 30718

Dear Ms. Price,

Thank you for your recent order. Unfortunately, the oak desk you selected is [1] out of stock. We expect a new shipment from the manufacturer in about three weeks. [2]. If you would rather not wait, you may choose a similar desk from our online catalog or [3] the order for a full refund. Please let us know [4] option you prefer by replying to this message.`,
 qs: [
 { q: '[1] に入るもの', c: ['currently', 'current', 'currency', 'more current'], tag: '品詞', why: 'out of stockを修飾する副詞が入る。', jp: 'お選びいただいたオーク材の机は、現在在庫がありません。' },
 { q: '[2] に入る文', c: ['We can send your desk as soon as it arrives', 'The desk was delivered to your home yesterday', 'Our stores are closed on national holidays', 'Thank you for returning the item'], tag: '文の挿入', why: '次の入荷時期を伝えた直後で、後ろは「待ちたくなければ」と続くので、入荷したら送るという文が合う。', jp: '入荷し次第、机をお送りできます。' },
 { q: '[3] に入るもの', c: ['cancel', 'canceling', 'cancels', 'canceled'], tag: '動詞の形', why: 'you may choose … or cancel …と、mayの後の動詞を2つ並べているので原形。', jp: '似た机を選ぶか、ご注文を取り消して全額の返金を受けることもできます。' },
 { q: '[4] に入るもの', c: ['which', 'whose', 'whom', 'that'], tag: '関係詞・疑問詞', why: 'which optionで「どちらの選択肢を」。', jp: 'どちらをご希望か、このメッセージに返信してお知らせください。' }] },

{ part: 7, kind: '記事', text: `Harborview Ferry to Add Evening Service

PORT ELLIS (April 9)—Beginning on May 1, the Harborview Ferry will offer two additional trips between Port Ellis and Gull Island each evening. The last boat will now leave the island at 10:30 P.M. rather than 8:00 P.M.

The change comes after a survey of island businesses last fall. Restaurant owners in particular said that the early departure was hurting them. "Customers were rushing through dinner or not coming at all," said Theo Marsh, who runs the Anchor Grill.

Ferry director Lena Ortiz said the evening boats will operate on a trial basis through September. "If enough people use them, we will keep them year-round," she said. Ticket prices will stay the same, and monthly passes will be accepted on all evening trips.`,
 qs: [
 { q: 'What is the article mainly about?', c: ['A change to a ferry schedule', 'The opening of a restaurant', 'A rise in ticket prices', 'The results of a customer contest'], tag: '主題を問う問題', why: '見出しと第1段落で、夜の便が増えることを伝えている。', jp: '記事は主に何についてか。→ フェリーの運航予定の変更。' },
 { q: 'Who is Mr. Marsh?', c: ['A business owner', 'A ferry captain', 'A city official', 'A journalist'], tag: '言い換え', why: 'who runs the Anchor Grillのrunは「経営する」。飲食店の経営者をbusiness ownerと言い換えている。', jp: 'マーシュさんは誰か。→ 経営者。' },
 { q: 'According to Ms. Ortiz, what will determine whether the evening boats continue?', c: ['The number of passengers', 'The cost of fuel', 'The weather in winter', 'The opinion of island residents'], tag: '言い換え', why: 'If enough people use themを、乗客の数と言い換えている。', jp: '夜の便が続くかどうかは何で決まるか。→ 乗客の数。' },
 { q: 'What is indicated about monthly passes?', c: ['They can be used on evening boats.', 'They will become more expensive.', 'They are sold only on the island.', 'They will be available until September.'], tag: '詳細を問う問題', why: 'monthly passes will be accepted on all evening tripsとある。', jp: '定期券について何が示されているか。→ 夜の便でも使える。' }] },

{ part: 6, kind: '説明書', text: `Caring for Your Norwell Kettle

Before using your kettle for the first time, fill it with water, boil it, and pour the water out. Repeat this step [1]. To keep the kettle in good condition, we recommend [2] the inside once a month with a mixture of water and vinegar. Never place the kettle under running water. [3]. If the power cord becomes [4], stop using the kettle immediately and contact our service center.`,
 qs: [
 { q: '[1] に入るもの', c: ['twice', 'second', 'double', 'both'], tag: '語彙（副詞）', why: '動詞repeatを修飾し「2回」を表す副詞はtwice。', jp: 'この手順を2回くり返してください。' },
 { q: '[2] に入るもの', c: ['cleaning', 'to clean', 'cleaned', 'cleaner'], tag: '動詞の形', why: 'recommendは動名詞を目的語に取る。', jp: '月に1度、内側を水と酢を混ぜたもので洗うことをお勧めします。' },
 { q: '[3] に入る文', c: ['Doing so could damage the electrical parts', 'This will make the water taste better', 'The kettle is available in three colors', 'Then wait for the water to boil'], tag: '文の挿入', why: '「流水の下に置いてはいけない」という注意の直後なので、その理由が続く。Doing soは水をかけることを指す。', jp: 'そうすると電気部品が傷むおそれがあります。' },
 { q: '[4] に入るもの', c: ['damaged', 'damage', 'damaging', 'damages'], tag: '品詞', why: 'becomeの後で、コードの状態を表す形容詞（過去分詞）が入る。', jp: '電源コードが傷んだ場合は、すぐに使用をやめてください。' }] },

{ part: 7, kind: 'ウェブページ', text: `Larkin Community Center — Room Rentals

Our rooms are available to residents and local groups seven days a week.

Maple Room: 20 people, $15 per hour. Whiteboard and screen.
Cedar Room: 45 people, $30 per hour. Small kitchen.
Main Hall: 150 people, $80 per hour. Stage and sound system.

Reservations must be made at least one week in advance. A deposit of half the rental fee is due when you book, and the rest must be paid on the day of your event. Cancellations made more than 72 hours before the event will receive a full refund of the deposit.

Nonprofit organizations receive a 20 percent discount on all rooms from Monday through Thursday. Proof of nonprofit status is required.

Please leave the room as you found it. A cleaning fee of $50 will be charged if extra cleaning is needed.`,
 qs: [
 { q: 'What does the Cedar Room include?', c: ['A cooking area', 'A stage', 'A whiteboard', 'A sound system'], tag: '言い換え', why: 'Small kitchenをa cooking areaと言い換えている。', jp: 'シーダールームには何があるか。→ 調理する場所。' },
 { q: 'When must the first payment be made?', c: ['At the time of booking', 'One week after booking', '72 hours before the event', 'On the day of the event'], tag: '詳細を問う問題', why: 'A deposit … is due when you bookとあり、前金は予約時に払う。当日に払うのは残りの半額。', jp: '最初の支払いはいつか。→ 予約時。' },
 { q: 'How can a nonprofit group get a discount?', c: ['By renting a room on a weekday other than Friday', 'By booking more than one room', 'By paying the full fee in advance', 'By cleaning the room itself'], tag: '言い換え', why: 'from Monday through Thursdayを「金曜以外の平日」と言い換えている。', jp: '非営利団体はどうすれば割引を受けられるか。→ 金曜以外の平日に借りる。' }] },

{ part: 6, kind: '社内メモ', text: `To: Sales staff
From: Priya Nair
Subject: New expense system

Starting on October 1, all travel expenses must be reported through our new online system. Paper forms will no longer be [1]. The system is simple to use: take a photo of each receipt, [2] it, and enter the amount. [3]. Training videos are available on the company intranet for anyone who would like to learn more. We are confident that this change will allow us to pay you back much more [4] than before.`,
 qs: [
 { q: '[1] に入るもの', c: ['accepted', 'accepting', 'accept', 'acceptable to'], tag: '動詞の形', why: '紙の用紙は「受け付けられる」側なので受け身。', jp: '紙の用紙は、今後受け付けません。' },
 { q: '[2] に入るもの', c: ['upload', 'uploading', 'uploaded', 'to upload'], tag: '動詞の形', why: 'take、upload、enterと、命令文の動詞を3つ並べている。', jp: '各レシートの写真を撮り、アップロードし、金額を入力してください。' },
 { q: '[3] に入る文', c: ['The whole process takes only a few minutes', 'Please mail the original forms to our office', 'The system will be removed next month', 'Employees may not travel until further notice'], tag: '文の挿入', why: '「使い方は簡単」という説明の続きなので、数分で済むという文が合う。用紙を郵送する文は、紙をやめるという内容と矛盾する。', jp: '手続き全体は、ほんの数分で終わります。' },
 { q: '[4] に入るもの', c: ['quickly', 'quick', 'quickest', 'quickness'], tag: '品詞', why: '動詞pay backを修飾する副詞が入る。more quickly than beforeで比較級。', jp: 'この変更により、前よりずっと早く払い戻せるようになると確信しています。' }] },

{ part: 7, kind: '案内とメール', text: `[Notice]
Westbrook Library Book Sale
Saturday, November 14, 9:00 A.M.–4:00 P.M.
Hardcover books $3, paperbacks $1. Everything is half price after 2:00 P.M.
Volunteers are needed to set up on Friday evening and to help during the sale. Volunteers may shop one hour before the sale opens to the public. To sign up, e-mail Joan Keller at jkeller@westbrooklibrary.example.

[E-mail]
To: Joan Keller
From: Samuel Addo
Date: November 9
Subject: Book sale

Dear Ms. Keller,
I would be glad to help on the day of the sale. I work until 8:00 P.M. on Fridays, so I won't be able to come the evening before. I can stay all day on Saturday, though, and I have a small truck if you need help taking unsold books away afterward.
I'm especially looking forward to the early shopping. Last year I found several wonderful old cookbooks.
Samuel Addo`,
 qs: [
 { q: 'How much does a paperback cost at 3:00 P.M.?', c: ['$0.50', '$1.00', '$1.50', '$3.00'], tag: '計算が必要な問題', why: 'ペーパーバックは1ドルで、午後2時以降は半額になる。', jp: '午後3時にペーパーバックはいくらか。→ 50セント。' },
 { q: 'What is Mr. Addo unable to do?', c: ['Help with the setup', 'Work on Saturday', 'Transport books', 'Arrive before the sale opens'], tag: '2つの文書を合わせる問題', why: '金曜の夜は仕事で行けないと書いている。お知らせによると、金曜の夜は準備の時間。', jp: 'アドさんは何ができないか。→ 準備の手伝い。' },
 { q: 'At what time will Mr. Addo most likely begin shopping on Saturday?', c: ['8:00 A.M.', '9:00 A.M.', '2:00 P.M.', '4:00 P.M.'], tag: '2つの文書を合わせる問題', why: '手伝う人は開始の1時間前から買え、開始は午前9時。アドさんは早く買えるのを楽しみにしている。', jp: 'アドさんは土曜日の何時に買い物を始めると考えられるか。→ 午前8時。' },
 { q: 'What is suggested about Mr. Addo?', c: ['He attended the sale last year.', 'He works at the library.', 'He owns a bookstore.', 'He has never met other volunteers.'], tag: '推測する問題', why: 'Last year I found several wonderful old cookbooks.から、去年も来たと分かる。', jp: 'アドさんについて何が分かるか。→ 去年もこの催しに来た。' }] },

{ part: 6, kind: 'お知らせ', text: `Notice to Residents of Alder Court

The swimming pool will open for the season on Saturday, June 5. Pool hours will be from 9:00 A.M. to 8:00 P.M. [1]. Residents must show their pool pass to enter, and each household may bring [2] four guests. Children under the age of twelve must be [3] by an adult at all times. Glass containers are not allowed in the pool area. Residents who [4] to follow these rules may lose their pool privileges.`,
 qs: [
 { q: '[1] に入るもの', c: ['daily', 'day', 'days', 'day by day'], tag: '語彙（副詞）', why: '時間の後に付いて「毎日」を表す副詞はdaily。day by dayは「日ごとに（少しずつ）」。', jp: 'プールの利用時間は、毎日午前9時から午後8時までです。' },
 { q: '[2] に入るもの', c: ['up to', 'as far', 'much', 'in all of'], tag: '語彙（決まった言い方）', why: 'up to＋数で「最大～まで」。', jp: '1世帯につき、お客様を4名まで連れてくることができます。' },
 { q: '[3] に入るもの', c: ['accompanied', 'accomplished', 'accounted', 'accustomed'], tag: '語彙', why: 'be accompanied byで「～に付き添われる」。ほかは形が似たひっかけ。', jp: '12歳未満のお子様には、必ず大人が付き添ってください。' },
 { q: '[4] に入るもの', c: ['fail', 'fails', 'failing', 'failure'], tag: '動詞の形', why: '先行詞Residentsが複数なので、whoの後の動詞はfail。', jp: 'この規則を守らない住民は、プールを利用できなくなることがあります。' }] },

{ part: 7, kind: '手紙', text: `Dear Ms. Whitfield,

Thank you for staying at the Linden Inn from August 2 to August 5. I was sorry to read in your comments that the air conditioner in your room was noisy and that you did not sleep well on your first night.

Our front desk staff should have moved you to another room when you called. We had several available that evening. I have spoken with the team to make sure this does not happen again, and the air conditioner has since been replaced.

I have returned the cost of your first night to your credit card. You should see the amount within five business days. I would also like to offer you a free upgrade to a suite on your next visit. Simply mention this letter when you make your reservation by phone.

We hope to welcome you back.

Sincerely,
Gareth Lowe
General Manager`,
 qs: [
 { q: 'Why did Mr. Lowe write the letter?', c: ['To respond to a complaint', 'To confirm a reservation', 'To request a payment', 'To advertise a new hotel'], tag: '目的を問う問題', why: '宿泊客が書いた不満に対して、おわびと対応を伝えている。', jp: 'ロウさんはなぜ手紙を書いたのか。→ 苦情に答えるため。' },
 { q: 'What does Mr. Lowe say about the front desk staff?', c: ['They could have offered a different room.', 'They gave Ms. Whitfield the wrong key.', 'They were not on duty that night.', 'They repaired the air conditioner.'], tag: '言い換え', why: 'should have moved you to another roomは「別の部屋に移すべきだったのに、しなかった」。空室もあったと書いている。', jp: '受付の従業員について何と言っているか。→ 別の部屋を案内できたはずだ。' },
 { q: 'What has Ms. Whitfield been given?', c: ['A refund for one night', 'A free meal', 'A new credit card', 'A discount on a suite'], tag: '言い換え', why: 'returned the cost of your first nightを言い換えている。スイートは割引ではなく、無料での格上げ。', jp: 'ウィットフィールドさんは何を受け取ったか。→ 1泊分の返金。' },
 { q: 'What should Ms. Whitfield do to receive the upgrade?', c: ['Refer to the letter when booking', 'Reserve a room online', 'Reply within five days', 'Stay for at least three nights'], tag: '言い換え', why: 'mention this letter when you make your reservationを言い換えている。', jp: '部屋の格上げを受けるには何をすべきか。→ 予約のときにこの手紙のことを伝える。' }] },
];
