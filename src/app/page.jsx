import Hero from '@/components/Hero';
import Motto from '@/components/Motto';
import PrincipalMessage from '@/components/PrincipalMessage';
import Facilities from '@/components/Facilities';
import Courses from '@/components/Courses';
import NoticeBoard from '@/components/NoticeBoard';
import Achievements from '@/components/Achievements';
import Gallery from '@/components/Gallery';
import Downloads from '@/components/Downloads';
import ContactCTA from '@/components/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Motto />
      <PrincipalMessage />
      <Facilities />
      <Courses />
      <NoticeBoard />
      <Achievements />
      <Gallery />
      <Downloads />
      <ContactCTA />
    </>
  );
}
