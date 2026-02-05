'use client'

import Countdown from './src/components/Countdown';

export default function Home() {
  return (
    <div className='w-full h-screen flex justify-center text-center items-center'>
      <div className='w-[75px] h-[75px]'>
        <Countdown 
          targetDate="2027-05-01T00:00:01"
          onComplete={() => alert('Feliz Ano Novo!')}
        />
      </div>
    </div>
  );
}
