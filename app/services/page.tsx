"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Image from "next/image";
import AboutImg from "@/public/images/our-services-banner.jpeg";
import Footer from "@/components/Footer";

const projectsData = [
  {
    id: 1,
    title: "PVR at Elan Miracle Mall",
    slug: "pvr-at-elan-miracle-mall",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/elan-miracle-1.webp",
  },
  // {
  //   id: 2,
  //   title: "PVR at DLF Midtown Plaza",
  //   slug: "pvr-at-dlf-midtown-plaza",
  //   category: ["Hospitality & Entertainment"],
  //   image: "/services-images/dharav-senior.jpg",
  // },

  {
    id: 3,
    title: "Chaayos",
    slug: "chaayos",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/chaayos-1.webp",
  },

  {
    id: 4,
    title: "Third Wave Coffee at Lucknow Airport",
    slug: "third-wave-coffee-at-lucknow-airport",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/TWC-LKO-1.webp",
  },
  // {
  //   id: 5,
  //   title: "Costa Coffee",
  //   slug: "costa-coffee",
  //   category: ["Hospitality & Entertainment"],
  //   image: "/services-images/costa-goa-neww.jpg",
  // },

  {
    id: 6,
    title: "Absolute Barbeque",
    slug: "absolute-barbeque",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/absolute-barbeque-1.webp",
  },
  {
    id: 7,
    title: "Clubhouse at Palampur",
    slug: "clubhouse-at-palampur",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/clubhouse-palampur-1.webp",
  },

  // {
  //   id: 8,
  //   title: "Chilli’s",
  //   slug: "chillis",
  //   category: ["Hospitality & Entertainment"],
  //   image: "/services-images/chillis-blr-out.jpg",
  // },
  // {
  //   id: 9,
  //   title: "Cinnabon",
  //   slug: "cinnabon",
  //   category: ["Hospitality & Entertainment"],
  //   image: "/services-images/cinnabon-out.jpg",
  // },
  // {
  //   id: 10,
  //   title: "Haldirams",
  //   slug: "haldirams",
  //   category: ["Hospitality & Entertainment"],
  //   image: "/services-images/haldirams-new.svg",
  // },
  // {
  //   id: 11,
  //   title: "Popeyes",
  //   slug: "popeyes",
  //   category: ["Hospitality & Entertainment"],
  //   image: "/services-images/popyes-out.jpg",
  // },
  {
    id: 12,
    title: "Farzi Cafe at Airport Terminal",
    slug: "farzi-cafe-at-airport-terminal",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/farzi-cafe-1.webp",
  },
  {
    id: 13,
    title: "Naivedyam",
    slug: "naivedyam",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/naivedyam-1.webp",
  },
  {
    id: 14,
    title: "TGI Fridays",
    slug: "tgi-fridays",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/tgf-1.webp",
  },
  {
    id: 15,
    title: "Wellness Center",
    slug: "wellness-centre-nadaun",
    category: ["Institutional"],
    image: "/services-images/wellness-centre-1.webp",
  },
  {
    id: 16,
    title: " Farmhouse at Greater Noida",
    slug: "farmhouse-at-greater-noida",
    category: ["Residential"],
    image: "/services-images/farmhouse-1.webp",
  },
  {
    id: 17,
    title: "Corporate Office Building",
    slug: "corporate-office-building",
    category: ["Commercial"],
    image: "/services-images/corporate-office-1.webp",
  },
  {
    id: 18,
    title: "Dharav School – Junior Wing",
    slug: "dharav-school-junior-wing",
    category: ["Educational"],
    image: "/services-images/dharav-school-01.webp",
  },
  {
    id: 19,
    title: "Dubai Villa",
    slug: "dubai-villa",
    category: ["Residential"],
    image: "/services-images/dubai-villa-01.webp",
  },

  {
    id: 20,
    title: "Dharav School – Senior Wing",
    slug: "dharav-school-senior-wing",
    category: ["Educational"],
    image: "/services-images/dharav-school-senior-01.webp",
  },
  {
    id: 21,
    title: "Kindergarten & Playschool at Palampur",
    slug: "kindergarten-and-playschool-at-palampur",
    category: ["Educational"],
    image: "/services-images/kindergarten-playschool-palampur-01.webp",
  },

  {
    id: 22,
    title: "Corporate Office Interior",
    slug: "corporate-office-interior-medical-equipment-company",
    category: ["Commercial"],
    image: "/services-images/medical-office-01.webp",
  },
  {
    id: 23,
    title: "Airport Lounge",
    slug: "airport-lounge",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/airport-lounge-01.webp",
  },
  // {
  //   id: 24,
  //   title: "Haldirams at Nagpur Airport",
  //   slug: "haldirams-at-nagpur-airport",
  //   category: ["Hospitality & Entertainment"],
  //   image: "/services-images/haldiram-nagpur-out-new.svg",
  // },
  {
    id: 25,
    title: "Delhi Daredevils Sports Bar at IGI Airport Terminal 3",
    slug: "delhi-daredevils-sports-bar-at-igi-airport-terminal",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/delhi-daredevils-01.webp",
  },
  // {
  //   id: 26,
  //   title: "KFC, Mount Abu",
  //   slug: "kfc-mount-abu",
  //   category: ["Hospitality & Entertainment"],
  //   image: "/services-images/kfc-abu-out.jpeg",
  // },
  {
    id: 27,
    title: "Hotel at Nadaun",
    slug: "hotel-at-nadaun",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/hotel-nadaun-01.webp",
  },
  {
    id: 28,
    title: "Sukh Ashray Centre",
    slug: "sukh-ashray-centre",
    category: ["Institutional"],
    image: "/services-images/sukh-ashray-01.webp",
  },
  {
    id: 29,
    title: "Indoor Sports Stadium",
    slug: "indoor-sports-stadium",
    category: ["Infrastructure"],
    image: "/services-images/indoor-stadium-01.webp",
  },
  {
    id: 30,
    title: "Centre of Excellence",
    slug: "centre-of-excellence",
    category: ["Institutional"],
    image: "/services-images/centre-of-excellence-01.webp",
  },
  {
    id: 31,
    title: "Himachal Niketan",
    slug: "himachal-niketan",
    category: ["Hospitality & Entertainment"],
    image: "/services-images/himachal-niketan-01.webp",
  },
];

const categories = [
  "All",
  "Educational",
  "Infrastructure",
  "Residential",
  "Hospitality & Entertainment",
  "Institutional",
  "Commercial",
];

export default function Projects() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) =>
          project.category.includes(selectedCategory),
        );

  const handleViewProject = (slug: string) => {
    router.push(`/services-details/${slug}`);
  };

  const handleViewFirstProject = () => {
    if (projectsData.length > 0) {
      router.push(`/projects/${projectsData[0].slug}`);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        {/* <section className="pt-32 pb-12 px-6">
          <div className="container mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
              <h1 className="text-5xl md:text-7xl font-bold text-[#563433]">
                Our Work
              </h1>
              <button
                onClick={handleViewFirstProject}
                className="group cursor-pointer relative overflow-hidden bg-[#563433] rounded-lg border-2 border-[#563433] hover:border-[#563433] px-6 py-3 text-base w-fit"
              >
                <span className="relative text-white z-10 group-hover:text-[#563433] transition-colors">
                  View Featured Project →
                </span>
                <span className="absolute inset-0 bg-white translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </button>
            </div>
            <p className="text-lg text-gray-700 max-w-3xl">
              Explore our portfolio of architectural projects spanning
              residential, commercial, and institutional spaces. Each project
              reflects our commitment to innovative design and sustainable
              practices.
            </p>
          </div>
              </section> */}

        <section className="relative mt-[60px] lg:mt-[100] w-full ">
          <Image
            src={AboutImg}
            alt="about"
            width={0}
            height={0}
            sizes="100vw"
            className="md:w-full  object-cover"
          />
          {/* <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-4xl md:text-8xl font-bold md:font-light text-white tracking-wide">
              Our Projects
            </h1>
          </div> */}
        </section>

        {/* Category Filter */}
        <section className="sticky text-center my-[30px] mx-auto w-[100%]">
          <div className=" w-[100%]">
            {/* <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="text-[#563433] font-medium text-lg mb-4"
            >
              Category Filter
              {isFilterOpen ? "−" : "+"}
            </button> */}

            <div className="w-[100%] flex flex-wrap items-center justify-center gap-3 mb-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 cursor-pointer rounded-full transition-all ${
                    selectedCategory === category
                      ? "bg-[#563433] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="pb-20 px-6">
          <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group cursor-pointer"
                  onClick={() => handleViewProject(project.slug)}
                >
                  {/* Project Image */}
                  <div className="relative overflow-hidden aspect-[4/3] mb-4 bg-gray-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="relative overflow-hidden backdrop-blur-sm px-6 py-3 text-base">
                        <span className="relative z-10 font-bold group-hover:text-[#ffffff] transition-colors">
                          Read More →
                        </span>
                      </button>
                    </div>
                    <div className="absolute inset-0 bg-[#563433] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                  </div>

                  {/* Project Info */}
                  <div className="space-y-2 text-center">
                    <div className="flex flex-wrap items-center justify-center gap-2 text-[20px] text-[#8e5353]  tracking-wide">
                      {/* {project.category.map((cat, index) => (
                        <span key={index}>
                          {cat}
                          {index < project.category.length - 1 && " •"}
                        </span>
                      ))} */}
                      {project.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">
                  No projects found in this category.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
