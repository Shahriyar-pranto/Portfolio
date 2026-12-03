'use client';

import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { Mail, Send, MapPin, Phone } from 'lucide-react';

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="-2 -2 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.959 11.719v7.379h-4.278v-6.885c0-1.73-.619-2.91-2.167-2.91-1.182 0-1.886.796-2.195 1.565-.113.275-.142.658-.142 1.043v7.187h-4.28s.058-11.66 0-12.869h4.28v1.824l-.028.042h.028v-.042c.568-.875 1.583-2.126 3.856-2.126 2.815 0 4.926 1.84 4.926 5.792zM2.421.026C.958.026 0 .986 0 2.249c0 1.235.93 2.224 2.365 2.224h.028c1.493 0 2.42-.989 2.42-2.224C4.787.986 3.887.026 2.422.026zM.254 19.098h4.278V6.229H.254v12.869z" />
  </svg>
);

const BehanceIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="-2 -5.5 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.025 1.769h-5.001V.527h5.001v1.242zm-8.33 5.094c.322.5.483 1.107.483 1.819 0 .737-.182 1.398-.551 1.982a3.436 3.436 0 0 1-.879.975 3.395 3.395 0 0 1-1.402.624 8.665 8.665 0 0 1-1.753.167H0V.011h5.998C7.509.036 8.58.474 9.214 1.334c.38.528.568 1.16.568 1.897 0 .759-.19 1.366-.574 1.828-.213.259-.528.494-.945.707.631.231 1.11.595 1.431 1.097zm-6.83-1.955h2.627c.54 0 .977-.103 1.313-.308.336-.205.504-.57.504-1.092 0-.578-.222-.961-.667-1.146-.383-.128-.872-.194-1.466-.194H2.864v2.74zm4.697 3.597c0-.645-.264-1.091-.79-1.33-.295-.137-.71-.206-1.242-.211H2.864v3.31H5.49c.539 0 .956-.071 1.257-.218.543-.271.816-.786.816-1.551zm12.318-2.02c.06.406.088.995.077 1.766H13.48c.036.894.344 1.519.93 1.877.353.224.78.334 1.282.334.528 0 .959-.134 1.29-.409.181-.145.34-.35.478-.61h2.374c-.062.528-.348 1.064-.861 1.608-.796.865-1.912 1.299-3.346 1.299-1.184 0-2.228-.366-3.134-1.095-.903-.732-1.356-1.918-1.356-3.564 0-1.543.407-2.724 1.224-3.546.82-.824 1.878-1.234 3.182-1.234.774 0 1.47.138 2.092.416.62.278 1.132.716 1.536 1.317.365.53.6 1.142.71 1.84zm-2.337.231c-.043-.618-.25-1.086-.621-1.406-.369-.32-.83-.481-1.379-.481-.598 0-1.06.172-1.387.51-.33.337-.536.796-.62 1.377h4.007z" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M7.2 16v-7.5h-2v-2.7h2c0 0 0-1.1 0-2.3 0-1.8 1.2-3.5 3.9-3.5 1.1 0 1.9 0.1 1.9 0.1l-0.1 2.5c0 0-0.8 0-1.7 0-1 0-1.1 0.4-1.1 1.2 0 0.6 0-1.3 0 2h2.9l-0.1 2.7h-2.8v7.5h-2.9z" />
  </svg>
);

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || 'Failed to send message. Please try again.');
        return;
      }
      toast.success("Message sent! I'll get back to you soon.");
      setFormData({ name: '', email: '', message: '' });
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:shahriyarpranto@gmail.com' },
    { icon: LinkedInIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmed-pranto/' },
    { icon: BehanceIcon, label: 'Behance', href: 'https://www.behance.net/shahriyarpranto' },
    { icon: FacebookIcon, label: 'Facebook', href: 'https://www.facebook.com/shahriyar.pranto' },
  ];

  return (
    <div ref={ref} className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-12 md:mb-16"
        >
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl md:text-4xl">Get In Touch</h2>
          <div className="mx-auto mb-4 h-1 w-40 bg-purple-600 dark:bg-purple-500 sm:mb-6" />
          <p className="mx-auto max-w-2xl text-sm text-gray-600 dark:text-gray-400 sm:text-base">
            Have a product or design opportunity in mind? Let’s connect.
          </p>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass h-fit rounded-3xl p-6 sm:p-8"
          >
            <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">Contact Details</h3>
            <p className="mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:text-base">
              I’m open to discussing product design, UI/UX, and collaboration opportunities. Reach out by email or through my social channels.
            </p>
            <div className="mb-6 space-y-3 text-sm text-gray-700 dark:text-gray-300 sm:text-base">
              <a className="flex items-center gap-3 hover:text-purple-600" href="mailto:shahriyarpranto@gmail.com">
                <Mail className="h-5 w-5 text-purple-600" />shahriyarpranto@gmail.com
              </a>
              <a className="flex items-center gap-3 hover:text-purple-600" href="tel:+8801836332955">
                <Phone className="h-5 w-5 text-purple-600" />+880-1836-332955
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-purple-600" />Dhaka, Bangladesh
              </p>
            </div>
            <h4 className="mb-3 text-base font-semibold text-gray-900 dark:text-white sm:text-lg">Connect with me</h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  whileHover={{ y: -3 }}
                  className="glass flex h-11 w-11 items-center justify-center rounded-xl text-gray-900 dark:text-white"
                >
                  <link.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass-strong rounded-3xl p-4 sm:p-6 md:p-8">
              <div className="mb-5">
                <label htmlFor="name" className="mb-2 block text-sm text-gray-900 dark:text-white">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass-input w-full rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-purple-500 dark:text-white"
                />
              </div>
              <div className="mb-5">
                <label htmlFor="email" className="mb-2 block text-sm text-gray-900 dark:text-white">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="glass-input w-full rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-purple-500 dark:text-white"
                />
              </div>
              <div className="mb-5">
                <label htmlFor="message" className="mb-2 block text-sm text-gray-900 dark:text-white">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="glass-input w-full resize-none rounded-lg px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-purple-500 dark:text-white"
                />
              </div>
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glass-strong inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-gray-950 disabled:cursor-not-allowed disabled:opacity-60 dark:text-white"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}<Send className="h-4 w-4" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
