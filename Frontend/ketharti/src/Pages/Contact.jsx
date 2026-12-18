import React from "react";
import Nav from "../componets/Nav";
import cg_image from "../assets/contact-bg.avif";

const Contact = () => {
  return (
    <div>
      <div
        className="w-full h-166 bg-cover bg-center flex flex-col justify-between pb-24"
        style={{
          backgroundImage: `linear-gradient(to left, rgba(16, 29, 40, 0.55), rgba(16, 29, 40, 0.90)), url(${cg_image})`,
        }}
      >
        <Nav />
        <div className="px-25 text-white flex flex-col items-start gap-7  mx-auto w-full">
          <h1 className="text-8xl font-optima-regular">Contact us</h1>
          <p className="text-[15px]">
            Share the product, quantity and destination, and we can quote <br />{" "}
            accurately.
          </p>
        </div>
      </div>

      <div className="relative z-10 -mt-12 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
          <div className="flex flex-col gap-1 bg-linear-to-r/hsl from-[#09226e] to-[#091128] px-7 py-5 border border-[#f2cf75] rounded-2xl">
            <h1 className="text-xl">Email us</h1>
            <p className="text-[#d4a64a] text-[13px]">export@example.com</p>
          </div>

          <div className="flex flex-col gap-1 bg-linear-to-r/decreasing from-[#091128] to-[#09226e] px-7 py-5 border border-[#f2cf75] rounded-2xl">
            <h1 className="text-xl">Call us</h1>
            <p className="text-[#d4a64a] text-[13px]">+91 00000 00000</p>
          </div>

          <div className="flex flex-col gap-1 bg-linear-to-r from-[#091128] to-[#0e2979] px-7 py-5 border border-[#f2cf75] rounded-2xl">
            <h1 className="text-xl">WhatsApp</h1>
            <p className="text-[#d4a64a] text-[13px]">Start a chat</p>
          </div>
        </div>
      </div>

      <div className="px-25 py-25 flex gap-20">
        <div className="flex flex-col gap-5">
          <div className="text-[#04123d] font-medium flex gap-5">
          <div className="flex flex-col gap-3">
            <label>Your name</label>
            <input type="text" className="bg-[#f2f3f0] w-85 py-4 rounded-2xl px-5"/>
          </div>
          <div className="flex flex-col gap-3">
            <label>Company</label>
            <input type="text" className="bg-[#f2f3f0] w-85 py-4 rounded-2xl px-5"/>
          </div>
          </div>
          <div className="text-[#04123d] font-medium flex gap-5">
          <div className="flex flex-col gap-3">
            <label>Email</label>
            <input type="text" className="bg-[#f2f3f0] w-85 py-4 rounded-2xl px-5"/>
          </div>
          <div className="flex flex-col gap-3">
            <label className=" font-medium text-[#1e293b]">Product</label>
            <div className="relative">
            <select defaultValue="" className="bg-[#f2f3f0] w-85 py-4 rounded-2xl appearance-none pr-10 cursor-pointer px-5">
            <option value="" disabled>
                Choose a product
            </option>
            <option value="packaging">Packaging</option>
            <option value="handicraft">Handicraft</option>
            <option value="biodegradable">Biodegradable</option>
            <option value="spices">Spices</option>
            <option value="agriculture">Agriculture</option>
            </select>

            <svg className="w-5 h-5 text-[#1e293b] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </div>
        </div>
          </div>
          <div className="text-[#04123d] font-medium flex gap-5">
          <div className="flex flex-col gap-3">
            <label className=" font-medium text-[#1e293b]">Quantity</label>
            <input type="text" placeholder="e.g. 5 tonnes" className='bg-[#f2f3f0] w-85 py-4 rounded-2xl px-5'/>
          </div>
          <div className="flex flex-col gap-3">
            <label>Destination port or country</label>
            <input type="text" className="bg-[#f2f3f0] w-85 py-4 rounded-2xl px-5"/>
          </div>
          </div>
          <div className="flex flex-col gap-3">
            <label className="font-medium text-[#1e293b]">Details</label>
            <textarea rows={4} placeholder="Grade, size, packing, delivery date" className='bg-[#f2f3f0] w-[48vw] py-4 rounded-2xl px-5'/>
          </div>
          <div className="">
            <button className="bg-[#04123d] font-medium text-white py-4 rounded-4xl px-9">Prepare enquiry</button>
          </div>
        </div>
        <div className="h-full bg-[#04123d] w-[40vw] rounded-3xl border-4 border-t-[#d4a64a] border-r-transparent border-l-transparent border-b-transparent text-white py-10 px-10 flex flex-col gap-5">
          <div className="">
            <h1 className="text-3xl ">Export desk</h1>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-[#d4a64a] text-[15px]">Email</h1>
            <p>export@example.com</p>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-[#d4a64a] text-[15px]">Phone and WhatsApp</h1>
            <p>+91 00000 00000</p>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-[#d4a64a] text-[15px]">Office</h1>
            <p>Office 000, Sample Business Hub <br /> Surat, Gujarat 385000 <br /> India</p>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-[#d4a64a] text-[15px]">Hours</h1>
            <p>Monday to Saturday, 10:00 to 18:30 IST</p>
          </div>
        </div>
      </div>

      <div className="bg-[#f2f3f0] w-full px-25 py-30 flex ">
        <div className="w-[48vw]">
          <h1 className="text-5xl text-[#04123d] ">Before you write</h1>
        </div>
        <div className="w-[40vw]">
          <div className="flex py-5 border-b-2 text-2xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Can I order samples first? </h1> <samp className="text-[#d4a64a]">+</samp>
          </div>
          <div className="flex py-5 border-b-2 text-2xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Can I mix products in one container? </h1> <samp className="text-[#d4a64a]">+</samp>
          </div>
          <div className="flex py-5 border-b-2 text-2xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Which shipping terms do you quote? </h1> <samp className="text-[#d4a64a]">+</samp>
          </div>
          <div className="flex py-5 border-b-2 text-2xl justify-between border-[#0f1d2e]/20 w-full">
            <h1>Can you pack under my brand? </h1> <samp className="text-[#d4a64a]">+</samp>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
