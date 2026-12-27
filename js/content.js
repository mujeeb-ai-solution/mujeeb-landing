/* محتوى الأمثلة التفاعلية. كل نص مكتوب كزوج: [عربي، إنجليزي]
   Demo content. Every text is a pair: [Arabic, English] */
window.MUJEEB = {
  whatsapp: '962785394099',

  /* رسائل الاستفسار عن الخطط والقطاعات */
  inquiries: {
    starter: ["مرحبًا، أود الاستفسار عن خطة AI Starter من مُجيب.", "Hello, I would like to ask about the Mujeeb AI Starter plan."],
    growth: ["مرحبًا، أود الاستفسار عن خطة AI Growth من مُجيب.", "Hello, I would like to ask about the Mujeeb AI Growth plan."],
    business: ["مرحبًا، أود الاستفسار عن خطة AI Business من مُجيب.", "Hello, I would like to ask about the Mujeeb AI Business plan."],
    system: ["مرحبًا، أود الاستفسار عن نظام إدارة مُجيب بشكل مستقل دون الوكيل الذكي.", "Hello, I would like to ask about the Mujeeb management system without the AI agent."],
    clinic: ["مرحبًا، أود الاستفسار عن حلول مُجيب للعيادات والمراكز الطبية.", "Hello, I would like to ask about Mujeeb solutions for clinics and medical centres."],
    shop: ["مرحبًا، أود الاستفسار عن حلول مُجيب للمحلات والمتاجر.", "Hello, I would like to ask about Mujeeb solutions for shops and stores."],
    booking: ["مرحبًا، أود الاستفسار عن حلول مُجيب للأعمال التي تعتمد على الحجوزات.", "Hello, I would like to ask about Mujeeb solutions for booking-based businesses."]
  },

  /* سيناريوهات محادثة الوكيل */
  scenarios: {
    booking: {
      label: ['حجز موعد', 'Book an appointment'], business: ['عيادة أسنان', 'Dental clinic'],
      open: ['مرحبا، بدي أحجز موعد تنظيف أسنان', 'Hi, I’d like to book a teeth cleaning'],
      start: { say: ['أهلًا وسهلًا! في مجال بكرا 4:30 العصر أو 6:00 المسا. أي وقت بناسبك؟', 'Welcome! Tomorrow we have 4:30 or 6:00 PM. Which suits you?'], set: { service: ['تنظيف أسنان', 'Teeth cleaning'] },
        choices: [{ t: ['4:30 منيح', '4:30 is good'], to: 'name', set: { day: 1, time: '16:30' } }, { t: ['خليها 6:00', 'Make it 6:00'], to: 'name', set: { day: 1, time: '18:00' } }, { t: ['بدي يوم تاني', 'Another day, please'], to: 'other' }] },
      other: { say: ['ولا يهمك. بعد بكرا في 11:00 الصبح أو 5:00 العصر.', 'No problem. The day after we have 11:00 AM or 5:00 PM.'],
        choices: [{ t: ['11:00 الصبح', '11:00 AM'], to: 'name', set: { day: 2, time: '11:00' } }, { t: ['5:00 العصر', '5:00 PM'], to: 'name', set: { day: 2, time: '17:00' } }] },
      name: { say: ['تمام. باسم مين أسجّل الموعد؟', 'Great. What name should I book it under?'],
        choices: [{ t: ['سامر حداد', 'Samer Haddad'], to: 'done', set: { name: ['سامر حداد', 'Samer Haddad'] } }, { t: ['لابني كريم حداد', 'My son, Kareem Haddad'], to: 'done', set: { name: ['كريم حداد', 'Kareem Haddad'] } }] },
      done: { say: ['تم الحجز. بنستناك، وبوصلك تذكير قبل الموعد.', 'You’re booked. See you then, and we’ll send a reminder before your visit.'], result: 'appointments' }
    },
    order: {
      label: ['طلب من محل', 'Order from a shop'], business: ['محل ملابس', 'Clothing shop'],
      open: ['عندكم قميص الكتان الأبيض؟', 'Do you have the white linen shirt?'],
      start: { say: ['موجود بمقاس M و L و XL، وسعره 18 دينار. أي مقاس بدك؟', 'Yes, in M, L and XL, for 18 JOD. Which size would you like?'], set: { item: ['قميص كتان أبيض', 'White linen shirt'], name: ['ليث العبادي', 'Laith Al-Abbadi'] },
        choices: ['M', 'L', 'XL'].map(s => ({ t: [s, s], to: 'way', set: { size: s } })) },
      way: { say: ['توصيل ولا بتستلمه من المحل؟', 'Delivery, or will you pick it up?'],
        choices: [{ t: ['توصيل على الجبيهة', 'Deliver to Jubeiha'], to: 'done', set: { way: ['توصيل، الجبيهة', 'Delivery, Jubeiha'] } }, { t: ['باستلمه من المحل', 'I’ll pick it up'], to: 'done', set: { way: ['استلام من المحل', 'Shop pickup'] } }] },
      done: { say: ['سجّلت طلبك. الفريق بجهّزه وبنبعتلك أول ما يصير جاهز.', 'Your order is in. The team is preparing it and we’ll message you when it’s ready.'], result: 'orders' }
    },
    support: {
      label: ['وين صار طلبي؟', 'Where is my order?'], business: ['متجر إلكتروني', 'Online store'],
      open: ['طلبي رقم 1279 وين صار؟', 'Where is my order 1279?'],
      start: { say: ['طلبك طلع مع المندوب، وبوصلك اليوم بين 4 و 6 المسا.', 'It’s with the courier and arrives today between 4 and 6 PM.'], set: { name: ['زيد الخطيب', 'Zaid Al-Khatib'], order: '#1279', topic: ['حالة التوصيل', 'Delivery status'] },
        choices: [{ t: ['تمام، شكرًا', 'Great, thanks'], to: 'thanks' }, { t: ['بدي أغيّر العنوان', 'I need to change the address'], to: 'handoff', set: { topic: ['تغيير عنوان التوصيل', 'Change delivery address'] } }] },
      thanks: { say: ['أهلًا وسهلًا فيك بأي وقت.', 'You’re welcome, any time.'], result: 'inbox', solved: true },
      handoff: { say: ['لأنه الطلب مع المندوب، بحوّلك لأحمد من الفريق وبكمّل معك من هون.', 'Since the courier already has it, I’m passing you to Ahmad on our team. He’ll continue right here.'], result: 'inbox' }
    },
    human: {
      label: ['بدي أحكي مع موظف', 'Talk to a person'], business: ['محل إلكترونيات', 'Electronics shop'],
      open: ['وصلتني السماعة وفيها عيب، بدي أرجّعها', 'My headphones arrived faulty. I want to return them'],
      start: { say: ['آسفين على هالشي. طلبات الإرجاع بتابعها الفريق مباشرة. بتحب تضيف صورة قبل ما أحوّلك؟', 'Sorry about that. Our team handles returns directly. Would you like to add a photo before I pass you on?'], set: { name: ['خالد المومني', 'Khaled Al-Momani'], topic: ['إرجاع سماعة', 'Headphones return'] },
        choices: [{ t: ['بعتت صورة للعيب', 'Sent a photo of the fault'], to: 'handoff', set: { extra: ['صورة مرفقة', 'Photo attached'] } }, { t: ['لا، حوّلني فورًا', 'No, pass me on now'], to: 'handoff' }] },
      handoff: { say: ['حوّلت المحادثة لأحمد مع كل التفاصيل، وما في داعي تعيد شرح المشكلة.', 'I’ve passed this to Ahmad with every detail, so you won’t need to explain it again.'], result: 'inbox' }
    }
  },
  fields: { service: ['الخدمة', 'Service'], item: ['المنتج', 'Item'], size: ['المقاس', 'Size'], day: ['اليوم', 'Day'], time: ['الوقت', 'Time'], name: ['الاسم', 'Name'], way: ['الاستلام', 'Fulfilment'], order: ['رقم الطلب', 'Order number'], topic: ['الموضوع', 'Topic'], extra: ['مرفقات', 'Attachments'] },

  /* بيانات لوحة الإدارة التجريبية */
  views: { overview: ['نظرة عامة', 'Overview'], accounts: ['الحسابات', 'Accounts'], inbox: ['صندوق الوارد', 'Inbox'], contacts: ['جهات الاتصال', 'Contacts'], customers: ['عملاء', 'Customers'], calendar: ['التقويم', 'Calendar'], orders: ['الطلبات', 'Orders'], appointments: ['المواعيد', 'Appointments'], reports: ['التقارير', 'Reports'], activity: ['النشاط', 'Activity'], settings: ['الإعدادات', 'Settings'] },
  appointments: [
    { name: ['عمر ناصر', 'Omar Nasser'], service: ['مراجعة', 'Follow-up'], day: 0, time: '12:00', ok: true },
    { name: ['يزن الزعبي', 'Yazan Al-Zoubi'], service: ['زيارة أولى', 'First visit'], day: 0, time: '16:30', ok: false },
    { name: ['محمود السالم', 'Mahmoud Al-Salem'], service: ['حشوة', 'Filling'], day: 1, time: '10:30', ok: true },
    { name: ['طارق عودة', 'Tareq Odeh'], service: ['زيارة أولى', 'First visit'], day: 2, time: '13:00', ok: false },
    { name: ['باسل حجازي', 'Basel Hijazi'], service: ['تقويم', 'Braces check'], day: 3, time: '17:00', ok: true }
  ],
  orders: [
    { id: 1283, name: ['رامي شاهين', 'Rami Shaheen'], item: ['حذاء رياضي، 43', 'Trainers, 43'], way: ['توصيل، خلدا', 'Delivery, Khalda'], step: 0 },
    { id: 1282, name: ['أنس القضاة', 'Anas Al-Qudah'], item: ['علبة هدايا', 'Gift box'], way: ['استلام من المحل', 'Shop pickup'], step: 1 },
    { id: 1279, name: ['زيد الخطيب', 'Zaid Al-Khatib'], item: ['جاكيت، L', 'Jacket, L'], way: ['توصيل، إربد', 'Delivery, Irbid'], step: 2 },
    { id: 1274, name: ['فادي مراد', 'Fadi Murad'], item: ['ساعة يد', 'Wristwatch'], way: ['توصيل، الزرقاء', 'Delivery, Zarqa'], step: 3 }
  ],
  steps: [['جديد', 'New'], ['قيد التجهيز', 'Preparing'], ['مع المندوب', 'With courier'], ['تم التسليم', 'Delivered']],
  chats: [
    { name: ['رامي شاهين', 'Rami Shaheen'], channel: 'whatsapp', state: 'open', log: [['in', ['في مقاس 43 من الحذاء الأسود؟', 'Do you have the black pair in 43?']], ['bot', ['موجود، وسجّلتلك إياه. بوصلك بكرا على خلدا.', 'Yes, and I’ve reserved it. It’ll reach you in Khalda tomorrow.']], ['in', ['ممكن تلفّه هدية؟', 'Can you gift-wrap it?']]] },
    { name: ['طارق عودة', 'Tareq Odeh'], channel: 'instagram', state: 'open', log: [['in', ['بدي موعد زيارة أولى', 'I’d like a first visit']], ['bot', ['بعد بكرا الساعة 1:00 الظهر، بناسبك؟', 'The day after tomorrow at 1:00 PM, does that work?']], ['in', ['مناسب، بس أكّدولي', 'Works, just confirm it for me']]] },
    { name: ['فادي مراد', 'Fadi Murad'], channel: 'messenger', state: 'solved', log: [['in', ['وصلت الساعة، شكرًا', 'The watch arrived, thank you']], ['bot', ['مبروك عليك! إذا احتجت أي شي إحنا هون.', 'Enjoy it! We’re here if you need anything.']]] }
  ],
  channels: [
    { id: 'whatsapp', name: ['واتساب', 'WhatsApp'], on: true }, { id: 'instagram', name: ['إنستغرام', 'Instagram'], on: true },
    { id: 'messenger', name: ['ماسنجر', 'Messenger'], on: true }, { id: 'globe', name: ['موقعك الإلكتروني', 'Your website'], on: false }
  ],
  report: { days: [['السبت', 'Sat'], ['الأحد', 'Sun'], ['الاثنين', 'Mon'], ['الثلاثاء', 'Tue'], ['الأربعاء', 'Wed'], ['الخميس', 'Thu']], appointments: [9, 14, 11, 12, 15, 21], orders: [18, 22, 17, 20, 26, 34], inbox: [41, 56, 48, 52, 60, 73] },
  activity: [
    { t: ['أكّد أحمد موعد عمر ناصر', 'Ahmad confirmed Omar Nasser’s appointment'], at: '11:40' },
    { t: ['سجّل الوكيل طلب رامي شاهين #1283', 'The agent recorded Rami Shaheen’s order #1283'], at: '11:12' },
    { t: ['خرج الطلب #1279 مع المندوب', 'Order #1279 left with the courier'], at: '10:55' }
  ],
  settings: [
    { id: 'night', on: true, name: ['الرد خارج أوقات الدوام', 'Reply outside working hours'], note: ['يرد الوكيل حتى بعد إغلاق المحل', 'The agent answers after you close'] },
    { id: 'hand', on: true, name: ['تحويل طلبات الإرجاع للفريق', 'Send returns to the team'], note: ['لا يعالجها الوكيل وحده', 'The agent never settles these alone'] },
    { id: 'remind', on: true, name: ['تذكير قبل الموعد', 'Appointment reminders'], note: ['رسالة للعميل قبل موعده', 'A message before the visit'] },
    { id: 'en', on: true, name: ['الرد بلغة العميل', 'Reply in the customer’s language'], note: ['العربية أو الإنجليزية حسب رسالته', 'Arabic or English, matching the message'] }
  ]
};
