import { useMemo, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { formatNaira, formatNairaCompact } from '../config/property';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

type Mode = 'rent' | 'mortgage';

function Field({
  id,
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-xs uppercase tracking-[0.2em] text-bone/75">
          {label}
        </label>
        <span className="font-display text-2xl font-light text-bone tabular-nums">{suffix}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-bone/20 accent-accent-light"
      />
    </div>
  );
}

export function Calculator() {
  const { activeProperty: property } = usePortfolio();
  const [mode, setMode] = useState<Mode>('rent');

  // Annual Lease Affordability (NGN)
  const [income, setIncome] = useState(320_000_000);
  const recommendedAnnual = useMemo(() => income * 0.3, [income]);
  const fits = recommendedAnnual >= property.price;
  const ratio = Math.round((property.price / income) * 100);

  // Purchase & Mortgage Estimate (NGN)
  const [price, setPrice] = useState(1_200_000_000);
  const [downPct, setDownPct] = useState(30);
  const [rate, setRate] = useState(18);
  const [term, setTerm] = useState(15);

  const monthly = useMemo(() => {
    const principal = price * (1 - downPct / 100);
    const r = rate / 100 / 12;
    const n = term * 12;
    if (r === 0) return principal / n;
    return (principal * r) / (1 - Math.pow(1 + r, -n));
  }, [price, downPct, rate, term]);

  return (
    <section id="calculator" className="bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-medium uppercase tracking-[0.24em] text-accent-light">
            Plan Your Move · NGN (₦)
          </span>
          <h2 className="mt-4 font-display text-4xl font-light text-bone sm:text-5xl">
            Understand the numbers.
          </h2>
        </Reveal>

        <Reveal className="mx-auto mb-12 flex w-fit border border-bone/20 p-1">
          {(['rent', 'mortgage'] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`whitespace-nowrap px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                mode === m ? 'bg-bone text-ink' : 'text-bone/75 hover:text-bone'
              }`}
            >
              {m === 'rent' ? 'Annual Lease' : 'Mortgage Estimate'}
            </button>
          ))}
        </Reveal>

        <div className="grid items-stretch gap-px overflow-hidden border border-bone/15 bg-bone/15 lg:grid-cols-5">
          <Reveal className="bg-ink p-8 lg:col-span-3 lg:p-12">
            {mode === 'rent' ? (
              <div className="space-y-10">
                <Field
                  id="calc-income"
                  label="Household annual income"
                  value={income}
                  min={80_000_000}
                  max={1_000_000_000}
                  step={10_000_000}
                  suffix={formatNaira(income)}
                  onChange={setIncome}
                />
                <p className="text-sm leading-relaxed text-bone/70">
                  Leases in Maitama, Abuja are structured annually. A common private-client
                  guideline allocates no more than 30% of gross annual income toward rent. Adjust
                  the slider to see how {property.name} compares to your target budget.
                </p>
              </div>
            ) : (
              <div className="space-y-9">
                <Field
                  id="calc-price"
                  label="Property price"
                  value={price}
                  min={350_000_000}
                  max={3_500_000_000}
                  step={50_000_000}
                  suffix={formatNairaCompact(price)}
                  onChange={setPrice}
                />
                <Field
                  id="calc-down"
                  label="Equity contribution"
                  value={downPct}
                  min={20}
                  max={60}
                  step={1}
                  suffix={`${downPct}%`}
                  onChange={setDownPct}
                />
                <Field
                  id="calc-rate"
                  label="Annual interest rate"
                  value={rate}
                  min={8}
                  max={28}
                  step={0.5}
                  suffix={`${rate.toFixed(1)}%`}
                  onChange={setRate}
                />
                <Field
                  id="calc-term"
                  label="Repayment tenure"
                  value={term}
                  min={5}
                  max={20}
                  step={1}
                  suffix={`${term} yrs`}
                  onChange={setTerm}
                />
              </div>
            )}
          </Reveal>

          <Reveal
            delay={100}
            className="flex flex-col justify-center bg-ink-800 p-8 lg:col-span-2 lg:p-12"
          >
            {mode === 'rent' ? (
              <>
                <span className="text-xs uppercase tracking-[0.2em] text-bone/70">
                  Recommended annual budget
                </span>
                <span className="mt-3 font-display text-4xl font-light text-bone tabular-nums sm:text-5xl">
                  {formatNaira(recommendedAnnual)}
                </span>
                <div className="my-7 h-px w-full bg-bone/15" />
                <span className="text-xs uppercase tracking-[0.2em] text-bone/70">
                  This residence
                </span>
                <span className="mt-2 font-display text-3xl font-light text-accent-light tabular-nums">
                  {formatNaira(property.price)} <span className="text-base text-bone/65">/ yr</span>
                </span>
                <div
                  className={`mt-7 flex items-center gap-2.5 border-t border-bone/15 pt-5 text-xs font-medium uppercase tracking-[0.16em] ${
                    fits ? 'text-accent-light' : 'text-bone/85'
                  }`}
                >
                  {fits ? (
                    <CheckCircle2 size={16} className="shrink-0 text-accent-light" />
                  ) : (
                    <Info size={16} className="shrink-0 text-bone/75" />
                  )}
                  <span>{fits ? 'Within 30% guideline' : 'Above 30% guideline'}</span>
                </div>
                <p className="mt-3 text-xs text-bone/65 tabular-nums">
                  At this income, the annual lease represents ~{ratio}% of gross earnings.
                </p>
              </>
            ) : (
              <>
                <span className="text-xs uppercase tracking-[0.2em] text-bone/70">
                  Estimated monthly payment
                </span>
                <span className="mt-3 font-display text-4xl font-light text-bone tabular-nums sm:text-5xl">
                  {formatNaira(monthly)}
                </span>
                <div className="my-7 h-px w-full bg-bone/15" />
                <dl className="space-y-3 text-sm tabular-nums">
                  <div className="flex justify-between gap-4 text-bone/70">
                    <dt>Equity deposit</dt>
                    <dd className="text-bone">{formatNairaCompact(price * (downPct / 100))}</dd>
                  </div>
                  <div className="flex justify-between gap-4 text-bone/70">
                    <dt>Financed amount</dt>
                    <dd className="text-bone">{formatNairaCompact(price * (1 - downPct / 100))}</dd>
                  </div>
                  <div className="flex justify-between gap-4 text-bone/70">
                    <dt>Total repaid</dt>
                    <dd className="text-bone">{formatNairaCompact(monthly * term * 12)}</dd>
                  </div>
                </dl>
                <p className="mt-6 text-xs text-bone/65">
                  Principal &amp; interest only. Excludes legal, agency, survey, and C of O
                  perfection fees.
                </p>
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
