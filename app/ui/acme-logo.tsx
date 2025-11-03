import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { lusitana } from './fonts';
import Image from 'next/image';

export default function AcmeLogo({ className = 'w-50 h-50' }: { className?: string }) {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center leading-none text-white min-h-[100px]`}
    >
      <Image 
        src="/juwaralogo.png" 
        alt="Juwara Solutions Logo" 
        width={100} 
        height={100}
        className={`rounded-full${className ? ' juwara-logo ' + className : ''}`}
        loading="eager"
        priority
      />
  
    </div>
  );
}
