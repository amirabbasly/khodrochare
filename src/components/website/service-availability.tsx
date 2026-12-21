import {WebsiteFormHeading} from './service-form-icon';
import './website-services.css';
/** Match the app's pending state; never substitute an unrelated support form for an order. */
export function WebsiteServiceAvailability({title}:{slug:string;title:string;description:string}){
 return <section className="website-services web-pending-service"><div className="website-service-card"><WebsiteFormHeading title={title} icon="calendar"/><div className="web-pending-message" role="status"><h2>در حال تکمیل</h2><p>این بخش در حال تکمیل است و به زودی فعال می‌شود.</p></div></div></section>;
}
