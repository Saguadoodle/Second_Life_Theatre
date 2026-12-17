import { useMemo, useState } from 'react';
import { ActPlaybillSection } from './components/ActPlaybillSection';
import { CurtainFooter } from './components/CurtainFooter';
import { FloatingNavBar } from './components/FloatingNavBar';
import { HeroPoster } from './components/HeroPoster';
import { IntermissionSection } from './components/IntermissionSection';
import { PlaybillDrawer } from './components/PlaybillDrawer';
import { StageBackdrop } from './components/StageBackdrop';
import { TicketStudio } from './components/TicketStudio';
import { TopBar } from './components/TopBar';
import { WishlistSection } from './components/WishlistSection';
import { PLAYBILL_SECOND_LIFE as secondLifePlaybill } from './data/playbill';
import { useStageScroll } from './hooks/useStageScroll';
import { useThemeMode } from './hooks/useThemeMode';
import type { MusicalProduction } from './types/playbill';

export function App() {
  const { mode, toggleMode } = useThemeMode();
  const stageState = useStageScroll(secondLifePlaybill.acts);

  const allProductions = useMemo(
    () => secondLifePlaybill.acts.flatMap((act) => act.productions),
    [],
  );

  const totalTracks = useMemo(
    () => allProductions.reduce((sum, item) => sum + item.tracks.length, 0),
    [allProductions],
  );

  const [activeProduction, setActiveProduction] =
    useState<MusicalProduction | null>(null);
  const [ticketProductionId, setTicketProductionId] = useState<string>(
    allProductions[0]?.id ?? '',
  );

  const handleSelectProductionById = (productionId: string) => {
    const found = allProductions.find((item) => item.id === productionId);
    if (found) setActiveProduction(found);
  };

  const handleSendToTicket = (production: MusicalProduction) => {
    setTicketProductionId(production.id);
    setActiveProduction(null);
    window.setTimeout(() => {
      document
        .getElementById('ticket-studio')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <div className="app-shell">
      <StageBackdrop mood={stageState.mood} />

      <TopBar
        playbill={secondLifePlaybill}
        activeLabel={stageState.label}
        mode={mode}
        onToggleMode={toggleMode}
      />

      <main>
        <HeroPoster
          playbill={secondLifePlaybill}
          totalProductions={allProductions.length}
          totalTracks={totalTracks}
          onStartReading={() => {
            if (allProductions[0]) setActiveProduction(allProductions[0]);
          }}
          onSelectProductionById={handleSelectProductionById}
        />

        {secondLifePlaybill.acts.map((act) =>
          act.id === 'intermission' ? (
            <IntermissionSection
              key={act.id}
              act={act}
              onSelectProduction={setActiveProduction}
            />
          ) : (
            <ActPlaybillSection
              key={act.id}
              act={act}
              reverse={act.id === 'act-2'}
              onSelectProduction={setActiveProduction}
            />
          ),
        )}

        <TicketStudio
          playbill={secondLifePlaybill}
          productions={allProductions}
          selectedProductionId={ticketProductionId}
          onSelectProductionId={setTicketProductionId}
        />

        <WishlistSection showSlug={secondLifePlaybill.slug} />
      </main>

      <CurtainFooter playbill={secondLifePlaybill} />

      <FloatingNavBar
        acts={secondLifePlaybill.acts}
        activeSectionId={stageState.sectionId}
        onSelectProduction={setActiveProduction}
      />

      <PlaybillDrawer
        production={activeProduction}
        allProductions={allProductions}
        onClose={() => setActiveProduction(null)}
        onSelectProduction={setActiveProduction}
        onSendToTicket={handleSendToTicket}
      />
    </div>
  );
}

export default App;
