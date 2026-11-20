// components/Portfolio/SkillBadges.jsx

export default function SkillBadges({ skills}) {
    return (
        <div className="skills-container">
            <h4>Skills</h4>
            <div className="badge-List">
                {skills.map((skill, index) => (
                    <span key={index} className="badge">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}