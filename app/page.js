import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IntroVideo } from "@/components/intro-video";
import { ConsoleDemo } from "@/components/console-demo";
import { STATS, STEPS, FEED, CHAT } from "@/lib/content";
import { cn } from "@/lib/utils";

const wrap = "mx-auto max-w-[1240px] px-[5vw]";

export default function Page() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
        <div className={cn(wrap, "flex items-center justify-between py-3")}>
          <a href="#top" className="flex items-center gap-2.5 text-2xl font-black"><Logo size={36} />RDMC AI</a>
          <nav className="flex items-center gap-6 text-[15px]">
            <a className="hidden md:block" href="#how">How it works</a>
            <a className="hidden md:block" href="#content">Content</a>
            <a className="hidden md:block" href="#support">Support</a>
            <Button href="#demo" size="sm">See RDMC AI in action</Button>
          </nav>
        </div>
      </header>

      <main id="top">
        <IntroVideo />
        <section className={cn(wrap, "grid items-center gap-12 pb-14 pt-16 lg:grid-cols-[1.1fr_1fr]")}>
          <div>
            <h1 className="text-[clamp(32px,4.6vw,58px)] font-extrabold leading-[1.15] tracking-tight text-teal">
              The SEO agent that knows your market and writes every day
            </h1>
            <p className="my-5 max-w-[34em] text-lg text-mut">
              RDMC AI studies your competitors in your target country, publishes a new article every day, keeps older articles fresh, and answers your customers’ messages.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#demo">Pick a country and watch it work</Button>
              <Button href="#how" variant="ghost">How it works</Button>
            </div>
          </div>
          <ConsoleDemo />
        </section>

        <section className={cn(wrap, "grid grid-cols-2 gap-y-4 py-5 lg:grid-cols-4")}>
          {STATS.map((s) => (
            <div key={s.l} className="flex flex-col border-s-[3px] border-sun px-6 py-4">
              <b className="text-4xl font-black text-teal">{s.n}</b>
              <span className="text-sm leading-6 text-mut">{s.l}</span>
            </div>
          ))}
        </section>

        <section id="how" className={cn(wrap, "py-20")}>
          <h2 className="max-w-[20em] text-[clamp(26px,3.2vw,38px)] font-extrabold leading-tight text-teal">
            From market research to publishing, without lifting a finger
          </h2>
          <ol className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="border-t-2 border-teal pt-5">
                <span className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-teal text-white"><Icon size={20} /></span>
                <h3 className="mb-1 text-lg font-bold">{i + 1}. {t}</h3>
                <p className="text-[15px] text-mut">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="content" className="bg-mist py-20">
          <div className={cn(wrap, "grid items-center gap-14 lg:grid-cols-2")}>
            <div>
              <h2 className="max-w-[20em] text-[clamp(26px,3.2vw,38px)] font-extrabold leading-tight text-teal">
                One article a day, built on data refreshed that same day
              </h2>
              <p className="mt-4 max-w-[30em] text-[17px] text-mut">
                RDMC AI writes from this week’s search and ranking data, and picks the next topic from your keyword gaps. An article that drops in rankings gets rewritten automatically.
              </p>
            </div>
            <ul className="grid gap-3">
              {FEED.map((f) => (
                <Card key={f.t} className="grid gap-0.5 px-5 py-3.5">
                  <Badge className={f.up ? "justify-self-start bg-[#FFF0C2] text-[#7A5A00]" : "justify-self-start bg-[#DFF1E8] text-[#14633F]"}>
                    {f.up ? "Updated" : "Published"}
                  </Badge>
                  <b>{f.t}</b>
                  <span className="text-[13px] text-mut">{f.when}</span>
                </Card>
              ))}
            </ul>
          </div>
        </section>

        <section id="support" className={cn(wrap, "grid items-center gap-14 py-20 lg:grid-cols-2")}>
          <Card className="grid gap-3 rounded-3xl p-6" aria-label="Sample customer conversation">
            {CHAT.map(([w, m], i) => (
              <p key={i} className={cn("max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px]", w === "c" ? "justify-self-start rounded-es-sm bg-mist" : "justify-self-end rounded-ee-sm bg-teal text-white")}>{m}</p>
            ))}
          </Card>
          <div>
            <h2 className="max-w-[20em] text-[clamp(26px,3.2vw,38px)] font-extrabold leading-tight text-teal">When a customer has a question, RDMC AI answers</h2>
            <p className="mt-4 max-w-[30em] text-[17px] text-mut">
              RDMC AI knows your products, policies, and order statuses, and replies in your brand voice. Only the cases that truly need a person reach your team.
            </p>
          </div>
        </section>

        <section className="grid justify-items-center gap-5 bg-mist px-[5vw] py-24 text-center">
          <Logo size={56} />
          <h2 className="max-w-[18em] text-[clamp(26px,3.2vw,38px)] font-extrabold leading-tight text-teal">Your market is changing right now</h2>
          <Button href="#demo" variant="sun">Get started with RDMC AI</Button>
        </section>
      </main>

      <footer className="py-6 text-center text-[13px] text-mut">© RDMC AI. All rights reserved.</footer>
    </>
  );
}
