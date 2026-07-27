import SectionTitle from "./SectionTitle";

const services = [
  {
    title: "Complaint Management",
    icon: "📢",
    description: "Register and track village complaints."
  },
  {
    title: "Crop Recommendation",
    icon: "🌱",
    description: "AI-based crop suggestions."
  },
  {
    title: "Disease Detection",
    icon: "🩺",
    description: "Identify crop diseases from images."
  },
  {
    title: "Weather Forecast",
    icon: "☁️",
    description: "Real-time weather updates."
  },
  {
    title: "Government Schemes",
    icon: "🏛️",
    description: "Find eligible government schemes."
  },
  {
    title: "AI Chatbot",
    icon: "🤖",
    description: "24×7 assistance for farmers and citizens."
  }
];

function Services() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <SectionTitle
          title="Our Smart Services"
          subtitle="Everything needed for smarter villages in one platform."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (

            <div
              key={service.title}
              className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition duration-300"
            >

              <div className="text-5xl mb-5">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {service.title}
              </h3>

              <p className="text-slate-600">
                {service.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;