'use client';
import { useEffect, useMemo, useState } from 'react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { CarouselPagination } from '@/components/carousel-pagination';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { CheckoutCard } from './bershka-checkout-card';
import { type StoryId } from './bershka-checkout-stories';
import styles from './bershka-checkout-card.module.css';
import { SectionHead } from '@/components/site/section';

const ids: StoryId[] = ['start', 'bags', 'tax', 'tags'];

export function BershkaIssueRail({bare=false}:{bare?:boolean}={}){
 const [api,setApi]=useState<CarouselApi>();
 const [active,setActive]=useState(0);
 useEffect(()=>{
  if(!api)return;
  const sync=()=>setActive(api.selectedScrollSnap());
  sync();api.on('select',sync);api.on('reInit',sync);
  return()=>{api.off('select',sync);api.off('reInit',sync);};
 },[api]);
 const plugins=useMemo(()=>[WheelGesturesPlugin({forceWheelAxis:'x'})],[]);
 const rail = <Carousel setApi={setApi} plugins={plugins}
       opts={{align: 'start', containScroll: false, slidesToScroll: 1}}
       className="bj-issue-carousel" aria-label="Small checkout frustrations">
       <CarouselContent className="bj-issue-track">
         {ids.map((id, index) => (
           <CarouselItem key={id} className={styles.slide}>
             <CheckoutCard id={id} active={index === active} onActivate={() => api?.scrollTo(index)}/>
           </CarouselItem>
         ))}
       </CarouselContent>
       <CarouselPagination api={api} label="Checkout examples"/>
     </Carousel>;
 if (bare) return <div className="bj-issues bj-static-issues">{rail}</div>;
 return (
   <section className="section bj-issues bj-static-issues" id="design-details" tabIndex={-1} aria-labelledby="issues-title">
     <div className="container"><SectionHead id="issues-title" title="More interactions that added friction."
       lede="Four smaller moments, each played back in the original and then the redesign."/></div>
     {rail}
   </section>
 );
}
