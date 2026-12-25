import {serviceDetailPath} from './service-detail-guides';
import {menuServices,serviceCategories} from './service-menu';
import {services} from './services';
import {serviceRequestKind} from '@/lib/website/service-catalog';

const guideOverrides:Record<string,string>={'create-listing':'/car-market/post-ad'};
export const publicServiceDirectory=menuServices.map(service=>{
 const path=guideOverrides[service.id]??service.guide??serviceDetailPath(service.id);
 const account=service.destination?.startsWith('/account')??false;
 const operational=!!serviceRequestKind(service.id)||['traffic-fines','license-points','car-market','create-listing','car-imports','special-parts','parts-store'].includes(service.id);
 return {...service,path,action:service.destination??'/online/'+service.id,state:account?'account':operational?'form':'information',stateLabel:account?'حساب و سوابق؛ وضعیت خدمت در همان مسیر':operational?'مسیر ثبت یا مشاهده در سایت':'معرفی و بررسی وضعیت دسترسی آنلاین'};
});
export const additionalServiceGuides=services.filter(service=>!publicServiceDirectory.some(item=>item.path==='/services/'+service.slug));
export {serviceCategories};
