/** Existing canonical service owners; do not generate service × neighborhood doorway URLs. */
export const tehranServiceNavigation = [
 {slug:'roadside-assistance',path:'/تهران/امداد-خودرو',title:'بررسی خرابی نامشخص در تهران',description:'از نشانه شروع کنید؛ تشخیص قطعه پیش‌شرط درخواست نیست.'},
 {slug:'tow-truck',path:'/تهران/یدک-کش',title:'یدک‌کش تهران و انتخاب روش حمل',description:'نوع گیربکس، محور محرک، چرخ‌ها و مقصد را بررسی کنید.'},
 {slug:'flatbed-carrier',path:'/تهران/خودروبر',title:'خودروبر کفی تهران',description:'بارگیری، ارتفاع ورودی و خروج از پارکینگ را جدا هماهنگ کنید.'},
 {slug:'mobile-mechanic',path:'/تهران/مکانیک-سیار',title:'مکانیک سیار تهران',description:'دامنه تعمیر در محل را از کار نیازمند تعمیرگاه جدا کنید.'},
 {slug:'battery-replacement',path:'/تهران/باتری-خودرو',title:'تست و تعویض باتری در تهران',description:'روشن‌نشدن همیشه به معنی نیاز به باتری نو نیست.'},
 {slug:'flat-tire',path:'/تهران/پنچرگیری-سیار',title:'پنچرگیری سیار تهران',description:'وجود زاپاس و ایمنی فضای تعویض چرخ را مشخص کنید.'},
 {slug:'mobile-diagnostics',path:'/تهران/دیاگ-سیار',title:'دیاگ سیار تهران',description:'گزارش خطا را از تشخیص قطعی و تعمیر جدا بخواهید.'},
] as const;

/** Only adjacent decisions, not an all-to-all keyword block on every service. */
export const tehranAdjacentServices: Record<string, readonly string[]> = {
 'roadside-assistance':['mobile-mechanic','battery-replacement','mobile-diagnostics'],
 'tow-truck':['flatbed-carrier','roadside-assistance'],
 'flatbed-carrier':['tow-truck','roadside-assistance'],
 'mobile-mechanic':['mobile-diagnostics','flatbed-carrier'],
 'battery-replacement':['mobile-diagnostics','roadside-assistance'],
 'flat-tire':['tow-truck','flatbed-carrier'],
 'mobile-diagnostics':['mobile-mechanic','battery-replacement'],
 'mobile-carwash':[],
 'fuel-delivery':['roadside-assistance'],
};
export function adjacentTehranServices(slug:string){
 const targets=tehranAdjacentServices[slug]??[];
 return targets.map(target=>tehranServiceNavigation.find(item=>item.slug===target)!).filter(Boolean);
}
