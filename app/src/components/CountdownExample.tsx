'use client';

import React, { useState } from 'react';
import Countdown from './Countdown';
import { useCountdown } from './useCountdown';

export default function CountdownExample() {
  // Exemplo 1: Usando o componente Countdown
  const targetDate = new Date('2026-12-31T23:59:59');

  // Exemplo 2: Usando o hook diretamente para mais controle
  const { timeLeft, isActive, start, pause, reset } = useCountdown({
    targetDate: new Date('2026-06-15T12:00:00'),
    onComplete: () => {
      console.log('Contagem concluída!');
      alert('O tempo acabou!');
    },
    autoStart: true,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Exemplo 1: Componente Simples */}
        <section className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Contagem para o Ano Novo 2027
          </h2>
          <Countdown 
            targetDate={targetDate}
            onComplete={() => alert('Feliz Ano Novo!')}
          />
        </section>

        {/* Exemplo 2: Hook com Controles */}
        <section className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Contagem Customizada com Controles
          </h2>
          
          <div className="mb-8">
            <div className="flex gap-4 justify-center items-center mb-6">
              <TimeCard value={timeLeft.days} label="Dias" />
              <span className="text-4xl font-bold text-gray-400">:</span>
              <TimeCard value={timeLeft.hours} label="Horas" />
              <span className="text-4xl font-bold text-gray-400">:</span>
              <TimeCard value={timeLeft.minutes} label="Minutos" />
              <span className="text-4xl font-bold text-gray-400">:</span>
              <TimeCard value={timeLeft.seconds} label="Segundos" />
            </div>

            {timeLeft.isExpired && (
              <p className="text-center text-2xl font-bold text-red-600">
                ⏰ Tempo Expirado!
              </p>
            )}
          </div>

          {/* Controles */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={isActive ? pause : start}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              {isActive ? '⏸ Pausar' : '▶️ Iniciar'}
            </button>
            <button
              onClick={reset}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              🔄 Resetar
            </button>
          </div>
        </section>

        {/* Exemplo 3: Múltiplas Contagens */}
        <section className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Múltiplos Eventos
          </h2>
          
          <div className="space-y-6">
            <EventCountdown
              title="🎂 Meu Aniversário"
              targetDate="2026-03-15T00:00:00"
            />
            <EventCountdown
              title="🎄 Natal 2026"
              targetDate="2026-12-25T00:00:00"
            />
            <EventCountdown
              title="🚀 Lançamento do Projeto"
              targetDate="2026-07-01T09:00:00"
            />
          </div>
        </section>

      </div>
    </div>
  );
}

// Componente auxiliar para cards de tempo
function TimeCard({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-xl p-6 min-w-[100px] text-center shadow-lg">
        <span className="text-5xl font-bold">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-sm text-gray-600 mt-3 font-semibold uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

// Componente para eventos individuais
function EventCountdown({ title, targetDate }: { title: string; targetDate: string }) {
  const { timeLeft } = useCountdown({ targetDate });

  return (
    <div className="border-l-4 border-purple-600 pl-4 py-2">
      <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>
      <div className="flex gap-3 text-center">
        <div>
          <p className="text-2xl font-bold text-purple-600">{timeLeft.days}</p>
          <p className="text-xs text-gray-600">dias</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-purple-600">{timeLeft.hours}</p>
          <p className="text-xs text-gray-600">hrs</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-purple-600">{timeLeft.minutes}</p>
          <p className="text-xs text-gray-600">min</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-purple-600">{timeLeft.seconds}</p>
          <p className="text-xs text-gray-600">seg</p>
        </div>
      </div>
    </div>
  );
}
