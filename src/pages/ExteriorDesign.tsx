import React from "react";
import {
  ArrowRight,
  Building,
  Home,
  Palette,
  Lightbulb,
  Settings,
  Users,
} from "lucide-react";
import bgslide from "../assets/slider-1.webp";

const ExteriorDesign = () => {
  const services = [
    {
      id: "interior",
      title: "Interior Design",
      icon: Home,
      description:
        "Creating beautiful and functional interior spaces that reflect your personality and lifestyle.",
      features: [
        "Space Planning",
        "Furniture Selection",
        "Color Consultation",
        "Lighting Design",
      ],
    },
    {
      id: "exterior",
      title: "Exterior Design",
      icon: Building,
      description:
        "Designing stunning exteriors that make a lasting impression and enhance curb appeal.",
      features: [
        "Facade Design",
        "Landscape Integration",
        "Material Selection",
        "Sustainable Solutions",
      ],
    },
    {
      id: "custom",
      title: "Custom Design",
      icon: Palette,
      description:
        "Tailored design solutions that meet your unique requirements and vision.",
      features: [
        "Bespoke Solutions",
        "Client Collaboration",
        "Unique Concepts",
        "Personalized Approach",
      ],
    },
    {
      id: "planning",
      title: "Concept Planning",
      icon: Lightbulb,
      description:
        "Comprehensive planning services from initial concept to final implementation.",
      features: [
        "Site Analysis",
        "Feasibility Studies",
        "Design Development",
        "Permit Assistance",
      ],
    },
    {
      id: "furniture",
      title: "Furniture & Deco",
      icon: Settings,
      description:
        "Complete furniture and decoration services for residential and commercial spaces.",
      features: [
        "Furniture Selection",
        "Custom Pieces",
        "Decoration Planning",
        "Style Coordination",
      ],
    },
    {
      id: "management",
      title: "Project Management",
      icon: Users,
      description:
        "Professional project management ensuring timely and budget-conscious delivery.",
      features: [
        "Timeline Management",
        "Budget Control",
        "Quality Assurance",
        "Client Communication",
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section
        className="VEEH-page-title-wrap VEEH-style-custom VEEH-center-align py-24 bg-gray-900 text-white text-center"
        style={{
          backgroundImage: `url(${bgslide})`,
          backgroundPosition: "center",
          backgroundRepeat: "repeat-y",
          backgroundSize: "cover",
        }}
      >
        <div className="VEEH-header-transparent-substitute"></div>
        <div className="VEEH-page-title-overlay"></div>
        <div className="VEEH-page-title-container VEEH-container container mx-auto px-6">
          <div className="VEEH-page-title-content VEEH-item-pdlr">
            <h1 className="VEEH-page-title text-5xl font-light tracking-wider mb-4">
              Exterior Design
            </h1>
            <div className="VEEH-page-caption text-xl text-gray-300 tracking-wider">
              We're an architecture firm helping growing organizations.
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section
        className="VEEH-page-wrapper py-0 bg-white"
        id="VEEH-page-wrapper"
      >
        <div className="gdlr-core-page-builder-body">
          <div
            className="gdlr-core-pbf-sidebar-wrapper"
            id="gdlr-core-sidebar-wrapper-1"
          >
            <div className="gdlr-core-pbf-sidebar-container gdlr-core-line-height-0 clearfix gdlr-core-js gdlr-core-container services-page">
              <div className="flex flex-wrap lg:flex-nowrap">
                {/* Sidebar */}
                <div className="gdlr-core-pbf-sidebar-left gdlr-core-column-extend-left VEEH-sidebar-area w-full lg:w-1/4 order-2 lg:order-1 py-24 px-6 lg:px-12">
                  <div className="gdlr-core-sidebar-item gdlr-core-item-pdlr sticky top-24">
                    <div
                      id="gdlr-core-custom-menu-widget-2"
                      className="widget widget_gdlr-core-custom-menu-widget VEEH-widget"
                    >
                      <h2 className="VEEH-widget-title text-2xl font-semibold mb-8 tracking-wider text-black">
                        Our Services
                      </h2>
                      <span className="clear"></span>
                      <div className="menu-services-container">
                        <ul
                          id="menu-services"
                          className="gdlr-core-custom-menu-widget gdlr-core-menu-style-plain space-y-0"
                        >
                          <li className="menu-item VEEH-normal-menu border-b border-gray-200">
                            <a
                              href="/services#interior"
                              className="block py-4 transition-colors duration-200 text-lg text-gray-600 hover:text-black"
                            >
                              Interior Design
                            </a>
                          </li>
                          <li className="menu-item current-menu-item VEEH-normal-menu border-b border-gray-200">
                            <a
                              href="/services#exterior"
                              className="block py-4 transition-colors duration-200 text-lg text-black font-medium"
                            >
                              Exterior Design
                            </a>
                          </li>
                          <li className="menu-item VEEH-normal-menu border-b border-gray-200">
                            <a
                              href="/services#custom"
                              className="block py-4 transition-colors duration-200 text-lg text-gray-600 hover:text-black"
                            >
                              Custom Design
                            </a>
                          </li>
                          <li className="menu-item VEEH-normal-menu border-b border-gray-200">
                            <a
                              href="/services#furniture"
                              className="block py-4 transition-colors duration-200 text-lg text-gray-600 hover:text-black"
                            >
                              Furniture & Deco
                            </a>
                          </li>
                          <li className="menu-item VEEH-normal-menu border-b border-gray-200">
                            <a
                              href="/services#planning"
                              className="block py-4 transition-colors duration-200 text-lg text-gray-600 hover:text-black"
                            >
                              Concept Planning
                            </a>
                          </li>
                          <li className="menu-item VEEH-normal-menu border-b border-gray-200">
                            <a
                              href="/services#management"
                              className="block py-4 transition-colors duration-200 text-lg text-gray-600 hover:text-black"
                            >
                              Project Management
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="gdlr-core-pbf-sidebar-content w-full lg:w-3/4 order-1 lg:order-2 py-24 px-6 lg:px-16 bg-white bg-opacity-95">
                  <div
                    className="gdlr-core-pbf-background-wrap relative min-h-screen"
                    style={{
                      backgroundImage:
                        "url(https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1600)",
                      backgroundRepeat: "repeat-y",
                      backgroundPosition: "center",
                      backgroundAttachment: "fixed",
                    }}
                  >
                    <div className="absolute inset-0 bg-white bg-opacity-95"></div>
                    <div className="gdlr-core-pbf-sidebar-content-inner relative z-10">
                      {/* Header Section */}
                      <div className="gdlr-core-pbf-column gdlr-core-column-60 gdlr-core-column-first mb-16">
                        <div className="gdlr-core-pbf-column-content-margin gdlr-core-js">
                          <div className="gdlr-core-pbf-background-wrap"></div>
                          <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js">
                            <div className="gdlr-core-pbf-element">
                              <div className="gdlr-core-title-item gdlr-core-item-pdb clearfix gdlr-core-left-align gdlr-core-title-item-caption-top gdlr-core-item-pdlr">
                                <span className="gdlr-core-title-item-caption gdlr-core-info-font gdlr-core-skin-caption text-gray-400 tracking-wider mb-6 block text-xl font-normal">
                                  Architecture is about experience
                                </span>
                                <div className="gdlr-core-title-item-title-wrap">
                                  <h3 className="gdlr-core-title-item-title gdlr-core-skin-title text-5xl font-medium tracking-wider mb-8 leading-tight text-black">
                                    We focused on technically complex projects
                                    <span className="gdlr-core-title-item-title-divider gdlr-core-skin-divider"></span>
                                  </h3>
                                </div>
                              </div>
                            </div>
                            <div className="gdlr-core-pbf-element">
                              <div className="gdlr-core-text-box-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-left-align gdlr-core-no-p-space">
                                <div className="gdlr-core-text-box-item-content text-gray-600 leading-relaxed text-lg">
                                  <p>
                                    VEEH Architecture is a New-York-based studio
                                    practice focused on modern design, interiors
                                    and landscapes. From our inception in 2007,
                                    we have delivered exceptional public and
                                    private environments that are stimulating to
                                    occupy and fundamental to their
                                    surroundings. As a full-service firm, VEEH
                                    is present on projects.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Content Grid */}
                      <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 mb-16">
                        {/* Left Image */}
                        <div className="gdlr-core-pbf-column gdlr-core-column-24 gdlr-core-column-first lg:col-span-2">
                          <div className="gdlr-core-pbf-column-content-margin gdlr-core-js pr-8">
                            <div className="gdlr-core-pbf-background-wrap"></div>
                            <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js">
                              <div className="gdlr-core-pbf-element">
                                <div className="gdlr-core-image-item gdlr-core-item-pdb gdlr-core-center-align gdlr-core-item-pdlr">
                                  <div className="gdlr-core-image-item-wrap gdlr-core-media-image gdlr-core-image-item-style-rectangle">
                                    <img
                                      src="https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800"
                                      alt="Exterior Design"
                                      className="w-full h-auto object-cover"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Content */}
                        <div className="gdlr-core-pbf-column gdlr-core-column-36 lg:col-span-3">
                          <div className="gdlr-core-pbf-column-content-margin gdlr-core-js pl-12 pt-5">
                            <div className="gdlr-core-pbf-background-wrap"></div>
                            <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js space-y-8">
                              {/* Design Approach */}
                              <div className="gdlr-core-pbf-element">
                                <div className="gdlr-core-title-item gdlr-core-item-pdb clearfix gdlr-core-left-align gdlr-core-title-item-caption-top gdlr-core-item-pdlr">
                                  <div className="gdlr-core-title-item-title-wrap">
                                    <h3 className="gdlr-core-title-item-title gdlr-core-skin-title text-2xl font-medium mb-4 tracking-wider text-black">
                                      Design Approach
                                      <span className="gdlr-core-title-item-title-divider gdlr-core-skin-divider"></span>
                                    </h3>
                                  </div>
                                </div>
                                <div className="gdlr-core-text-box-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-left-align gdlr-core-no-p-space">
                                  <div className="gdlr-core-text-box-item-content text-gray-600 leading-relaxed">
                                    <p>
                                      We work closely with clients to gain an
                                      understanding of your desires both
                                      philosophical and practical.
                                    </p>
                                  </div>
                                </div>
                                <div className="gdlr-core-divider-item gdlr-core-divider-item-normal gdlr-core-item-pdlr gdlr-core-left-align">
                                  <div className="gdlr-core-divider-container w-5">
                                    <div className="gdlr-core-divider-line gdlr-core-skin-divider h-px bg-black"></div>
                                  </div>
                                </div>
                              </div>

                              {/* Innovative Solutions */}
                              <div className="gdlr-core-pbf-element">
                                <div className="gdlr-core-title-item gdlr-core-item-pdb clearfix gdlr-core-left-align gdlr-core-title-item-caption-top gdlr-core-item-pdlr">
                                  <div className="gdlr-core-title-item-title-wrap">
                                    <h3 className="gdlr-core-title-item-title gdlr-core-skin-title text-2xl font-medium mb-4 tracking-wider text-black">
                                      Innovative Solutions
                                      <span className="gdlr-core-title-item-title-divider gdlr-core-skin-divider"></span>
                                    </h3>
                                  </div>
                                </div>
                                <div className="gdlr-core-text-box-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-left-align gdlr-core-no-p-space">
                                  <div className="gdlr-core-text-box-item-content text-gray-600 leading-relaxed">
                                    <p>
                                      We work closely with clients to gain an
                                      understanding of your desires both
                                      philosophical and practical.
                                    </p>
                                  </div>
                                </div>
                                <div className="gdlr-core-divider-item gdlr-core-divider-item-normal gdlr-core-item-pdlr gdlr-core-left-align">
                                  <div className="gdlr-core-divider-container w-5">
                                    <div className="gdlr-core-divider-line gdlr-core-skin-divider h-px bg-black"></div>
                                  </div>
                                </div>
                              </div>

                              {/* Project Management */}
                              <div className="gdlr-core-pbf-element">
                                <div className="gdlr-core-title-item gdlr-core-item-pdb clearfix gdlr-core-left-align gdlr-core-title-item-caption-top gdlr-core-item-pdlr">
                                  <div className="gdlr-core-title-item-title-wrap">
                                    <h3 className="gdlr-core-title-item-title gdlr-core-skin-title text-2xl font-medium mb-4 tracking-wider text-black">
                                      Project Management
                                      <span className="gdlr-core-title-item-title-divider gdlr-core-skin-divider"></span>
                                    </h3>
                                  </div>
                                </div>
                                <div className="gdlr-core-text-box-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-left-align gdlr-core-no-p-space">
                                  <div className="gdlr-core-text-box-item-content text-gray-600 leading-relaxed">
                                    <p>
                                      We work closely with clients to gain an
                                      understanding of your desires both
                                      philosophical and practical.
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Full Width Content */}
                      <div className="gdlr-core-pbf-column gdlr-core-column-60 gdlr-core-column-first mb-12">
                        <div className="gdlr-core-pbf-column-content-margin gdlr-core-js pt-10">
                          <div className="gdlr-core-pbf-background-wrap"></div>
                          <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js">
                            <div className="gdlr-core-pbf-element">
                              <div className="gdlr-core-text-box-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-left-align">
                                <div className="gdlr-core-text-box-item-content text-gray-600 leading-relaxed text-lg space-y-6">
                                  <p>
                                    As a full-service firm, Inteco is present on
                                    projects from start to finish, ensuring that
                                    the ideas conceived in the beginning with
                                    clients are manifest at the end. We achieve
                                    this through close collaboration with all
                                    members of the project team, including
                                    consultants and contractors.
                                  </p>
                                  <p>
                                    Our innovative solutions have met the wide
                                    range of challenges that clients face. We
                                    achieve this through close collaboration
                                    with all members of the project team,
                                    including consultants, contractors, trades
                                    and artisans.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Feature Image */}
                      <div className="gdlr-core-pbf-column gdlr-core-column-60 gdlr-core-column-first">
                        <div className="gdlr-core-pbf-column-content-margin gdlr-core-js pt-10">
                          <div className="gdlr-core-pbf-background-wrap"></div>
                          <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js">
                            <div className="gdlr-core-pbf-element">
                              <div className="gdlr-core-image-item gdlr-core-item-pdb gdlr-core-center-align gdlr-core-item-pdlr">
                                <div className="gdlr-core-image-item-wrap gdlr-core-media-image gdlr-core-image-item-style-rectangle">
                                  <img
                                    src="https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1600"
                                    alt="Modern Exterior"
                                    className="w-full h-auto object-cover"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gdlr-core-pbf-wrapper py-32 bg-black text-white text-center relative overflow-hidden">
        <div
          className="gdlr-core-pbf-background-wrap absolute inset-0"
          style={{
            backgroundImage:
              "url(https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1920)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        <div className="gdlr-core-pbf-wrapper-content gdlr-core-js relative z-10 container mx-auto px-6">
          <div className="gdlr-core-pbf-wrapper-container clearfix gdlr-core-container">
            <div className="gdlr-core-pbf-column gdlr-core-column-60 gdlr-core-column-first">
              <div className="gdlr-core-pbf-column-content-margin gdlr-core-js">
                <div className="gdlr-core-pbf-background-wrap"></div>
                <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js max-w-4xl mx-auto">
                  <div className="gdlr-core-pbf-element">
                    <div className="gdlr-core-title-item gdlr-core-item-pdb clearfix gdlr-core-center-align gdlr-core-title-item-caption-top gdlr-core-item-pdlr mb-8">
                      <div className="gdlr-core-title-item-title-wrap">
                        <h3 className="gdlr-core-title-item-title gdlr-core-skin-title text-5xl font-medium tracking-wider mb-8 text-white">
                          Check Out Our Works
                          <span className="gdlr-core-title-item-title-divider gdlr-core-skin-divider"></span>
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="gdlr-core-pbf-element">
                    <div className="gdlr-core-text-box-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-center-align gdlr-core-no-p-space mb-12">
                      <div className="gdlr-core-text-box-item-content text-xl text-white leading-relaxed font-light">
                        <p>
                          We work closely with clients to gain an understanding
                          of your desires both philosophical and practical.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="gdlr-core-pbf-element">
                    <div className="gdlr-core-button-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-center-align">
                      <button className="gdlr-core-button gdlr-core-button-transparent gdlr-core-center-align gdlr-core-button-with-border inline-flex items-center space-x-2 border-2 border-white px-10 py-4 text-white hover:bg-white hover:text-black transition-all duration-300 tracking-wider text-lg font-medium">
                        <span className="gdlr-core-content">
                          View Portfolio
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-medium tracking-wider mb-8 text-black">
              All Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
              Comprehensive architectural and design services tailored to your
              needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((service) => (
              <div
                key={service.id}
                className="group p-10 border border-gray-200 hover:shadow-xl transition-all duration-300 bg-white"
              >
                <service.icon size={56} className="text-black mb-8" />
                <h3 className="text-2xl font-medium mb-6 tracking-wider text-black">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, index) => (
                    <li
                      key={index}
                      className="text-gray-500 flex items-center space-x-3"
                    >
                      <div className="w-1.5 h-1.5 bg-black rounded-full flex-shrink-0"></div>
                      <span className="text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExteriorDesign;
