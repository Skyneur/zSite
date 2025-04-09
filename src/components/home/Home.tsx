import { FC, useMemo, useEffect, useState } from 'react';
import { AnimatePresence, motion, spring } from 'framer-motion';

import './Home.scss';

import documentations from '../../documentation/index';

import usability from '../../assets/icons/usability_icon.svg';
import support from '../../assets/icons/support_icon.svg';
import activity from '../../assets/icons/activity_icon.svg';

const citations = [
  'Du concept au code, nous donnons vie à vos projets.',
  'Inspirez-nous, nous créons pour vous.',
  'Des solutions innovantes pour des idées audacieuses.',
  'Vos défis, notre innovation.',
  "L'avenir de votre projet commence ici.",
];

interface HomeProps {
  products: {
    name: string;
    description: string;
    header: string;
    developers: string[];
    links: {
      label: string;
      icon: string;
      url: string;
    }[];
  }[];
}

interface Review {
  id: number;
  content: string;
  rate: number;
  reviewer_name: string;
  reviewer_avatar: string;
  review_date: string;
}

const Home: FC<HomeProps> = ({ products }: HomeProps) => {
  const [reviews, setReviews] = useState<Array<Review>>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const sortedDocs = useMemo(() => {
    if (searchQuery.trim() === '') {
      return documentations;
    }
    return [...documentations].sort((a, b) => {
      const aMatch =
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.description.toLowerCase().includes(searchQuery.toLowerCase());
      const bMatch =
        b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (aMatch && !bMatch) return -1;
      if (!aMatch && bMatch) return 1;
      return 0;
    });
  }, [searchQuery, documentations]);

  // useEffect(() => {
  //   const fetchReviews = async () => {
  //     const response = await fetch("http://localhost:8080/api/reviews", {
  //       method: "GET",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //     });
  //     if (!response.ok) {
  //       throw new Error("Network response was not ok");
  //     }
  //     console.log("Response status:", response);
  //     const data = await response.json();
  //     console.log(data);
  //     setReviews(data);
  //   };
  //   fetchReviews();
  // }, []);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="home"
      key="home"
    >
      <div className="zone" id="first">
        <div id="info">
          <h1 id="name">ZPROJECT</h1>
          <p id="slogan">"{citations[1]}"</p>
        </div>
      </div>
      <div className="zone" id="aboutus">
        <h1 className="title">
          <span className="primary">///</span> ABOUT US
        </h1>
        <p className="description">
          zProject, led by zSquad, is a French project run by a team of
          passionate developers offering a wide range of development services.
          Our team specializes in creating websites, Discord bots, and FiveM
          elements (RageUI and React). Additionally, we provide high-quality
          graphic design services tailored to your specific needs. Whether it's
          logo design, UI/UX design, or any other graphic element, we guarantee
          top-tier visuals that enhance your project. For the development side,
          we are committed to providing our users with both free and open-source
          solutions, as well as paid options with encryption. Our primary focus
          is ensuring the security, optimization, and smooth operation of our
          scripts, combined with visually captivating designs that leave a
          lasting impression.
        </p>
        <div id="titles">
          <div className="part">
            <div className="titleContainer">
              <h1 className="title">USABILITY</h1>
              <img src={usability} className="icon" />
            </div>
            <p className="content">
              At zProject, we prioritize usability by designing intuitive and
              user-friendly solutions. Our scripts and tools are developed with
              a focus on accessibility, ensuring that even those with minimal
              technical knowledge can implement and manage them effortlessly.
              Whether it’s our FiveM scripts, Discord bots, or web solutions, we
              strive to create seamless experiences with well-documented
              features and clear interfaces. Our goal is to simplify complex
              processes while maintaining high performance and flexibility.
            </p>
          </div>
          <div className="part">
            <div className="titleContainer">
              <h1 className="title">SUPPORT</h1>
              <img src={support} className="icon" />
            </div>
            <p className="content">
              We believe that great development goes hand in hand with
              exceptional support. Our team is dedicated to assisting clients at
              every stage, from installation to troubleshooting and
              customization. We offer responsive support through multiple
              channels, including Discord, ensuring quick and efficient
              resolutions to any issues. Whether you’re using our free solutions
              or premium services, we are committed to providing reliable
              assistance to keep your projects running smoothly.
            </p>
          </div>
          <div className="part">
            <div className="titleContainer">
              <h1 className="title">ACTIVITY</h1>
              <img src={activity} className="icon" />
            </div>
            <p className="content">
              The zSquad stands out for its constant activity and innovation.
              Our team regularly releases updates, optimizations, and new
              features to enhance user experience. We actively listen to
              community feedback and implement improvements to stay ahead of
              industry trends. By maintaining a steady development pace and
              engaging with our users, we ensure that our solutions remain
              relevant, secure, and fully optimized for modern needs.
            </p>
          </div>
        </div>
      </div>
      <div className="zone" id="products">
        <h1 className="title">
          <span className="primary">///</span> OUR PRODUCTS
        </h1>
        <input
          type="text"
          id="research"
          placeholder="Research..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div id="productsContainer">
          {sortedDocs.map((doc) => {
            return (
              <motion.div
                className="product"
                layout
                key={doc.id}
                transition={spring}
              >
                <div id="top">
                  <div className="container">
                    <div id="title">{doc.name}</div>
                    <div id="developpers">
                      {doc.developers.map((dev, _i) => {
                        return (
                          <img
                            style={{
                              zIndex: _i,
                              left: `${0.75 * _i}vw`,
                            }}
                            src={dev.avatar}
                            alt={dev.name}
                            className="dev"
                          />
                        );
                      })}
                    </div>
                  </div>
                  <div id="container"></div>
                </div>
                <div id="description">{doc.description}</div>
                <img src={doc.header} alt="header" id="header" />
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="zone" id="opinions">
        <h1 className="title">
          <span className="primary">///</span> YOUR OPINIONS
          {reviews.length > 0 && (
            <div id="opinionsContainer">
              <AnimatePresence>
                {reviews.map((review, index) => (
                  <motion.div
                    key={index}
                    className="opinion"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 0.5 }}
                  >
                    <img
                      src={review.reviewer_avatar}
                      alt="Reviewer Avatar"
                      className="avatar"
                    />
                    <p className="content">{review.content}</p>
                    <p className="author">- {review.reviewer_name}</p>
                    <p className="date">{review.review_date}</p>
                    <div className="stars">
                      {Array.from({ length: review.rate }, (_, i) => (
                        <span key={i} className="star">
                          ★
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </h1>
      </div>
    </motion.div>
  );
};

export default Home;
