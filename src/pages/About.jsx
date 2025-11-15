import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import Navbar from "../components/Navbar";

const About = () => {
  const [mentors, setMentors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setError] = useState(false);
  // bussiness logic part
  const getMentors = async () => {
    try {
      setIsLoading(true);
      const data = await fetch(
        "https://oa-live-api-new-y5x6yhhkmq-el.a.run.app/mentor/",
        {
          method: "GET",
        }
      );
      const mentors = await data.json();
      setMentors(mentors);
    } catch (error) {
      setError(true);
      alert(error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    getMentors();
  }, []);
  console.log(mentors);
  return (
    <section>
      <Navbar />
      <Header title={"About"} />
      <main className="flex flex-wrap items-center justify-center gap-6">
        {/* error handling part */}
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <MentorCardSkeleton key={i} />
            ))
          : mentors.length > 0 &&
            mentors?.map((mentor) => (
              <MentorCard key={mentor._id} {...mentor} />
            ))}

        {isError && (
          <div className="text-red-600 font-bold text-2xl">
            something went wrong
          </div>
        )}
      </main>
    </section>
  );
};
// design part
const MentorCard = (data) => {
  const { designation, mentorName, profilePicture, _id } = data;
  return (
    <div className="bg-linear-90 min-[800px]:flex-1 w-full max-w-sm p-6 gap-2.5  justify-center flex flex-col from-white/25 to-blue-400/75 rounded-xl">
      <div className="h-64 w-64 overflow-hidden rounded-full">
        <img
          className="h-full w-full object-cover"
          src={profilePicture}
          alt={mentorName}
        />
      </div>
      <h1 className="text-xl text-blue-700 font-semibold">{mentorName}</h1>
      <p className="text-lg text-blue-700 font-semibold">{designation}</p>
    </div>
  );
};

const MentorCardSkeleton = () => {
  return (
    <div className="animate-pulse bg-slate-200 border border-slate-300 min-[800px]:flex-1 w-full max-w-sm p-6 gap-2.5  justify-center flex flex-col rounded-xl">
      <div className="h-64 w-64 overflow-hidden rounded-full">
        <div className="h-full w-full bg-slate-300"></div>
      </div>
      <h1 className="text-xl h-4 bg-slate-600 rounded-xl animate-pulse w-full font-semibold"></h1>
      <p className="text-lg h-4 bg-slate-600  rounded-xl w-full  font-semibold"></p>
    </div>
  );
};

export default About;
