import CalendarRoot from "@/components/calendar/CalendarRoot";

export default function Home() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-10">
      <div className="calendar-enter">
        <CalendarRoot />
      </div>
    </main>
  );
}
