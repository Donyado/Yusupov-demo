import { useState } from 'react';
import ConstructionHome from './ConstructionHome';
import ConstructionProjects from './ConstructionProjects';
import ConstructionServices from './ConstructionServices';
import ConstructionCalc from './ConstructionCalc';
import ConstructionContact from './ConstructionContact';

export default function ConstructionApp() {
  const [view, setView] = useState('home');

  return (
    <>
      {view === 'home' && <ConstructionHome onNav={setView} />}
      {view === 'projects' && <ConstructionProjects onBack={() => setView('home')} />}
      {view === 'services' && <ConstructionServices onBack={() => setView('home')} />}
      {view === 'calc' && <ConstructionCalc onBack={() => setView('home')} />}
      {view === 'contact' && <ConstructionContact onBack={() => setView('home')} />}
    </>
  );
}
