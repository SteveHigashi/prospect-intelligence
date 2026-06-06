import Link from "next/link";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-14">
      <h2 className="text-xs font-bold tracking-widest uppercase text-zinc-500 mb-5 pb-3 border-b border-zinc-800">
        {title}
      </h2>
      <div className="space-y-4 text-zinc-300 text-[15px] leading-7">
        {children}
      </div>
    </section>
  );
}

function Term({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[8rem_1fr] gap-4 items-start">
      <span className="text-white font-semibold text-sm pt-0.5">{label}</span>
      <span>{children}</span>
    </div>
  );
}

export default function GuidePage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12">
        <Link href="/" className="text-xs font-semibold tracking-widest uppercase text-zinc-600 hover:text-zinc-400 transition-colors mb-6 inline-block">
          ← All Players
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-3">Guide</h1>
        <p className="text-zinc-400 text-base">
          How to read a dossier, what the grades mean, and the terminology behind NHL draft scouting.
        </p>
      </header>

      {/* TOC */}
      <nav className="mb-12 rounded-lg border border-zinc-800 bg-zinc-900/40 px-5 py-4">
        <p className="text-xs font-bold tracking-widest uppercase text-zinc-500 mb-3">Contents</p>
        <ul className="space-y-1">
          {[
            ["#positions", "Positions"],
            ["#report-card", "Report Card"],
            ["#grades", "Grade Scale"],
            ["#projection", "Floor, Ceiling, and Projection"],
            ["#draft-terms", "Draft Terminology"],
            ["#sources", "About the Sources"],
            ["#dossier", "How a Dossier is Built"],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} className="text-zinc-400 hover:text-white transition-colors text-sm">{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="positions" title="Positions">
        <p>
          NHL prospects are categorized into six positional buckets, each carrying different expectations
          for physical development, statistical translation, and career timeline.
        </p>
        <div className="space-y-3 mt-2">
          <Term label="C — Centre">
            The most coveted position in the modern NHL, and consequently the most scrutinized at the draft.
            Centres are evaluated on both ends of the ice with particular emphasis on faceoffs, defensive-zone
            awareness, and the ability to drive play through the middle. A genuine top-six centre is among the
            rarest commodities in professional hockey, which means marginal centermen often get pushed to wing
            before their entry-level contracts expire.
          </Term>
          <Term label="LW / RW — Wing">
            Left and right wingers are distinguished more by skating habits and handedness than by any fixed
            role. The modern game has somewhat blurred these labels as coaches deploy forwards situationally,
            but scouts still track the distinction because it affects line-building fit and power-play deployment.
            Wingers are graded heavily on finishing ability and puck-retrieval, with two-way play increasingly
            expected even of offensive prospects.
          </Term>
          <Term label="LD / RD — Defence">
            Defensive prospects are among the slowest to develop and the most frequently misjudged at the draft,
            partly because the statistical record for junior and European defenders tends to obscure defensive
            contribution in favour of offensive point totals. Left and right designations reflect shot handedness
            and the side of the ice a player is built for, though true ambidexterity at this level is valued.
            Offensive defencemen and defensive shut-down types carry vastly different valuations depending on
            team context and era.
          </Term>
          <Term label="G — Goalie">
            Goalies are the most volatile picks in the draft, with the conversion rate from first-round selection
            to reliable NHL starter historically far lower than for skaters. Physical size has become a near-prerequisite
            at the NHL level, and scouts now emphasize compete, rebound control, and puck-handling alongside
            traditional save-percentage metrics. Most goalies require three to four years of professional seasoning
            before a meaningful NHL evaluation is possible.
          </Term>
        </div>
      </Section>

      <Section id="report-card" title="Report Card">
        <p>
          The report card distills a scout's overall read on a prospect into eight skill categories plus a
          projection grade. It is deliberately reductive: a letter grade collapses a lot of nuance into a single
          signal, which is why the written dossier exists to provide the context behind the grade. A B+ in
          skating means something very different for a 17-year-old in the OHL than for a 20-year-old finishing
          his third year in the SHL.
        </p>
        <div className="space-y-3 mt-2">
          <Term label="Skating">Raw speed, acceleration, edge work, and skating endurance. The single attribute most predictive of
            NHL floor because it cannot be coached to the same degree as other skills.</Term>
          <Term label="Shot">Release, accuracy, and shot variety (wrist, snap, slap). Evaluated in the context of shot selection
            as much as pure mechanics.</Term>
          <Term label="Hands">Puck-handling in traffic, deking ability, and hands at top speed. Distinguished from playmaking, which
            is captured elsewhere.</Term>
          <Term label="Hockey IQ">Read of the game: positioning, transition decision-making, anticipation, and situational awareness.
            Often the hardest to assess from raw video because it requires understanding the full context of each play.</Term>
          <Term label="Compete">Battle level, physical engagement, and consistency of effort through a full game and a full season.
            A legitimate differentiator at the NHL level where physical gaps between players narrow dramatically.</Term>
          <Term label="Size">Height, weight, and frame projection relative to positional norms. Graded against NHL averages
            for the position, so a C+ in size for a centre reflects something different than a C+ for a defenceman.</Term>
          <Term label="Offense">Overall offensive contribution: zone entries, shot generation, playmaking, and power-play utility.</Term>
          <Term label="Defense">Defensive-zone coverage, positional play, and two-way reliability. Weighted differently by position.</Term>
          <Term label="Projection">The single most speculative grade: an estimate of where the player's career arc lands relative to
            NHL deployment. See the Projection section below for how to read this.</Term>
        </div>
      </Section>

      <Section id="grades" title="Grade Scale">
        <p>
          Grades follow a standard academic scale with half-steps, calibrated against NHL-level performance
          rather than junior or European league performance. A prospect grading out at B across the board at age
          17 is projecting as a capable NHL regular, not a marginal one.
        </p>
        <div className="space-y-3 mt-2">
          <Term label="A+ / A / A−">Elite NHL-level or elite-trajectory skill in this attribute. Reserved for the top handful of
            prospects in a given draft class across most categories.</Term>
          <Term label="B+ / B / B−">Above-average to solid NHL-calibre. A B in skating means the player moves well enough to not be
            a liability at the NHL level; a B+ means it is a genuine asset.</Term>
          <Term label="C+ / C / C−">Below average to borderline NHL-calibre. A C in a primary skill category is a concern; a C in
            a secondary category (size, for a small but explosive winger) is often manageable.</Term>
          <Term label="D and below">NHL-calibre is in question for this attribute. A D in skating on a skater is a serious
            deficiency; a D in size on a well-built player usually just means the frame is not physically dominant.</Term>
        </div>
      </Section>

      <Section id="projection" title="Floor, Ceiling, and Projection">
        <p>
          Every dossier closes with three projection statements that attempt to bound the realistic outcome range
          for a prospect's NHL career. These are not predictions; they are probability-weighted scenarios intended
          to help calibrate expectation against risk.
        </p>
        <Term label="Floor">
          The reasonable worst-case outcome for a player who develops without major setbacks but whose ceiling
          attributes do not materialize. A floor of "depth NHLer" means the player is likely to reach the league
          but not as a meaningful roster contributor.
        </Term>
        <div className="mt-3" />
        <Term label="Ceiling">
          The outcome if the player's best attributes develop and no major injury or trajectory interruption
          occurs. Ceilings are often speculative for younger prospects and tighten considerably as players age
          into their early professional years.
        </Term>
        <div className="mt-3" />
        <Term label="Most likely">
          The median outcome given current trajectory. This is the statement that should carry the most weight
          when evaluating a prospect for a draft board, because it reflects the modal case rather than the
          extremes that scout arguments tend to focus on.
        </Term>
      </Section>

      <Section id="draft-terms" title="Draft Terminology">
        <div className="space-y-3">
          <Term label="Re-entry">A player who was eligible for a previous draft but went undrafted, making them eligible again
            in the current year. Re-entries are often undervalued because the optics of being passed over carry
            psychological weight even when the underlying development has been positive.</Term>
          <Term label="Underage">A player drafted in a year before they would be eligible under standard rules, typically through
          exceptional-player status. Underage picks carry higher upside variance because they represent a league's
          assessment of precocious development.</Term>
          <Term label="CS-NA / CS-EU">NHL Central Scouting's final North American and European skater rankings, published in the weeks
            before each draft. Central Scouting covers a larger pool than most independent services but is widely
            understood to be conservative in its top-end assessments, occasionally departing significantly from
            consensus on European prospects.</Term>
          <Term label="Consensus rank">The average ranking across multiple independent scouting services. Consensus rank is useful
            for identifying players on whom the scouting community agrees and players who are genuinely divisive,
            because services occasionally land very far apart on the same prospect.</Term>
          <Term label="HFBoards">Hockey's Future Boards, a public scouting forum whose membership includes working scouts, amateur
            analysts, and dedicated fans who follow specific leagues or countries at close range. The community
            perspective section of each dossier draws on this source because it captures tracking data, viewing
            notes, and league-specific context that formal scouting reports rarely publish.</Term>
        </div>
      </Section>

      <Section id="sources" title="About the Sources">
        <p>
          The rankings data on this site is drawn from three external sources, each linked directly so you can
          consult the originals. None of them are affiliated with this site.
        </p>
        <div className="space-y-3 mt-2">
          <Term label="Central Scouting">
            The NHL&apos;s official scouting bureau, which employs full-time scouts across North America and Europe.
            Their final rankings are the most authoritative single source available, though they are primarily
            intended for internal team use rather than public consumption, and the published list is understood
            to differ in ordering and emphasis from the internal evaluation.
          </Term>
          <Term label="Tankathon">
            A public analytics site covering draft order, lottery odds, and prospect rankings across major
            professional leagues. Their NHL rankings aggregate a broad range of public scouting opinions and are
            updated through the draft season.
          </Term>
          <Term label="Upside Hockey">
            An independent prospect analysis service covering both North American and European leagues with
            detailed individual player reports. Upside tends to have stronger European coverage than most
            North American-focused services.
          </Term>
        </div>
      </Section>

      <Section id="dossier" title="How a Dossier is Built">
        <p>
          Each dossier is built in three stages. The first is raw data collection: publicly accessible discussion
          threads on HFBoards are scraped for every prospect in the database, capturing the longitudinal tracking
          record that the community has built up over multiple seasons of observation. The second stage is
          cleaning and signal extraction: posts are filtered for analytical content and organized by posting date
          and quality.
        </p>
        <p>
          The third stage is synthesis: the cleaned community record is combined with available statistical data,
          official scouting rankings, and contextual knowledge of the player&apos;s league and cohort to produce the
          written analysis. The four sections of each dossier (Overview, Scout Perspective, Community Perspective,
          and Projection) are intended to separate these sources of information clearly, so the reader can weight
          them according to their own view of each source&apos;s reliability.
        </p>
        <p>
          Report card grades are assigned editorially based on all available information and represent a
          single point-in-time assessment. They should be read as a starting point for thinking about a player,
          not as a definitive evaluation.
        </p>
      </Section>
    </main>
  );
}
