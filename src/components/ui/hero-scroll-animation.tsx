import { useScroll, useTransform, motion, MotionValue } from 'motion/react';
import React, { useRef, forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './button';
import { ChevronRight } from 'lucide-react';

interface SectionProps {
  scrollYProgress: MotionValue<number>;
}

const Section1: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -5]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className="sticky font-semibold top-0 h-screen bg-gradient-to-b from-background to-muted flex flex-col items-center justify-center text-foreground"
    >
      <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[120%] mb-6">
          Empower Learning Through <br className="hidden sm:block" />
          Conversation
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join our community of learners and instructors
        </p>
        <Button asChild size="lg" className="text-base sm:text-lg">
          <Link to="/home">
            Get Started
            <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
        <p className="mt-8 text-sm text-muted-foreground">
          Scroll to explore 👇
        </p>
      </div>
    </motion.section>
  );
};

const Section2: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className="relative h-screen bg-gradient-to-t to-[#1a1919] from-[#06060e] text-white"
    >
      <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      <article className="container mx-auto relative z-10 px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[100%] py-6 sm:py-10 font-semibold tracking-tight">
          Join Our Learning <br className="hidden sm:block" />
          Community Today
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6">
          <img
            src="https://images.unsplash.com/photo-1717893777838-4e222311630b?w=1200&auto=format&fit=crop"
            alt="Learning community"
            className="object-cover w-full rounded-md h-48 sm:h-64"
          />
          <img
            src="https://images.unsplash.com/photo-1717618389115-88db6d7d8f77?w=500&auto=format&fit=crop"
            alt="Collaboration"
            className="object-cover w-full rounded-md h-48 sm:h-64"
          />
          <img
            src="https://images.unsplash.com/photo-1717588604557-55b2888f59a6?w=500&auto=format&fit=crop"
            alt="Discussion"
            className="object-cover w-full rounded-md h-48 sm:h-64"
          />
          <img
            src="https://images.unsplash.com/photo-1713417338603-1b6b72fcade2?w=500&auto=format&fit=crop"
            alt="Knowledge sharing"
            className="object-cover w-full rounded-md h-48 sm:h-64"
          />
        </div>
      </article>
    </motion.section>
  );
};

const HeroScrollAnimation = forwardRef<HTMLElement>((_props, _ref) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <>
      <main ref={container} className="relative h-[200vh] bg-black">
        <Section1 scrollYProgress={scrollYProgress} />
        <Section2 scrollYProgress={scrollYProgress} />
        
        <footer className="group bg-[#06060e]">
          <h1 className="text-[12vw] sm:text-[16vw] translate-y-10 sm:translate-y-20 leading-[100%] uppercase font-semibold text-center bg-gradient-to-r from-gray-400 to-gray-800 bg-clip-text text-transparent transition-all ease-linear px-4">
            Learnato
          </h1>
          <div className="bg-black text-white h-32 sm:h-40 relative z-10 grid place-content-center text-lg sm:text-2xl rounded-tr-full rounded-tl-full">
            <Link to="/home" className="hover:text-primary transition-colors">
              <Button size="lg">
                Enter Forum
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </footer>
      </main>
    </>
  );
});

HeroScrollAnimation.displayName = 'HeroScrollAnimation';

export default HeroScrollAnimation;
