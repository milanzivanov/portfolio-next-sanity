import { SiGithub } from "react-icons/si";

function Footer() {
  return (
    <footer
      id="contact"
      className="w-full scroll-mt-20 bg-black dark:bg-black border-t border-white/10"
    >
      <div className="container mx-auto px-6 md:px-10 py-20">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          {/* monospace label — DESIGN.md */}
          <p className="label-mono text-white/70">Get in touch</p>

          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-heading text-white leading-tight">
            Let&apos;s build something
            <br />
            useful together
          </h2>

          <p className="text-base tracking-body text-white/75 max-w-md mx-auto">
            Whether you have a project idea, a question, or just want to connect
            — I&apos;d love to hear from you.
          </p>

          {/* CTA buttons — DESIGN.md: white pill on dark */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="mailto:milan.zivanov@gmail.com"
              className="rounded-full inline-flex items-center bg-white text-black hover:opacity-85 transition-opacity duration-200 px-6 py-2.5 font-medium text-sm focus-visible:outline-dashed focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              Send Email
            </a>

            <a
              href="https://www.linkedin.com/in/milan-%C5%BEivanov1983/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full inline-flex items-center gap-2 border border-white/25 text-white hover:bg-white/10 transition-colors duration-200 px-5 py-2.5 text-sm focus-dashed"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.001 3.6 4.601v5.595z" />
              </svg>
              <span>LinkedIn</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            <a
              href="https://github.com/milanzivanov"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full inline-flex items-center gap-2 border border-white/25 text-white hover:bg-white/10 transition-colors duration-200 px-5 py-2.5 text-sm focus-dashed"
            >
              <SiGithub className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <p className="label-mono text-white/70 pt-4">
            {`© ${new Date().getFullYear()} Milan Zivanov · milan.zivanov@gmail.com`}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
