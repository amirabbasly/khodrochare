import {TehranEditorialFigure} from './tehran-editorial-figure';
import {districtVisual} from '@/content/tehran-editorial-visuals';
import Link from 'next/link';
import {districtDecisions} from '@/content/tehran-district-decisions';
import {Section, LinkGrid} from './landing-ui';

export function DistrictDecisionGuide({id}:{id:string}) {
 const guide=districtDecisions[id];
 if(!guide)return null;
 return <div data-district-decision={id}><TehranEditorialFigure name={districtVisual(id)}/>
  <Section title={guide.situation}><p className="font-bold">موقعیت آموزشی برای تصمیم‌گیری؛ نه گزارش مأموریت انجام‌شده یا وعده تعمیر.</p><h3 className="font-black text-ink">چه اطلاعاتی قبل از اعزام لازم است؟</h3><p>{guide.report}</p><h3 className="font-black text-ink">چه چیزی انتخاب تعمیر یا حمل را تغییر می‌دهد؟</h3><p>{guide.decision}</p></Section>
  <Section title="مقایسه مسیرهای خدمت؛ نام وسیله به‌تنهایی کافی نیست"><div className="overflow-x-auto"><table className="w-full table-fixed text-right text-xs sm:text-sm"><caption className="sr-only">تفاوت بررسی در محل، خروج از پارکینگ و حمل تا مقصد</caption><thead><tr>{['مرحله','معیار بررسی','پیش از تأیید بپرسید'].map(text=><th key={text} scope="col" className="p-2 align-top sm:p-3">{text}</th>)}</tr></thead><tbody>{[
   ['بررسی در محل','فضای کار، نشانه خرابی و امکان تست','هزینه حضور بدون تعمیر و خروجی بررسی چیست؟'],
   ['خروج از محل دشوار','طبقه، رمپ، ارتفاع و چرخ قفل','تجهیزات خروج و محل بارگیری کجاست؟'],
   ['حمل تا مقصد','دستور حمل همان مدل، وزن و وضعیت محور','کرایه مسیر، بارگیری، انتظار و تخلیه شامل چیست؟'],
  ].map(row=><tr key={row[0]} className="border-t border-slate-200"><th scope="row" className="p-2 align-top sm:p-3">{row[0]}</th>{row.slice(1).map(text=><td key={text} className="p-2 align-top sm:p-3">{text}</td>)}</tr>)}</tbody></table></div><p>کفی، چرخ‌گیر، اسکیت و وینچ کارکرد یکسان ندارند. صرف نام تجهیزات یا مسافت کوتاه، سازگاری روش با خودرو را تأیید نمی‌کند. انتخاب نهایی به دفترچه همان مدل و ارزیابی متخصص از خودرو و محیط وابسته است.</p></Section>
  <TehranEditorialFigure name="inspection"/>
  <Section title="برآورد قابل مقایسه و تحویل قابل پیگیری"><p>دو مبلغ را فقط با مبدأ، مقصد، مدل خودرو، وضعیت چرخ و دامنه کار یکسان مقایسه کنید. پیش از تأیید، هزینه حضور، اجرت، قطعه، عملیات خروج، بارگیری و حمل را تفکیک کنید. اگر وضعیت واقعی با شرح اولیه فرق داشت، دلیل و مبلغ مرحله تازه باید قبل از انجام روشن شود؛ این صفحه نرخ قطعی یا تعرفه رسمی صادر نمی‌کند.</p><p>در محل امن، وضعیت ظاهری خودرو، کلید و اقلام تحویلی را ثبت کنید. نام مقصد و تحویل‌گیرنده، شرح کار و رسید را نگه دارید. عکس را فقط بدون قرارگرفتن در مسیر عبور بگیرید. برای پیگیری، شماره درخواست و شرح اختلاف کافی است؛ رمز بانکی و کد تأیید را در اختیار افراد نگذارید.</p><LinkGrid links={[{title:'محاسبه و مقایسه اجزای قیمت',href:'/pricing'},{title:'مشخصات حقوقی و مجوز مجموعه',href:'/licenses'},{title:'پشتیبانی و ثبت شکایت',href:'/support'}]}/><p>برای خرابی نامشخص از <Link href="/online/roadside-assistance" className="font-bold underline">درخواست بررسی در محل</Link> شروع کنید؛ اگر نیاز به حمل مشخص است، <Link href="/online/flatbed-carrier" className="font-bold underline">درخواست خودروبر</Link> را با شرایط دسترسی تکمیل کنید. ثبت فرم به معنی تأیید اعزام یا روش حمل نیست.</p></Section>
 </div>;
}
