export const SERVICE_CATEGORIES = ['Все', 'Волосы', 'Ногти', 'Брови', 'Уход'];

export const SERVICES = [
  { id: 1, category: 'Волосы', name: 'Стрижка женская',        price: 1800, duration: 60,  icon: '✂️' },
  { id: 2, category: 'Волосы', name: 'Окрашивание',            price: 4500, duration: 120, icon: '🎨' },
  { id: 3, category: 'Волосы', name: 'Кератиновое выпрямление',price: 6000, duration: 180, icon: '💫' },
  { id: 4, category: 'Ногти',  name: 'Маникюр с покрытием',   price: 1500, duration: 75,  icon: '💅' },
  { id: 5, category: 'Ногти',  name: 'Педикюр',               price: 2000, duration: 90,  icon: '🦶' },
  { id: 6, category: 'Брови',  name: 'Архитектура бровей',    price: 1200, duration: 45,  icon: '🪡' },
  { id: 7, category: 'Брови',  name: 'Ламинирование бровей',  price: 2500, duration: 60,  icon: '✨' },
  { id: 8, category: 'Уход',   name: 'Чистка лица',           price: 3000, duration: 90,  icon: '🧖' },
];

export const MASTERS = [
  { id: 1, name: 'Мария Иванова',   specialization: 'Мастер по волосам', experience: '8 лет', rating: 4.9, services: [1, 2, 3], initials: 'МИ', color: '#9D174D', bio: 'Сертифицированный мастер. Специализация — сложные техники окрашивания.' },
  { id: 2, name: 'Екатерина Петрова',specialization: 'Мастер маникюра',   experience: '5 лет', rating: 4.8, services: [4, 5],    initials: 'ЕП', color: '#7C3AED', bio: 'Мастер ногтевого сервиса. Специализация — nail art и гель-лак.' },
  { id: 3, name: 'Анна Смирнова',   specialization: 'Мастер бровей',     experience: '4 года', rating: 4.9, services: [6, 7],   initials: 'АС', color: '#0369A1', bio: 'Эксперт по работе с бровями. Более 2000 довольных клиентов.' },
  { id: 4, name: 'Ольга Козлова',   specialization: 'Косметолог',        experience: '7 лет', rating: 4.7, services: [8],       initials: 'ОК', color: '#047857', bio: 'Сертифицированный косметолог. Уход за кожей и SPA-процедуры.' },
];

export function generateTimeSlots(date, masterId) {
  const slots = [];
  for (let h = 9; h < 19; h++) {
    for (let m of [0, 30]) {
      const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      const busy = (h * 2 + (m === 30 ? 1 : 0) + masterId + date.getDate()) % 3 === 0;
      slots.push({ time, available: !busy });
    }
  }
  return slots;
}
