import { useState } from 'react';
import RealEstateList from './RealEstateList';
import RealEstateDetail from './RealEstateDetail';

export default function RealEstateApp() {
  const [view, setView] = useState('list');
  const [selected, setSelected] = useState(null);

  return (
    <>
      {view === 'list' && (
        <RealEstateList
          onSelect={(p) => { setSelected(p); setView('detail'); }}
        />
      )}
      {view === 'detail' && (
        <RealEstateDetail
          property={selected}
          onBack={() => setView('list')}
        />
      )}
    </>
  );
}
