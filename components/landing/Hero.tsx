import React from "react";
import { Button } from "../ui/button";
import { Calendar1Icon } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden pt-32">
      <div
        className="w-full h-screen 
    bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)]
    bg-[size:40px_40px]"
      >
        <div className="my-40 max-w-5xl mx-auto flex flex-col gap-6 items-start">
          {/* Badge */}
          <div className="flex gap-2 items-center border px-5 py-2 rounded-2xl bg-primary/10 w-fit">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="font-semibold">AI Powered Dentist</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-tight text-left">
            Dental questions are answered here.
          </h1>

          {/* Paragraph */}
          <p className="text-2xl text-muted-foreground text-left max-w-2xl">
            Chat with our AI dental Assistant for instant advice, book smart
            appointments, and get personalized care recommendations 24/7 with no
            waiting.
          </p>
          <div className="flex gap-4 mt-10">
            <Button variant={"secondary"} className="cursor-pointer">
              Try Voice Chat
            </Button>
            <Button variant={"outline"} className="cursor-pointer">
              <Calendar1Icon />
              Book Appointment
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
