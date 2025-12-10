"use client";

import React, { useState, useEffect } from 'react';
import { easeInOut, motion } from "framer-motion";

// Send Message API
import { sendMsg } from "../../Services/API's/Contact/index";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: easeInOut,
    },
  },
};

const ContactSectionComponent = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [responseStatus, setResponseStatus] = useState();
  const [responseMsg, setResponseMsg] = useState();

  const submitForm = async () => {
    const response = await sendMsg({ name, phone, email, message: msg });
    setResponseMsg(response[0]);
    setResponseStatus(response[1]);
    setEmail(""); setMsg(""); setPhone(""); setName("");
  };

  useEffect(() => {
    setTimeout(() => {
      setResponseMsg();
      setResponseStatus();
    }, 5000);
  }, [responseMsg, responseStatus]);

  return (
    <div className="offwhite_bg px-4 lg:px-20">
      <div className="text-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          className='text-2xl pt-8 lg:pt-14 md:text-3xl font-extrabold'
        >
          Contact Us
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          className='text-base txt_w mx-auto mt-3'
        >
          We&apos;ll love to hear from you
        </motion.p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
        className="w-12/12 md:w-8/12 mx-auto mt-6 md:mt-10 py-8 px-3 md:p-8 rounded-xl bg-white shadow"
      >
        <motion.p
          className={`text-center pb-4 ${responseStatus ? "text-green-500" : "text-red-500"}`}
        >
          {responseMsg && responseMsg}
        </motion.p>

        <div className="grid grid-cols-12 md:grid-cols-12 gap-3">
          <motion.input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="col-span-12 md:col-span-6 lg:col-span-6 p-5 rounded-xl border border_color"
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
          />
          <motion.input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="col-span-12 md:col-span-6 lg:col-span-6 p-5 rounded-xl border border_color"
            custom={2}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
          />
        </div>

        <motion.input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full my-4 p-5 rounded-xl border border_color"
          custom={3}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
        />

        <motion.textarea
          placeholder="Message"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className="w-full h-40 p-5 rounded-xl border border_color"
          custom={4}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
        />

        <motion.button
          className="w-full mt-7 text-white signup_btn py-3.5 rounded-xl text-base font-semibold"
          onClick={() => submitForm()}
          custom={5}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
        >
          Send Message
        </motion.button>
      </motion.div>
    </div>
  );
};

export default ContactSectionComponent;
