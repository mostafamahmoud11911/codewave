import Footer from "../components/Footer";
import Header from "../components/Header";

export default function About() {
  return (
    <section>
      <Header />

      <div className="dark:bg-black dark:text-white py-16">
        <div className="max-w-screen-md mx-auto py-8">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div>
              <img src="/images/4.png" className="" alt="" />
            </div>
            <div className="flex flex-col gap-5 justify-center items-center">
              <h4 className="text-4xl font-bold">
                Lorem ipsum dolor sit amet consectetur.
              </h4>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
              odio deleniti, maiores non voluptatem, aspernatur eius, omnis
              vitae debitis recusandae autem beatae mollitia. Vel in hic
              perferendis fugiat ipsa corrupti.
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
