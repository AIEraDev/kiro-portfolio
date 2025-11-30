import { AnimatedText } from './AnimatedText';
import { OptimizedImage } from '../UI';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="min-h-screen py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      style={{
        background: `linear-gradient(to bottom, var(--color-background), var(--color-surface))`,
      }}
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedText variant="slide" className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            About Me
          </h2>
          <div
            className="w-16 sm:w-20 h-1 mx-auto rounded-full"
            style={{ background: 'var(--gradient-primary)' }}
          />
        </AnimatedText>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Profile Image */}
          <AnimatedText variant="slide" delay={0.2}>
            <div className="flex justify-center lg:justify-end">
              <div className="relative group" role="img" aria-label="Profile picture">
                <div
                  className="absolute -inset-1 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-500"
                  style={{ background: 'var(--gradient-primary)' }}
                />
                <div className="relative">
                  <OptimizedImage
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop"
                    alt="Professional headshot"
                    className="w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-2xl transform group-hover:scale-105 transition duration-500"
                    loading="lazy"
                    sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                    width={384}
                    height={384}
                  />
                </div>
              </div>
            </div>
          </AnimatedText>

          {/* About Text Content */}
          <AnimatedText variant="fade" stagger delay={0.3}>
            <div
              className="space-y-4 sm:space-y-5 md:space-y-6 text-base sm:text-lg leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <p>
                Hello! I'm a passionate full-stack developer with a love for creating beautiful,
                functional, and user-centered digital experiences. With over 5 years of experience
                in web development, I've had the privilege of working on diverse projects ranging
                from small business websites to large-scale enterprise applications.
              </p>
              <p>
                My journey in tech began with a curiosity about how things work on the web. That
                curiosity evolved into a career where I get to solve complex problems, learn new
                technologies, and collaborate with talented teams. I specialize in modern JavaScript
                frameworks, particularly React and TypeScript, and I'm always excited to explore
                emerging technologies.
              </p>
              <p>
                When I'm not coding, you'll find me contributing to open-source projects, writing
                technical articles, or mentoring aspiring developers. I believe in continuous
                learning and sharing knowledge with the community. My goal is to build software that
                not only meets technical requirements but also delivers exceptional user experiences
                and makes a positive impact.
              </p>
              <p>
                I'm currently available for freelance projects and full-time opportunities. Let's
                work together to bring your ideas to life!
              </p>
            </div>
          </AnimatedText>
        </div>
      </div>
    </section>
  );
};
