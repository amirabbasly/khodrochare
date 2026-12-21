export type RequestKind='repair'|'towing'|'carwash'|'maintenance'|'inspection';
export const requestKinds:Record<string,RequestKind>={
 'roadside-assistance':'repair','mobile-mechanic':'repair','battery-replacement':'repair','jump-start':'repair','vehicle-access':'repair','fuel-delivery':'repair','flat-tire':'repair','mobile-diagnostics':'repair',
 'tow-truck':'towing','flatbed-carrier':'towing','vehicle-transport':'towing','mobile-carwash':'carwash','pre-trip-check':'inspection','periodic-service':'maintenance','vehicle-inspection':'inspection',
};
export const onsiteKinds:Partial<Record<RequestKind,string>>={carwash:'MOBILE_CARWASH',maintenance:'PERIODIC_SERVICE',inspection:'INSPECTION'};
export function serviceRequestKind(slug:string){return requestKinds[slug]??null;}
export const uuidPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const requestStatuses:Record<string,string>={AWAITING_RESERVATION:'در انتظار پرداخت ورودی',PENDING:'در انتظار پذیرش',ACCEPTED:'پذیرفته شده',EN_ROUTE:'امدادگر در مسیر',ARRIVED:'امدادگر در محل',IN_PROGRESS:'در حال انجام',COMPLETED:'پایان خدمت',CANCELLED:'لغو شده',EXPIRED:'مهلت درخواست پایان یافته',AWAITING_PAYMENT:'در انتظار تسویه'};
export function validPoint(v:unknown){if(!v||typeof v!=='object')return false;const p=v as Record<string,unknown>;return Object.keys(p).every(k=>['latitude','longitude'].includes(k))&&typeof p.latitude==='number'&&typeof p.longitude==='number'&&Number.isFinite(p.latitude)&&Number.isFinite(p.longitude)&&p.latitude>=-90&&p.latitude<=90&&p.longitude>=-180&&p.longitude<=180;}
/** Mirrors only the audited customer request contract. Unknown fields fail closed. */
export function validServiceRequest(kind:RequestKind,b:Record<string,unknown>){
 const allowed=['vehicleName','vehiclePlate','vehicleModelId','origin',...(kind==='towing'?['destination','transportKind','heavyTraffic','rainOrSnow','hasExtraLoad']:['problem']),...(onsiteKinds[kind]?['vehicleClass','options','tariffVersion']:[])];
 if(Object.keys(b).some(k=>!allowed.includes(k))||typeof b.vehicleName!=='string'||b.vehicleName.trim().length<2||b.vehicleName.length>100||typeof b.vehiclePlate!=='string'||b.vehiclePlate.length<4||b.vehiclePlate.length>30||!validPoint(b.origin))return false;
 if(b.vehicleModelId!==undefined&&(typeof b.vehicleModelId!=='string'||!b.vehicleModelId.length||b.vehicleModelId.length>80))return false;
 if(kind==='towing')return validPoint(b.destination)&&['NISSAN','FLATBED'].includes(String(b.transportKind))&&['heavyTraffic','rainOrSnow','hasExtraLoad'].every(k=>typeof b[k]==='boolean');
 if(typeof b.problem!=='string'||b.problem.length>2000||(!onsiteKinds[kind]&&b.problem.trim().length<3))return false;
 if(onsiteKinds[kind])return ['HATCHBACK','SEDAN','SUV'].includes(String(b.vehicleClass))&&typeof b.tariffVersion==='string'&&b.tariffVersion.length>0&&b.tariffVersion.length<=100&&Array.isArray(b.options)&&b.options.length>0&&b.options.length<=12&&b.options.every(x=>typeof x==='string'&&x.length>0&&x.length<=40)&&new Set(b.options).size===b.options.length;
 return true;
}
