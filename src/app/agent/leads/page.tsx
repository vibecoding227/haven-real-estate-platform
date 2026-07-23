const leads = [
  ["Jordan Lee", "Willow Court Residence", "Viewing", "New", "Today, 09:42"],
  [
    "Maya Silva",
    "Parkview Penthouse",
    "Availability",
    "Contacted",
    "Yesterday",
  ],
  ["Thomas Beck", "Avenue Pasteur House", "Viewing", "Qualified", "22 Jul"],
  ["Nina Costa", "Willow Court Residence", "Finance", "New", "21 Jul"],
  ["Julien Martin", "Parkview Penthouse", "Relocation", "Nurturing", "19 Jul"],
];

export default function AgentLeadsPage() {
  return (
    <>
      <p className="eyebrow">Enquiries</p>
      <h1 className="mt-3 text-5xl">Leads and conversations</h1>
      <p className="text-muted-foreground mt-4">
        A compact fictional pipeline for the portfolio demonstration.
      </p>
      <div className="bg-card mt-8 overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-secondary/60">
            <tr>
              <th className="p-4">Contact</th>
              <th className="p-4">Property</th>
              <th className="p-4">Interest</th>
              <th className="p-4">Stage</th>
              <th className="p-4">Last activity</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(([name, property, interest, stage, activity]) => (
              <tr key={name} className="border-t">
                <td className="p-4 font-semibold">{name}</td>
                <td className="p-4">{property}</td>
                <td className="p-4">{interest}</td>
                <td className="p-4">
                  <span className="bg-secondary rounded-full px-2.5 py-1 text-xs">
                    {stage}
                  </span>
                </td>
                <td className="text-muted-foreground p-4">{activity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="bg-card mt-6 rounded-lg border p-6">
        <h2 className="text-3xl">Lead quality snapshot</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["32%", "Viewing requested"],
            ["41%", "Responded within 2h"],
            ["€1.7m", "Average buyer budget"],
          ].map(([value, label]) => (
            <div key={label} className="border-l pl-4">
              <p className="font-heading text-3xl">{value}</p>
              <p className="text-muted-foreground mt-1 text-xs">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
