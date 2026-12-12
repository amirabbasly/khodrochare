export function publicStoreImage(imageUrl:string|null|undefined){
 if(!imageUrl||!/^\/api\/v1\/store\/images\/[a-f0-9-]{36}\.webp$/.test(imageUrl))return null;
 return `/api/customer${imageUrl}`;
}
