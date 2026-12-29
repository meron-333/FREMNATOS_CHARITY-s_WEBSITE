import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { sendContactMessage } from "../services/api";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    involvedMethod: "",
    volunteerRole: "",
    subject: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const onChange =
    (field: keyof typeof formData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus(null);
    setIsSubmitting(true);

    try {
      await sendContactMessage(formData);
      setStatus({ type: "success", message: "Message sent successfully." });
      setFormData({
        fullName: "",
        phoneNumber: "",
        email: "",
        involvedMethod: "",
        volunteerRole: "",
        subject: "",
      });
    } catch {
      setStatus({ type: "error", message: "Failed to send message. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact_page">
      <h2>Send a Message</h2>
      <h1>Contact Us</h1>
      <div className="contact">
        <form className="contact__input" onSubmit={onSubmit}>
          <input type="text" placeholder="Full Name" value={formData.fullName} onChange={onChange("fullName")} required />
          <input type="text" placeholder="Phone Number" value={formData.phoneNumber} onChange={onChange("phoneNumber")} required />
          <input type="email" placeholder="Email" value={formData.email} onChange={onChange("email")} required />
        <select name="involvedMethod"
                className="select_type"
               value={formData.involvedMethod}
                onChange={onChange("involvedMethod")}
                required
>
  <option value="" disabled selected>involved Method</option>
  <option value="program information">Program Information</option>
  <option value="volunteer">Volunteer</option>
  <option value="membership">Membership</option>
  <option value="partnership">Partnership</option>
  <option value="fundraising">Fundraising</option>
  <option value="other">other</option>
</select>
         
  <textarea name="subject" className="send_message" placeholder="Subject" value={formData.subject} onChange={onChange("subject")} required />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
          {status && (
            <p style={{ color: status.type === "success" ? "#0f8a4b" : "#c0392b", margin: 0 }}>
              {status.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
