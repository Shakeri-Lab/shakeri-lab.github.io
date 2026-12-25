import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { team } from "@/data/team";
import type { TeamMember } from "@/types";

// Headings for the titles used in src/data/team.ts. Any other title is shown as written.
const roleHeadings: Record<string, string> = {
  "PostDoc Research Scientist": "Postdoctoral Research Scientists",
  "PhD Student": "PhD Students",
};

const roleOrder = Object.keys(roleHeadings);
const roles = [...new Set(team.currentMembers.map((member) => member.title))].sort(
  (a, b) => (roleOrder.indexOf(a) + 1 || 99) - (roleOrder.indexOf(b) + 1 || 99)
);

function Name({ member }: { member: TeamMember }) {
  if (!member.link) return <>{member.name}</>;
  return (
    <Link
      href={member.link}
      className="text-[var(--link)] hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      {member.name}
    </Link>
  );
}

const headingClassName = "mb-1.5 text-sm font-semibold text-[var(--muted-strong)]";

export function TeamCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Team</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-x-4 gap-y-5 text-sm text-[var(--muted)]">
        <div>
          <h3 className={headingClassName}>Principal Investigator</h3>
          <div><Name member={team.pi} /></div>
        </div>
        {roles.map((role) => {
          const members = team.currentMembers.filter((member) => member.title === role);
          const wide = members.length > 3;
          return (
            <div key={role} className={wide ? "col-span-2" : ""}>
              <h3 className={headingClassName}>{roleHeadings[role] ?? role}</h3>
              <ul className={wide ? "grid grid-cols-2 gap-x-4 gap-y-1.5" : "space-y-1.5"}>
                {members.map((member) => (
                  <li key={member.name} className="break-words"><Name member={member} /></li>
                ))}
              </ul>
            </div>
          );
        })}
        <div className="col-span-2">
          <h3 className={headingClassName}>Alumni</h3>
          <ul className="space-y-2">
            {team.alumni.map((member) => (
              <li key={member.name} className="break-words">
                <div><Name member={member} /></div>
                <div className="text-xs">{member.title}</div>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
