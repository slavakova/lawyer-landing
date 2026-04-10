export default function App() {
  const heroImage = 'https://drive.google.com/uc?export=view&id=1uWXLd5VHeXa1ieyImLNUoawmhAjqy6Yb'

  const services = [
    {
      title: 'Банкротство',
      text: 'Списание долгов, сопровождение процедуры и защита интересов клиента на всех этапах.',
      button: 'Подробнее',
    },
    {
      title: 'Проблемы с приставами',
      text: 'Снятие ограничений, защита от незаконных действий и работа с исполнительным производством.',
      button: 'Получить консультацию',
    },
    {
      title: 'Судебные споры',
      text: 'Представительство в суде, подготовка позиции и сопровождение до результата.',
      button: 'Получить консультацию',
    },
    {
      title: 'Консультация',
      text: 'Разбор ситуации, оценка рисков и пошаговый план действий по вашему вопросу.',
      button: 'Подробнее',
    },
  ]

  const reasons = [
    {
      title: 'Реальные дела',
      text: 'Не шаблонные обещания, а практический опыт по делам клиентов.',
      icon: '▣',
    },
    {
      title: 'Опыт и статус адвоката',
      text: 'Частная практика, судебная работа и персональное ведение вопроса.',
      icon: '◈',
    },
    {
      title: 'Очно в Гатчине',
      text: 'Прием в офисе и личная работа с документами без посредников.',
      icon: '⌖',
    },
    {
      title: 'Понятный подход',
      text: 'Объясняем без сложного юридического языка и даем ясные действия.',
      icon: '☰',
    },
  ]

  const steps = [
    'Оставляете заявку',
    'Изучаем ситуацию',
    'Предлагаем решение',
    'Сопровождаем',
  ]

  const cases = [
    {
      title: 'Банкротство физлица',
      result: 'Списали 1,2 млн руб',
      text: 'Подготовили документы, сопроводили процедуру и добились списания долга.',
    },
    {
      title: 'Проблема с приставами',
      result: 'Сняли 12 млн руб ареста',
      text: 'Оспорили действия и восстановили возможность пользоваться счетом.',
    },
    {
      title: 'Судебный спор',
      result: 'Списали пени и штрафы',
      text: 'Построили правовую позицию и добились выгодного для клиента решения.',
    },
  ]

  const faqs = [
    {
      q: 'Списание долгов?',
      a: 'Да, оцениваем перспективу списания долгов через процедуру банкротства и даем честный прогноз еще на старте.',
    },
    {
      q: 'МФО / суд?',
      a: 'Работаем с долгами перед МФО, банками и в рамках судебных споров, включая подготовку документов и представительство.',
    },
    {
      q: 'Арест карты?',
      a: 'Проверяем основания, готовим обращения и помогаем снять незаконные ограничения, если для этого есть основания.',
    },
    {
      q: 'Квартира / машина?',
      a: 'Анализируем риски по имуществу заранее и выстраиваем стратегию защиты под конкретную ситуацию.',
    },
    {
      q: 'Очно?',
      a: 'Да, возможен личный прием в Гатчине. Также работаем дистанционно по части вопросов.',
    },
    {
      q: 'Дистанционно?',
      a: 'Да, можно начать с онлайн-консультации, обмена документами и дальнейшего дистанционного сопровождения.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#090b12] text-white">
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #090b12; color: white; }
        a { text-decoration: none; }
        .gold-text { color: #d6b06a; }
        .gold-glow { box-shadow: 0 0 0 1px rgba(214,176,106,.25), 0 0 24px rgba(214,176,106,.08); }
        .panel {
          background:
            radial-gradient(circle at top left, rgba(40,86,173,.28), transparent 42%),
            radial-gradient(circle at bottom right, rgba(25,53,110,.22), transparent 38%),
            linear-gradient(180deg, rgba(13,17,29,.96), rgba(8,10,18,.98));
        }
        .hero-bg {
          background:
            radial-gradient(circle at 70% 25%, rgba(214,176,106,.10), transparent 20%),
            radial-gradient(circle at 18% 0%, rgba(53,98,191,.35), transparent 28%),
            linear-gradient(120deg, #0a0c13 0%, #0c1220 42%, #0d1830 100%);
        }
        .button-gold {
          background: linear-gradient(180deg, #e2c07b 0%, #c89b4d 100%);
          color: #111;
        }
        .line-fade {
          background: linear-gradient(90deg, rgba(214,176,106,0), rgba(214,176,106,.7), rgba(214,176,106,0));
        }
      `}</style>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090b12]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d6b06a]/50 bg-white/5 text-lg font-semibold gold-text gold-glow">
              AH
            </div>
            <div>
              <div className="text-sm font-semibold tracking-[0.18em] uppercase">Адвокат</div>
              <div className="text-sm text-white/70">Назаров С.Е.</div>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-white/75 lg:flex">
            <a href="#services" className="transition hover:text-white">Услуги</a>
            <a href="#process" className="transition hover:text-white">Как работаем</a>
            <a href="#cases" className="transition hover:text-white">Практика</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
            <a href="#contacts" className="transition hover:text-white">Контакты</a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden text-right md:block">
              <div className="text-sm font-medium gold-text">+7 900 123-57-90</div>
              <div className="text-xs text-white/45">пн–сб, 09:00–19:00</div>
            </div>
            <a href="#form" className="rounded-full border border-[#d6b06a]/60 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/5">
              Перезвонить
            </a>
          </div>
        </div>
      </header>

      <section className="hero-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-60">
          <div className="absolute left-10 top-10 h-56 w-56 rounded-full bg-[#14305f]/40 blur-3xl" />
          <div className="absolute right-10 top-24 h-72 w-72 rounded-full bg-[#7e622e]/20 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#d6b06a]/30 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70">
              Юридическая помощь в Гатчине
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
              Юридическая помощь в Гатчине по долгам, банкротству, приставам и судебным спорам
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 md:text-lg">
              Разбираем ситуацию, оцениваем риски и предлагаем понятный путь решения. Работаем лично, без шаблонных обещаний и лишней бюрократии.
            </p>

            <div className="mt-7 space-y-3 text-sm text-white/80 md:text-base">
              <div>1. Бесплатно изучим ваш вопрос и документы</div>
              <div>2. Объясним перспективы и возможные риски</div>
              <div>3. Сформируем понятный план действий</div>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#form" className="button-gold rounded-full px-7 py-3 text-sm font-semibold shadow-xl shadow-[#c89b4d]/10 transition hover:scale-[1.02]">
                Получить консультацию
              </a>
              <a href="#contacts" className="rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold transition hover:bg-white/10">
                Задать вопрос
              </a>
            </div>

            <div className="mt-8 text-sm text-white/45">
              Офис адвоката Назарова С.Е. · Гатчина · очный прием по записи
            </div>
          </div>

          <div className="relative flex min-h-[580px] items-end justify-center">
            <div className="absolute bottom-8 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#15366e]/30 blur-3xl" />
            <div className="absolute inset-x-10 top-8 h-px line-fade" />

            <div className="relative flex w-full max-w-[520px] items-end justify-center rounded-[32px] border border-white/10 bg-gradient-to-b from-white/6 to-white/[0.02] p-6 gold-glow">
              <div className="absolute -left-6 top-8 hidden h-40 w-40 rounded-full bg-[#14305f]/25 blur-3xl md:block" />
              <div className="relative flex min-h-[560px] w-full items-end justify-center overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(32,58,112,.5),transparent_35%),linear-gradient(180deg,#111827_0%,#0b0f18_100%)] px-6 pt-8">
                <img
                  src={heroImage}
                  alt="Адвокат"
                  className="relative z-10 max-h-[560px] w-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.55)]"
                />

                <div className="absolute bottom-6 left-6 right-6 z-20 rounded-2xl border border-[#d6b06a]/35 bg-[#11151f]/85 p-4 backdrop-blur-xl">
                  <div className="text-sm font-semibold">Адвокат Назаров С.Е.</div>
                  <div className="mt-1 text-xs text-white/60">Стаж 9+ лет · Реестровый номер 47/2562</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="panel rounded-[32px] border border-white/10 p-8 md:p-10">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <div className="mb-3 text-sm uppercase tracking-[0.22em] text-white/40">Услуги</div>
              <h2 className="text-3xl font-semibold md:text-4xl">С чем мы помогаем</h2>
            </div>
            <div className="hidden max-w-md text-sm leading-6 text-white/55 lg:block">
              Основные направления частной юридической практики с упором на понятный результат для клиента.
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((item) => (
              <div key={item.title} className="rounded-[26px] border border-[#d6b06a]/35 bg-white/[0.03] p-6 gold-glow transition hover:-translate-y-1 hover:bg-white/[0.05]">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d6b06a]/30 bg-white/5 text-lg gold-text">
                  ✦
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 min-h-[90px] text-sm leading-6 text-white/65">{item.text}</p>
                <button className="button-gold mt-5 rounded-full px-5 py-2.5 text-sm font-semibold">
                  {item.button}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
        <div className="panel rounded-[32px] border border-white/10 p-8 md:p-10">
          <div className="mb-6 text-sm uppercase tracking-[0.22em] text-white/40">Преимущества</div>
          <h2 className="max-w-xl text-3xl font-semibold md:text-4xl">Почему клиенты обращаются к нам</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {reasons.map((item) => (
              <div key={item.title} className="rounded-[24px] border border-[#d6b06a]/28 bg-white/[0.03] p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d6b06a]/25 bg-white/5 text-lg gold-text">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
        <div className="panel rounded-[32px] border border-white/10 p-8 md:p-10">
          <div className="mb-6 text-sm uppercase tracking-[0.22em] text-white/40">Процесс</div>
          <h2 className="text-3xl font-semibold md:text-4xl">Как проходит работа</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, idx) => (
              <div key={step} className="relative rounded-[24px] border border-[#d6b06a]/28 bg-white/[0.03] p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#d6b06a]/35 bg-white/5 text-lg font-semibold gold-text">
                    {idx + 1}
                  </div>
                  <div className="mt-4 text-sm font-medium leading-6 text-white/85">{step}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-6 text-white/55">
            После первичного анализа даем понятный порядок действий, сроки и объем участия по делу. Без размытых обещаний и лишних шагов.
          </p>
        </div>
      </section>

      <section id="cases" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="space-y-8">
          <div className="panel rounded-[32px] border border-white/10 p-8 md:p-10">
            <div className="mb-6 text-sm uppercase tracking-[0.22em] text-white/40">Практика</div>
            <h2 className="text-3xl font-semibold md:text-4xl">Примеры ситуаций</h2>
            <div className="mt-8 space-y-4">
              {cases.map((item) => (
                <div key={item.title} className="rounded-[24px] border border-[#d6b06a]/28 bg-white/[0.03] p-6">
                  <div className="text-sm text-white/55">{item.title}</div>
                  <div className="mt-2 text-2xl font-semibold gold-text">{item.result}</div>
                  <div className="mt-3 text-sm leading-6 text-white/65">{item.text}</div>
                </div>
              ))}
            </div>
            <button className="button-gold mt-6 rounded-full px-6 py-3 text-sm font-semibold">
              Смотреть примеры работ
            </button>
          </div>

          <div className="panel rounded-[32px] border border-white/10 p-8 md:p-10">
            <div className="grid gap-8 md:grid-cols-[1fr_280px] md:items-end">
              <div>
                <div className="mb-6 text-sm uppercase tracking-[0.22em] text-white/40">Адвокат</div>
                <h2 className="text-3xl font-semibold md:text-4xl">Вашим вопросом занимается адвокат лично</h2>
                <p className="mt-5 text-sm leading-7 text-white/65">
                  Общение без посредников и менеджеров. Вы работаете напрямую со специалистом, который погружается в обстоятельства дела, анализирует документы и сопровождает вопрос до результата.
                </p>
                <div className="mt-6 space-y-2 text-sm text-white/80">
                  <div>Стаж 9+ лет</div>
                  <div>Специализация: банкротство, приставы, судебные споры</div>
                  <div>Реестровый номер 47/2562</div>
                  <div>Офис: Гатчина</div>
                </div>
                <button className="button-gold mt-7 rounded-full px-6 py-3 text-sm font-semibold">
                  Смотреть адвоката
                </button>
              </div>

              <div className="relative mx-auto flex w-full max-w-[260px] items-end justify-center overflow-hidden rounded-[28px] border border-[#d6b06a]/28 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.06),transparent_30%),linear-gradient(180deg,#0f1728,#0a0c14)] p-4">
                <img
                  src={heroImage}
                  alt="Адвокат"
                  className="max-h-[360px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
        <div className="space-y-8">
          <div className="panel rounded-[32px] border border-white/10 p-8 md:p-10">
            <div className="mb-6 text-sm uppercase tracking-[0.22em] text-white/40">FAQ</div>
            <h2 className="text-3xl font-semibold md:text-4xl">Частые вопросы</h2>
            <div className="mt-8 space-y-4">
              {faqs.map((item) => (
                <details key={item.q} className="group rounded-[20px] border border-[#d6b06a]/28 bg-white/[0.03] px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium">
                    <span>{item.q}</span>
                    <span className="gold-text transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="pt-4 text-sm leading-6 text-white/65">{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div id="contacts" className="panel rounded-[32px] border border-white/10 p-8 md:p-10">
            <div className="mb-6 text-sm uppercase tracking-[0.22em] text-white/40">Контакты</div>
            <h2 className="text-3xl font-semibold md:text-4xl">Контакты в Гатчине</h2>

            <div className="mt-7 overflow-hidden rounded-[26px] border border-white/10 bg-[linear-gradient(135deg,#0e1423,#101d38)]">
              <div className="relative h-[230px] w-full">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(255,255,255,.08),transparent_12%),radial-gradient(circle_at_72%_55%,rgba(255,255,255,.08),transparent_12%),linear-gradient(135deg,rgba(255,255,255,.03),rgba(255,255,255,0))]" />
                <div className="absolute left-[18%] top-[30%] h-1 w-[60%] rotate-[18deg] bg-white/10" />
                <div className="absolute left-[35%] top-[8%] h-[70%] w-1 -rotate-[24deg] bg-white/10" />
                <div className="absolute left-[60%] top-[15%] h-[65%] w-1 rotate-[14deg] bg-white/10" />
                <div className="absolute left-[48%] top-[48%] flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6b06a]/40 bg-[#d6b06a]/20 text-sm gold-text shadow-lg shadow-[#d6b06a]/20">
                  ●
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm leading-6 text-white/72">
              <div>Адрес: ул. Чехова, Гатчина</div>
              <div>Телефон: +7 (900) 123-57-90</div>
              <div>Email: info@example.ru</div>
              <div>Часы работы: пн–сб, 10:00–18:00</div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="button-gold rounded-full px-5 py-3 text-sm font-semibold">Построить маршрут</button>
              <button className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold">Записаться</button>
            </div>
          </div>
        </div>
      </section>

      <section id="form" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="panel overflow-hidden rounded-[32px] border border-white/10">
          <div className="grid gap-0 lg:grid-cols-[.9fr_1.1fr]">
            <div className="border-b border-white/10 p-8 md:p-10 lg:border-b-0 lg:border-r">
              <div className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">Заявка</div>
              <h2 className="max-w-md text-3xl font-semibold md:text-4xl">Нужна юридическая помощь?</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
                Оставьте контакты и коротко опишите ситуацию. Свяжемся, уточним детали и подскажем следующий шаг.
              </p>
            </div>

            <div className="p-8 md:p-10">
              <form className="grid gap-4 md:grid-cols-2">
                <input placeholder="Имя" className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm outline-none placeholder:text-white/35 focus:border-[#d6b06a]/50" />
                <input placeholder="Телефон" className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm outline-none placeholder:text-white/35 focus:border-[#d6b06a]/50" />
                <textarea placeholder="Опишите ситуацию" className="min-h-[140px] rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm outline-none placeholder:text-white/35 focus:border-[#d6b06a]/50 md:col-span-2" />
                <button type="button" className="button-gold rounded-full px-6 py-4 text-sm font-semibold md:col-span-2 md:w-fit">
                  Получить консультацию
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#080a11]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-white/45 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#d6b06a]/50 bg-white/5 font-semibold gold-text">AH</div>
            <div>
              <div className="text-white/75">Адвокат Назаров С.Е.</div>
              <div>Юридическая помощь в Гатчине</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-5">
            <a href="#services" className="hover:text-white">Услуги</a>
            <a href="#process" className="hover:text-white">Как работаем</a>
            <a href="#cases" className="hover:text-white">Практика</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#contacts" className="hover:text-white">Контакты</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
