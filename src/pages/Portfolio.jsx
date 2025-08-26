import Footer from "../components/Footer";
import Header from "../components/Header";

export default function Portfolio() {
  const works = [
    {
      id: crypto.randomUUID(),
      num: "01",
      img: "/images/network.jpg",
      text: "Graphic Design",
    },
    {
      id: crypto.randomUUID(),
      num: "02",
      img: "/images/laptop3.jpg",
      text: "3D & Motion Production",
    },
    {
      id: crypto.randomUUID(),
      num: "03",
      img: "/images/code3.jpg",
      text: "Web Development",
    },
    {
      id: crypto.randomUUID(),
      num: "04",
      img: "/images/network.jpg",
      text: "Exhibition Booth Design & Production",
    },
    {
      id: crypto.randomUUID(),
      num: "05",
      img: "/images/standard.jpg",
      text: "Social Media Management",
    },
  ];

  return (
    <section>
      <Header />
      <div className="bg-gray-200 dark:bg-black dark:text-white py-20">
        <div className="container mx-auto px-10">
          <div className="mb-16">
            <h1 className="text-5xl mb-3">
              Driving Success Through Innovation
            </h1>
            <p className="text-xl">
              Empowering Businesses to Reach New Heights
            </p>
          </div>

          <div className="max-w-screen-lg mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {works.map((work) => (
                <div key={work.id}>
                  <h3 className="text-5xl mb-7">{work.num}</h3>
                  <div className="text-center flex flex-col gap-4">
                    <img
                      src={work.img}
                      className="w-full h-[150px] shadow-md rounded-lg"
                      alt=""
                    />
                    <p className="text-xl">{work.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
}
