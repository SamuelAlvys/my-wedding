'use client'

import Countdown from './src/components/Countdown';

export default function Home() {
  return (
    <div className='w-full h-screen flex justify-center text-center items-center'>
      <div className='flex flex-col gap-4 w-[300px] h-[120px]'>
        <div className='w-'> 
          <h1 className='text-lg'>Samuel e Mônica</h1>
        </div>
        <Countdown 
          targetDate="2027-05-01T00:00:01"
          onComplete={() => alert('Nosso Grande Dia!')}
        />
      </div>
    </div>
  );
}
