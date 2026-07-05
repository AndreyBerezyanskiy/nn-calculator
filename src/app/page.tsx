"use client";

import Image from "next/image";
import { FormEvent, useRef, useState } from "react";
import { calculateCapital } from "@/lib/calculator";
import type { CalculatorInput } from "@/types/calculator";

const initialFormInput = {
  currentCapital: "0",
  monthlyInvestment: "300",
  monthlyPassiveIncome: "1000",
  annualReturnPercent: "10",
};

const advisorFacts = [
  "понад 1000 сімей отримали консультації;",
  "понад 100 клієнтів у супроводі;",
  "авторка фінансових програм та персональних розборів;",
  "допомагаю створювати капітал через системне інвестування;",
  "не обіцяю швидке збагачення, допомагаю будувати фінансову систему.",
];

export default function Home() {
  const [input, setInput] = useState(initialFormInput);
  const [showResult, setShowResult] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const calculatorInput: CalculatorInput = {
    currentCapital: toNumber(input.currentCapital),
    monthlyInvestment: toNumber(input.monthlyInvestment),
    monthlyPassiveIncome: toNumber(input.monthlyPassiveIncome),
    annualReturnPercent: toNumber(input.annualReturnPercent),
  };
  const result = calculateCapital(calculatorInput);

  function updateInput(name: keyof CalculatorInput, value: string) {
    setInput((current) => ({
      ...current,
      [name]: normalizeNumberInput(value),
    }));
  }

  function showCalculation() {
    setShowResult(true);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    showCalculation();
  }

  return (
    <main className="min-h-screen bg-[#07111f] px-4 py-5 text-white sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl rounded-[28px] border border-white/10 bg-[#0b1422] px-5 py-8 shadow-2xl shadow-black/30 sm:rounded-[36px] sm:px-10 lg:px-14 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_220px] lg:items-start">
          <div>
            <p className="inline-flex rounded-full bg-[#10313a] px-5 py-2 text-sm font-bold text-[#39d6c0] sm:text-base">
              NA Capital • Калькулятор фінансової цілі
            </p>

            <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-normal text-[#f7f8fb] sm:text-5xl lg:text-6xl">
              Визначте, який капітал потрібен саме вам
            </h1>

            <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300 sm:text-2xl sm:leading-10">
              Більшість людей інвестують без розуміння, до якої суми вони реально рухаються. <br />

Цей калькулятор допоможе за кілька хвилин побачити вашу особисту фінансову ціль.
            </p>

            <div className="mt-7 rounded-2xl border border-[#d6b84d]/25 bg-[#1d2527] p-5 text-lg font-bold leading-8 text-[#d8b948]">
              Не просто про красиві цифри.
Про чіткий план, реальний капітал і фінансову свободу, яка працює саме для вас
            </div>
          </div>

          <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border-2 border-[#9b873d] bg-slate-900 lg:mt-28 lg:h-44 lg:w-44">
            <Image
              src="/financial-advisor.jpg"
              alt="Фінансова консультантка NN Capital"
              width={320}
              height={320}
              priority
              className="h-full w-full object-cover object-[center_12%]"
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <NumberField
            label="Яку суму заощаджень вже маєте сьогодні ($)"
            value={input.currentCapital}
            onChange={(value) => updateInput("currentCapital", value)}
          />
          <NumberField
            label="Яку суму готові відкладати на інвестиції щомісяця ($)"
            value={input.monthlyInvestment}
            onChange={(value) => updateInput("monthlyInvestment", value)}
          />
          <NumberField
            label="Який розмір пасивного доходу плануєте у місяць ($)"
            value={input.monthlyPassiveIncome}
            onChange={(value) => updateInput("monthlyPassiveIncome", value)}
          />
          <NumberField
            label="Який намір дохідності на рік, усереднене значення (%)"
            value={input.annualReturnPercent}
            onChange={(value) => updateInput("annualReturnPercent", value)}
          />

          <button
            type="button"
            onClick={showCalculation}
            className="mt-4 w-full rounded-2xl bg-[#d8b948] px-6 py-6 text-xl font-bold text-[#07111f] transition hover:bg-[#efcf5a] focus:outline-none focus:ring-4 focus:ring-[#39d6c0]/70 sm:text-2xl"
          >
            Дізнатися свою цифру
          </button>
        </form>

        {showResult && (
          <section ref={resultRef} className="scroll-mt-6 mt-9">
            <h2 className="text-3xl font-bold leading-tight text-[#d8b948]">
              Орієнтовний розрахунок вашого капіталу
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <ResultCard title="Необхідна сума капіталу" value={formatMoney(result.requiredCapital)} />
              <ResultCard title="Поточний капітал" value={formatMoney(result.currentCapital)} />
              <ResultCard title="Не вистачає" value={formatMoney(result.missingCapital)} />
              <ResultCard title="Орієнтовний термін" value={formatTerm(result.monthsToGoal)} />
            </div>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Розрахунок базується на моделі орієнтовного пасивного доходу з
              частковим використанням доходу та капіталу.
            </p>
          </section>
        )}
      </section>

      {/* #TODO: переписати текст CTA-блоку та знову показати секцію. */}
      {showResult && false && (
        <>
          <section className="mx-auto mt-8 max-w-6xl rounded-[28px] border border-white/10 bg-[#121d2d] px-5 py-8 sm:px-10 lg:px-14">
            <h2 className="text-3xl font-bold leading-tight text-[#d8b948] sm:text-4xl">
              Ваш розрахунок — це лише перший крок
            </h2>
            <p className="mt-5 max-w-5xl text-lg leading-8 text-slate-300 sm:text-2xl sm:leading-10">
              Тепер важливо зрозуміти, як ці цифри застосувати саме до вашої
              ситуації: доходу, сім’ї, цілей, ризик-профілю та реального
              горизонту інвестування.
            </p>

            <h3 className="mt-9 text-3xl font-bold text-[#d8b948]">
              Що ви отримаєте на персональному розборі?
            </h3>
            <ul className="mt-5 space-y-4 text-lg leading-8 text-slate-100 sm:text-xl">
              <li>✓ визначимо вашу поточну фінансову точку А</li>
              <li>✓ порахуємо потрібний капітал саме під ваші цілі</li>
              <li>✓ покажемо можливий щомісячний внесок</li>
              <li>✓ сформуємо маршрут до фінансової свободи</li>
            </ul>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-8 w-full rounded-2xl bg-[#38d0b8] px-6 py-6 text-xl font-bold text-[#07111f] transition hover:bg-[#49e2cb] focus:outline-none focus:ring-4 focus:ring-[#d8b948]/60 sm:text-2xl"
            >
              Записатися на безкоштовний персональний розбір
            </button>

            <p className="mt-5 text-base leading-7 text-slate-400">
              Розбір не є інвестиційною рекомендацією. Це освітній фінансовий
              аналіз вашої ситуації.
            </p>
          </section>

          {/* #TODO: переписати текст блоку про фінансову консультантку та знову показати секцію. */}
          <section className="mx-auto mt-8 grid max-w-6xl gap-8 rounded-[28px] border border-white/10 bg-[#121d2d] px-5 py-8 sm:px-10 lg:grid-cols-[360px_1fr] lg:px-14">
            <Image
              src="/financial-advisor.jpg"
              alt="Фінансова консультантка NN Capital"
              width={720}
              height={900}
              className="h-[420px] w-full rounded-3xl object-cover object-[center_10%] sm:h-[520px] lg:h-full lg:max-h-[520px]"
            />

            <div>
              <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
                Хто допоможе побудувати ваш фінансовий маршрут
              </h2>
              <p className="mt-5 text-3xl font-bold text-[#d8b948]">
                Фінансова консультантка NN Capital
              </p>
              <p className="mt-5 text-xl leading-9 text-slate-300">
                Консультантка з досвідом у сфері особистих фінансів,
                інвестування та створення капіталу.
              </p>
              <ul className="mt-5 list-disc space-y-3 pl-6 text-lg leading-8 text-slate-100">
                {advisorFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {isModalOpen && <LeadModal onClose={() => setIsModalOpen(false)} />}
    </main>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xl leading-8 text-slate-100">{label}</span>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-3 h-16 w-full rounded-2xl border border-white/10 bg-[#07111f] px-5 text-2xl text-white outline-none transition placeholder:text-slate-500 focus:border-[#38d0b8] focus:ring-4 focus:ring-[#38d0b8]/15"
      />
    </label>
  );
}

function ResultCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-3xl border border-[#38d0b8]/25 bg-[#0d2a31] p-6">
      <p className="text-lg text-slate-400">{title}</p>
      <p className="mt-3 text-4xl font-bold text-white">{value}</p>
    </div>
  );
}

function LeadModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-6">
      <div className="w-full max-w-3xl rounded-[28px] border border-[#d8b948]/30 bg-[#0b1422] p-6 shadow-2xl sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-4xl font-bold leading-tight text-[#d8b948] sm:text-5xl">
              Запис на безкоштовний персональний розбір
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Залиште контакти, і ми зв’яжемося з вами, щоб уточнити ситуацію
              та підібрати зручний час.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити форму"
            className="h-11 w-11 shrink-0 rounded-full border border-white/15 text-2xl text-white hover:bg-white/10"
          >
            ×
          </button>
        </div>

        <form onSubmit={(event) => event.preventDefault()} className="mt-8 space-y-6">
          <TextField label="Ваше ім’я та прізвище" placeholder="Ім’я та прізвище" />
          <TextField label="Ваш телефон" placeholder="+380 (00) 000-00-00" />
          <TextField label="Telegram / Viber для зв’язку" placeholder="Telegram / Viber" />

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#63d5bd] px-6 py-5 text-xl font-bold text-[#07111f] transition hover:bg-[#75e6ce]"
          >
            Залишити заявку
          </button>
        </form>

        <p className="mt-7 text-center text-lg text-slate-300">
          Це безкоштовно і ні до чого вас не зобов’язує
        </p>
      </div>
    </div>
  );
}

function TextField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="text-xl text-slate-100">{label}</span>
      <input
        type="text"
        placeholder={placeholder}
        className="mt-3 h-16 w-full rounded-2xl border border-white/10 bg-[#07111f] px-5 text-xl text-white outline-none transition placeholder:text-slate-500 focus:border-[#38d0b8] focus:ring-4 focus:ring-[#38d0b8]/15"
      />
    </label>
  );
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatTerm(months: number | null) {
  if (months === null) {
    return "потрібен внесок";
  }

  const years = Math.floor(months / 12);
  const restMonths = months % 12;

  if (years === 0) {
    return `${restMonths} міс.`;
  }

  if (restMonths === 0) {
    return `${years} ${formatYearsWord(years)}`;
  }

  return `${years} ${formatYearsWord(years)} ${restMonths} міс.`;
}

function formatYearsWord(years: number) {
  const lastDigit = years % 10;
  const lastTwoDigits = years % 100;

  if (lastDigit === 1 && lastTwoDigits !== 11) {
    return "рік";
  }

  if ([2, 3, 4].includes(lastDigit) && ![12, 13, 14].includes(lastTwoDigits)) {
    return "роки";
  }

  return "років";
}

function normalizeNumberInput(value: string) {
  const digitsOnly = value.replace(/\D/g, "");

  if (digitsOnly === "") {
    return "";
  }

  return digitsOnly.replace(/^0+(?=\d)/, "");
}

function toNumber(value: string) {
  return Number(value) || 0;
}
