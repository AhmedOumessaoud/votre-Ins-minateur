import {BookOpen,ChartNoAxesCombined,Settings,Target} from 'lucide-react';
import {WhatsAppIcon} from './BrandIcons';
import {config,type Pair} from './data';
import './book-reference.css';

export default function BookSection({ar,id,onPurchase}:{ar:boolean;id:string;onPurchase:()=>void}){
 const t=(p:Pair)=>p[ar?0:1];
 return <section id={id} className="book-reference" dir={ar?'rtl':'ltr'}>
  <svg className="book-wave book-wave-top" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1000V9Q650 59 0 17Z" fill="#e4f2d7"/><path d="M0 0H1000V3Q500 41 0 7Z" fill="#f7fbf3"/></svg>
  <div className="book-reference-inner">
   <div className="book-reference-visual"><img src={config.bookCover} alt={t(['كتاب دليل الملقح المحترف بغلاف أزرق وتجليد حلزوني','Guide de l’Inséminateur Professionnel, couverture bleue et reliure spirale'])} loading="lazy"/></div>
   <div className="book-reference-copy" dir={ar?'rtl':'ltr'}>
    <h2><BookOpen aria-hidden="true"/><span>{t(['دليل الملقح المحترف','Guide de l’Inséminateur Professionnel'])}</span></h2>
    {ar&&<h3>Guide de l’Inséminateur Professionnel</h3>}
    <p>{t(['دليل عملي شامل يساعد الملقحين والمربين على إتقان التلقيح الاصطناعي وتحسين أداء القطيع.','Un guide pratique destiné aux inséminateurs et aux éleveurs, pour développer leurs connaissances en insémination artificielle et en accompagnement du troupeau.'])}</p>
    <div className="book-reference-features">
     <div><Target/><span>{t(['خطوات واضحة ومبسطة','Des étapes claires et simples'])}</span></div>
     <div><span className="book-gears" aria-hidden="true"><Settings/><Settings/></span><span>{t(['إرشادات تطبيقية','Des conseils pratiques'])}</span></div>
     <div><ChartNoAxesCombined/><span>{t(['تحسين إنتاجية القطيع','Accompagner la productivité'])}</span></div>
    </div>
    <button className="book-reference-buy" onClick={onPurchase}><WhatsAppIcon/><span>{t(['شراء الدليل عبر الواتساب','Commander le guide sur WhatsApp'])}</span></button>
   </div>
  </div>
  <small className="book-reference-note">{t(['غلاف توضيحي مولّد • الثمن والتوصيل عند الطلب','Couverture illustrative générée • prix et livraison sur demande'])}</small>
  <svg className="book-wave book-wave-bottom" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18Q220 140 1000 42V100H0Z" fill="#e5f2d5"/><path d="M0 45Q300 135 1000 68V100H0Z" fill="#cbe69f"/><path d="M0 67Q260 125 1000 81V100H0Z" fill="#f8fbf5"/></svg>
 </section>;
}
