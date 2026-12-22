import Image from 'next/image';
import {tehranEditorialVisuals,type TehranVisualName} from '@/content/tehran-editorial-visuals';
import {Section} from './landing-ui';

/** Below-the-fold editorial art only: never a replacement for a landing hero or proof of a job. */
export function TehranEditorialFigure({name}:{name:TehranVisualName}) {
 const image=tehranEditorialVisuals[name];
 return <Section title={image.title}><figure data-tehran-visual={name}><Image src={'/images/tehran-guides/'+image.file+'.webp'} alt={image.alt} width={1376} height={768} loading="lazy" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1100px" className="h-auto w-full rounded-xl"/><figcaption className="mt-3 text-xs leading-7">{image.caption}</figcaption></figure><p>{image.body}</p></Section>;
}
