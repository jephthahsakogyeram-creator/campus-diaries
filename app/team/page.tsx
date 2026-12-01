export default function TeamPage() {
  const fullTeam = [
    { name: "Issabella", role: "Co-Founder & Creative Director / Executive Producer" },
    { name: "Freddy", role: "Co-Founder, Theatre & Performance Head" },
    { name: "Michael", role: "PR & Head Director of Creative Production" },
    { name: "Jephthah", role: "Media, Production Team & Developer" },
    { name: "Derron", role: "Media, Production Team & Developer" },
    { name: "Gabriel", role: "Media, Production & Developer" },
    { name: "Stephen", role: "PR & Assistance Director of Creative Production" },
    { name: "Lordina", role: "Podcast Host" },
    { name: "Davis", role: "Podcast Host" },
    { name: "Valentine", role: "Podcast Editor" },
    { name: "Precious", role: "Chief Public Relations" },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="mb-16 border-b border-line pb-8 text-center">
        <h1 className="text-5xl font-serif text-ink">Meet the Team</h1>
        <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
          The students behind Campus Diaries. We are a diverse group of writers, creators, and storytellers dedicated to capturing the essence of campus life.
        </p>
      </div>

      <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 md:grid-cols-3">
        {fullTeam.map((member) => (
          <div key={member.name} className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-56 w-56 items-center justify-center rounded-full border border-line bg-paper-deep">
              <span className="text-7xl font-serif text-ink/20">
                {member.name.charAt(0)}
              </span>
            </div>
            <h3 className="text-2xl font-serif text-ink">{member.name}</h3>
            <p className="text-sm font-bold uppercase tracking-widest text-accent mt-1">
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
