import {onlineSecuritySummary,onlineSecurityServiceEntity} from '@/seo/online-security-entities';
import {StructuredData} from '@/components/seo/structured-data';
import {OnlineAssistanceJourney,OnlineRequestChoices,OnlineRequestRecovery} from '@/components/seo/online-assistance-journey';
import {onlineSearchTitle,onlineJourneyFaqs} from '@/content/online-assistance-journey';
import {WebsiteServiceRequest} from "@/components/website/service-request";
import { onlineReferenceGuide } from "@/content/online-reference-guide";
import { onlineRequestGuides } from "@/content/online-request-guides";
import { roadsideCoordinationCluster } from "@/content/roadside-coordination-cluster";
import { onlineServiceCluster } from "@/content/online-service-cluster";
import Link from "next/link";
import { AppShowcaseBanner } from "@/components/home/app-trust-banners";
import { SubpageShell } from "@/components/site/subpage-shell";
import { FinalContact, LandingHeader, LandingSchemas, LinkGrid, Questions, SafetyNote, Section } from "@/components/seo/landing-ui";
import { businessFacts } from "@/content/business";
import { onlineRequestProcess, onlineDescription, onlineHubFaqs, onlinePath, onlineServices, onlineTitle } from "@/content/online-assistance";
import { seoMetadata } from "@/seo/metadata";

export const metadata = seoMetadata({ title: onlineSearchTitle, description: onlineDescription, path: onlinePath });

export default function Page() {
  return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}>
    <WebsiteServiceRequest kind="repair" title="امداد خودرو آنلاین" slug="roadside-assistance"/>
    <LandingSchemas path={onlinePath} title={onlineTitle} description={onlineDescription} area={businessFacts.coverageSummary} areaType="Place" />
    {/* Preserve incoming links while the operational form stays first. */}
    <span id="request" aria-hidden="true" /><span id="request-checklist" aria-hidden="true" />
    <AppShowcaseBanner />
    <LandingHeader title={onlineTitle} image="/images/company/mechanic.webp" intro="درخواست امداد خودرو را در فرم بالای همین صفحه ثبت و وضعیت آن را در سایت پیگیری کنید. برای یدک‌کش، مکانیک سیار و برق و باتری، فرم خدمت متناسب را انتخاب کنید؛ نصب اپلیکیشن لازم نیست." crumbs={[{ label: "امداد خودرو آنلاین" }]} primaryAction={{ label: "ثبت درخواست در سایت", href: "#online-request" }} />

    <OnlineAssistanceJourney/>
    <Section title="تأیید ثبت و پیگیری درخواست در سایت"><p>{onlineRequestProcess}</p><LinkGrid links={[{title:"سوابق درخواست‌های من",href:"/requests"},{title:"پشتیبانی درخواست",href:"/support"}]} /></Section>
    <Section id="choose-service" title="انتخاب خدمت امداد خودرو آنلاین در سایت">
      <p>از یدک‌کش و خودروبر کفی تا مکانیک سیار، برق و باتری و تعویض چرخ، خدمت متناسب را در سایت انتخاب کنید؛ نصب برنامه الزامی نیست. معرفی هر خدمت در لینک‌های زیر کمک می‌کند با کاربرد و شرایط آن آشنا شوید و انتخاب متناسب با وضعیت خودرو داشته باشید.</p>
      <OnlineRequestChoices/><details className="mt-5"><summary className="cursor-pointer font-bold">پیش از انتخاب، راهنمای هر خدمت را بخوانید</summary><div className="mt-4"><LinkGrid label="راهنمای خدمات امداد آنلاین" links={onlineServices.map(service => ({ title: service.title, href: service.href, description: service.description }))} /></div></details>
    </Section>
    <Section id="service-decision" title="برای وضعیت فعلی خودرو از کدام مسیر شروع کنیم؟">
      <p>جدول زیر برای انتخاب مسیر گفت‌وگوست، نه تشخیص قطعه یا تأیید امکان تعمیر. مشاهده خود را با مدل خودرو و شرایط محل مطرح کنید؛ متخصص دامنه بررسی و روش مناسب را مشخص می‌کند. در خطر فوری، رسیدگی به ایمنی افراد و تماس با خدمات اضطراری عمومی بر ثبت درخواست در سایت اولویت دارد.</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-right"><caption className="p-3 text-right font-bold">انتخاب اولیه بر پایه نیاز، نه حدس درباره قطعه</caption><thead><tr>{["نیاز", "اطلاعات مفید", "مطالعه مرتبط"].map(label => <th key={label} scope="col" className="border-b p-3">{label}</th>)}</tr></thead><tbody>{[
        { need: "بررسی استارت", info: "صدا، چراغ‌ها و سابقه باتری", href: "/guides/jump-start-or-battery-replacement", title: "انتخاب خدمت باتری" },
        { need: "بررسی فنی", info: "زمان شروع نشانه و سابقه سرویس", href: "/guides/mobile-mechanic-visit-preparation", title: "آماده‌سازی برای مکانیک" },
        { need: "جابه‌جایی خودرو", info: "گیربکس، چرخ‌ها و پذیرنده مقصد", href: "/guides/online-towing-destination-coordination", title: "هماهنگی مقصد حمل" },
        { need: "دسترسی پارکینگ", info: "ورودی، طبقه و شرایط رمپ", href: "/guides/roadside-service-building-access", title: "اطلاعات دسترسی ساختمان" },
      ].map(row => <tr key={row.href} className="border-b"><th scope="row" className="p-3">{row.need}</th><td className="p-3">{row.info}</td><td className="p-3"><Link href={row.href} className="font-bold text-brand-orange underline">{row.title}</Link></td></tr>)}</tbody></table></div>
    </Section>
    <Section id="online-service-planning" title="اعزام آنلاین امدادگر؛ هماهنگی متناسب با خودرو و محل">
      <h3 className="font-black text-ink">یک شرح روشن، انتخاب خدمت دقیق‌تر</h3>
      <p>در خدمات امداد خودرو آنلاین، مدل و سال خودرو، نوع گیربکس و نشانه قابل مشاهده را کنار نشانی قرار دهید. برای استارت ضعیف، بررسی برق و باتری مطرح است؛ برای خودروی دارای صدای غیرعادی، مکانیک سیار و برای جابه‌جایی، یدک‌کش یا کفی را بشناسید. انتخاب آگاهانه خدمت، ارتباط کاربر و پشتیبانی را هدفمند می‌کند. در سایت خودرو چاره، مسیر درخواست مشتریان از عضویت سفیران جداست و پیگیری از حساب همان مشتری انجام می‌شود.</p>
      <h3 className="font-black text-ink">راننده، مالک و محل دسترسی را هماهنگ کنید</h3>
      <p>برای خودروی کاری یا خانوادگی، یک فرد مسئول ارتباط معرفی کنید تا شرح نشانه‌ها، تصمیم هزینه و مقصد یکپارچه بمانند. در پارکینگ، ورودی مناسب، طبقه و شماره فرد پاسخ‌گو را آماده کنید. در حمل خودرو، نام تعمیرگاه و ساعت پذیرش و تحویل‌گیرنده را از ابتدا مشخص کنید. راهنماهای تکمیلی این صفحه، هماهنگی خودروی شرکتی، دسترسی مجتمع و پذیرش مقصد را با جزئیات توضیح می‌دهند تا تجربه دریافت خدمات خودرو در محل منظم و حرفه‌ای پیش برود.</p>
    </Section>
    <Section id="request-cost" title="هزینه امداد خودرو آنلاین چگونه محاسبه می‌شود؟">
      <p>هزینه امداد خودرو آنلاین از نوع خدمت و شرایط واقعی آن به دست می‌آید، نه صرفاً ثبت اینترنتی درخواست. در تعمیر، اعزام، عیب‌یابی، اجرت و قطعه را جدا بپرسید؛ در حمل، نوع وسیله، ورودی، مسافت مشمول نرخ و بارگیری را روشن کنید. هزینه بازدید در صورت انجام‌نشدن تعمیر، انتظار و تغییر مقصد هم باید مشخص باشد. هر کار اضافه به توافق تازه نیاز دارد؛ آنلاین‌بودن به معنی رایگان‌بودن اعزام نیست.</p>
      <p>برای مقایسه برآوردها، دامنه یکسانی را در نظر بگیرید: بررسی اولیه را با تعمیر همراه قطعه یا حمل ساده را با خروج از پارکینگ مقایسه نکنید. مشخص کنید مبلغ مربوط به چه کاری است، واحد آن ریال است یا تومان و کدام اقلام جدا محاسبه می‌شوند. درباره زمان اعتبار برآورد و شرایط تغییر آن سؤال کنید. مبلغ نهایی باید با شرح کار و توافق همان خدمت قابل تطبیق باشد؛ رسید پرداخت و فاکتور دو اطلاعات مکمل برای نگهداری سابقه هستند.</p>
      <p>برای مثال آموزشی، دو درخواست حمل با مقصد یکسان می‌توانند از نظر دسترسی مبدأ، وضعیت چرخ‌ها و تجهیزات بارگیری تفاوت داشته باشند. بدون شناخت این موارد، مقایسه یک عدد کلی تصویر دقیقی از هزینه نمی‌دهد. اگر مسئول پرداخت و راننده دو نفر هستند، فرد مجاز برای تأیید اقلام تازه را مشخص کنید. نرخ‌نامه را با تاریخ، منطقه و گروه خودرو بخوانید؛ جدول یک منطقه را به مسیر دیگری تعمیم ندهید. صفحه قیمت، مرجع معرفی مبنای منتشرشده سایت است و جزئیات همان درخواست با پشتیبانی هماهنگ می‌شود.</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-right"><caption className="p-3 text-right font-bold text-ink">چه چیزی را پیش از شروع هماهنگ کنیم؟</caption><thead><tr>{["خدمت", "اقلام هزینه", "اطلاعات تعیین‌کننده"].map(label => <th key={label} scope="col" className="border-b p-3">{label}</th>)}</tr></thead><tbody>{[
        ["برق، باتری و عیب‌یابی", "اعزام، تست، نصب و قطعه احتمالی", "مدل، نشانه و نتیجه تست"],
        ["یدک‌کش و کفی", "ورودی، کیلومتر، بارگیری و اقلام جدا", "مبدأ، مقصد، گیربکس و چرخ‌ها"],
        ["تعویض چرخ", "اعزام، اجرت و لوازم احتمالی", "زاپاس، رینگ و فضای امن کار"],
      ].map(row => <tr key={row[0]} className="border-b border-slate-200"><th scope="row" className="p-3">{row[0]}</th><td className="p-3">{row[1]}</td><td className="p-3">{row[2]}</td></tr>)}</tbody></table></div>
      <LinkGrid links={[{ title: "جدول نرخ‌نامه ۱۴۰۵ و محاسبه حمل", href: "/pricing", description: "مبنای جدول تهران و البرز است؛ شرایط مسیرهای دیگر جدا بررسی می‌شود." }, { title: "حقوق مشتری و شرایط خدمت", href: "/rules" }]} />
    </Section>
    <Section id="online-coverage" title="امداد آنلاین در تهران، کرج و شمال">
      <p>برای امداد آنلاین در تهران و کرج، نام محله به‌تنهایی کافی نیست؛ ورودی قابل دسترسی و در بزرگراه جهت حرکت و آخرین خروجی را اعلام کنید. در شمال، شهر یا محور، مسیر فرعی و ورودی اقامتگاه را اضافه کنید. ارتفاع و شیب پارکینگ، زمین نرم یا چرخ قفل می‌تواند تجهیزات لازم را تغییر دهد. لوکیشن به یافتن خودرو کمک می‌کند، اما به‌تنهایی دسترسی کفی یا امکان تعمیر را تأیید نمی‌کند.</p>
      <p>پوشش معرفی‌شده خودرو چاره شامل تهران، کرج و سه استان گیلان، مازندران و گلستان است. صفحه شهر به شناخت مسیرهای ارتباط و شرایط محلی کمک می‌کند؛ پذیرش نشانی دقیق، تجهیزات و زمان تقریبی در هماهنگی همان خدمت بررسی می‌شود. نام شهر را همراه محل واقعی توقف بدهید. توقف داخل شهر، ابتدای محور و راه فرعی اطلاعات دسترسی متفاوتی می‌خواهند. اگر در اقامتگاه یا مجتمع هستید، نشانی در ورودی مناسب و شماره فرد پاسخ‌گو را همراه موقعیت جغرافیایی آماده کنید.</p>
      <p>در مسیرهای شمال، نام محور، جهت حرکت و نشانه ثابت نزدیک اهمیت دارد؛ نام یک مقصد گردشگری به‌تنهایی نشانی توقف خودرو نیست. در تهران و کرج نیز جهت بزرگراه و امکان ورود از خیابان فرعی را روشن کنید. برای حمل، دسترسی وسیله مناسب به نقطه بارگیری با امکان رسیدن خودروی سواری یکسان نیست. مسئول ساختمان یا محل می‌تواند ارتفاع ورودی، محدودیت توقف و ساعت دسترسی را مشخص کند. این جزئیات را پیش از تصمیم درباره تجهیزات و مقصد مطرح کنید تا برنامه خدمت با شرایط واقعی هماهنگ شود.</p>
      <LinkGrid label="محدوده‌های درخواست آنلاین" links={[{ title: "تهران", href: "/تهران", description: "محله، جهت بزرگراه و ورودی قابل دسترسی." }, { title: "کرج", href: "/کرج", description: "توقف شهری را از آزادراه یا ابتدای جاده چالوس جدا اعلام کنید." }, { title: "شمال؛ گیلان، مازندران و گلستان", href: "/شمال", description: "نام شهر یا محور و ورودی ویلا یا اقامتگاه." }, { title: "آزادراه تهران–شمال", href: "/roads/tehran-north", description: "نام تونل یا خروجی و جهت؛ این مسیر با جاده چالوس متفاوت است." }]} />
    </Section>
    <OnlineRequestRecovery/>
    <Questions title="پرسش‌های ثبت و پیگیری امداد خودرو آنلاین" items={[...onlineHubFaqs,...onlineJourneyFaqs]} />
    <Section title="هویت مجموعه و مسیر پیگیری">
      <p>خودرو چاره برند شرکت {businessFacts.legalName} است. خدمت مستقل از نمایندگی رسمی خودروساز هماهنگ می‌شود؛ برای خودروی دارای گارانتی، شرایط تعمیر و مقصد پذیرنده را با ارائه‌دهنده ضمانت کنترل کنید. پیش از تأیید، درباره دامنه کار، مسئولیت حمل و شرایط ضمانت همان خدمت سؤال کنید و شرح توافق و رسید را نگه دارید. مشخصات حقوقی، نشانی و مسیر پیگیری در صفحات زیر آمده‌اند.</p>
      <LinkGrid links={[{ title: "هویت ثبتی و جواز فعالیت", href: "/licenses" }, { title: "تماس، نشانی و پیگیری خدمت", href: "/contact" }, { title: "تیم و معرفی مجموعه", href: "/about" }]} />
    </Section>
    <Section title="شبکه امدادی و زمان اعزام"><p>{businessFacts.networkSize} در {businessFacts.coverageSummary} فعال است. {businessFacts.dispatchTime}. برای تعیین دسترسی، نشانی دقیق، جهت حرکت و وضعیت خودرو را اعلام کنید؛ اعزام با رسیدن به محل یکسان نیست.</p><p>مجموعه با پشتوانه ۱۵ سال خدمات خودرویی و ۲۵ سال پیشینه واردات فعالیت می‌کند. خرید و فروش تضمینی ۲۴ ساعته، واردات و تأمین قطعات و استعلام‌ها نیز از مسیرهای مستقل سوپر اپلیکیشن در دسترس‌اند.</p><LinkGrid links={[{ title: "همه خدمات مجموعه", href: "/services" }, { title: "مجوزها و هویت مجموعه", href: "/licenses" }, { title: "استعلام و پرداخت خودرو", href: "/vehicle-inquiries" }]} /></Section>
    <Section id="online-help" title="راهنماهای تکمیلی امداد خودرو آنلاین">
      <p>برای تکمیل اطلاعات درخواست و پیگیری خدمت در سایت، راهنماهای مرتبط زیر را بخوانید. در صورت نبود اینترنت، پشتیبانی تلفنی جایگزین مسیر آنلاین است؛ در موقعیت خطرناک، ایمنی سرنشینان بر تکمیل فرم اولویت دارد.</p>
      <LinkGrid links={[...onlineRequestGuides.map(guide => ({ title: guide.title, href: guide.path })), ...roadsideCoordinationCluster.map(guide => ({ title: guide.title, href: guide.path })), ...onlineServiceCluster.map(guide => ({ title: guide.title, href: guide.path })), { title: "بررسی هویت امدادگر و مشخصات خدمت", href: "/guides/verify-roadside-provider" }, { title: "فاکتور و تحویل خودرو به خودروبر", href: "/blog/roadside-service-invoice-handover" }, { title: "راهنمای امداد خودرو در محل و جاده", href: "/امداد-خودرو" }, { title: "نصب اپلیکیشن امداد خودرو", href: "/app" }, { title: "راهنمای استفاده و پیگیری خدمات آنلاین", href: "/blog/online-roadside-assistance-request-guide" }, { title: "آمادگی پیش از دریافت امداد", href: "/blog/online-roadside-assistance-tehran-karaj-complete-guide" }, { title: "دریافت کمک بدون اینترنت", href: "/blog/roadside-help-without-internet" }]} />
    </Section>
    <Section id="online-app" title="دسترسی به خدمات امداد خودرو آنلاین از اپلیکیشن">
      <p>برای استفاده از امداد خودرو آنلاین، می‌توانید نسخه اندروید خودرو چاره را از فروشگاه‌های معرفی‌شده در بالای صفحه دریافت کنید. کاربران آیفون از وب‌اپلیکیشن در مرورگر استفاده می‌کنند و در صورت تمایل میان‌بر آن را به صفحه اصلی اضافه می‌کنند؛ این نسخه فایل نصب iOS نیست. مسیر نصب و ورود مشتریان با اپلیکیشن عضویت سفیران تفاوت دارد.</p>
      <p>اپلیکیشن امداد خودرو چاره، دسترسی به خدمات امدادی و حمل خودرو را در یک مسیر جمع می‌کند. از نسخه اندروید یا وب‌اپ وارد شوید و خدمت متناسب با نیاز خودرو را انتخاب کنید؛ هماهنگی تعمیر در محل یا حمل به تعمیرگاه بر اساس وضعیت خودرو انجام می‌شود.</p>
      <Link href="/app" data-app-entry="customer" className="inline-flex min-h-11 items-center font-bold text-brand-orange underline">دانلود اپلیکیشن امداد خودرو و راهنمای نسخه وب</Link>
    </Section>
    <nav aria-label="فهرست راهنمای جامع" className="site-container py-6"><h2 className="text-xl font-black text-ink">در این راهنمای جامع بخوانید</h2><ul className="mt-4 grid gap-3 md:grid-cols-2">{onlineReferenceGuide.map(section => <li key={section.id}><a className="font-bold text-brand-orange underline" href={`#reference-${section.id}`}>{section.title}</a></li>)}</ul><p className="mt-4 leading-8">برای شروع خدمت از فرم بالای همین صفحه استفاده کنید؛ بخش‌های زیر راهنمای انتخاب و هماهنگی هستند.</p></nav>
    <article aria-label="راهنمای تخصصی انتخاب و هماهنگی امداد آنلاین" data-online-reference>
      {onlineReferenceGuide.map(section => <Section key={section.id} id={`reference-${section.id}`} title={section.title}>{section.paragraphs.map((text, index) => <p key={index}>{text}</p>)}{section.detail && <><h3 className="font-black text-ink">{section.detail.title}</h3><p>{section.detail.text}</p></>}<p><Link className="font-bold text-brand-orange underline" href={section.link.href}>{section.link.title}</Link></p></Section>)}
    </article>

    <Section id="product-capabilities" title="قابلیت‌های معرفی‌شده خودرو چاره و منابع مطالعه">
      <h3 className="font-black text-ink">مسیر مشتری و شبکه همکاران</h3>
      <p><Link href="/guides/khodrochare-super-app-services" className="font-bold text-brand-orange underline">معرفی خدمات سوپر اپلیکیشن؛ قطعات دارای گارانتی، کارشناسی و طرح فروش تضمینی ۲۴ ساعته</Link></p>
      <p>خودرو چاره خدمات خودرو را در مسیر حساب مشتری در دسترس قرار می‌دهد. دریافت نسخه اندروید، دسترسی به وب‌اپ، ورود به حساب و شروع درخواست از مسیرهای معرفی‌شده سایت انجام می‌شود. امکانات قابل استفاده هر نسخه را در همان اپ ببینید؛ برای شناخت خدمات هوشمند و شرایط سازگاری خودرو، صفحه دستیار را مطالعه کنید. عضویت امدادگران در مسیر سفیران انجام می‌شود و از درخواست خدمت مشتریان جداست.</p>
      <p><Link href="/assistant" className="font-bold text-brand-orange underline">دستیار هوشمند و شرایط خدمات دیاگ</Link> · <Link href="/safir" className="font-bold text-brand-orange underline">معرفی مسیر همکاری سفیران</Link></p>
      <h3 className="font-black text-ink">مرجع فنی و آمادگی عمومی</h3>
      <p>برای مشخصات فنی و روش حمل، دفترچه رسمی همان مدل خودرو مرجع اصلی است. برای مطالعه عمومی درباره آماده‌سازی خودرو و لوازم همراه، <a href="https://www.ready.gov/car" className="font-bold text-brand-orange underline" rel="external">راهنمای Car Safety در Ready.gov</a> موضوعاتی مانند بررسی دوره‌ای باتری، ترمز، چراغ‌ها و کیت همراه را توضیح می‌دهد. این منبع آمریکایی است؛ مقررات، خدمات اضطراری و دستورهای مسئول مسیر در ایران را از مراجع محلی دنبال کنید. این راهنمای عمومی جای دستور سازنده و بررسی متخصص را نمی‌گیرد.</p>
    </Section>
    <StructuredData data={onlineSecurityServiceEntity()}/><Section id="online-request-security" title="راهنمای حفاظت از اطلاعات پیش از درخواست"><p>{onlineSecuritySummary}</p><Link className="font-bold underline" href="/blog/online-roadside-assistance-safe-request">امداد خودرو آنلاین امن؛ مسیر معتبر، اطلاعات شخصی و تأیید هزینه</Link></Section>
    <SafetyNote /><FinalContact title="برای شروع درخواست آماده‌اید؟" />
  </SubpageShell>;
}
