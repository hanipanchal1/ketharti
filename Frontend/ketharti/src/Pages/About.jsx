import React from 'react'
import about_bg from '../assets/about-bg.avif'
import Nav from "../componets/Nav";

const orderStages = [
  {
    step: "1",
    title: "Enquiry",
    desc: "Tell us the product, quantity, packing and destination port.",
  },
  {
    step: "2",
    title: "Sample",
    desc: "We send a sample and a written quotation for you to approve.",
  },
  {
    step: "3",
    title: "Production",
    desc: "Your order is sourced, made and packed to the approved sample.",
  },
  {
    step: "4",
    title: "Inspection",
    desc: "Goods are checked before loading, and you see photos of the lot.",
  },
  {
    step: "5",
    title: "Shipment",
    desc: "We book freight and send the export documents for clearance.",
  },
];

const About = () => {
  return (
    <div>
      <div
      className="w-full h-166 bg-cover bg-center flex flex-col justify-between"
      style={{
        backgroundImage: `linear-gradient(to left, rgba(16, 29, 40, 0.55), rgba(16, 29, 40, 0.90)), url(${about_bg})`,
      }}
    >
      <Nav />
      <div className="px-20 text-white flex flex-col items-start gap-7 py-30">
        <h1 className="text-8xl font-optima-regular">About Ketharti Venture</h1>
        <p className='text-[15px]'>An export house based in india, working with makers, processors <br /> and growers.</p>
      </div>
    </div>

      <div className="py-20 px-25 flex gap-25 font-serif ">
        <div className="rounded-t-xl">
          <img className="w-120 h-130 object-cover" src="../src/assets/about-1.avif" alt="error" />
        </div>
        <div className="flex flex-col justify-center gap-5">
          <h1 className='text-4xl'>We stand between <br /> the source and <br /> your warehouse.</h1>
          <p className=''>Buying from India often means dealing with many small suppliers, each <br /> with their own way of packing, pricing and replying. Ketharti Venture <br />brings them together under one order and one standard.</p>
          <p className=''>We work across five lines that travel well together: packaging, <br /> handicrafts, biodegradable ware, spices and foods, and agriculture <br /> products</p>
        </div>
      </div>

      <div className="flex justify-center gap-80 font-serif mb-20">
        <div className="flex flex-col justify-center items-center gap-2">
          <h1 className='text-9xl text-[#04123d]'>5</h1>
          <p>product lines </p>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <h1 className='text-9xl text-[#04123d]'>18</h1>
          <p>product listed</p>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <h1 className='text-9xl text-[#04123d]'>5</h1>
          <p>order stages</p>
        </div>
      </div>

      <div className="bg-[#0a173d] h-full w-full py-20 px-25 text-white font-sans md:font-serif flex flex-col gap-7"> 
      <h1 className='text-3xl'>What you can hold us to</h1>
      <div className="px-40 flex flex-col gap-5">
      <div className="bg-[#091229] px-10 border border-[#d4a64a] rounded-2xl h-40 py-7 flex flex-col gap-3 hover:bg-[#09216c]">
        <h1 className='text-3xl'>What you approve is what ships</h1>
        <p className='text-[13px] font-sans'>The sample you sign off is the reference for production and inspection.</p>
      </div>
      <div className="bg-[#091229] px-10 border border-[#d4a64a] rounded-2xl h-40 py-7 flex flex-col gap-3 hover:bg-[#0a1f61]">
        <h1 className='text-3xl'>Plain terms in writing</h1>
        <p className='text-[13px] font-sans'>Price, packing, payment terms and delivery basis are stated in the quotation.</p>
      </div>
      <div className="bg-[#091229] px-10 border border-[#d4a64a] rounded-2xl h-40 py-7 flex flex-col gap-3 hover:bg-[#09216c]">
        <h1 className='text-3xl'>One contact per order</h1>
        <p className='text-[13px] font-sans'>The same person follows your order from first message to documents.</p>
      </div>
      </div>
      </div>

      <div className="bg-[#f4f3ef] w-full py-20 px-6 md:px-25">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-14">
          <h2 className="text-4xl font-serif text-[#0a173d]">
            How an order moves
          </h2>
          <p className="text-[13px] font-sans text-[#4a5568] max-w-xs leading-relaxed">
            Five stages, in this order, with your approval before anything is
            produced.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {orderStages.map((stage) => (
            <div
              key={stage.step}
              className="border-t border-[#c89d42] pt-5 flex flex-col gap-3"
            >
              <span className="text-5xl font-serif text-[#a88232]">
                {stage.step}
              </span>
              <h3 className="text-lg font-serif text-[#0a173d]">
                {stage.title}
              </h3>
              <p className="text-[13px] font-sans text-[#4a5568] leading-relaxed">
                {stage.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className=" w-full px-25 py-15 flex flex-col gap-5 font-serif">
        <div className="">
          <h1 className="text-5xl text-[#04123d] ">Explore what we ship</h1>
        </div>
        <div className="">
          <div className="text-[#04123d] flex py-5 border-b-2 text-3xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Packaging material</h1>
          </div>
          <div className="text-[#04123d] flex py-5 border-b-2 text-3xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Handicraft products</h1>
          </div>
          <div className="text-[#04123d] flex py-5 border-b-2 text-3xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Biodegradable products </h1>
          </div>
          <div className="text-[#04123d] flex py-5 border-b-2 text-3xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Spices and foods</h1>
          </div>
          <div className="text-[#04123d] flex py-5 border-b-2 text-3xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Agriculture products</h1>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About