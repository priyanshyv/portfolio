import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Header from './components/Header';
import WorkExperience from './components/WorkExperience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Section from './components/Sections';
import NowSection from './components/NowSection';
import Connect from './components/Connect';
import Footer from './components/Footer';
import { achievements, earlierProjects, education } from './content';

const App = () => {
  const [leetcodeRating, setLeetcodeRating] = useState(null);

  useEffect(() => {
    const fetchLeetcodeRating = async () => {
      try {
        const res = await fetch('https://alfa-leetcode-api.onrender.com/userContestRankingInfo/priyanshyadav');
        const data = await res.json();
        const rating = data?.data?.userContestRanking?.rating;
        if (rating) {
          setLeetcodeRating(Math.round(rating));
        }
      } catch (err) {
        console.error('Failed to fetch LeetCode rating', err);
      }
    };

    fetchLeetcodeRating();
  }, []);

  const codingProfiles = [
    {
      title: "LeetCode",
      link: "https://leetcode.com/u/priyanshyadav/",
      description: `600+ questions solved, contest rating ${leetcodeRating ?? "1650+"}, 50+ contests`
    },
    {
      title: "GeeksforGeeks",
      link: "https://www.geeksforgeeks.org/user/priyanshyadav/",
      description: "Top 50 in Manipal University Jaipur, contest rating 1750"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-sans">
      <Nav />
      <main className="flex-grow w-full max-w-3xl mx-auto px-6 pt-12 pb-20 space-y-20">
        <Header />
        <WorkExperience />
        <Projects />
        <Skills />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-20">
          <div className="space-y-12">
            <Section title="Education" items={education} />
            <Section title="Coding Profiles" items={codingProfiles} />
          </div>
          <Section title="Achievements" items={achievements} />
        </div>
        <Section title="Earlier Projects" items={earlierProjects} columns />
        <NowSection />
        <Connect />
      </main>
      <Footer />
    </div>
  );
};

export default App;
