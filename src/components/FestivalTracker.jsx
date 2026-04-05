import { useState, useEffect } from 'react';

const festivals = [
  { name: "Timkat (Epiphany)", date: "01-19", desc: "Vibrant processions, replica Arks, & baptism ceremonies" },
  { name: "Enkutatash (New Year)", date: "09-11", desc: "Yellow Adey Abeba flowers, family gatherings & new beginnings" },
  { name: "Meskel (Finding the True Cross)", date: "09-27", desc: "Massive bonfire, chanting, & ancient Orthodox traditions" },
  { name: "Fasika (Easter)", date: "04-20", desc: "48-hour fast break, church services & festive feasts" }
];

const FestivalTracker = () => {
  const [nextFestival, setNextFestival] = useState(null);

  useEffect(() => {
    const today = new Date();
    const currentYear = today.getFullYear();

    const upcoming = festivals.map(f => {
      const [month, day] = f.date.split('-').map(Number);
      let fDate = new Date(currentYear, month - 1, day);
      if (fDate < today) fDate.setFullYear(currentYear + 1);
      return { ...f, date: fDate, daysLeft: Math.ceil((fDate - today) / (1000 * 60 * 60 * 24)) };
    }).sort((a, b) => a.daysLeft - b.daysLeft)[0];

    setNextFestival(upcoming);
  }, []);

  if (!nextFestival) return null;

  return (
    <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-6 max-w-2xl mx-auto shadow-sm">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="text-5xl">🇪🇹</div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-bold text-amber-900 mb-1">Next: {nextFestival.name}</h3>
          <p className="text-amber-700 mb-3">{nextFestival.desc}</p>
          <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full">
            <span className="text-2xl font-bold text-amber-800">{nextFestival.daysLeft}</span>
            <span className="text-sm font-medium text-amber-700">days away</span>
          </div>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-4 text-center">📅 Ethiopia uses the Julian calendar (currently {new Date().getFullYear() - 8} E.C. until Sept 11)</p>
    </div>
  );
};

export default FestivalTracker;