import { Mail, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-5xl">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-serif font-bold">
            Let’s Work Together
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Have an idea, a project, or just want to connect?
            I’m always open to discussing new opportunities and collaborations.
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-2 gap-8 text-center">

          {/* Email */}
          <a
           href="mailto:kashifmuhammadhamza@gmail.com" 
          className="p-6 border rounded-xl cursor-pointer hover:shadow-2xl">
            <Mail className="mx-auto mb-3 text-secondary" />
            <h3 className="font-semibold mb-1">Email</h3>
            <p className="text-sm text-muted-foreground">
              kashifmuhammadhamza@gmail.com
            </p>
          </a>

          {/* LinkedIn */}

          {/* Phone */}
          <div className="p-6 border rounded-xl cursor-pointer hover:shadow-2xl">
            <Phone className="mx-auto mb-3 text-secondary" />
            <h3 className="font-semibold mb-1">Phone</h3>
            <p className="text-sm text-muted-foreground">
             +92 314 0747265
            </p>
          </div>

        </div>

        {/* Bottom Text */}
        <p className="mt-14 text-center text-muted-foreground max-w-2xl mx-auto">
          Whether you’re looking for a dedicated UI/UX designer, need help
          bringing your ideas to life, or simply want to say hello — feel free
          to reach out. I’ll get back to you as soon as possible.
        </p>

      </div>
    </section>
  );
};

export default Contact;
