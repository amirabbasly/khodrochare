import {absoluteUrl} from './metadata';
import {webPageSchema,serviceSchema} from './schemas';
import {persianServiceRoutes} from './internal-links';

type LandingEntityInput={path:string;title:string;description:string;area?:string;areaType?:'City'|'AdministrativeArea'|'Place';collection?:boolean;image?:string};
/** Link existing entities, without inventing offices, prices, reviews or new offers. */
export function landingEntities({path,title,description,area,areaType,collection,image}:LandingEntityInput){
 const page=webPageSchema({type:collection?'CollectionPage':'WebPage',path,name:title,description,breadcrumb:true,image});
 if(!area)return {page,service:null};
 const slug=decodeURIComponent(path).split('/').filter(Boolean).at(-1);
 const route=persianServiceRoutes.find(item=>item.slug===slug||item.serviceSlug===slug);
 const category=route?.serviceSlug==='mobile-carwash'?'کارواش خودرو':route?.serviceSlug==='fuel-delivery'?'سوخت‌رسانی اضطراری':'امداد خودرو';
 const service={...serviceSchema({name:title,description,path,area,areaType,image}),category,mainEntityOfPage:{'@id':absoluteUrl(path)+'#webpage'}};
 return {page:{...page,mainEntity:{'@id':service['@id']}},service};
}
