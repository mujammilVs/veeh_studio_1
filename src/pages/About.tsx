import React, { useState } from "react";
import { ChevronDown, ArrowRight, Clock } from "lucide-react";
import bgslide from "../assets/slider-1.webp";
import bgslide2 from '../assets/about-bg.webp'
import bgslide3 from '../assets/about-bg-2.webp'
import icon1 from '../assets/about-icon01.webp'
import icon2 from '../assets/about-icon-02.webp'
import icon3 from '../assets/about-icon03.webp'

const About = () => {
  const [activeAccordion, setActiveAccordion] = useState<number>(0);

  const accordionItems = [
    {
      title: "About Our Workshop",
      content:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantic. The Big Oxmox advised her not to do so, because there were thousands of bad Commas, wild Question Marks.",
    },
    {
      title: "Learn From The Best In The Industry",
      content:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantic. The Big Oxmox advised her not to do so, because there were thousands of bad Commas, wild Question Marks.",
    },
    {
      title: "Our Speakers' Experiences",
      content:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantic. The Big Oxmox advised her not to do so, because there were thousands of bad Commas, wild Question Marks.",
    },
    {
      title: "Improve Your Business Knowledge",
      content:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantic. The Big Oxmox advised her not to do so, because there were thousands of bad Commas, wild Question Marks.",
    },
  ];

  const serviceFeatures = [
    {
      title: "Design Approach",
      description:
        "We work closely with clients to gain an understanding of your desires both philosophical and practical.",
      icon: icon1,
    },
    {
      title: "Innovative Solutions",
      description:
        "We work closely with clients to gain an understanding of your desires both philosophical and practical.",
      icon: icon2,
    },
    {
      title: "Project Management",
      description:
        "We work closely with clients to gain an understanding of your desires both philosophical and practical.",
      icon: icon3,
    },
  ];

  const blogArticles = [
    {
      id: 1,
      title: "Business With Remote Working",
      date: "15 Oct 2020",
      image:
        "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=500",
      tags: ["Architecture", "Business"],
    },
    {
      id: 2,
      title: "3 Reasons To Focus On Community-Building",
      date: "15 Oct 2020",
      image:
        "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=500",
      tags: ["Interior", "Marketing"],
    },
    {
      id: 3,
      title: "Boosting Your Marketing Team",
      date: "15 Oct 2020",
      image:
        "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=500",
      tags: ["Digital", "Manufacturing"],
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section
        className="py-28 bg-gray-900 text-white text-center"
        style={{
          backgroundImage: `url(${bgslide})`,
          backgroundPosition: "center",
          backgroundRepeat: "repeat-y",
          backgroundSize: "cover",
        }}
      >
        <div className="container mx-auto px-6">
          <p className="text-gray-100 text-5xl font-semibold tracking-wider mb-4">
            About{" "}
          </p>
          <p className="text-xl text-gray-300 tracking-wider">Our Story</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white"   style={{
          backgroundImage: `url(${bgslide2})`,
          backgroundPosition: "center",
          backgroundRepeat: "repeat-y",
          backgroundSize: "cover",
        }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="w-16 h-px bg-black mb-8"></div>
              <h2 className="text-4xl text-white font-light tracking-wider mb-8 leading-relaxed">
                Architecture is about experience, not only visual
              </h2>
              <div className="w-16 h-px bg-black mb-8"></div>
            </div>

            <div>
              <p className="text-gray-400 leading-relaxed mb-6">
                VEEH Architecture is a New-York-based studio practice focused on
                modern design, interiors and landscapes. From our inception in
                2007, we have delivered exceptional public and private
                environments that are stimulating to occupy and fundamental to
                their surroundings.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                As a full-service firm, VEEH is present on projects from start
                to finish, ensuring that the ideas conceived in the beginning
                with clients are manifest at the end. We achieve this through
                close collaboration with all members of the project team,
                including consultants, contractors, trades and artisans.
              </p>
              <button className="inline-flex items-center space-x-2 border border-white px-8 py-3 text-white hover:bg-white hover:text-black transition-all duration-300 tracking-wider">
                <span>Learn More</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Images Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <img
              src="https://images.pexels.com/photos/323776/pexels-photo-323776.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Architecture 1"
              className="w-full aspect-[4/3] object-cover"
            />
            <img
              src="https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Architecture 2"
              className="w-full aspect-[4/3] object-cover"
            />
            <img
              src="https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Architecture 3"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="space-y-4">
                {accordionItems.map((item, index) => (
                  <div key={index} className="border-b border-gray-200">
                    <button
                      onClick={() =>
                        setActiveAccordion(
                          activeAccordion === index ? -1 : index
                        )
                      }
                      className="w-full text-left py-4 flex items-center justify-between"
                    >
                      <p className="text-lg font-semibold text-gray-800">
                        {item.title}
                      </p>
                      <ChevronDown
                        size={20}
                        className={`transition-transform duration-200 ${
                          activeAccordion === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-200 ${
                        activeAccordion === index ? "max-h-96 pb-4" : "max-h-0"
                      }`}
                    >
                      <p className="text-gray-600 leading-relaxed ">
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="grid grid-cols-1 gap-8">
                {serviceFeatures.map((feature, index) => (
                  <div key={index} className="text-center flex flex-col items-center">
                    <img className=" mb-4"src={feature.icon} width={60}/>
                    <h3 className="text-xl font-medium mb-4 tracking-wider">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="w-8 h-px bg-black mx-auto mt-6"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-100"    style={{
          backgroundImage: `url(${bgslide3})`,
          backgroundPosition: "center",
          backgroundRepeat: "repeat-y",
          backgroundSize: "cover",
        }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-light tracking-wider mb-8">
            Check Out Our Works
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            We work closely with clients to gain an understanding of your
            desires both philosophical and practical.
          </p>
          <button className="inline-flex items-center space-x-2 border border-black px-8 py-3 text-black hover:bg-black hover:text-white transition-all duration-300 tracking-wider">
            <span>View Portfolio</span>
          </button>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl font-light tracking-wider mb-6">
              Articles.
            </h2>
            <h3 className="text-2xl font-medium text-gray-800">
              Get Industry Updates
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogArticles.map((article) => (
              <article key={article.id} className="group">
                <div className="relative overflow-hidden mb-6">
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 text-sm flex items-center space-x-2 z-10">
                    <Clock size={14} />
                    <span>{article.date}</span>
                  </div>
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-xl font-semibold mb-4 tracking-wider group-hover:text-gray-600 transition-colors duration-200">
                  {article.title}
                </p>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, index) => (
                    <span key={index} className="text-sm text-gray-500">
                      {tag}
                      {index < article.tags.length - 1 && ", "}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
