import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/+923263136943";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat with Mikaliza Autos on WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center"
    >
      <FontAwesomeIcon
        icon={faWhatsapp}

        style={{ color: "#fafafa", fontSize: "32px" }}
      />
    </a>
  );
}