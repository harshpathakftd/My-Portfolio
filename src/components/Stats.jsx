import Icon, { CodeSlashIcon } from "./common/Icon";
import { stats } from "../data/site";

const Stats = () => (
  <section aria-label="Highlights" className="pt-8 lg:pt-10">
    <div className="container">
      <ul className="reveal-up grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-4 gap-y-6 py-5 lg:py-[18px] bg-white rounded-2xl ring-1 ring-slate-200/60 shadow-[0_10px_40px_rgba(37,99,235,0.08)]">
        {stats.map(({ icon, value, label }, index) => (
          <li key={label} className="relative flex items-center gap-2.5 sm:gap-3 min-w-0 px-3 sm:px-5 lg:px-6 xl:px-8">
            {/* divider between items (desktop) */}
            {index > 0 && (
              <span
                aria-hidden="true"
                className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-12 w-px bg-slate-200"
              />
            )}
            {icon === "code" ? (
              <CodeSlashIcon classes="w-[34px] h-[34px] text-blue-600 shrink-0" />
            ) : (
              <Icon name={icon} classes="text-[34px] text-blue-600 shrink-0" />
            )}
            <div className="leading-tight min-w-0 lg:whitespace-nowrap">
              <p className="text-[16px] sm:text-[17px] lg:text-[19px] font-bold text-slate-900">{value}</p>
              <p className="text-[12px] sm:text-[13px] lg:text-sm text-slate-700 mt-0.5">{label}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Stats;
