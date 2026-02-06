import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export interface ChatResponse {
  message: string;
  suggestions?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private messageIdCounter = 1;

  // Knowledge base for responses
  private knowledgeBase: { [key: string]: ChatResponse } = {
    'ما هو netfred': {
      message: 'NetFred هو نظام حماية متكامل للخصوصية والأمان على الإنترنت. يجمع بين إخفاء الهوية الكامل، كشف التتبع الذكي بالذكاء الاصطناعي، وتحليل السلوك في الوقت الفعلي. النظام يحميك تلقائياً من التتبع والمراقبة.',
      suggestions: ['كيف أحمل النظام؟', 'ما هي المميزات؟']
    },
    'تحميل': {
      message: 'يمكنك تحميل NetFred مجاناً من صفحة التحميل. النظام متوفر لـ Windows, Linux, و macOS. بعد التحميل، قم بتشغيل ملف التثبيت واتبع التعليمات البسيطة.',
      suggestions: ['متطلبات النظام؟', 'كيف أبدأ الاستخدام؟']
    },
    'مميزات': {
      message: 'NetFred يوفر: 🔒 إخفاء كامل للهوية (MAC & IP)، 🧠 كشف ذكي للتتبع بالـ AI، 🛡️ تحليل سمعة السيرفرات، 🔐 تشفير متعدد الطبقات، 🤖 استجابة تلقائية للتهديدات، 📊 لوحة تحكم شاملة.',
      suggestions: ['كيف يعمل النظام؟', 'هل النظام آمن؟']
    },
    'مجاني': {
      message: 'نعم، NetFred مفتوح المصدر ومجاني بالكامل 100%! لا توجد أي رسوم أو اشتراكات. يمكنك استخدامه للأغراض الشخصية، البحثية، والتعليمية بحرية كاملة.',
      suggestions: ['أين الكود المصدري؟', 'كيف أساهم في المشروع؟']
    },
    'استخدام': {
      message: 'بعد التثبيت: 1️⃣ شغّل البرنامج، 2️⃣ أكمل معالج الإعداد الأولي، 3️⃣ النظام سيبدأ تلقائياً بحمايتك. يمكنك متابعة حالة الحماية من لوحة التحكم.',
      suggestions: ['ما هي لوحة التحكم؟', 'المزيد عن الحماية']
    },
    'آمن': {
      message: 'نعم، NetFred آمن تماماً! الكود مفتوح المصدر على GitHub ويمكن لأي شخص مراجعته. نحن لا نجمع أي بيانات شخصية ولا نتتبع نشاطك. كل شيء يعمل محلياً على جهازك.',
      suggestions: ['أين الكود المصدري؟', 'كيف تحموني؟']
    },
    'تواصل': {
      message: 'يمكنك التواصل معنا عبر: 📧 البريد: support@netfred.com، 💬 Telegram: t.me/netfred، 🐙 GitHub: github.com/netfred، أو استخدم نموذج التواصل في موقعنا.',
      suggestions: ['صفحة التواصل', 'الدعم الفني']
    },
    'دعم': {
      message: 'نوفر دعماً فنياً مجانياً على مدار الساعة! يمكنك مراسلتنا عبر البريد الإلكتروني أو Telegram. نرد عادة خلال 24 ساعة. يمكنك أيضاً تصفح قسم الأسئلة الشائعة.',
      suggestions: ['كيف أتواصل معكم؟', 'الأسئلة الشائعة']
    },
    'متطلبات': {
      message: 'متطلبات التشغيل: 💻 Windows 10/11، Linux Ubuntu 20.04+، أو macOS 11+. 🧮 RAM: 2-4GB. 💾 مساحة: 500MB. اتصال إنترنت للتحديثات.',
      suggestions: ['تحميل النظام', 'هل يعمل على جهازي؟']
    },
    'الفريق': {
      message: 'فريق NetFred يتكون من 6 خبراء متخصصين: مطورين، خبراء أمن سيبراني، مهندسي AI، ومصممين. نحن شغوفون بحماية خصوصيتك! يمكنك التعرف علينا من صفحة الفريق.',
      suggestions: ['من هم الأعضاء؟', 'كيف أنضم للفريق؟']
    },
    'github': {
      message: 'الكود المصدري متاح على GitHub: github.com/netfred. يمكنك مراجعة الكود، الإبلاغ عن مشاكل، المساهمة بتطويرات، أو عمل Fork للمشروع. نرحب بجميع المساهمات!',
      suggestions: ['كيف أساهم؟', 'الترخيص']
    },
    'ساهم': {
      message: 'للمساهمة: 1️⃣ تصفح GitHub، 2️⃣ اختر Issue أو أضف Feature جديد، 3️⃣ اعمل Fork واكتب الكود، 4️⃣ افتح Pull Request. راجع CONTRIBUTING.md للتفاصيل.',
      suggestions: ['رابط GitHub', 'دليل المساهمة']
    },
    'يعمل': {
      message: 'النظام يعمل في 4 خطوات: 1️⃣ يغير عنوان MAC & IP تلقائياً، 2️⃣ يراقب حركة البيانات لحظياً، 3️⃣ الذكاء الاصطناعي يحلل الأنماط ويكتشف التتبع، 4️⃣ يستجيب تلقائياً للتهديدات.',
      suggestions: ['ما هو كشف التتبع؟', 'الاستجابة التلقائية']
    },
    'شكرا': {
      message: 'العفو! سعيد بمساعدتك 😊 إذا كان لديك أي استفسار آخر، لا تتردد في السؤال!',
      suggestions: ['المميزات', 'التحميل']
    },
    'مرحبا': {
      message: 'مرحباً بك! 👋 أنا مساعد NetFred الذكي. كيف يمكنني مساعدتك اليوم؟',
      suggestions: ['ما هو NetFred؟', 'كيف أحمل النظام؟']
    }
  };

  constructor() {}

  /**
   * Send a message and get bot response
   */
  sendMessage(message: string): Observable<ChatResponse> {
    const response = this.getBotResponse(message);
    // Simulate network delay
    return of(response).pipe(delay(1000 + Math.random() * 1000));
  }

  /**
   * Get bot response based on message
   */
  private getBotResponse(message: string): ChatResponse {
    const lowerMessage = message.toLowerCase().trim();

    // Check for exact or partial matches in knowledge base
    for (const key in this.knowledgeBase) {
      if (lowerMessage.includes(key)) {
        return this.knowledgeBase[key];
      }
    }

    // Special cases
    if (lowerMessage.includes('شكرا') || lowerMessage.includes('شكراً')) {
      return this.knowledgeBase['شكرا'];
    }

    if (lowerMessage.includes('مرحبا') || lowerMessage.includes('السلام') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return this.knowledgeBase['مرحبا'];
    }

    if (lowerMessage.includes('مساعدة') || lowerMessage.includes('help')) {
      return {
        message: 'بالطبع! يمكنني مساعدتك في معرفة المزيد عن NetFred، طريقة التحميل، المميزات، الدعم الفني، أو أي استفسار آخر. ما الذي تريد معرفته؟',
        suggestions: ['ما هو NetFred؟', 'المميزات', 'التحميل']
      };
    }

    // Default fallback response
    return {
      message: 'شكراً لسؤالك! للحصول على إجابة دقيقة، يمكنك التواصل مع فريق الدعم الفني عبر صفحة "تواصل معنا" أو البريد الإلكتروني: support@netfred.com',
      suggestions: ['تواصل معنا', 'الأسئلة الشائعة', 'الدعم الفني']
    };
  }

  /**
   * Generate unique message ID
   */
  generateMessageId(): number {
    return this.messageIdCounter++;
  }

  /**
   * Get quick reply suggestions
   */
  getQuickReplies(): string[] {
    return [
      'ما هو NetFred؟',
      'كيف أحمل النظام؟',
      'ما هي المميزات؟',
      'هل النظام مجاني؟',
      'كيف أبدأ الاستخدام؟'
    ];
  }

  /**
   * Get FAQ list
   */
  getFAQs(): Array<{ question: string; answer: string }> {
    return [
      {
        question: 'ما هو NetFred؟',
        answer: 'نظام حماية متكامل للخصوصية والأمان على الإنترنت يجمع بين إخفاء الهوية وكشف التتبع الذكي.'
      },
      {
        question: 'هل NetFred مجاني؟',
        answer: 'نعم، مفتوح المصدر ومجاني بالكامل بدون أي رسوم أو اشتراكات.'
      },
      {
        question: 'كيف أحمل النظام؟',
        answer: 'من صفحة التحميل، اختر نظام التشغيل الخاص بك وابدأ التحميل مباشرة.'
      },
      {
        question: 'هل النظام آمن؟',
        answer: 'نعم، الكود مفتوح المصدر ولا نجمع أي بيانات شخصية.'
      },
      {
        question: 'كيف أتواصل معكم؟',
        answer: 'عبر البريد الإلكتروني support@netfred.com أو Telegram أو GitHub.'
      }
    ];
  }

  /**
   * Search in knowledge base
   */
  searchKnowledge(query: string): Array<{ question: string; answer: string }> {
    const results: Array<{ question: string; answer: string }> = [];
    const lowerQuery = query.toLowerCase();

    for (const key in this.knowledgeBase) {
      if (key.includes(lowerQuery) || this.knowledgeBase[key].message.toLowerCase().includes(lowerQuery)) {
        results.push({
          question: key,
          answer: this.knowledgeBase[key].message
        });
      }
    }

    return results;
  }
}