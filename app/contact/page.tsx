const Contact = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-section px-4 py-12">
      <div className="max-w-xl w-full bg-card shadow-lg rounded-2xl p-8 border border-blue-200">
        {/* Title */}
        <h1 className="text-3xl font-bold text-primary text-center">Contact Me</h1>
        <p className="text-foreground text-center mt-2">
          Feel free to send me a message. I’ll get back to you as soon as possible.
        </p>

        {/* Contact Form */}
        <form className="mt-8 flex flex-col gap-5">
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
          />
          <textarea
            placeholder="Your Message"
            className="border border-gray-300 rounded-lg px-4 py-2 h-32 resize-none focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="bg-primary text-white py-3 rounded-xl font-semibold shadow-md hover:bg-secondary transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="mt-6 text-center text-foreground">
          <p>Email: <span className="text-primary font-medium">michaeldave.plana-22@cpu.edu.ph</span></p>
          <p>Facebook: <span className="text-primary font-medium">Dave Plana</span></p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
