// import { designPatterns, presets } from '@utils/designPatterns';

import { designPatterns, presets } from '../../utils/designPatterns';

export const DesignShowcase = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-20">
      <div className={designPatterns.layouts.container}>
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className={presets.sectionTitle}>Design System Showcase</h1>
          <p className={designPatterns.text.secondary + ' text-lg'}>
            Modern design patterns and components
          </p>
        </div>

        {/* Card Variants */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Card Variants</h2>
          <div className={designPatterns.layouts.grid}>
            <div className={designPatterns.cards.glass + ' p-6 rounded-2xl'}>
              <h3 className="text-xl font-semibold mb-2">Glass Card</h3>
              <p className={designPatterns.text.secondary}>
                Glassmorphism effect with backdrop blur
              </p>
            </div>

            <div className={designPatterns.cards.elevated + ' p-6 rounded-2xl'}>
              <h3 className="text-xl font-semibold mb-2">Elevated Card</h3>
              <p className={designPatterns.text.secondary}>Elevated with shadow and hover effect</p>
            </div>

            <div className={designPatterns.cards.neumorphic + ' p-6 rounded-2xl'}>
              <h3 className="text-xl font-semibold mb-2">Neumorphic Card</h3>
              <p className={designPatterns.text.secondary}>Soft UI with subtle shadows</p>
            </div>
          </div>
        </section>

        {/* Button Variants */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">
            Button Variants
          </h2>
          <div className="flex flex-wrap gap-4">
            <button className={designPatterns.buttons.primary}>Primary Button</button>
            <button className={designPatterns.buttons.secondary}>Secondary Button</button>
            <button className={designPatterns.buttons.glow}>Glow Button</button>
            <button className={presets.ctaButton}>CTA Button</button>
          </div>
        </section>

        {/* Text Variants */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Text Styles</h2>
          <div className="space-y-4">
            <p className={designPatterns.text.gradient + ' text-4xl'}>Gradient Text</p>
            <p className={designPatterns.text.gradientAnimated + ' text-4xl'}>
              Animated Gradient Text
            </p>
            <p className="neon-text text-4xl font-bold">Neon Text Effect</p>
          </div>
        </section>

        {/* Background Variants */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">
            Background Patterns
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className={designPatterns.backgrounds.gradientPrimary + ' p-8 rounded-2xl text-white'}
            >
              <h3 className="text-2xl font-bold mb-2">Gradient Primary</h3>
              <p>Vibrant gradient background</p>
            </div>

            <div className={designPatterns.backgrounds.holographic + ' p-8 rounded-2xl'}>
              <h3 className="text-2xl font-bold mb-2">Holographic</h3>
              <p className={designPatterns.text.secondary}>Holographic shimmer effect</p>
            </div>
          </div>
        </section>

        {/* Interactive Effects */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">
            Interactive Effects
          </h2>
          <div className={designPatterns.layouts.grid}>
            <div className={presets.projectCard + ' p-6'}>
              <h3 className="text-xl font-semibold mb-2">3D Hover</h3>
              <p className={designPatterns.text.secondary}>Hover to see 3D rotation</p>
            </div>

            <div
              className={
                designPatterns.cards.elevated +
                ' ' +
                designPatterns.interactions.hoverLift +
                ' p-6 rounded-2xl'
              }
            >
              <h3 className="text-xl font-semibold mb-2">Hover Lift</h3>
              <p className={designPatterns.text.secondary}>Lifts up on hover</p>
            </div>

            <div
              className={
                designPatterns.cards.glass +
                ' ' +
                designPatterns.interactions.hoverScale +
                ' p-6 rounded-2xl'
              }
            >
              <h3 className="text-xl font-semibold mb-2">Hover Scale</h3>
              <p className={designPatterns.text.secondary}>Scales up on hover</p>
            </div>
          </div>
        </section>

        {/* Animations */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Animations</h2>
          <div className={designPatterns.layouts.grid}>
            <div className={designPatterns.cards.elevated + ' animate-float p-6 rounded-2xl'}>
              <h3 className="text-xl font-semibold mb-2">Float Animation</h3>
              <p className={designPatterns.text.secondary}>Gentle floating motion</p>
            </div>

            <div className={designPatterns.cards.glass + ' animate-pulse-glow p-6 rounded-2xl'}>
              <h3 className="text-xl font-semibold mb-2">Pulse Glow</h3>
              <p className={designPatterns.text.secondary}>Pulsing glow effect</p>
            </div>

            <div className={designPatterns.cards.neumorphic + ' animate-shimmer p-6 rounded-2xl'}>
              <h3 className="text-xl font-semibold mb-2">Shimmer</h3>
              <p className={designPatterns.text.secondary}>Shimmer loading effect</p>
            </div>
          </div>
        </section>

        {/* Preset Combinations */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">
            Preset Combinations
          </h2>
          <div className={designPatterns.layouts.grid}>
            <div className={presets.heroCard}>
              <h3 className="text-xl font-semibold mb-2">Hero Card</h3>
              <p className={designPatterns.text.secondary}>Perfect for hero sections</p>
            </div>

            <div className={presets.projectCard + ' p-6'}>
              <h3 className="text-xl font-semibold mb-2">Project Card</h3>
              <p className={designPatterns.text.secondary}>Ideal for project showcases</p>
            </div>

            <div className={presets.skillCard}>
              <h3 className="text-xl font-semibold mb-2">Skill Card</h3>
              <p className={designPatterns.text.secondary}>Great for skill displays</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
