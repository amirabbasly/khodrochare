import {menuServices} from './service-menu';
import {services} from './services';
export const websiteServiceEntries=[...menuServices.map(s=>({slug:s.id,title:s.title,description:s.description})),...services.filter(s=>!menuServices.some(m=>m.id===s.slug)).map(s=>({slug:s.slug,title:s.shortTitle,description:s.summary})),{slug:'price-search',title:'جستجوی قیمت قطعات',description:'بررسی امکان مقایسه قیمت قطعات از منابع فعال.'}];
