function App() {
  return (
    <main className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-rose-50 relative overflow-hidden">
      
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-rose-200/30 blur-3xl" />

      <div className="relative flex min-h-screen items-center justify-center px-6">
        
        <div className="max-w-4xl text-center">
          
          <span className="inline-flex items-center rounded-full border border-amber-300 bg-white/60 px-4 py-2 text-sm text-amber-800 backdrop-blur-sm">
            ✦ अतिथि देवो भवः ✦
          </span>

          <h1 className="mt-8 text-7xl md:text-8xl font-bold tracking-tight text-stone-800">
            Atithi
          </h1>

          <div className="mx-auto mt-6 h-0.5 w-32 bg-linear-to-r from-transparent via-amber-500 to-transparent" />

          <p className="mt-8 text-2xl text-stone-700 leading-relaxed">
            Bringing clarity to the beautiful chaos of
            <span className="font-semibold text-amber-700">
              {" "}weddings and celebrations
            </span>
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-stone-500">
            Manage guests, schedules, room allocations, tasks,
            and hospitality operations from one elegant dashboard.
          </p>

          <div className="mt-12 flex justify-center gap-4">
            <button className="group rounded-full bg-linear-to-r from-amber-700 via-amber-600 to-orange-600 px-8 py-3 text-white font-medium shadow-lg shadow-amber-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-300">
              <span className="flex items-center gap-2">
                Enter Atithi
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </button>

            <button className="rounded-full border border-amber-200 bg-white/80 px-8 py-3 font-medium text-stone-700 backdrop-blur-sm transition-all duration-300 hover:border-amber-400 hover:bg-white hover:shadow-md">
              Discover More
            </button>
          </div>

          <div className="mt-16 flex justify-center gap-8 text-sm text-stone-500">
            <span>Guests</span>
            <span>•</span>
            <span>Tasks</span>
            <span>•</span>
            <span>Rooms</span>
            <span>•</span>
            <span>Events</span>
          </div>

        </div>
      </div>
    </main>
  );
}

export default App;