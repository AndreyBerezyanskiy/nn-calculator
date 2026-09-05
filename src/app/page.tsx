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
    <main className="min-h-screen bg-[#f2ebde] px-4 py-5 text-[#26331f] sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl rounded-[28px] border border-[#7b7f55]/45 bg-[#f7f0e4] px-5 py-8 shadow-2xl shadow-[#7b6a4e]/20 sm:rounded-[34px] sm:px-10 lg:px-14 lg:py-12">
        <div className="mb-8 flex items-center gap-4 text-[#7b7f55]">
          <span className="h-px flex-1 bg-[#7b7f55]/45" />
          <span className="text-2xl">•</span>
          <span className="text-3xl leading-none">⌁</span>
          <span className="text-2xl">•</span>
          <span className="h-px flex-1 bg-[#7b7f55]/45" />
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_220px] lg:items-start">
          <div>
            <p className="inline-flex rounded-xl bg-[#2f3d25] px-5 py-2 text-sm font-bold text-[#f7f0e4] shadow-sm sm:text-base">
              NA Capital • Калькулятор фінансової цілі
            </p>

            <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-normal text-[#26331f] sm:text-5xl lg:text-6xl">
              Визначте, який капітал потрібен саме вам
            </h1>

            <p className="mt-6 max-w-4xl text-lg leading-8 text-[#4e5943] sm:text-2xl sm:leading-10">
              Більшість людей інвестують без розуміння, до якої суми вони реально рухаються. <br />

Цей калькулятор допоможе за кілька хвилин побачити вашу особисту фінансову ціль.
            </p>

            <div className="mt-7 rounded-2xl border border-[#9a9b71]/45 bg-[#ece5d4] p-5 text-lg font-bold leading-8 text-[#4c5b31]">
              Не просто про красиві цифри.
Про чіткий план, реальний капітал і фінансову свободу, яка працює саме для вас
            </div>
          </div>

          <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border-2 border-[#7b7f55] bg-[#e4dcc9] shadow-lg shadow-[#7b6a4e]/20 lg:mt-28 lg:h-44 lg:w-44">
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
            className="mt-4 w-full rounded-2xl bg-[#2f3d25] px-6 py-6 text-xl font-bold text-[#f7f0e4] transition hover:bg-[#445834] focus:outline-none focus:ring-4 focus:ring-[#9a9b71]/60 sm:text-2xl"
          >
            Дізнатися свою цифру
          </button>
        </form>

        {showResult && (
          <section ref={resultRef} className="scroll-mt-6 mt-9">
            <h2 className="text-3xl font-bold leading-tight text-[#4c5b31]">
              Орієнтовний розрахунок вашого капіталу
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <ResultCard title="Необхідна сума капіталу" value={formatMoney(result.requiredCapital)} />
              <ResultCard title="Поточний капітал" value={formatMoney(result.currentCapital)} />
              <ResultCard title="Не вистачає" value={formatMoney(result.missingCapital)} />
              <ResultCard title="Орієнтовний термін" value={formatTerm(result.monthsToGoal)} />
            </div>

            <p className="mt-6 text-lg leading-8 text-[#4e5943]">
              Розрахунок базується на моделі орієнтовного пасивного доходу з
              частковим використанням доходу та капіталу.
            </p>
          </section>
        )}
      </section>

      {/* #TODO: переписати текст CTA-блоку та знову показати секцію. */}
      {showResult && false && (
        <>
          <section className="mx-auto mt-8 max-w-6xl rounded-[28px] border border-[#7b7f55]/35 bg-[#f7f0e4] px-5 py-8 sm:px-10 lg:px-14">
            <h2 className="text-3xl font-bold leading-tight text-[#4c5b31] sm:text-4xl">
              Ваш розрахунок — це лише перший крок
            </h2>
            <p className="mt-5 max-w-5xl text-lg leading-8 text-[#4e5943] sm:text-2xl sm:leading-10">
              Тепер важливо зрозуміти, як ці цифри застосувати саме до вашої
              ситуації: доходу, сім’ї, цілей, ризик-профілю та реального
              горизонту інвестування.
            </p>

            <h3 className="mt-9 text-3xl font-bold text-[#4c5b31]">
              Що ви отримаєте на персональному розборі?
            </h3>
            <ul className="mt-5 space-y-4 text-lg leading-8 text-[#26331f] sm:text-xl">
              <li>✓ визначимо вашу поточну фінансову точку А</li>
              <li>✓ порахуємо потрібний капітал саме під ваші цілі</li>
              <li>✓ покажемо можливий щомісячний внесок</li>
              <li>✓ сформуємо маршрут до фінансової свободи</li>
            </ul>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-8 w-full rounded-2xl bg-[#2f3d25] px-6 py-6 text-xl font-bold text-[#f7f0e4] transition hover:bg-[#445834] focus:outline-none focus:ring-4 focus:ring-[#9a9b71]/60 sm:text-2xl"
            >
              Записатися на безкоштовний персональний розбір
            </button>

            <p className="mt-5 text-base leading-7 text-[#6f7358]">
              Розбір не є інвестиційною рекомендацією. Це освітній фінансовий
              аналіз вашої ситуації.
            </p>
          </section>

          {/* #TODO: переписати текст блоку про фінансову консультантку та знову показати секцію. */}
          <section className="mx-auto mt-8 grid max-w-6xl gap-8 rounded-[28px] border border-[#7b7f55]/35 bg-[#f7f0e4] px-5 py-8 sm:px-10 lg:grid-cols-[360px_1fr] lg:px-14">
            <Image
              src="/financial-advisor.jpg"
              alt="Фінансова консультантка NN Capital"
              width={720}
              height={900}
              className="h-[420px] w-full rounded-3xl object-cover object-[center_10%] sm:h-[520px] lg:h-full lg:max-h-[520px]"
            />

            <div>
              <h2 className="text-4xl font-bold leading-tight text-[#26331f] sm:text-5xl">
                Хто допоможе побудувати ваш фінансовий маршрут
              </h2>
              <p className="mt-5 text-3xl font-bold text-[#4c5b31]">
                Фінансова консультантка NN Capital
              </p>
              <p className="mt-5 text-xl leading-9 text-[#4e5943]">
                Консультантка з досвідом у сфері особистих фінансів,
                інвестування та створення капіталу.
              </p>
              <ul className="mt-5 list-disc space-y-3 pl-6 text-lg leading-8 text-[#26331f]">
                {advisorFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      <section className="mx-auto mt-8 w-full max-w-6xl rounded-[28px] border border-[#7b7f55]/35 bg-[#f7f0e4] px-5 py-8 shadow-lg shadow-[#7b6a4e]/10 sm:px-10 sm:py-10 lg:px-14">
        <p className="text-xl leading-8 text-[#4e5943] sm:text-2xl sm:leading-10">
          Хочете зрозуміти,{" "}
          <strong className="font-bold text-[#26331f]">
            як сформувати такий капітал саме у вашій ситуації та які
            інвестиційні інструменти можуть допомогти вам досягти цієї цілі?
          </strong>{" "}
          Напишіть мені в Telegram для консультації або переходьте в Instagram
          — там я регулярно ділюся практичними кроками про гроші, капітал та
          інвестиції.
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <SocialLink
            href="https://t.me/natalia_nizhnik"
            label="Telegram"
            icon={<TelegramIcon />}
          />
          <SocialLink
            href="https://www.instagram.com/nataliia_nizhnyk?igsi=OG52bmExMDV5MDM2&utm_source=qr"
            label="Instagram"
            icon={<InstagramIcon />}
          />
        </div>
      </section>

      {isModalOpen && <LeadModal onClose={() => setIsModalOpen(false)} />}
    </main>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-16 items-center justify-center gap-3 rounded-2xl border border-[#7b7f55]/55 bg-[#ece5d4] px-6 py-4 text-lg font-bold text-[#26331f] transition hover:bg-[#e2dac7] focus:outline-none focus:ring-4 focus:ring-[#9a9b71]/40"
    >
      {icon}
      {label}
    </a>
  );
}

function TelegramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 fill-current"
    >
      <path d="M21.7 3.3a1.1 1.1 0 0 0-1.12-.19L2.7 10.02a1.08 1.08 0 0 0 .08 2.04l4.51 1.48 1.77 5.54a1.08 1.08 0 0 0 1.82.42l2.54-2.62 4.57 3.35a1.08 1.08 0 0 0 1.69-.65l2.4-15.25a1.1 1.1 0 0 0-.38-1.03ZM9.25 13l8.69-5.43-6.8 7.07-.74 2.53L9.25 13Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 fill-none stroke-current"
      strokeWidth="2"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
    </svg>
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
      <span className="text-xl leading-8 text-[#26331f]">{label}</span>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-3 h-16 w-full rounded-2xl border border-[#9a9b71]/45 bg-[#fffaf0] px-5 text-2xl text-[#26331f] outline-none transition placeholder:text-[#8a846f] focus:border-[#4c5b31] focus:ring-4 focus:ring-[#9a9b71]/20"
      />
    </label>
  );
}

function ResultCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-3xl border border-[#7b7f55]/35 bg-[#ece5d4] p-6 shadow-sm shadow-[#7b6a4e]/10">
      <p className="text-lg text-[#6f7358]">{title}</p>
      <p className="mt-3 text-4xl font-bold text-[#26331f]">{value}</p>
    </div>
  );
}

function LeadModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#26331f]/65 px-4 py-6">
      <div className="w-full max-w-3xl rounded-[28px] border border-[#7b7f55]/45 bg-[#f7f0e4] p-6 shadow-2xl shadow-[#2f2a1c]/25 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-4xl font-bold leading-tight text-[#4c5b31] sm:text-5xl">
              Запис на безкоштовний персональний розбір
            </h2>
            <p className="mt-4 text-lg leading-8 text-[#4e5943]">
              Залиште контакти, і ми зв’яжемося з вами, щоб уточнити ситуацію
              та підібрати зручний час.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити форму"
            className="h-11 w-11 shrink-0 rounded-full border border-[#7b7f55]/35 text-2xl text-[#26331f] hover:bg-[#ece5d4]"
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
            className="w-full rounded-2xl bg-[#2f3d25] px-6 py-5 text-xl font-bold text-[#f7f0e4] transition hover:bg-[#445834]"
          >
            Залишити заявку
          </button>
        </form>

        <p className="mt-7 text-center text-lg text-[#4e5943]">
          Це безкоштовно і ні до чого вас не зобов’язує
        </p>
      </div>
    </div>
  );
}

function TextField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="text-xl text-[#26331f]">{label}</span>
      <input
        type="text"
        placeholder={placeholder}
        className="mt-3 h-16 w-full rounded-2xl border border-[#9a9b71]/45 bg-[#fffaf0] px-5 text-xl text-[#26331f] outline-none transition placeholder:text-[#8a846f] focus:border-[#4c5b31] focus:ring-4 focus:ring-[#9a9b71]/20"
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
