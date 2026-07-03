import { Hero, Section } from "@/components/ui";
export default function Page() {
  return (
    <>
      <Hero
        title="Contact Deejay Timz"
        subtitle="Phone, WhatsApp, email, social media, map location, and fast contact form."
      />
      <Section title="Get In Touch">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-3 text-white/75">
            <p>Phone: +2348062804291</p>
            <p>WhatsApp: +2348062804291</p>
            <p>Email: deejaytimz@gmail.com</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://www.facebook.com/deejaytimz"
                className="rounded-full border border-white/15 px-5 py-2 font-bold text-white transition hover:border-primary hover:text-primary"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/deejaytimz"
                className="rounded-full border border-white/15 px-5 py-2 font-bold text-white transition hover:border-primary hover:text-primary"
              >
                Instagram
              </a>
            </div>
            <iframe
              title="Google Map"
              className="h-72 w-full rounded-3xl"
              src="https://maps.google.com/maps?q=Abuja&t=&z=11&ie=UTF8&iwloc=&output=embed"
            />
          </div>
          <form action="/api/contact" method="post" className="space-y-4">
            <input name="name" placeholder="Name" />
            <input name="email" placeholder="Email" />
            <textarea name="message" placeholder="Message" />
            <button className="rounded-full bg-primary px-6 py-3 font-bold text-black">
              Send
            </button>
          </form>
        </div>
      </Section>
    </>
  );
}
