import ContactInformation from "./ContactInformation"
import siteConfig from "@/content/config/site"
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

export default function Contact() {
    const siteConfigData = {
        contact: {
            email: siteConfig.author.email,
            github: `https://github.com/${siteConfig.author.github}`,
            linkedin: `https://www.linkedin.com/in/${siteConfig.author.linkedin}/?locale=en-US`,
        },
    };
    return (
        <section id="contact" className="py-20 px-8">
            <ScrollReveal>

                <div className="flex flex-wrap items-center gap-12">
                    <div>
                        <div className="mb-6">
                            <h2 className="text-4xl font-semibold text-slate-200 mb-4">Get In Touch</h2>
                            <span className="px-4 py-2 rounded-full bg-teal-900/20 text-teal-400 text-base font-medium whitespace-nowrap">Open to work</span>
                        </div>
                        <p className="text-lg text-slate-400">
                            Feel free to pop me an email at <a href="mailto:jmperezbu@proton.me" className="text-teal-400 inline-flex relative items-center after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:bg-teal-400 after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200">{siteConfigData.contact.email}</a></p>
                        <p className="text-lg text-slate-400 mb-6">Or give me a shout on social media.</p>
                        <ContactInformation
                            githubUrl={siteConfigData.contact.github}
                            linkedinUrl={siteConfigData.contact.linkedin}
                        />
                    </div>
                    <Image
                        src="/jmperez.jpg"
                        width={210}
                        height={210}
                        alt="José Miguel Pérez"
                        className="border-4 border-teal-400 rounded-full"
                    />
                </div>
            </ScrollReveal>
        </section>
    )
}
