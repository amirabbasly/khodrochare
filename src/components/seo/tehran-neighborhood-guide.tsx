import {TehranEditorialFigure} from './tehran-editorial-figure';
import {neighborhoodVisual} from '@/content/tehran-editorial-visuals';
import Image from 'next/image';
import {tehranNeighborhoodDepth} from '@/content/tehran-neighborhood-depth';
import {Section,LinkGrid} from './landing-ui';
import {TehranServiceActions} from './tehran-service-actions';
export function TehranNeighborhoodGuide({path}:{path:string}){
 const slug=path.startsWith('/تهران/')?path.slice('/تهران/'.length):'';
 const guide=tehranNeighborhoodDepth[slug];const visual=neighborhoodVisual(slug);if(!guide)return visual?<><TehranEditorialFigure name={visual}/><TehranEditorialFigure name="inspection"/></>:null;
 return <div data-tehran-neighborhood-guide={slug}><Section title="راهنمای تصویری اعلام نشانی و دسترسی"><figure><Image src={guide.image} alt={guide.alt} width={960} height={420} sizes="(max-width: 768px) 100vw, 960px" className="h-auto w-full rounded-xl"/><figcaption className="mt-3 text-xs leading-7">{guide.caption}</figcaption></figure></Section>{visual&&<TehranEditorialFigure name={visual}/>}{guide.sections.map((section,index)=><div key={section.title}><Section title={section.title}><p>{section.body}</p></Section>{index===1&&<TehranEditorialFigure name="inspection"/>}</div>)}<Section title="ادامه راهنمای همین درخواست"><LinkGrid links={guide.links}/></Section><TehranServiceActions/></div>;
}
