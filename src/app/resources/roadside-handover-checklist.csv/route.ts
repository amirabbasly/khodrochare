export const dynamic = "force-static";
export function GET() {
 const rows = [
  ["مرحله", "اطلاعات پیشنهادی", "یادداشت شخصی"],
  ["پیش از خدمت", "تاریخ؛ مدل و سال خودرو؛ شرح نشانه", ""],
  ["هماهنگی", "نام و راه تماس مسئول هماهنگی؛ نشانی ورودی", ""],
  ["برآورد", "واحد مبلغ؛ اعزام؛ اجرت؛ قطعه؛ شرایط بارگیری", ""],
  ["حمل", "مبدأ؛ مقصد؛ فرد پذیرنده؛ ساعت تحویل", ""],
  ["تحویل", "وضعیت خودرو؛ کلید؛ مدارک و وسایل همراه", ""],
  ["پایان خدمت", "شرح کار؛ مشخصات قطعه؛ رسید و راه پیگیری", ""],
 ];
 const csv = "\uFEFF" + rows.map(row=>row.map(cell=>`"${cell.replace(/"/g,'""')}"`).join(',')).join('\r\n');
 return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="khodrochare-roadside-checklist.csv"', "X-Robots-Tag": "noindex, follow", "Cache-Control": "public, max-age=3600" } });
}
