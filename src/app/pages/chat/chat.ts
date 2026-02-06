import { Component, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
  isTyping?: boolean;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.scss']
})
export class ChatComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  @ViewChild('messageInput') messageInput!: ElementRef;

  messages: Message[] = [
    {
      id: 1,
      text: 'مرحباً! أنا مساعد NetFred الذكي. كيف يمكنني مساعدتك اليوم؟',
      isUser: false,
      timestamp: new Date()
    }
  ];

  userMessage: string = '';
  isTyping: boolean = false;
  isSending: boolean = false;

  // Quick replies suggestions
  quickReplies: string[] = [
    'ما هو NetFred؟',
    'كيف أحمل النظام؟',
    'ما هي المميزات؟',
    'هل النظام مجاني؟',
    'كيف أبدأ الاستخدام؟'
  ];

  // FAQ responses
  private responses: { [key: string]: string } = {
    'ما هو netfred': 'NetFred هو نظام حماية متكامل للخصوصية والأمان على الإنترنت. يجمع بين إخفاء الهوية، كشف التتبع الذكي، وتحليل السلوك في الوقت الفعلي.',
    'كيف أحمل': 'يمكنك تحميل NetFred من صفحة التحميل. اذهب إلى قسم "التحميل" من القائمة الرئيسية واتبع التعليمات.',
    'المميزات': 'NetFred يوفر: إخفاء كامل للهوية، كشف ذكي للتتبع، تشفير متقدم، حماية من الهجمات، تحليل سمعة السيرفرات، ومراقبة حركة البيانات في الوقت الفعلي.',
    'مجاني': 'نعم، NetFred مفتوح المصدر ومجاني بالكامل. يمكنك استخدامه للأغراض البحثية والتعليمية.',
    'كيف أبدأ': 'بعد التحميل والتثبيت، قم بتشغيل البرنامج واتبع معالج الإعداد الأولي. النظام سيقوم بتكوين كل شيء تلقائياً.',
    'التواصل': 'يمكنك التواصل معنا عبر صفحة "تواصل معنا" أو عبر البريد الإلكتروني: support@netfred.com',
    'الدعم': 'نوفر دعماً فنياً على مدار الساعة عبر البريد الإلكتروني والشات. يمكنك أيضاً زيارة قسم الأسئلة الشائعة.',
    'آمن': 'نعم، NetFred آمن تماماً. الكود مفتوح المصدر ويمكن مراجعته من قبل أي شخص. نحن لا نجمع أي بيانات شخصية.',
    'متطلبات': 'NetFred يعمل على Windows, Linux, و macOS. يحتاج إلى 2GB RAM على الأقل و500MB مساحة تخزين.',
    'الفريق': 'فريق NetFred يتكون من 6 أعضاء متخصصين في الأمن السيبراني وتطوير البرمجيات. يمكنك التعرف عليهم من صفحة "الفريق".'
  };

  constructor() {}

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  sendMessage(): void {
    if (!this.userMessage.trim() || this.isSending) {
      return;
    }

    const userMsg = this.userMessage.trim();
    this.isSending = true;

    // Add user message
    this.messages.push({
      id: this.messages.length + 1,
      text: userMsg,
      isUser: true,
      timestamp: new Date()
    });

    this.userMessage = '';
    this.isTyping = true;

    // Simulate bot response
    setTimeout(() => {
      const response = this.getBotResponse(userMsg);
      this.messages.push({
        id: this.messages.length + 1,
        text: response,
        isUser: false,
        timestamp: new Date()
      });
      this.isTyping = false;
      this.isSending = false;
    }, 1000 + Math.random() * 1000);
  }

  sendQuickReply(reply: string): void {
    this.userMessage = reply;
    this.sendMessage();
  }

  getBotResponse(message: string): string {
    const lowerMessage = message.toLowerCase();

    // Check for keywords in responses
    for (const key in this.responses) {
      if (lowerMessage.includes(key)) {
        return this.responses[key];
      }
    }

    // Default responses
    if (lowerMessage.includes('شكرا') || lowerMessage.includes('شكراً')) {
      return 'العفو! سعيد بمساعدتك. هل لديك أي استفسار آخر؟';
    }

    if (lowerMessage.includes('مساعدة') || lowerMessage.includes('help')) {
      return 'بالطبع! يمكنني مساعدتك في معرفة المزيد عن NetFred، طريقة التحميل، المميزات، أو أي استفسار آخر. ما الذي تريد معرفته؟';
    }

    // Default fallback
    return 'شكراً لسؤالك! للحصول على إجابة دقيقة، يمكنك التواصل مع فريق الدعم الفني عبر صفحة "تواصل معنا" أو البريد الإلكتروني: support@netfred.com';
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop = 
          this.messagesContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Scroll error:', err);
    }
  }

  clearChat(): void {
    this.messages = [
      {
        id: 1,
        text: 'مرحباً! أنا مساعد NetFred الذكي. كيف يمكنني مساعدتك اليوم؟',
        isUser: false,
        timestamp: new Date()
      }
    ];
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('ar-EG', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }
}