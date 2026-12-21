<div dir="rtl">

# خطِّط - منصة التخطيط التسويقي الذكية

<p align="center">
  <img src="https://img.shields.io/badge/Laravel-11.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel">
  <img src="https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white" alt="Vue.js">
  <img src="https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind">
  <img src="https://img.shields.io/badge/Gemini-AI-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini AI">
</p>

## 📋 وصف المشروع

**خطِّط** هي منصة متكاملة لإنشاء وإدارة خطط التسويق باستخدام الذكاء الاصطناعي. تساعد المسوقين وأصحاب الأعمال على بناء استراتيجيات تسويقية احترافية بسهولة.

## ✨ المميزات

### 🤖 الذكاء الاصطناعي
- مستشار ذكي للتسويق مدعوم بـ Google Gemini
- اقتراحات ذكية للجمهور المستهدف
- تحليل المنافسين
- توليد خطط المحتوى
- تحسين الرسائل التسويقية

### 📝 إدارة الخطط
- إنشاء خطط تسويقية شاملة
- قوالب جاهزة للاستخدام
- تصدير بصيغ PDF, Excel, DOCX
- مشاركة الخطط مع الآخرين
- أرشفة ونسخ الخطط

### 📚 نظام الدورات التعليمية
- دورات تعلم التسويق
- دروس تفاعلية
- اختبارات تقييمية
- شهادات إتمام
- أدوات تسويقية تفاعلية

### 💼 نظام الاشتراكات
- خطط اشتراك متعددة
- إدارة الرصيد والمعاملات
- نظام إشعارات متكامل

### 👨‍💼 لوحة الإدارة
- إدارة المستخدمين
- إدارة الحملات الإعلانية
- إعدادات النظام

## 🛠 التقنيات المستخدمة

| التقنية | الإصدار | الاستخدام |
|---------|---------|-----------|
| Laravel | 11.x | Backend Framework |
| Vue.js | 3.x | Frontend Framework |
| Tailwind CSS | 3.x | Styling |
| Vite | 5.x | Build Tool |
| SQLite/MySQL | - | Database |
| Laravel Sanctum | - | API Authentication |
| Google Gemini | - | AI Services |

## 📦 خطوات التثبيت

### المتطلبات
- PHP >= 8.2
- Composer
- Node.js >= 18
- npm أو yarn

### التثبيت السريع

```bash
# استنساخ المشروع
git clone https://github.com/alfainternational/learn.git
cd learn

# تثبيت المكتبات
composer install
npm install

# إعداد البيئة
cp .env.example .env
php artisan key:generate

# إعداد قاعدة البيانات
touch database/database.sqlite
php artisan migrate --seed

# تشغيل المشروع
php artisan serve
npm run dev
```

> للتفاصيل الكاملة، راجع [docs/INSTALLATION.md](docs/INSTALLATION.md)

## ⚙️ الإعدادات

### ملف .env
```env
# التطبيق
APP_NAME=خطط
APP_URL=http://localhost:8000

# قاعدة البيانات
DB_CONNECTION=sqlite

# Gemini AI
GEMINI_API_KEY=your-api-key
```

### إعداد Gemini API
1. انتقل إلى [Google AI Studio](https://aistudio.google.com/)
2. أنشئ مفتاح API جديد
3. أضفه في ملف `.env`

## 🔗 API Endpoints

### المصادقة (Public)
| Method | Endpoint | الوصف |
|--------|----------|-------|
| POST | `/api/v1/register` | تسجيل مستخدم جديد |
| POST | `/api/v1/login` | تسجيل الدخول |

### الخطط التسويقية (Protected)
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/v1/plans` | جلب جميع الخطط |
| POST | `/api/v1/plans` | إنشاء خطة جديدة |
| GET | `/api/v1/plans/{id}` | عرض خطة محددة |
| PUT | `/api/v1/plans/{id}` | تحديث خطة |
| DELETE | `/api/v1/plans/{id}` | حذف خطة |

### الذكاء الاصطناعي (Protected)
| Method | Endpoint | الوصف |
|--------|----------|-------|
| POST | `/api/v1/ai/chat` | محادثة مع المستشار |
| POST | `/api/v1/ai/suggestions` | اقتراحات ذكية |
| POST | `/api/v1/ai/analyze` | تحليل المحتوى |
| GET | `/api/v1/ai/credits` | رصيد الاستخدام |

> للتوثيق الكامل لـ API، راجع [docs/API.md](docs/API.md)

## 📁 هيكل المشروع

```
learn/
├── app/
│   ├── Http/Controllers/API/    # متحكمات API
│   ├── Models/                  # نماذج قاعدة البيانات
│   └── Services/                # خدمات (AI, Export, Payment)
├── resources/js/
│   ├── components/              # مكونات Vue
│   ├── views/                   # صفحات التطبيق
│   └── router/                  # توجيهات Vue Router
├── routes/
│   └── api.php                  # مسارات API
└── docs/                        # التوثيق
```

## 🔐 الأدوار والصلاحيات

| الدور | الصلاحيات |
|-------|----------|
| user | إنشاء الخطط، استخدام AI، الدورات |
| advertiser | إدارة الحملات الإعلانية |
| admin | الوصول الكامل للوحة التحكم |

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة [MIT](LICENSE).

## المشاركة والتطوير

- [دليل المساهمة / Contributing](CONTRIBUTING.md)
- [سياسة الأمان / Security](SECURITY.md)
- [مكتبة أدوات التسويق المستقلة / Marketing Toolkit](packages/marketing-toolkit/README.md): محركات تسويقية قابلة لإعادة الاستخدام دون خدمات خارجية. المكتبة في إصدار تجريبي وغير منشورة بعد في سجل npm.

</div>

## English overview

Khattit is an Arabic-first, Laravel and Vue marketing-planning and education project. Its standalone, dependency-free [Marketing Toolkit](packages/marketing-toolkit/README.md) provides tested marketing calculations, Arabic keyword planning and CSV export without an API key. See [contributing](CONTRIBUTING.md) for reproducible tests and contribution guidance. This is a development project, not a claim of production readiness or external adoption.


