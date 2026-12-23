/** Non-diagnostic routing: no live availability, quote, location or order data. */
export const tehranRequestSymptoms = [
 {id:'unknown',label:'خرابی نامشخص یا روشن‌نشدن',service:'roadside-assistance',guide:'/تهران/امداد-خودرو',title:'درخواست بررسی اولیه در محل',note:'روشن‌نشدن به‌تنهایی خرابی باتری را ثابت نمی‌کند؛ صدای استارت و هشدارها را شرح دهید.'},
 {id:'battery',label:'استارت ضعیف یا تخلیه باتری',service:'battery-replacement',guide:'/تهران/باتری-خودرو',title:'درخواست بررسی برق و باتری',note:'تست باتری، شارژ و اتصالات پیش از تصمیم خرید مطرح است؛ راه‌اندازی کمکی به معنی رفع علت نیست.'},
 {id:'tire',label:'پنچری یا آسیب تایر',service:'flat-tire',guide:'/تهران/پنچرگیری-سیار',title:'درخواست بررسی تایر و تعویض چرخ',note:'وجود زاپاس و ابزار پیچ ضدسرقت را اعلام کنید؛ ایمنی محل و نوع آسیب، امکان کار را تعیین می‌کنند.'},
 {id:'diagnostics',label:'چراغ چک و اختلال عملکرد',service:'mobile-diagnostics',guide:'/تهران/دیاگ-سیار',title:'درخواست بررسی و دیاگ',note:'کد خطا دستور تعویض قطعه نیست. هشدار قرمز روغن یا دما و علائم خطر را مثل چراغ چک عادی در نظر نگیرید.'},
 {id:'transport',label:'نیاز به حمل خودرو',service:'flatbed-carrier',guide:'/تهران/خودروبر',title:'درخواست ارزیابی حمل با کفی',note:'کفی پیشنهاد قطعی برای همه خودروها نیست؛ روش مجاز همان مدل، ظرفیت و امکان بارگیری باید تأیید شوند.'},
 {id:'danger',label:'خطر فوری، مصدومیت یا نشت سوخت',service:null,guide:null,title:'ابتدا رسیدگی مرجع اضطراری مسئول',note:'این راهنما جای خدمات نجات و مدیریت صحنه را نمی‌گیرد. از محل امن خطر را به مرجع مسئول اعلام کنید؛ برای تعمیر، عکس یا خواندن تابلو وارد جریان عبور نشوید.'},
] as const;
export const tehranRequestPlaces = [
 {id:'street',label:'خیابان یا کوچه',note:'نام خیابان، تقاطع و سمت توقف را اعلام کنید؛ امکان توقف مجاز وسیله خدماتی بررسی شود.'},
 {id:'parking',label:'پارکینگ یا مجتمع',note:'طبقه، ارتفاع ورودی، شکست رمپ و اجازه ورود را بگویید؛ خروج از پارکینگ و حمل روی کفی ممکن است دو عملیات جدا باشند.'},
 {id:'highway',label:'بزرگراه یا رمپ',note:'نام محور، جهت، خروجی نزدیک و مسیر اصلی یا کناری را از نقطه امن اعلام کنید؛ وجود شانه به‌تنهایی مجوز تعمیر نیست.'},
 {id:'slope',label:'شیب یا چرخ قفل‌شده',note:'وضعیت ترمز، فرمان و چرخ را بگویید. خودرو را برای نزدیک‌شدن به خیابان هل ندهید و قفل را به اجبار آزاد نکنید.'},
] as const;
export function tehranRequestAdvice(symptomId:string,placeId:string){
 const symptom=tehranRequestSymptoms.find(item=>item.id===symptomId)??tehranRequestSymptoms[0];
 const place=tehranRequestPlaces.find(item=>item.id===placeId)??tehranRequestPlaces[0];
 const text=symptom.service?`برای خودرو در تهران راهنمایی می‌خواهم. وضعیت: ${symptom.label}. محل: ${place.label}. مدل و سال، گیربکس، نشانه‌ها و زمان شروع را اعلام می‌کنم. نشانی واقعی و شرایط دسترسی را از مسیر خصوصی رسمی تکمیل می‌کنم. لطفاً امکان خدمت، زمان تقریبی، هزینه حضور بدون رفع خرابی و دامنه کار را پیش از تأیید مشخص کنید.${symptom.id==='transport'?' مبدأ، مقصد پذیرنده، وضعیت چرخ‌ها و شرایط بارگیری را هم هماهنگ می‌کنم.':''}`:'';
 return {symptom,place,text};
}
