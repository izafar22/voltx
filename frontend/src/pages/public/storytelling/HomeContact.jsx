import { Phone, Truck } from "lucide-react";
import WhatsAppChatLink, {
  SUPPORT_PHONE,
  SUPPORT_TEL,
} from "../../../components/WhatsAppChatLink";
import "./HomeContact.css";

export function HomeContact() {
  return (
    <div className="rx-contact" role="group" aria-label="Contact RushX">
      <span className="pickup">
        <Truck aria-hidden="true" />
        Free pickup across Delhi NCR
      </span>
      <WhatsAppChatLink inline />
      <a
        className="call-now"
        href={SUPPORT_TEL}
        aria-label={`Call now ${SUPPORT_PHONE}`}
      >
        <Phone aria-hidden="true" />
        <span className="call-text">
          <span>Call now</span> <strong>{SUPPORT_PHONE}</strong>
        </span>
      </a>
    </div>
  );
}
