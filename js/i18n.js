/* العربية مكتوبة في index.html مباشرة، وهذا الملف يحمل الترجمة الإنجليزية فقط.
   Arabic lives in index.html; this file only holds the English strings.
   data-t = text, data-t-html = text with <br>, data-t-ph = placeholder. */
(() => {
  const EN = {
    skip: 'Skip to content',
    'nav.agent': 'AI agent', 'nav.system': 'Management system', 'nav.sectors': 'Who it’s for', 'nav.pricing': 'Pricing', 'nav.faq': 'FAQ', 'nav.cta': 'Contact us',
    'hero.h.clinic': 'A patient’s message<br>becomes a booking', 'hero.h.shop': 'A customer’s question<br>becomes an order', 'hero.h.booking': 'A late-night message<br>becomes a morning slot',
    'hero.p': 'Mujeeb’s AI agent answers your customers in Arabic and English, and the management system keeps appointments, orders and conversations on one board for your team.',
    'hero.cta1': 'Try the chat', 'hero.cta2': 'Explore plans',
    'sec.clinic': 'Clinics', 'sec.shop': 'Shops', 'sec.booking': 'Booking places',
    'sec.clinic1': 'Clinic', 'sec.shop1': 'Shop', 'sec.booking1': 'Salon or bookings',
    'sec.clinic2': 'Clinics and medical centres', 'sec.shop2': 'Shops and stores', 'sec.booking2': 'Salons and booking places',
    'ch.t': 'Mujeeb replies where your customers write', 'ch.wa': 'WhatsApp', 'ch.ig': 'Instagram', 'ch.ms': 'Messenger', 'ch.web': 'Your website',
    'ag.h': 'Message the agent as if you were the customer', 'ag.p': 'Pick a situation, then pick your reply. What Mujeeb understands appears beside the chat, and what you agree on moves straight into the management system.',
    'ag.online': 'Mujeeb is replying', 'ag.slip': 'What Mujeeb recorded', 'ag.note': 'Example chat with prepared replies.',
    'af1.t': 'Understands dialect', 'af1.p': 'It handles everyday Jordanian Arabic, and answers in English when the customer writes in English.',
    'af2.t': 'Replies after hours', 'af2.p': 'At night, on holidays and during busy campaigns, customer messages still get an answer.',
    'af3.t': 'Knows when to stop', 'af3.p': 'Medical questions, returns and complex cases go to your staff with a summary of the chat.',
    'sy.h': 'From the chat to your team’s board', 'sy.p': 'This is a small model of the management system. Open any section, confirm an appointment, move an order or answer a customer.',
    'sy.search': 'Search this section', 'sy.note': 'Names and numbers on the board are examples only.',
    'se.h': 'For days that run on appointments and orders',
    'se.clinic': 'A patient asks to move a visit at 11 PM. The agent offers the open times, and reception finds the schedule updated in the morning. Medical questions stay with the doctor.',
    'se.shop': '“Do you have a bigger size? Do you deliver to Irbid?” The agent answers on stock, price and delivery and records the order. You prepare it.',
    'se.booking': 'A salon, gym, football pitch or training centre. Customers book from WhatsApp, and reports show which days need an extra pair of hands.',
    'se.fit1': 'Ask about the right solution', 'se.fit2': 'Ask about the right solution', 'se.fit3': 'Ask about the right solution',
    'se.also': 'It also suits cafés and restaurants, real-estate offices, travel and car rental. Same modules, set up differently for each business.',
    'st.h': 'Up and running in 10 to 14 working days', 'st.p': 'You need no technical experience. We handle setup, integration and training, and timing varies with project size.',
    'st1.t': 'We collect your customers’ questions', 'st1.p': 'Prices, hours, services and exchange policy. The replies are built from these.',
    'st2.t': 'We connect your channels and test with you', 'st2.p': 'Replies are checked in Arabic and English before any customer sees them.',
    'st3.t': 'We agree when your team steps in', 'st3.p': 'You decide what the agent answers and what goes to a person.',
    'pr.system.h': 'Management system available separately', 'pr.system.p': 'You can subscribe to the management system without the AI agent. Contact us to choose the right modules for your business and receive a quote.', 'pr.system.cta': 'Contact us on WhatsApp',
    'pl.h': 'AI agent plans', 'pl.p': 'Choose the plan that suits your conversation volume. Contact us for details and to confirm your subscription.', 'pl.mo': 'per month', 'pl.cta': 'Ask about this plan', 'pl.m': 'Monthly', 'pl.y': 'Yearly, save 20%', 'pl.billed': 'billed annually',
    'pl1.d': 'A practical way to start', 'pl2.d': 'For growing businesses', 'pl3.d': 'For enterprises and larger teams',
    'pl1.a': 'One chat channel', 'pl1.b': 'Up to 300 conversations per month', 'pl2.a': 'Three chat channels', 'pl2.b': 'Up to 1,000 conversations per month', 'pl3.a': 'Unlimited channels', 'pl3.limit': 'Up to 3,000 conversations per month', 'pl3.b': 'Advanced automation',
    'pl.an': 'Analytics board', 'pl.voice': 'Voice message support', 'pl.novoice': 'No voice messages',
    'fq.h': 'Before you ask', 'fq.p': 'Still have a question? Our team is on WhatsApp.',
    q1: 'What is the difference between the AI agent and conversation management?', a1: 'The agent answers questions and collects the details of a request. Conversation management brings the messages together so your team can review replies and take over when needed.',
    q2: 'Can I choose just one module?', a2: 'Yes. You can subscribe to the management system without the AI agent and choose the modules that suit your business. Contact us for details and pricing.',
    q3: 'How do I find out the subscription cost?', a3: 'The AI agent plans and monthly prices are shown above, with a 20% discount when billed annually. Standalone management system pricing depends on the modules and needs of your business and is confirmed when you contact our team.',
    q4: 'Does it understand Jordanian dialect?', a4: 'Yes, and it follows the context rather than keywords alone. It answers in English when someone writes in English.',
    q5: 'What if the agent doesn’t know the answer?', a5: 'It passes the chat to your team with the full context, so the customer doesn’t have to explain again.',
    q6: 'Which channels can I connect?', a6: 'WhatsApp, Instagram, Messenger and your website. Tell us what you use and we’ll go through the connection requirements with you.',
    q7: 'Do I need technical experience?', a7: 'No. We help you choose modules, connect your channels and train your team.',
    'ct.h': 'Tell us about your business', 'ct.p': 'A free consultation with no obligation. We reply within 24 working hours and suggest a sensible place to start.',
    'ct.name': 'Name', 'ct.err': 'Add your name so we know who we’re talking to.', 'ct.type': 'Type of business', 'ct.other': 'Something else', 'ct.msg': 'What takes up your team’s time today?', 'ct.msgPh': 'For example: answering appointment questions', 'ct.send': 'Continue on WhatsApp', 'ct.or': 'Or email us at',
    'ft.fb': 'Facebook', 'ft.rights': '© 2026 Mujeeb. Amman, Jordan. All rights reserved.'
  };
  /* aria-label & alt */
  const LABELS = {
    'التنقل الرئيسي': 'Main navigation', 'الوضع الليلي': 'Dark mode', 'القائمة': 'Menu', 'اختر نوع عملك': 'Choose your business', 'القنوات': 'Channels', 'اختر موقفًا': 'Choose a situation', 'محادثة تجريبية': 'Example chat', 'إعادة المحادثة': 'Restart chat',
    'أقسام نظام الإدارة': 'Management system sections', 'ابحث في هذا القسم': 'Search this section', 'اختيارات جاهزة': 'Ready-made choices', 'ملخص التكلفة': 'Cost summary', 'خطط نظام الإدارة': 'Management system plans', 'دورة الدفع': 'Billing cycle', 'روابط التذييل': 'Footer links', 'تحدث معنا على واتساب': 'Chat with us on WhatsApp', 'مُجيب، حاضر دائمًا': 'Mujeeb', 'مُجيب': 'Mujeeb',
    'طبيب أسنان يبتسم في عيادته': 'A dentist smiling in his clinic', 'صاحب محل مكسرات وحلويات يحيّي زبائنه': 'A nut and sweets shop owner greeting customers', 'حلاق يقص شعر زبون': 'A barber cutting a customer’s hair', 'طبيب يتحدث مع مراجع داخل العيادة': 'A doctor talking with a patient', 'واجهة محل حلويات قديم في جبل اللويبدة بعمّان': 'An old sweets shop in Jabal Al-Lweibdeh, Amman', 'حلاق يعمل في صالونه': 'A barber at work in his salon', 'درج تعلوه المظلات في وسط عمّان': 'Umbrella-covered steps in downtown Amman', 'موظف يتابع المحادثات من حاسوبه': 'A team member following conversations on his laptop', 'موظف يبتسم وهو يرد من حاسوبه': 'A team member smiling as he replies from his laptop', 'عمّان عند الغروب ويعلوها العلم الأردني': 'Amman at sunset under the Jordanian flag'
  };
  const root = document.documentElement, KEY = 'mujeeb_lang', subs = [], arTitle = document.title;
  const each = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
  const swap = (el, slot, get, set, en) => { el[slot] ??= get(el); set(el, en ?? el[slot]); };

  function apply(lang) {
    const en = lang === 'en';
    root.lang = lang; root.dir = en ? 'ltr' : 'rtl';
    each('[data-t]', el => swap(el, '_t', e => e.textContent, (e, v) => { e.textContent = v; }, en ? EN[el.dataset.t] : null));
    each('[data-t-html]', el => swap(el, '_h', e => e.innerHTML, (e, v) => { e.innerHTML = v; }, en ? EN[el.dataset.tHtml] : null));
    each('[data-t-ph]', el => swap(el, '_p', e => e.placeholder, (e, v) => { e.placeholder = v; }, en ? EN[el.dataset.tPh] : null));
    for (const a of ['aria-label', 'alt']) each(`[${a}]`, el => {
      if (el.closest('[data-live]')) return;
      swap(el, '_' + a, e => e.getAttribute(a), (e, v) => e.setAttribute(a, v), en ? LABELS[el['_' + a] ?? el.getAttribute(a)] : null);
    });
    document.title = en ? 'Mujeeb | AI agent and management system for clinics and shops in Jordan' : arTitle;
    const b = document.getElementById('langBtn'); b.textContent = en ? 'العربية' : 'English'; b.lang = en ? 'ar' : 'en';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    subs.forEach(f => f(lang));
  }
  window.Lang = {
    get en() { return root.lang === 'en'; },
    pick(p) { return Array.isArray(p) ? p[this.en ? 1 : 0] : p; },
    onChange(f) { subs.push(f); }, set: apply,
    init() { let l = 'ar'; try { l = localStorage.getItem(KEY) || 'ar'; } catch (e) {} apply(l); }
  };
})();
