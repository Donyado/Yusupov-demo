import { useState } from 'react';
import BeautyHome from './BeautyHome';
import BeautyServices from './BeautyServices';
import BeautyMasters from './BeautyMasters';
import BeautyCalendar from './BeautyCalendar';
import BeautyTimeSlots from './BeautyTimeSlots';
import BeautyConfirm from './BeautyConfirm';

export default function BeautyApp() {
  const [view, setView] = useState('home');
  const [booking, setBooking] = useState({
    service: null,
    master: null,
    date: null,
    time: null,
  });

  const updateBooking = (key, value) => {
    setBooking(prev => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setBooking({ service: null, master: null, date: null, time: null });
    setView('home');
  };

  return (
    <>
      {view === 'home' && <BeautyHome onBook={() => setView('services')} />}
      {view === 'services' && (
        <BeautyServices
          onBack={() => setView('home')}
          onSelect={(s) => { updateBooking('service', s); setView('masters'); }}
        />
      )}
      {view === 'masters' && (
        <BeautyMasters
          selectedService={booking.service}
          onBack={() => setView('services')}
          onSelect={(m) => { updateBooking('master', m); setView('calendar'); }}
        />
      )}
      {view === 'calendar' && (
        <BeautyCalendar
          onBack={() => setView('masters')}
          onSelect={(d) => { updateBooking('date', d); setView('timeslots'); }}
        />
      )}
      {view === 'timeslots' && (
        <BeautyTimeSlots
          booking={booking}
          onBack={() => setView('calendar')}
          onSelect={(t) => { updateBooking('time', t); setView('confirm'); }}
        />
      )}
      {view === 'confirm' && (
        <BeautyConfirm
          booking={booking}
          onBack={() => setView('timeslots')}
          onSuccess={reset}
        />
      )}
    </>
  );
}
