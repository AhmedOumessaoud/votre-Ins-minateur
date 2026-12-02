import {siWhatsapp,siFacebook} from 'simple-icons';
import type {SVGProps} from 'react';
type IconProps=SVGProps<SVGSVGElement>&{size?:number};
export function WhatsAppIcon({size=22,...props}:IconProps){return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d={siWhatsapp.path}/></svg>}
export function FacebookIcon({size=24,...props}:IconProps){return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d={siFacebook.path}/></svg>}
