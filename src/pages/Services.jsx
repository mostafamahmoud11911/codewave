import Footer from "../components/Footer";
import Header from "../components/Header";

export default function Services() {
  const services = [
    {
      id: crypto.randomUUID(),
      img: "/images/code.jpg",
      title: "Branding & Identity",
      desc: "We build brands that people remember. Whether you're starting from scratch or rebranding, we craft visual identities, tone of voice, and full brand systems that express your vision with clarity and emotion.",
    },
    {
      id: crypto.randomUUID(),
      img: "/images/code2.jpg",
      title: "Graphic Design",
      desc: "From digital ads to printed materials, our design team turns ideas into visuals that grab attention and communicate with impact. Clean. Bold. Always on-brand.",
    },
    {
      id: crypto.randomUUID(),
      img: "/images/code3.jpg",
      title: "3D & Motion Production",
      desc: "We bring stories to life through immersive 3D and motion content. From product animation and TV commercials to booth simulations and visual effects, we make ideas move — literally.",
    },
    {
      id: crypto.randomUUID(),
      img: "/images/network.jpg",
      title: "Web Development",
      desc: "We design and build functional, fast, and future-ready websites. Whether it’s a landing page or a full web platform, we combine clean code with strong UI/UX to help you stand out online and deliver great user experiences.",
    },
    {
      id: crypto.randomUUID(),
      img: "/images/robot.png",
      title: "Exhibition Booth Design & Production",
      desc: "We design and deliver custom exhibition booths that turn heads and drive interaction. From concept to execution, we blend 3D design, branding, and real-world functionality to create immersive brand experiences at events, expos, and trade shows.",
    },
  ];
  return (
    <section>
      <Header />

      <div className="bg-gray-200">
        <div className="bg-img h-[100px] relative">
          <div className="absolute top-0 left-0 w-full h-full bg-black/60">
            <div className="container h-full mx-auto px-10">
              <div className="flex items-center h-full">
                <h1 className="text-6xl text-white">Services</h1>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-10 py-20">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {services.map((item) => (
              <div
                key={item.id}
                className="shadow-sm bg-white rounded overflow-hidden"
              >
                <img
                  src={item.img}
                  className="w-full h-48 object-cover"
                  alt=""
                />
                <div className="p-4">
                  <h5 className="font-light text-2xl mb-2">{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
}
