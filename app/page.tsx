import Image from "next/image";
import {GlobeIcon, ZapIcon, BrainCogIcon, MonitorSmartphoneIcon, ServerCogIcon } from "lucide-react";
import { Button } from "@/components/ui/button"
import Link from "next/link";


export default function Home() {

  const features = [
    { name : "Store your pdf documents",
      description : "Upload and securely store your PDF documents in the cloud for easy access anytime, anywhere.",
      icon : GlobeIcon
    },
      {name : "claude backup",
      description : "Automatically back up your important PDF documents to ensure they are safe and retrievable.",
      icon : GlobeIcon
      },
      {
        name : "Responsive across devices",
        description : "Access and manage your PDF documents seamlessly across all your devices, including desktops, tablets, and smartphones.",
        icon : GlobeIcon 
      },
      {
        name : "Blazing fast responses",
        description : "Get instant responses to your queries with our blazing fast processing capabilities.",
        icon : GlobeIcon
      }
  ]

  return (
<main className="  flex-1 overflow-scroll p-2 lg:p-5 bg-gradient-to-bl from-white to-indigo-600">
  <div className="bg-white py-20 sm:py-32 rounded-md drop-shadow-2xl">
    <div className="flex flex-col justify-center items-center mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mx-auto max-w-2xl sm:text-center">
        <h2 className="text-base font-semibold text-indigo-600 leading-7">Your interactive document companion</h2>
        <p className="mt-2 text-3xl text-gray-900 font-bold tracking-tight sm:text-6xl">Transform your PDFs into Interactive Conversations</p>
        <p className="text-gray-900">
          Introducing{" "}
          <span className="font-bold text-indigo-600">Chat with PDF.</span>
          <br />
          <br /> Upload your document, and ourchatbot will answer questions, summarize content, and answer all you Qs. Ideal for everyone, 
          <span className="text-indigo-600"> 
            Chat With PDF
          </span> {" "}
          turns static documents into {" "}
          <span className="font-bold">dynamic conversations</span>, enhancing productivity 10x fold effortlessly.
        </p>
      </div>

      <Button asChild className='mt-10'>
          <Link href="/dashboard">Get Started</Link>
      </Button>

      <div className="relative overflow-hidden pt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Image
            alt = "App screenshot"
            src="https://i.imgur.com/VciRSTI.jpeg"
            width={2432}
            height={1442}
            className="mb-[-0%] rounded-xl shadow-2xl ring-1 ring-gray-900/10"
          />
          <div aria-hidden="true" className="relative">
            <div className="absolute bottom-0 -inset-x-32 bg-gradient-to-t from-white/95 pt-[5%]"/>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-6 sm:mt-20 md:mt-24 lg:px-8">
        <dl className="mx-auto grid max-2-2xl grid-cols-1 gap-x-6 gap-y-10 text-base leading-7 text-gray-600 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:gap-x-8 lg:gap-y-16">
          {features.map((feature, index) => (
            <div key={index} className="relative pl-9">
              <dt className="inline font-semibold text-gray-900">
                <feature.icon
                  aria-hidden="true"
                  className="absolute left-1 top-1 h-5 w-5 text-indigo-600"
                />
              </dt>
              <dd>{feature.description}</dd>
            </div>
          ))}
        </dl>
      </div>

    </div>
  </div>
</main>
  );
}
