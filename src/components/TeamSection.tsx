import team1 from "@/assets/team1.jpg";
import team2 from "@/assets/team2.jpg";
import team3 from "@/assets/team3.jpg";
import team4 from "@/assets/team4.jpg";

const team = [
  { name: "Shravan Jalagondi", role: "Co-Founder & Director", img: team1 },
  { name: "Pranit Jalagondi", role: "Founder & CEO", img: team2 },
  { name: "MM Muttu", role: "Head of Music Distribution", img: team3 },
  { name: "Bhairav Chulur", role: "VP of Music Publishing", img: team4 },
];

const TeamSection = () => {
  return (
    <section id="team" className="bg-gradient-card py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl">
          Our Distribution / <span className="text-gradient">YT Team</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-center text-muted-foreground">
          Meet our dedicated team of professionals
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="group text-center">
              <div className="mx-auto h-56 w-56 overflow-hidden rounded-2xl border-2 border-border/50 transition-all group-hover:border-primary/60 group-hover:glow-primary">
                <img
                  src={member.img}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                {member.name}
              </h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
