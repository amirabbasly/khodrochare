import Image from 'next/image';
import {tehranNeighborhoodDepth} from '@/content/tehran-neighborhood-depth';
import {Section,LinkGrid} from './landing-ui';
import {TehranServiceActions} from './tehran-service-actions';
export function TehranNeighborhoodGuide({path}:{path:string}){
 const slug=path.startsWith('/تهران/')?path.slice('/تهران/'.length):'';
 const guide=tehranNeighborhoodDepth[slug];if(!guide)return null;
 return <div data-tehran-neighborhood-guide={slug}><Section title="راهنمای تصویری اعلام نشانی و دسترسی"><figure><Image src={guide.image} alt={guide.alt} width={960} height={420} sizes="(max-width: 768px) 100vw, 960px" className="h-auto w-full rounded-xl"/><figcaption className="mt-3 text-xs leading-7">{guide.caption}</figcaption></figure></Section>{guide.sections.map(section=><Section key={section.title} title={section.title}><p>{section.body}</p></Section>)}<Section title="ادامه راهنمای همین درخواست"><LinkGrid links={guide.links}/></Section><TehranServiceActions/></div>;
}
