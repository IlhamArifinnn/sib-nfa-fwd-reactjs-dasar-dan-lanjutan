import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const TeamPage = () => {
  const teamMembers = [
    {
      id: 1,
      name: "John Anderson",
      position: "CEO & Founder",
      image: "https://placehold.co/300x300?text=John+Anderson",
    },
    {
      id: 2,
      name: "Sarah Mitchell",
      position: "Product Manager",
      image: "https://placehold.co/300x300?text=Sarah+Mitchell",
    },
    {
      id: 3,
      name: "Michael Chen",
      position: "Lead Developer",
      image: "https://placehold.co/300x300?text=Michael+Chen",
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      position: "UX/UI Designer",
      image: "https://placehold.co/300x300?text=Emily+Rodriguez",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">Meet Our Team</h2>
          <p className="lead text-muted">
            Talented professionals dedicated to delivering excellence and
            innovation
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="row g-4">
          {teamMembers.map((member) => (
            <div key={member.id} className="col-lg-3 col-md-6">
              <div className="card h-100 shadow-sm border-0 text-center team-card">
                {/* Member Image */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="card-img-top"
                  style={{ height: "280px", objectFit: "cover" }}
                />

                {/* Card Body */}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold mt-3 mb-1">
                    {member.name}
                  </h5>
                  <p className="text-primary fw-semibold mb-2">
                    {member.position}
                  </p>

                  {/* Social Links */}
                  <div className="d-flex justify-content-center gap-2 mt-3">
                    <a
                      href="#"
                      className="btn btn-sm btn-outline-primary"
                      title="LinkedIn"
                    >
                      <i className="fa-brands fa-linkedin-in"></i>{" "}
                    </a>

                    <a
                      href="#"
                      className="btn btn-sm btn-outline-primary"
                      title="Mail"
                    >
                      <i className="fa-regular fa-envelope"></i>{" "}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TeamPage;
