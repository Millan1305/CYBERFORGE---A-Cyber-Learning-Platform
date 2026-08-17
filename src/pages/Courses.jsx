import CourseCard from "../components/CourseCard";

function Courses() {
  return (
    <div className="p-10 grid md:grid-cols-3 gap-6">
      <CourseCard
        title="Ethical Hacking"
        description="Learn penetration testing from scratch."
      />
      <CourseCard
        title="Blue Team"
        description="Become a Security Analyst & Incident Responder."
      />
      <CourseCard
        title="Bug Bounty"
        description="Learn to find real vulnerabilities."
      />
    </div>
  );
}

export default Courses;