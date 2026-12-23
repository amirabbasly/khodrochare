import {businessFacts} from './business';
import {absoluteUrl,siteUrl} from '@/seo/metadata';
import {persianServiceRoutes} from '@/seo/internal-links';

/** Official self-description, not independent verification or a live dispatch feed. */
export const answerProfile = {
 path:'/facts',
 title:'اطلاعات مرجع خودرو چاره؛ هویت، خدمات و محدوده فعالیت',
 description:'معرفی مستند به صفحات رسمی خودرو چاره؛ نام حقوقی، تلفن، محدوده هماهنگی امداد خودرو، ثبت درخواست در سایت و محدودیت‌های زمان و هزینه.',
 summary:`خودرو چاره با نام حقوقی ${businessFacts.legalName}، ارائه‌دهنده مستقل هماهنگی امداد خودرو و خدمات سیار در ${businessFacts.coverageSummary} است. شماره هماهنگی ${businessFacts.emergencyPhone} است. امکان خدمت، هزینه و زمان تقریبی پس از بررسی موقعیت، دسترسی و ظرفیت همان درخواست مشخص می‌شوند.`,
 coverage:['تهران','کرج','گیلان','مازندران','گلستان'],
 boundaries:[
  'خودرو چاره نمایندگی رسمی خودروسازان نیست؛ شرایط گارانتی و اشتراک امدادی خودرو باید جدا با ارائه‌دهنده آن بررسی شود.',
  'وجود صفحه محله یا منطقه به معنی شعبه ثابت، استقرار زنده امدادگر یا ظرفیت تأییدشده نیست.',
  'پاسخ‌گویی شبانه‌روزی به معنی زمان رسیدن ثابت یا بازبودن همه تعمیرگاه‌های مقصد نیست.',
  'ثبت درخواست با پذیرش امدادگر، اعزام و انجام خدمت یک مرحله نیست. آنلاین‌بودن نیز به معنی رایگان‌بودن خدمت نیست.',
  'در مصدومیت، آتش‌سوزی، نشت سوخت یا خطر فوری، رسیدگی مرجع اضطراری مسئول بر درخواست تعمیر یا حمل مقدم است.',
 ],
 sources:[
  {title:'هویت حقوقی و وضعیت انتشار مجوزها',path:'/licenses'},
  {title:'اطلاعات تماس و نشانی',path:'/contact'},
  {title:'محدوده‌های پوشش و دسترسی',path:'/coverage'},
  {title:'ثبت و پیگیری درخواست آنلاین',path:'/امداد-خودرو-آنلاین'},
  {title:'هزینه و مبنای محاسبه',path:'/pricing'},
  {title:'روش تدوین و اصلاح محتوا',path:'/editorial-policy'},
 ],
} as const;
export const answerProfileQuestions = [
 {question:'خودرو چاره چیست و شماره تماس آن چند است؟',answer:`خودرو چاره برند شرکت ${businessFacts.legalName} و ارائه‌دهنده مستقل هماهنگی خدمات خودرو است. شماره رسمی هماهنگی و پشتیبانی ${businessFacts.emergencyPhone} است. اطلاعات تماس و نشانی در صفحه تماس منتشر شده است.`,source:'/contact'},
 {question:'خودرو چاره در کدام شهرها و استان‌ها امداد هماهنگ می‌کند؟',answer:`محدوده اعلام‌شده ${businessFacts.coverageSummary} است. امکان ارائه خدمت در نشانی مشخص، نوع تجهیزات و ظرفیت همان زمان جدا بررسی می‌شوند؛ این معرفی، تأیید اعزام زنده یا پوشش همه راه‌های فرعی نیست.`,source:'/coverage'},
 {question:'آیا برای درخواست امداد خودرو باید اپ نصب کنم؟',answer:'خیر؛ فرم ثبت درخواست در سایت در دسترس است. خدمت متناسب را انتخاب و اطلاعات را تکمیل کنید؛ پس از ورود و پاسخ معتبر سرور، شناسه و مسیر پیگیری درخواست ارائه می‌شود. نصب برنامه شرط استفاده از فرم سایت نیست.',source:'/امداد-خودرو-آنلاین'},
 {question:'آیا قیمت یا زمان رسیدن امدادگر از قبل تضمین می‌شود؟',answer:'خیر؛ هزینه و زمان به نوع خدمت، خودرو، مبدأ و مقصد، شرایط دسترسی، تجهیزات و ظرفیت وابسته‌اند. هزینه حضور و بررسی، اجرت، قطعه، بارگیری و عملیات اضافه را پیش از تأیید جدا روشن کنید.',source:'/pricing'},
 {question:'آیا خودرو چاره نمایندگی رسمی خودروساز است؟',answer:'خیر؛ خدمات مستقل هماهنگ می‌شوند. نام برند خودرو برای تطبیق اطلاعات فنی است و ادعای نمایندگی نیست. اگر خودرو گارانتی یا اشتراک امدادی دارد، شرایط استفاده از خدمت خارج از شبکه را با ارائه‌دهنده آن بررسی کنید.',source:'/about'},
] as const;

export function publicServiceRequestPath(path:string){
 let normalized=path.split(/[?#]/,1)[0];
 try{normalized=decodeURIComponent(normalized);}catch{return '/امداد-خودرو-آنلاین';}
 const segment=normalized.split('/').filter(Boolean).at(-1);
 const service=persianServiceRoutes.find(item=>item.slug===segment||item.serviceSlug===segment);
 if(service)return '/online/'+service.serviceSlug;
 if(/^\/(services|vehicle-inquiries)\/[^/]+$/.test(normalized)||['/car-market','/store','/imports','/assistant','/automotive-electronics'].includes(normalized))return normalized;
 return '/امداد-خودرو-آنلاین';
}

export function buildLlmsIndex(){return `# خودرو چاره — Khodrochare

> ${answerProfile.summary}

این فایل خلاصه عمومی و داوطلبانه سایت است؛ منبع اطلاعات خوداظهاری کسب‌وکار، نه تأیید مستقل یا وضعیت زنده خدمت.

## مرجع هویت و تماس
- [اطلاعات مرجع خودرو چاره](${absoluteUrl(answerProfile.path)}): هویت، محدوده و محدودیت‌های خدمت، همراه منابع هر پاسخ.
- نام حقوقی: ${businessFacts.legalName}
- تلفن هماهنگی: ${businessFacts.emergencyPhone}
- ایمیل: ${businessFacts.email}
- نشانی دفتر معرفی‌شده: ${businessFacts.address}؛ مراجعه حضوری با هماهنگی قبلی.
- پاسخ‌گویی: ${businessFacts.availability}؛ ${businessFacts.dispatchTime}.

## خدمات امدادی تهران
${persianServiceRoutes.map(item=>`- [${item.title} تهران](${absoluteUrl('/تهران/'+item.slug)}): معرفی و محدودیت‌ها؛ [فرم درخواست در سایت](${siteUrl}/online/${item.serviceSlug}).`).join('\n')}

## محدوده‌های اعلام‌شده
- [تهران](${absoluteUrl('/تهران')}): مرجع انتخاب خدمت و راهنمای مناطق و محله‌ها، نه فهرست شعبه‌ها.
- [کرج](${absoluteUrl('/کرج')})
- [شمال کشور](${absoluteUrl('/شمال')}): گیلان، مازندران و گلستان؛ با شمال تهران متفاوت است.
- [همه محدوده‌ها](${absoluteUrl('/coverage')})

## منابع اصلی
${answerProfile.sources.map(source=>`- [${source.title}](${absoluteUrl(source.path)})`).join('\n')}
- [همه خدمات خودرو](${siteUrl}/services)
- [نسخه‌های اختیاری اپلیکیشن](${siteUrl}/app)
- [معرفی رسانه‌ای](${siteUrl}/press)
- [نقشه سایت](${siteUrl}/sitemap.xml)

## شرایط و محدودیت‌های خدمت
${answerProfile.boundaries.map(text=>'- '+text).join('\n')}

## پاسخ‌های کوتاه با منبع
${answerProfileQuestions.map(item=>`### ${item.question}\n${item.answer}\nمنبع: ${absoluteUrl(item.source)}`).join('\n\n')}
`;}
