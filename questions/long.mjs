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

// ---- ここから難しめ（lv: 2）。新しい問題はこちらを先に出す ----
{ part: 6, lv: 2, kind: '社内メール', text: `To: Department heads
From: Martin Oduya, Finance
Subject: Third-quarter spending

As you are aware, revenue for the second quarter fell slightly short of our projections. [1], we are asking each department to review its planned spending for the remainder of the year. Purchases exceeding $2,000 must now be approved by my office, [2] they were included in the original budget or not. [3]. We expect these measures to be temporary, and we will reassess them [4] the third-quarter results have been finalized.`,
 qs: [
 { q: '[1] に入るもの', c: ['Accordingly', 'Nevertheless', 'Meanwhile', 'Likewise'], tag: 'つなぎ言葉', why: '「収入が予想を下回った」→「支出の見直しを求める」という原因と結果なので、Accordingly「それに応じて」。', jp: 'そのため、各部門に今年の残りの支出計画の見直しをお願いします。' },
 { q: '[2] に入るもの', c: ['whether', 'although', 'unless', 'because'], tag: '接続詞と前置詞', why: '文末のor notと組になるのはwhether。「当初の予算に入っていたかどうかに関係なく」。', jp: '当初の予算に入っていたかどうかに関係なく、2,000ドルを超える購入には承認が必要です。' },
 { q: '[3] に入る文', c: ['Routine supplies and travel already booked are not affected', 'Revenue has grown in every quarter this year', 'The finance office will be closed until further notice', 'Please submit your receipts for last year'], tag: '文の挿入', why: '新しい規則の説明の続きなので、対象外のものを補足する文が合う。収入が毎期伸びたという文は、最初の文と矛盾する。', jp: '日常の備品と、すでに予約した出張は対象外です。' },
 { q: '[4] に入るもの', c: ['once', 'during', 'prior to', 'whereas'], tag: '接続詞と前置詞', why: '後ろに文が続き「～したら」の意味になる接続詞once。duringとprior toは前置詞。', jp: '第3四半期の結果が確定したら、見直す予定です。' }] },

{ part: 7, lv: 2, kind: '記事', text: `Bellmont Mill to Begin New Chapter

BELLMONT (October 12)—After standing empty for nearly two decades, the former Bellmont Textile Mill will reopen next spring as a mixed-use complex with apartments, offices, and a food market. Developer Crane & Holt received final approval from the town council on Tuesday.

The vote was far from certain. An earlier plan, submitted three years ago, called for demolishing the mill's brick clock tower, and it drew fierce opposition from residents. "We listened," said project manager Ines Duarte. "The tower is now the centerpiece of the design." The revised plan also sets aside a fifth of the apartments for tenants with modest incomes.

Not everyone is satisfied. Councillor Peter Lang, who cast the only vote against the project, said he worries about traffic on Canal Street, which is already congested at rush hour. In response, Crane & Holt has agreed to pay for a new traffic signal and to run a shuttle to the train station.

Commercial space is already in demand. According to Ms. Duarte, leases have been signed for more than half of the offices.`,
 qs: [
 { q: 'What is suggested about the earlier plan?', c: ['It was unpopular with the local community.', 'It was approved by the town council.', 'It included a larger food market.', 'It was proposed by a different company.'], tag: '言い換え', why: 'drew fierce opposition from residents「住民から激しい反対を受けた」を言い換えている。', jp: '前の計画について何が分かるか。→ 地元で評判が悪かった。' },
 { q: 'The word "modest" in paragraph 2 is closest in meaning to', c: ['limited', 'humble', 'polite', 'shy'], tag: '同じ意味の語を選ぶ問題', why: 'modest incomesは「あまり高くない収入」。ほかの3つは、人柄を表すときのmodestの意味。', jp: 'modestに最も近い意味は。→ 限られた、多くない。' },
 { q: 'What concern does Mr. Lang express?', c: ['Crowded roads', 'High rents', 'The loss of a historic building', 'A lack of office tenants'], tag: '言い換え', why: 'worries about traffic on Canal Street, which is already congestedを言い換えている。', jp: 'ラングさんは何を心配しているか。→ 道路の混雑。' },
 { q: 'What has Crane & Holt agreed to do?', c: ['Provide transportation to a station', 'Widen Canal Street', 'Reduce the number of apartments', 'Delay the opening until summer'], tag: '言い換え', why: 'run a shuttle to the train stationを言い換えている。信号の費用は出すが、道を広げるとは書かれていない。', jp: 'クレイン＆ホルトは何をすることに同意したか。→ 駅までの交通手段を用意する。' }] },

{ part: 6, lv: 2, kind: '手紙', text: `Dear Mr. Villanueva,

We are writing in regard to the conference room furniture you ordered on February 8. During a routine inspection, our quality control team discovered that some of the chairs in this series [1] with defective wheels. Although no injuries have been reported, we take such matters seriously. [2], we are replacing all affected chairs free of charge.

[3]. You do not need to return the original chairs; our driver will collect them [4] delivery of the replacements.`,
 qs: [
 { q: '[1] に入るもの', c: ['had been fitted', 'had fitted', 'were fitting', 'will be fitted'], tag: '動詞の形', why: '椅子は車輪を「取り付けられた」側で、発見した時より前のことなので、過去完了の受け身。', jp: '一部の椅子に、欠陥のある車輪が取り付けられていたことが分かりました。' },
 { q: '[2] に入るもの', c: ['Therefore', 'However', 'Otherwise', 'For instance'], tag: 'つなぎ言葉', why: '「重く受け止めている」→「無料で交換する」という理由と結果。', jp: 'そのため、対象の椅子をすべて無料で交換いたします。' },
 { q: '[3] に入る文', c: ['A representative will call you this week to arrange a convenient date', 'Your payment for the replacements is now overdue', 'We are unable to determine which chairs are defective', 'The chairs are no longer available in your area'], tag: '文の挿入', why: '後ろに配達の手順が続くので、日程の調整についての文が合う。無料の交換なので、支払いの催促は矛盾する。', jp: '今週、担当者がお電話し、ご都合のよい日を決めます。' },
 { q: '[4] に入るもの', c: ['upon', 'within', 'among', 'onto'], tag: '前置詞', why: 'upon delivery ofで「～の配達のときに」。', jp: '交換品の配達時に、運転手が元の椅子を引き取ります。' }] },

{ part: 7, lv: 2, kind: 'メール2通', text: `[E-mail 1]
To: Customer Relations, Alderway Rail
From: Simone Achterberg
Date: March 3
Subject: Booking reference KT4471

On February 27, I traveled from Easton to Port Maren on the 7:15 A.M. express. The train left on time but was held outside Graves Junction for almost two hours because of a signal failure. As a result, I missed a client presentation that had taken weeks to prepare.

I understand that delays happen. What troubled me was that no announcement was made for the first fifty minutes. I would like a refund of my fare of $64, and I hope you will look into how staff communicate with passengers.

[E-mail 2]
To: Simone Achterberg
From: Declan Moore, Customer Relations
Date: March 6
Subject: RE: Booking reference KT4471

Please accept our apologies for your experience on February 27. Under our Passenger Promise, customers delayed by 60 to 119 minutes are entitled to half of their fare, and those delayed by 120 minutes or more receive the full amount. Our records show that your train reached Port Maren 112 minutes late.

However, given the lack of information on board, I have decided to make an exception and refund your ticket in full. The payment will be made to the card you used within seven days.

I have also shared your comments with our training department. They are preparing new guidelines, which will require conductors to make an announcement within ten minutes of any unscheduled stop.`,
 qs: [
 { q: 'What is Ms. Achterberg\'s main complaint?', c: ['Passengers were not kept informed.', 'The train departed late.', 'Her ticket was too expensive.', 'A staff member was rude to her.'], tag: '要点を問う問題', why: 'What troubled me was that no announcement was madeとある。遅れ自体は「起こるもの」と理解を示している。', jp: 'アクターバーグさんの主な不満は。→ 乗客に情報が伝えられなかったこと。' },
 { q: 'According to the Passenger Promise, how much should Ms. Achterberg normally receive?', c: ['$32', '$64', '$112', 'Nothing'], tag: '2つの文書を合わせる問題', why: '遅れは112分で、60～119分なら運賃の半額。1通目の運賃64ドルの半分は32ドル。', jp: '規定では、ふつういくら受け取るはずか。→ 32ドル。' },
 { q: 'Why does Mr. Moore make an exception?', c: ['He believes the situation was handled poorly.', 'Ms. Achterberg is a frequent traveler.', 'The records of the delay were lost.', 'The client presentation was canceled.'], tag: '言い換え', why: 'given the lack of information on board「車内での情報が足りなかったことを考えて」を言い換えている。', jp: 'ムーアさんはなぜ例外を認めたのか。→ 対応が良くなかったと考えたから。' },
 { q: 'What will conductors be required to do?', c: ['Explain unexpected stops promptly', 'Complete a report after each trip', 'Offer refunds to delayed passengers', 'Contact the signal operator'], tag: '言い換え', why: 'make an announcement within ten minutes of any unscheduled stopを言い換えている。', jp: '車掌は何をしなければならなくなるか。→ 予定外の停車をすぐに説明する。' }] },

{ part: 6, lv: 2, kind: '記事', text: `Kestrel Outdoor, the maker of hiking and camping gear, announced on Monday that Amara Singh will become its chief executive on January 1. Ms. Singh, [1] joined the company as a product designer in 2009, currently oversees its European operations. She will succeed Roland Pike, who is stepping down after fourteen years. [2]. Analysts have responded [3] to the news, noting that sales in Europe have nearly tripled under her direction. Mr. Pike will stay on as an adviser until June to ensure a smooth [4].`,
 qs: [
 { q: '[1] に入るもの', c: ['who', 'she', 'whoever', 'having'], tag: '関係詞', why: 'コンマの間で人を補足説明する関係代名詞。joinedの主語になるのでwho。', jp: 'シンさんは2009年に製品デザイナーとして入社した。' },
 { q: '[2] に入る文', c: ['During that time, the company grew from 40 employees to more than 900', 'He will begin his new role on January 1', 'The company has not yet chosen a replacement', 'Hiking boots should be cleaned after every use'], tag: '文の挿入', why: 'that timeが直前のfourteen yearsを指す。後任はすでに決まっているので、「まだ選んでいない」は矛盾する。', jp: 'その間に、会社は従業員40人から900人以上に成長した。' },
 { q: '[3] に入るもの', c: ['favorably', 'favorable', 'favor', 'favored'], tag: '品詞', why: '動詞have respondedを修飾する副詞が入る。', jp: '専門家たちはこの知らせを好意的に受け止めている。' },
 { q: '[4] に入るもの', c: ['transition', 'translation', 'transaction', 'transmission'], tag: '語彙', why: '社長の交代の話なので「移行、引き継ぎ」のtransition。ほかは「翻訳」「取引」「送信」。', jp: '円滑に引き継ぐため、パイクさんは6月まで顧問として残る。' }] },

{ part: 7, lv: 2, kind: 'チャット', text: `Olga Reyes [2:04 P.M.]
Quick update on the Fenwick brochure. The client approved the text but wants the cover photo changed. They feel it looks dated.

Tom Adeyemi [2:06 P.M.]
That photo was their choice in the first place! When do they need it?

Olga Reyes [2:07 P.M.]
The files still have to be at the printer by noon tomorrow. I asked about moving the deadline, but the trade fair is on Saturday.

Priya Shah [2:09 P.M.]
I took some shots of their new showroom last month for the Web site project. There are at least two that would work for a cover.

Tom Adeyemi [2:10 P.M.]
You're a lifesaver. Can you put them in the shared folder?

Priya Shah [2:11 P.M.]
Uploading now. They're quite large, so give it ten minutes.

Olga Reyes [2:13 P.M.]
Great. Tom, once you've picked one, could you send me a mock-up by four? I'd like the client to sign off on it before they leave for the day.

Tom Adeyemi [2:14 P.M.]
Consider it done.`,
 qs: [
 { q: 'What problem is being discussed?', c: ['A client has requested a late change.', 'A printer has missed a deadline.', 'A trade fair has been rescheduled.', 'A text contains several errors.'], tag: '主題を問う問題', why: '文章は承認されたが、締め切り前日に表紙の写真を変えるよう求められている。', jp: '何の問題が話されているか。→ 顧客が直前に変更を求めた。' },
 { q: 'At 2:06 P.M., what does Mr. Adeyemi imply when he writes, "That photo was their choice in the first place"?', c: ['He is surprised by the client\'s opinion.', 'He would like to keep the original text.', 'He took the photo himself.', 'He has not seen the cover.'], tag: '意図を問う問題', why: '「もともと自分たちで選んだ写真なのに」と、古く見えるという顧客の意見に驚いている。', jp: 'この発言は何を示しているか。→ 顧客の意見に驚いている。' },
 { q: 'What is indicated about Ms. Shah?', c: ['She has worked on another project for the client.', 'She will attend the trade fair.', 'She designed the original cover.', 'She works for the printer.'], tag: '推測する問題', why: '先月、ウェブサイトの仕事で顧客の新しいショールームを撮ったと書いている。', jp: 'シャーさんについて何が分かるか。→ この顧客の別の仕事もした。' },
 { q: 'What does Ms. Reyes want to do this afternoon?', c: ['Get the client\'s approval', 'Deliver files to the printer', 'Photograph a showroom', 'Extend a deadline'], tag: '言い換え', why: 'sign off onは「～を承認する」。相手が帰る前に承認を得たいと言っている。', jp: 'レイエスさんは今日の午後、何をしたいか。→ 顧客の承認を得る。' }] },

{ part: 6, lv: 2, kind: 'お知らせ', text: `Attention Laurel Street Library Patrons

Beginning on September 6, the library will no longer charge fines for overdue items. Research shows that fines [1] many families from using the library, while doing little to bring materials back on time. [2]. Items not returned within 30 days of the due date will still be considered lost, and borrowers will be billed for their [3]. Existing fines will be cleared automatically, so there is no need for patrons to take any [4].`,
 qs: [
 { q: '[1] に入るもの', c: ['discourage', 'discouraging', 'are discouraged', 'to discourage'], tag: '動詞の形', why: 'that節の述語が必要で、目的語many familiesがあるので能動態。discourage A from doingで「Aに～する気をなくさせる」。', jp: '延滞料が原因で、多くの家族が図書館を利用しにくくなっています。' },
 { q: '[2] に入る文', c: ['This does not mean, however, that due dates are disappearing', 'As a result, fines will increase next month', 'The library is therefore closing its children\'s section', 'Most families prefer to buy their own books'], tag: '文の挿入', why: '後ろに「30日以内に返さなければ紛失扱い」と続くので、返却期限はなくならないという文が合う。', jp: 'ただし、返却期限がなくなるわけではありません。' },
 { q: '[3] に入るもの', c: ['replacement', 'replace', 'replaceable', 'replacing of'], tag: '品詞', why: '所有格theirの後なので名詞。「買い替えの費用」を請求される。', jp: '借りた方に、買い替えの費用を請求します。' },
 { q: '[4] に入るもの', c: ['action', 'place', 'part', 'notice of'], tag: '語彙（決まった言い方）', why: 'take actionで「行動を起こす」。自動で消えるので、何もしなくてよい。', jp: '今ある延滞料は自動で消えるので、お手続きは必要ありません。' }] },

{ part: 7, lv: 2, kind: '求人とメール', text: `[Advertisement]
EVENTS COORDINATOR — Marlowe Gardens

Marlowe Gardens, a 40-acre botanical garden, seeks an organized and energetic events coordinator. The coordinator plans weddings, corporate functions, and our annual Lantern Festival.

Requirements
- At least three years of experience in event planning
- Excellent written and spoken English
- Willingness to work most weekends from May through October
- A valid driver's license

Knowledge of a second language is an advantage. Send a cover letter and résumé to Judith Amsel, Director of Operations, by February 20. Interviews will be held in the first week of March.

[E-mail]
To: Judith Amsel
From: Rafael Monteiro
Date: February 11
Subject: Events coordinator position

Dear Ms. Amsel,

I am writing to apply for the position of events coordinator. For the past five years, I have worked at the Grand Pavilion Hotel, where I now manage around sixty events a year. I am comfortable with the weekend schedule, as it is much like my current one, and I speak Portuguese and Spanish in addition to English.

One matter I should mention is that I will be out of the country from March 1 to March 9 for a family wedding. I would be happy to speak by video call during that time or to meet in person at any point before I leave.

As it happens, I was a volunteer guide at your Lantern Festival two years ago, and I have wanted to work at the gardens ever since.

Rafael Monteiro`,
 qs: [
 { q: 'What is NOT listed as a requirement for the job?', c: ['The ability to speak two languages', 'Past experience in the field', 'Availability on weekends', 'Permission to drive'], tag: '当てはまらないものを選ぶ問題', why: '第2言語はan advantage「あれば有利」で、必須条件ではない。', jp: '応募の条件でないものは。→ 2つの言語を話す力。' },
 { q: 'What is suggested about Mr. Monteiro\'s current job?', c: ['It requires him to work on weekends.', 'It is in another country.', 'It will end in March.', 'It involves caring for plants.'], tag: '2つの文書を合わせる問題', why: '週末勤務について、今の勤務とmuch like my current one「よく似ている」と書いている。', jp: '今の仕事について何が分かるか。→ 週末も働く。' },
 { q: 'Why might the interview schedule be a problem for Mr. Monteiro?', c: ['He will be traveling that week.', 'He has to manage an event.', 'He cannot use video calls.', 'He is moving to a new home.'], tag: '2つの文書を合わせる問題', why: '面接は3月の第1週で、モンテイロさんは3月1日から9日まで国外にいる。', jp: '面接の日程がなぜ問題になりうるか。→ その週は旅行中だから。' },
 { q: 'What does Mr. Monteiro mention about Marlowe Gardens?', c: ['He has helped at one of its events.', 'He was married there.', 'He visits it every year.', 'He once worked there as a gardener.'], tag: '言い換え', why: 'was a volunteer guide at your Lantern Festivalを言い換えている。', jp: 'マーロウ・ガーデンズについて何と述べているか。→ 催しの一つを手伝ったことがある。' }] },

{ part: 6, lv: 2, kind: '契約の案内', text: `Thank you for choosing Northgate Storage. Your rental agreement is renewed on the first day of each month. [1] you wish to end the agreement, you must notify us in writing at least fourteen days in advance. Rent is due on the first of the month, and a late fee of $20 will be [2] to any account not paid by the fifth. [3]. For your own protection, we strongly recommend that your belongings [4] against theft and water damage.`,
 qs: [
 { q: '[1] に入るもの', c: ['Should', 'Whether', 'Unless', 'Had'], tag: '動詞の形', why: 'If you should wishのifを省いた倒置で「～したい場合は」。unlessだと「解約したい場合を除いて、書面で知らせる」と逆の意味になる。', jp: '解約をご希望の場合は、14日前までに書面でお知らせください。' },
 { q: '[2] に入るもの', c: ['applied', 'applying', 'applicable', 'application'], tag: '動詞の形', why: 'be applied toで「～に課される、適用される」。', jp: '5日までにお支払いのない場合、20ドルの延滞料がかかります。' },
 { q: '[3] に入る文', c: ['If payment is not received within thirty days, access to your unit will be suspended', 'We are pleased to offer a discount on moving boxes', 'The late fee was removed from all agreements last year', 'Your unit is located on the ground floor'], tag: '文の挿入', why: '支払いが遅れたときの説明が続いている。延滞料がなくなったという文は、直前の内容と矛盾する。', jp: '30日以内にお支払いがない場合、保管庫を利用できなくなります。' },
 { q: '[4] に入るもの', c: ['be insured', 'are insuring', 'insure', 'to be insured'], tag: '動詞の形', why: 'recommend that～の節では動詞は原形。荷物は「保険をかけられる」側なので、受け身のbe insured。', jp: '盗難と水ぬれに備えて、荷物に保険をかけることを強くお勧めします。' }] },

{ part: 7, lv: 2, kind: '3つの文書', text: `[Web page]
Tidewater Cooking School — Weekend Classes in April

Class A: Fresh Pasta, Saturday, April 4, 10:00 A.M. ($75)
Class B: Knife Skills, Sunday, April 12, 1:00 P.M. ($60)
Class C: Bread Baking, Saturday, April 18, 9:00 A.M. ($85)
Class D: Seafood Basics, Sunday, April 26, 2:00 P.M. ($95)

Groups of four or more receive 10 percent off. Aprons and ingredients are provided. Classes canceled by the school will be refunded or moved to another date.

[E-mail 1]
To: Tidewater Cooking School
From: Helena Brandt
Date: March 28
Subject: Booking for five

Hello,
Five of us from the accounting team would like to take a class together. We had hoped to do the pasta class, but one of my colleagues is away that weekend. The bread class would suit everyone. Is there still room? One person in our group does not eat dairy products. Please let me know whether that would be a problem.
Helena Brandt

[E-mail 2]
To: Helena Brandt
From: Luca Ferri
Date: March 29
Subject: RE: Booking for five

Dear Ms. Brandt,
We have exactly five places left, and I have reserved them for you until Wednesday. Dairy is no trouble. I'll simply use olive oil instead of butter for that person.

Please note one change: we are having a new oven put in that morning, so the class will begin three hours later than the time listed on our Web site. I hope this is still convenient.
Luca Ferri`,
 qs: [
 { q: 'On what date does Ms. Brandt want to take a class?', c: ['April 18', 'April 4', 'April 12', 'April 26'], tag: '2つの文書を合わせる問題', why: 'The bread class would suit everyone.とあり、ウェブページではパンの教室は4月18日。', jp: 'ブラントさんが受けたい日は。→ 4月18日。' },
 { q: 'What is true about Ms. Brandt\'s group?', c: ['It qualifies for a discount.', 'It has attended a class before.', 'It must bring its own aprons.', 'It has paid in advance.'], tag: '2つの文書を合わせる問題', why: '5人のグループで、4人以上は10パーセント引きになる。', jp: 'ブラントさんのグループについて正しいのは。→ 割引を受けられる。' },
 { q: 'What time will the class begin?', c: ['12:00 noon', '9:00 A.M.', '10:00 A.M.', '1:00 P.M.'], tag: '2つの文書を合わせる問題', why: 'ウェブページでは午前9時開始で、3時間遅くなるので正午。', jp: '教室は何時に始まるか。→ 正午。' },
 { q: 'Why will the starting time be changed?', c: ['Some equipment is being installed.', 'The instructor has another class.', 'Ingredients will arrive late.', 'A participant requested it.'], tag: '言い換え', why: 'having a new oven put inを、設備の設置と言い換えている。', jp: '開始時間はなぜ変わるのか。→ 設備を取り付けるから。' },
 { q: 'What does Mr. Ferri offer to do?', c: ['Adjust a recipe', 'Extend a payment deadline', 'Add an extra place', 'Give a private lesson'], tag: '言い換え', why: 'バターの代わりにオリーブ油を使うと言っている。', jp: 'フェリさんは何をすると言っているか。→ 作り方を調整する。' }] },

{ part: 6, lv: 2, kind: 'メール', text: `To: Beatriz Coelho
From: Henrik Dahl
Subject: Speaking invitation

Dear Dr. Coelho,

On behalf of the Northern Water Association, I would like to invite you to speak at our annual conference in Bergen on November 12. Your recent article on coastal flooding was widely [1] among our members, many of whom work in city planning. We would be honored if you [2] the opening address. [3]. The association will, of course, cover your travel and accommodation. As the program will be printed in early September, we would appreciate [4] from you by August 20.`,
 qs: [
 { q: '[1] に入るもの', c: ['discussed', 'discussing', 'discussion', 'discuss'], tag: '動詞の形', why: '記事は「話題にされた」側なので受け身。', jp: '先生の最近の記事は、会員の間で広く話題になりました。' },
 { q: '[2] に入るもの', c: ['would deliver', 'have delivered', 'delivering', 'to deliver'], tag: '動詞の形', why: 'We would be honored if you would～で「～していただければ光栄です」という丁寧な依頼の形。', jp: '開会の講演をしていただければ光栄です。' },
 { q: '[3] に入る文', c: ['The talk should last about forty minutes, followed by questions', 'Unfortunately, all speaking slots have been filled', 'Thank you again for speaking at last week\'s event', 'The article will be published in November'], tag: '文の挿入', why: '講演の依頼の直後なので、長さや形式の説明が合う。枠が埋まったという文は、依頼と矛盾する。', jp: '講演は40分ほどで、その後に質疑応答があります。' },
 { q: '[4] に入るもの', c: ['hearing', 'to hear', 'heard', 'hear'], tag: '動詞の形', why: 'appreciateは動名詞を目的語に取る。', jp: '8月20日までにお返事をいただけると助かります。' }] },

{ part: 7, lv: 2, kind: '報告書', text: `Employee Commuting Survey — Summary

In May, the human resources department surveyed all 640 employees at the Harlow office about how they travel to work. A total of 512 people responded, a considerably higher rate than in our previous survey.

Car use remains high but is falling. Fifty-four percent of respondents drive alone, down from 63 percent three years ago. Most of those who have stopped driving now take the train, which is largely a result of the new station that opened on Mill Road last year.

Cycling has not grown as we had hoped. Although 31 percent said they would consider cycling, only 6 percent do so regularly. Asked what was holding them back, most pointed not to distance or weather but to the absence of showers and secure bicycle storage at the office.

Recommendations
1. Convert the unused storeroom on the ground floor into a changing area with showers.
2. Install covered bicycle racks near the east entrance.
3. Offer a monthly rail pass at a reduced price, funded by renting out surplus parking spaces.

The first two measures could be completed by spring at an estimated cost of $48,000. The third would require no additional funding.`,
 qs: [
 { q: 'What is the purpose of the report?', c: ['To present findings and propose improvements', 'To announce a change in parking fees', 'To explain why an office will be moved', 'To compare the costs of two projects'], tag: '目的を問う問題', why: '前半で調査の結果を、後半のRecommendationsで改善案を示している。', jp: '報告書の目的は。→ 結果を示し、改善案を出すこと。' },
 { q: 'What is indicated about the previous survey?', c: ['A smaller percentage of employees answered it.', 'It was conducted by another company.', 'It did not ask about car use.', 'It took place last year.'], tag: '言い換え', why: '今回の回答率がa considerably higher rate than in our previous surveyとあるので、前回は低かった。', jp: '前回の調査について何が示されているか。→ 回答した従業員の割合が低かった。' },
 { q: 'According to the report, why do few employees cycle to work?', c: ['The office lacks certain facilities.', 'The roads are dangerous.', 'They live too far away.', 'The weather is often poor.'], tag: '言い換え', why: 'the absence of showers and secure bicycle storageを、設備が足りないと言い換えている。距離や天気ではないとも書かれている。', jp: '自転車通勤が少ないのはなぜか。→ 会社に必要な設備がないから。' },
 { q: 'How would cheaper rail passes be paid for?', c: ['By leasing parking spaces', 'By raising ticket prices', 'By closing a storeroom', 'By reducing the survey budget'], tag: '言い換え', why: 'funded by renting out surplus parking spacesを言い換えている。', jp: '割引の定期券の費用はどう賄うか。→ 駐車場を貸し出して。' }] },

{ part: 6, lv: 2, kind: '告知', text: `Glenmore Arts Center Seeks Volunteers

The Glenmore Arts Center is looking for volunteers to assist with its summer concert series, [1] runs from June 10 through August 26. Volunteers greet guests, check tickets, and help visitors find their seats. No experience is necessary, [2] a friendly manner is essential. [3]. In return, volunteers receive free admission to [4] concert they do not work at. To apply, visit our Web site by May 15.`,
 qs: [
 { q: '[1] に入るもの', c: ['which', 'that', 'where', 'it'], tag: '関係詞', why: 'コンマの後で、runsの主語になる関係代名詞。thatはコンマの後では使えない。', jp: '夏の連続コンサートは、6月10日から8月26日まで開かれます。' },
 { q: '[2] に入るもの', c: ['but', 'so', 'or', 'since'], tag: '接続詞と前置詞', why: '「経験は不要」と「親しみやすさは必須」を対比するのでbut。', jp: '経験は必要ありませんが、親しみやすい態度は欠かせません。' },
 { q: '[3] に入る文', c: ['All volunteers must attend a two-hour training session on June 3', 'The concerts have been canceled because of low ticket sales', 'Volunteers will be paid at the end of each month', 'The center has enough staff for the summer'], tag: '文の挿入', why: '条件の説明の続きなので、研修への参加という条件が合う。無料入場がお礼なので、給料が出るという文は合わない。', jp: 'ボランティアの方は全員、6月3日の2時間の研修に参加してください。' },
 { q: '[4] に入るもの', c: ['any', 'all', 'few', 'most'], tag: '代名詞・限定詞', why: '後ろのconcertが単数なのでany「どの～でも」。all、few、mostの後は複数形になる。', jp: 'お礼として、担当しないコンサートにはどれでも無料で入場できます。' }] },

{ part: 7, lv: 2, kind: '手紙と請求書', text: `[Letter]
June 2
Mr. Owen Castellano
Castellano Design Studio

Dear Mr. Castellano,

Thank you for signing the agreement for your studio renovation. Work will start on Monday, June 15, and should take about four weeks. As we discussed, you will be billed in three parts: 30 percent before work begins, 40 percent when the new walls are finished, and the balance when the job is complete.

Please remove all equipment from the rear workshop before our crew arrives. If you would like us to move anything for you, let me know at least three days in advance, since we would need to bring extra workers.

Sincerely,
Yvonne Tallis, Tallis Builders

[Invoice]
Tallis Builders — Invoice 2093
Date: June 29
Bill to: Castellano Design Studio

Second payment, studio renovation: $9,600
Moving of workshop equipment, June 15: $350
Total due: $9,950
Payment is due within 14 days. A 2 percent discount applies to the total if it is paid within 5 days.`,
 qs: [
 { q: 'What is the main purpose of the letter?', c: ['To confirm arrangements for a project', 'To apologize for a delay', 'To request changes to a contract', 'To advertise a new service'], tag: '目的を問う問題', why: '工事の開始日、支払いの分け方、準備してほしいことを確認している。', jp: '手紙の主な目的は。→ 工事の段取りを確認すること。' },
 { q: 'In the letter, the word "balance" in paragraph 1 is closest in meaning to', c: ['remainder', 'equality', 'stability', 'comparison'], tag: '同じ意味の語を選ぶ問題', why: '30％、40％に続くthe balanceは「残額」。', jp: 'balanceに最も近い意味は。→ 残り。' },
 { q: 'What had most likely happened by June 29?', c: ['New walls had been completed.', 'The entire renovation had been finished.', 'The first payment had been returned.', 'The crew had stopped working.'], tag: '2つの文書を合わせる問題', why: '請求書は2回目の支払い分で、手紙によると2回目は新しい壁ができたときに請求される。', jp: '6月29日までに何が起きたと考えられるか。→ 新しい壁が完成した。' },
 { q: 'What is suggested about Mr. Castellano?', c: ['He asked the builders to move some equipment.', 'He canceled part of the work.', 'He paid the full amount in advance.', 'He plans to open a second studio.'], tag: '2つの文書を合わせる問題', why: '請求書に工房の機器を移動した料金がある。手紙では、頼めば移動すると書いてある。', jp: 'カステラーノさんについて何が分かるか。→ 機器の移動を頼んだ。' },
 { q: 'By what date must the invoice be paid to receive a discount?', c: ['July 4', 'July 13', 'June 30', 'July 14'], tag: '計算が必要な問題', why: '請求日の6月29日から5日以内なので、7月4日まで。', jp: '割引を受けるには何日までに払う必要があるか。→ 7月4日。' }] },
];
